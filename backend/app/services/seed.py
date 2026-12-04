import json
import os
from sqlalchemy.orm import Session
from ..models import Achievement, Instrument, Lesson, Song, User
from .security import hash_password

INSTRUMENTS_SEED = [
    {
        "slug": "guitar",
        "name": "Guitar",
        "world_name": "Guitar Valley",
        "mentor_name": "Vibe",
        "description": "Acoustic & Electric Guitar mastery from open chords to modal improvisation.",
        "category": "Stringed / Plucked",
        "icon": "🎸",
        "accent_color": "#FF8066",
        "metadata": {
            "disciplines": ["Posture", "Open Chords", "Alternate Picking", "Barre Chords", "Pentatonics"],
            "soundModel": "Karplus-Strong physical modeling with body resonance lowpass decay",
            "visualizer": "6-string interactive fretboard with animated finger coordinates",
            "available": True,
        },
    },
    {
        "slug": "keyboard",
        "name": "Keyboard / Piano",
        "world_name": "Piano Kingdom",
        "mentor_name": "Vibe",
        "description": "Grand Piano & Keyboard curriculum covering hand alignment, triads, and polyphony.",
        "category": "Keys / Polyphonic",
        "icon": "🎹",
        "accent_color": "#8067FF",
        "metadata": {
            "disciplines": ["Hand Alignment", "Triads", "Two-Hand Coordination", "Arpeggios", "Hanon Agility"],
            "soundModel": "Grand Piano 3-partial harmonic synthesis with hammer transient filter",
            "visualizer": "88-key grand piano roll with highlighted keys and note guidance",
            "available": True,
        },
    },
    {
        "slug": "violin",
        "name": "Violin",
        "world_name": "Violin Conservatory",
        "mentor_name": "Echo",
        "description": "Classical & contemporary fretless violin bow hold, intonation, and expressive tone.",
        "category": "Bowed String / Fretless",
        "icon": "🎻",
        "accent_color": "#E889A5",
        "metadata": {
            "disciplines": ["Bow Hold Equilibrium", "Detaché Strokes", "Intonation", "String Crossings", "Position Shifts"],
            "soundModel": "Sawtooth dual-filter body resonator with 5.5 Hz vibrato depth",
            "visualizer": "4-string fingerboard (G-D-A-E) with real-time bow direction indicators",
            "available": True,
        },
    },
    {
        "slug": "bansuri",
        "name": "Bamboo Bansuri Flute",
        "world_name": "Bansuri Bamboo Grove",
        "mentor_name": "Echo",
        "description": "Indian Classical bamboo flute training in embouchure, Swar Sadhana, and ragas.",
        "category": "Woodwind / Indian Classical",
        "icon": "🎋",
        "accent_color": "#54D6C3",
        "metadata": {
            "disciplines": ["Embouchure", "6-Hole Pad Sealing", "Swar Sadhana", "Alankars", "Raga Improvisation"],
            "soundModel": "Sine-overtone woodwind synthesis + breath flutter + Tanpura drone",
            "visualizer": "6-hole bamboo flute with half-hole and shading Swara indicators",
            "available": True,
        },
    },
]

LESSONS_SEED = [
    {
        "slug": "guitar-m1-l1",
        "instrument_slug": "guitar",
        "module_number": 1,
        "lesson_number": 1,
        "title": "Guitar Posture & Open String Tuning",
        "description": "Balanced seated posture, fret hand ergonomics, and E-A-D-G-B-E tuning.",
        "duration_minutes": 10,
        "xp_reward": 50,
    },
    {
        "slug": "guitar-m1-l2",
        "instrument_slug": "guitar",
        "module_number": 1,
        "lesson_number": 2,
        "title": "First Open Chords: Em, Am & C",
        "description": "Clean finger arch, strum cadence, and smooth chord transitions.",
        "duration_minutes": 15,
        "xp_reward": 75,
    },
    {
        "slug": "keyboard-m1-l1",
        "instrument_slug": "keyboard",
        "module_number": 1,
        "lesson_number": 1,
        "title": "Middle C & Keyboard Geography",
        "description": "Locate C-D-E-F-G-A-B clusters and build curved five-finger hand posture.",
        "duration_minutes": 10,
        "xp_reward": 50,
    },
    {
        "slug": "keyboard-m1-l2",
        "instrument_slug": "keyboard",
        "module_number": 1,
        "lesson_number": 2,
        "title": "C Major Triads & Hanon No. 1",
        "description": "Two-hand coordination with C-F-G triads and even finger articulation.",
        "duration_minutes": 15,
        "xp_reward": 75,
    },
    {
        "slug": "violin-m1-l1",
        "instrument_slug": "violin",
        "module_number": 1,
        "lesson_number": 1,
        "title": "Bow Equilibrium & Open Strings (G-D-A-E)",
        "description": "Relaxed bow grip, straight stroke plane, and resonant open string draws.",
        "duration_minutes": 12,
        "xp_reward": 60,
    },
    {
        "slug": "bansuri-m1-l1",
        "instrument_slug": "bansuri",
        "module_number": 1,
        "lesson_number": 1,
        "title": "Lip Aperture & Swar Sadhana",
        "description": "45-degree air stream alignment and steady Sa-Re-Ga-Pa tone over Tanpura drone.",
        "duration_minutes": 12,
        "xp_reward": 60,
    },
]

