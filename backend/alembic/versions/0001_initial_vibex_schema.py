"""Initial VIBEX production schema

Revision ID: 0001_initial_vibex_schema
Revises:
Create Date: 2026-11-18 00:00:00.000000
"""
from typing import Sequence, Union
from alembic import op
import sqlalchemy as sa

# revision identifiers, used by Alembic.
revision: str = "0001_initial_vibex_schema"
down_revision: Union[str, None] = None
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.create_table(
        "users",
        sa.Column("id", sa.Integer(), nullable=False),
        sa.Column("email", sa.String(length=255), nullable=False),
        sa.Column("username", sa.String(length=120), nullable=False),
        sa.Column("hashed_password", sa.String(length=255), nullable=False),
        sa.Column("avatar_url", sa.String(length=512), nullable=True),
        sa.Column("selected_instrument", sa.String(length=50), nullable=False, server_default="guitar"),
        sa.Column("experience_level", sa.String(length=50), nullable=False, server_default="Beginner"),
        sa.Column("role", sa.String(length=32), nullable=False, server_default="learner"),
        sa.Column("level", sa.Integer(), nullable=False, server_default="1"),
        sa.Column("xp", sa.Integer(), nullable=False, server_default="0"),
        sa.Column("streak_days", sa.Integer(), nullable=False, server_default="0"),
        sa.Column("created_at", sa.DateTime(), nullable=False),
        sa.PrimaryKeyConstraint("id"),
    )
    op.create_index("ix_users_id", "users", ["id"], unique=False)
    op.create_index("ix_users_email", "users", ["email"], unique=True)
    op.create_index("ix_users_username", "users", ["username"], unique=False)

    op.create_table(
        "instruments",
        sa.Column("id", sa.Integer(), nullable=False),
        sa.Column("slug", sa.String(length=50), nullable=False),
        sa.Column("name", sa.String(length=120), nullable=False),
        sa.Column("world_name", sa.String(length=120), nullable=False),
        sa.Column("mentor_name", sa.String(length=120), nullable=False),
        sa.Column("description", sa.Text(), nullable=True),
        sa.Column("category", sa.String(length=100), nullable=True),
        sa.Column("icon", sa.String(length=32), nullable=True),
        sa.Column("accent_color", sa.String(length=32), nullable=True),
        sa.Column("metadata_json", sa.Text(), nullable=True),
        sa.PrimaryKeyConstraint("id"),
    )
    op.create_index("ix_instruments_id", "instruments", ["id"], unique=False)
    op.create_index("ix_instruments_slug", "instruments", ["slug"], unique=True)

    op.create_table(
        "lessons",
        sa.Column("id", sa.Integer(), nullable=False),
        sa.Column("slug", sa.String(length=120), nullable=False),
        sa.Column("instrument_slug", sa.String(length=50), nullable=False),
        sa.Column("module_number", sa.Integer(), nullable=False, server_default="1"),
        sa.Column("lesson_number", sa.Integer(), nullable=False, server_default="1"),
        sa.Column("title", sa.String(length=255), nullable=False),
        sa.Column("description", sa.Text(), nullable=True),
        sa.Column("video_url", sa.String(length=512), nullable=True),
        sa.Column("artwork_url", sa.String(length=512), nullable=True),
        sa.Column("duration_minutes", sa.Integer(), nullable=False, server_default="10"),
        sa.Column("xp_reward", sa.Integer(), nullable=False, server_default="50"),
        sa.Column("created_at", sa.DateTime(), nullable=False),
        sa.ForeignKeyConstraint(["instrument_slug"], ["instruments.slug"], ondelete="CASCADE"),
        sa.PrimaryKeyConstraint("id"),
    )
    op.create_index("ix_lessons_id", "lessons", ["id"], unique=False)
    op.create_index("ix_lessons_slug", "lessons", ["slug"], unique=True)
    op.create_index("ix_lessons_instrument_slug", "lessons", ["instrument_slug"], unique=False)

    op.create_table(
        "lesson_progress",
        sa.Column("id", sa.Integer(), nullable=False),
        sa.Column("user_id", sa.Integer(), nullable=False),
        sa.Column("lesson_id", sa.Integer(), nullable=True),
        sa.Column("lesson_slug", sa.String(length=120), nullable=True),
        sa.Column("instrument_slug", sa.String(length=50), nullable=False, server_default="guitar"),
        sa.Column("status", sa.String(length=32), nullable=False, server_default="available"),
        sa.Column("stars", sa.Integer(), nullable=False, server_default="0"),
        sa.Column("score", sa.Float(), nullable=False, server_default="0"),
        sa.Column("current_step_index", sa.Integer(), nullable=False, server_default="0"),
        sa.Column("updated_at", sa.DateTime(), nullable=False),
        sa.ForeignKeyConstraint(["lesson_id"], ["lessons.id"], ondelete="CASCADE"),
        sa.ForeignKeyConstraint(["user_id"], ["users.id"], ondelete="CASCADE"),
        sa.PrimaryKeyConstraint("id"),
    )
    op.create_index("ix_lesson_progress_id", "lesson_progress", ["id"], unique=False)
    op.create_index("ix_lesson_progress_user_id", "lesson_progress", ["user_id"], unique=False)
    op.create_index("ix_lesson_progress_lesson_id", "lesson_progress", ["lesson_id"], unique=False)
    op.create_index("ix_lesson_progress_lesson_slug", "lesson_progress", ["lesson_slug"], unique=False)
    op.create_index("ix_lesson_progress_instrument_slug", "lesson_progress", ["instrument_slug"], unique=False)

    op.create_table(
        "songs",
        sa.Column("id", sa.Integer(), nullable=False),
        sa.Column("slug", sa.String(length=120), nullable=True),
        sa.Column("title", sa.String(length=255), nullable=False),
        sa.Column("artist", sa.String(length=255), nullable=False),
        sa.Column("instrument_slug", sa.String(length=50), nullable=False),
        sa.Column("difficulty", sa.String(length=64), nullable=False, server_default="Beginner"),
        sa.Column("category", sa.String(length=100), nullable=False, server_default="General"),
        sa.Column("duration_sec", sa.Integer(), nullable=False, server_default="180"),
        sa.Column("audio_url", sa.String(length=512), nullable=True),
        sa.Column("artwork_url", sa.String(length=512), nullable=True),
        sa.Column("notes_json", sa.Text(), nullable=True),
        sa.Column("created_at", sa.DateTime(), nullable=False),
        sa.ForeignKeyConstraint(["instrument_slug"], ["instruments.slug"], ondelete="CASCADE"),
        sa.PrimaryKeyConstraint("id"),
    )
    op.create_index("ix_songs_id", "songs", ["id"], unique=False)
    op.create_index("ix_songs_slug", "songs", ["slug"], unique=True)
    op.create_index("ix_songs_title", "songs", ["title"], unique=False)
    op.create_index("ix_songs_artist", "songs", ["artist"], unique=False)
    op.create_index("ix_songs_instrument_slug", "songs", ["instrument_slug"], unique=False)
    op.create_index("ix_songs_difficulty", "songs", ["difficulty"], unique=False)
    op.create_index("ix_songs_category", "songs", ["category"], unique=False)

    op.create_table(
        "favorite_songs",
        sa.Column("id", sa.Integer(), nullable=False),
        sa.Column("user_id", sa.Integer(), nullable=False),
        sa.Column("song_id", sa.Integer(), nullable=False),
        sa.Column("created_at", sa.DateTime(), nullable=False),
        sa.ForeignKeyConstraint(["song_id"], ["songs.id"], ondelete="CASCADE"),
        sa.ForeignKeyConstraint(["user_id"], ["users.id"], ondelete="CASCADE"),
        sa.PrimaryKeyConstraint("id"),
        sa.UniqueConstraint("user_id", "song_id", name="uq_user_favorite_song"),
    )
    op.create_index("ix_favorite_songs_id", "favorite_songs", ["id"], unique=False)
    op.create_index("ix_favorite_songs_user_id", "favorite_songs", ["user_id"], unique=False)
    op.create_index("ix_favorite_songs_song_id", "favorite_songs", ["song_id"], unique=False)

    op.create_table(
        "practice_sessions",
        sa.Column("id", sa.Integer(), nullable=False),
        sa.Column("user_id", sa.Integer(), nullable=True),
        sa.Column("instrument_slug", sa.String(length=50), nullable=False),
        sa.Column("mode", sa.String(length=100), nullable=False, server_default="Free Practice"),
        sa.Column("exercise_name", sa.String(length=255), nullable=True),
        sa.Column("category", sa.String(length=100), nullable=False, server_default="Technique"),
        sa.Column("bpm", sa.Integer(), nullable=True),
        sa.Column("duration_seconds", sa.Integer(), nullable=False, server_default="0"),
        sa.Column("accuracy_score", sa.Float(), nullable=False, server_default="0"),
        sa.Column("notes_played", sa.Integer(), nullable=False, server_default="0"),
        sa.Column("clean_repetitions", sa.Integer(), nullable=False, server_default="0"),
        sa.Column("created_at", sa.DateTime(), nullable=False),
        sa.ForeignKeyConstraint(["user_id"], ["users.id"], ondelete="CASCADE"),
        sa.PrimaryKeyConstraint("id"),
    )
    op.create_index("ix_practice_sessions_id", "practice_sessions", ["id"], unique=False)
    op.create_index("ix_practice_sessions_user_id", "practice_sessions", ["user_id"], unique=False)
    op.create_index("ix_practice_sessions_instrument_slug", "practice_sessions", ["instrument_slug"], unique=False)

    op.create_table(
        "achievements",
        sa.Column("id", sa.Integer(), nullable=False),
        sa.Column("slug", sa.String(length=100), nullable=False),
        sa.Column("title", sa.String(length=255), nullable=False),
        sa.Column("description", sa.Text(), nullable=True),
        sa.Column("icon", sa.String(length=64), nullable=True),
        sa.Column("xp_reward", sa.Integer(), nullable=False, server_default="25"),
        sa.Column("criteria_type", sa.String(length=64), nullable=True),
        sa.Column("criteria_threshold", sa.Integer(), nullable=False, server_default="1"),
        sa.PrimaryKeyConstraint("id"),
    )
    op.create_index("ix_achievements_id", "achievements", ["id"], unique=False)
    op.create_index("ix_achievements_slug", "achievements", ["slug"], unique=True)

    op.create_table(
        "user_achievements",
        sa.Column("id", sa.Integer(), nullable=False),
        sa.Column("user_id", sa.Integer(), nullable=False),
        sa.Column("achievement_id", sa.Integer(), nullable=False),
        sa.Column("unlocked_at", sa.DateTime(), nullable=False),
        sa.ForeignKeyConstraint(["achievement_id"], ["achievements.id"], ondelete="CASCADE"),
        sa.ForeignKeyConstraint(["user_id"], ["users.id"], ondelete="CASCADE"),
        sa.PrimaryKeyConstraint("id"),
        sa.UniqueConstraint("user_id", "achievement_id", name="uq_user_achievement"),
    )
    op.create_index("ix_user_achievements_id", "user_achievements", ["id"], unique=False)
    op.create_index("ix_user_achievements_user_id", "user_achievements", ["user_id"], unique=False)
    op.create_index("ix_user_achievements_achievement_id", "user_achievements", ["achievement_id"], unique=False)

    op.create_table(
        "media_assets",
        sa.Column("id", sa.Integer(), nullable=False),
        sa.Column("title", sa.String(length=255), nullable=False),
        sa.Column("media_type", sa.String(length=64), nullable=False),
        sa.Column("url", sa.String(length=512), nullable=False),
        sa.Column("instrument_slug", sa.String(length=50), nullable=True),
        sa.Column("uploaded_by", sa.Integer(), nullable=True),
        sa.Column("created_at", sa.DateTime(), nullable=False),
        sa.ForeignKeyConstraint(["instrument_slug"], ["instruments.slug"], ondelete="SET NULL"),
        sa.ForeignKeyConstraint(["uploaded_by"], ["users.id"], ondelete="SET NULL"),
        sa.PrimaryKeyConstraint("id"),
    )
    op.create_index("ix_media_assets_id", "media_assets", ["id"], unique=False)
    op.create_index("ix_media_assets_instrument_slug", "media_assets", ["instrument_slug"], unique=False)
    op.create_index("ix_media_assets_uploaded_by", "media_assets", ["uploaded_by"], unique=False)

    op.create_table(
        "user_skill_stats",
        sa.Column("id", sa.Integer(), nullable=False),
        sa.Column("user_id", sa.Integer(), nullable=True),
        sa.Column("instrument", sa.String(length=50), nullable=False),
        sa.Column("skill_id", sa.String(length=100), nullable=False),
        sa.Column("skill_name", sa.String(length=255), nullable=False),
        sa.Column("status", sa.String(length=50), nullable=False, server_default="NOT_LEARNED"),
        sa.Column("practice_count", sa.Integer(), nullable=False, server_default="0"),
        sa.Column("best_bpm", sa.Integer(), nullable=True),
        sa.Column("last_practiced", sa.DateTime(), nullable=False),
        sa.ForeignKeyConstraint(["user_id"], ["users.id"], ondelete="CASCADE"),
        sa.PrimaryKeyConstraint("id"),
    )
    op.create_index("ix_user_skill_stats_id", "user_skill_stats", ["id"], unique=False)
    op.create_index("ix_user_skill_stats_user_id", "user_skill_stats", ["user_id"], unique=False)
    op.create_index("ix_user_skill_stats_instrument", "user_skill_stats", ["instrument"], unique=False)
    op.create_index("ix_user_skill_stats_skill_id", "user_skill_stats", ["skill_id"], unique=False)


def downgrade() -> None:
    op.drop_table("user_skill_stats")
    op.drop_table("media_assets")
    op.drop_table("user_achievements")
    op.drop_table("achievements")
    op.drop_table("practice_sessions")
    op.drop_table("favorite_songs")
    op.drop_table("songs")
    op.drop_table("lesson_progress")
    op.drop_table("lessons")
    op.drop_table("instruments")
    op.drop_table("users")
