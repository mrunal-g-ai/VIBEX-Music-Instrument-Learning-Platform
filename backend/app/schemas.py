import datetime
from typing import Any, Dict, List, Literal, Optional
from pydantic import BaseModel, ConfigDict, EmailStr, Field, model_validator


# ── Authentication & User Schemas ────────────────────────────────────────────

def _canonical_instrument_slug(raw: Optional[str]) -> Optional[str]:
    if raw is None:
        return None
    val = raw.strip().lower()
    if val == "piano":
        return "keyboard"
    return val


class UserRegister(BaseModel):
    email: EmailStr
    password: str = Field(..., min_length=6, max_length=128)
    username: Optional[str] = None
    name: Optional[str] = None
    selected_instrument: Optional[str] = None
    active_instrument: Optional[str] = None
    experience_level: Optional[str] = "Beginner"
    avatar_url: Optional[str] = None

    @model_validator(mode="after")
    def normalize_fields(self) -> "UserRegister":
        resolved_username = (self.username or self.name or "").strip()
        if not resolved_username:
            resolved_username = self.email.split("@")[0]
        self.username = resolved_username
        self.name = resolved_username
        inst = _canonical_instrument_slug(self.selected_instrument or self.active_instrument) or "guitar"
        self.selected_instrument = inst
        self.active_instrument = inst
        return self


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    email: str
    username: str
    name: str
    avatar_url: Optional[str] = None
    selected_instrument: str
    active_instrument: str
    experience_level: str
    role: str
    level: int
    xp: int
    streak_days: int
    streak_count: int
    daily_practice_target: int = 20
    weekly_goal_days: int = 5
    preferred_practice_duration: str = "15 – 30 minutes"
    created_at: datetime.datetime


class AuthResponse(UserOut):
    access_token: str
    token_type: str = "bearer"


class ProfileUpdate(BaseModel):
    username: Optional[str] = Field(default=None, min_length=1, max_length=120)
    name: Optional[str] = Field(default=None, min_length=1, max_length=120)
    avatar_url: Optional[str] = Field(default=None, max_length=512)
    avatar: Optional[str] = Field(default=None, max_length=512)
    selected_instrument: Optional[str] = None
    active_instrument: Optional[str] = None
    experience_level: Optional[str] = None
    daily_practice_target: Optional[int] = Field(default=None, ge=5, le=240)
    weekly_goal_days: Optional[int] = Field(default=None, ge=1, le=7)
    preferred_practice_duration: Optional[str] = Field(default=None, max_length=64)

    @model_validator(mode="after")
    def normalize_update(self) -> "ProfileUpdate":
        if self.username is None and self.name is not None:
            self.username = self.name.strip()
        if self.avatar_url is None and self.avatar is not None:
            self.avatar_url = self.avatar.strip()
        raw_inst = self.selected_instrument if self.selected_instrument is not None else self.active_instrument
        if raw_inst is not None:
            canon = _canonical_instrument_slug(raw_inst)
            self.selected_instrument = canon
            self.active_instrument = canon
        return self


class UserAchievementOut(BaseModel):
    slug: str
    title: str
    description: Optional[str] = None
    icon: Optional[str] = None
    xp_reward: int
    unlocked_at: datetime.datetime


class ProfileStats(BaseModel):
    lessons_completed: int
    lessons_in_progress: int
    total_stars: int
    practice_sessions_count: int
    total_practice_seconds: int
    total_practice_minutes: int
    average_accuracy: float
    total_notes_played: int
    favorite_songs_count: int
    achievements_unlocked: int
    selected_instrument: Optional[str] = None
    per_instrument: Dict[str, Dict[str, Any]] = {}


class ProfileResponse(BaseModel):
    user: UserOut
    stats: ProfileStats
    achievements: List[UserAchievementOut]


# ── Lesson & Progress Schemas ────────────────────────────────────────────────

LessonStatus = Literal["locked", "available", "in_progress", "completed"]


class LessonProgressUpsert(BaseModel):
    status: LessonStatus = "in_progress"
    stars: int = Field(default=0, ge=0, le=3)
    score: float = Field(default=0.0, ge=0.0, le=100.0)
    current_step_index: int = Field(default=0, ge=0)
    instrument_slug: Optional[str] = None


class LessonProgressRecordOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    user_id: int
    lesson_id: Optional[int] = None
    lesson_slug: Optional[str] = None
    instrument_slug: str
    status: str
    stars: int
    score: float
    current_step_index: int
    updated_at: datetime.datetime
    xp_awarded: int = 0
    user_xp: Optional[int] = None
    user_level: Optional[int] = None


