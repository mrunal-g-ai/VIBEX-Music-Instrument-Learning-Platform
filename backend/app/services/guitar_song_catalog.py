"""
Verified song-specific Guitar arrangements for the VIBEX Guitar Songs Library.
Isolated from Piano, Violin, and Bansuri arrangements to guarantee zero cross-instrument regressions.
Every Guitar note mathematically validates MIDI == OPEN_STRING_MIDI[stringNumber] + fret.
"""

from typing import Any, Dict, List, Optional, Tuple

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

_OPEN_STRING_MIDI: Dict[int, int] = {
    1: 64,  # High E (E4)
    2: 59,  # B3
    3: 55,  # G3
    4: 50,  # D3
    5: 45,  # A2
    6: 40,  # Low E (E2)
}


def _to_midi(pitch: str, octave: int) -> int:
    return (octave + 1) * 12 + _NOTE_OFFSETS[pitch]


def _to_freq(midi: int) -> float:
    return round(440.0 * (2.0 ** ((midi - 69) / 12.0)), 2)


def _gn(
    pitch: str,
    octave: int,
    string_num: int,
    fret: int,
    start: float,
    dur: float,
    section: str,
    finger: int = 0,
    chord: Optional[str] = None,
    articulation: str = "pluck",
    velocity: float = 0.85,
) -> Dict[str, Any]:
    midi = _to_midi(pitch, octave)
    expected = _OPEN_STRING_MIDI[string_num] + fret
    if midi != expected:
        raise ValueError(
            f"Guitar tablature mismatch: {pitch}{octave} (MIDI {midi}) != str {string_num} fret {fret} (MIDI {expected})"
        )
    return {
        "pitch": f"{pitch}{octave}",
        "noteName": pitch,
        "octave": octave,
        "midi": midi,
        "freq": _to_freq(midi),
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


def _build_secs(notes: List[Dict[str, Any]], defs: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
    sections: List[Dict[str, Any]] = []
    for idx, d in enumerate(defs, start=1):
        name = d["name"]
        sec_notes = [n for n in notes if n.get("section") == name]
        sections.append(
            {
                "order": idx,
                "name": name,
                "startTimeSec": round(float(d["startTimeSec"]), 3),
                "endTimeSec": round(float(d["endTimeSec"]), 3),
                "chords": d.get("chords", []),
                "description": d.get("description", ""),
                "noteCount": len(sec_notes),
            }
        )
    return sections


_CHORD_VOICINGS: Dict[str, List[Dict[str, Any]]] = {
    "G": [
        {"pitch": "G", "oct": 2, "str": 6, "fret": 3, "fin": 2},
        {"pitch": "B", "oct": 2, "str": 5, "fret": 2, "fin": 1},
        {"pitch": "D", "oct": 3, "str": 4, "fret": 0, "fin": 0},
        {"pitch": "G", "oct": 3, "str": 3, "fret": 0, "fin": 0},
        {"pitch": "B", "oct": 3, "str": 2, "fret": 0, "fin": 0},
        {"pitch": "G", "oct": 4, "str": 1, "fret": 3, "fin": 3},
    ],
    "D": [
        {"pitch": "D", "oct": 3, "str": 4, "fret": 0, "fin": 0},
        {"pitch": "A", "oct": 3, "str": 3, "fret": 2, "fin": 1},
        {"pitch": "D", "oct": 4, "str": 2, "fret": 3, "fin": 3},
        {"pitch": "F#", "oct": 4, "str": 1, "fret": 2, "fin": 2},
    ],
    "Am": [
        {"pitch": "A", "oct": 2, "str": 5, "fret": 0, "fin": 0},
        {"pitch": "E", "oct": 3, "str": 4, "fret": 2, "fin": 2},
        {"pitch": "A", "oct": 3, "str": 3, "fret": 2, "fin": 3},
        {"pitch": "C", "oct": 4, "str": 2, "fret": 1, "fin": 1},
        {"pitch": "E", "oct": 4, "str": 1, "fret": 0, "fin": 0},
    ],
    "Am7": [
        {"pitch": "A", "oct": 2, "str": 5, "fret": 0, "fin": 0},
        {"pitch": "E", "oct": 3, "str": 4, "fret": 2, "fin": 2},
        {"pitch": "G", "oct": 3, "str": 3, "fret": 0, "fin": 0},
        {"pitch": "C", "oct": 4, "str": 2, "fret": 1, "fin": 1},
        {"pitch": "E", "oct": 4, "str": 1, "fret": 0, "fin": 0},
    ],
    "C": [
        {"pitch": "C", "oct": 3, "str": 5, "fret": 3, "fin": 3},
        {"pitch": "E", "oct": 3, "str": 4, "fret": 2, "fin": 2},
        {"pitch": "G", "oct": 3, "str": 3, "fret": 0, "fin": 0},
        {"pitch": "C", "oct": 4, "str": 2, "fret": 1, "fin": 1},
        {"pitch": "E", "oct": 4, "str": 1, "fret": 0, "fin": 0},
    ],
    "Em": [
        {"pitch": "E", "oct": 2, "str": 6, "fret": 0, "fin": 0},
        {"pitch": "B", "oct": 2, "str": 5, "fret": 2, "fin": 2},
        {"pitch": "E", "oct": 3, "str": 4, "fret": 2, "fin": 3},
        {"pitch": "G", "oct": 3, "str": 3, "fret": 0, "fin": 0},
        {"pitch": "B", "oct": 3, "str": 2, "fret": 0, "fin": 0},
        {"pitch": "E", "oct": 4, "str": 1, "fret": 0, "fin": 0},
    ],
}


def _add_strum(
    notes: List[Dict[str, Any]],
    chord_name: str,
    t: float,
    dur: float,
    section: str,
    subset: Optional[List[int]] = None,
    articulation: str = "strum",
    velocity: float = 0.84,
) -> None:
    tones = _CHORD_VOICINGS.get(chord_name, _CHORD_VOICINGS["G"])
    if subset is not None:
        tones = [x for x in tones if x["str"] in subset]
    for x in tones:
        notes.append(
            _gn(x["pitch"], x["oct"], x["str"], x["fret"], t, dur, section, x["fin"], chord_name, articulation, velocity)
        )


def _add_em_arp(notes: List[Dict[str, Any]], t0: float, step: float, sec: str) -> None:
    notes.extend([
        _gn("E", 2, 6, 0, t0, step * 3.8, sec, 0, "Em", "pluck", 0.85),
        _gn("G", 3, 3, 0, t0 + step, step * 1.4, sec, 0, "Em", "pluck", 0.78),
        _gn("B", 3, 2, 0, t0 + step * 2, step * 1.4, sec, 0, "Em", "pluck", 0.80),
        _gn("E", 4, 1, 0, t0 + step * 3, step * 1.8, sec, 0, "Em", "pluck", 0.86),
        _gn("B", 3, 2, 0, t0 + step * 4, step * 1.2, sec, 0, "Em", "pluck", 0.78),
        _gn("G", 3, 3, 0, t0 + step * 5, step * 1.2, sec, 0, "Em", "pluck", 0.75),
    ])


def _add_am_arp(notes: List[Dict[str, Any]], t0: float, step: float, sec: str) -> None:
    notes.extend([
        _gn("A", 2, 5, 0, t0, step * 3.8, sec, 0, "Am", "pluck", 0.85),
        _gn("E", 3, 4, 2, t0 + step, step * 1.4, sec, 2, "Am", "pluck", 0.78),
        _gn("A", 3, 3, 2, t0 + step * 2, step * 1.4, sec, 3, "Am", "pluck", 0.80),
        _gn("C", 4, 2, 1, t0 + step * 3, step * 1.8, sec, 1, "Am", "pluck", 0.86),
        _gn("E", 4, 1, 0, t0 + step * 4, step * 1.4, sec, 0, "Am", "pluck", 0.85),
        _gn("C", 4, 2, 1, t0 + step * 5, step * 1.2, sec, 1, "Am", "pluck", 0.78),
    ])


def build_tum_hi_ho_guitar() -> Dict[str, Any]:
    n: List[Dict[str, Any]] = []
    _add_em_arp(n, 0.0, 0.45, "Intro")
    _add_am_arp(n, 2.8, 0.45, "Intro")
    n.extend([
        _gn("D", 3, 4, 0, 5.6, 1.5, "Intro", 0, "D", "pluck"),
        _gn("A", 3, 3, 2, 6.05, 0.9, "Intro", 2, "D", "pluck"),
        _gn("D", 4, 2, 3, 6.5, 0.9, "Intro", 3, "D", "pluck"),
        _gn("F#", 4, 1, 2, 6.95, 1.2, "Intro", 2, "D", "pluck"),
        _gn("D", 4, 2, 3, 7.6, 0.8, "Intro", 3, "D", "pluck"),
    ])
    _add_em_arp(n, 8.6, 0.45, "Intro")

    n.extend([
        _gn("E", 2, 6, 0, 11.6, 1.6, "Verse", 0, "Em", "pluck"),
        _gn("B", 3, 2, 0, 11.8, 0.7, "Verse", 0, "Em", "pluck"),
        _gn("B", 3, 2, 0, 12.6, 0.65, "Verse", 0, "Em", "pluck"),
        _gn("A", 3, 3, 2, 13.3, 0.7, "Verse", 2, "Am", "pluck"),
        _gn("G", 3, 3, 0, 14.0, 0.9, "Verse", 0, "Em", "pluck"),
        _gn("D", 3, 4, 0, 15.0, 1.4, "Verse", 0, "D", "pluck"),
        _gn("A", 3, 3, 2, 15.3, 0.7, "Verse", 2, "D", "pluck"),
        _gn("B", 3, 2, 0, 16.0, 0.65, "Verse", 0, "Bm", "pluck"),
        _gn("A", 3, 3, 2, 16.7, 0.7, "Verse", 2, "Am", "pluck"),
        _gn("G", 3, 3, 0, 17.5, 1.0, "Verse", 0, "Em", "pluck"),
        _gn("C", 3, 5, 3, 18.8, 1.4, "Verse", 3, "C", "pluck"),
        _gn("D", 4, 2, 3, 19.0, 0.75, "Verse", 4, "G", "pluck"),
        _gn("C", 4, 2, 1, 19.8, 0.65, "Verse", 1, "C", "pluck"),
        _gn("B", 3, 2, 0, 20.5, 0.7, "Verse", 0, "G", "pluck"),
        _gn("A", 3, 3, 2, 21.3, 0.7, "Verse", 2, "D", "pluck"),
        _gn("G", 3, 3, 0, 22.1, 1.0, "Verse", 0, "Em", "pluck"),
        _gn("G", 2, 6, 3, 23.3, 1.5, "Verse", 2, "G", "pluck"),
        _gn("A", 3, 3, 2, 23.8, 0.8, "Verse", 2, "D", "pluck"),
        _gn("B", 3, 2, 0, 24.6, 0.8, "Verse", 0, "Em", "pluck"),
        _gn("A", 3, 3, 2, 25.4, 0.9, "Verse", 2, "D", "slide"),
    ])

    _add_strum(n, "Em", 26.7, 1.1, "Chorus", [6, 3, 2, 1], "strum", 0.88)
    n.extend([
        _gn("E", 4, 1, 0, 27.9, 0.7, "Chorus", 0, "Em", "pluck"),
        _gn("F#", 4, 1, 2, 28.65, 0.65, "Chorus", 2, "D", "pluck"),
        _gn("G", 4, 1, 3, 29.35, 1.2, "Chorus", 3, "G", "pluck"),
        _gn("F#", 4, 1, 2, 30.65, 0.7, "Chorus", 2, "D", "pluck"),
        _gn("E", 4, 1, 0, 31.4, 0.75, "Chorus", 0, "C", "pluck"),
        _gn("D", 4, 2, 3, 32.2, 1.2, "Chorus", 4, "Bm", "pluck"),
        _gn("A", 2, 5, 0, 33.6, 1.4, "Chorus", 0, "Am", "pluck"),
        _gn("E", 4, 1, 0, 33.9, 0.7, "Chorus", 0, "Am", "pluck"),
        _gn("F#", 4, 1, 2, 34.65, 0.65, "Chorus", 2, "D", "pluck"),
        _gn("G", 4, 1, 3, 35.35, 1.2, "Chorus", 3, "G", "pluck"),
        _gn("F#", 4, 1, 2, 36.65, 0.7, "Chorus", 2, "D", "pluck"),
        _gn("E", 4, 1, 0, 37.4, 0.8, "Chorus", 0, "Em", "pluck"),
        _gn("D", 4, 2, 3, 38.25, 0.9, "Chorus", 3, "D", "pluck"),
        _gn("E", 4, 1, 0, 39.2, 1.2, "Chorus", 0, "Em", "pluck"),
    ])

    _add_am_arp(n, 40.7, 0.45, "Bridge")
    n.extend([
        _gn("C", 3, 5, 3, 43.6, 1.3, "Bridge", 3, "C", "pluck"),
        _gn("G", 3, 3, 0, 44.1, 0.8, "Bridge", 0, "C", "pluck"),
        _gn("C", 4, 2, 1, 44.6, 0.8, "Bridge", 1, "C", "hammer_on"),
        _gn("E", 4, 1, 0, 45.2, 0.9, "Bridge", 0, "C", "pluck"),
        _gn("D", 3, 4, 0, 46.3, 1.3, "Bridge", 0, "D", "pluck"),
        _gn("A", 3, 3, 2, 46.8, 0.8, "Bridge", 2, "D", "pluck"),
        _gn("D", 4, 2, 3, 47.4, 0.8, "Bridge", 3, "D", "pluck"),
        _gn("F#", 4, 1, 2, 48.0, 1.2, "Bridge", 2, "D", "slide"),
    ])

    _add_em_arp(n, 49.7, 0.5, "Outro")
    _add_strum(n, "Em", 53.1, 2.8, "Outro", None, "strum", 0.9)

    sec_defs = [
        {"name": "Intro", "startTimeSec": 0.0, "endTimeSec": 11.5, "chords": ["Em", "Am", "D"], "description": "Acoustic arpeggio opening."},
        {"name": "Verse", "startTimeSec": 11.5, "endTimeSec": 26.5, "chords": ["Em", "Am", "D", "C", "G"], "description": "Lyrical verse melody and bass lines."},
        {"name": "Chorus", "startTimeSec": 26.5, "endTimeSec": 40.5, "chords": ["Em", "D", "G", "C", "Am"], "description": "Upper-string chorus hook."},
        {"name": "Bridge", "startTimeSec": 40.5, "endTimeSec": 49.5, "chords": ["Am", "C", "D"], "description": "Ascending harmonic lift."},
        {"name": "Outro", "startTimeSec": 49.5, "endTimeSec": 56.2, "chords": ["Em"], "description": "Resolved E minor acoustic cadence."},
    ]
    return {
        "difficulty": "Intermediate",
        "tempo_bpm": 78,
        "time_signature": "4/4",
        "musical_key": "Em",
        "tuning": ["E", "B", "G", "D", "A", "E"],
        "chords": ["Em", "Am", "D", "C", "G"],
        "strumming_pattern": "Fingerpicked Arpeggio + D - D U - U D U",
        "sections": _build_secs(n, sec_defs),
        "notes": n,
    }


def build_knockin_guitar() -> Dict[str, Any]:
    n: List[Dict[str, Any]] = []
    t = 0.0
    blocks = [
        ("Intro", [("G", 1.7), ("D", 1.7), ("Am7", 3.4), ("G", 1.7), ("D", 1.7), ("C", 3.4)]),
        ("Verse", [("G", 1.7), ("D", 1.7), ("Am", 3.4), ("G", 1.7), ("D", 1.7), ("C", 3.4)]),
        ("Chorus", [("G", 1.7), ("D", 1.7), ("Am7", 3.4), ("G", 1.7), ("D", 1.7), ("C", 3.4)]),
    ]
    sec_defs: List[Dict[str, Any]] = []
    for sec, prog in blocks:
        s0 = t
        for chord, dur in prog:
            bass = _CHORD_VOICINGS[chord][0]
            n.append(_gn(bass["pitch"], bass["oct"], bass["str"], bass["fret"], t, 0.5, sec, bass["fin"], chord, "pluck", 0.84))
            _add_strum(n, chord, t + 0.55, 0.75, sec, [4, 3, 2, 1], "strum", 0.84)
            if dur > 2.0:
                _add_strum(n, chord, t + 1.45, 0.65, sec, [3, 2, 1], "strum", 0.78)
                n.append(_gn(bass["pitch"], bass["oct"], bass["str"], bass["fret"], t + 2.2, 0.45, sec, bass["fin"], chord, "pluck", 0.8))
                _add_strum(n, chord, t + 2.7, 0.7, sec, [4, 3, 2, 1], "strum", 0.86)
            else:
                _add_strum(n, chord, t + 1.25, 0.45, sec, [3, 2, 1], "strum", 0.76)
            t += dur
        sec_defs.append({"name": sec, "startTimeSec": s0, "endTimeSec": t, "chords": ["G", "D", "Am", "C"], "description": f"{sec} open-chord folk strum cadence."})

    o0 = t
    _add_strum(n, "G", t + 0.2, 2.5, "Outro", None, "strum", 0.9)
    t += 3.0
    sec_defs.append({"name": "Outro", "startTimeSec": o0, "endTimeSec": t, "chords": ["G"], "description": "Resolved open G chord."})
    return {
        "difficulty": "Beginner",
        "tempo_bpm": 68,
        "time_signature": "4/4",
        "musical_key": "G Major",
        "tuning": ["E", "B", "G", "D", "A", "E"],
        "chords": ["G", "D", "Am", "Am7", "C"],
        "strumming_pattern": "D - D - D U D U",
        "sections": _build_secs(n, sec_defs),
        "notes": n,
    }


def build_stand_by_me_guitar() -> Dict[str, Any]:
    n: List[Dict[str, Any]] = []
    t = 0.0
    sec_defs: List[Dict[str, Any]] = []
    for sec in ("Intro", "Verse", "Chorus", "Bridge"):
        s0 = t
        n.append(_gn("G", 2, 6, 3, t, 0.55, sec, 2, "G", "pluck", 0.88))
        _add_strum(n, "G", t + 0.6, 0.4, sec, [3, 2, 1], "strum", 0.78)
        n.append(_gn("G", 2, 6, 3, t + 1.15, 0.4, sec, 2, "G", "pluck", 0.84))
        _add_strum(n, "G", t + 1.65, 0.45, sec, [3, 2, 1], "strum", 0.78)
        n.append(_gn("F#", 2, 6, 2, t + 2.3, 0.45, sec, 1, "G", "pluck", 0.85))
        n.append(_gn("E", 2, 6, 0, t + 2.85, 0.55, sec, 0, "Em", "pluck", 0.88))
        _add_strum(n, "Em", t + 3.45, 0.4, sec, [3, 2, 1], "strum", 0.78)
        n.append(_gn("E", 2, 6, 0, t + 4.0, 0.45, sec, 0, "Em", "pluck", 0.84))
        n.append(_gn("G", 2, 6, 3, t + 4.6, 0.4, sec, 2, "Em", "pluck", 0.82))
        n.append(_gn("C", 3, 5, 3, t + 5.15, 0.55, sec, 3, "C", "pluck", 0.88))
        _add_strum(n, "C", t + 5.75, 0.45, sec, [4, 3, 2, 1], "strum", 0.8)
        n.append(_gn("D", 3, 4, 0, t + 6.4, 0.55, sec, 0, "D", "pluck", 0.88))
        _add_strum(n, "D", t + 7.0, 0.45, sec, [4, 3, 2, 1], "strum", 0.8)
        n.append(_gn("G", 2, 6, 3, t + 7.65, 0.55, sec, 2, "G", "pluck", 0.88))
        _add_strum(n, "G", t + 8.25, 0.55, sec, [4, 3, 2, 1], "strum", 0.82)
        t += 9.2
        sec_defs.append({"name": sec, "startTimeSec": s0, "endTimeSec": t, "chords": ["G", "Em", "C", "D"], "description": f"{sec} syncopated bassline and chord groove."})

    o0 = t
    _add_strum(n, "G", t + 0.15, 2.4, "Outro", None, "strum", 0.9)
    t += 2.8
    sec_defs.append({"name": "Outro", "startTimeSec": o0, "endTimeSec": t, "chords": ["G"], "description": "Final tonic G resolution."})
    return {
        "difficulty": "Beginner",
        "tempo_bpm": 72,
        "time_signature": "4/4",
        "musical_key": "G Major",
        "tuning": ["E", "B", "G", "D", "A", "E"],
        "chords": ["G", "Em", "C", "D"],
        "strumming_pattern": "Bass Ostinato + Syncopated Pocket Strum",
        "sections": _build_secs(n, sec_defs),
        "notes": n,
    }


def build_ode_to_joy_guitar() -> Dict[str, Any]:
    n: List[Dict[str, Any]] = [
        _gn("D", 3, 4, 0, 0.0, 0.9, "Intro", 0, "D", "pluck"),
        _gn("A", 3, 3, 2, 0.8, 0.7, "Intro", 2, "D", "pluck"),
        _gn("D", 4, 2, 3, 1.5, 0.8, "Intro", 3, "D", "pluck"),
    ]
    Step = Tuple[str, int, int, int, float, str, str]

    def push_phrase(seq: List[Step], t0: float, sec: str) -> float:
        cur = t0
        for p, octv, s, f, beats, ch, art in seq:
            dur = beats * 0.52
            n.append(_gn(p, octv, s, f, cur, dur * 0.9, sec, f, ch, art))
            cur += dur
        return cur

    p_a1: List[Step] = [
        ("F#", 4, 1, 2, 1, "D", "pluck"), ("F#", 4, 1, 2, 1, "D", "pluck"),
        ("G", 4, 1, 3, 1, "G", "pluck"), ("A", 4, 1, 5, 1, "D", "slide"),
        ("A", 4, 1, 5, 1, "D", "pluck"), ("G", 4, 1, 3, 1, "A", "pluck"),
        ("F#", 4, 1, 2, 1, "D", "pluck"), ("E", 4, 1, 0, 1, "A", "pluck"),
        ("D", 4, 2, 3, 1, "D", "pluck"), ("D", 4, 2, 3, 1, "D", "pluck"),
        ("E", 4, 1, 0, 1, "A", "pluck"), ("F#", 4, 1, 2, 1, "D", "pluck"),
        ("F#", 4, 1, 2, 1.5, "D", "pluck"), ("E", 4, 1, 0, 0.5, "A", "pluck"), ("E", 4, 1, 0, 2, "A", "strum"),
    ]
    p_a2: List[Step] = [
        ("F#", 4, 1, 2, 1, "D", "pluck"), ("F#", 4, 1, 2, 1, "D", "pluck"),
        ("G", 4, 1, 3, 1, "G", "pluck"), ("A", 4, 1, 5, 1, "D", "slide"),
        ("A", 4, 1, 5, 1, "D", "pluck"), ("G", 4, 1, 3, 1, "A", "pluck"),
        ("F#", 4, 1, 2, 1, "D", "pluck"), ("E", 4, 1, 0, 1, "A", "pluck"),
        ("D", 4, 2, 3, 1, "D", "pluck"), ("D", 4, 2, 3, 1, "D", "pluck"),
        ("E", 4, 1, 0, 1, "A", "pluck"), ("F#", 4, 1, 2, 1, "D", "pluck"),
        ("E", 4, 1, 0, 1.5, "A", "pluck"), ("D", 4, 2, 3, 0.5, "D", "pluck"), ("D", 4, 2, 3, 2, "D", "strum"),
    ]
    p_b: List[Step] = [
        ("E", 4, 1, 0, 1, "A", "pluck"), ("E", 4, 1, 0, 1, "A", "pluck"),
        ("F#", 4, 1, 2, 1, "D", "pluck"), ("D", 4, 2, 3, 1, "D", "pluck"),
        ("E", 4, 1, 0, 1, "A", "pluck"), ("F#", 4, 1, 2, 0.5, "D", "hammer_on"), ("G", 4, 1, 3, 0.5, "G", "pluck"),
        ("F#", 4, 1, 2, 1, "D", "pluck"), ("D", 4, 2, 3, 1, "D", "pluck"),
        ("E", 4, 1, 0, 1, "A", "pluck"), ("F#", 4, 1, 2, 0.5, "D", "hammer_on"), ("G", 4, 1, 3, 0.5, "G", "pluck"),
        ("F#", 4, 1, 2, 1, "D", "pluck"), ("E", 4, 1, 0, 1, "A", "pluck"),
        ("D", 4, 2, 3, 1, "D", "pluck"), ("E", 4, 1, 0, 1, "A", "pluck"), ("A", 3, 3, 2, 2, "A", "pluck"),
    ]

    v0 = 2.5
    c0 = push_phrase(p_a1, v0, "Verse")
    b0 = push_phrase(p_a2, c0, "Chorus")
    r0 = push_phrase(p_b, b0, "Bridge")
    o_end = push_phrase(p_a2, r0, "Outro")
    _add_strum(n, "D", o_end + 0.1, 2.0, "Outro", None, "strum", 0.9)
    tot = o_end + 2.2
    sec_defs = [
        {"name": "Intro", "startTimeSec": 0.0, "endTimeSec": v0, "chords": ["D"], "description": "D major tonic opening."},
        {"name": "Verse", "startTimeSec": v0, "endTimeSec": c0, "chords": ["D", "G", "A"], "description": "First Joy theme statement."},
        {"name": "Chorus", "startTimeSec": c0, "endTimeSec": b0, "chords": ["D", "A"], "description": "Full tonic resolution statement."},
        {"name": "Bridge", "startTimeSec": b0, "endTimeSec": r0, "chords": ["A", "D", "G"], "description": "Contrasting middle episode."},
        {"name": "Outro", "startTimeSec": r0, "endTimeSec": tot, "chords": ["D", "A"], "description": "Final reprise and D chord."},
    ]
    return {
        "difficulty": "Beginner",
        "tempo_bpm": 92,
        "time_signature": "4/4",
        "musical_key": "D Major",
        "tuning": ["E", "B", "G", "D", "A", "E"],
        "chords": ["D", "G", "A"],
        "strumming_pattern": "Alternate Pick Melody + Bass Roots",
        "sections": _build_secs(n, sec_defs),
        "notes": n,
    }


def build_twinkle_guitar() -> Dict[str, Any]:
    n: List[Dict[str, Any]] = [
        _gn("C", 3, 5, 3, 0.0, 0.7, "Intro", 3, "C", "pluck"),
        _gn("E", 3, 4, 2, 0.7, 0.7, "Intro", 2, "C", "pluck"),
        _gn("G", 3, 3, 0, 1.4, 0.9, "Intro", 0, "C", "pluck"),
    ]
    Step = Tuple[str, int, int, int, float, str]

    def push(seq: List[Step], t0: float, sec: str) -> float:
        cur = t0
        for p, octv, s, f, beats, ch in seq:
            dur = beats * 0.56
            n.append(_gn(p, octv, s, f, cur, dur * 0.9, sec, f, ch, "pluck"))
            cur += dur
        return cur

    a_part: List[Step] = [
        ("C", 4, 2, 1, 1, "C"), ("C", 4, 2, 1, 1, "C"),
        ("G", 4, 1, 3, 1, "G"), ("G", 4, 1, 3, 1, "G"),
        ("A", 4, 1, 5, 1, "F"), ("A", 4, 1, 5, 1, "F"),
        ("G", 4, 1, 3, 2, "C"),
        ("F", 4, 1, 1, 1, "F"), ("F", 4, 1, 1, 1, "F"),
        ("E", 4, 1, 0, 1, "C"), ("E", 4, 1, 0, 1, "C"),
        ("D", 4, 2, 3, 1, "G"), ("D", 4, 2, 3, 1, "G"),
        ("C", 4, 2, 1, 2, "C"),
    ]
    b_part: List[Step] = [
        ("G", 4, 1, 3, 1, "G"), ("G", 4, 1, 3, 1, "G"),
        ("F", 4, 1, 1, 1, "F"), ("F", 4, 1, 1, 1, "F"),
        ("E", 4, 1, 0, 1, "C"), ("E", 4, 1, 0, 1, "C"),
        ("D", 4, 2, 3, 2, "G"),
        ("G", 4, 1, 3, 1, "G"), ("G", 4, 1, 3, 1, "G"),
        ("F", 4, 1, 1, 1, "F"), ("F", 4, 1, 1, 1, "F"),
        ("E", 4, 1, 0, 1, "C"), ("E", 4, 1, 0, 1, "C"),
        ("D", 4, 2, 3, 2, "G"),
    ]
    v0 = 2.5
    b0 = push(a_part, v0, "Verse")
    o0 = push(b_part, b0, "Bridge")
    o_end = push(a_part, o0, "Outro")
    _add_strum(n, "C", o_end + 0.1, 2.0, "Outro", None, "strum", 0.88)
    tot = o_end + 2.2
    sec_defs = [
        {"name": "Intro", "startTimeSec": 0.0, "endTimeSec": v0, "chords": ["C"], "description": "C major triad introduction."},
        {"name": "Verse", "startTimeSec": v0, "endTimeSec": b0, "chords": ["C", "F", "G"], "description": "Opening A melody."},
        {"name": "Bridge", "startTimeSec": b0, "endTimeSec": o0, "chords": ["G", "F", "C"], "description": "Up above the world so high section."},
        {"name": "Outro", "startTimeSec": o0, "endTimeSec": tot, "chords": ["C", "F", "G"], "description": "Final A reprise and C chord."},
    ]
    return {
        "difficulty": "Beginner",
        "tempo_bpm": 92,
        "time_signature": "4/4",
        "musical_key": "C Major",
        "tuning": ["E", "B", "G", "D", "A", "E"],
        "chords": ["C", "F", "G"],
        "strumming_pattern": "Fingerpicked Open / 1st Position",
        "sections": _build_secs(n, sec_defs),
        "notes": n,
    }


def build_river_flows_guitar() -> Dict[str, Any]:
    n: List[Dict[str, Any]] = []
    t = 0.0

    def add_motif(sec: str, with_run: bool) -> float:
        nonlocal t
        n.extend([
            _gn("A", 3, 3, 2, t, 0.5, sec, 2, "F#m", "pluck"),
            _gn("G#", 3, 3, 1, t + 0.5, 0.5, sec, 1, "F#m", "pluck"),
            _gn("A", 3, 3, 2, t + 1.0, 0.5, sec, 2, "F#m", "pluck"),
            _gn("G#", 3, 3, 1, t + 1.5, 0.5, sec, 1, "F#m", "pluck"),
            _gn("A", 3, 3, 2, t + 2.0, 0.5, sec, 2, "D", "hammer_on"),
            _gn("E", 3, 4, 2, t + 2.5, 0.5, sec, 2, "D", "pluck"),
            _gn("A", 3, 3, 2, t + 3.0, 0.5, sec, 2, "A", "pluck"),
            _gn("D", 3, 4, 0, t + 3.5, 0.9, sec, 0, "D", "pluck"),
        ])
        t += 4.5
        if with_run:
            n.extend([
                _gn("A", 4, 1, 5, t, 0.4, sec, 1, "A", "slide"),
                _gn("B", 4, 1, 7, t + 0.4, 0.4, sec, 3, "A", "pluck"),
                _gn("C#", 5, 1, 9, t + 0.8, 0.45, sec, 4, "F#m", "pluck"),
                _gn("D", 5, 1, 10, t + 1.25, 0.45, sec, 4, "D", "slide"),
                _gn("E", 5, 1, 12, t + 1.7, 0.85, sec, 4, "E", "pluck"),
                _gn("C#", 5, 1, 9, t + 2.6, 0.5, sec, 4, "F#m", "pluck"),
                _gn("B", 4, 1, 7, t + 3.1, 0.5, sec, 2, "E", "pluck"),
                _gn("A", 4, 1, 5, t + 3.6, 1.0, sec, 1, "A", "pluck"),
            ])
            t += 4.7
        return t

    s1 = t; add_motif("Intro", False)
    s2 = t; add_motif("Verse", True)
    s3 = t; add_motif("Chorus", True)
    s4 = t; add_motif("Bridge", False)
    s5 = t
    n.extend([
        _gn("A", 4, 1, 5, t, 0.45, "Outro", 1, "A", "pluck"),
        _gn("E", 4, 1, 0, t + 0.45, 0.45, "Outro", 0, "A", "pluck"),
        _gn("C#", 4, 2, 2, t + 0.9, 0.6, "Outro", 2, "A", "pluck"),
        _gn("A", 2, 5, 0, t + 1.5, 2.2, "Outro", 0, "A", "strum"),
        _gn("E", 3, 4, 2, t + 1.5, 2.2, "Outro", 2, "A", "strum"),
        _gn("A", 3, 3, 2, t + 1.5, 2.2, "Outro", 3, "A", "strum"),
    ])
    t += 3.8
    sec_defs = [
        {"name": "Intro", "startTimeSec": s1, "endTimeSec": s2, "chords": ["F#m", "D"], "description": "Upper-register A-G# motif."},
        {"name": "Verse", "startTimeSec": s2, "endTimeSec": s3, "chords": ["A", "F#m", "D", "E"], "description": "Lyrical A major ascent."},
        {"name": "Chorus", "startTimeSec": s3, "endTimeSec": s4, "chords": ["F#m", "D", "E", "A"], "description": "12th-fret melodic cascade."},
        {"name": "Bridge", "startTimeSec": s4, "endTimeSec": s5, "chords": ["F#m", "E"], "description": "Quiet return motif."},
        {"name": "Outro", "startTimeSec": s5, "endTimeSec": t, "chords": ["A"], "description": "Warm A major resolution."},
    ]
    return {
        "difficulty": "Intermediate",
        "tempo_bpm": 76,
        "time_signature": "4/4",
        "musical_key": "A Major",
        "tuning": ["E", "B", "G", "D", "A", "E"],
        "chords": ["F#m", "D", "A", "E"],
        "strumming_pattern": "Fingerstyle Melody + Bass",
        "sections": _build_secs(n, sec_defs),
        "notes": n,
    }


def build_smoke_on_the_water_guitar() -> Dict[str, Any]:
    n: List[Dict[str, Any]] = []
    t = 0.0
    d_names = ["D", "D#", "E", "F", "F#", "G", "G#"]
    g_names = ["G", "G#", "A", "A#", "B", "C", "C#"]

    def dyad(fret: int, dur: float, sec: str) -> None:
        nonlocal t
        n.append(_gn(d_names[fret], 3, 4, fret, t, dur * 0.9, sec, min(4, fret), "Gm", "strum", 0.88))
        n.append(_gn(g_names[fret], 4 if fret >= 5 else 3, 3, fret, t, dur * 0.9, sec, min(4, fret), "Gm", "strum", 0.88))
        t += dur

    def full_riff(sec: str) -> None:
        dyad(0, 0.5, sec); dyad(3, 0.5, sec); dyad(5, 0.8, sec)
        dyad(0, 0.5, sec); dyad(3, 0.5, sec); dyad(6, 0.35, sec); dyad(5, 0.85, sec)
        dyad(0, 0.5, sec); dyad(3, 0.5, sec); dyad(5, 0.8, sec); dyad(3, 0.5, sec); dyad(0, 1.1, sec)

    s1 = t; full_riff("Intro")
    s2 = t; full_riff("Verse")
    s3 = t; full_riff("Chorus")
    s4 = t
    dyad(0, 0.5, "Outro"); dyad(3, 0.5, "Outro"); dyad(5, 0.8, "Outro"); dyad(3, 0.5, "Outro"); dyad(0, 2.0, "Outro")
    sec_defs = [
        {"name": "Intro", "startTimeSec": s1, "endTimeSec": s2, "chords": ["Gm", "Bb", "C"], "description": "Iconic 0-3-5 fourth-dyad main riff."},
        {"name": "Verse", "startTimeSec": s2, "endTimeSec": s3, "chords": ["Gm", "F"], "description": "Verse groove repetition."},
        {"name": "Chorus", "startTimeSec": s3, "endTimeSec": s4, "chords": ["Gm", "Bb", "Db", "C"], "description": "Full riff chorus drive."},
        {"name": "Outro", "startTimeSec": s4, "endTimeSec": t, "chords": ["Gm"], "description": "Resolved open D+G cadence."},
    ]
    return {
        "difficulty": "Beginner",
        "tempo_bpm": 112,
        "time_signature": "4/4",
        "musical_key": "G Minor",
        "tuning": ["E", "B", "G", "D", "A", "E"],
        "chords": ["Gm", "Bb", "C"],
        "strumming_pattern": "Two-String Dyad Pluck (Strings 4 & 3)",
        "sections": _build_secs(n, sec_defs),
        "notes": n,
    }


def build_nothing_else_matters_guitar() -> Dict[str, Any]:
    n: List[Dict[str, Any]] = []
    t = 0.0
    s1 = t
    _add_em_arp(n, t, 0.42, "Intro"); t += 2.6
    _add_em_arp(n, t, 0.42, "Intro"); t += 2.6
    _add_em_arp(n, t, 0.42, "Intro"); t += 2.6

    s2 = t
    n.extend([
        _gn("E", 2, 6, 0, t, 2.1, "Verse", 0, "Em", "pluck"),
        _gn("G", 3, 3, 0, t + 0.42, 0.5, "Verse", 0, "Em", "pluck"),
        _gn("B", 3, 2, 0, t + 0.84, 0.5, "Verse", 0, "Em", "pluck"),
        _gn("B", 4, 1, 7, t + 1.26, 0.65, "Verse", 1, "Em", "pluck"),
        _gn("C", 5, 1, 8, t + 1.72, 0.55, "Verse", 2, "Am", "hammer_on"),
        _gn("B", 4, 1, 7, t + 2.15, 0.7, "Verse", 1, "Em", "pluck"),
        _gn("E", 4, 1, 0, t + 2.75, 0.8, "Verse", 0, "Em", "pluck"),
        _gn("A", 2, 5, 0, t + 3.6, 1.8, "Verse", 0, "Am", "pluck"),
        _gn("E", 4, 1, 0, t + 4.05, 0.55, "Verse", 0, "Am", "pluck"),
        _gn("F#", 4, 1, 2, t + 4.65, 0.55, "Verse", 1, "D", "pluck"),
        _gn("G", 4, 1, 3, t + 5.25, 0.9, "Verse", 2, "C", "pluck"),
    ])
    t += 6.4

    s3 = t
    _add_am_arp(n, t, 0.44, "Chorus"); t += 2.8
    n.extend([
        _gn("C", 3, 5, 3, t, 1.4, "Chorus", 3, "C", "pluck"),
        _gn("G", 3, 3, 0, t + 0.44, 0.5, "Chorus", 0, "C", "pluck"),
        _gn("C", 4, 2, 1, t + 0.88, 0.55, "Chorus", 1, "C", "pluck"),
        _gn("D", 3, 4, 0, t + 1.6, 1.4, "Chorus", 0, "D", "pluck"),
        _gn("A", 3, 3, 2, t + 2.05, 0.55, "Chorus", 2, "D", "pluck"),
        _gn("F#", 4, 1, 2, t + 2.55, 0.9, "Chorus", 1, "D", "pluck"),
    ])
    t += 3.6

    s4 = t
    _add_em_arp(n, t, 0.46, "Outro"); t += 2.8
    _add_strum(n, "Em", t, 2.4, "Outro", None, "strum", 0.88)
    t += 2.6
    sec_defs = [
        {"name": "Intro", "startTimeSec": s1, "endTimeSec": s2, "chords": ["Em"], "description": "Open 6/8 E minor fingerpicking ostinato."},
        {"name": "Verse", "startTimeSec": s2, "endTimeSec": s3, "chords": ["Em", "Am", "C", "D"], "description": "7th & 8th fret high-E harmonic melody."},
        {"name": "Chorus", "startTimeSec": s3, "endTimeSec": s4, "chords": ["Am", "C", "D"], "description": "Arpeggiated C-D-Am transition."},
        {"name": "Outro", "startTimeSec": s4, "endTimeSec": t, "chords": ["Em"], "description": "Final E minor resolved cadence."},
    ]
    return {
        "difficulty": "Beginner",
        "tempo_bpm": 70,
        "time_signature": "6/8",
        "musical_key": "E Minor",
        "tuning": ["E", "B", "G", "D", "A", "E"],
        "chords": ["Em", "Am", "C", "D"],
        "strumming_pattern": "6/8 Open Arpeggio (P - i - m - a - m - i)",
        "sections": _build_secs(n, sec_defs),
        "notes": n,
    }
