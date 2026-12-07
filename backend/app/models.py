import datetime
from sqlalchemy import (
    Boolean,
    Column,
    DateTime,
    Float,
    ForeignKey,
    Integer,
    String,
    Text,
    UniqueConstraint,
)
from sqlalchemy.orm import relationship
from .database import Base


def utcnow() -> datetime.datetime:
    return datetime.datetime.now(datetime.timezone.utc).replace(tzinfo=None)


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), unique=True, index=True, nullable=False)
    username = Column(String(120), index=True, nullable=False)
    hashed_password = Column(String(255), nullable=False)
    avatar_url = Column(String(512), nullable=True)
    selected_instrument = Column(String(50), default="guitar", nullable=False)
    experience_level = Column(String(50), default="Beginner", nullable=False)
    role = Column(String(32), default="learner", nullable=False)  # 'learner' | 'admin'
    level = Column(Integer, default=1, nullable=False)
    xp = Column(Integer, default=0, nullable=False)
    streak_days = Column(Integer, default=0, nullable=False)
    daily_practice_target = Column(Integer, default=20, nullable=False)
    weekly_goal_days = Column(Integer, default=5, nullable=False)
    preferred_practice_duration = Column(String(64), default="15 – 30 minutes", nullable=False)
    created_at = Column(DateTime, default=utcnow, nullable=False)

    progress_records = relationship(
        "LessonProgress", back_populates="user", cascade="all, delete-orphan"
    )
    practice_sessions = relationship(
        "PracticeSession", back_populates="user", cascade="all, delete-orphan"
    )
    favorite_songs = relationship(
        "FavoriteSong", back_populates="user", cascade="all, delete-orphan"
    )
    skills = relationship(
        "UserSkillStat", back_populates="user", cascade="all, delete-orphan"
    )
    achievements = relationship(
        "UserAchievement", back_populates="user", cascade="all, delete-orphan"
    )
    song_progress = relationship(
        "SongLearningProgress", back_populates="user", cascade="all, delete-orphan"
    )
    song_performances = relationship(
        "SongPerformanceResult", back_populates="user", cascade="all, delete-orphan"
    )
    guitar_fretboard_progress = relationship(
        "GuitarFretboardProgress",
        back_populates="user",
        uselist=False,
        cascade="all, delete-orphan",
    )
    uploaded_media = relationship("MediaAsset", back_populates="uploader")

    # Backward-compatible property aliases for existing API consumers/tests
    @property
    def name(self) -> str:
        return self.username

    @property
    def active_instrument(self) -> str:
        return self.selected_instrument

    @property
    def streak_count(self) -> int:
        return self.streak_days


class Instrument(Base):
    __tablename__ = "instruments"

    id = Column(Integer, primary_key=True, index=True)
    slug = Column(String(50), unique=True, index=True, nullable=False)
    name = Column(String(120), nullable=False)
    world_name = Column(String(120), nullable=False)
    mentor_name = Column(String(120), nullable=False)
    description = Column(Text, nullable=True)
    category = Column(String(100), nullable=True)
    icon = Column(String(32), nullable=True)
    accent_color = Column(String(32), nullable=True)
    metadata_json = Column(Text, nullable=True)

    lessons = relationship("Lesson", back_populates="instrument")
    songs = relationship("Song", back_populates="instrument")
    media_assets = relationship("MediaAsset", back_populates="instrument")


class Lesson(Base):
    __tablename__ = "lessons"

    id = Column(Integer, primary_key=True, index=True)
    slug = Column(String(120), unique=True, index=True, nullable=False)
    instrument_slug = Column(
        String(50),
        ForeignKey("instruments.slug", ondelete="CASCADE"),
        index=True,
        nullable=False,
    )
    module_number = Column(Integer, default=1, nullable=False)
    lesson_number = Column(Integer, default=1, nullable=False)
    act_number = Column(Integer, default=1, nullable=False)
    difficulty = Column(String(32), default="beginner", nullable=False)
    mentor_name = Column(String(64), default="Vibe", nullable=False)
    title = Column(String(255), nullable=False)
    learning_objective = Column(Text, nullable=True)
    description = Column(Text, nullable=True)
    content_json = Column(Text, nullable=True)
    video_url = Column(String(512), nullable=True)
    artwork_url = Column(String(512), nullable=True)
    duration_minutes = Column(Integer, default=10, nullable=False)
    xp_reward = Column(Integer, default=50, nullable=False)
    created_at = Column(DateTime, default=utcnow, nullable=False)

    instrument = relationship("Instrument", back_populates="lessons")
    progress_entries = relationship(
        "LessonProgress", back_populates="lesson", cascade="all, delete-orphan"
    )


