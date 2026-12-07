import datetime
import json
from typing import Any, Dict, List, Optional
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import or_
from sqlalchemy.orm import Session, joinedload
from ..database import get_db
from ..models import (
    FavoriteSong,
    Song,
    SongArrangement,
    SongLearningProgress,
    SongPerformanceResult,
    User,
)
from ..schemas import (
    FavoriteToggleResponse,
    SongPerformanceCreate,
    SongProgressUpsert,
)
from ..services.achievements import evaluate_user_achievements
from ..services.cache import cache
from ..services.security import get_current_user, get_optional_user

router = APIRouter(prefix="/api/songs", tags=["Songs"])


def _normalize_inst(raw: Optional[str]) -> str:
    val = (raw or "").strip().lower()
    if val in ("piano", "keyboard", "keys"):
        return "keyboard"
    return val


def _safe_json_load(raw: Optional[str], fallback: Any) -> Any:
    if not raw:
        return fallback
    try:
        return json.loads(raw)
    except Exception:
        return fallback


def _serialize_arrangement(arr: SongArrangement, song: Song) -> Dict[str, Any]:
    notes = _safe_json_load(arr.notes_json, [])
    sections = _safe_json_load(arr.sections_json, [])
    chords = _safe_json_load(arr.chords_json, [])
    tuning = _safe_json_load(arr.tuning_json, [])
    has_audio_or_notes = bool(song.audio_url or len(notes) > 0)
    return {
        "id": arr.id,
        "instrument_slug": arr.instrument_slug,
        "instrument": "piano" if arr.instrument_slug == "keyboard" else arr.instrument_slug,
        "difficulty": arr.difficulty,
        "tempo_bpm": arr.tempo_bpm,
        "time_signature": arr.time_signature,
        "musical_key": arr.musical_key,
        "tuning": tuning,
        "chords": chords,
        "strumming_pattern": arr.strumming_pattern,
        "playback_source": "licensed_audio" if song.audio_url else arr.playback_source,
        "is_playable": has_audio_or_notes,
        "sections": sections,
        "notes": notes,
    }


def _serialize_song(
    song: Song,
    is_favorite: bool = False,
    include_arrangements: bool = False,
) -> Dict[str, Any]:
    notes_data: Dict[str, Any] = _safe_json_load(song.notes_json, {})
    arrangements_list = list(song.arrangements or [])
    available_instruments: List[str] = []
    guitar_duration_sec: Optional[int] = None
    for arr in arrangements_list:
        arr_notes = _safe_json_load(arr.notes_json, [])
        if song.audio_url or len(arr_notes) > 0:
            available_instruments.append(arr.instrument_slug)
        if arr.instrument_slug == "guitar" and arr_notes and not song.audio_url:
            max_end = max(
                (float(n.get("startTimeSec", 0)) + float(n.get("durationSec", 0)) for n in arr_notes),
                default=0.0,
            )
            guitar_duration_sec = max(1, int(round(max_end + 0.5)))

    if not available_instruments and (song.audio_url or notes_data):
        available_instruments.append(song.instrument_slug)

    # Song is genuinely playable only if a licensed audio asset OR structured arrangement notes exist
    is_playable = bool(song.audio_url) or any(
        len(_safe_json_load(arr.notes_json, [])) > 0 for arr in arrangements_list
    )

    payload: Dict[str, Any] = {
        "id": song.id,
        "slug": song.slug,
        "title": song.title,
        "artist": song.artist,
        "instrument_slug": song.instrument_slug,
        "instrument": song.instrument_slug,
        "difficulty": song.difficulty,
        "category": song.category,
        "genre": song.category,
        "mood": getattr(song, "mood", "Inspiring"),
        "bpm": getattr(song, "bpm", None) or notes_data.get("tempoBpm") or 90,
        "timeSignature": getattr(song, "time_signature", None)
        or notes_data.get("timeSignature")
        or "4/4",
        "musicalKey": getattr(song, "musical_key", None)
        or notes_data.get("musicalKey")
        or "C Major",
        "featured": bool(getattr(song, "featured", False)),
        "description": getattr(song, "description", None),
        "has_licensed_recording": bool(
            getattr(song, "has_licensed_recording", False) or song.audio_url
        ),
        "is_playable": is_playable,
        "available_instruments": available_instruments,
        "duration_sec": song.duration_sec,
        "guitar_duration_sec": guitar_duration_sec,
        "audio_url": song.audio_url,
        "artwork_url": song.artwork_url,
        "notes": notes_data,
        "tempoBpm": notes_data.get("tempoBpm") or getattr(song, "bpm", 90),
        "chords": notes_data.get("chords", []),
        "strummingPattern": notes_data.get("strummingPattern"),
        "sections": notes_data.get("sections", []),
        "is_favorite": is_favorite,
        "created_at": song.created_at.isoformat() if song.created_at else None,
    }

    if include_arrangements:
        payload["arrangements"] = {
            arr.instrument_slug: _serialize_arrangement(arr, song)
            for arr in arrangements_list
        }

    return payload


