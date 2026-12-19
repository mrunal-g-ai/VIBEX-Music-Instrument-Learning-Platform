from typing import List
from sqlalchemy.orm import Session
from ..models import (
    Achievement,
    FavoriteSong,
    LessonProgress,
    PracticeSession,
    User,
    UserAchievement,
)


def compute_level_from_xp(xp: int) -> int:
    return 1 + max(0, xp) // 250


def unlock_achievement_by_slug(db: Session, user: User, slug: str) -> bool:
    achievement = db.query(Achievement).filter(Achievement.slug == slug).first()
    if not achievement:
        return False

    existing = (
        db.query(UserAchievement)
        .filter(
            UserAchievement.user_id == user.id,
            UserAchievement.achievement_id == achievement.id,
        )
        .first()
    )
    if existing:
        return False

    db.add(UserAchievement(user_id=user.id, achievement_id=achievement.id))
    user.xp += achievement.xp_reward
    user.level = compute_level_from_xp(user.xp)
    return True


def evaluate_user_achievements(db: Session, user: User) -> List[str]:
    unlocked: List[str] = []

    completed_lessons = (
        db.query(LessonProgress)
        .filter(LessonProgress.user_id == user.id, LessonProgress.status == "completed")
        .count()
    )
    if completed_lessons >= 1 and unlock_achievement_by_slug(db, user, "first-lesson"):
        unlocked.append("first-lesson")
    if completed_lessons >= 5 and unlock_achievement_by_slug(db, user, "five-lessons"):
        unlocked.append("five-lessons")

    practice_count = (
        db.query(PracticeSession).filter(PracticeSession.user_id == user.id).count()
    )
    if practice_count >= 1 and unlock_achievement_by_slug(db, user, "first-practice"):
        unlocked.append("first-practice")

    high_accuracy = (
        db.query(PracticeSession)
        .filter(PracticeSession.user_id == user.id, PracticeSession.accuracy_score >= 90.0)
        .first()
    )
    if high_accuracy and unlock_achievement_by_slug(db, user, "accuracy-ace"):
        unlocked.append("accuracy-ace")

    fav_count = db.query(FavoriteSong).filter(FavoriteSong.user_id == user.id).count()
    if fav_count >= 1 and unlock_achievement_by_slug(db, user, "song-lover"):
        unlocked.append("song-lover")

    violin_l40_completed = (
        db.query(LessonProgress)
        .filter(
            LessonProgress.user_id == user.id,
            LessonProgress.lesson_slug == "vv_40",
            LessonProgress.status == "completed",
        )
        .first()
    )
    if violin_l40_completed:
        ach = (
            db.query(Achievement)
            .filter(Achievement.slug == "violin-performance-master")
            .first()
        )
        if not ach:
            ach = Achievement(
                slug="violin-performance-master",
                title="VIBEX – VIOLIN PERFORMANCE MASTER",
                description=(
                    "Completed the 40-lesson Violin Valley curriculum and passed "
                    "the Lesson 40 Performance and Audition Preparation assessment."
                ),
                icon="award",
                xp_reward=500,
            )
            db.add(ach)
            db.flush()
        if unlock_achievement_by_slug(db, user, "violin-performance-master"):
            unlocked.append("violin-performance-master")

    return unlocked
