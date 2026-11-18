from typing import Any, Dict, List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import Lesson
from ..services.cache import cache
from ..services.curriculum_catalog import (
    build_validation_summary,
    normalize_instrument_slug,
    serialize_lesson,
    sync_curriculum_to_db,
)

router = APIRouter(prefix="/api/curriculum", tags=["Curriculum"])

# Authoritative 3-Act x 12-Lesson (36 per instrument, 144 total) curriculum metadata
CURRICULA_DATA: Dict[str, Any] = {
    "guitar": {
        "instrument": "guitar",
        "displayName": "Acoustic & Electric Guitar",
        "worldName": "Guitar Grove",
        "mentorName": "Vibe",
        "accentColor": "#FF8066",
        "totalModules": 9,
        "levels": [
            {
                "levelNumber": 1,
                "actNumber": 1,
                "tierName": "Act I · Beginner",
                "difficulty": "beginner",
                "title": "Act I: Beginner (Anatomy, Spider Walk & Strumming Grooves)",
                "durationSpan": "Weeks 1–6",
                "dailyPracticeMinutes": "30–45 min/day",
                "focusSummary": "Guitar anatomy, 4-point balance, standard tuning, zero-buzz fretting, chromatic spider walk, and rhythmic strumming with percussive chops.",
                "modules": [
                    {"id": "guitar_region_1", "title": "Fretted Clearing", "lessonsCount": 4},
                    {"id": "guitar_region_2", "title": "Spider Pine Woods", "lessonsCount": 4},
                    {"id": "guitar_region_3", "title": "Strumming Rapids", "lessonsCount": 4},
                ],
            },
            {
                "levelNumber": 2,
                "actNumber": 2,
                "tierName": "Act II · Intermediate",
                "difficulty": "intermediate",
                "title": "Act II: Intermediate (Open Chords, Fingerstyle & Pentatonic Lead)",
                "durationSpan": "Months 2–4",
                "dailyPracticeMinutes": "45 min/day",
                "focusSummary": "Open chord triads (Em, E, C, G, D, Am, A), 3/4 waltz, P-I-M-A fingerstyle arpeggios, power chords, and Minor Pentatonic Box 1.",
                "modules": [
                    {"id": "guitar_region_4", "title": "Chord Canopy", "lessonsCount": 4},
                    {"id": "guitar_region_5", "title": "Harmony Highlands", "lessonsCount": 4},
                    {"id": "guitar_region_6", "title": "Concert Grove Stage", "lessonsCount": 4},
                ],
            },
            {
                "levelNumber": 3,
                "actNumber": 3,
                "tierName": "Act III · Advanced",
                "difficulty": "advanced",
                "title": "Act III: Advanced (Barre Chords, Travis Picking, Modes & Concert Mastery)",
                "durationSpan": "Months 5–10",
                "dailyPracticeMinutes": "60 min/day",
                "focusSummary": "Movable E/A barre shapes, alternate picking, legato, Travis picking, fretboard blues connections, bends/vibrato, funk grooves, Dorian/Mixolydian soloing, and chord-melody.",
                "modules": [
                    {"id": "guitar_region_7", "title": "Barre Summit", "lessonsCount": 4},
                    {"id": "guitar_region_8", "title": "Lead Horizon", "lessonsCount": 4},
                    {"id": "guitar_region_9", "title": "Woodland Amphitheater", "lessonsCount": 4},
                ],
            },
        ],
    },
    "keyboard": {
        "instrument": "keyboard",
        "displayName": "Grand Piano & Keyboard",
        "worldName": "Piano Kingdom",
        "mentorName": "Vibe",
        "accentColor": "#8067FF",
        "totalModules": 9,
        "levels": [
            {
                "levelNumber": 1,
                "actNumber": 1,
                "tierName": "Act I · Beginner",
                "difficulty": "beginner",
                "title": "Act I: Beginner (Keyboard Geography, Five-Finger Agility & Grand Staff)",
                "durationSpan": "Weeks 1–6",
                "dailyPracticeMinutes": "30 min/day",
                "focusSummary": "88-key landmarks, Middle C, ergonomic posture, 1-5 hand dome, both-hand five-finger patterns, and Grand Staff sight-reading.",
                "modules": [
                    {"id": "piano_region_1", "title": "Piano Garden", "lessonsCount": 4},
                    {"id": "piano_region_2", "title": "Finger Forest", "lessonsCount": 4},
                    {"id": "piano_region_3", "title": "Melody Mountains", "lessonsCount": 4},
                ],
            },
            {
                "levelNumber": 2,
                "actNumber": 2,
                "tierName": "Act II · Intermediate",
                "difficulty": "intermediate",
                "title": "Act II: Intermediate (Rhythm Precision, Scales, Triads & Two-Hand Recital)",
                "durationSpan": "Months 2–4",
                "dailyPracticeMinutes": "45 min/day",
                "focusSummary": "Meter, note values, rests, metronome precision, C Major scale thumb-under, Hanon independence, Ode to Joy, and bimanual chord accompaniment.",
                "modules": [
                    {"id": "piano_region_4", "title": "Rhythm River", "lessonsCount": 4},
                    {"id": "piano_region_5", "title": "Harmony Meadows", "lessonsCount": 4},
                    {"id": "piano_region_6", "title": "Grand Piano Castle", "lessonsCount": 4},
                ],
            },
            {
                "levelNumber": 3,
                "actNumber": 3,
                "tierName": "Act III · Advanced",
                "difficulty": "advanced",
                "title": "Act III: Advanced (Pedaling, Inversions, Counterpoint & Concert Artistry)",
                "durationSpan": "Months 5–10",
                "dailyPracticeMinutes": "60 min/day",
                "focusSummary": "Syncopated damper pedaling, chord inversions, two-octave arpeggios, Romantic voicing, relative minors, Alberti bass, 3-against-2 polyrhythms, Baroque counterpoint, and jazz/pop improvisation.",
                "modules": [
                    {"id": "piano_region_7", "title": "Crystal Pedal Conservatory", "lessonsCount": 4},
                    {"id": "piano_region_8", "title": "Counterpoint Spire", "lessonsCount": 4},
                    {"id": "piano_region_9", "title": "Grand Sovereign Hall", "lessonsCount": 4},
                ],
            },
        ],
    },
    "violin": {
        "instrument": "violin",
        "displayName": "Classical & Contemporary Violin",
        "worldName": "Violin Valley",
        "mentorName": "Echo",
        "accentColor": "#E889A5",
        "totalModules": 9,
        "levels": [
            {
                "levelNumber": 1,
                "actNumber": 1,
                "tierName": "Act I · Beginner",
                "difficulty": "beginner",
                "title": "Act I: Beginner (Bow Hold, Sound Highway & First Position Intonation)",
                "durationSpan": "Weeks 1–8",
                "dailyPracticeMinutes": "30–45 min/day",
                "focusSummary": "Collarbone balance, flexible bow hold, straight Sound Highway strokes, string crossings, left-hand frame, and first-position sympathetic ring.",
                "modules": [
                    {"id": "violin_region_1", "title": "Resonant Foothills", "lessonsCount": 4},
                    {"id": "violin_region_2", "title": "Sound Highway Basin", "lessonsCount": 4},
                    {"id": "violin_region_3", "title": "Fingerboard Pines", "lessonsCount": 4},
                ],
            },
            {
                "levelNumber": 2,
                "actNumber": 2,
                "tierName": "Act II · Intermediate",
                "difficulty": "intermediate",
                "title": "Act II: Intermediate (D Major Scale, Mixed Bowings, Dynamics & Vibrato)",
                "durationSpan": "Months 3–6",
                "dailyPracticeMinutes": "45 min/day",
                "focusSummary": "One-octave D Major scale and arpeggio, 4th-finger unison, slurs, staccato/martelé, dynamic bow speed control, gentle wrist vibrato, and recital repertoire.",
                "modules": [
                    {"id": "violin_region_4", "title": "Cantabile Cascades", "lessonsCount": 4},
                    {"id": "violin_region_5", "title": "Twilight Hollow", "lessonsCount": 4},
                    {"id": "violin_region_6", "title": "Symphony Summit", "lessonsCount": 4},
                ],
            },
            {
                "levelNumber": 3,
                "actNumber": 3,
                "tierName": "Act III · Advanced",
                "difficulty": "advanced",
                "title": "Act III: Advanced (Third Position, Spiccato, Double Stops & Soloist Mastery)",
                "durationSpan": "Months 7–14",
                "dailyPracticeMinutes": "60 min/day",
                "focusSummary": "Third-position shifting, continuous vibrato, martelé, spiccato bounce, double stops, two-octave shifting scales, concert etudes, bariolage, harmonics, and solo recital.",
                "modules": [
                    {"id": "violin_region_7", "title": "Third-Position Ridge", "lessonsCount": 4},
                    {"id": "violin_region_8", "title": "Conservatory Cliffs", "lessonsCount": 4},
                    {"id": "violin_region_9", "title": "Alpine Conservatory Hall", "lessonsCount": 4},
                ],
            },
        ],
    },
    "bansuri": {
        "instrument": "bansuri",
        "displayName": "Bamboo Bansuri Flute",
        "worldName": "Bansuri Bay",
        "mentorName": "Echo",
        "accentColor": "#54D6C3",
        "totalModules": 9,
        "levels": [
            {
                "levelNumber": 1,
                "actNumber": 1,
                "tierName": "Act I · Beginner",
                "difficulty": "beginner",
                "title": "Act I: Beginner (Embouchure, Flat Pad Sealing & Swar Sadhana)",
                "durationSpan": "Weeks 1–8",
                "dailyPracticeMinutes": "30–45 min/day",
                "focusSummary": "Pranayamic breath, 45-degree lip aperture, flat fleshy finger pads, airtight Madhya Sa, Shuddha Re-Ga-Ma-Pa, and Mandra Saptak.",
                "modules": [
                    {"id": "bansuri_region_1", "title": "Bamboo Estuary", "lessonsCount": 4},
                    {"id": "bansuri_region_2", "title": "Lotus Waters", "lessonsCount": 4},
                    {"id": "bansuri_region_3", "title": "Swara Sanctuary", "lessonsCount": 4},
                ],
            },
            {
                "levelNumber": 2,
                "actNumber": 2,
                "tierName": "Act II · Intermediate",
                "difficulty": "intermediate",
                "title": "Act II: Intermediate (Bilawal Alankars, Meend Glides & Raga Yaman Bandish)",
                "durationSpan": "Months 3–6",
                "dailyPracticeMinutes": "45 min/day",
                "focusSummary": "Complete Saptak, Saral Alankars, Taar Saptak breath acceleration, half-hole Komal swaras, Tivra Ma, meend glides, kan/murki ornaments, and 16-beat Teental Bandish.",
                "modules": [
                    {"id": "bansuri_region_4", "title": "Raga River", "lessonsCount": 4},
                    {"id": "bansuri_region_5", "title": "Whispering Reeds", "lessonsCount": 4},
                    {"id": "bansuri_region_6", "title": "Sangeet Pavilion", "lessonsCount": 4},
                ],
            },
            {
                "levelNumber": 3,
                "actNumber": 3,
                "tierName": "Act III · Advanced",
                "difficulty": "advanced",
                "title": "Act III: Advanced (Gamak, Alap-Jor-Jhala, Multi-Taal & Concert Raga Recital)",
                "durationSpan": "Months 7–14",
                "dailyPracticeMinutes": "60 min/day",
                "focusSummary": "Multi-swara meend mastery, kan/murki filigree, deep gamak, Taar Saptak purity, microtonal shruti intonation, Alap/Jor/Jhala, Teen Taal Tihai, Rupak/Dadra taans, and Bhupali/Desh recitals.",
                "modules": [
                    {"id": "bansuri_region_7", "title": "Meend Lotus Terrace", "lessonsCount": 4},
                    {"id": "bansuri_region_8", "title": "Raga Horizon Ghat", "lessonsCount": 4},
                    {"id": "bansuri_region_9", "title": "Moonlight Bay Pavilion", "lessonsCount": 4},
                ],
            },
        ],
    },
}