class ProgressSummaryResponse(BaseModel):
    user_id: int
    xp: int
    level: int
    streak_days: int
    completed_count: int
    in_progress_count: int
    total_stars: int
    lessons: List[LessonProgressRecordOut]


# Legacy compatibility schemas for /api/practice/progress
class LessonProgressUpdate(BaseModel):
    instrument: str
    lesson_id: str
    status: str
    accuracy: Optional[float] = 0.0
    current_step_index: Optional[int] = 0


class LessonProgressOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    instrument: str
    lesson_id: Any
    status: str
    accuracy: float
    current_step_index: int
    last_updated: datetime.datetime


# ── Practice Sessions & Skills Schemas ───────────────────────────────────────

class PracticeSessionCreate(BaseModel):
    instrument_slug: Optional[str] = None
    instrument: Optional[str] = None
    mode: Optional[str] = None
    exercise_name: Optional[str] = None
    category: Optional[str] = "Technique"
    bpm: Optional[int] = Field(default=None, ge=20, le=300)
    duration_seconds: Optional[int] = Field(default=None, ge=0)
    duration_minutes: Optional[int] = Field(default=None, ge=0)
    accuracy_score: float = Field(default=0.0, ge=0.0, le=100.0)
    notes_played: int = Field(default=0, ge=0)
    clean_repetitions: int = Field(default=0, ge=0)

    @model_validator(mode="after")
    def normalize_session(self) -> "PracticeSessionCreate":
        inst = (self.instrument_slug or self.instrument or "guitar").strip().lower()
        self.instrument_slug = inst
        self.instrument = inst
        if self.duration_seconds is None:
            self.duration_seconds = (self.duration_minutes or 0) * 60
        if self.duration_minutes is None:
            self.duration_minutes = max(0, round(self.duration_seconds / 60))
        if not self.mode:
            self.mode = self.category or "Free Practice"
        if not self.exercise_name:
            self.exercise_name = self.mode
        return self


class PracticeSessionOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    user_id: Optional[int] = None
    instrument_slug: str
    instrument: str
    mode: str
    exercise_name: Optional[str] = None
    category: str
    bpm: Optional[int] = None
    duration_seconds: int
    duration_minutes: int
    accuracy_score: float
    notes_played: int
    clean_repetitions: int
    created_at: datetime.datetime


class SkillStatUpdate(BaseModel):
    instrument: str
    skill_id: str
    skill_name: str
    duration_minutes: int
    bpm: Optional[int] = None


class GuitarFretboardDailyHistoryEntry(BaseModel):
    seconds: int = Field(default=0, ge=0)
    blocks_completed: List[str] = Field(default_factory=list)
    correct_notes: int = Field(default=0, ge=0)
    exercises_completed: int = Field(default=0, ge=0)


class GuitarFretboardExerciseResultDto(BaseModel):
    completed: bool = False
    attempts: int = Field(default=0, ge=0)
    correct_count: int = Field(default=0, ge=0)
    knowledge_check_passed: bool = False
    last_practiced_at: Optional[str] = None


class GuitarFretboardProgressUpdate(BaseModel):
    current_lesson: int = Field(default=1, ge=1, le=10)
    completed_lessons: List[str] = Field(default_factory=list)
    exercise_results: Dict[str, Any] = Field(default_factory=dict)
    correct_note_identifications: int = Field(default=0, ge=0)
    total_note_attempts: int = Field(default=0, ge=0)
    practice_duration_seconds: int = Field(default=0, ge=0)
    daily_history: Dict[str, Any] = Field(default_factory=dict)


class GuitarFretboardProgressOut(BaseModel):
    instrument_slug: str = "guitar"
    current_lesson: int = 1
    completed_lessons: List[str] = Field(default_factory=list)
    exercise_results: Dict[str, Any] = Field(default_factory=dict)
    correct_note_identifications: int = 0
    total_note_attempts: int = 0
    practice_duration_seconds: int = 0
    daily_history: Dict[str, Any] = Field(default_factory=dict)
    updated_at: Optional[datetime.datetime] = None
    clean_repetitions: Optional[int] = None


class SkillStatOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    instrument: str
    skill_id: str
    skill_name: str
    status: str
    practice_count: int
    best_bpm: Optional[int] = None
    last_practiced: datetime.datetime


# ── Songs & Favorites Schemas ────────────────────────────────────────────────

class SongOut(BaseModel):
    id: int
    slug: Optional[str] = None
    title: str
    artist: str
    instrument_slug: str
    instrument: str
    difficulty: str
    category: str
    mood: Optional[str] = None
    bpm: Optional[int] = None
    musical_key: Optional[str] = None
    featured: bool = False
    description: Optional[str] = None
    has_licensed_recording: bool = False
    is_playable: bool = True
    available_instruments: List[str] = []
    duration_sec: int
    audio_url: Optional[str] = None
    artwork_url: Optional[str] = None
    notes: Optional[Dict[str, Any]] = None
    is_favorite: bool = False
    created_at: Optional[datetime.datetime] = None


