import json
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import Instrument, Lesson, MediaAsset, Song, User
from ..schemas import (
    AdminLessonCreate,
    AdminMediaCreate,
    AdminSongCreate,
    LessonOut,
    MediaAssetOut,
)
from ..services.cache import cache
from ..services.security import require_admin

router = APIRouter(prefix="/api/admin", tags=["Admin CMS"])


def _ensure_instrument_exists(db: Session, instrument_slug: str) -> str:
    slug = instrument_slug.strip().lower()
    inst = db.query(Instrument).filter(Instrument.slug == slug).first()
    if not inst:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Instrument '{instrument_slug}' does not exist.",
        )
    return slug


@router.post("/lessons", response_model=LessonOut, status_code=status.HTTP_201_CREATED)
def create_lesson(
    payload: AdminLessonCreate,
    admin_user: User = Depends(require_admin),
    db: Session = Depends(get_db),
):
    inst_slug = _ensure_instrument_exists(db, payload.instrument_slug)
    slug = payload.slug.strip().lower()
    existing = db.query(Lesson).filter(Lesson.slug == slug).first()
    if existing:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=f"Lesson with slug '{slug}' already exists.",
        )

    lesson = Lesson(
        slug=slug,
        instrument_slug=inst_slug,
        module_number=payload.module_number,
        lesson_number=payload.lesson_number,
        title=payload.title.strip(),
        description=payload.description,
        video_url=payload.video_url,
        artwork_url=payload.artwork_url,
        duration_minutes=payload.duration_minutes,
        xp_reward=payload.xp_reward,
    )
    db.add(lesson)
    db.commit()
    db.refresh(lesson)

    cache.delete_prefix("curriculum:")
    cache.delete_prefix("lessons:")
    return lesson


@router.get("/lessons", response_model=List[LessonOut])
def list_admin_lessons(
    instrument_slug: Optional[str] = None,
    admin_user: User = Depends(require_admin),
    db: Session = Depends(get_db),
):
    query = db.query(Lesson)
    if instrument_slug:
        query = query.filter(Lesson.instrument_slug == instrument_slug.strip().lower())
    return query.order_by(Lesson.instrument_slug.asc(), Lesson.module_number.asc(), Lesson.lesson_number.asc()).all()


@router.post("/songs", status_code=status.HTTP_201_CREATED)
def create_song(
    payload: AdminSongCreate,
    admin_user: User = Depends(require_admin),
    db: Session = Depends(get_db),
):
    inst_slug = _ensure_instrument_exists(db, payload.instrument_slug)
    slug = (
        payload.slug.strip().lower()
        if payload.slug
        else f"{inst_slug}-{payload.title.strip().lower().replace(' ', '-')[:60]}"
    )

    if db.query(Song).filter(Song.slug == slug).first():
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=f"Song with slug '{slug}' already exists.",
        )

    if payload.notes_json:
        try:
            json.loads(payload.notes_json)
        except json.JSONDecodeError as exc:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="notes_json must be valid JSON.",
            ) from exc

    song = Song(
        slug=slug,
        title=payload.title.strip(),
        artist=payload.artist.strip(),
        instrument_slug=inst_slug,
        difficulty=payload.difficulty.strip(),
        category=payload.category.strip(),
        duration_sec=payload.duration_sec,
        audio_url=payload.audio_url,
        artwork_url=payload.artwork_url,
        notes_json=payload.notes_json,
    )
    db.add(song)
    db.commit()
    db.refresh(song)

    cache.delete_prefix("songs:")
    return {
        "id": song.id,
        "slug": song.slug,
        "title": song.title,
        "artist": song.artist,
        "instrument_slug": song.instrument_slug,
        "difficulty": song.difficulty,
        "category": song.category,
        "duration_sec": song.duration_sec,
        "audio_url": song.audio_url,
        "artwork_url": song.artwork_url,
        "created_at": song.created_at,
    }


@router.post("/media", response_model=MediaAssetOut, status_code=status.HTTP_201_CREATED)
def create_media_asset(
    payload: AdminMediaCreate,
    admin_user: User = Depends(require_admin),
    db: Session = Depends(get_db),
):
    inst_slug: Optional[str] = None
    if payload.instrument_slug:
        inst_slug = _ensure_instrument_exists(db, payload.instrument_slug)

    asset = MediaAsset(
        title=payload.title.strip(),
        media_type=payload.media_type,
        url=payload.url.strip(),
        instrument_slug=inst_slug,
        uploaded_by=admin_user.id,
    )
    db.add(asset)
    db.commit()
    db.refresh(asset)
    return asset


@router.get("/media", response_model=List[MediaAssetOut])
def list_media_assets(
    instrument_slug: Optional[str] = None,
    media_type: Optional[str] = None,
    admin_user: User = Depends(require_admin),
    db: Session = Depends(get_db),
):
    query = db.query(MediaAsset)
    if instrument_slug:
        query = query.filter(MediaAsset.instrument_slug == instrument_slug.strip().lower())
    if media_type:
        query = query.filter(MediaAsset.media_type == media_type.strip().lower())
    return query.order_by(MediaAsset.created_at.desc()).all()