def _load_instrument_lessons(db: Session, inst: str) -> List[Lesson]:
    db_lessons = (
        db.query(Lesson)
        .filter(Lesson.instrument_slug == inst)
        .order_by(Lesson.lesson_number.asc(), Lesson.id.asc())
        .all()
    )
    if not db_lessons:
        sync_curriculum_to_db(db)
        db_lessons = (
            db.query(Lesson)
            .filter(Lesson.instrument_slug == inst)
            .order_by(Lesson.lesson_number.asc(), Lesson.id.asc())
            .all()
        )
    return db_lessons


@router.get("/validation-summary")
def get_curriculum_validation_summary(db: Session = Depends(get_db)):
    if db.query(Lesson).count() == 0:
        sync_curriculum_to_db(db)
    return build_validation_summary(db)


@router.get("/{instrument}/lessons")
def get_curriculum_lessons(instrument: str, db: Session = Depends(get_db)):
    inst = normalize_instrument_slug(instrument)
    if inst not in CURRICULA_DATA:
        raise HTTPException(
            status_code=404, detail=f"Curriculum lessons not found for instrument '{instrument}'"
        )

    cache_key = f"curriculum:{inst}:lessons"
    cached = cache.get_json(cache_key)
    if cached is not None:
        return cached

    db_lessons = _load_instrument_lessons(db, inst)
    payload = [serialize_lesson(lesson) for lesson in db_lessons]
    cache.set_json(cache_key, payload, ttl_seconds=300)
    return payload


@router.get("/{instrument}")
def get_curriculum(instrument: str, db: Session = Depends(get_db)):
    inst = normalize_instrument_slug(instrument)
    if inst not in CURRICULA_DATA:
        raise HTTPException(
            status_code=404, detail=f"Curriculum not found for instrument '{instrument}'"
        )

    cache_key = f"curriculum:{inst}"
    cached = cache.get_json(cache_key)
    if cached is not None:
        return cached

    db_lessons = _load_instrument_lessons(db, inst)
    payload = {
        **CURRICULA_DATA[inst],
        "totalLessons": len(db_lessons),
        "lessons": [serialize_lesson(lesson) for lesson in db_lessons],
    }
    cache.set_json(cache_key, payload, ttl_seconds=300)
    return payload
