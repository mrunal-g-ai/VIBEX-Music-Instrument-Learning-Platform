import os
from typing import Generator
from sqlalchemy import create_engine, text
from sqlalchemy.orm import DeclarativeBase, Session, sessionmaker

DEFAULT_SQLITE_URL = "sqlite:///./vibex.db"


def normalize_database_url(raw_url: str | None) -> str:
    """
    Normalize DATABASE_URL for SQLAlchemy 2 + psycopg2.
    - Converts legacy `postgres://` and `postgresql://` schemes to `postgresql+psycopg2://`.
    - Preserves explicit drivers like `postgresql+psycopg2://` or `sqlite:///...`.
    - Falls back to local SQLite when DATABASE_URL is unset or blank.
    """
    if not raw_url or not raw_url.strip():
        return DEFAULT_SQLITE_URL

    url = raw_url.strip()
    if url.startswith("postgres://"):
        return "postgresql+psycopg2://" + url[len("postgres://") :]
    if url.startswith("postgresql://"):
        return "postgresql+psycopg2://" + url[len("postgresql://") :]
    return url


def get_database_url() -> str:
    return normalize_database_url(os.getenv("DATABASE_URL"))


def build_engine(database_url: str | None = None):
    url = normalize_database_url(database_url or os.getenv("DATABASE_URL"))
    is_sqlite = url.startswith("sqlite")
    kwargs = {}
    if is_sqlite:
        kwargs["connect_args"] = {"check_same_thread": False}
    else:
        kwargs["pool_pre_ping"] = True
        kwargs["pool_size"] = int(os.getenv("DB_POOL_SIZE", "5"))
        kwargs["max_overflow"] = int(os.getenv("DB_MAX_OVERFLOW", "10"))
    return create_engine(url, **kwargs)


DATABASE_URL = get_database_url()
engine = build_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


class Base(DeclarativeBase):
    pass


def get_db() -> Generator[Session, None, None]:
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def check_database_connection() -> bool:
    try:
        with engine.connect() as conn:
            conn.execute(text("SELECT 1"))
        return True
    except Exception:
        return False
