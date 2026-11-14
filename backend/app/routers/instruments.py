from fastapi import APIRouter
from typing import List, Dict, Any

router = APIRouter(prefix="/api/instruments", tags=["Instruments"])

INSTRUMENTS_METADATA = [
    {
        "id": "guitar",
        "name": "Guitar",
        "category": "Stringed / Plucked",
        "icon": "🎸",
        "accent": "#FF8066",
        "disciplines": ["Posture", "Open Chords", "Alternate Picking", "Barre Chords", "Pentatonics"],
        "soundModel": "Karplus-Strong physical modeling with body resonance lowpass decay",
        "visualizer": "6-string interactive fretboard with animated finger coordinates",
        "available": True,
    },
    {
        "id": "keyboard",
        "name": "Keyboard / Piano",
        "category": "Keys / Polyphonic",
        "icon": "🎹",
        "accent": "#8067FF",
        "disciplines": ["Hand Alignment", "Triads", "Two-Hand Coordination", "Arpeggios", "Hanon Agility"],
        "soundModel": "Grand Piano 3-partial harmonic synthesis with hammer transient filter",
        "visualizer": "88-key grand piano roll with highlighted keys and note guidance",
        "available": True,
    },
    {
        "id": "violin",
        "name": "Violin",
        "category": "Bowed String / Fretless",
        "icon": "🎻",
        "accent": "#E889A5",
        "disciplines": ["Bow Hold Equilibrium", "Detaché Strokes", "Intonation", "String Crossings", "Position Shifts"],
        "soundModel": "Sawtooth dual-filter body resonator with 5.5 Hz vibrato depth",
        "visualizer": "4-string fingerboard (G-D-A-E) with real-time bow direction indicators",
        "available": True,
    },
    {
        "id": "bansuri",
        "name": "Bamboo Bansuri Flute",
        "category": "Woodwind / Indian Classical",
        "icon": "🎋",
        "accent": "#54D6C3",
        "disciplines": ["Embouchure", "6-Hole Pad Sealing", "Swar Sadhana", "Alankars", "Raga Improvisation"],
        "soundModel": "Sine-overtone woodwind synthesis + breath flutter + Tanpura drone",
        "visualizer": "6-hole bamboo flute with half-hole and shading Swara indicators",
        "available": True,
    },
]


@router.get("", response_model=List[Dict[str, Any]])
def list_instruments():
    return INSTRUMENTS_METADATA


@router.get("/{instrument_id}")
def get_instrument_detail(instrument_id: str):
    for inst in INSTRUMENTS_METADATA:
        if inst["id"] == instrument_id:
            return inst
    return INSTRUMENTS_METADATA[0]
