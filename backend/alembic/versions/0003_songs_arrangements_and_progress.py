"""Add multi-instrument song arrangements, sections, learning progress, and performance results

Revision ID: 0003_songs_arrangements_and_progress
Revises: 0002_curriculum_144_columns
Create Date: 2026-12-04 19:57:00.000000
"""
from typing import Sequence, Union
from alembic import op
import sqlalchemy as sa

# revision identifiers, used by Alembic.
revision: str = "0003_songs_arrangements_and_progress"
down_revision: Union[str, None] = "0002_curriculum_144_columns"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    bind = op.get_bind()
    inspector = sa.inspect(bind)
    song_cols = {col["name"] for col in inspector.get_columns("songs")}

    with op.batch_alter_table("songs") as batch_op:
        if "mood" not in song_cols:
            batch_op.add_column(
                sa.Column("mood", sa.String(length=64), nullable=False, server_default="Inspiring")
            )
        if "bpm" not in song_cols:
            batch_op.add_column(
                sa.Column("bpm", sa.Integer(), nullable=False, server_default="90")
            )
        if "time_signature" not in song_cols:
            batch_op.add_column(
                sa.Column("time_signature", sa.String(length=16), nullable=False, server_default="4/4")
            )
        if "musical_key" not in song_cols:
            batch_op.add_column(
                sa.Column("musical_key", sa.String(length=32), nullable=False, server_default="C Major")
            )
        if "featured" not in song_cols:
            batch_op.add_column(
                sa.Column("featured", sa.Boolean(), nullable=False, server_default=sa.text("0"))
            )
        if "description" not in song_cols:
            batch_op.add_column(sa.Column("description", sa.Text(), nullable=True))
        if "has_licensed_recording" not in song_cols:
            batch_op.add_column(
                sa.Column(
                    "has_licensed_recording",
                    sa.Boolean(),
                    nullable=False,
                    server_default=sa.text("0"),
                )
            )

    existing_tables = set(inspector.get_table_names())

    if "song_arrangements" not in existing_tables:
        op.create_table(
            "song_arrangements",
            sa.Column("id", sa.Integer(), primary_key=True),
            sa.Column(
                "song_id",
                sa.Integer(),
                sa.ForeignKey("songs.id", ondelete="CASCADE"),
                nullable=False,
            ),
            sa.Column(
                "instrument_slug",
                sa.String(length=50),
                sa.ForeignKey("instruments.slug", ondelete="CASCADE"),
                nullable=False,
            ),
            sa.Column("difficulty", sa.String(length=64), nullable=False, server_default="Beginner"),
            sa.Column("tempo_bpm", sa.Integer(), nullable=False, server_default="90"),
            sa.Column("time_signature", sa.String(length=16), nullable=False, server_default="4/4"),
            sa.Column("musical_key", sa.String(length=32), nullable=False, server_default="C Major"),
            sa.Column("tuning_json", sa.Text(), nullable=True),
            sa.Column("chords_json", sa.Text(), nullable=True),
            sa.Column("strumming_pattern", sa.String(length=120), nullable=True),
            sa.Column(
                "playback_source",
                sa.String(length=32),
                nullable=False,
                server_default="arrangement_synth",
            ),
            sa.Column(
                "audio_asset_id",
                sa.Integer(),
                sa.ForeignKey("media_assets.id", ondelete="SET NULL"),
                nullable=True,
            ),
            sa.Column("sections_json", sa.Text(), nullable=True),
            sa.Column("notes_json", sa.Text(), nullable=True),
            sa.Column("created_at", sa.DateTime(), nullable=False),
            sa.UniqueConstraint("song_id", "instrument_slug", name="uq_song_instrument_arrangement"),
        )
        op.create_index("ix_song_arrangements_song_id", "song_arrangements", ["song_id"])
        op.create_index("ix_song_arrangements_instrument_slug", "song_arrangements", ["instrument_slug"])

    if "song_sections" not in existing_tables:
        op.create_table(
            "song_sections",
            sa.Column("id", sa.Integer(), primary_key=True),
            sa.Column(
                "arrangement_id",
                sa.Integer(),
                sa.ForeignKey("song_arrangements.id", ondelete="CASCADE"),
                nullable=False,
            ),
            sa.Column("section_order", sa.Integer(), nullable=False, server_default="1"),
            sa.Column("name", sa.String(length=64), nullable=False),
            sa.Column("start_time_sec", sa.Float(), nullable=False, server_default="0"),
            sa.Column("end_time_sec", sa.Float(), nullable=False, server_default="10"),
            sa.Column("chords_json", sa.Text(), nullable=True),
            sa.Column("notes_json", sa.Text(), nullable=True),
            sa.Column("description", sa.Text(), nullable=True),
        )
        op.create_index("ix_song_sections_arrangement_id", "song_sections", ["arrangement_id"])

    if "song_learning_progress" not in existing_tables:
        op.create_table(
            "song_learning_progress",
            sa.Column("id", sa.Integer(), primary_key=True),
            sa.Column(
                "user_id",
                sa.Integer(),
                sa.ForeignKey("users.id", ondelete="CASCADE"),
                nullable=False,
            ),
            sa.Column(
                "song_id",
                sa.Integer(),
                sa.ForeignKey("songs.id", ondelete="CASCADE"),
                nullable=False,
            ),
            sa.Column("instrument_slug", sa.String(length=50), nullable=False),
            sa.Column("last_mode", sa.String(length=32), nullable=False, server_default="learn"),
            sa.Column("completed_sections_json", sa.Text(), nullable=False, server_default="[]"),
            sa.Column("current_section_name", sa.String(length=64), nullable=True),
            sa.Column("current_time_sec", sa.Float(), nullable=False, server_default="0"),
            sa.Column("best_accuracy", sa.Float(), nullable=False, server_default="0"),
            sa.Column("attempts", sa.Integer(), nullable=False, server_default="0"),
            sa.Column("last_played_at", sa.DateTime(), nullable=False),
            sa.Column("updated_at", sa.DateTime(), nullable=False),
            sa.UniqueConstraint(
                "user_id", "song_id", "instrument_slug", name="uq_user_song_inst_progress"
            ),
        )
        op.create_index("ix_song_learning_progress_user_id", "song_learning_progress", ["user_id"])
        op.create_index("ix_song_learning_progress_song_id", "song_learning_progress", ["song_id"])

    if "song_performance_results" not in existing_tables:
        op.create_table(
            "song_performance_results",
            sa.Column("id", sa.Integer(), primary_key=True),
            sa.Column(
                "user_id",
                sa.Integer(),
                sa.ForeignKey("users.id", ondelete="CASCADE"),
                nullable=False,
            ),
            sa.Column(
                "song_id",
                sa.Integer(),
                sa.ForeignKey("songs.id", ondelete="CASCADE"),
                nullable=False,
            ),
            sa.Column("instrument_slug", sa.String(length=50), nullable=False),
            sa.Column("mode", sa.String(length=32), nullable=False, server_default="performance"),
            sa.Column("section_name", sa.String(length=64), nullable=True),
            sa.Column("accuracy_pct", sa.Float(), nullable=False, server_default="0"),
            sa.Column("correct_notes", sa.Integer(), nullable=False, server_default="0"),
            sa.Column("timing_issues", sa.Integer(), nullable=False, server_default="0"),
            sa.Column("missed_notes", sa.Integer(), nullable=False, server_default="0"),
            sa.Column("duration_seconds", sa.Integer(), nullable=False, server_default="0"),
            sa.Column(
                "used_microphone",
                sa.Boolean(),
                nullable=False,
                server_default=sa.text("0"),
            ),
            sa.Column("created_at", sa.DateTime(), nullable=False),
        )
        op.create_index(
            "ix_song_performance_results_user_id", "song_performance_results", ["user_id"]
        )
        op.create_index(
            "ix_song_performance_results_song_id", "song_performance_results", ["song_id"]
        )


def downgrade() -> None:
    bind = op.get_bind()
    inspector = sa.inspect(bind)
    existing_tables = set(inspector.get_table_names())

    for tbl in (
        "song_performance_results",
        "song_learning_progress",
        "song_sections",
        "song_arrangements",
    ):
        if tbl in existing_tables:
            op.drop_table(tbl)

    song_cols = {col["name"] for col in inspector.get_columns("songs")}
    with op.batch_alter_table("songs") as batch_op:
        for col_name in (
            "has_licensed_recording",
            "description",
            "featured",
            "musical_key",
            "time_signature",
            "bpm",
            "mood",
        ):
            if col_name in song_cols:
                batch_op.drop_column(col_name)
