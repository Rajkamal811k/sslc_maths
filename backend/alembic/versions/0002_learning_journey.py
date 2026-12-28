"""Add 8-stage learning journey and sum reflection tables

Revision ID: 0002_learning_journey
Revises: 0001_initial
Create Date: 2026-12-28
"""
from typing import Sequence, Union
from alembic import op
import sqlalchemy as sa

revision: str = "0002_learning_journey"
down_revision: Union[str, None] = "0001_initial"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.create_table(
        "chapter_journeys",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("chapter_id", sa.String(length=36), sa.ForeignKey("chapters.id", ondelete="CASCADE"), nullable=False, unique=True),
        sa.Column("stages_json", sa.JSON(), nullable=False),
        sa.Column("updated_at", sa.DateTime(timezone=True), nullable=False),
    )

    op.create_table(
        "student_stage_progress",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("user_id", sa.String(length=36), sa.ForeignKey("users.id", ondelete="CASCADE"), nullable=False),
        sa.Column("chapter_id", sa.String(length=36), sa.ForeignKey("chapters.id", ondelete="CASCADE"), nullable=False),
        sa.Column("stage_number", sa.Integer(), nullable=False),
        sa.Column("score", sa.Float(), nullable=False, server_default="100.0"),
        sa.Column("completed_at", sa.DateTime(timezone=True), nullable=False),
    )
    op.create_index("ix_student_stage_progress_user_id", "student_stage_progress", ["user_id"])
    op.create_index("ix_student_stage_progress_chapter_id", "student_stage_progress", ["chapter_id"])

    op.create_table(
        "sum_reflections",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("user_id", sa.String(length=36), sa.ForeignKey("users.id", ondelete="CASCADE"), nullable=False),
        sa.Column("chapter_id", sa.String(length=36), sa.ForeignKey("chapters.id", ondelete="CASCADE"), nullable=False),
        sa.Column("confidence", sa.String(length=30), nullable=False),
        sa.Column("struggle_reason", sa.String(length=120), nullable=False),
        sa.Column("takeaway_note", sa.Text(), nullable=False, server_default=""),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
    )
    op.create_index("ix_sum_reflections_user_id", "sum_reflections", ["user_id"])
    op.create_index("ix_sum_reflections_chapter_id", "sum_reflections", ["chapter_id"])
    op.create_index("ix_sum_reflections_created_at", "sum_reflections", ["created_at"])


def downgrade() -> None:
    op.drop_table("sum_reflections")
    op.drop_table("student_stage_progress")
    op.drop_table("chapter_journeys")