def _resolve_song(db: Session, song_ref: str) -> Optional[Song]:
    query = db.query(Song).options(joinedload(Song.arrangements))
    if song_ref.isdigit():
        found = query.filter(Song.id == int(song_ref)).first()
        if found:
            return found
    return query.filter(Song.slug == song_ref).first()


@router.get("")
def list_songs(
    instrument: Optional[str] = None,
    difficulty: Optional[str] = None,
    category: Optional[str] = None,
    mood: Optional[str] = None,
    featured: Optional[bool] = None,
    playable_only: Optional[bool] = None,
    q: Optional[str] = None,
    current_user: Optional[User] = Depends(get_optional_user),
    db: Session = Depends(get_db),
):
    inst_key = _normalize_inst(instrument)
    diff_key = (difficulty or "").strip().lower()
    cat_key = (category or "").strip().lower()
    mood_key = (mood or "").strip().lower()
    q_key = (q or "").strip().lower()
    feat_key = "" if featured is None else str(bool(featured)).lower()
    play_key = "" if playable_only is None else str(bool(playable_only)).lower()

    cache_key = f"songs:list:{inst_key}:{diff_key}:{cat_key}:{mood_key}:{feat_key}:{play_key}:{q_key}"
    songs_data = cache.get_json(cache_key)

    if songs_data is None:
        query = db.query(Song).options(joinedload(Song.arrangements))
        if diff_key:
            query = query.filter(Song.difficulty.ilike(f"%{diff_key}%"))
        if cat_key:
            query = query.filter(Song.category.ilike(f"%{cat_key}%"))
        if mood_key:
            query = query.filter(Song.mood.ilike(f"%{mood_key}%"))
        if featured is not None:
            query = query.filter(Song.featured == bool(featured))
        if q_key:
            pattern = f"%{q_key}%"
            query = query.filter(
                or_(
                    Song.title.ilike(pattern),
                    Song.artist.ilike(pattern),
                    Song.category.ilike(pattern),
                    Song.mood.ilike(pattern),
                )
            )
        rows = query.order_by(Song.id.asc()).all()
        serialized = [_serialize_song(s, is_favorite=False) for s in rows]
        if inst_key:
            serialized = [
                item
                for item in serialized
                if item["instrument_slug"] == inst_key
                or inst_key in item.get("available_instruments", [])
            ]
        if playable_only:
            serialized = [item for item in serialized if item.get("is_playable")]
        songs_data = serialized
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
        .options(joinedload(Song.arrangements))
        .join(FavoriteSong, FavoriteSong.song_id == Song.id)
        .filter(FavoriteSong.user_id == current_user.id)
        .order_by(FavoriteSong.created_at.desc())
        .all()
    )
    return [_serialize_song(s, is_favorite=True) for s in rows]