SONGS_SEED = [
    {
        "slug": "song_knockin",
        "title": "Knockin' on Heaven's Door",
        "artist": "Bob Dylan",
        "instrument_slug": "guitar",
        "difficulty": "Absolute Beginner",
        "category": "Classic Rock / Folk",
        "duration_sec": 152,
        "notes": {
            "tempoBpm": 68,
            "chords": ["G", "D", "Am", "C"],
            "strummingPattern": "D - D - D U D U",
            "timeSignature": "4/4",
            "sections": [
                {
                    "title": "Verse 1",
                    "lines": [
                        {"chords": "G        D           Am", "lyrics": "Mama, take this badge off of me"},
                        {"chords": "G        D           C", "lyrics": "I can't use it anymore"},
                    ],
                },
                {
                    "title": "Chorus",
                    "lines": [
                        {"chords": "G        D                 Am", "lyrics": "Knock, knock, knockin' on heaven's door"},
                        {"chords": "G        D                 C", "lyrics": "Knock, knock, knockin' on heaven's door"},
                    ],
                },
            ],
        },
    },
    {
        "slug": "song_stand_by_me",
        "title": "Stand By Me",
        "artist": "Ben E. King",
        "instrument_slug": "guitar",
        "difficulty": "Beginner",
        "category": "Soul / Pop",
        "duration_sec": 178,
        "notes": {
            "tempoBpm": 72,
            "chords": ["G", "Em", "C", "D"],
            "strummingPattern": "D - D U - U D -",
            "timeSignature": "4/4",
            "sections": [
                {"title": "Verse", "lines": [{"chords": "G                  Em", "lyrics": "When the night has come and the land is dark"}]}
            ],
        },
    },
    {
        "slug": "kb-song-1",
        "title": "Minuet in G Major (BWV Anh. 114)",
        "artist": "J.S. Bach",
        "instrument_slug": "keyboard",
        "difficulty": "Beginner",
        "category": "Classical / Baroque",
        "duration_sec": 120,
        "notes": {
            "tempoBpm": 84,
            "chords": ["G", "D", "Em", "C"],
            "strummingPattern": "Arpeggiated 3/4",
            "timeSignature": "3/4",
        },
    },
    {
        "slug": "kb-song-2",
        "title": "Ode to Joy (Symphony No. 9)",
        "artist": "Ludwig van Beethoven",
        "instrument_slug": "keyboard",
        "difficulty": "Absolute Beginner",
        "category": "Classical",
        "duration_sec": 95,
        "notes": {
            "tempoBpm": 92,
            "chords": ["D", "A", "G"],
            "strummingPattern": "Quarter Notes",
            "timeSignature": "4/4",
        },
    },
    {
        "slug": "vln-song-1",
        "title": "Twinkle Variations & Detaché Bowing",
        "artist": "Shinichi Suzuki / Mozart",
        "instrument_slug": "violin",
        "difficulty": "Beginner",
        "category": "Suzuki Pedagogy",
        "duration_sec": 110,
        "notes": {
            "tempoBpm": 72,
            "chords": ["A", "D", "E"],
            "strummingPattern": "Down-bow / Up-bow",
            "timeSignature": "4/4",
        },
    },
    {
        "slug": "vln-song-2",
        "title": "Canon in D (Violin Lead Line)",
        "artist": "Johann Pachelbel",
        "instrument_slug": "violin",
        "difficulty": "Intermediate",
        "category": "Baroque",
        "duration_sec": 210,
        "notes": {
            "tempoBpm": 60,
            "chords": ["D", "A", "Bm", "F#m", "G", "D", "G", "A"],
            "strummingPattern": "Legato Sustained",
            "timeSignature": "4/4",
        },
    },
    {
        "slug": "ban-song-1",
        "title": "Saral Sargam Aroha / Avroha",
        "artist": "Traditional Bilawal",
        "instrument_slug": "bansuri",
        "difficulty": "Beginner",
        "category": "Indian Classical",
        "duration_sec": 140,
        "notes": {
            "tempoBpm": 60,
            "chords": ["Sa", "Pa"],
            "strummingPattern": "Sustained Swar Sadhana",
            "timeSignature": "4/4",
        },
    },
    {
        "slug": "ban-song-2",
        "title": "Devotional Aarti Melody",
        "artist": "Traditional Bhajan",
        "instrument_slug": "bansuri",
        "difficulty": "Beginner",
        "category": "Devotional / Bhajan",
        "duration_sec": 165,
        "notes": {
            "tempoBpm": 65,
            "chords": ["Pa", "Sa"],
            "strummingPattern": "Keharwa Taal (8 beats)",
            "timeSignature": "4/4",
        },
    },
]

