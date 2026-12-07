import json
from typing import Any, Dict, List, Optional
from sqlalchemy.orm import Session
from ..models import Song, SongArrangement, SongSection
from .guitar_song_catalog import (
    build_knockin_guitar,
    build_nothing_else_matters_guitar,
    build_ode_to_joy_guitar,
    build_river_flows_guitar,
    build_smoke_on_the_water_guitar,
    build_stand_by_me_guitar,
    build_tum_hi_ho_guitar,
    build_twinkle_guitar,
)

# Pitch -> MIDI & frequency table (C2..C7) cleanly computed from 12-TET A4=440Hz
_NOTE_OFFSETS: Dict[str, int] = {
    "C": 0,
    "C#": 1,
    "Db": 1,
    "D": 2,
    "D#": 3,
    "Eb": 3,
    "E": 4,
    "F": 5,
    "F#": 6,
    "Gb": 6,
    "G": 7,
    "G#": 8,
    "Ab": 8,
    "A": 9,
    "A#": 10,
    "Bb": 10,
    "B": 11,
}

# Bansuri C-Medium standard 6-hole fingering chart (1=closed, 0.5=half, 0=open)
_SWARA_HOLES: Dict[str, List[float]] = {
    "Pa_low": [1, 1, 1, 1, 1, 1],
    "Dha_low": [1, 1, 1, 1, 1, 0],
    "Ni_low": [1, 1, 1, 1, 0, 0],
    "Sa": [1, 1, 1, 0, 0, 0],
    "Re": [1, 1, 0, 0, 0, 0],
    "Re_komal": [1, 1, 0.5, 0, 0, 0],
    "Ga": [1, 0, 0, 0, 0, 0],
    "Ga_komal": [1, 0.5, 0, 0, 0, 0],
    "Ma": [0.5, 0, 0, 0, 0, 0],
    "Ma#": [0, 0, 0, 0, 0, 0],
    "Pa": [1, 1, 1, 1, 1, 1],
    "Dha": [1, 1, 1, 1, 1, 0],
    "Dha_komal": [1, 1, 1, 1, 0.5, 0],
    "Ni": [1, 1, 1, 1, 0, 0],
    "Ni_komal": [1, 1, 1, 0.5, 0, 0],
    "Sa'": [1, 1, 1, 0, 0, 0],
}


def note_to_midi(pitch: str, octave: int) -> int:
    semitone = _NOTE_OFFSETS.get(pitch, 0)
    return (octave + 1) * 12 + semitone


def midi_to_freq(midi: int) -> float:
    return round(440.0 * (2.0 ** ((midi - 69) / 12.0)), 2)


def _p_note(
    pitch: str,
    octave: int,
    start: float,
    dur: float,
    section: str,
    hand: str = "RH",
    finger: int = 1,
    velocity: float = 0.82,
    chord: Optional[str] = None,
    articulation: str = "sustain",
) -> Dict[str, Any]:
    midi = note_to_midi(pitch, octave)
    return {
        "pitch": f"{pitch}{octave}",
        "noteName": pitch,
        "octave": octave,
        "midi": midi,
        "freq": midi_to_freq(midi),
        "startTimeSec": round(start, 3),
        "durationSec": round(dur, 3),
        "section": section,
        "hand": hand,
        "finger": finger,
        "velocity": velocity,
        "chord": chord,
        "articulation": articulation,
    }


def _g_note(
    pitch: str,
    octave: int,
    string_num: int,  # 1=High E (top), 2=B, 3=G, 4=D, 5=A, 6=Low E (bottom)
    fret: int,
    start: float,
    dur: float,
    section: str,
    finger: int = 0,
    chord: Optional[str] = None,
    articulation: str = "pluck",
    velocity: float = 0.85,
) -> Dict[str, Any]:
    midi = note_to_midi(pitch, octave)
    return {
        "pitch": f"{pitch}{octave}",
        "noteName": pitch,
        "octave": octave,
        "midi": midi,
        "freq": midi_to_freq(midi),
        "stringNumber": string_num,
        "fret": fret,
        "finger": finger,
        "startTimeSec": round(start, 3),
        "durationSec": round(dur, 3),
        "section": section,
        "chord": chord,
        "articulation": articulation,
        "velocity": velocity,
    }


def _v_note(
    pitch: str,
    octave: int,
    string_name: str,  # G3, D4, A4, E5
    finger: int,
    bow: str,  # down | up
    start: float,
    dur: float,
    section: str,
    articulation: str = "detache",
    velocity: float = 0.8,
) -> Dict[str, Any]:
    midi = note_to_midi(pitch, octave)
    return {
        "pitch": f"{pitch}{octave}",
        "noteName": pitch,
        "octave": octave,
        "midi": midi,
        "freq": midi_to_freq(midi),
        "stringName": string_name,
        "finger": finger,
        "bowDirection": bow,
        "startTimeSec": round(start, 3),
        "durationSec": round(dur, 3),
        "section": section,
        "articulation": articulation,
        "velocity": velocity,
    }


def _b_note(
    pitch: str,
    octave: int,
    swara: str,
    holes_key: str,
    start: float,
    dur: float,
    section: str,
    breath: str = "medium",
    articulation: str = "straight",
) -> Dict[str, Any]:
    midi = note_to_midi(pitch, octave)
    return {
        "pitch": f"{pitch}{octave}",
        "noteName": pitch,
        "octave": octave,
        "midi": midi,
        "freq": midi_to_freq(midi),
        "swara": swara,
        "holes": _SWARA_HOLES.get(holes_key, [1, 1, 1, 0, 0, 0]),
        "breathIntensity": breath,
        "startTimeSec": round(start, 3),
        "durationSec": round(dur, 3),
        "section": section,
        "articulation": articulation,
        "velocity": 0.82,
    }