@router.get("/recent")
def list_recent_songs(
    limit: int = 6,
    instrument: Optional[str] = None,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    inst_filter = _normalize_inst(instrument)
    query = db.query(SongLearningProgress).filter(
        SongLearningProgress.user_id == current_user.id
    )
    if inst_filter:
        query = query.filter(SongLearningProgress.instrument_slug == inst_filter)
    progress_rows = (
        query.order_by(SongLearningProgress.last_played_at.desc())
        .limit(max(1, min(limit, 24)))
        .all()
    )
    if not progress_rows:
        return []
    fav_ids = {
        row.song_id
        for row in db.query(FavoriteSong.song_id)
        .filter(FavoriteSong.user_id == current_user.id)
        .all()
    }
    results = []
    for p in progress_rows:
        song = (
            db.query(Song)
            .options(joinedload(Song.arrangements))
            .filter(Song.id == p.song_id)
            .first()
        )
        if not song:
            continue
        item = _serialize_song(song, is_favorite=song.id in fav_ids)
        item["last_instrument"] = p.instrument_slug
        item["last_mode"] = p.last_mode
        item["current_section_name"] = p.current_section_name
        item["best_accuracy"] = p.best_accuracy
        item["last_played_at"] = p.last_played_at.isoformat() if p.last_played_at else None
        results.append(item)
    return results


@router.get("/detail/{song_ref}")
def get_song_detail(
    song_ref: str,
    current_user: Optional[User] = Depends(get_optional_user),
    db: Session = Depends(get_db),
):
    song = _resolve_song(db, song_ref)
    if not song:
        raise HTTPException(status_code=404, detail="Song not found.")

    is_fav = False
    progress_map: Dict[str, Any] = {}
    recent_performances: List[Dict[str, Any]] = []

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
        prog_rows = (
            db.query(SongLearningProgress)
            .filter(
                SongLearningProgress.user_id == current_user.id,
                SongLearningProgress.song_id == song.id,
            )
            .all()
        )
        for pr in prog_rows:
            progress_map[pr.instrument_slug] = {
                "instrument_slug": pr.instrument_slug,
                "last_mode": pr.last_mode,
                "completed_sections": _safe_json_load(pr.completed_sections_json, []),
                "current_section_name": pr.current_section_name,
                "current_time_sec": pr.current_time_sec,
                "best_accuracy": pr.best_accuracy,
                "attempts": pr.attempts,
                "last_played_at": pr.last_played_at.isoformat() if pr.last_played_at else None,
            }
        perf_rows = (
            db.query(SongPerformanceResult)
            .filter(
                SongPerformanceResult.user_id == current_user.id,
                SongPerformanceResult.song_id == song.id,
            )
            .order_by(SongPerformanceResult.created_at.desc())
            .limit(8)
            .all()
        )
        recent_performances = [
            {
                "id": r.id,
                "instrument_slug": r.instrument_slug,
                "mode": r.mode,
                "section_name": r.section_name,
                "accuracy_pct": r.accuracy_pct,
                "correct_notes": r.correct_notes,
                "timing_issues": r.timing_issues,
                "missed_notes": r.missed_notes,
                "duration_seconds": r.duration_seconds,
                "used_microphone": r.used_microphone,
                "created_at": r.created_at.isoformat() if r.created_at else None,
            }
            for r in perf_rows
        ]

    payload = _serialize_song(song, is_favorite=is_fav, include_arrangements=True)
    payload["learning_progress"] = progress_map
    payload["recent_performances"] = recent_performances
    return payload


@router.post("/{song_ref}/progress")
def upsert_song_progress(
    song_ref: str,
    payload: SongProgressUpsert,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    song = _resolve_song(db, song_ref)
    if not song:
        raise HTTPException(status_code=404, detail="Song not found.")

    inst = _normalize_inst(payload.instrument_slug)
    now = datetime.datetime.now(datetime.timezone.utc).replace(tzinfo=None)
    existing = (
        db.query(SongLearningProgress)
        .filter(
            SongLearningProgress.user_id == current_user.id,
            SongLearningProgress.song_id == song.id,
            SongLearningProgress.instrument_slug == inst,
        )
        .first()
    )

    if existing:
        existing_completed = set(_safe_json_load(existing.completed_sections_json, []))
        merged_completed = sorted(existing_completed | set(payload.completed_sections))
        existing.completed_sections_json = json.dumps(merged_completed)
        existing.last_mode = payload.last_mode
        if payload.current_section_name:
            existing.current_section_name = payload.current_section_name
        existing.current_time_sec = payload.current_time_sec
        if payload.best_accuracy is not None and payload.best_accuracy > existing.best_accuracy:
            existing.best_accuracy = payload.best_accuracy
        existing.attempts = (existing.attempts or 0) + 1
        existing.last_played_at = now
        existing.updated_at = now
        record = existing
    else:
        record = SongLearningProgress(
            user_id=current_user.id,
            song_id=song.id,
            instrument_slug=inst,
            last_mode=payload.last_mode,
            completed_sections_json=json.dumps(sorted(set(payload.completed_sections))),
            current_section_name=payload.current_section_name,
            current_time_sec=payload.current_time_sec,
            best_accuracy=payload.best_accuracy or 0.0,
            attempts=1,
            last_played_at=now,
            updated_at=now,
        )
        db.add(record)

    # Note: Saving song progress must never silently switch current_user.selected_instrument;
    # primary instrument switching occurs exclusively via Onboarding or Profile settings.
    db.commit()
    db.refresh(record)
    return {
        "song_id": song.id,
        "instrument_slug": record.instrument_slug,
        "last_mode": record.last_mode,
        "completed_sections": _safe_json_load(record.completed_sections_json, []),
        "current_section_name": record.current_section_name,
        "current_time_sec": record.current_time_sec,
        "best_accuracy": record.best_accuracy,
        "attempts": record.attempts,
    }


@router.post("/{song_ref}/performance", status_code=status.HTTP_201_CREATED)
def record_song_performance(
    song_ref: str,
    payload: SongPerformanceCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    song = _resolve_song(db, song_ref)
    if not song:
        raise HTTPException(status_code=404, detail="Song not found.")

    inst = _normalize_inst(payload.instrument_slug)
    result = SongPerformanceResult(
        user_id=current_user.id,
        song_id=song.id,
        instrument_slug=inst,
        mode=payload.mode,
        section_name=payload.section_name,
        accuracy_pct=payload.accuracy_pct,
        correct_notes=payload.correct_notes,
        timing_issues=payload.timing_issues,
        missed_notes=payload.missed_notes,
        duration_seconds=payload.duration_seconds,
        used_microphone=payload.used_microphone,
    )
    db.add(result)

    # Also update SongLearningProgress best_accuracy & completed section if score >= 60
    completed = [payload.section_name] if payload.section_name and payload.accuracy_pct >= 60 else []
    progress_row = (
        db.query(SongLearningProgress)
        .filter(
            SongLearningProgress.user_id == current_user.id,
            SongLearningProgress.song_id == song.id,
            SongLearningProgress.instrument_slug == inst,
        )
        .first()
    )
    now = datetime.datetime.now(datetime.timezone.utc).replace(tzinfo=None)
    if progress_row:
        existing_secs = set(_safe_json_load(progress_row.completed_sections_json, []))
        progress_row.completed_sections_json = json.dumps(sorted(existing_secs | set(completed)))
        progress_row.best_accuracy = max(progress_row.best_accuracy or 0.0, payload.accuracy_pct)
        progress_row.last_mode = payload.mode
        progress_row.last_played_at = now
    else:
        db.add(
            SongLearningProgress(
                user_id=current_user.id,
                song_id=song.id,
                instrument_slug=inst,
                last_mode=payload.mode,
                completed_sections_json=json.dumps(completed),
                current_section_name=payload.section_name,
                current_time_sec=0.0,
                best_accuracy=payload.accuracy_pct,
                attempts=1,
                last_played_at=now,
                updated_at=now,
            )
        )

    db.flush()
    evaluate_user_achievements(db, current_user)
    db.commit()
    db.refresh(result)
    return {
        "id": result.id,
        "song_id": song.id,
        "instrument_slug": result.instrument_slug,
        "mode": result.mode,
        "section_name": result.section_name,
        "accuracy_pct": result.accuracy_pct,
        "correct_notes": result.correct_notes,
        "timing_issues": result.timing_issues,
        "missed_notes": result.missed_notes,
        "used_microphone": result.used_microphone,
        "created_at": result.created_at.isoformat() if result.created_at else None,
    }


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
    inst = _normalize_inst(instrument)
    song = _resolve_song(db, song_id)
    if not song or (
        song.instrument_slug != inst
        and inst not in [a.instrument_slug for a in (song.arrangements or [])]
    ):
        song = (
            db.query(Song)
            .options(joinedload(Song.arrangements))
            .filter(Song.instrument_slug == inst)
            .first()
        )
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
    return _serialize_song(song, is_favorite=is_fav, include_arrangements=True)
