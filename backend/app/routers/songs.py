from fastapi import APIRouter
from typing import List, Dict, Any, Optional

router = APIRouter(prefix="/api/songs", tags=["Songs"])

SONGS_CATALOG: Dict[str, List[Dict[str, Any]]] = {
    "guitar": [
        {
            "id": "song_knockin",
            "title": "Knockin' on Heaven's Door",
            "artist": "Bob Dylan",
            "difficulty": "Absolute Beginner",
            "tempoBpm": 68,
            "chords": ["G", "D", "Am", "C"],
            "strummingPattern": "D - D - D U D U",
            "timeSignature": "4/4",
            "genre": "Classic Rock / Folk",
            "sections": [
                {
                    "title": "Verse 1",
                    "lines": [
                        {"chords": "G        D           Am", "lyrics": "Mama, take this badge off of me"},
                        {"chords": "G        D           C", "lyrics": "I can't use it anymore"},
                    ]
                },
                {
                    "title": "Chorus",
                    "lines": [
                        {"chords": "G        D                 Am", "lyrics": "Knock, knock, knockin' on heaven's door"},
                        {"chords": "G        D                 C", "lyrics": "Knock, knock, knockin' on heaven's door"},
                    ]
                }
            ]
        },
        {
            "id": "song_stand_by_me",
            "title": "Stand By Me",
            "artist": "Ben E. King",
            "difficulty": "Beginner",
            "tempoBpm": 72,
            "chords": ["G", "Em", "C", "D"],
            "strummingPattern": "D - D U - U D -",
            "timeSignature": "4/4",
            "genre": "Soul / Pop",
            "sections": [
                {"title": "Verse", "lines": [{"chords": "G                  Em", "lyrics": "When the night has come and the land is dark"}]}
            ]
        }
    ],
    "keyboard": [
        {
            "id": "kb-song-1",
            "title": "Minuet in G Major (BWV Anh. 114)",
            "artist": "J.S. Bach",
            "difficulty": "Beginner",
            "tempoBpm": 84,
            "chords": ["G", "D", "Em", "C"],
            "strummingPattern": "Arpeggiated 3/4",
            "timeSignature": "3/4",
            "genre": "Classical / Baroque",
        },
        {
            "id": "kb-song-2",
            "title": "Ode to Joy (Symphony No. 9)",
            "artist": "Ludwig van Beethoven",
            "difficulty": "Absolute Beginner",
            "tempoBpm": 92,
            "chords": ["D", "A", "G"],
            "strummingPattern": "Quarter Notes",
            "timeSignature": "4/4",
            "genre": "Classical",
        }
    ],
    "violin": [
        {
            "id": "vln-song-1",
            "title": "Twinkle Variations & Detaché Bowing",
            "artist": "Shinichi Suzuki / Mozart",
            "difficulty": "Beginner",
            "tempoBpm": 72,
            "chords": ["A", "D", "E"],
            "strummingPattern": "Down-bow / Up-bow",
            "timeSignature": "4/4",
            "genre": "Suzuki Pedagogy",
        },
        {
            "id": "vln-song-2",
            "title": "Canon in D (Violin Lead Line)",
            "artist": "Johann Pachelbel",
            "difficulty": "Intermediate",
            "tempoBpm": 60,
            "chords": ["D", "A", "Bm", "F#m", "G", "D", "G", "A"],
            "strummingPattern": "Legato Sustained",
            "timeSignature": "4/4",
            "genre": "Baroque",
        }
    ],
    "bansuri": [
        {
            "id": "ban-song-1",
            "title": "Saral Sargam Aroha / Avroha",
            "artist": "Traditional Bilawal",
            "difficulty": "Beginner",
            "tempoBpm": 60,
            "chords": ["Sa", "Pa"],
            "strummingPattern": "Sustained Swar Sadhana",
            "timeSignature": "4/4",
            "genre": "Indian Classical",
        },
        {
            "id": "ban-song-2",
            "title": "Devotional Aarti Melody",
            "artist": "Traditional Bhajan",
            "difficulty": "Beginner",
            "tempoBpm": 65,
            "chords": ["Pa", "Sa"],
            "strummingPattern": "Keharwa Taal (8 beats)",
            "timeSignature": "4/4",
            "genre": "Devotional / Bhajan",
        }
    ]
}


@router.get("")
def list_songs(instrument: Optional[str] = None):
    if instrument and instrument.lower() in SONGS_CATALOG:
        return SONGS_CATALOG[instrument.lower()]
    # Return all combined
    all_songs = []
    for inst, songs in SONGS_CATALOG.items():
        all_songs.extend([{**s, "instrument": inst} for s in songs])
    return all_songs


@router.get("/{instrument}/{song_id}")
def get_song(instrument: str, song_id: str):
    inst = instrument.lower()
    songs = SONGS_CATALOG.get(inst, [])
    for s in songs:
        if s["id"] == song_id:
            return s
    return songs[0] if songs else {}
