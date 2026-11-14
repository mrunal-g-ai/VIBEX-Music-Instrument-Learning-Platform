import datetime
from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from ..database import get_db
from ..models import User, PracticeSession, UserSkillStat, LessonProgress
from ..schemas import (
    PracticeSessionCreate,
    PracticeSessionOut,
    SkillStatUpdate,
    SkillStatOut,
    LessonProgressUpdate,
    LessonProgressOut,
)

router = APIRouter(prefix="/api/practice", tags=["Practice & Progress"])


def get_default_user_id(db: Session) -> int:
    user = db.query(User).first()
    if not user:
        user = User(
            name="Musician",
            email="user@vibex.music",
            hashed_password="hashed_pwd",
            active_instrument="guitar",
        )
        db.add(user)
        db.commit()
        db.refresh(user)
    return user.id


@router.post("/sessions", response_model=PracticeSessionOut)
def record_practice_session(payload: PracticeSessionCreate, db: Session = Depends(get_db)):
    user_id = get_default_user_id(db)
    session = PracticeSession(
        user_id=user_id,
        instrument=payload.instrument,
        exercise_name=payload.exercise_name,
        category=payload.category or "Technique",
        duration_minutes=payload.duration_minutes,
        bpm=payload.bpm,
        clean_repetitions=payload.clean_repetitions or 0,
    )
    db.add(session)
    db.commit()
    db.refresh(session)
    return session


@router.get("/sessions", response_model=List[PracticeSessionOut])
def list_practice_sessions(
    instrument: Optional[str] = None,
    limit: int = Query(30, le=100),
    db: Session = Depends(get_db)
):
    user_id = get_default_user_id(db)
    query = db.query(PracticeSession).filter(PracticeSession.user_id == user_id)
    if instrument:
        query = query.filter(PracticeSession.instrument == instrument)
    return query.order_by(PracticeSession.created_at.desc()).limit(limit).all()


@router.post("/skills", response_model=SkillStatOut)
def record_skill_stat(payload: SkillStatUpdate, db: Session = Depends(get_db)):
    user_id = get_default_user_id(db)
    stat = (
        db.query(UserSkillStat)
        .filter(
            UserSkillStat.user_id == user_id,
            UserSkillStat.instrument == payload.instrument,
            UserSkillStat.skill_id == payload.skill_id,
        )
        .first()
    )

    now = datetime.datetime.utcnow()
    if not stat:
        stat = UserSkillStat(
            user_id=user_id,
            instrument=payload.instrument,
            skill_id=payload.skill_id,
            skill_name=payload.skill_name,
            status="PRACTICING",
            practice_count=1,
            best_bpm=payload.bpm,
            last_practiced=now,
        )
        db.add(stat)
    else:
        stat.practice_count += 1
        stat.last_practiced = now
        if payload.bpm and (stat.best_bpm is None or payload.bpm > stat.best_bpm):
            stat.best_bpm = payload.bpm

        # Progression logic: 1 -> LEARNED, 3 -> PRACTICING, 6 -> IMPROVING, 10 -> MASTERED
        if stat.practice_count >= 10:
            stat.status = "MASTERED"
        elif stat.practice_count >= 6:
            stat.status = "IMPROVING"
        elif stat.practice_count >= 3:
            stat.status = "PRACTICING"
        else:
            stat.status = "LEARNED"

    db.commit()
    db.refresh(stat)
    return stat


@router.get("/skills", response_model=List[SkillStatOut])
def get_user_skills(instrument: Optional[str] = None, db: Session = Depends(get_db)):
    user_id = get_default_user_id(db)
    query = db.query(UserSkillStat).filter(UserSkillStat.user_id == user_id)
    if instrument:
        query = query.filter(UserSkillStat.instrument == instrument)
    return query.all()


@router.post("/progress", response_model=LessonProgressOut)
def update_lesson_progress(payload: LessonProgressUpdate, db: Session = Depends(get_db)):
    user_id = get_default_user_id(db)
    rec = (
        db.query(LessonProgress)
        .filter(
            LessonProgress.user_id == user_id,
            LessonProgress.instrument == payload.instrument,
            LessonProgress.lesson_id == payload.lesson_id,
        )
        .first()
    )

    now = datetime.datetime.utcnow()
    if not rec:
        rec = LessonProgress(
            user_id=user_id,
            instrument=payload.instrument,
            lesson_id=payload.lesson_id,
            status=payload.status,
            accuracy=payload.accuracy or 0.0,
            current_step_index=payload.current_step_index or 0,
            last_updated=now,
        )
        db.add(rec)
    else:
        rec.status = payload.status
        if payload.accuracy:
            rec.accuracy = max(rec.accuracy, payload.accuracy)
        if payload.current_step_index is not None:
            rec.current_step_index = payload.current_step_index
        rec.last_updated = now

    db.commit()
    db.refresh(rec)
    return rec


@router.get("/progress", response_model=List[LessonProgressOut])
def get_all_progress(instrument: Optional[str] = None, db: Session = Depends(get_db)):
    user_id = get_default_user_id(db)
    query = db.query(LessonProgress).filter(LessonProgress.user_id == user_id)
    if instrument:
        query = query.filter(LessonProgress.instrument == instrument)
    return query.all()
