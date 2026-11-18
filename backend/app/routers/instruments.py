import json
from typing import Any, Dict, List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import Instrument
from ..services.cache import cache

router = APIRouter(prefix="/api/instruments", tags=["Instruments"])

INSTRUMENTS_CACHE_KEY = "instruments:all"


def _serialize_instrument(inst: Instrument) -> Dict[str, Any]:
    extra: Dict[str, Any] = {}
    if inst.metadata_json:
        try:
            extra = json.loads(inst.metadata_json)
        except Exception:
            extra = {}

    return {
        "id": inst.slug,
        "slug": inst.slug,
        "name": inst.name,
        "world_name": inst.world_name,
        "mentor_name": inst.mentor_name,
        "description": inst.description,
        "category": inst.category,
        "icon": inst.icon,
        "accent": inst.accent_color,
        "disciplines": extra.get("disciplines", []),
        "soundModel": extra.get("soundModel", ""),
        "visualizer": extra.get("visualizer", ""),
        "available": extra.get("available", True),
    }


@router.get("", response_model=List[Dict[str, Any]])
def list_instruments(db: Session = Depends(get_db)):
    cached = cache.get_json(INSTRUMENTS_CACHE_KEY)
    if cached is not None:
        return cached

    rows = db.query(Instrument).order_by(Instrument.id.asc()).all()
    payload = [_serialize_instrument(inst) for inst in rows]
    cache.set_json(INSTRUMENTS_CACHE_KEY, payload, ttl_seconds=600)
    return payload


@router.get("/{instrument_id}")
def get_instrument_detail(instrument_id: str, db: Session = Depends(get_db)):
    slug = instrument_id.strip().lower()
    cache_key = f"instruments:detail:{slug}"
    cached = cache.get_json(cache_key)
    if cached is not None:
        return cached

    inst = db.query(Instrument).filter(Instrument.slug == slug).first()
    if not inst:
        raise HTTPException(status_code=404, detail=f"Instrument '{instrument_id}' not found.")

    payload = _serialize_instrument(inst)
    cache.set_json(cache_key, payload, ttl_seconds=600)
    return payload
