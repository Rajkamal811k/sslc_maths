from datetime import datetime
from pydantic import BaseModel, ConfigDict, Field


class FormulaItem(BaseModel):
    name_en: str
    name_ta: str
    formula: str


class ChapterResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    number: int
    title_en: str
    title_ta: str
    description_en: str
    description_ta: str
    formulas_json: list[dict]
    is_published: bool
    question_count: int = 0


class ChapterCreateRequest(BaseModel):
    number: int = Field(..., ge=1, le=50)
    title_en: str = Field(..., min_length=2, max_length=200)
    title_ta: str = Field(default="", max_length=200)
    description_en: str = ""
    description_ta: str = ""
    formulas_json: list[dict] = Field(default_factory=list)
    is_published: bool = True


class QuestionResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    chapter_id: str
    question_text_en: str
    question_text_ta: str
    options_json: list[str]
    correct_option: int | None = None
    solution_en: str | None = None
    solution_ta: str | None = None
    topic: str
    difficulty: str
    is_verified: bool
    is_published: bool


class QuestionCreateRequest(BaseModel):
    chapter_id: str
    question_text_en: str = Field(..., min_length=3)
    question_text_ta: str = ""
    options_json: list[str] = Field(..., min_length=2, max_length=6)
    correct_option: int = Field(..., ge=0, le=5)
    solution_en: str = ""
    solution_ta: str = ""
    topic: str = "General"
    difficulty: str = "medium"
    is_verified: bool = False
    is_published: bool = True


class QuestionUpdateRequest(BaseModel):
    question_text_en: str | None = None
    question_text_ta: str | None = None
    options_json: list[str] | None = None
    correct_option: int | None = None
    solution_en: str | None = None
    solution_ta: str | None = None
    topic: str | None = None
    difficulty: str | None = None
    is_verified: bool | None = None
    is_published: bool | None = None


class PracticeAnswerRequest(BaseModel):
    question_id: str
    selected_answer: int = Field(..., ge=0, le=5)


class PracticeAnswerResponse(BaseModel):
    question_id: str
    is_correct: bool
    correct_option: int
    solution_en: str
    solution_ta: str


class QuizSubmissionItem(BaseModel):
    question_id: str
    selected_answer: int = Field(..., ge=0, le=5)


class QuizSubmitRequest(BaseModel):
    quiz_id: str = Field(..., min_length=1, max_length=64)
    chapter_id: str | None = None
    time_taken: int = Field(default=0, ge=0)
    answers: list[QuizSubmissionItem] = Field(..., min_length=1)


class QuizResultResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    quiz_id: str
    chapter_id: str | None
    total_questions: int
    correct_answers: int
    incorrect_answers: int
    score: float
    time_taken: int
    completed_at: datetime


class ChapterProgressSummary(BaseModel):
    chapter_id: str
    chapter_number: int
    title_en: str
    title_ta: str
    total_questions: int
    attempted: int
    correct: int
    accuracy: float


class ReflectionSummaryItem(BaseModel):
    chapter_id: str
    chapter_title: str
    confidence: str
    struggle_reason: str
    takeaway_note: str
    created_at: datetime


class StageCompleteRequest(BaseModel):
    score: float = Field(default=100.0, ge=0.0, le=100.0)


class SumReflectionRequest(BaseModel):
    confidence: str = Field(..., min_length=2, max_length=30)
    struggle_reason: str = Field(..., min_length=2, max_length=120)
    takeaway_note: str = Field(default="", max_length=500)


class ChapterJourneyResponse(BaseModel):
    chapter_id: str
    chapter_number: int
    title_en: str
    title_ta: str
    stages: dict
    completed_stages: list[int]
    completed_sums: list[str] = Field(default_factory=list)
    latest_reflection: ReflectionSummaryItem | None = None


class StudentDashboardProgressResponse(BaseModel):
    total_attempted: int
    correct_answers: int
    incorrect_answers: int
    accuracy_percentage: float
    daily_streak: int
    weak_topics: list[str]
    chapter_progress: list[ChapterProgressSummary]
    continue_chapter_id: str | None = None
    formulas_mastered: int = 0
    retry_count: int = 0
    recent_reflections: list[ReflectionSummaryItem] = Field(default_factory=list)


class AdminStudentSummary(BaseModel):
    id: str
    full_name: str
    email: str
    class_level: str
    email_verified: bool
    is_active: bool
    total_attempted: int
    correct_answers: int
    accuracy_percentage: float
    quizzes_completed: int
    last_login_at: datetime | None = None