class SongProgressUpsert(BaseModel):
    instrument_slug: str = Field(..., min_length=2, max_length=50)
    last_mode: Literal["learn", "practice", "performance"] = "learn"
    completed_sections: List[str] = []
    current_section_name: Optional[str] = Field(default=None, max_length=64)
    current_time_sec: float = Field(default=0.0, ge=0.0)
    best_accuracy: Optional[float] = Field(default=None, ge=0.0, le=100.0)


class SongPerformanceCreate(BaseModel):
    instrument_slug: str = Field(..., min_length=2, max_length=50)
    mode: Literal["learn", "practice", "performance"] = "performance"
    section_name: Optional[str] = Field(default=None, max_length=64)
    accuracy_pct: float = Field(..., ge=0.0, le=100.0)
    correct_notes: int = Field(default=0, ge=0)
    timing_issues: int = Field(default=0, ge=0)
    missed_notes: int = Field(default=0, ge=0)
    duration_seconds: int = Field(default=0, ge=0)
    used_microphone: bool = False


class FavoriteToggleResponse(BaseModel):
    song_id: int
    is_favorite: bool
    favorite_count: int


# ── Admin CMS Schemas ────────────────────────────────────────────────────────

class AdminLessonCreate(BaseModel):
    slug: str = Field(..., min_length=2, max_length=120)
    instrument_slug: str = Field(..., min_length=2, max_length=50)
    module_number: int = Field(default=1, ge=1)
    lesson_number: int = Field(default=1, ge=1)
    title: str = Field(..., min_length=2, max_length=255)
    description: Optional[str] = None
    video_url: Optional[str] = None
    artwork_url: Optional[str] = None
    duration_minutes: int = Field(default=10, ge=1, le=240)
    xp_reward: int = Field(default=50, ge=0, le=5000)


class LessonOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    slug: str
    instrument_slug: str
    module_number: int
    lesson_number: int
    title: str
    description: Optional[str] = None
    video_url: Optional[str] = None
    artwork_url: Optional[str] = None
    duration_minutes: int
    xp_reward: int
    created_at: datetime.datetime


class AdminSongCreate(BaseModel):
    slug: Optional[str] = Field(default=None, max_length=120)
    title: str = Field(..., min_length=1, max_length=255)
    artist: str = Field(..., min_length=1, max_length=255)
    instrument_slug: str = Field(..., min_length=2, max_length=50)
    difficulty: str = Field(default="Beginner", max_length=64)
    category: str = Field(default="General", max_length=100)
    duration_sec: int = Field(default=180, ge=5, le=3600)
    audio_url: Optional[str] = None
    artwork_url: Optional[str] = None
    notes_json: Optional[str] = None


class AdminMediaCreate(BaseModel):
    title: str = Field(..., min_length=1, max_length=255)
    media_type: Literal["video", "audio", "image", "sheet_music"]
    url: str = Field(..., min_length=4, max_length=512)
    instrument_slug: Optional[str] = None


class MediaAssetOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    title: str
    media_type: str
    url: str
    instrument_slug: Optional[str] = None
    uploaded_by: Optional[int] = None
    created_at: datetime.datetime


# ── AI Mentor & Audio DSP Schemas ────────────────────────────────────────────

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


class MentorChatHistoryItem(BaseModel):
    role: str
    content: str


class MentorChatRequest(BaseModel):
    instrument: str
    mentor_name: Optional[str] = None
    screen_name: Optional[str] = None
    practice_category: Optional[str] = None
    selected_exercise: Optional[str] = None
    selected_song: Optional[str] = None
    current_lesson: Optional[str] = None
    current_step: Optional[str] = None
    question_or_context: Optional[str] = None
    message: Optional[str] = None
    user_message: Optional[str] = None
    recent_accuracy: Optional[float] = None
    history: Optional[List[MentorChatHistoryItem]] = None

    @model_validator(mode="after")
    def resolve_prompt(self) -> "MentorChatRequest":
        prompt = self.question_or_context or self.message or self.user_message
        if not prompt or not prompt.strip():
            raise ValueError("A question or message is required.")
        self.question_or_context = prompt.strip()
        return self


class MentorChatResponse(BaseModel):
    mentor_name: str = "Vibe AI Coach"
    response: str
    recommended_exercise: Optional[str] = None
    actionable_tip: str
    provider: str = "local-coach"