class LessonProgress(Base):
    __tablename__ = "lesson_progress"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(
        Integer, ForeignKey("users.id", ondelete="CASCADE"), index=True, nullable=False
    )
    lesson_id = Column(
        Integer, ForeignKey("lessons.id", ondelete="CASCADE"), index=True, nullable=True
    )
    lesson_slug = Column(String(120), index=True, nullable=True)
    instrument_slug = Column(String(50), index=True, default="guitar", nullable=False)
    status = Column(
        String(32), default="available", nullable=False
    )  # 'locked' | 'available' | 'in_progress' | 'completed'
    stars = Column(Integer, default=0, nullable=False)
    score = Column(Float, default=0.0, nullable=False)
    current_step_index = Column(Integer, default=0, nullable=False)
    updated_at = Column(DateTime, default=utcnow, onupdate=utcnow, nullable=False)

    user = relationship("User", back_populates="progress_records")
    lesson = relationship("Lesson", back_populates="progress_entries")

    @property
    def instrument(self) -> str:
        return self.instrument_slug

    @property
    def accuracy(self) -> float:
        return self.score

    @property
    def last_updated(self) -> datetime.datetime:
        return self.updated_at


class Song(Base):
    __tablename__ = "songs"

    id = Column(Integer, primary_key=True, index=True)
    slug = Column(String(120), unique=True, index=True, nullable=True)
    title = Column(String(255), index=True, nullable=False)
    artist = Column(String(255), index=True, nullable=False)
    instrument_slug = Column(
        String(50),
        ForeignKey("instruments.slug", ondelete="CASCADE"),
        index=True,
        nullable=False,
    )
    difficulty = Column(String(64), index=True, default="Beginner", nullable=False)
    category = Column(String(100), index=True, default="General", nullable=False)
    mood = Column(String(64), index=True, default="Inspiring", nullable=False)
    bpm = Column(Integer, default=90, nullable=False)
    time_signature = Column(String(16), default="4/4", nullable=False)
    musical_key = Column(String(32), default="C Major", nullable=False)
    featured = Column(Boolean, default=False, nullable=False)
    description = Column(Text, nullable=True)
    has_licensed_recording = Column(Boolean, default=False, nullable=False)
    duration_sec = Column(Integer, default=180, nullable=False)
    audio_url = Column(String(512), nullable=True)
    artwork_url = Column(String(512), nullable=True)
    notes_json = Column(Text, nullable=True)
    created_at = Column(DateTime, default=utcnow, nullable=False)

    instrument = relationship("Instrument", back_populates="songs")
    arrangements = relationship(
        "SongArrangement", back_populates="song", cascade="all, delete-orphan"
    )
    favorites = relationship(
        "FavoriteSong", back_populates="song", cascade="all, delete-orphan"
    )
    learning_progress = relationship(
        "SongLearningProgress", back_populates="song", cascade="all, delete-orphan"
    )
    performance_results = relationship(
        "SongPerformanceResult", back_populates="song", cascade="all, delete-orphan"
    )


class SongArrangement(Base):
    __tablename__ = "song_arrangements"
    __table_args__ = (
        UniqueConstraint("song_id", "instrument_slug", name="uq_song_instrument_arrangement"),
    )

    id = Column(Integer, primary_key=True, index=True)
    song_id = Column(
        Integer, ForeignKey("songs.id", ondelete="CASCADE"), index=True, nullable=False
    )
    instrument_slug = Column(
        String(50),
        ForeignKey("instruments.slug", ondelete="CASCADE"),
        index=True,
        nullable=False,
    )
    difficulty = Column(String(64), default="Beginner", nullable=False)
    tempo_bpm = Column(Integer, default=90, nullable=False)
    time_signature = Column(String(16), default="4/4", nullable=False)
    musical_key = Column(String(32), default="C Major", nullable=False)
    tuning_json = Column(Text, nullable=True)
    chords_json = Column(Text, nullable=True)
    strumming_pattern = Column(String(120), nullable=True)
    playback_source = Column(String(32), default="arrangement_synth", nullable=False)
    audio_asset_id = Column(
        Integer, ForeignKey("media_assets.id", ondelete="SET NULL"), nullable=True
    )
    sections_json = Column(Text, nullable=True)
    notes_json = Column(Text, nullable=True)
    created_at = Column(DateTime, default=utcnow, nullable=False)

    song = relationship("Song", back_populates="arrangements")
    sections = relationship(
        "SongSection",
        back_populates="arrangement",
        cascade="all, delete-orphan",
        order_by="SongSection.section_order.asc()",
    )


