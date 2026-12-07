"""Add guitar fretboard mastery progress table

Revision ID: 0004_guitar_fretboard_progress
Revises: 0003_songs_arrangements_and_progress
Create Date: 2026-12-07 14:40:00.000000
"""
from typing import Sequence, Union
from alembic import op
import sqlalchemy as sa

# revision identifiers, used by Alembic.
revision: str = "0004_guitar_fretboard_progress"
down_revision: Union[str, None] = "0003_songs_arrangements_and_progress"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    bind = op.get_bind()
    inspector = sa.inspect(bind)
    existing_tables = set(inspector.get_table_names())

    if "guitar_fretboard_progress" not in existing_tables:
        op.create_table(
            "guitar_fretboard_progress",
            sa.Column("id", sa.Integer(), primary_key=True),
            sa.Column(
                "user_id",
                sa.Integer(),
                sa.ForeignKey("users.id", ondelete="CASCADE"),
                nullable=False,
            ),
            sa.Column("instrument_slug", sa.String(length=50), nullable=False, server_default="guitar"),
            sa.Column("current_lesson", sa.Integer(), nullable=False, server_default="1"),
            sa.Column("completed_lessons_json", sa.Text(), nullable=False, server_default="[]"),
            sa.Column("exercise_results_json", sa.Text(), nullable=False, server_default="{}"),
            sa.Column("correct_note_identifications", sa.Integer(), nullable=False, server_default="0"),
            sa.Column("total_note_attempts", sa.Integer(), nullable=False, server_default="0"),
            sa.Column("practice_duration_seconds", sa.Integer(), nullable=False, server_default="0"),
            sa.Column("daily_history_json", sa.Text(), nullable=False, server_default="{}"),
            sa.Column("updated_at", sa.DateTime(), nullable=False),
            sa.UniqueConstraint("user_id", name="uq_user_guitar_fretboard_progress"),
        )
        op.create_index(
            "ix_guitar_fretboard_progress_user_id",
            "guitar_fretboard_progress",
            ["user_id"],
        )


def downgrade() -> None:
    bind = op.get_bind()
    inspector = sa.inspect(bind)
    existing_tables = set(inspector.get_table_names())
    if "guitar_fretboard_progress" in existing_tables:
        op.drop_index(
            "ix_guitar_fretboard_progress_user_id",
            table_name="guitar_fretboard_progress",
        )
        op.drop_table("guitar_fretboard_progress")
