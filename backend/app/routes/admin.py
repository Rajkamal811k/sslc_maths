import os
import uuid
from fastapi import APIRouter, Depends, File, Form, HTTPException, UploadFile, status
from sqlalchemy.orm import Session

from app.config import get_settings
from app.database import get_db
from app.dependencies.auth import get_current_admin, require_csrf
from app.models.curriculum import Chapter, Question, QuizResult, StudentProgress, TextbookPDF
from app.models.user import User
from app.schemas.curriculum import (
    AdminStudentSummary,
    ChapterCreateRequest,
    ChapterResponse,
    QuestionCreateRequest,
    QuestionResponse,
    QuestionUpdateRequest,
)

router = APIRouter(prefix="/admin", tags=["admin"])


@router.get("/students", response_model=list[AdminStudentSummary])
def list_students(
    admin_user: User = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    students = db.query(User).filter(User.role == "student").order_by(User.created_at.desc()).all()
    summaries: list[AdminStudentSummary] = []
    for s in students:
        progress = db.query(StudentProgress).filter(StudentProgress.user_id == s.id).all()
        attempted = len(progress)
        correct = sum(1 for p in progress if p.is_correct)
        acc = round((correct / attempted) * 100, 1) if attempted else 0.0
        quizzes_completed = db.query(QuizResult).filter(QuizResult.user_id == s.id).count()
        summaries.append(
            AdminStudentSummary(
                id=s.id,
                full_name=s.full_name,
                email=s.email,
                class_level=s.class_level,
                email_verified=s.email_verified,
                is_active=s.is_active,
                total_attempted=attempted,
                correct_answers=correct,
                accuracy_percentage=acc,
                quizzes_completed=quizzes_completed,
                last_login_at=s.last_login_at,
            )
        )
    return summaries


@router.get("/chapters", response_model=list[ChapterResponse])
def admin_list_chapters(
    admin_user: User = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    chapters = db.query(Chapter).order_by(Chapter.number.asc()).all()
    return [
        ChapterResponse(
            id=ch.id,
            number=ch.number,
            title_en=ch.title_en,
            title_ta=ch.title_ta,
            description_en=ch.description_en,
            description_ta=ch.description_ta,
            formulas_json=ch.formulas_json,
            is_published=ch.is_published,
            question_count=db.query(Question).filter(Question.chapter_id == ch.id).count(),
        )
        for ch in chapters
    ]


@router.post("/chapters", response_model=ChapterResponse, status_code=status.HTTP_201_CREATED)
def admin_create_chapter(
    payload: ChapterCreateRequest,
    admin_user: User = Depends(get_current_admin),
    db: Session = Depends(get_db),
    _: None = Depends(require_csrf),
):
    existing = db.query(Chapter).filter(Chapter.number == payload.number).first()
    if existing:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Chapter number already exists.")

    ch = Chapter(**payload.model_dump())
    db.add(ch)
    db.commit()
    db.refresh(ch)
    return ChapterResponse(
        id=ch.id,
        number=ch.number,
        title_en=ch.title_en,
        title_ta=ch.title_ta,
        description_en=ch.description_en,
        description_ta=ch.description_ta,
        formulas_json=ch.formulas_json,
        is_published=ch.is_published,
        question_count=0,
    )


@router.get("/questions", response_model=list[QuestionResponse])
def admin_list_questions(
    chapter_id: str | None = None,
    admin_user: User = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    query = db.query(Question)
    if chapter_id:
        query = query.filter(Question.chapter_id == chapter_id)
    return query.order_by(Question.created_at.desc()).all()


@router.post("/questions", response_model=QuestionResponse, status_code=status.HTTP_201_CREATED)
def admin_create_question(
    payload: QuestionCreateRequest,
    admin_user: User = Depends(get_current_admin),
    db: Session = Depends(get_db),
    _: None = Depends(require_csrf),
):
    chapter = db.query(Chapter).filter(Chapter.id == payload.chapter_id).first()
    if not chapter:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Chapter not found.")
    if payload.correct_option >= len(payload.options_json):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid correct_option index.")

    q = Question(**payload.model_dump())
    db.add(q)
    db.commit()
    db.refresh(q)
    return q


@router.patch("/questions/{question_id}", response_model=QuestionResponse)
def admin_update_question(
    question_id: str,
    payload: QuestionUpdateRequest,
    admin_user: User = Depends(get_current_admin),
    db: Session = Depends(get_db),
    _: None = Depends(require_csrf),
):
    q = db.query(Question).filter(Question.id == question_id).first()
    if not q:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Question not found.")

    for field, value in payload.model_dump(exclude_unset=True).items():
        setattr(q, field, value)
    db.commit()
    db.refresh(q)
    return q


@router.delete("/questions/{question_id}")
def admin_delete_question(
    question_id: str,
    admin_user: User = Depends(get_current_admin),
    db: Session = Depends(get_db),
    _: None = Depends(require_csrf),
):
    q = db.query(Question).filter(Question.id == question_id).first()
    if not q:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Question not found.")
    db.delete(q)
    db.commit()
    return {"message": "Question deleted."}


@router.get("/pdfs")
def admin_list_pdfs(
    admin_user: User = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    pdfs = db.query(TextbookPDF).order_by(TextbookPDF.uploaded_at.desc()).all()
    return [
        {
            "id": p.id,
            "title": p.title,
            "filename": p.filename,
            "chapter_id": p.chapter_id,
            "uploaded_at": p.uploaded_at,
        }
        for p in pdfs
    ]


@router.post("/pdfs", status_code=status.HTTP_201_CREATED)
async def admin_upload_pdf(
    title: str = Form(...),
    chapter_id: str | None = Form(None),
    file: UploadFile = File(...),
    admin_user: User = Depends(get_current_admin),
    db: Session = Depends(get_db),
    _: None = Depends(require_csrf),
):
    if not file.filename or not file.filename.lower().endswith(".pdf"):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Only PDF files are allowed.")

    settings = get_settings()
    os.makedirs(settings.UPLOAD_DIR, exist_ok=True)
    safe_name = f"{uuid.uuid4()}_{os.path.basename(file.filename)}"
    dest_path = os.path.join(settings.UPLOAD_DIR, safe_name)

    content = await file.read()
    with open(dest_path, "wb") as f:
        f.write(content)

    record = TextbookPDF(
        title=title.strip(),
        filename=os.path.basename(file.filename),
        file_path=dest_path,
        chapter_id=chapter_id or None,
        uploaded_by=admin_user.id,
    )
    db.add(record)
    db.commit()
    db.refresh(record)
    return {"id": record.id, "title": record.title, "filename": record.filename}
