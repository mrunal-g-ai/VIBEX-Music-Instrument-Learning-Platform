import datetime
from sqlalchemy import Column, Integer, String, Float, Boolean, DateTime, ForeignKey, Text
from sqlalchemy.orm import relationship
from .database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), unique=True, index=True, nullable=False)
    name = Column(String(255), nullable=False)
    hashed_password = Column(String(255), nullable=False)
    active_instrument = Column(String(50), default="guitar")
    experience_level = Column(String(50), default="Beginner")
    streak_count = Column(Integer, default=7)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    progress_records = relationship("LessonProgress", back_populates="user", cascade="all, delete-orphan")
    practice_sessions = relationship("PracticeSession", back_populates="user", cascade="all, delete-orphan")
    skills = relationship("UserSkillStat", back_populates="user", cascade="all, delete-orphan")
    achievements = relationship("UserAchievement", back_populates="user", cascade="all, delete-orphan")


class LessonProgress(Base):
    __tablename__ = "lesson_progress"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), index=True, nullable=False)
    instrument = Column(String(50), index=True, nullable=False)
    lesson_id = Column(String(100), index=True, nullable=False)
    status = Column(String(50), default="not_started")  # not_started, in_progress, completed, mastered
    accuracy = Column(Float, default=0.0)
    current_step_index = Column(Integer, default=0)
    last_updated = Column(DateTime, default=datetime.datetime.utcnow)

    user = relationship("User", back_populates="progress_records")


class PracticeSession(Base):
    __tablename__ = "practice_sessions"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), index=True, nullable=False)
    instrument = Column(String(50), index=True, nullable=False)
    exercise_name = Column(String(255), nullable=False)
    category = Column(String(100), default="Technique")
    duration_minutes = Column(Integer, default=15)
    bpm = Column(Integer, nullable=True)
    clean_repetitions = Column(Integer, default=0)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    user = relationship("User", back_populates="practice_sessions")


class UserSkillStat(Base):
    __tablename__ = "user_skill_stats"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), index=True, nullable=False)
    instrument = Column(String(50), index=True, nullable=False)
    skill_id = Column(String(100), index=True, nullable=False)
    skill_name = Column(String(255), nullable=False)
    status = Column(String(50), default="NOT_LEARNED")  # NOT_LEARNED, LEARNED, PRACTICING, IMPROVING, MASTERED
    practice_count = Column(Integer, default=0)
    best_bpm = Column(Integer, nullable=True)
    last_practiced = Column(DateTime, default=datetime.datetime.utcnow)

    user = relationship("User", back_populates="skills")


class UserAchievement(Base):
    __tablename__ = "user_achievements"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), index=True, nullable=False)
    achievement_id = Column(String(100), index=True, nullable=False)
    title = Column(String(255), nullable=False)
    description = Column(Text, nullable=True)
    unlocked_at = Column(DateTime, default=datetime.datetime.utcnow)

    user = relationship("User", back_populates="achievements")
