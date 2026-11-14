from pydantic import BaseModel, EmailStr
from typing import List, Optional
import datetime


class UserRegister(BaseModel):
    name: str
    email: EmailStr
    password: str
    experience_level: Optional[str] = "Beginner"
    active_instrument: Optional[str] = "guitar"


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserOut(BaseModel):
    id: int
    name: str
    email: str
    active_instrument: str
    experience_level: str
    streak_count: int
    created_at: datetime.datetime

    class Config:
        from_attributes = True


class LessonProgressUpdate(BaseModel):
    instrument: str
    lesson_id: str
    status: str
    accuracy: Optional[float] = 0.0
    current_step_index: Optional[int] = 0


class LessonProgressOut(BaseModel):
    id: int
    instrument: str
    lesson_id: str
    status: str
    accuracy: float
    current_step_index: int
    last_updated: datetime.datetime

    class Config:
        from_attributes = True


class PracticeSessionCreate(BaseModel):
    instrument: str
    exercise_name: str
    category: Optional[str] = "Technique"
    duration_minutes: int
    bpm: Optional[int] = None
    clean_repetitions: Optional[int] = 0


class PracticeSessionOut(BaseModel):
    id: int
    instrument: str
    exercise_name: str
    category: str
    duration_minutes: int
    bpm: Optional[int]
    clean_repetitions: int
    created_at: datetime.datetime

    class Config:
        from_attributes = True


class SkillStatUpdate(BaseModel):
    instrument: str
    skill_id: str
    skill_name: str
    duration_minutes: int
    bpm: Optional[int] = None
    clean_repetitions: Optional[int] = None


class SkillStatOut(BaseModel):
    id: int
    instrument: str
    skill_id: str
    skill_name: str
    status: str
    practice_count: int
    best_bpm: Optional[int]
    last_practiced: datetime.datetime

    class Config:
        from_attributes = True


class AudioPitchAnalysisRequest(BaseModel):
    target_frequency: float
    target_note_name: str
    instrument: str


class AudioPitchAnalysisResponse(BaseModel):
    detected_frequency: Optional[float]
    detected_note: Optional[str]
    cents_deviation: Optional[float]
    accuracy_percent: float
    clarity: float
    status: str  # in_tune, sharp, flat, undetected
    feedback_tip: str


class MentorChatRequest(BaseModel):
    instrument: str
    current_lesson: Optional[str] = None
    question_or_context: str
    recent_accuracy: Optional[float] = None


class MentorChatResponse(BaseModel):
    mentor_name: str = "Vibe AI"
    response: str
    recommended_exercise: Optional[str] = None
    actionable_tip: str
