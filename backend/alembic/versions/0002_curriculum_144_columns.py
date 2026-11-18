"""Add 144-lesson curriculum metadata columns to lessons table

Revision ID: 0002_curriculum_144_columns
Revises: 0001_initial_vibex_schema
Create Date: 2026-11-18 12:00:00.000000
"""
from typing import Sequence, Union
from alembic import op
import sqlalchemy as sa

# revision identifiers, used by Alembic.
revision: str = "0002_curriculum_144_columns"
down_revision: Union[str, None] = "0001_initial_vibex_schema"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    bind = op.get_bind()
    inspector = sa.inspect(bind)
    existing_columns = {col["name"] for col in inspector.get_columns("lessons")}

    with op.batch_alter_table("lessons") as batch_op:
        if "act_number" not in existing_columns:
            batch_op.add_column(
                sa.Column("act_number", sa.Integer(), nullable=False, server_default="1")
            )
        if "difficulty" not in existing_columns:
            batch_op.add_column(
                sa.Column(
                    "difficulty",
                    sa.String(length=32),
                    nullable=False,
                    server_default="beginner",
                )
            )
        if "mentor_name" not in existing_columns:
            batch_op.add_column(
                sa.Column(
                    "mentor_name",
                    sa.String(length=64),
                    nullable=False,
                    server_default="Vibe",
                )
            )
        if "learning_objective" not in existing_columns:
            batch_op.add_column(
                sa.Column("learning_objective", sa.Text(), nullable=True)
            )
        if "content_json" not in existing_columns:
            batch_op.add_column(
                sa.Column("content_json", sa.Text(), nullable=True)
            )


def downgrade() -> None:
    bind = op.get_bind()
    inspector = sa.inspect(bind)
    existing_columns = {col["name"] for col in inspector.get_columns("lessons")}

    with op.batch_alter_table("lessons") as batch_op:
        for col_name in (
            "content_json",
            "learning_objective",
            "mentor_name",
            "difficulty",
            "act_number",
        ):
            if col_name in existing_columns:
                batch_op.drop_column(col_name)
