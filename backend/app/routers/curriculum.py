from typing import Any, Dict
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import Lesson
from ..services.cache import cache

router = APIRouter(prefix="/api/curriculum", tags=["Curriculum"])

# Authoritative curriculum structure matching frontend worlds
CURRICULA_DATA: Dict[str, Any] = {
    "guitar": {
        "instrument": "guitar",
        "displayName": "Acoustic & Electric Guitar",
        "accentColor": "#FF8066",
        "totalModules": 11,
        "levels": [
            {
                "levelNumber": 1,
                "tierName": "Absolute Beginner",
                "title": "Level 1: Absolute Beginner (Foundations & Open Chords)",
                "durationSpan": "Weeks 1–4",
                "dailyPracticeMinutes": "30–45 min/day",
                "focusSummary": "Posture, 6-string open tuning, right-hand downstrokes, first chord triad (Em, Am, C), and 4-beat cadence transitions.",
                "modules": [
                    {"id": "mod_1", "title": "First Contact", "lessonsCount": 8},
                    {"id": "mod_2", "title": "Open String Picking & Tuning", "lessonsCount": 4},
                    {"id": "mod_3", "title": "Finger Independence (Spider Walk)", "lessonsCount": 4},
                    {"id": "mod_4", "title": "Major & Minor Open Chords", "lessonsCount": 7},
                ],
            },
            {
                "levelNumber": 2,
                "tierName": "Early Intermediate",
                "title": "Level 2: Early Intermediate (Barre Chords & Strumming Dynamics)",
                "durationSpan": "Months 2–4",
                "dailyPracticeMinutes": "45 min/day",
                "focusSummary": "F Major barre chord index clamp, syncopated strumming, 16th-note grooves, and folk progressions.",
                "modules": [
                    {"id": "mod_5", "title": "Barre Chords & Index Clamping", "lessonsCount": 5},
                    {"id": "mod_6", "title": "Folk & Pop Strumming Patterns", "lessonsCount": 4},
                ],
            },
            {
                "levelNumber": 3,
                "tierName": "Intermediate",
                "title": "Level 3: Intermediate (Scales & Lead Fundamentals)",
                "durationSpan": "Months 5–8",
                "dailyPracticeMinutes": "45–60 min/day",
                "focusSummary": "Minor Pentatonic Box 1, blues bends, hammer-ons, pull-offs, and melodic phrasing.",
                "modules": [
                    {"id": "mod_7", "title": "Minor Pentatonic Scale System", "lessonsCount": 4},
                    {"id": "mod_8", "title": "Expressive Lead Techniques", "lessonsCount": 5},
                ],
            },
            {
                "levelNumber": 4,
                "tierName": "Advanced",
                "title": "Level 4: Advanced (Modes & Fingerstyle Master)",
                "durationSpan": "Months 9–14",
                "dailyPracticeMinutes": "60 min/day",
                "focusSummary": "Dorian & Mixolydian modes, Travis picking fingerstyle, chord-melody arrangements.",
                "modules": [
                    {"id": "mod_9", "title": "Modal Improvisation & Fretboard Navigation", "lessonsCount": 4},
                    {"id": "mod_10", "title": "Fingerstyle & Classical Polyphony", "lessonsCount": 3},
                ],
            },
            {
                "levelNumber": 5,
                "tierName": "Professional",
                "title": "Level 5: Professional (Virtuoso Repertoire & Performance)",
                "durationSpan": "Months 15+",
                "dailyPracticeMinutes": "60–90 min/day",
                "focusSummary": "Concert soloing, sweep arpeggios, speed mastery, and expressive improvisation.",
                "modules": [
                    {"id": "mod_11", "title": "Virtuoso Repertoire & Improvisation", "lessonsCount": 3},
                ],
            },
        ],
    },
    "keyboard": {
        "instrument": "keyboard",
        "displayName": "Grand Piano & Keyboard",
        "accentColor": "#8067FF",
        "totalModules": 8,
        "levels": [
            {
                "levelNumber": 1,
                "tierName": "Absolute Beginner",
                "title": "Tier 1: Foundations & Two-Hand Orientation",
                "durationSpan": "Weeks 1–6",
                "dailyPracticeMinutes": "30 min/day",
                "focusSummary": "White/black key identification, curved arches, C Major triads, and Hanon agility exercises.",
                "modules": [
                    {"id": "mod_k1", "title": "Keyboard Geography & Middle C", "lessonsCount": 4},
                    {"id": "mod_k2", "title": "C Major Triads & Hanon No. 1", "lessonsCount": 4},
                ],
            }
        ],
    },
    "violin": {
        "instrument": "violin",
        "displayName": "Classical & Contemporary Violin",
        "accentColor": "#E889A5",
        "totalModules": 8,
        "levels": [
            {
                "levelNumber": 1,
                "tierName": "Absolute Beginner",
                "title": "Tier 1: Bow Equilibrium & Fretless Intonation",
                "durationSpan": "Weeks 1–8",
                "dailyPracticeMinutes": "30–45 min/day",
                "focusSummary": "Bow hold balance, straight stroke planes, open string resonance (G, D, A, E), and high-2 finger patterns.",
                "modules": [
                    {"id": "mod_v1", "title": "Bow Hold & Open Strings (G-D-A-E)", "lessonsCount": 4},
                    {"id": "mod_v2", "title": "First Position & Twinkle Variations", "lessonsCount": 4},
                ],
            }
        ],
    },
    "bansuri": {
        "instrument": "bansuri",
        "displayName": "Bamboo Bansuri Flute",
        "accentColor": "#54D6C3",
        "totalModules": 8,
        "levels": [
            {
                "levelNumber": 1,
                "tierName": "Absolute Beginner",
                "title": "Tier 1: Embouchure & Swar Sadhana",
                "durationSpan": "Weeks 1–8",
                "dailyPracticeMinutes": "30–45 min/day",
                "focusSummary": "Lip aperture, 45-degree air angle, 6-hole fleshy pad coverage, and pure Sa-Re-Ga-Pa tone.",
                "modules": [
                    {"id": "mod_b1", "title": "Lip Aperture & Blowhole Alignment", "lessonsCount": 3},
                    {"id": "mod_b2", "title": "Swar Sadhana with Tanpura Drone", "lessonsCount": 4},
                ],
            }
        ],
    },
}


@router.get("/{instrument}")
def get_curriculum(instrument: str, db: Session = Depends(get_db)):
    inst = instrument.strip().lower()
    if inst not in CURRICULA_DATA:
        raise HTTPException(
            status_code=404, detail=f"Curriculum not found for instrument '{instrument}'"
        )

    cache_key = f"curriculum:{inst}"
    cached = cache.get_json(cache_key)
    if cached is not None:
        return cached

    db_lessons = (
        db.query(Lesson)
        .filter(Lesson.instrument_slug == inst)
        .order_by(Lesson.module_number.asc(), Lesson.lesson_number.asc())
        .all()
    )
    payload = {
        **CURRICULA_DATA[inst],
        "lessons": [
            {
                "id": lesson.id,
                "slug": lesson.slug,
                "module_number": lesson.module_number,
                "lesson_number": lesson.lesson_number,
                "title": lesson.title,
                "description": lesson.description,
                "video_url": lesson.video_url,
                "artwork_url": lesson.artwork_url,
                "duration_minutes": lesson.duration_minutes,
                "xp_reward": lesson.xp_reward,
            }
            for lesson in db_lessons
        ],
    }
    cache.set_json(cache_key, payload, ttl_seconds=300)
    return payload
