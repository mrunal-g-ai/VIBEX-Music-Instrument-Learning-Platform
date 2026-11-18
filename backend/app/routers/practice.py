from typing import List, Optional
from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import LessonProgress, PracticeSession, User, UserSkillStat, utcnow
from ..schemas import (
    LessonProgressOut,
    LessonProgressUpdate,
    PracticeSessionCreate,
    PracticeSessionOut,
    SkillStatOut,
    SkillStatUpdate,
)
from ..services.achievements import compute_level_from_xp, evaluate_user_achievements
from ..services.security import get_optional_user

router = APIRouter(prefix="/api/practice", tags=["Practice & Progress"])


@router.post("/sessions", response_model=PracticeSessionOut)
def record_practice_session(
    payload: PracticeSessionCreate,
    current_user: Optional[User] = Depends(get_optional_user),
    db: Session = Depends(get_db),
):
    session = PracticeSession(
        user_id=current_user.id if current_user else None,
        instrument_slug=payload.instrument_slug,
        mode=payload.mode or "Free Practice",
        exercise_name=payload.exercise_name,
        category=payload.category or "Technique",
        bpm=payload.bpm,
        duration_seconds=payload.duration_seconds or 0,
        accuracy_score=payload.accuracy_score,
        notes_played=payload.notes_played,
        clean_repetitions=payload.clean_repetitions,
    )
    db.add(session)

    if current_user is not None:
        # Honest XP gain proportional to real practice minutes (capped per session)
        earned_xp = min(100, max(5, round((payload.duration_seconds or 0) / 60) * 5))
        current_user.xp += earned_xp
        current_user.level = compute_level_from_xp(current_user.xp)
        if current_user.streak_days == 0:
            current_user.streak_days = 1
        db.flush()
        evaluate_user_achievements(db, current_user)

    db.commit()
    db.refresh(session)
    return session


@router.get("/sessions", response_model=List[PracticeSessionOut])
def list_practice_sessions(
    instrument: Optional[str] = None,
    mode: Optional[str] = None,
    limit: int = Query(30, ge=1, le=100),
    current_user: Optional[User] = Depends(get_optional_user),
    db: Session = Depends(get_db),
):
    query = db.query(PracticeSession)
    if current_user is not None:
        query = query.filter(PracticeSession.user_id == current_user.id)
    else:
        query = query.filter(PracticeSession.user_id.is_(None))

    if instrument:
        query = query.filter(PracticeSession.instrument_slug == instrument.strip().lower())
    if mode:
        query = query.filter(PracticeSession.mode.ilike(f"%{mode.strip()}%"))

    return query.order_by(PracticeSession.created_at.desc()).limit(limit).all()


@router.post("/skills", response_model=SkillStatOut)
def record_skill_stat(
    payload: SkillStatUpdate,
    current_user: Optional[User] = Depends(get_optional_user),
    db: Session = Depends(get_db),
):
    uid = current_user.id if current_user else None
    query = db.query(UserSkillStat).filter(
        UserSkillStat.instrument == payload.instrument.strip().lower(),
        UserSkillStat.skill_id == payload.skill_id,
    )
    query = query.filter(
        UserSkillStat.user_id == uid if uid is not None else UserSkillStat.user_id.is_(None)
    )
    stat = query.first()

    now = utcnow()
    if not stat:
        stat = UserSkillStat(
            user_id=uid,
            instrument=payload.instrument.strip().lower(),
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
def get_user_skills(
    instrument: Optional[str] = None,
    current_user: Optional[User] = Depends(get_optional_user),
    db: Session = Depends(get_db),
):
    query = db.query(UserSkillStat)
    if current_user is not None:
        query = query.filter(UserSkillStat.user_id == current_user.id)
    else:
        query = query.filter(UserSkillStat.user_id.is_(None))
    if instrument:
        query = query.filter(UserSkillStat.instrument == instrument.strip().lower())
    return query.all()


@router.post("/progress", response_model=LessonProgressOut)
def update_lesson_progress_legacy(
    payload: LessonProgressUpdate,
    current_user: Optional[User] = Depends(get_optional_user),
    db: Session = Depends(get_db),
):
    if current_user is None:
        from fastapi import HTTPException, status

        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication required to save lesson progress.",
        )

    inst = payload.instrument.strip().lower()
    rec = (
        db.query(LessonProgress)
        .filter(
            LessonProgress.user_id == current_user.id,
            LessonProgress.instrument_slug == inst,
            LessonProgress.lesson_slug == payload.lesson_id,
        )
        .first()
    )

    now = utcnow()
    if not rec:
        rec = LessonProgress(
            user_id=current_user.id,
            lesson_slug=payload.lesson_id,
            instrument_slug=inst,
            status=payload.status,
            score=payload.accuracy or 0.0,
            current_step_index=payload.current_step_index or 0,
            updated_at=now,
        )
        db.add(rec)
    else:
        rec.status = payload.status
        if payload.accuracy:
            rec.score = max(rec.score, payload.accuracy)
        if payload.current_step_index is not None:
            rec.current_step_index = payload.current_step_index
        rec.updated_at = now

    db.commit()
    db.refresh(rec)
    return LessonProgressOut(
        id=rec.id,
        instrument=rec.instrument_slug,
        lesson_id=rec.lesson_slug or str(rec.lesson_id),
        status=rec.status,
        accuracy=rec.score,
        current_step_index=rec.current_step_index,
        last_updated=rec.updated_at,
    )


@router.get("/progress", response_model=List[LessonProgressOut])
def get_all_progress_legacy(
    instrument: Optional[str] = None,
    current_user: Optional[User] = Depends(get_optional_user),
    db: Session = Depends(get_db),
):
    if current_user is None:
        return []
    query = db.query(LessonProgress).filter(LessonProgress.user_id == current_user.id)
    if instrument:
        query = query.filter(LessonProgress.instrument_slug == instrument.strip().lower())
    rows = query.all()
    return [
        LessonProgressOut(
            id=r.id,
            instrument=r.instrument_slug,
            lesson_id=r.lesson_slug or str(r.lesson_id),
            status=r.status,
            accuracy=r.score,
            current_step_index=r.current_step_index,
            last_updated=r.updated_at,
        )
        for r in rows
    ]
