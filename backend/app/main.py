from contextlib import asynccontextmanager
import os
from typing import List
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .database import Base, SessionLocal, check_database_connection, engine
from .routers import (
    admin,
    ai_mentor,
    auth,
    curriculum,
    instruments,
    practice,
    profile,
    progress,
    songs,
)
from .services.cache import cache
from .services.curriculum_catalog import sync_curriculum_to_db
from .services.seed import seed_catalog
from .services.song_catalog import sync_songs_to_db


def _parse_cors_origins() -> List[str]:
    raw = os.getenv("CORS_ORIGINS", "").strip()
    if raw:
        return [origin.strip() for origin in raw.split(",") if origin.strip()]
    return [
        "http://localhost:3000",
        "http://localhost:3001",
        "http://127.0.0.1:3000",
        "http://127.0.0.1:3001",
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ]


def _ensure_user_goal_columns() -> None:
    from sqlalchemy import inspect, text

    inspector = inspect(engine)
    if "users" not in inspector.get_table_names():
        return
    cols = {c["name"] for c in inspector.get_columns("users")}
    with engine.begin() as conn:
        if "daily_practice_target" not in cols:
            conn.execute(
                text("ALTER TABLE users ADD COLUMN daily_practice_target INTEGER NOT NULL DEFAULT 20")
            )
        if "weekly_goal_days" not in cols:
            conn.execute(
                text("ALTER TABLE users ADD COLUMN weekly_goal_days INTEGER NOT NULL DEFAULT 5")
            )
        if "preferred_practice_duration" not in cols:
            conn.execute(
                text(
                    "ALTER TABLE users ADD COLUMN preferred_practice_duration VARCHAR(64) NOT NULL DEFAULT '15 – 30 minutes'"
                )
            )


def _bootstrap_database() -> None:
    Base.metadata.create_all(bind=engine)
    _ensure_user_goal_columns()
    db = SessionLocal()
    try:
        seed_catalog(db)
        sync_curriculum_to_db(db)
        sync_songs_to_db(db)
    finally:
        db.close()


@asynccontextmanager
async def lifespan(_app: FastAPI):
    _bootstrap_database()
    yield


# Ensure local/test runs that don't invoke lifespan still have schema & catalog ready
_bootstrap_database()

app = FastAPI(
    title="VIBEX Multi-Instrument Learning API",
    description=(
        "Production backend for VIBEX: PostgreSQL + Alembic persistence, Redis caching, "
        "JWT auth, real progress & practice telemetry, Songs Studio, Admin CMS, DSP & Gemini AI Mentor."
    ),
    version="3.0.0",
    lifespan=lifespan,
)

cors_origins = _parse_cors_origins()
allow_wildcard = "*" in cors_origins
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"] if allow_wildcard else cors_origins,
    allow_origin_regex=None if allow_wildcard else r"https://.*\.vercel\.app",
    allow_credentials=not allow_wildcard,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routers
app.include_router(auth.router)
app.include_router(profile.router)
app.include_router(progress.router)
app.include_router(instruments.router)
app.include_router(curriculum.router)
app.include_router(practice.router)
app.include_router(songs.router)
app.include_router(ai_mentor.router)
app.include_router(ai_mentor.mentor_proxy_router)
app.include_router(admin.router)


@app.get("/")
def root():
    return {
        "platform": "VIBEX Multi-Instrument Music Education Platform",
        "status": "online",
        "instruments": ["guitar", "keyboard", "violin", "bansuri"],
        "version": "3.0.0",
    }


@app.get("/api/health")
def health_check():
    db_ok = check_database_connection()
    return {
        "status": "healthy" if db_ok else "degraded",
        "database": "connected" if db_ok else "unreachable",
        "cache": cache.backend_status(),
        "audio_engine": "online",
        "ai_mentor": "configured" if bool(os.getenv("GEMINI_API_KEY", "").strip()) else "unconfigured",
    }