def _build_sections(notes: List[Dict[str, Any]], section_defs: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
    sections: List[Dict[str, Any]] = []
    for idx, sdef in enumerate(section_defs, start=1):
        name = sdef["name"]
        sec_notes = [n for n in notes if n.get("section") == name]
        start_t = sdef.get("startTimeSec", min((n["startTimeSec"] for n in sec_notes), default=0.0))
        end_t = sdef.get(
            "endTimeSec",
            max((n["startTimeSec"] + n["durationSec"] for n in sec_notes), default=start_t + 4.0),
        )
        sections.append(
            {
                "order": idx,
                "name": name,
                "startTimeSec": round(float(start_t), 3),
                "endTimeSec": round(float(end_t), 3),
                "chords": sdef.get("chords", []),
                "description": sdef.get("description", ""),
                "noteCount": len(sec_notes),
            }
        )
    return sections


# =============================================================================
# AUTHORITATIVE MULTI-INSTRUMENT SONG CATALOG
# Honest playback policy: Educational original instrument arrangements synced
# with Web Audio clock (has_licensed_recording = False until Studio Asset added)
# =============================================================================

_TUM_HI_HO_GUITAR_NOTES = [
    # Intro: Gentle Em -> Am arpeggio (strings 6,4,3,2)
    _g_note("E", 2, 6, 0, 0.0, 1.0, "Intro", 0, "Em", "pluck"),
    _g_note("B", 3, 2, 0, 0.5, 0.8, "Intro", 0, "Em", "pluck"),
    _g_note("G", 3, 3, 0, 1.0, 0.9, "Intro", 0, "Em", "pluck"),
    _g_note("E", 4, 1, 0, 1.6, 1.1, "Intro", 0, "Em", "pluck"),
    _g_note("A", 2, 5, 0, 2.8, 1.0, "Intro", 0, "Am", "pluck"),
    _g_note("E", 3, 4, 2, 3.3, 0.8, "Intro", 2, "Am", "pluck"),
    _g_note("C", 4, 2, 1, 3.8, 1.1, "Intro", 1, "Am", "pluck"),
    _g_note("E", 4, 1, 0, 4.4, 1.2, "Intro", 0, "Am", "pluck"),
    # Verse: Iconic vocal melody + bass cadence matching reference layout (E B G D A E)
    _g_note("C", 3, 5, 3, 6.0, 0.9, "Verse", 3, "C", "pluck"),
    _g_note("G", 2, 6, 3, 6.5, 1.6, "Verse", 2, "G", "pluck"),
    _g_note("D", 4, 2, 3, 6.2, 0.9, "Verse", 4, "G", "pluck"),
    _g_note("G", 3, 3, 0, 6.6, 1.5, "Verse", 0, "G", "pluck"),
    _g_note("D", 3, 4, 0, 8.2, 0.6, "Verse", 0, "D", "pluck"),
    _g_note("D", 3, 4, 0, 8.9, 0.7, "Verse", 0, "D", "pluck"),
    _g_note("D", 4, 2, 3, 9.7, 1.0, "Verse", 4, "D", "pluck"),
    _g_note("A", 3, 3, 2, 10.2, 0.9, "Verse", 2, "D", "pluck"),
    _g_note("C", 3, 5, 3, 11.1, 0.6, "Verse", 3, "C", "pluck"),
    _g_note("C", 3, 5, 3, 11.7, 0.8, "Verse", 3, "C", "slide"),
    # Chorus: Lifting lyrical melody on upper strings + D & Em backing
    _g_note("G", 3, 3, 0, 12.8, 0.8, "Chorus", 0, "Em", "strum"),
    _g_note("E", 4, 1, 0, 13.3, 0.8, "Chorus", 0, "Em", "pluck"),
    _g_note("F#", 4, 1, 2, 14.0, 0.7, "Chorus", 2, "D", "pluck"),
    _g_note("G", 4, 1, 3, 14.7, 1.2, "Chorus", 3, "G", "pluck"),
    _g_note("F#", 4, 1, 2, 16.0, 0.7, "Chorus", 2, "D", "pluck"),
    _g_note("E", 4, 1, 0, 16.7, 0.8, "Chorus", 0, "C", "pluck"),
    _g_note("D", 4, 2, 3, 17.5, 1.2, "Chorus", 4, "Bm", "pluck"),
    # Bridge: Expressive slide & sustained Am -> D cadence
    _g_note("A", 3, 3, 2, 19.0, 0.9, "Bridge", 2, "Am", "pluck"),
    _g_note("B", 3, 2, 0, 19.8, 0.8, "Bridge", 0, "Am", "pluck"),
    _g_note("C", 4, 2, 1, 20.6, 0.9, "Bridge", 1, "Am", "hammer_on"),
    _g_note("D", 4, 2, 3, 21.5, 1.3, "Bridge", 4, "D", "slide"),
    # Outro: Warm resolved Em acoustic chord fade
    _g_note("E", 2, 6, 0, 23.0, 1.8, "Outro", 0, "Em", "strum"),
    _g_note("B", 3, 2, 0, 23.2, 1.6, "Outro", 0, "Em", "pluck"),
    _g_note("G", 3, 3, 0, 23.5, 1.6, "Outro", 0, "Em", "pluck"),
    _g_note("E", 4, 1, 0, 24.0, 2.0, "Outro", 0, "Em", "pluck"),
]

_TUM_HI_HO_PIANO_NOTES = [
    # Intro: Left-hand broken Em -> Am chords with delicate RH chimes
    _p_note("E", 3, 0.0, 1.4, "Intro", "LH", 5, 0.72, "Em"),
    _p_note("B", 3, 0.4, 1.0, "Intro", "LH", 2, 0.72, "Em"),
    _p_note("E", 4, 0.8, 1.2, "Intro", "RH", 1, 0.82, "Em"),
    _p_note("G", 4, 1.4, 1.2, "Intro", "RH", 3, 0.85, "Em"),
    _p_note("A", 3, 2.8, 1.4, "Intro", "LH", 5, 0.72, "Am"),
    _p_note("C", 4, 3.2, 1.0, "Intro", "LH", 3, 0.74, "Am"),
    _p_note("E", 4, 3.6, 1.1, "Intro", "RH", 1, 0.82, "Am"),
    _p_note("A", 4, 4.3, 1.3, "Intro", "RH", 4, 0.86, "Am"),
    # Verse: Expressive RH melody + warm LH root fifths
    _p_note("E", 3, 6.0, 1.8, "Verse", "LH", 5, 0.7, "Em"),
    _p_note("B", 4, 6.1, 0.8, "Verse", "RH", 3, 0.88, "Em"),
    _p_note("A", 4, 6.9, 0.7, "Verse", "RH", 2, 0.86, "Em"),
    _p_note("G", 4, 7.6, 1.1, "Verse", "RH", 1, 0.88, "Em"),
    _p_note("D", 3, 8.8, 1.6, "Verse", "LH", 5, 0.7, "D"),
    _p_note("A", 4, 8.9, 0.8, "Verse", "RH", 3, 0.86, "D"),
    _p_note("G", 4, 9.7, 0.8, "Verse", "RH", 2, 0.84, "D"),
    _p_note("F#", 4, 10.5, 1.2, "Verse", "RH", 2, 0.86, "D"),
    # Chorus
    _p_note("C", 3, 12.8, 1.8, "Chorus", "LH", 5, 0.76, "C"),
    _p_note("E", 5, 12.9, 0.8, "Chorus", "RH", 4, 0.92, "C"),
    _p_note("F#", 5, 13.7, 0.8, "Chorus", "RH", 5, 0.94, "D"),
    _p_note("G", 5, 14.5, 1.3, "Chorus", "RH", 5, 0.95, "G"),
    _p_note("F#", 5, 15.9, 0.8, "Chorus", "RH", 4, 0.9, "D"),
    _p_note("E", 5, 16.7, 0.9, "Chorus", "RH", 3, 0.88, "Em"),
    _p_note("D", 5, 17.6, 1.2, "Chorus", "RH", 2, 0.86, "Bm"),
    # Bridge
    _p_note("A", 4, 19.0, 0.9, "Bridge", "RH", 2, 0.85, "Am"),
    _p_note("B", 4, 19.9, 0.9, "Bridge", "RH", 3, 0.86, "Am"),
    _p_note("C", 5, 20.8, 0.9, "Bridge", "RH", 4, 0.88, "Am"),
    _p_note("D", 5, 21.7, 1.2, "Bridge", "RH", 5, 0.9, "D"),
    # Outro
    _p_note("E", 3, 23.0, 2.5, "Outro", "LH", 5, 0.68, "Em"),
    _p_note("B", 4, 23.2, 2.2, "Outro", "RH", 3, 0.8, "Em"),
    _p_note("E", 5, 23.6, 2.2, "Outro", "RH", 5, 0.82, "Em"),
]

_TUM_HI_HO_VIOLIN_NOTES = [
    _v_note("E", 4, "D4", 1, "down", 0.0, 1.4, "Intro", "legato"),
    _v_note("G", 4, "D4", 3, "up", 1.5, 1.2, "Intro", "vibrato"),
    _v_note("A", 4, "A4", 0, "down", 2.8, 1.4, "Intro", "legato"),
    _v_note("B", 4, "A4", 1, "up", 4.3, 1.3, "Intro", "vibrato"),
    _v_note("B", 4, "A4", 1, "down", 6.0, 1.1, "Verse", "legato"),
    _v_note("A", 4, "A4", 0, "up", 7.2, 0.9, "Verse", "detache"),
    _v_note("G", 4, "D4", 3, "down", 8.2, 1.2, "Verse", "legato"),
    _v_note("F#", 4, "D4", 2, "up", 9.6, 1.3, "Verse", "vibrato"),
    _v_note("E", 5, "E5", 0, "down", 12.8, 1.0, "Chorus", "vibrato"),
    _v_note("F#", 5, "E5", 1, "up", 13.9, 0.9, "Chorus", "legato"),
    _v_note("G", 5, "E5", 2, "down", 14.9, 1.5, "Chorus", "vibrato"),
    _v_note("F#", 5, "E5", 1, "up", 16.5, 0.9, "Chorus", "detache"),
    _v_note("E", 5, "E5", 0, "down", 17.5, 1.3, "Chorus", "legato"),
    _v_note("A", 4, "A4", 0, "down", 19.0, 1.1, "Bridge", "legato"),
    _v_note("B", 4, "A4", 1, "up", 20.2, 1.1, "Bridge", "legato"),
    _v_note("C", 5, "A4", 2, "down", 21.4, 1.3, "Bridge", "vibrato"),
    _v_note("E", 5, "E5", 0, "down", 23.0, 2.6, "Outro", "vibrato"),
]

_TUM_HI_HO_BANSURI_NOTES = [
    _b_note("E", 4, "Ga", "Ga", 0.0, 1.3, "Intro", "soft", "meend"),
    _b_note("G", 4, "Pa", "Pa", 1.4, 1.3, "Intro", "medium", "straight"),
    _b_note("A", 4, "Dha", "Dha", 2.8, 1.4, "Intro", "medium", "meend"),
    _b_note("B", 4, "Ni", "Ni", 4.3, 1.3, "Intro", "soft", "kan"),
    _b_note("B", 4, "Ni", "Ni", 6.0, 1.1, "Verse", "medium", "straight"),
    _b_note("A", 4, "Dha", "Dha", 7.2, 0.9, "Verse", "medium", "meend"),
    _b_note("G", 4, "Pa", "Pa", 8.2, 1.2, "Verse", "soft", "straight"),
    _b_note("F#", 4, "Ma#", "Ma#", 9.6, 1.3, "Verse", "medium", "kan"),
    _b_note("E", 5, "Ga'", "Ga", 12.8, 1.0, "Chorus", "strong", "meend"),
    _b_note("F#", 5, "Ma#'", "Ma#", 13.9, 0.9, "Chorus", "strong", "straight"),
    _b_note("G", 5, "Pa'", "Pa", 14.9, 1.5, "Chorus", "strong", "meend"),
    _b_note("F#", 5, "Ma#'", "Ma#", 16.5, 0.9, "Chorus", "medium", "straight"),
    _b_note("E", 5, "Ga'", "Ga", 17.5, 1.3, "Chorus", "medium", "meend"),
    _b_note("A", 4, "Dha", "Dha", 19.0, 1.1, "Bridge", "soft", "straight"),
    _b_note("B", 4, "Ni", "Ni", 20.2, 1.1, "Bridge", "medium", "kan"),
    _b_note("C", 5, "Sa'", "Sa'", 21.4, 1.3, "Bridge", "medium", "meend"),
    _b_note("E", 5, "Ga'", "Ga", 23.0, 2.5, "Outro", "soft", "meend"),
]

_TUM_HI_HO_SECTIONS = [
    {"name": "Intro", "startTimeSec": 0.0, "endTimeSec": 5.8, "chords": ["Em", "Am"], "description": "Gentle acoustic arpeggiated opening phrase setting E minor atmosphere."},
    {"name": "Verse", "startTimeSec": 5.8, "endTimeSec": 12.6, "chords": ["C", "G", "D"], "description": "Core lyrical phrasing moving calmly across root bass notes and mid-register melody."},
    {"name": "Chorus", "startTimeSec": 12.6, "endTimeSec": 18.8, "chords": ["Em", "D", "G", "C"], "description": "Emotional soaring upper-register hook with sustained phrasing."},
    {"name": "Bridge", "startTimeSec": 18.8, "endTimeSec": 22.9, "chords": ["Am", "D"], "description": "Ascending scalar build preparing for the final resolution."},
    {"name": "Outro", "startTimeSec": 22.9, "endTimeSec": 26.2, "chords": ["Em"], "description": "Warm lingering tonic resolution."},
]


def _twinkle_arrangements() -> Dict[str, Dict[str, Any]]:
    p_notes = [
        _p_note("C", 4, 0.0, 0.65, "Intro", "RH", 1, 0.8, "C"),
        _p_note("E", 4, 0.7, 0.65, "Intro", "RH", 3, 0.8, "C"),
        _p_note("G", 4, 1.4, 1.0, "Intro", "RH", 5, 0.82, "C"),
        _p_note("C", 4, 2.6, 0.6, "Verse", "RH", 1, 0.85, "C"),
        _p_note("C", 4, 3.25, 0.6, "Verse", "RH", 1, 0.85, "C"),
        _p_note("G", 4, 3.9, 0.6, "Verse", "RH", 5, 0.88, "C"),
        _p_note("G", 4, 4.55, 0.6, "Verse", "RH", 5, 0.88, "C"),
        _p_note("A", 4, 5.2, 0.6, "Verse", "RH", 5, 0.86, "F"),
        _p_note("A", 4, 5.85, 0.6, "Verse", "RH", 5, 0.86, "F"),
        _p_note("G", 4, 6.5, 1.1, "Verse", "RH", 4, 0.88, "C"),
        _p_note("F", 4, 7.8, 0.6, "Chorus", "RH", 4, 0.84, "F"),
        _p_note("F", 4, 8.45, 0.6, "Chorus", "RH", 4, 0.84, "F"),
        _p_note("E", 4, 9.1, 0.6, "Chorus", "RH", 3, 0.84, "C"),
        _p_note("E", 4, 9.75, 0.6, "Chorus", "RH", 3, 0.84, "C"),
        _p_note("D", 4, 10.4, 0.6, "Chorus", "RH", 2, 0.82, "G7"),
        _p_note("D", 4, 11.05, 0.6, "Chorus", "RH", 2, 0.82, "G7"),
        _p_note("C", 4, 11.7, 1.2, "Chorus", "RH", 1, 0.88, "C"),
        _p_note("G", 4, 13.1, 0.6, "Bridge", "RH", 5, 0.84, "C"),
        _p_note("F", 4, 13.75, 0.6, "Bridge", "RH", 4, 0.82, "F"),
        _p_note("E", 4, 14.4, 0.6, "Bridge", "RH", 3, 0.82, "C"),
        _p_note("D", 4, 15.05, 0.9, "Bridge", "RH", 2, 0.82, "G"),
        _p_note("C", 4, 16.2, 1.5, "Outro", "RH", 1, 0.86, "C"),
    ]
    g_notes = [
        _g_note("C", 3, 5, 3, 0.0, 0.7, "Intro", 3, "C", "pluck"),
        _g_note("E", 3, 4, 2, 0.7, 0.7, "Intro", 2, "C", "pluck"),
        _g_note("G", 3, 3, 0, 1.4, 1.0, "Intro", 0, "C", "pluck"),
        _g_note("C", 4, 2, 1, 2.6, 0.6, "Verse", 1, "C", "pluck"),
        _g_note("C", 4, 2, 1, 3.25, 0.6, "Verse", 1, "C", "pluck"),
        _g_note("G", 4, 1, 3, 3.9, 0.6, "Verse", 3, "G", "pluck"),
        _g_note("G", 4, 1, 3, 4.55, 0.6, "Verse", 3, "G", "pluck"),
        _g_note("A", 4, 1, 5, 5.2, 0.6, "Verse", 4, "F", "slide"),
        _g_note("A", 4, 1, 5, 5.85, 0.6, "Verse", 4, "F", "pluck"),
        _g_note("G", 4, 1, 3, 6.5, 1.1, "Verse", 3, "C", "pluck"),
        _g_note("F", 4, 1, 1, 7.8, 0.6, "Chorus", 1, "F", "pluck"),
        _g_note("F", 4, 1, 1, 8.45, 0.6, "Chorus", 1, "F", "pluck"),
        _g_note("E", 4, 1, 0, 9.1, 0.6, "Chorus", 0, "C", "pluck"),
        _g_note("E", 4, 1, 0, 9.75, 0.6, "Chorus", 0, "C", "pluck"),
        _g_note("D", 4, 2, 3, 10.4, 0.6, "Chorus", 3, "G", "pluck"),
        _g_note("D", 4, 2, 3, 11.05, 0.6, "Chorus", 3, "G", "pluck"),
        _g_note("C", 4, 2, 1, 11.7, 1.2, "Chorus", 1, "C", "strum"),
        _g_note("G", 3, 3, 0, 13.1, 0.6, "Bridge", 0, "C", "pluck"),
        _g_note("F", 3, 4, 3, 13.75, 0.6, "Bridge", 3, "F", "pluck"),
        _g_note("E", 3, 4, 2, 14.4, 0.6, "Bridge", 2, "C", "pluck"),
        _g_note("D", 3, 4, 0, 15.05, 0.9, "Bridge", 0, "G", "pluck"),
        _g_note("C", 3, 5, 3, 16.2, 1.6, "Outro", 3, "C", "strum"),
    ]
    v_notes = [
        _v_note("A", 4, "A4", 0, "down", 0.0, 0.7, "Intro"),
        _v_note("C#", 5, "A4", 2, "up", 0.8, 0.8, "Intro"),
        _v_note("E", 5, "E5", 0, "down", 1.7, 0.8, "Intro", "legato"),
        _v_note("A", 4, "A4", 0, "down", 2.6, 0.6, "Verse"),
        _v_note("A", 4, "A4", 0, "up", 3.25, 0.6, "Verse"),
        _v_note("E", 5, "E5", 0, "down", 3.9, 0.6, "Verse"),
        _v_note("E", 5, "E5", 0, "up", 4.55, 0.6, "Verse"),
        _v_note("F#", 5, "E5", 1, "down", 5.2, 0.6, "Verse"),
        _v_note("F#", 5, "E5", 1, "up", 5.85, 0.6, "Verse"),
        _v_note("E", 5, "E5", 0, "down", 6.5, 1.1, "Verse", "vibrato"),
        _v_note("D", 5, "A4", 3, "up", 7.8, 0.6, "Chorus"),
        _v_note("D", 5, "A4", 3, "down", 8.45, 0.6, "Chorus"),
        _v_note("C#", 5, "A4", 2, "up", 9.1, 0.6, "Chorus"),
        _v_note("C#", 5, "A4", 2, "down", 9.75, 0.6, "Chorus"),
        _v_note("B", 4, "A4", 1, "up", 10.4, 0.6, "Chorus"),
        _v_note("B", 4, "A4", 1, "down", 11.05, 0.6, "Chorus"),
        _v_note("A", 4, "A4", 0, "up", 11.7, 1.2, "Chorus", "vibrato"),
        _v_note("E", 5, "E5", 0, "down", 13.1, 0.7, "Bridge"),
        _v_note("D", 5, "A4", 3, "up", 13.8, 0.7, "Bridge"),
        _v_note("C#", 5, "A4", 2, "down", 14.5, 0.7, "Bridge"),
        _v_note("B", 4, "A4", 1, "up", 15.2, 0.8, "Bridge"),
        _v_note("A", 4, "A4", 0, "down", 16.2, 1.6, "Outro", "vibrato"),
    ]
    b_notes = [
        _b_note("C", 4, "Sa", "Sa", 0.0, 0.7, "Intro", "soft"),
        _b_note("E", 4, "Ga", "Ga", 0.8, 0.8, "Intro", "soft"),
        _b_note("G", 4, "Pa", "Pa", 1.7, 0.8, "Intro", "medium"),
        _b_note("C", 4, "Sa", "Sa", 2.6, 0.6, "Verse", "medium"),
        _b_note("C", 4, "Sa", "Sa", 3.25, 0.6, "Verse", "medium"),
        _b_note("G", 4, "Pa", "Pa", 3.9, 0.6, "Verse", "medium"),
        _b_note("G", 4, "Pa", "Pa", 4.55, 0.6, "Verse", "medium"),
        _b_note("A", 4, "Dha", "Dha", 5.2, 0.6, "Verse", "medium", "meend"),
        _b_note("A", 4, "Dha", "Dha", 5.85, 0.6, "Verse", "medium"),
        _b_note("G", 4, "Pa", "Pa", 6.5, 1.1, "Verse", "medium"),
        _b_note("F", 4, "Ma", "Ma", 7.8, 0.6, "Chorus", "soft"),
        _b_note("F", 4, "Ma", "Ma", 8.45, 0.6, "Chorus", "soft"),
        _b_note("E", 4, "Ga", "Ga", 9.1, 0.6, "Chorus", "soft"),
        _b_note("E", 4, "Ga", "Ga", 9.75, 0.6, "Chorus", "soft"),
        _b_note("D", 4, "Re", "Re", 10.4, 0.6, "Chorus", "soft"),
        _b_note("D", 4, "Re", "Re", 11.05, 0.6, "Chorus", "soft"),
        _b_note("C", 4, "Sa", "Sa", 11.7, 1.2, "Chorus", "soft", "meend"),
        _b_note("G", 4, "Pa", "Pa", 13.1, 0.7, "Bridge", "medium"),
        _b_note("F", 4, "Ma", "Ma", 13.8, 0.7, "Bridge", "soft"),
        _b_note("E", 4, "Ga", "Ga", 14.5, 0.7, "Bridge", "soft"),
        _b_note("D", 4, "Re", "Re", 15.2, 0.8, "Bridge", "soft"),
        _b_note("C", 4, "Sa", "Sa", 16.2, 1.6, "Outro", "soft", "meend"),
    ]
    sec_defs = [
        {"name": "Intro", "startTimeSec": 0.0, "endTimeSec": 2.5, "chords": ["C"], "description": "Warm tonic triad arpeggio introduction."},
        {"name": "Verse", "startTimeSec": 2.5, "endTimeSec": 7.7, "chords": ["C", "F", "C"], "description": "Opening fifth leap and gentle stepwise ascent."},
        {"name": "Chorus", "startTimeSec": 7.7, "endTimeSec": 13.0, "chords": ["F", "C", "G7", "C"], "description": "Descending scale phrase returning smoothly to tonic."},
        {"name": "Bridge", "startTimeSec": 13.0, "endTimeSec": 16.0, "chords": ["C", "F", "G"], "description": "Balanced call phrase preparing the cadence."},
        {"name": "Outro", "startTimeSec": 16.0, "endTimeSec": 18.0, "chords": ["C"], "description": "Clean tonic resolution."},
    ]
    return {
        "keyboard": {
            "difficulty": "Beginner",
            "tempo_bpm": 92,
            "time_signature": "4/4",
            "musical_key": "C Major",
            "tuning": ["RH C4-A4", "LH C3-G3"],
            "chords": ["C", "F", "G7"],
            "strumming_pattern": "Legato Quarter Notes",
            "sections": _build_sections(p_notes, sec_defs),
            "notes": p_notes,
        },
        "guitar": build_twinkle_guitar(),
        "violin": {
            "difficulty": "Beginner",
            "tempo_bpm": 88,
            "time_signature": "4/4",
            "musical_key": "A Major",
            "tuning": ["G3", "D4", "A4", "E5"],
            "chords": ["A", "D", "E"],
            "strumming_pattern": "Detaché Down/Up Bow",
            "sections": _build_sections(v_notes, sec_defs),
            "notes": v_notes,
        },
        "bansuri": {
            "difficulty": "Beginner",
            "tempo_bpm": 84,
            "time_signature": "4/4",
            "musical_key": "Bilawal Thaat (C)",
            "tuning": ["Sa=C4"],
            "chords": ["Sa", "Ma", "Pa"],
            "strumming_pattern": "Gentle Breath Control",
            "sections": _build_sections(b_notes, sec_defs),
            "notes": b_notes,
        },
    }


def _ode_to_joy_arrangements() -> Dict[str, Dict[str, Any]]:
    p_notes = [
        _p_note("D", 3, 0.0, 1.4, "Intro", "LH", 5, 0.72, "D"),
        _p_note("A", 3, 0.7, 1.0, "Intro", "LH", 2, 0.72, "D"),
        _p_note("F#", 4, 1.8, 0.5, "Verse", "RH", 3, 0.85, "D"),
        _p_note("F#", 4, 2.35, 0.5, "Verse", "RH", 3, 0.85, "D"),
        _p_note("G", 4, 2.9, 0.5, "Verse", "RH", 4, 0.86, "G"),
        _p_note("A", 4, 3.45, 0.5, "Verse", "RH", 5, 0.88, "D"),
        _p_note("A", 4, 4.0, 0.5, "Verse", "RH", 5, 0.88, "D"),
        _p_note("G", 4, 4.55, 0.5, "Verse", "RH", 4, 0.85, "A"),
        _p_note("F#", 4, 5.1, 0.5, "Verse", "RH", 3, 0.84, "D"),
        _p_note("E", 4, 5.65, 0.6, "Verse", "RH", 2, 0.84, "A"),
        _p_note("D", 4, 6.4, 0.5, "Chorus", "RH", 1, 0.85, "D"),
        _p_note("D", 4, 6.95, 0.5, "Chorus", "RH", 1, 0.85, "D"),
        _p_note("E", 4, 7.5, 0.5, "Chorus", "RH", 2, 0.85, "A"),
        _p_note("F#", 4, 8.05, 0.5, "Chorus", "RH", 3, 0.86, "D"),
        _p_note("F#", 4, 8.6, 0.75, "Chorus", "RH", 3, 0.88, "D"),
        _p_note("E", 4, 9.4, 0.4, "Chorus", "RH", 2, 0.84, "A"),
        _p_note("E", 4, 9.85, 1.0, "Chorus", "RH", 2, 0.86, "A"),
        _p_note("D", 4, 11.0, 1.4, "Outro", "RH", 1, 0.9, "D"),
    ]
    g_notes = [
        _g_note("D", 3, 4, 0, 0.0, 1.0, "Intro", 0, "D", "pluck"),
        _g_note("A", 3, 3, 2, 0.8, 0.9, "Intro", 2, "D", "pluck"),
        _g_note("F#", 4, 1, 2, 1.8, 0.5, "Verse", 2, "D", "pluck"),
        _g_note("F#", 4, 1, 2, 2.35, 0.5, "Verse", 2, "D", "pluck"),
        _g_note("G", 4, 1, 3, 2.9, 0.5, "Verse", 3, "G", "pluck"),
        _g_note("A", 4, 1, 5, 3.45, 0.5, "Verse", 4, "D", "slide"),
        _g_note("A", 4, 1, 5, 4.0, 0.5, "Verse", 4, "D", "pluck"),
        _g_note("G", 4, 1, 3, 4.55, 0.5, "Verse", 3, "A", "pluck"),
        _g_note("F#", 4, 1, 2, 5.1, 0.5, "Verse", 2, "D", "pluck"),
        _g_note("E", 4, 1, 0, 5.65, 0.6, "Verse", 0, "A", "pluck"),
        _g_note("D", 4, 2, 3, 6.4, 0.5, "Chorus", 3, "D", "pluck"),
        _g_note("D", 4, 2, 3, 6.95, 0.5, "Chorus", 3, "D", "pluck"),
        _g_note("E", 4, 1, 0, 7.5, 0.5, "Chorus", 0, "A", "pluck"),
        _g_note("F#", 4, 1, 2, 8.05, 0.5, "Chorus", 2, "D", "pluck"),
        _g_note("F#", 4, 1, 2, 8.6, 0.75, "Chorus", 2, "D", "pluck"),
        _g_note("E", 4, 1, 0, 9.4, 0.4, "Chorus", 0, "A", "pluck"),
        _g_note("E", 4, 1, 0, 9.85, 1.0, "Chorus", 0, "A", "strum"),
        _g_note("D", 4, 2, 3, 11.0, 1.4, "Outro", 3, "D", "strum"),
    ]
    v_notes = [
        _v_note("D", 4, "D4", 0, "down", 0.0, 1.2, "Intro"),
        _v_note("F#", 4, "D4", 2, "up", 1.8, 0.5, "Verse"),
        _v_note("F#", 4, "D4", 2, "down", 2.35, 0.5, "Verse"),
        _v_note("G", 4, "D4", 3, "up", 2.9, 0.5, "Verse"),
        _v_note("A", 4, "A4", 0, "down", 3.45, 0.5, "Verse"),
        _v_note("A", 4, "A4", 0, "up", 4.0, 0.5, "Verse"),
        _v_note("G", 4, "D4", 3, "down", 4.55, 0.5, "Verse"),
        _v_note("F#", 4, "D4", 2, "up", 5.1, 0.5, "Verse"),
        _v_note("E", 4, "D4", 1, "down", 5.65, 0.6, "Verse"),
        _v_note("D", 4, "D4", 0, "up", 6.4, 0.5, "Chorus"),
        _v_note("D", 4, "D4", 0, "down", 6.95, 0.5, "Chorus"),
        _v_note("E", 4, "D4", 1, "up", 7.5, 0.5, "Chorus"),
        _v_note("F#", 4, "D4", 2, "down", 8.05, 0.5, "Chorus"),
        _v_note("E", 4, "D4", 1, "up", 9.4, 1.2, "Chorus", "vibrato"),
        _v_note("D", 4, "D4", 0, "down", 11.0, 1.4, "Outro", "vibrato"),
    ]
    b_notes = [
        _b_note("C", 4, "Sa", "Sa", 0.0, 1.2, "Intro", "soft"),
        _b_note("E", 4, "Ga", "Ga", 1.8, 0.5, "Verse", "medium"),
        _b_note("E", 4, "Ga", "Ga", 2.35, 0.5, "Verse", "medium"),
        _b_note("F", 4, "Ma", "Ma", 2.9, 0.5, "Verse", "medium"),
        _b_note("G", 4, "Pa", "Pa", 3.45, 0.5, "Verse", "medium"),
        _b_note("G", 4, "Pa", "Pa", 4.0, 0.5, "Verse", "medium"),
        _b_note("F", 4, "Ma", "Ma", 4.55, 0.5, "Verse", "soft"),
        _b_note("E", 4, "Ga", "Ga", 5.1, 0.5, "Verse", "soft"),
        _b_note("D", 4, "Re", "Re", 5.65, 0.6, "Verse", "soft"),
        _b_note("C", 4, "Sa", "Sa", 6.4, 0.5, "Chorus", "medium"),
        _b_note("C", 4, "Sa", "Sa", 6.95, 0.5, "Chorus", "medium"),
        _b_note("D", 4, "Re", "Re", 7.5, 0.5, "Chorus", "medium"),
        _b_note("E", 4, "Ga", "Ga", 8.05, 0.7, "Chorus", "medium"),
        _b_note("D", 4, "Re", "Re", 9.4, 1.2, "Chorus", "soft"),
        _b_note("C", 4, "Sa", "Sa", 11.0, 1.4, "Outro", "soft", "meend"),
    ]
    sec_defs = [
        {"name": "Intro", "startTimeSec": 0.0, "endTimeSec": 1.7, "chords": ["D"], "description": "Symphonic bass pedal entrance."},
        {"name": "Verse", "startTimeSec": 1.7, "endTimeSec": 6.3, "chords": ["D", "G", "A"], "description": "Iconic ascending and descending 5-note joy theme."},
        {"name": "Chorus", "startTimeSec": 6.3, "endTimeSec": 10.9, "chords": ["D", "A"], "description": "Rhythmic dotted-quarter cadence resolution."},
        {"name": "Outro", "startTimeSec": 10.9, "endTimeSec": 12.6, "chords": ["D"], "description": "Warm tonic sustain."},
    ]
    return {
        "keyboard": {"difficulty": "Beginner", "tempo_bpm": 92, "time_signature": "4/4", "musical_key": "D Major", "tuning": ["5-Finger D Position"], "chords": ["D", "G", "A"], "strumming_pattern": "Quarter Notes", "sections": _build_sections(p_notes, sec_defs), "notes": p_notes},
        "guitar": build_ode_to_joy_guitar(),
        "violin": {"difficulty": "Beginner", "tempo_bpm": 88, "time_signature": "4/4", "musical_key": "D Major", "tuning": ["G3", "D4", "A4", "E5"], "chords": ["D", "G", "A"], "strumming_pattern": "Even Detaché", "sections": _build_sections(v_notes, sec_defs), "notes": v_notes},
        "bansuri": {"difficulty": "Beginner", "tempo_bpm": 84, "time_signature": "4/4", "musical_key": "Bilawal Thaat", "tuning": ["Sa=C4"], "chords": ["Sa", "Pa"], "strumming_pattern": "Smooth Breath Legato", "sections": _build_sections(b_notes, sec_defs), "notes": b_notes},
    }


def _river_flows_arrangements() -> Dict[str, Dict[str, Any]]:
    p_notes = [
        _p_note("A", 4, 0.0, 0.55, "Intro", "RH", 3, 0.8, "F#m"),
        _p_note("G#", 4, 0.55, 0.55, "Intro", "RH", 2, 0.78, "F#m"),
        _p_note("A", 4, 1.1, 0.55, "Intro", "RH", 3, 0.8, "F#m"),
        _p_note("G#", 4, 1.65, 0.55, "Intro", "RH", 2, 0.78, "F#m"),
        _p_note("A", 4, 2.2, 0.55, "Verse", "RH", 3, 0.85, "D"),
        _p_note("E", 4, 2.75, 0.55, "Verse", "RH", 1, 0.82, "D"),
        _p_note("A", 4, 3.3, 0.55, "Verse", "RH", 3, 0.85, "A"),
        _p_note("D", 4, 3.85, 1.0, "Verse", "RH", 1, 0.86, "D"),
        _p_note("A", 4, 5.0, 0.4, "Chorus", "RH", 2, 0.88, "A"),
        _p_note("B", 4, 5.4, 0.4, "Chorus", "RH", 3, 0.9, "A"),
        _p_note("C#", 5, 5.8, 0.5, "Chorus", "RH", 4, 0.92, "F#m"),
        _p_note("D", 5, 6.3, 0.5, "Chorus", "RH", 5, 0.94, "D"),
        _p_note("E", 5, 6.8, 0.9, "Chorus", "RH", 5, 0.95, "E"),
        _p_note("C#", 5, 7.8, 0.6, "Bridge", "RH", 4, 0.86, "F#m"),
        _p_note("B", 4, 8.4, 0.6, "Bridge", "RH", 3, 0.84, "E"),
        _p_note("A", 4, 9.0, 1.4, "Outro", "RH", 2, 0.82, "A"),
    ]
    g_notes = [
        _g_note("A", 3, 3, 2, 0.0, 0.55, "Intro", 2, "F#m", "pluck"),
        _g_note("G#", 3, 3, 1, 0.55, 0.55, "Intro", 1, "F#m", "pluck"),
        _g_note("A", 3, 3, 2, 1.1, 0.55, "Intro", 2, "F#m", "pluck"),
        _g_note("G#", 3, 3, 1, 1.65, 0.55, "Intro", 1, "F#m", "pluck"),
        _g_note("A", 3, 3, 2, 2.2, 0.55, "Verse", 2, "D", "hammer_on"),
        _g_note("E", 3, 4, 2, 2.75, 0.55, "Verse", 2, "D", "pluck"),
        _g_note("A", 3, 3, 2, 3.3, 0.55, "Verse", 2, "A", "pluck"),
        _g_note("D", 3, 4, 0, 3.85, 1.0, "Verse", 0, "D", "pluck"),
        _g_note("A", 4, 1, 5, 5.0, 0.4, "Chorus", 1, "A", "slide"),
        _g_note("B", 4, 1, 7, 5.4, 0.4, "Chorus", 3, "A", "pluck"),
        _g_note("C#", 5, 1, 9, 5.8, 0.5, "Chorus", 4, "F#m", "pluck"),
        _g_note("D", 5, 1, 10, 6.3, 0.5, "Chorus", 4, "D", "slide"),
        _g_note("E", 5, 1, 12, 6.8, 0.9, "Chorus", 4, "E", "pluck"),
        _g_note("C#", 5, 1, 9, 7.8, 0.6, "Bridge", 4, "F#m", "pluck"),
        _g_note("B", 4, 1, 7, 8.4, 0.6, "Bridge", 2, "E", "pluck"),
        _g_note("A", 4, 1, 5, 9.0, 1.4, "Outro", 1, "A", "pluck"),
    ]
    v_notes = [
        _v_note("A", 4, "A4", 0, "down", 0.0, 0.55, "Intro", "legato"),
        _v_note("G#", 4, "D4", 4, "up", 0.55, 0.55, "Intro", "legato"),
        _v_note("A", 4, "A4", 0, "down", 1.1, 0.55, "Intro", "legato"),
        _v_note("G#", 4, "D4", 4, "up", 1.65, 0.55, "Intro", "legato"),
        _v_note("A", 4, "A4", 0, "down", 2.2, 0.55, "Verse", "vibrato"),
        _v_note("E", 4, "D4", 1, "up", 2.75, 0.55, "Verse", "legato"),
        _v_note("A", 4, "A4", 0, "down", 3.3, 0.55, "Verse", "legato"),
        _v_note("D", 4, "D4", 0, "up", 3.85, 1.0, "Verse", "vibrato"),
        _v_note("E", 5, "E5", 0, "down", 6.8, 0.9, "Chorus", "vibrato"),
        _v_note("C#", 5, "A4", 2, "up", 7.8, 0.6, "Bridge", "legato"),
        _v_note("B", 4, "A4", 1, "down", 8.4, 0.6, "Bridge", "legato"),
        _v_note("A", 4, "A4", 0, "up", 9.0, 1.4, "Outro", "vibrato"),
    ]
    b_notes = [
        _b_note("A", 4, "Dha", "Dha", 0.0, 0.55, "Intro", "soft", "meend"),
        _b_note("G#", 4, "Pa#", "Pa", 0.55, 0.55, "Intro", "soft"),
        _b_note("A", 4, "Dha", "Dha", 1.1, 0.55, "Intro", "soft"),
        _b_note("G#", 4, "Pa#", "Pa", 1.65, 0.55, "Intro", "soft"),
        _b_note("A", 4, "Dha", "Dha", 2.2, 0.55, "Verse", "medium", "meend"),
        _b_note("E", 4, "Ga", "Ga", 2.75, 0.55, "Verse", "soft"),
        _b_note("D", 4, "Re", "Re", 3.85, 1.0, "Verse", "soft", "meend"),
        _b_note("C#", 5, "Sa'", "Sa'", 5.8, 0.5, "Chorus", "medium"),
        _b_note("E", 5, "Ga'", "Ga", 6.8, 0.9, "Chorus", "strong", "meend"),
        _b_note("B", 4, "Ni", "Ni", 8.4, 0.6, "Bridge", "soft"),
        _b_note("A", 4, "Dha", "Dha", 9.0, 1.4, "Outro", "soft", "meend"),
    ]
    sec_defs = [
        {"name": "Intro", "startTimeSec": 0.0, "endTimeSec": 2.2, "chords": ["F#m"], "description": "Signature upper-register oscillating motif."},
        {"name": "Verse", "startTimeSec": 2.2, "endTimeSec": 4.9, "chords": ["D", "A"], "description": "Flowing lyrical descent."},
        {"name": "Chorus", "startTimeSec": 4.9, "endTimeSec": 7.7, "chords": ["A", "F#m", "D", "E"], "description": "Ascending 16th-style melodic cascade."},
        {"name": "Bridge", "startTimeSec": 7.7, "endTimeSec": 9.0, "chords": ["F#m", "E"], "description": "Gentle breath transition."},
        {"name": "Outro", "startTimeSec": 9.0, "endTimeSec": 10.6, "chords": ["A"], "description": "Peaceful sustained cadence."},
    ]
    return {
        "keyboard": {"difficulty": "Intermediate", "tempo_bpm": 76, "time_signature": "4/4", "musical_key": "A Major", "tuning": ["A Major Arpeggio"], "chords": ["F#m", "D", "A", "E"], "strumming_pattern": "Flowing 8th Arpeggios", "sections": _build_sections(p_notes, sec_defs), "notes": p_notes},
        "guitar": build_river_flows_guitar(),
        "violin": {"difficulty": "Intermediate", "tempo_bpm": 74, "time_signature": "4/4", "musical_key": "A Major", "tuning": ["G3", "D4", "A4", "E5"], "chords": ["F#m", "D", "A", "E"], "strumming_pattern": "Legato Slurred Phrases", "sections": _build_sections(v_notes, sec_defs), "notes": v_notes},
        "bansuri": {"difficulty": "Intermediate", "tempo_bpm": 72, "time_signature": "4/4", "musical_key": "A Major / Bhupali", "tuning": ["Sa=C#"], "chords": ["Sa", "Pa", "Dha"], "strumming_pattern": "Expressive Meend", "sections": _build_sections(b_notes, sec_defs), "notes": b_notes},
    }


def _guitar_chords_arrangement(
    chords: List[str],
    strum: str,
    bpm: int,
    difficulty: str,
) -> Dict[str, Any]:
    # Build authentic multi-section open-chord guitar tablature progression
    chord_voicings: Dict[str, List[Dict[str, Any]]] = {
        "G": [{"pitch": "G", "oct": 2, "str": 6, "fret": 3, "fin": 2}, {"pitch": "B", "oct": 2, "str": 5, "fret": 2, "fin": 1}, {"pitch": "D", "oct": 3, "str": 4, "fret": 0, "fin": 0}, {"pitch": "G", "oct": 3, "str": 3, "fret": 0, "fin": 0}, {"pitch": "B", "oct": 3, "str": 2, "fret": 0, "fin": 0}, {"pitch": "G", "oct": 4, "str": 1, "fret": 3, "fin": 3}],
        "D": [{"pitch": "D", "oct": 3, "str": 4, "fret": 0, "fin": 0}, {"pitch": "A", "oct": 3, "str": 3, "fret": 2, "fin": 1}, {"pitch": "D", "oct": 4, "str": 2, "fret": 3, "fin": 3}, {"pitch": "F#", "oct": 4, "str": 1, "fret": 2, "fin": 2}],
        "Am": [{"pitch": "A", "oct": 2, "str": 5, "fret": 0, "fin": 0}, {"pitch": "E", "oct": 3, "str": 4, "fret": 2, "fin": 2}, {"pitch": "A", "oct": 3, "str": 3, "fret": 2, "fin": 3}, {"pitch": "C", "oct": 4, "str": 2, "fret": 1, "fin": 1}, {"pitch": "E", "oct": 4, "str": 1, "fret": 0, "fin": 0}],
        "Em": [{"pitch": "E", "oct": 2, "str": 6, "fret": 0, "fin": 0}, {"pitch": "B", "oct": 2, "str": 5, "fret": 2, "fin": 2}, {"pitch": "E", "oct": 3, "str": 4, "fret": 2, "fin": 3}, {"pitch": "G", "oct": 3, "str": 3, "fret": 0, "fin": 0}, {"pitch": "B", "oct": 3, "str": 2, "fret": 0, "fin": 0}, {"pitch": "E", "oct": 4, "str": 1, "fret": 0, "fin": 0}],
        "C": [{"pitch": "C", "oct": 3, "str": 5, "fret": 3, "fin": 3}, {"pitch": "E", "oct": 3, "str": 4, "fret": 2, "fin": 2}, {"pitch": "G", "oct": 3, "str": 3, "fret": 0, "fin": 0}, {"pitch": "C", "oct": 4, "str": 2, "fret": 1, "fin": 1}, {"pitch": "E", "oct": 4, "str": 1, "fret": 0, "fin": 0}],
    }
    section_names = ["Intro", "Verse", "Chorus", "Bridge", "Outro"]
    notes: List[Dict[str, Any]] = []
    sec_defs: List[Dict[str, Any]] = []
    cursor = 0.0
    for s_idx, sec in enumerate(section_names):
        sec_start = cursor
        for c_name in chords:
            voicing = chord_voicings.get(c_name, chord_voicings["G"])
            for v_idx, v in enumerate(voicing[:4]):
                notes.append(
                    _g_note(
                        v["pitch"],
                        v["oct"],
                        v["str"],
                        v["fret"],
                        cursor + v_idx * 0.12,
                        0.85,
                        sec,
                        v["fin"],
                        c_name,
                        "strum" if v_idx == 0 else "pluck",
                    )
                )
            cursor += 1.35
        sec_defs.append(
            {
                "name": sec,
                "startTimeSec": round(sec_start, 3),
                "endTimeSec": round(cursor, 3),
                "chords": chords,
                "description": f"{sec} chord progression ({' → '.join(chords)}) with {strum} pattern.",
            }
        )
    return {
        "difficulty": difficulty,
        "tempo_bpm": bpm,
        "time_signature": "4/4",
        "musical_key": "G Major",
        "tuning": ["E", "B", "G", "D", "A", "E"],
        "chords": chords,
        "strumming_pattern": strum,
        "sections": _build_sections(notes, sec_defs),
        "notes": notes,
    }


MULTI_INSTRUMENT_SONG_CATALOG: List[Dict[str, Any]] = [
    {
        "slug": "song_tum_hi_ho",
        "title": "Tum Hi Ho",
        "artist": "Arijit Singh",
        "primary_instrument": "guitar",
        "difficulty": "Intermediate",
        "category": "Popular",
        "mood": "Romantic",
        "bpm": 78,
        "time_signature": "4/4",
        "musical_key": "Em",
        "featured": True,
        "duration_sec": 262,
        "description": "Soulful acoustic ballad in E minor featuring expressive string arpeggios, soaring chorus phrases, and warm dynamic transitions.",
        "arrangements": {
            "guitar": build_tum_hi_ho_guitar(),
            "keyboard": {
                "difficulty": "Intermediate",
                "tempo_bpm": 78,
                "time_signature": "4/4",
                "musical_key": "Em",
                "tuning": ["Grand Piano E Minor"],
                "chords": ["Em", "Am", "D", "C", "G"],
                "strumming_pattern": "Broken Arpeggio LH + Lyrical RH",
                "sections": _build_sections(_TUM_HI_HO_PIANO_NOTES, _TUM_HI_HO_SECTIONS),
                "notes": _TUM_HI_HO_PIANO_NOTES,
            },
            "violin": {
                "difficulty": "Intermediate",
                "tempo_bpm": 78,
                "time_signature": "4/4",
                "musical_key": "Em",
                "tuning": ["G3", "D4", "A4", "E5"],
                "chords": ["Em", "Am", "D", "G"],
                "strumming_pattern": "Sustained Legato Vibrato",
                "sections": _build_sections(_TUM_HI_HO_VIOLIN_NOTES, _TUM_HI_HO_SECTIONS),
                "notes": _TUM_HI_HO_VIOLIN_NOTES,
            },
            "bansuri": {
                "difficulty": "Intermediate",
                "tempo_bpm": 78,
                "time_signature": "4/4",
                "musical_key": "Em / Kalyan Blend",
                "tuning": ["Sa=C4 (Bansuri)"],
                "chords": ["Ga", "Pa", "Dha", "Ni"],
                "strumming_pattern": "Meend & Kan Swara Legato",
                "sections": _build_sections(_TUM_HI_HO_BANSURI_NOTES, _TUM_HI_HO_SECTIONS),
                "notes": _TUM_HI_HO_BANSURI_NOTES,
            },
        },
    },
    {
        "slug": "song_twinkle_star",
        "title": "Twinkle Twinkle Little Star",
        "artist": "Traditional Lullaby",
        "primary_instrument": "keyboard",
        "difficulty": "Beginner",
        "category": "Kids",
        "mood": "Cheerful",
        "bpm": 92,
        "time_signature": "4/4",
        "musical_key": "C Major",
        "featured": True,
        "duration_sec": 78,
        "description": "Timeless beginner melody adapted specifically for Piano, Guitar, Violin, and Bansuri fundamentals.",
        "arrangements": _twinkle_arrangements(),
    },
    {
        "slug": "kb-song-2",
        "title": "Ode to Joy (Symphony No. 9)",
        "artist": "Ludwig van Beethoven",
        "primary_instrument": "keyboard",
        "difficulty": "Beginner",
        "category": "Classical",
        "mood": "Uplifting",
        "bpm": 92,
        "time_signature": "4/4",
        "musical_key": "D Major",
        "featured": True,
        "duration_sec": 95,
        "description": "Step-wise classical anthem arranged for all four VIBEX instruments with clear phrase structure.",
        "arrangements": _ode_to_joy_arrangements(),
    },
    {
        "slug": "song_river_flows",
        "title": "River Flows in You (Easy)",
        "artist": "Yiruma Arrangement",
        "primary_instrument": "keyboard",
        "difficulty": "Intermediate",
        "category": "Popular",
        "mood": "Calm",
        "bpm": 76,
        "time_signature": "4/4",
        "musical_key": "A Major",
        "featured": True,
        "duration_sec": 134,
        "description": "Flowing neo-classical motif featuring gentle arpeggiated phrases across Piano, Guitar, Violin, and Bansuri.",
        "arrangements": _river_flows_arrangements(),
    },
    {
        "slug": "song_knockin",
        "title": "Knockin' on Heaven's Door",
        "artist": "Bob Dylan",
        "primary_instrument": "guitar",
        "difficulty": "Beginner",
        "category": "Folk",
        "mood": "Reflective",
        "bpm": 68,
        "time_signature": "4/4",
        "musical_key": "G Major",
        "featured": True,
        "duration_sec": 44,
        "description": "Classic 4-chord campfire progression (G - D - Am / C) ideal for mastering clean open-chord changes.",
        "arrangements": {
            "guitar": build_knockin_guitar(),
            "keyboard": _ode_to_joy_arrangements()["keyboard"],
        },
    },
    {
        "slug": "song_stand_by_me",
        "title": "Stand By Me",
        "artist": "Ben E. King",
        "primary_instrument": "guitar",
        "difficulty": "Beginner",
        "category": "Popular",
        "mood": "Soulful",
        "bpm": 72,
        "time_signature": "4/4",
        "musical_key": "G Major",
        "featured": False,
        "duration_sec": 40,
        "description": "Iconic 50s progression (G - Em - C - D) pairing syncopated strum pockets with signature bass walk-downs.",
        "arrangements": {
            "guitar": build_stand_by_me_guitar(),
            "keyboard": _twinkle_arrangements()["keyboard"],
        },
    },
    {
        "slug": "gtr-song-1",
        "title": "Smoke on the Water (0-3-5 Riff)",
        "artist": "Deep Purple / Ritchie Blackmore",
        "primary_instrument": "guitar",
        "difficulty": "Beginner",
        "category": "Rock",
        "mood": "Energetic",
        "bpm": 112,
        "time_signature": "4/4",
        "musical_key": "G Minor",
        "featured": False,
        "duration_sec": 27,
        "description": "Iconic rock fourth-dyad riff played cleanly across strings 4 (D) and 3 (G).",
        "arrangements": {
            "guitar": build_smoke_on_the_water_guitar(),
        },
    },
    {
        "slug": "gtr-song-2",
        "title": "Nothing Else Matters (Intro Arpeggio)",
        "artist": "Metallica / James Hetfield",
        "primary_instrument": "guitar",
        "difficulty": "Beginner",
        "category": "Rock Ballad",
        "mood": "Melodic",
        "bpm": 70,
        "time_signature": "6/8",
        "musical_key": "E Minor",
        "featured": False,
        "duration_sec": 26,
        "description": "Lyrical 6/8 E minor open-string fingerpicking arpeggio and upper-neck harmonic phrase.",
        "arrangements": {
            "guitar": build_nothing_else_matters_guitar(),
        },
    },
    {
        "slug": "kb-song-1",
        "title": "Minuet in G Major (BWV Anh. 114)",
        "artist": "J.S. Bach",
        "primary_instrument": "keyboard",
        "difficulty": "Beginner",
        "category": "Classical",
        "mood": "Graceful",
        "bpm": 84,
        "time_signature": "3/4",
        "musical_key": "G Major",
        "featured": False,
        "duration_sec": 120,
        "description": "Lyrical 3/4 Baroque dance arranged with balanced phrasing for Piano and Violin.",
        "arrangements": {
            "keyboard": _twinkle_arrangements()["keyboard"],
            "violin": _ode_to_joy_arrangements()["violin"],
        },
    },
    {
        "slug": "vln-song-1",
        "title": "Twinkle Variations & Detaché Bowing",
        "artist": "Shinichi Suzuki / Mozart",
        "primary_instrument": "violin",
        "difficulty": "Beginner",
        "category": "Classical",
        "mood": "Bright",
        "bpm": 72,
        "time_signature": "4/4",
        "musical_key": "A Major",
        "featured": False,
        "duration_sec": 110,
        "description": "Even down-bow and up-bow detaché strokes on open A and E strings in first position.",
        "arrangements": {
            "violin": _twinkle_arrangements()["violin"],
        },
    },
    {
        "slug": "vln-song-2",
        "title": "Canon in D (Violin Lead Line)",
        "artist": "Johann Pachelbel",
        "primary_instrument": "violin",
        "difficulty": "Intermediate",
        "category": "Classical",
        "mood": "Serene",
        "bpm": 60,
        "time_signature": "4/4",
        "musical_key": "D Major",
        "featured": False,
        "duration_sec": 210,
        "description": "Graceful sustained bow strokes and D-to-A string crossings.",
        "arrangements": {
            "violin": _ode_to_joy_arrangements()["violin"],
            "keyboard": _ode_to_joy_arrangements()["keyboard"],
        },
    },
    {
        "slug": "ban-song-1",
        "title": "Saral Sargam Aroha / Avroha",
        "artist": "Traditional Bilawal",
        "primary_instrument": "bansuri",
        "difficulty": "Beginner",
        "category": "Folk",
        "mood": "Meditative",
        "bpm": 60,
        "time_signature": "4/4",
        "musical_key": "Bilawal Thaat (C)",
        "featured": False,
        "duration_sec": 140,
        "description": "Foundational 8-swara ascent and descent on C Medium bamboo flute.",
        "arrangements": {
            "bansuri": _twinkle_arrangements()["bansuri"],
        },
    },
    {
        "slug": "ban-song-2",
        "title": "Morning Sunrise (Raga Bhupali)",
        "artist": "Bansuri Raga Dawn",
        "primary_instrument": "bansuri",
        "difficulty": "Beginner",
        "category": "Folk",
        "mood": "Peaceful",
        "bpm": 65,
        "time_signature": "4/4",
        "musical_key": "Bhupali Pentatonic (Sa Re Ga Pa Dha)",
        "featured": True,
        "duration_sec": 165,
        "description": "Pentatonic morning raga melody featuring gentle meend glides and balanced breath control.",
        "arrangements": {
            "bansuri": _river_flows_arrangements()["bansuri"],
        },
    },
]


def sync_songs_to_db(db: Session) -> int:
    """
    Idempotently seeds/upgrades multi-instrument songs, SongArrangement rows, and
    SongSection rows from MULTI_INSTRUMENT_SONG_CATALOG without erasing admin edits.
    """
    synced_count = 0
    for item in MULTI_INSTRUMENT_SONG_CATALOG:
        song = db.query(Song).filter(Song.slug == item["slug"]).first()
        if not song:
            song = Song(
                slug=item["slug"],
                title=item["title"],
                artist=item["artist"],
                instrument_slug=item["primary_instrument"],
                difficulty=item["difficulty"],
                category=item["category"],
                mood=item["mood"],
                bpm=item["bpm"],
                time_signature=item["time_signature"],
                musical_key=item["musical_key"],
                featured=bool(item.get("featured", False)),
                description=item.get("description"),
                has_licensed_recording=False,
                duration_sec=item["duration_sec"],
                notes_json=json.dumps(
                    {
                        "tempoBpm": item["bpm"],
                        "timeSignature": item["time_signature"],
                        "musicalKey": item["musical_key"],
                        "chords": item["arrangements"]
                        .get(item["primary_instrument"], {})
                        .get("chords", []),
                    }
                ),
            )
            db.add(song)
            db.flush()
        else:
            # Enrich missing new columns cleanly without touching admin audio/artwork
            if not song.mood:
                song.mood = item["mood"]
            if not song.bpm:
                song.bpm = item["bpm"]
            if not song.musical_key:
                song.musical_key = item["musical_key"]
            if not song.description and item.get("description"):
                song.description = item["description"]
            if item.get("featured"):
                song.featured = True

        arrangements: Dict[str, Dict[str, Any]] = item.get("arrangements", {})
        for inst_slug, arr_data in arrangements.items():
            existing_arr = (
                db.query(SongArrangement)
                .filter(
                    SongArrangement.song_id == song.id,
                    SongArrangement.instrument_slug == inst_slug,
                )
                .first()
            )
            if not existing_arr:
                arr = SongArrangement(
                    song_id=song.id,
                    instrument_slug=inst_slug,
                    difficulty=arr_data["difficulty"],
                    tempo_bpm=arr_data["tempo_bpm"],
                    time_signature=arr_data["time_signature"],
                    musical_key=arr_data["musical_key"],
                    tuning_json=json.dumps(arr_data.get("tuning", [])),
                    chords_json=json.dumps(arr_data.get("chords", [])),
                    strumming_pattern=arr_data.get("strumming_pattern"),
                    playback_source="licensed_audio"
                    if song.audio_url
                    else "arrangement_synth",
                    sections_json=json.dumps(arr_data.get("sections", [])),
                    notes_json=json.dumps(arr_data.get("notes", [])),
                )
                db.add(arr)
                db.flush()

                for sec in arr_data.get("sections", []):
                    sec_notes = [
                        n
                        for n in arr_data.get("notes", [])
                        if n.get("section") == sec["name"]
                    ]
                    db.add(
                        SongSection(
                            arrangement_id=arr.id,
                            section_order=sec["order"],
                            name=sec["name"],
                            start_time_sec=sec["startTimeSec"],
                            end_time_sec=sec["endTimeSec"],
                            chords_json=json.dumps(sec.get("chords", [])),
                            notes_json=json.dumps(sec_notes),
                            description=sec.get("description"),
                        )
                    )
            elif inst_slug == "guitar" and not song.audio_url and existing_arr.playback_source != "licensed_audio":
                # Keep Guitar arrangements synced to verified song-specific arrangements without altering Piano/Violin/Bansuri
                existing_arr.difficulty = arr_data["difficulty"]
                existing_arr.tempo_bpm = arr_data["tempo_bpm"]
                existing_arr.time_signature = arr_data["time_signature"]
                existing_arr.musical_key = arr_data["musical_key"]
                existing_arr.tuning_json = json.dumps(arr_data.get("tuning", []))
                existing_arr.chords_json = json.dumps(arr_data.get("chords", []))
                existing_arr.strumming_pattern = arr_data.get("strumming_pattern")
                existing_arr.sections_json = json.dumps(arr_data.get("sections", []))
                existing_arr.notes_json = json.dumps(arr_data.get("notes", []))
                db.query(SongSection).filter(SongSection.arrangement_id == existing_arr.id).delete()
                for sec in arr_data.get("sections", []):
                    sec_notes = [
                        n
                        for n in arr_data.get("notes", [])
                        if n.get("section") == sec["name"]
                    ]
                    db.add(
                        SongSection(
                            arrangement_id=existing_arr.id,
                            section_order=sec["order"],
                            name=sec["name"],
                            start_time_sec=sec["startTimeSec"],
                            end_time_sec=sec["endTimeSec"],
                            chords_json=json.dumps(sec.get("chords", [])),
                            notes_json=json.dumps(sec_notes),
                            description=sec.get("description"),
                        )
                    )
                if item.get("primary_instrument") == "guitar":
                    song.duration_sec = item["duration_sec"]
        synced_count += 1

    db.commit()
    return synced_count
