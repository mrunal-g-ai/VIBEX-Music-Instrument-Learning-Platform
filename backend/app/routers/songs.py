import json
from typing import Any, Dict, List, Optional
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import or_
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import FavoriteSong, Song, User
from ..schemas import FavoriteToggleResponse
from ..services.achievements import evaluate_user_achievements
from ..services.cache import cache
from ..services.security import get_current_user, get_optional_user

router = APIRouter(prefix="/api/songs", tags=["Songs"])


def _serialize_song(song: Song, is_favorite: bool = False) -> Dict[str, Any]:
    notes_data: Dict[str, Any] = {}
    if song.notes_json:
        try:
            notes_data = json.loads(song.notes_json)
        except Exception:
            notes_data = {}

    return {
        "id": song.id,
        "slug": song.slug,
        "title": song.title,
        "artist": song.artist,
        "instrument_slug": song.instrument_slug,
        "instrument": song.instrument_slug,
        "difficulty": song.difficulty,
        "category": song.category,
        "genre": song.category,
        "duration_sec": song.duration_sec,
        "audio_url": song.audio_url,
        "artwork_url": song.artwork_url,
        "notes": notes_data,
        "tempoBpm": notes_data.get("tempoBpm"),
        "chords": notes_data.get("chords", []),
        "strummingPattern": notes_data.get("strummingPattern"),
        "timeSignature": notes_data.get("timeSignature"),
        "sections": notes_data.get("sections", []),
        "is_favorite": is_favorite,
        "created_at": song.created_at.isoformat() if song.created_at else None,
    }


def _resolve_song(db: Session, song_ref: str) -> Optional[Song]:
    if song_ref.isdigit():
        found = db.query(Song).filter(Song.id == int(song_ref)).first()
        if found:
            return found
    return db.query(Song).filter(Song.slug == song_ref).first()


@router.get("")
def list_songs(
    instrument: Optional[str] = None,
    difficulty: Optional[str] = None,
    category: Optional[str] = None,
    q: Optional[str] = None,
    current_user: Optional[User] = Depends(get_optional_user),
    db: Session = Depends(get_db),
):
    inst_key = (instrument or "").strip().lower()
    diff_key = (difficulty or "").strip().lower()
    cat_key = (category or "").strip().lower()
    q_key = (q or "").strip().lower()

    cache_key = f"songs:list:{inst_key}:{diff_key}:{cat_key}:{q_key}"
    songs_data = cache.get_json(cache_key)

    if songs_data is None:
        query = db.query(Song)
        if inst_key:
            query = query.filter(Song.instrument_slug == inst_key)
        if diff_key:
            query = query.filter(Song.difficulty.ilike(f"%{diff_key}%"))
        if cat_key:
            query = query.filter(Song.category.ilike(f"%{cat_key}%"))
        if q_key:
            pattern = f"%{q_key}%"
            query = query.filter(
                or_(
                    Song.title.ilike(pattern),
                    Song.artist.ilike(pattern),
                    Song.category.ilike(pattern),
                )
            )
        rows = query.order_by(Song.id.asc()).all()
        songs_data = [_serialize_song(s, is_favorite=False) for s in rows]
        cache.set_json(cache_key, songs_data, ttl_seconds=300)

    if current_user is not None and songs_data:
        fav_ids = {
            row.song_id
            for row in db.query(FavoriteSong.song_id)
            .filter(FavoriteSong.user_id == current_user.id)
            .all()
        }
        return [{**item, "is_favorite": item["id"] in fav_ids} for item in songs_data]

    return songs_data


@router.get("/favorites")
def list_favorite_songs(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    rows = (
        db.query(Song)
        .join(FavoriteSong, FavoriteSong.song_id == Song.id)
        .filter(FavoriteSong.user_id == current_user.id)
        .order_by(FavoriteSong.created_at.desc())
        .all()
    )
    return [_serialize_song(s, is_favorite=True) for s in rows]


@router.post("/{song_id}/favorite", response_model=FavoriteToggleResponse)
def toggle_favorite_song(
    song_id: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    song = _resolve_song(db, song_id)
    if not song:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Song '{song_id}' not found.",
        )

    existing = (
        db.query(FavoriteSong)
        .filter(
            FavoriteSong.user_id == current_user.id,
            FavoriteSong.song_id == song.id,
        )
        .first()
    )

    if existing:
        db.delete(existing)
        is_favorite = False
    else:
        db.add(FavoriteSong(user_id=current_user.id, song_id=song.id))
        is_favorite = True
        db.flush()
        evaluate_user_achievements(db, current_user)

    db.commit()
    favorite_count = (
        db.query(FavoriteSong).filter(FavoriteSong.song_id == song.id).count()
    )
    return FavoriteToggleResponse(
        song_id=song.id,
        is_favorite=is_favorite,
        favorite_count=favorite_count,
    )


@router.get("/{instrument}/{song_id}")
def get_song(
    instrument: str,
    song_id: str,
    current_user: Optional[User] = Depends(get_optional_user),
    db: Session = Depends(get_db),
):
    inst = instrument.strip().lower()
    song = _resolve_song(db, song_id)
    if not song or song.instrument_slug != inst:
        song = db.query(Song).filter(Song.instrument_slug == inst).first()
    if not song:
        raise HTTPException(status_code=404, detail="Song not found.")

    is_fav = False
    if current_user is not None:
        is_fav = (
            db.query(FavoriteSong)
            .filter(
                FavoriteSong.user_id == current_user.id,
                FavoriteSong.song_id == song.id,
            )
            .first()
            is not None
        )
    return _serialize_song(song, is_favorite=is_fav)
