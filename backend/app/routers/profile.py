from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import func
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import (
    Achievement,
    FavoriteSong,
    Instrument,
    LessonProgress,
    PracticeSession,
    User,
    UserAchievement,
)
from ..schemas import (
    ProfileResponse,
    ProfileStats,
    ProfileUpdate,
    UserAchievementOut,
    UserOut,
)
from ..services.security import get_current_user

router = APIRouter(prefix="/api/profile", tags=["Profile"])


def _build_profile_response(user: User, db: Session) -> ProfileResponse:
    lessons_completed = (
        db.query(LessonProgress)
        .filter(LessonProgress.user_id == user.id, LessonProgress.status == "completed")
        .count()
    )
    lessons_in_progress = (
        db.query(LessonProgress)
        .filter(LessonProgress.user_id == user.id, LessonProgress.status == "in_progress")
        .count()
    )
    total_stars = (
        db.query(func.coalesce(func.sum(LessonProgress.stars), 0))
        .filter(LessonProgress.user_id == user.id)
        .scalar()
        or 0
    )

    practice_sessions = (
        db.query(PracticeSession).filter(PracticeSession.user_id == user.id).all()
    )
    practice_sessions_count = len(practice_sessions)
    total_practice_seconds = sum(s.duration_seconds or 0 for s in practice_sessions)
    total_notes_played = sum(s.notes_played or 0 for s in practice_sessions)
    accuracy_values = [s.accuracy_score for s in practice_sessions if s.accuracy_score and s.accuracy_score > 0]
    average_accuracy = (
        round(sum(accuracy_values) / len(accuracy_values), 1) if accuracy_values else 0.0
    )

    favorite_songs_count = (
        db.query(FavoriteSong).filter(FavoriteSong.user_id == user.id).count()
    )

    unlocked_rows = (
        db.query(UserAchievement, Achievement)
        .join(Achievement, UserAchievement.achievement_id == Achievement.id)
        .filter(UserAchievement.user_id == user.id)
        .order_by(UserAchievement.unlocked_at.desc())
        .all()
    )
    achievements_list = [
        UserAchievementOut(
            slug=ach.slug,
            title=ach.title,
            description=ach.description,
            icon=ach.icon,
            xp_reward=ach.xp_reward,
            unlocked_at=ua.unlocked_at,
        )
        for ua, ach in unlocked_rows
    ]

    stats = ProfileStats(
        lessons_completed=lessons_completed,
        lessons_in_progress=lessons_in_progress,
        total_stars=int(total_stars),
        practice_sessions_count=practice_sessions_count,
        total_practice_seconds=int(total_practice_seconds),
        total_practice_minutes=round(total_practice_seconds / 60),
        average_accuracy=average_accuracy,
        total_notes_played=int(total_notes_played),
        favorite_songs_count=favorite_songs_count,
        achievements_unlocked=len(achievements_list),
    )

    return ProfileResponse(
        user=UserOut.model_validate(user),
        stats=stats,
        achievements=achievements_list,
    )


@router.get("", response_model=ProfileResponse)
def get_profile(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return _build_profile_response(current_user, db)


@router.patch("", response_model=ProfileResponse)
def update_profile(
    payload: ProfileUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    if payload.username is not None:
        current_user.username = payload.username.strip()
    if payload.avatar_url is not None:
        current_user.avatar_url = payload.avatar_url.strip() or None
    if payload.experience_level is not None:
        current_user.experience_level = payload.experience_level.strip()
    if payload.selected_instrument is not None:
        slug = payload.selected_instrument.strip().lower()
        valid = db.query(Instrument).filter(Instrument.slug == slug).first()
        if not valid:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Unsupported instrument '{payload.selected_instrument}'.",
            )
        current_user.selected_instrument = slug

    db.commit()
    db.refresh(current_user)
    return _build_profile_response(current_user, db)