class SongSection(Base):
    __tablename__ = "song_sections"

    id = Column(Integer, primary_key=True, index=True)
    arrangement_id = Column(
        Integer,
        ForeignKey("song_arrangements.id", ondelete="CASCADE"),
        index=True,
        nullable=False,
    )
    section_order = Column(Integer, default=1, nullable=False)
    name = Column(String(64), nullable=False)
    start_time_sec = Column(Float, default=0.0, nullable=False)
    end_time_sec = Column(Float, default=10.0, nullable=False)
    chords_json = Column(Text, nullable=True)
    notes_json = Column(Text, nullable=True)
    description = Column(Text, nullable=True)

    arrangement = relationship("SongArrangement", back_populates="sections")


class SongLearningProgress(Base):
    __tablename__ = "song_learning_progress"
    __table_args__ = (
        UniqueConstraint(
            "user_id",
            "song_id",
            "instrument_slug",
            name="uq_user_song_inst_progress",
        ),
    )

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(
        Integer, ForeignKey("users.id", ondelete="CASCADE"), index=True, nullable=False
    )
    song_id = Column(
        Integer, ForeignKey("songs.id", ondelete="CASCADE"), index=True, nullable=False
    )
    instrument_slug = Column(String(50), index=True, nullable=False)
    last_mode = Column(String(32), default="learn", nullable=False)
    completed_sections_json = Column(Text, default="[]", nullable=False)
    current_section_name = Column(String(64), nullable=True)
    current_time_sec = Column(Float, default=0.0, nullable=False)
    best_accuracy = Column(Float, default=0.0, nullable=False)
    attempts = Column(Integer, default=0, nullable=False)
    last_played_at = Column(DateTime, default=utcnow, nullable=False)
    updated_at = Column(DateTime, default=utcnow, onupdate=utcnow, nullable=False)

    user = relationship("User", back_populates="song_progress")
    song = relationship("Song", back_populates="learning_progress")


class SongPerformanceResult(Base):
    __tablename__ = "song_performance_results"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(
        Integer, ForeignKey("users.id", ondelete="CASCADE"), index=True, nullable=False
    )
    song_id = Column(
        Integer, ForeignKey("songs.id", ondelete="CASCADE"), index=True, nullable=False
    )
    instrument_slug = Column(String(50), index=True, nullable=False)
    mode = Column(String(32), default="performance", nullable=False)
    section_name = Column(String(64), nullable=True)
    accuracy_pct = Column(Float, default=0.0, nullable=False)
    correct_notes = Column(Integer, default=0, nullable=False)
    timing_issues = Column(Integer, default=0, nullable=False)
    missed_notes = Column(Integer, default=0, nullable=False)
    duration_seconds = Column(Integer, default=0, nullable=False)
    used_microphone = Column(Boolean, default=False, nullable=False)
    created_at = Column(DateTime, default=utcnow, nullable=False)

    user = relationship("User", back_populates="song_performances")
    song = relationship("Song", back_populates="performance_results")


class FavoriteSong(Base):
    __tablename__ = "favorite_songs"
    __table_args__ = (UniqueConstraint("user_id", "song_id", name="uq_user_favorite_song"),)

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(
        Integer, ForeignKey("users.id", ondelete="CASCADE"), index=True, nullable=False
    )
    song_id = Column(
        Integer, ForeignKey("songs.id", ondelete="CASCADE"), index=True, nullable=False
    )
    created_at = Column(DateTime, default=utcnow, nullable=False)

    user = relationship("User", back_populates="favorite_songs")
    song = relationship("Song", back_populates="favorites")