ACHIEVEMENTS_SEED = [
    {
        "slug": "first-lesson",
        "title": "First Note Mastered",
        "description": "Complete your very first VIBEX lesson.",
        "icon": "🎵",
        "xp_reward": 25,
        "criteria_type": "lessons_completed",
        "criteria_threshold": 1,
    },
    {
        "slug": "five-lessons",
        "title": "Dedicated Scholar",
        "description": "Complete 5 curriculum lessons across any instrument.",
        "icon": "🏆",
        "xp_reward": 100,
        "criteria_type": "lessons_completed",
        "criteria_threshold": 5,
    },
    {
        "slug": "first-practice",
        "title": "Studio Warmup",
        "description": "Record your first independent practice session.",
        "icon": "⏱️",
        "xp_reward": 25,
        "criteria_type": "practice_sessions",
        "criteria_threshold": 1,
    },
    {
        "slug": "song-lover",
        "title": "Repertoire Curator",
        "description": "Favorite a song in the VIBEX Songs Studio.",
        "icon": "❤️",
        "xp_reward": 15,
        "criteria_type": "favorite_songs",
        "criteria_threshold": 1,
    },
    {
        "slug": "accuracy-ace",
        "title": "Pitch Precision",
        "description": "Achieve 90%+ accuracy in a practice session.",
        "icon": "🎯",
        "xp_reward": 50,
        "criteria_type": "accuracy_score",
        "criteria_threshold": 90,
    },
]


def seed_catalog(db: Session) -> None:
    """
    Idempotently seeds read-only reference catalog data (instruments, lessons, songs, achievements).
    NEVER inserts fake learners or fake user progress.
    """
    for inst_data in INSTRUMENTS_SEED:
        existing = db.query(Instrument).filter(Instrument.slug == inst_data["slug"]).first()
        if not existing:
            db.add(
                Instrument(
                    slug=inst_data["slug"],
                    name=inst_data["name"],
                    world_name=inst_data["world_name"],
                    mentor_name=inst_data["mentor_name"],
                    description=inst_data["description"],
                    category=inst_data["category"],
                    icon=inst_data["icon"],
                    accent_color=inst_data["accent_color"],
                    metadata_json=json.dumps(inst_data["metadata"]),
                )
            )
    db.flush()

    for lesson_data in LESSONS_SEED:
        existing = db.query(Lesson).filter(Lesson.slug == lesson_data["slug"]).first()
        if not existing:
            db.add(Lesson(**lesson_data))

    for song_data in SONGS_SEED:
        existing = db.query(Song).filter(Song.slug == song_data["slug"]).first()
        if not existing:
            db.add(
                Song(
                    slug=song_data["slug"],
                    title=song_data["title"],
                    artist=song_data["artist"],
                    instrument_slug=song_data["instrument_slug"],
                    difficulty=song_data["difficulty"],
                    category=song_data["category"],
                    duration_sec=song_data["duration_sec"],
                    notes_json=json.dumps(song_data["notes"]),
                )
            )

    for ach_data in ACHIEVEMENTS_SEED:
        existing = db.query(Achievement).filter(Achievement.slug == ach_data["slug"]).first()
        if not existing:
            db.add(Achievement(**ach_data))

    # Optional explicit admin bootstrap via environment variables only
    admin_email = os.getenv("ADMIN_BOOTSTRAP_EMAIL", "").strip().lower()
    admin_password = os.getenv("ADMIN_BOOTSTRAP_PASSWORD", "").strip()
    if admin_email and admin_password:
        existing_admin = db.query(User).filter(User.email == admin_email).first()
        if not existing_admin:
            db.add(
                User(
                    email=admin_email,
                    username="VIBEX Admin",
                    hashed_password=hash_password(admin_password),
                    role="admin",
                    selected_instrument="keyboard",
                    level=1,
                    xp=0,
                    streak_days=0,
                )
            )

    db.commit()
