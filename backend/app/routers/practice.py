import json
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import (
    GuitarFretboardProgress,
    LessonProgress,
    PracticeSession,
    User,
    UserSkillStat,
    utcnow,
)
from ..schemas import (
    GuitarFretboardProgressOut,
    GuitarFretboardProgressUpdate,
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


def _safe_json_loads(raw: Optional[str], fallback):
    if not raw:
        return fallback
    try:
        parsed = json.loads(raw)
        return parsed if isinstance(parsed, type(fallback)) else fallback
    except Exception:
        return fallback


def _serialize_fretboard_progress(rec: Optional[GuitarFretboardProgress]) -> GuitarFretboardProgressOut:
    if rec is None:
        return GuitarFretboardProgressOut()
    return GuitarFretboardProgressOut(
        instrument_slug=rec.instrument_slug or "guitar",
        current_lesson=max(1, min(10, int(rec.current_lesson or 1))),
        completed_lessons=_safe_json_loads(rec.completed_lessons_json, []),
        exercise_results=_safe_json_loads(rec.exercise_results_json, {}),
        correct_note_identifications=int(rec.correct_note_identifications or 0),
        total_note_attempts=int(rec.total_note_attempts or 0),
        practice_duration_seconds=int(rec.practice_duration_seconds or 0),
        daily_history=_safe_json_loads(rec.daily_history_json, {}),
        updated_at=rec.updated_at,
    )


@router.get("/fretboard/progress", response_model=GuitarFretboardProgressOut)
def get_guitar_fretboard_progress(
    current_user: Optional[User] = Depends(get_optional_user),
    db: Session = Depends(get_db),
):
    if current_user is None:
        return GuitarFretboardProgressOut()
    rec = (
        db.query(GuitarFretboardProgress)
        .filter(GuitarFretboardProgress.user_id == current_user.id)
        .first()
    )
    return _serialize_fretboard_progress(rec)


@router.put("/fretboard/progress", response_model=GuitarFretboardProgressOut)
def save_guitar_fretboard_progress(
    payload: GuitarFretboardProgressUpdate,
    current_user: Optional[User] = Depends(get_optional_user),
    db: Session = Depends(get_db),
):
    if current_user is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication required to persist guitar fretboard progress.",
        )

    rec = (
        db.query(GuitarFretboardProgress)
        .filter(GuitarFretboardProgress.user_id == current_user.id)
        .first()
    )
    now = utcnow()
    if not rec:
        rec = GuitarFretboardProgress(
            user_id=current_user.id,
            instrument_slug="guitar",
            current_lesson=payload.current_lesson,
            completed_lessons_json=json.dumps(payload.completed_lessons),
            exercise_results_json=json.dumps(payload.exercise_results),
            correct_note_identifications=payload.correct_note_identifications,
            total_note_attempts=payload.total_note_attempts,
            practice_duration_seconds=payload.practice_duration_seconds,
            daily_history_json=json.dumps(payload.daily_history),
            updated_at=now,
        )
        db.add(rec)
    else:
        # Merge completed lessons monotonically so offline edits are never wiped
        existing_completed = _safe_json_loads(rec.completed_lessons_json, [])
        merged_completed = list(dict.fromkeys([*existing_completed, *payload.completed_lessons]))
        existing_exercises = _safe_json_loads(rec.exercise_results_json, {})
        existing_exercises.update(payload.exercise_results or {})
        existing_daily = _safe_json_loads(rec.daily_history_json, {})
        for day_key, entry in (payload.daily_history or {}).items():
            if isinstance(entry, dict):
                prev_day = existing_daily.get(day_key) if isinstance(existing_daily.get(day_key), dict) else {}
                prev_blocks = prev_day.get("blocks_completed") or []
                new_blocks = entry.get("blocks_completed") or entry.get("blocksCompleted") or []
                existing_daily[day_key] = {
                    "seconds": max(int(prev_day.get("seconds") or 0), int(entry.get("seconds") or 0)),
                    "blocks_completed": list(dict.fromkeys([*prev_blocks, *new_blocks])),
                    "correct_notes": max(int(prev_day.get("correct_notes") or 0), int(entry.get("correct_notes") or entry.get("correctNotes") or 0)),
                    "exercises_completed": max(int(prev_day.get("exercises_completed") or 0), int(entry.get("exercises_completed") or entry.get("exercisesCompleted") or 0)),
                }

        rec.current_lesson = payload.current_lesson
        rec.completed_lessons_json = json.dumps(merged_completed)
        rec.exercise_results_json = json.dumps(existing_exercises)
        rec.correct_note_identifications = max(
            int(rec.correct_note_identifications or 0),
            int(payload.correct_note_identifications or 0),
        )
        rec.total_note_attempts = max(
            int(rec.total_note_attempts or 0),
            int(payload.total_note_attempts or 0),
        )
        rec.practice_duration_seconds = max(
            int(rec.practice_duration_seconds or 0),
            int(payload.practice_duration_seconds or 0),
        )
        rec.daily_history_json = json.dumps(existing_daily)
        rec.updated_at = now

    db.commit()
    db.refresh(rec)
    return _serialize_fretboard_progress(rec)