class PracticeSession(Base):
    __tablename__ = "practice_sessions"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(
        Integer, ForeignKey("users.id", ondelete="CASCADE"), index=True, nullable=True
    )
    instrument_slug = Column(String(50), index=True, nullable=False)
    mode = Column(String(100), default="Free Practice", nullable=False)
    exercise_name = Column(String(255), nullable=True)
    category = Column(String(100), default="Technique", nullable=False)
    bpm = Column(Integer, nullable=True)
    duration_seconds = Column(Integer, default=0, nullable=False)
    accuracy_score = Column(Float, default=0.0, nullable=False)
    notes_played = Column(Integer, default=0, nullable=False)
    clean_repetitions = Column(Integer, default=0, nullable=False)
    created_at = Column(DateTime, default=utcnow, nullable=False)

    user = relationship("User", back_populates="practice_sessions")

    @property
    def instrument(self) -> str:
        return self.instrument_slug

    @property
    def duration_minutes(self) -> int:
        return max(0, round(self.duration_seconds / 60))


class Achievement(Base):
    __tablename__ = "achievements"

    id = Column(Integer, primary_key=True, index=True)
    slug = Column(String(100), unique=True, index=True, nullable=False)
    title = Column(String(255), nullable=False)
    description = Column(Text, nullable=True)
    icon = Column(String(64), nullable=True)
    xp_reward = Column(Integer, default=25, nullable=False)
    criteria_type = Column(String(64), nullable=True)
    criteria_threshold = Column(Integer, default=1, nullable=False)

    user_unlocks = relationship(
        "UserAchievement", back_populates="achievement", cascade="all, delete-orphan"
    )


class UserAchievement(Base):
    __tablename__ = "user_achievements"
    __table_args__ = (
        UniqueConstraint("user_id", "achievement_id", name="uq_user_achievement"),
    )

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(
        Integer, ForeignKey("users.id", ondelete="CASCADE"), index=True, nullable=False
    )
    achievement_id = Column(
        Integer,
        ForeignKey("achievements.id", ondelete="CASCADE"),
        index=True,
        nullable=False,
    )
    unlocked_at = Column(DateTime, default=utcnow, nullable=False)

    user = relationship("User", back_populates="achievements")
    achievement = relationship("Achievement", back_populates="user_unlocks")


class MediaAsset(Base):
    __tablename__ = "media_assets"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255), nullable=False)
    media_type = Column(String(64), nullable=False)  # video, audio, image, sheet_music
    url = Column(String(512), nullable=False)
    instrument_slug = Column(
        String(50),
        ForeignKey("instruments.slug", ondelete="SET NULL"),
        index=True,
        nullable=True,
    )
    uploaded_by = Column(
        Integer, ForeignKey("users.id", ondelete="SET NULL"), index=True, nullable=True
    )
    created_at = Column(DateTime, default=utcnow, nullable=False)

    instrument = relationship("Instrument", back_populates="media_assets")
    uploader = relationship("User", back_populates="uploaded_media")


class UserSkillStat(Base):
    __tablename__ = "user_skill_stats"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(
        Integer, ForeignKey("users.id", ondelete="CASCADE"), index=True, nullable=True
    )
    instrument = Column(String(50), index=True, nullable=False)
    skill_id = Column(String(100), index=True, nullable=False)
    skill_name = Column(String(255), nullable=False)
    status = Column(String(50), default="NOT_LEARNED", nullable=False)
    practice_count = Column(Integer, default=0, nullable=False)
    best_bpm = Column(Integer, nullable=True)
    last_practiced = Column(DateTime, default=utcnow, nullable=False)

    user = relationship("User", back_populates="skills")


class GuitarFretboardProgress(Base):
    """Stores persistent Guitar-only Fretboard Mastery progress, exercise telemetry, and daily routine history."""

    __tablename__ = "guitar_fretboard_progress"
    __table_args__ = (
        UniqueConstraint("user_id", name="uq_user_guitar_fretboard_progress"),
    )

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(
        Integer, ForeignKey("users.id", ondelete="CASCADE"), index=True, nullable=False
    )
    instrument_slug = Column(String(50), default="guitar", nullable=False)
    current_lesson = Column(Integer, default=1, nullable=False)
    completed_lessons_json = Column(Text, default="[]", nullable=False)
    exercise_results_json = Column(Text, default="{}", nullable=False)
    correct_note_identifications = Column(Integer, default=0, nullable=False)
    total_note_attempts = Column(Integer, default=0, nullable=False)
    practice_duration_seconds = Column(Integer, default=0, nullable=False)
    daily_history_json = Column(Text, default="{}", nullable=False)
    updated_at = Column(DateTime, default=utcnow, onupdate=utcnow, nullable=False)

    user = relationship("User", back_populates="guitar_fretboard_progress")
