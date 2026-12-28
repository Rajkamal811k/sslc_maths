from datetime import date, datetime, timedelta, timezone
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.dependencies.auth import get_current_student, require_csrf
from app.models.curriculum import Chapter, Question, QuizResult, StudentProgress
from app.models.user import User
from app.schemas.curriculum import (
    ChapterProgressSummary,
    ChapterResponse,
    PracticeAnswerRequest,
    PracticeAnswerResponse,
    QuestionResponse,
    QuizResultResponse,
    QuizSubmitRequest,
    StudentDashboardProgressResponse,
)

router = APIRouter(prefix="/students", tags=["students"])


def _compute_daily_streak(activity_dates: set[date]) -> int:
    if not activity_dates:
        return 0
    today = datetime.now(timezone.utc).date()
    cursor = today if today in activity_dates else today - timedelta(days=1)
    if cursor not in activity_dates:
        return 0
    streak = 0
    while cursor in activity_dates:
        streak += 1
        cursor -= timedelta(days=1)
    return streak


@router.get("/progress", response_model=StudentDashboardProgressResponse)
def get_student_progress(
    current_user: User = Depends(get_current_student),
    db: Session = Depends(get_db),
):
    chapters = (
        db.query(Chapter)
        .filter(Chapter.is_published.is_(True))
        .order_by(Chapter.number.asc())
        .all()
    )
    progress_rows = (
        db.query(StudentProgress)
        .filter(StudentProgress.user_id == current_user.id)
        .order_by(StudentProgress.attempted_at.desc())
        .all()
    )

    total_attempted = len(progress_rows)
    correct_answers = sum(1 for r in progress_rows if r.is_correct)
    incorrect_answers = total_attempted - correct_answers
    accuracy = round((correct_answers / total_attempted) * 100, 1) if total_attempted else 0.0

    activity_dates: set[date] = set()
    for r in progress_rows:
        dt = r.attempted_at
        if dt.tzinfo is None:
            dt = dt.replace(tzinfo=timezone.utc)
        activity_dates.add(dt.date())

    quiz_rows = db.query(QuizResult).filter(QuizResult.user_id == current_user.id).all()
    for q in quiz_rows:
        dt = q.completed_at
        if dt.tzinfo is None:
            dt = dt.replace(tzinfo=timezone.utc)
        activity_dates.add(dt.date())

    daily_streak = _compute_daily_streak(activity_dates)

    # Weak topics: topics with >= 1 incorrect and accuracy < 60%
    question_ids = {r.question_id for r in progress_rows}
    questions_map = (
        {q.id: q for q in db.query(Question).filter(Question.id.in_(question_ids)).all()}
        if question_ids
        else {}
    )
    topic_stats: dict[str, list[int]] = {}
    for r in progress_rows:
        q = questions_map.get(r.question_id)
        topic = q.topic if q else "General"
        stats = topic_stats.setdefault(topic, [0, 0])
        stats[0] += 1
        if r.is_correct:
            stats[1] += 1

    weak_topics = [
        topic
        for topic, (tot, corr) in topic_stats.items()
        if (corr / tot) < 0.6
    ]

    chapter_summaries: list[ChapterProgressSummary] = []
    continue_chapter_id: str | None = progress_rows[0].chapter_id if progress_rows else None

    for ch in chapters:
        total_q = (
            db.query(Question)
            .filter(Question.chapter_id == ch.id, Question.is_published.is_(True))
            .count()
        )
        ch_rows = [r for r in progress_rows if r.chapter_id == ch.id]
        ch_attempted = len(ch_rows)
        ch_correct_attempts = sum(1 for r in ch_rows if r.is_correct)
        ch_mastered = len({r.question_id for r in ch_rows if r.is_correct})
        ch_acc = round((ch_correct_attempts / ch_attempted) * 100, 1) if ch_attempted else 0.0
        chapter_summaries.append(
            ChapterProgressSummary(
                chapter_id=ch.id,
                chapter_number=ch.number,
                title_en=ch.title_en,
                title_ta=ch.title_ta,
                total_questions=total_q,
                attempted=ch_attempted,
                correct=min(ch_mastered, total_q) if total_q else ch_mastered,
                accuracy=ch_acc,
            )
        )

    if not continue_chapter_id and chapters:
        continue_chapter_id = chapters[0].id

    return StudentDashboardProgressResponse(
        total_attempted=total_attempted,
        correct_answers=correct_answers,
        incorrect_answers=incorrect_answers,
        accuracy_percentage=accuracy,
        daily_streak=daily_streak,
        weak_topics=weak_topics,
        chapter_progress=chapter_summaries,
        continue_chapter_id=continue_chapter_id,
    )


