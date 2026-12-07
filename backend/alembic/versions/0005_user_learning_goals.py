"""Add user learning goals columns

Revision ID: 0005_user_learning_goals
Revises: 0004_guitar_fretboard_progress
Create Date: 2026-12-07 22:55:00.000000
"""
from typing import Sequence, Union
from alembic import op
import sqlalchemy as sa

# revision identifiers, used by Alembic.
revision: str = "0005_user_learning_goals"
down_revision: Union[str, None] = "0004_guitar_fretboard_progress"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    bind = op.get_bind()
    inspector = sa.inspect(bind)
    existing_cols = {c["name"] for c in inspector.get_columns("users")}

    if "daily_practice_target" not in existing_cols:
        op.add_column(
            "users",
            sa.Column("daily_practice_target", sa.Integer(), nullable=False, server_default="20"),
        )
    if "weekly_goal_days" not in existing_cols:
        op.add_column(
            "users",
            sa.Column("weekly_goal_days", sa.Integer(), nullable=False, server_default="5"),
        )
    if "preferred_practice_duration" not in existing_cols:
        op.add_column(
            "users",
            sa.Column(
                "preferred_practice_duration",
                sa.String(length=64),
                nullable=False,
                server_default="15 – 30 minutes",
            ),
        )


def downgrade() -> None:
    bind = op.get_bind()
    inspector = sa.inspect(bind)
    existing_cols = {c["name"] for c in inspector.get_columns("users")}

    with op.batch_alter_table("users") as batch_op:
        if "preferred_practice_duration" in existing_cols:
            batch_op.drop_column("preferred_practice_duration")
        if "weekly_goal_days" in existing_cols:
            batch_op.drop_column("weekly_goal_days")
        if "daily_practice_target" in existing_cols:
            batch_op.drop_column("daily_practice_target")
