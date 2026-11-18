from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import Lesson, LessonProgress, User, utcnow
from ..schemas import (
    LessonProgressRecordOut,
    LessonProgressUpsert,
    ProgressSummaryResponse,
)
from ..services.achievements import compute_level_from_xp, evaluate_user_achievements
from ..services.security import get_current_user

router = APIRouter(prefix="/api/progress", tags=["Progress"])


def _resolve_lesson(db: Session, lesson_ref: str) -> Optional[Lesson]:
    if lesson_ref.isdigit():
        lesson = db.query(Lesson).filter(Lesson.id == int(lesson_ref)).first()
        if lesson:
            return lesson
    return db.query(Lesson).filter(Lesson.slug == lesson_ref).first()


@router.get("", response_model=ProgressSummaryResponse)
def get_user_progress(
    instrument: Optional[str] = None,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    query = db.query(LessonProgress).filter(LessonProgress.user_id == current_user.id)
    if instrument:
        query = query.filter(LessonProgress.instrument_slug == instrument.strip().lower())

    rows = query.order_by(LessonProgress.updated_at.desc()).all()
    completed_count = sum(1 for r in rows if r.status == "completed")
    in_progress_count = sum(1 for r in rows if r.status == "in_progress")
    total_stars = sum(r.stars or 0 for r in rows)

    return ProgressSummaryResponse(
        user_id=current_user.id,
        xp=current_user.xp,
        level=current_user.level,
        streak_days=current_user.streak_days,
        completed_count=completed_count,
        in_progress_count=in_progress_count,
        total_stars=total_stars,
        lessons=[LessonProgressRecordOut.model_validate(r) for r in rows],
    )


@router.post("/lessons/{lesson_id}", response_model=LessonProgressRecordOut)
def upsert_lesson_progress(
    lesson_id: str,
    payload: LessonProgressUpsert,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    lesson = _resolve_lesson(db, lesson_id)
    if lesson is None and lesson_id.isdigit():
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Lesson '{lesson_id}' not found.",
        )

    if lesson is not None:
        record = (
            db.query(LessonProgress)
            .filter(
                LessonProgress.user_id == current_user.id,
                LessonProgress.lesson_id == lesson.id,
            )
            .first()
        )
        resolved_slug = lesson.slug
        resolved_instrument = lesson.instrument_slug
        lesson_xp_reward = lesson.xp_reward
    else:
        record = (
            db.query(LessonProgress)
            .filter(
                LessonProgress.user_id == current_user.id,
                LessonProgress.lesson_slug == lesson_id,
            )
            .first()
        )
        resolved_slug = lesson_id
        resolved_instrument = (
            payload.instrument_slug or current_user.selected_instrument or "guitar"
        ).strip().lower()
        lesson_xp_reward = 50

    now = utcnow()
    was_completed = record is not None and record.status == "completed"
    xp_awarded = 0

    if not record:
        record = LessonProgress(
            user_id=current_user.id,
            lesson_id=lesson.id if lesson else None,
            lesson_slug=resolved_slug,
            instrument_slug=resolved_instrument,
            status=payload.status,
            stars=payload.stars,
            score=payload.score,
            current_step_index=payload.current_step_index,
            updated_at=now,
        )
        db.add(record)
    else:
        # Never regress completed status accidentally unless explicitly requested
        record.status = payload.status
        record.stars = max(record.stars, payload.stars)
        record.score = max(record.score, payload.score)
        record.current_step_index = payload.current_step_index
        record.updated_at = now

    if payload.status == "completed" and not was_completed:
        xp_awarded = lesson_xp_reward
        current_user.xp += xp_awarded
        current_user.level = compute_level_from_xp(current_user.xp)
        if current_user.streak_days == 0:
            current_user.streak_days = 1

    db.flush()
    evaluate_user_achievements(db, current_user)
    db.commit()
    db.refresh(record)
    db.refresh(current_user)

    out = LessonProgressRecordOut.model_validate(record)
    out.xp_awarded = xp_awarded
    out.user_xp = current_user.xp
    out.user_level = current_user.level
    return out