@router.get("/results", response_model=list[QuizResultResponse])
def get_student_results(
    current_user: User = Depends(get_current_student),
    db: Session = Depends(get_db),
):
    return (
        db.query(QuizResult)
        .filter(QuizResult.user_id == current_user.id)
        .order_by(QuizResult.completed_at.desc())
        .all()
    )


@router.get("/chapters", response_model=list[ChapterResponse])
def list_published_chapters(
    current_user: User = Depends(get_current_student),
    db: Session = Depends(get_db),
):
    chapters = (
        db.query(Chapter)
        .filter(Chapter.is_published.is_(True))
        .order_by(Chapter.number.asc())
        .all()
    )
    results = []
    for ch in chapters:
        q_count = (
            db.query(Question)
            .filter(Question.chapter_id == ch.id, Question.is_published.is_(True))
            .count()
        )
        results.append(
            ChapterResponse(
                id=ch.id,
                number=ch.number,
                title_en=ch.title_en,
                title_ta=ch.title_ta,
                description_en=ch.description_en,
                description_ta=ch.description_ta,
                formulas_json=ch.formulas_json,
                is_published=ch.is_published,
                question_count=q_count,
            )
        )
    return results


@router.get("/chapters/{chapter_id}/questions", response_model=list[QuestionResponse])
def get_chapter_questions(
    chapter_id: str,
    current_user: User = Depends(get_current_student),
    db: Session = Depends(get_db),
):
    chapter = db.query(Chapter).filter(Chapter.id == chapter_id, Chapter.is_published.is_(True)).first()
    if not chapter:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Chapter not found.")
    questions = (
        db.query(Question)
        .filter(Question.chapter_id == chapter_id, Question.is_published.is_(True))
        .order_by(Question.created_at.asc())
        .all()
    )
    return [
        QuestionResponse(
            id=q.id,
            chapter_id=q.chapter_id,
            question_text_en=q.question_text_en,
            question_text_ta=q.question_text_ta,
            options_json=q.options_json,
            topic=q.topic,
            difficulty=q.difficulty,
            is_verified=q.is_verified,
            is_published=q.is_published,
        )
        for q in questions
    ]


@router.post("/practice", response_model=PracticeAnswerResponse)
def submit_practice_answer(
    payload: PracticeAnswerRequest,
    current_user: User = Depends(get_current_student),
    db: Session = Depends(get_db),
    _: None = Depends(require_csrf),
):
    question = db.query(Question).filter(Question.id == payload.question_id).first()
    if not question:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Question not found.")

    is_correct = payload.selected_answer == question.correct_option
    db.add(
        StudentProgress(
            user_id=current_user.id,
            chapter_id=question.chapter_id,
            question_id=question.id,
            selected_answer=payload.selected_answer,
            is_correct=is_correct,
        )
    )
    db.commit()
    return PracticeAnswerResponse(
        question_id=question.id,
        is_correct=is_correct,
        correct_option=question.correct_option,
        solution_en=question.solution_en,
        solution_ta=question.solution_ta,
    )


@router.post("/quizzes/submit", response_model=QuizResultResponse, status_code=status.HTTP_201_CREATED)
def submit_quiz(
    payload: QuizSubmitRequest,
    current_user: User = Depends(get_current_student),
    db: Session = Depends(get_db),
    _: None = Depends(require_csrf),
):
    q_ids = [item.question_id for item in payload.answers]
    questions = {q.id: q for q in db.query(Question).filter(Question.id.in_(q_ids)).all()}

    correct_count = 0
    total = len(payload.answers)
    for item in payload.answers:
        q = questions.get(item.question_id)
        if not q:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Question {item.question_id} not found.",
            )
        is_correct = item.selected_answer == q.correct_option
        if is_correct:
            correct_count += 1
        db.add(
            StudentProgress(
                user_id=current_user.id,
                chapter_id=q.chapter_id,
                question_id=q.id,
                selected_answer=item.selected_answer,
                is_correct=is_correct,
            )
        )

    incorrect_count = total - correct_count
    score = round((correct_count / total) * 100, 1) if total else 0.0
    result = QuizResult(
        user_id=current_user.id,
        quiz_id=payload.quiz_id,
        chapter_id=payload.chapter_id,
        total_questions=total,
        correct_answers=correct_count,
        incorrect_answers=incorrect_count,
        score=score,
        time_taken=payload.time_taken,
    )
    db.add(result)
    db.commit()
    db.refresh(result)
    return result
