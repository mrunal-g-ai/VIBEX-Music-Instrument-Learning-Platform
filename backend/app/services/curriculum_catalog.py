"""
Authoritative 144-lesson VIBEX PostgreSQL/SQLite curriculum catalog.

Covers all 4 instruments x 36 genuinely unique lessons:
- Act I   (Lessons  1-12): beginner
- Act II  (Lessons 13-24): intermediate
- Act III (Lessons 25-36): advanced

Mentors:
- Piano (keyboard) & Guitar (guitar): Vibe
- Violin (violin) & Bansuri (bansuri): Echo
"""

from __future__ import annotations

import json
from collections import Counter
from typing import Any, Dict, Iterable, List, Optional, Tuple
from sqlalchemy.orm import Session

from ..models import Instrument, Lesson, LessonProgress
from .seed import INSTRUMENTS_SEED

CANONICAL_INSTRUMENTS: Tuple[str, ...] = ("keyboard", "guitar", "violin", "bansuri")

INSTRUMENT_ALIASES: Dict[str, str] = {
    "piano": "keyboard",
    "keyboard": "keyboard",
    "keys": "keyboard",
    "grand_piano": "keyboard",
    "guitar": "guitar",
    "acoustic_guitar": "guitar",
    "violin": "violin",
    "bansuri": "bansuri",
    "flute": "bansuri",
    "bamboo_flute": "bansuri",
}

INSTRUMENT_META: Dict[str, Dict[str, str]] = {
    "keyboard": {
        "display_name": "Grand Piano & Keyboard",
        "mentor_name": "Vibe",
        "world_name": "Piano Kingdom",
    },
    "guitar": {
        "display_name": "Acoustic & Electric Guitar",
        "mentor_name": "Vibe",
        "world_name": "Guitar Grove",
    },
    "violin": {
        "display_name": "Classical & Contemporary Violin",
        "mentor_name": "Echo",
        "world_name": "Violin Valley",
    },
    "bansuri": {
        "display_name": "Bamboo Bansuri Flute",
        "mentor_name": "Echo",
        "world_name": "Bansuri Bay",
    },
}

LEGACY_PLACEHOLDER_SLUGS = frozenset(
    {
        "guitar-m1-l1",
        "guitar-m1-l2",
        "keyboard-m1-l1",
        "keyboard-m1-l2",
        "violin-m1-l1",
        "bansuri-m1-l1",
    }
)

REQUIRED_CONTENT_KEYS: Tuple[str, ...] = (
    "step_by_step_explanation",
    "instrument_demonstration",
    "practical_exercise",
    "common_mistakes_and_corrections",
    "guided_practice",
    "independent_practice",
    "short_assessment",
    "completion_criteria",
)


def normalize_instrument_slug(instrument: str) -> str:
    cleaned = (instrument or "").strip().lower()
    return INSTRUMENT_ALIASES.get(cleaned, cleaned)


def _act_and_difficulty(lesson_number: int) -> Tuple[int, str, str]:
    if lesson_number <= 12:
        return 1, "Act I · Beginner", "beginner"
    if lesson_number <= 24:
        return 2, "Act II · Intermediate", "intermediate"
    return 3, "Act III · Advanced", "advanced"


def _build_lesson_record(
    *,
    slug: str,
    instrument_slug: str,
    lesson_number: int,
    region_number: int,
    region_name: str,
    title: str,
    subtitle: str,
    concept: str,
    practice_target: str,
    mistake_pair_1: Tuple[str, str],
    mistake_pair_2: Tuple[str, str],
    demo_cue: str,
    duration_minutes: int,
    xp_reward: int,
    target_bpm: int,
    passing_accuracy: int,
    mentor_dialogue: str,
    video_url: Optional[str] = None,
) -> Dict[str, Any]:
    act_number, act_name, difficulty = _act_and_difficulty(lesson_number)
    mentor_name = INSTRUMENT_META[instrument_slug]["mentor_name"]
    is_boss = lesson_number % 4 == 0
    is_final = lesson_number == 36
    media_status = "video_available" if video_url else "interactive_synth_demo"

    learning_objective = (
        f"Master {title}: {subtitle.rstrip('.')} by applying {concept.rstrip('.')} "
        f"with clean control at {target_bpm} BPM."
    )
    description = f"{subtitle}. Core concept: {concept}. Target: {practice_target}."

    step_by_step_explanation = [
        f"Posture & Setup: Establish balanced ergonomics for '{title}' within {region_name} ({act_name}).",
        f"Core Concept: Understand and isolate {concept}.",
        f"Slow Execution: Break down '{practice_target}' at {max(48, target_bpm - 12)} BPM with deliberate articulation.",
        f"Musical Integration: Connect full phrases smoothly up to {target_bpm} BPM while listening for tone purity.",
    ]

    guided_practice = (
        f"Play along with {mentor_name}'s metronome cue at {max(50, target_bpm - 10)} BPM for 4 steady cycles "
        f"focused on {practice_target.lower()}, pausing between phrases to reset hand tension."
    )
    independent_practice = (
        f"Complete 5 unassisted repetitions of '{practice_target}' at {target_bpm} BPM, recording or listening "
        f"for consistent pulse, clean note separation, and relaxed transitions."
    )
    short_assessment = (
        f"Perform a continuous evaluation pass of '{title}' ({practice_target}) at {target_bpm} BPM "
        f"achieving at least {passing_accuracy}% pitch and rhythmic accuracy."
    )
    completion_criteria = (
        f"Score >= {passing_accuracy}% accuracy at {target_bpm} BPM across the full exercise with zero "
        f"unplanned stops and clean technique."
    )

    content_payload = {
        "act_number": act_number,
        "act_name": act_name,
        "difficulty": difficulty,
        "region_number": region_number,
        "region_name": region_name,
        "subtitle": subtitle,
        "concept": concept,
        "is_boss": is_boss,
        "is_final_performance": is_final,
        "mentor_name": mentor_name,
        "mentor_dialogue": mentor_dialogue,
        "target_bpm": target_bpm,
        "passing_accuracy": passing_accuracy,
        "learning_objective": learning_objective,
        "step_by_step_explanation": step_by_step_explanation,
        "instrument_demonstration": demo_cue,
        "practical_exercise": practice_target,
        "common_mistakes_and_corrections": [
            {"mistake": mistake_pair_1[0], "correction": mistake_pair_1[1]},
            {"mistake": mistake_pair_2[0], "correction": mistake_pair_2[1]},
        ],
        "guided_practice": guided_practice,
        "independent_practice": independent_practice,
        "short_assessment": short_assessment,
        "completion_criteria": completion_criteria,
        "media_status": media_status,
        "video_url": video_url,
    }

    return {
        "slug": slug,
        "instrument_slug": instrument_slug,
        "module_number": region_number,
        "lesson_number": lesson_number,
        "act_number": act_number,
        "difficulty": difficulty,
        "mentor_name": mentor_name,
        "title": title,
        "learning_objective": learning_objective,
        "description": description,
        "content_json": json.dumps(content_payload),
        "video_url": video_url,
        "artwork_url": None,
        "duration_minutes": duration_minutes,
        "xp_reward": xp_reward,
    }


def _build_piano_lessons() -> List[Dict[str, Any]]:
    raw: List[Tuple[Any, ...]] = [
        # Act I: Beginner (pk_01..pk_12)
        (
            1, 1, "Piano Garden", "Introduction to the Piano",
            "Acoustic vs Digital, 88 Keys & Sound Production",
            "Acoustic hammer action, touch velocity sensitivity, and 88-key layout",
            "Explore white and black keys across low, middle, and high registers",
            ("Poking keys with rigid straight fingers", "Drop natural arm weight gently into each key with relaxed fingers"),
            ("Confusing high and low pitch sides", "Remember left produces deep bass resonance and right produces bright treble"),
            "Interactive 88-key grand piano demo comparing soft piano (p) and loud forte (f) hammer velocity.",
            10, 50, 60, 70,
            "Welcome to Piano Kingdom! I'm Vibe. Let's discover how this majestic instrument sings!",
        ),
        (
            2, 1, "Piano Garden", "White and Black Keys",
            "Key Patterns, Pitch Direction & Acoustic Register",
            "Pitch direction: stepping right climbs higher while stepping left descends lower",
            "Locate pitch extremes, middle register, and ascending/descending white-key steps",
            ("Jumping randomly without listening to pitch height", "Say 'higher' moving right and 'lower' moving left on every step"),
            ("Resting wrists below the keybed edge", "Float wrists level with the white keys so fingers glide smoothly"),
            "Guided keyboard sweep demonstrating bass, tenor, middle, and soprano pitch registers.",
            10, 60, 60, 70,
            "Notice how stepping right climbs higher like singing birds while left rumbles like thunder!",
        ),
        (
            3, 1, "Piano Garden", "Groups of Two and Three Black Keys",
            "Visual Landmarks & Spatial Navigation Across Octaves",
            "Alternating 2-black and 3-black key visual clusters repeat every octave",
            "Alternate tapping 2-black and 3-black key clusters from bass to treble",
            ("Counting white keys one by one from the edge", "Anchor your eyes to 2-black and 3-black key groups instead"),
            ("Using only one finger for every cluster", "Use fingers 2-3 for twin black keys and 2-3-4 for triplet clusters"),
            "Visual octave highlight illuminating every 2-black and 3-black key group simultaneously.",
            12, 70, 60, 75,
            "Look across the keyboard: black keys always appear in twin 2s and triplet 3s!",
        ),
        (
            4, 1, "Piano Garden", "Finding Middle C",
            "The Core Musical Anchor of Piano Geography",
            "Locating Middle C (C4) directly to the left of the central 2-black key group",
            "Locate Middle C and every C across all octaves with both thumbs and index fingers",
            ("Confusing C with F (left of 3 black keys)", "Check that Middle C sits strictly to the left of the 2-black key pair"),
            ("Looking away from the central bench alignment", "Align your torso with the piano logo directly facing Middle C"),
            "Synth pitch reference sounding C4 (261.63 Hz) alongside octave C3 and C5 landmarks.",
            15, 100, 60, 85,
            "Boss Challenge! Find Middle C instantly anywhere on the piano with effortless precision!",
        ),
        (
            5, 2, "Finger Forest", "Correct Piano Sitting Posture",
            "Bench Height, Forearm Alignment & Spinal Neutrality",
            "Level forearms parallel to floor, feet grounded, and relaxed neutral spine",
            "Maintain balanced seated posture while playing 4-beat sustained notes",
            ("Sitting too close with elbows trapped behind the torso", "Adjust bench distance so elbows sit slightly forward of the ribcage"),
            ("Hunching shoulders during key depression", "Exhale and drop shoulder blades before touching the keys"),
            "Ergonomic posture check paired with sustained C4-E4-G4 tone listening.",
            10, 60, 60, 70,
            "Step into Finger Forest! Sit tall on the front half of the bench with level forearms.",
        ),
        (
            6, 2, "Finger Forest", "Hand Position and Finger Numbers",
            "1-to-5 Finger Numbering & Curved Bubble Hand Dome",
            "Thumb is 1, index 2, middle 3, ring 4, pinky 5 with a curved palm dome",
            "Finger isolation call-and-response exercises 1 through 5 on C-D-E-F-G",
            ("Collapsing the first knuckle joint flat", "Imagine holding a soft bubble so fingertips meet keys cleanly"),
            ("Letting the pinky lie sideways on the key", "Stand finger 5 tall on its pad with balanced wrist support"),
            "Animated hand-dome finger-number demonstration across RH and LH positions.",
            12, 70, 60, 75,
            "Hold a gentle bubble in your palms and let natural arm weight flow to your fingertips!",
        ),
        (
            7, 2, "Finger Forest", "Right-Hand Five-Finger Exercise",
            "C-D-E-F-G Step-Wise Pattern with Natural Hand Weight",
            "RH fingers 1-2-3-4-5 on C4-D4-E4-F4-G4 with smooth legato weight transfer",
            "Play C4-D4-E4-F4-G4 ascending and descending in steady quarter notes",
            ("Overlapping two adjacent keys into a muddy blur", "Release the prior key the exact instant the next fingertip lands"),
            ("Lifting unused fingers high into the air", "Keep resting fingertips gently touching the surface of their keys"),
            "Right-hand piano synth playback showing smooth legato envelope from C4 to G4.",
            14, 80, 60, 75,
            "Transfer weight smoothly from finger to finger like calm footsteps across keys.",
        ),
        (
            8, 2, "Finger Forest", "Left-Hand Five-Finger Exercise",
            "LH 5-to-1 Pinky-to-Thumb Balance in Bass Register",
            "LH 5-4-3-2-1 on C3-D3-E3-F3-G3 synchronized with right-hand parallel motion",
            "Play LH C3-G3 solo then parallel two-hand C-D-E-F-G five-finger pattern",
            ("Allowing the left pinky to play softer or later than the right thumb", "Lead slightly with the left hand so both hands strike together"),
            ("Stiffening the left wrist while moving toward thumb", "Roll forearm subtly left-to-right to support each finger"),
            "Parallel octave demonstration of LH C3-G3 paired with RH C4-G4 at 60 BPM.",
            15, 120, 60, 85,
            "Forest Titan challenge! Coordinate both hands cleanly without collapsing knuckles!",
        ),
        (
            9, 3, "Melody Mountains", "Understanding Musical Notes",
            "Musical Alphabet A through G & Circular Cycle",
            "7-letter musical alphabet (A-B-C-D-E-F-G) repeating cyclically across registers",
            "Name and play every white key forward (C to C) and backward (C down to C)",
            ("Hesitating when reciting the alphabet backward", "Drill descending letter sequences G-F-E-D-C-B-A aloud while playing"),
            ("Forgetting where half-steps sit between E-F and B-C", "Notice the two white-key pairs with no black key between them"),
            "Highlighted keyboard cycle displaying note names A through G across two octaves.",
            12, 70, 60, 75,
            "In Melody Mountains we use only seven letters A through G, cycling endlessly!",
        ),
        (
            10, 3, "Melody Mountains", "Treble Clef",
            "The G Clef, Staff Lines & Line/Space Note Reading",
            "Treble clef lines E-G-B-D-F and spaces F-A-C-E for right-hand reading",
            "Sight-read treble notes C4, D4, E4, F4, G4 directly onto the keys",
            ("Guessing note names without checking line vs space", "Trace from the G-clef curl on line 2 and count steps accurately"),
            ("Looking down at hands on every single note", "Keep eyes on the staff and feel neighboring keys by touch"),
            "Treble staff visual synced to C4-G4 piano playback with line/space callouts.",
            14, 80, 60, 75,
            "The Treble Clef curls right around line two — G! Every Good Boy Does Fine!",
        ),
        (
            11, 3, "Melody Mountains", "Bass Clef",
            "The F Clef, Bass Lines & Left-Hand Foundation",
            "Bass clef lines G-B-D-F-A and spaces A-C-E-G anchored around F3",
            "Sight-read bass notes C3, D3, E3, F3, G3 with the left hand",
            ("Reading bass clef lines using treble clef mnemonics", "Anchor strictly to the two F-clef dots straddling line 4 (F3)"),
            ("Muddying bass tones by holding keys too heavy", "Use poised fingertip touch for resonant, clean bass clarity"),
            "Bass staff demonstration pairing F3 landmark with C3-G3 left-hand phrases.",
            14, 80, 60, 75,
            "The Bass Clef dots frame F3 — your left hand's trusty anchor!",
        ),
        (
            12, 3, "Melody Mountains", "Reading Notes on the Grand Staff",
            "Connecting Treble, Bass & Middle C Ledger Line",
            "Middle C ledger line bridges treble and bass staves into one continuous pitch map",
            "Sight-read an 8-measure alternating-hand Grand Staff study at 60 BPM",
            ("Pausing whenever melody hands off from bass to treble", "Read one beat ahead so the incoming hand prepares silently"),
            ("Losing hand position after ledger-line transitions", "Keep both thumbs anchored lightly near Middle C"),
            "Grand Staff dual-clef walkthrough demonstrating continuous LH-to-RH handoffs.",
            16, 140, 60, 85,
            "Mountain Sphinx test! Read seamlessly across treble and bass without losing the pulse!",
        ),
        # Act II: Intermediate (pk_13..pk_24)
        (
            13, 4, "Rhythm River", "Understanding Beat and Pulse",
            "The Internal Metronome, Steady Taps & 4/4 Time",
            "4/4 meter divides music into steady 4-beat measures with a natural beat-1 accent",
            "Tap and play steady 4/4 quarter-note pulses alternating hands at 60 BPM",
            ("Speeding up during easy measures", "Count '1-2-3-4' aloud evenly to anchor your internal clock"),
            ("Accenting every beat identically", "Give beat 1 a warm, gentle lean while keeping beats 2-3-4 buoyant"),
            "4/4 click track paired with alternating C3 and C4 pulse strikes.",
            12, 70, 60, 75,
            "Welcome to Rhythm River! Feel the steady river current driving every measure.",
        ),
        (
            14, 4, "Rhythm River", "Whole, Half and Quarter Notes",
            "4-Beat, 2-Beat, and 1-Beat Note Values",
            "Proportional durations: whole = 4 beats, half = 2 beats, quarter = 1 beat",
            "Play mixed rhythmic bars combining whole, half, and quarter notes accurately",
            ("Cutting whole and half notes short before the final beat completes", "Hold each sustained key until the exact onset of the next beat"),
            ("Rushing quarter-note passages after long notes", "Subdivide quietly in quarter beats throughout every long note"),
            "Interactive rhythm bar comparing 4-beat, 2-beat, and 1-beat piano tones.",
            14, 80, 60, 80,
            "Count aloud: 1-2-3-4 for whole notes, 1-2 for half notes, and crisp single beats for quarters!",
        ),
        (
            15, 4, "Rhythm River", "Introduction to Musical Rests",
            "Silence in Music: Whole, Half & Quarter Rests",
            "Rests are precisely timed silences requiring deliberate key release on the beat",
            "Execute 4/4 rhythmic phrases featuring clean quarter and half rest releases",
            ("Holding notes through rests out of habit", "Lift the hand cleanly on beat 1 of the rest while counting the silent beats"),
            ("Losing track of tempo during multi-beat rests", "Keep nodding or counting silently through every beat of silence"),
            "Call-and-response rhythm demonstration highlighting crisp key releases on rests.",
            14, 80, 60, 80,
            "Silence is just as expressive as sound! Release cleanly and keep the pulse alive.",
        ),
        (
            16, 4, "Rhythm River", "Playing with a Metronome",
            "Locking In with Audio Clicks at 60 and 80 BPM",
            "Aligning key attack transients squarely with the metronome click without drift",
            "Perform a continuous 16-measure mixed-rhythm metronome drill at 60 and 80 BPM",
            ("Reacting late after hearing each click", "Anticipate the click cycle by feeling the space between beats"),
            ("Freezing when a small slip happens", "Keep the pulse moving and rejoin on the next downbeat"),
            "Dual-tempo metronome demo demonstrating dead-center beat alignment at 60 & 80 BPM.",
            16, 150, 80, 85,
            "River Siren challenge! Lock into the click with rock-solid timing at 60 and 80 BPM!",
        ),
        (
            17, 5, "Harmony Meadows", "The C Major Scale",
            "One-Octave Scale with Right-Hand Thumb-Under",
            "Thumb passes smoothly under finger 3 from E to F using 1-2-3-1-2-3-4-5 fingering",
            "Play one-octave C Major scale ascending and descending with even tone",
            ("Twisting the elbow outward during the thumb-under pass", "Prepare thumb early beneath the palm while keeping wrist level"),
            ("Accenting the F key loudly when the thumb lands", "Keep thumb touch light and glide horizontally across the crossing"),
            "Step-by-step C Major octave playback highlighting the E-to-F thumb-under pivot.",
            15, 90, 60, 80,
            "To climb 8 notes with 5 fingers, glide your thumb silently beneath finger 3!",
        ),
        (
            18, 5, "Harmony Meadows", "Five-Finger Independence Exercises",
            "Strengthening Weak Fingers 4 & 5 with Hanon Patterns",
            "Independent knuckle release and weight balance for ring finger (4) and pinky (5)",
            "Play Hanon Exercise No. 1 five-finger pattern ascending and descending",
            ("Tensing the forearm to force fingers 4 and 5 down", "Shift slight forearm weight toward the outer edge of the hand"),
            ("Speeding up before finger tone is even", "Practice slowly with deliberate lift until every note matches volume"),
            "Hanon No. 1 synth articulation model demonstrating uniform velocity across all 5 fingers.",
            15, 90, 65, 80,
            "Fingers 4 and 5 share tendons — train them patiently with gentle knuckle balance!",
        ),
        (
            19, 5, "Harmony Meadows", "Playing Notes in Sequence",
            "Stepwise Motion vs Thirds and Fifths Intervals",
            "Distinguishing harmonic and melodic 2nds (steps), 3rds (skips), and 5ths on staff and keys",
            "Play interval recognition patterns combining 2nds, 3rds, and 5ths smoothly",
            ("Collapsing finger spacing when leaping a 5th", "Keep the five-finger frame gently expanded over C-D-E-F-G"),
            ("Reading intervals note-by-note instead of by shape", "Recognize line-to-line skips as 3rds and line-skip-line as 5ths"),
            "Interval ear-and-key demo comparing stepwise 2nds against leaping 3rds and 5ths.",
            15, 100, 65, 80,
            "Steps walk neighbor to neighbor while skips leap across keys to build melodic contour!",
        ),
        (
            20, 5, "Harmony Meadows", "Your First Simple Melody",
            "Beethoven's Ode to Joy with Right Hand",
            "Cantabile legato phrasing, tapered phrase endings, and steady tempo in Ode to Joy",
            "Perform the complete right-hand melody of Ode to Joy with dynamic shaping",
            ("Playing every note with mechanical flat dynamics", "Swell gently toward the middle of each 4-bar phrase and taper the end"),
            ("Rushing the dotted-quarter and eighth-note cadence", "Count '1-2-and-3-4' carefully through bar 4 and bar 8"),
            "Expressive grand piano rendition of Beethoven's Ode to Joy RH melody at 72 BPM.",
            18, 160, 72, 85,
            "Meadow Muse challenge! Let Ode to Joy sing with warm legato phrasing!",
        ),
        (
            21, 6, "Grand Piano Castle", "Introduction to Basic Chords",
            "Major Triads: Root, Third & Fifth (C Major & G Major)",
            "Simultaneous 3-note triad voicing (C-E-G and G-B-D) with balanced finger weight",
            "Voice C Major and G Major root-position triads cleanly with both hands",
            ("Rolling triad notes unevenly instead of landing together", "Prepare all three fingertips on the keys before dropping arm weight"),
            ("Letting middle finger (3) disappear in volume", "Firm the palm arch so root, 3rd, and 5th ring in balanced blend"),
            "Harmonic chord demo showcasing pure C Major and G Major triad resonance.",
            15, 100, 60, 80,
            "Welcome to Grand Piano Castle! Strike three harmonious notes together to unlock chords.",
        ),
        (
            22, 6, "Grand Piano Castle", "Basic Chord Practice",
            "Left-Hand Harmonic Accompaniment Patterns",
            "Smooth I-IV-V-I (C-F-G-C) left-hand transitions with minimal lateral jump",
            "Play steady 4-beat left-hand C-F-G-C chord progressions without breaking pulse",
            ("Lifting the hand far off the keyboard between chords", "Glide fingertips lightly across key tops to the next chord shape"),
            ("Overpowering the bass register with heavy strikes", "Use gentle arm release for warm, supportive accompaniment"),
            "Left-hand chord cycle demonstrating clean I-IV-V-I transitions at 60 BPM.",
            16, 110, 60, 80,
            "Keep your wrist buoyant as your left hand glides smoothly across C, F, and G!",
        ),
        (
            23, 6, "Grand Piano Castle", "Combining Melody and Chords",
            "Two-Hand Coordination: RH Melody with LH Harmony",
            "Bimanual independence: expressive right-hand melody balanced over soft left-hand chords",
            "Perform Ode to Joy hands-together with LH C and G harmonic accompaniment",
            ("Making the left hand louder than the right-hand melody", "Lean slightly more weight into RH while keeping LH whisper-soft"),
            ("Stopping the RH melody whenever LH changes chords", "Practice beat-1 chord landings slowly before joining full bars"),
            "Two-hand balanced demo separating bright RH melody from warm LH chord cushion.",
            20, 130, 65, 80,
            "Here is the magic moment: your left hand lays the harmonic cushion while your right hand sings!",
        ),
        (
            24, 6, "Grand Piano Castle", "First Piano Performance",
            "Grand Concert Recital with Complete Dynamic Expression",
            "Synthesizing two-hand balance, steady tempo, phrasing, and dynamic contrast",
            "Deliver a complete hands-together recital performance at 76 BPM",
            ("Speeding up due to performance nerves", "Take one full breath and count two silent bars before starting"),
            ("Abruptly dropping the final chord", "Hold the concluding tonic chord full value and lift wrists gracefully"),
            "Full Act II recital demonstration showcasing balanced dynamics and poised phrasing.",
            25, 220, 76, 88,
            "Act II Boss Recital! Play with poise, balance, and musical storytelling!",
        ),
        # Act III: Advanced (pk_25..pk_36)
        (
            25, 7, "Crystal Pedal Conservatory", "Damper Sustain Pedal Mechanics & Syncopated Legato Pedaling",
            "After-Pedaling Coordination for Seamless Harmonic Blend",
            "Syncopated legato pedaling: lift and re-depress the damper pedal right after each new harmony strikes",
            "Connect a 4-chord progression (C-Am-F-G) using clean syncopated legato pedaling",
            ("Pressing the pedal simultaneously with the keys, causing muddy bleed", "Strike the new chord first, then swiftly clear and catch with the pedal"),
            ("Hovering the heel off the floor", "Keep your right heel firmly anchored on the floor and pivot only the ball of the foot"),
            "Grand piano pedal-resonance demo contrasting muddy direct pedaling vs clear syncopated pedaling.",
            18, 130, 66, 82,
            "Welcome to Act III! Your right foot becomes the piano's soul through syncopated pedaling.",
        ),
        (
            26, 7, "Crystal Pedal Conservatory", "Chord Inversions & Smooth Voice Leading (Root, 1st & 2nd Inversions)",
            "Minimizing Hand Movement with Common-Tone Voice Leading",
            "Re-voicing C, F, and G triads into 1st and 2nd inversions so shared tones stay stationary",
            "Play I-IV(6/4)-I-V(6)-I progressions smoothly in both hands with minimal jump",
            ("Using awkward fingering across 1st and 2nd inversions", "Use RH 1-2-5 for 1st inversion and 1-3-5 for 2nd inversion consistently"),
            ("Breaking the harmonic line between chord changes", "Hold common tones mentally and shift only the moving voices"),
            "Voice-leading demonstration showing C -> F/C -> C -> G/B -> C within a 6-key span.",
            18, 135, 68, 82,
            "Great pianists rarely leap across the keyboard — inversions let harmonies melt into one another!",
        ),
        (
            27, 7, "Crystal Pedal Conservatory", "Flowing Two-Octave Arpeggios & Wrist Rotation",
            "Fluid Rotary Forearm Motion Across C, G & F Major Arpeggios",
            "Lateral wrist arcs and thumb-under alignment spanning two full octaves without accent bumps",
            "Perform two-octave C Major and G Major broken arpeggios hands separately then together",
            ("Stretching fingers rigidly across wide intervals", "Release previous fingers and let the arm carry the hand smoothly rightward"),
            ("Jerking the wrist on the octave thumb pass", "Trace a gentle elliptical wrist arc guiding the thumb under finger 3"),
            "Flowing two-octave harp-like piano arpeggio model at 76 BPM.",
            20, 145, 76, 84,
            "Sweep across two octaves like silk — let forearm rotation carry every note!",
        ),
        (
            28, 7, "Crystal Pedal Conservatory", "Boss — Expressive Romantic Phrasing & Dynamic Voicing",
            "Singing Cantabile Top-Line Voicing Over Pedaled Arpeggios",
            "Bringing out the upper melody voice (fingers 4-5) above warm pedaled inner harmonies",
            "Perform a 16-bar Romantic cantabile study combining rubato, voicing, and legato pedaling",
            ("Letting inner accompaniment notes drown the singing melody", "Firm the melody fingertips while keeping thumb accompaniment feather-light"),
            ("Over-pedaling through chromatic passing tones", "Clear the damper pedal on every harmonic change and dissonant melody step"),
            "Romantic cantabile performance model highlighting top-voice projection and warm pedal bloom.",
            22, 200, 72, 86,
            "Act III Milestone Boss! Make the top voice sing effortlessly over shimmering pedaled harmonies!",
        ),
        (
            29, 8, "Counterpoint Spire", "Relative Minor Scales (A, E & D Harmonic/Melodic Minor)",
            "Minor Key Expressive Color, Raised Leading Tones & Fingerings",
            "Constructing natural, harmonic (raised 7th), and melodic minor scales in A, E, and D minor",
            "Play two-octave A Minor, E Minor, and D Minor harmonic scales cleanly with both hands",
            ("Forgetting the raised 7th (G#, D#, C#) on harmonic minor", "Hear the magnetic half-step pull of the leading tone into tonic"),
            ("Losing fingering alignment between hands on descending scales", "Verify thumb-together landmarks on tonic and dominant degrees"),
            "Comparative synth demo contrasting Natural, Harmonic, and Melodic A Minor scale colors.",
            18, 140, 78, 82,
            "Step into Counterpoint Spire! Minor scales unlock drama, yearning, and expressive depth.",
        ),
        (
            30, 8, "Counterpoint Spire", "Left-Hand Alberti Bass & Waltz Accompaniment Patterns",
            "Classical Broken-Chord Textures & Rotary Wrist Economy",
            "Low-high-middle-high Alberti bass (5-1-3-1) and 3/4 bass-chord-chord waltz patterns",
            "Accompany a lyrical right-hand melody with steady Alberti bass and 3/4 waltz patterns",
            ("Hammering the thumb on every repeated upper note of Alberti bass", "Rotate the forearm softly and keep thumb weight whisper-quiet"),
            ("Missing the bass jump on beat 1 of a waltz", "Spot the bass key early with your eye before releasing beat 3"),
            "Classical accompaniment comparison demonstrating Mozart-style Alberti bass and Chopin waltz pulse.",
            20, 145, 84, 84,
            "A light, rotating wrist turns Alberti bass into a shimmering classical engine!",
        ),
        (
            31, 8, "Counterpoint Spire", "Syncopation, Dotted Rhythms & 3-Against-2 Polyrhythm Coordination",
            "Cross-Rhythmic Independence Between Left and Right Hands",
            "Subdividing 6-pulse grids to align 3-against-2 polyrhythms and crisp off-beat syncopations",
            "Execute dotted-quarter rhythms, off-beat syncopations, and 3-against-2 hand drills",
            ("Flattening 3-against-2 into uneven triplets", "Speak 'Nice cup of tea' (Together, Right, Left, Right) at slow tempo"),
            ("Losing the downbeat during tied syncopations", "Tap beat 1 internally while holding tied off-beat accents"),
            "Interactive polyrhythm grid demonstrating exact 3-vs-2 ratio at 68 and 80 BPM.",
            20, 155, 76, 84,
            "Unlock true bimanual freedom by locking 3-against-2 into one shared rhythmic groove!",
        ),
        (
            32, 8, "Counterpoint Spire", "Boss — Baroque Counterpoint & Two-Voice Independence",
            "Bach Minuet Study with Independent Articulation & Phrasing",
            "Balancing two equal contrapuntal voices with crisp Baroque non-legato and slurred articulation",
            "Perform a 16-bar two-voice Baroque Minuet in G with independent hand phrasing",
            ("Smearing Baroque counterpoint with heavy sustain pedal", "Play completely dry (zero pedal) relying on finger legato and crisp releases"),
            ("Treating the left hand as passive background chords", "Bring out left-hand melodic answers whenever the right hand holds a long note"),
            "Baroque two-voice counterpoint model demonstrating balanced treble and bass dialogue.",
            24, 220, 88, 86,
            "Baroque Counterpoint Boss! Let both hands converse like two independent vocalists!",
        ),
        (
            33, 9, "Grand Sovereign Hall", "Seventh Chords, Pop/Jazz Comping & Melodic Improvisation",
            "Maj7, Min7 & Dom7 Voicings Over ii-V-I Rhythmic Grooves",
            "Voicing Dm7-G7-Cmaj7 shells and improvising melodic motifs using C Major & pentatonic scales",
            "Comp a 4-bar ii-V-I groove in the left hand while improvising rhythmic motifs in the right",
            ("Cramming all 4 chord tones low in the muddy bass register", "Play open 3-7 shell voicings or rootless shapes around Middle C"),
            ("Playing nonstop streams of notes when improvising", "Leave breathing rests between 2-bar call-and-response phrases"),
            "Jazz/pop studio comping loop demonstrating Dm7-G7-Cmaj7 voicings with improvised RH motif.",
            20, 160, 84, 84,
            "Enter Grand Sovereign Hall! Seventh chords open the doors to jazz, soul, and creative improvisation!",
        ),
        (
            34, 9, "Grand Sovereign Hall", "Fluent Sight-Reading Strategies & Key Signature Mastery",
            "Pattern Chunking, Key Scanning & Continuous Pulse Reading",
            "Scanning key signatures, time signatures, and harmonic shapes before reading hands-together",
            "Sight-read unseen 8-bar pieces in C, G, F, and D Major without pausing the pulse",
            ("Stopping to fix every wrong note mid-phrase", "Prioritize steady pulse and harmonic contour over micro-corrections"),
            ("Forgetting F# or Bb halfway through a piece", "Visualize the active black keys before placing hands on the keyboard"),
            "Structured 30-second sight-reading scan walkthrough followed by live playback.",
            20, 165, 80, 85,
            "Read ahead by shapes and intervals — fluency comes from never breaking the musical flow!",
        ),
        (
            35, 9, "Grand Sovereign Hall", "Concert Repertoire Interpretation & Stage Memory Preparation",
            "Structural Memory Anchors, Dynamic Architecture & Mental Rehearsal",
            "Mapping formal sections (A-B-A), dynamic climaxes, and harmonic checkpoints for stage resilience",
            "Rehearse a complete multi-section concert piece from memory with dynamic arc mapping",
            ("Relying purely on muscle memory from bar 1", "Create 4-bar harmonic recovery landmarks so you can start cleanly from any section"),
            ("Peaking too loud on the first phrase", "Plan a dynamic roadmap from whisper piano (p) to golden climax (ff)"),
            "Concert stage rehearsal walkthrough highlighting section landmarks and dynamic climax shaping.",
            22, 180, 84, 86,
            "True concert artistry blends structural memory, tonal imagination, and calm stage poise!",
        ),
        (
            36, 9, "Grand Sovereign Hall", "Final Piano Mastery Assessment & Grand Kingdom Recital",
            "Complete Virtuoso Recital Showcasing Acts I-III Mastery",
            "Integrating two-hand independence, inversions, pedaling, dynamic voicing, and expressive artistry",
            "Perform the capstone Grand Kingdom Recital evaluation across all technical pillars",
            ("Rushing transitional cadences between contrasting sections", "Breathe deliberately at structural cadences to frame each musical mood"),
            ("Losing tonal control in the final forte climax", "Channel relaxed arm weight rather than stiff wrist tension for resonant power"),
            "Capstone Grand Piano Recital performance demonstrating full dynamic range and artistic poise.",
            30, 350, 88, 90,
            "The Grand Kingdom Recital awaits! Step onto the stage and crown your mastery as a VIBEX Pianist!",
        ),
    ]
    return [
        _build_lesson_record(
            slug=f"pk_{num:02d}",
            instrument_slug="keyboard",
            lesson_number=num,
            region_number=reg_num,
            region_name=reg_name,
            title=title,
            subtitle=sub,
            concept=concept,
            practice_target=target,
            mistake_pair_1=m1,
            mistake_pair_2=m2,
            demo_cue=demo,
            duration_minutes=dur,
            xp_reward=xp,
            target_bpm=bpm,
            passing_accuracy=acc,
            mentor_dialogue=dial,
        )
        for (num, reg_num, reg_name, title, sub, concept, target, m1, m2, demo, dur, xp, bpm, acc, dial) in raw
    ]


def _build_guitar_lessons() -> List[Dict[str, Any]]:
    raw: List[Tuple[Any, ...]] = [
        # Act I: Beginner (gg_01..gg_12)
        (
            1, 1, "Fretted Clearing", "Guitar Anatomy & Sound Production",
            "Headstock, Soundboard, Frets & Acoustic Resonance",
            "How plucked string vibrations travel through the saddle and bridge into the resonant soundboard",
            "Identify all major guitar components and pluck strings 6 through 1 cleanly",
            ("Muting the soundboard with a tense forearm", "Rest forearm gently on the upper bout edge so the top wood vibrates freely"),
            ("Confusing string numbering direction", "Remember string 1 is the thinnest high-E at bottom and string 6 is thickest low-E at top"),
            "Video & acoustic walkthrough demonstrating headstock tuners, fret spacing, bridge, and string resonance.",
            10, 50, 60, 70,
            "Welcome to Guitar Grove! I'm Vibe. Let's explore every part of your acoustic guitar!",
            "/assets/videos/guitar/lessons/lesson_1_1_01_what_is_a_guitar.mp4",
        ),
        (
            2, 1, "Fretted Clearing", "Ergonomic Sitting & The 4 Points of Balance",
            "Chest, Thigh, Forearm & Headstock Angle",
            "The 4 points of balance: right thigh, torso chest, right forearm, leaving fretting hand weightless",
            "Hold stable seated guitar posture for 30 seconds with fretting hand completely lifted off neck",
            ("Tilting the guitar face upward to see frets", "Keep the guitar back vertical against your torso and glance over the top edge"),
            ("Supporting the neck weight with the left palm", "Angle the headstock slightly upward so the body holds the guitar effortlessly"),
            "Posture balance checkpoint demonstrating neutral spine and hands-free neck equilibrium.",
            10, 60, 60, 70,
            "Never strangle the neck! Your body balances the guitar so your left hand stays agile.",
            None,
        ),
        (
            3, 1, "Fretted Clearing", "String Identification & Standard Tuning",
            "E-A-D-G-B-E: Eddie Ate Dynamite Good Bye Eddie",
            "Standard 6-string tuning from low E2 (82.4 Hz) through A2, D3, G3, B3 to high E4 (329.6 Hz)",
            "Pluck each open string in sequence and tune cleanly to standard E-A-D-G-B-E",
            ("Turning the wrong tuning peg while listening", "Trace the target string all the way to its exact headstock post before turning"),
            ("Tuning downward without settling string tension", "Always dip slightly flat then tune UP to pitch so gears lock tightly"),
            "Interactive 6-string reference tuner playing E2-A2-D3-G3-B3-E4 with frequency readout.",
            12, 70, 60, 75,
            "Remember Eddie Ate Dynamite, Good Bye Eddie — strings 6 down to 1!",
            None,
        ),
        (
            4, 1, "Fretted Clearing", "Plectrum Grip & Open String Plucking",
            "Hold the Pick Between Index & Thumb at 45° Angle",
            "Relaxed pick grip exposing a small tip angled slightly for smooth low-resistance string glide",
            "Execute random 6-string open plucking call-and-response cleanly without looking down",
            ("Pinching the pick with three fingers or too much tip exposed", "Rest pick on the side of curled index finger with thumb crossing flat across"),
            ("Hooking the pick deep under the string", "Glide just 3 mm of tip across the string surface for warm, crisp attack"),
            "Open-string plucking drill syncing right-hand pick strokes across strings 6 to 1.",
            15, 100, 60, 85,
            "Boss Challenge! Pluck all 6 open strings accurately in sequence with clean pick control!",
            None,
        ),
        (
            5, 2, "Spider Pine Woods", "Fretting Mechanics & The Zero-Buzz Rule",
            "Finger Perpendicularity & Pressing Just Behind the Fretwire",
            "Landing curved fingertips directly behind the fretwire with thumb centered behind the neck",
            "Play clean, zero-buzz fretted notes across frets 1-4 on strings 1, 2, and 3",
            ("Pressing in the back half of the fret space causing metallic buzz", "Slide fingertip right behind the metal fretwire for minimum force and maximum clarity"),
            ("Flattening finger pads onto neighboring strings", "Curve knuckles tall and drop fingertips vertically onto the target string"),
            "Fretboard close-up comparing buzzed mid-fret pressure vs crystal-clear behind-fretwire placement.",
            12, 70, 60, 75,
            "Enter Spider Pine Woods! Press right behind the metal fretwire for bell-like clarity!",
            None,
        ),
        (
            6, 2, "Spider Pine Woods", "The 1-2 Spider Finger Walk",
            "Index & Middle Finger Alternation on Frets 1 & 2",
            "Independent finger placement keeping finger 1 planted as finger 2 drops onto fret 2",
            "Walk frets 1 and 2 across all 6 strings ascending and descending cleanly",
            ("Lifting finger 1 high off the neck when finger 2 plays", "Keep finger 1 anchored softly on fret 1 to minimize wasted motion"),
            ("Squeezing the thumb tightly against the neck", "Apply light counter-pressure so the hand stays loose and fatigue-free"),
            "Chromatic 1-2 fret walk audio demo synchronized with fretboard finger dots.",
            14, 80, 60, 75,
            "Walk like tiny spider legs — keep your fingers curled close to the strings!",
            None,
        ),
        (
            7, 2, "Spider Pine Woods", "Ring & Pinky Finger Reinforcement",
            "Fret 3 & 4 Isolation to Overcome the Tendon Link",
            "Building independent arch and reach for fingers 3 and 4 across frets 3 and 4",
            "Execute fret 3-4 isolation walks across strings 1 through 4 at 60 BPM",
            ("Collapsing the pinky flat onto fret 4", "Shift the left elbow slightly forward to bring finger 4 squarely over the string"),
            ("Pulling the whole wrist sideways to reach fret 4", "Keep palm parallel to the fretboard edge so all four fingers align naturally"),
            "Targeted fret 3-4 acoustic clarity drill demonstrating even volume on weaker fingers.",
            15, 80, 60, 80,
            "Give your ring and pinky fingers tall knuckle height so every fret rings loud and clear!",
            None,
        ),
        (
            8, 2, "Spider Pine Woods", "The Complete 1-2-3-4 Chromatic Spider Walk",
            "Four-Fret Synchronized Alternate Picking",
            "Full 4-finger 1-2-3-4 chromatic traversal paired with strict down-up alternate picking",
            "Play the complete 6-string 1-2-3-4 spider walk ascending and descending at 60 BPM",
            ("Letting picking hand drift out of sync with fretting hand", "Land left fingertip a split-second before the right-hand pick strikes"),
            ("Using only downstrokes across all four frets", "Alternate strict down-up-down-up strokes on frets 1-2-3-4"),
            "Full 6-string chromatic spider walk demo with metronome pulse and down-up cues.",
            18, 120, 60, 85,
            "Spider Walk Master challenge! Glide 1-2-3-4 across all 6 strings with zero fret buzz!",
            None,
        ),
        (
            9, 3, "Strumming Rapids", "Down-Strum Mechanics & Wrist Relaxation",
            "The Gravity Drop Across Strings 6 to 1",
            "Rotational forearm-wrist motion sweeping smoothly across all 6 strings in one fluid arc",
            "Play steady quarter-note down-strums at 60 BPM with consistent acoustic fullness",
            ("Strumming stiffly from the shoulder hinge", "Relax your elbow and let forearm rotation plus loose wrist brush the strings"),
            ("Hitting only the top 3 bass strings", "Follow through smoothly past string 1 on every full down-strum"),
            "Acoustic strumming pendulum demo illustrating loose wrist sweep across all 6 strings.",
            12, 70, 60, 75,
            "Welcome to Strumming Rapids! Brush through the strings like water flowing smoothly downhill.",
            None,
        ),
        (
            10, 3, "Strumming Rapids", "The Up-Strum & Plectrum Angle",
            "Gliding Up Across Treble Strings (1, 2, 3, 4)",
            "Slight upward pick tilt grazing the top 3-4 treble strings for shimmering up-strums",
            "Play continuous 8th-note Down-Up alternate strumming patterns in 4/4 time",
            ("Catching the pick rigidly on the way back up", "Soften your pick grip slightly so the plectrum flexes smoothly across strings 1-3"),
            ("Trying to hit all 6 strings heavily on the upstroke", "Target strings 1-3 on up-strums for bright, balanced acoustic groove"),
            "Down-Up 8th-note groove playback highlighting bass-full downs and airy treble ups.",
            14, 80, 60, 80,
            "On the up-strum, only kiss the thinnest strings for sparkling acoustic shimmer!",
            None,
        ),
        (
            11, 3, "Strumming Rapids", "The Classic Folk Strum (D - D - U - U - D - U)",
            "The Universal Rhythm Engine of Acoustic Music",
            "Continuous pendulum motion with silent air-stroke on beat 3 (1, 2-and, [3]-and, 4-and)",
            "Maintain 8 unbroken bars of the Island/Folk strum at 68 BPM",
            ("Stopping the strumming hand on the missed downstroke of beat 3", "Keep your hand swinging downward through the air on beat 3 without touching strings"),
            ("Rushing the back-to-back up-strokes", "Count '1, 2-and, miss-and, 4-and' aloud to keep the 8th-note grid rock solid"),
            "Island strum groove breakdown with visual pendulum markers for beat-3 ghost stroke.",
            16, 90, 68, 80,
            "Keep your right hand swinging like an unstoppable pendulum: Down, Down-Up, Miss-Up, Down-Up!",
            None,
        ),
        (
            12, 3, "Strumming Rapids", "String Damping & Percussive Chops",
            "Palm Muting & Left-Hand Release Accents",
            "Rhythmic backbeat chops on beats 2 and 4 using right-hand edge damping",
            "Perform a 16-measure percussive acoustic rhythm groove with metronome at 75 BPM",
            ("Slapping the guitar top loudly instead of damping strings", "Set the fleshy heel of your strumming palm lightly across strings at the pick strike"),
            ("Losing tempo after each percussive chop", "Keep the continuous up-down pendulum moving right through beats 2 and 4"),
            "Percussive backbeat groove demo contrasting open ringing chords with crisp beat-2/4 chops.",
            18, 140, 75, 85,
            "Rhythm Strum Champion challenge! Lock in crisp percussive chops on beats 2 and 4!",
            None,
        ),
        # Act II: Intermediate (gg_13..gg_24)
        (
            13, 4, "Chord Canopy", "Your First Chords: E Minor & E Major",
            "Two-Finger & Three-Finger Acoustic Powerhouses",
            "Em (fingers 2-3 on A2/D2) expanding cleanly into E Major by adding finger 1 on G1",
            "Strum clean 6-string Em and E Major chords and switch smoothly every 4 beats",
            ("Muting the open G string with finger 3 in Em", "Arch fingers 2 and 3 tall directly behind fret 2 so open G rings pure"),
            ("Rebuilding all fingers from scratch when switching Em to E", "Keep fingers 2 and 3 planted as anchors and simply drop/lift finger 1"),
            "6-string arpeggio check verifying every open and fretted string in Em and E Major.",
            14, 80, 60, 80,
            "Step into Chord Canopy! Lift or drop one index finger to shift Em's mood into radiant E Major.",
            None,
        ),
        (
            14, 4, "Chord Canopy", "The C Major Chord: The Golden Diagonal",
            "Three-Finger Staircase Across Strings 2, 4 & 5",
            "Diagonal 3-fret staircase (A3, D2, B1) muting low E while letting open G and high E ring",
            "Voice C Major from string 5 downward with every string ringing cleanly",
            ("Muting the high E string with the underside of finger 1", "Push the left wrist slightly forward and stand finger 1 tall on its tip"),
            ("Strumming the thick low E string loudly", "Start your pick sweep intentionally from string 5 (A string)"),
            "String-by-string C Major diagnostic arpeggio from string 5 to string 1.",
            16, 90, 60, 80,
            "Arch your knuckles tall so C Major's open G and high E strings ring like crystal!",
            None,
        ),
        (
            15, 4, "Chord Canopy", "G Major & D Major Chords",
            "The 3-Finger Mountain & The Treble Triangle",
            "Full 6-string G Major resonance paired with bright 4-string D Major triangle voicing",
            "Form G Major and D Major cleanly and verify individual string ringing",
            ("Strumming strings 6 and 5 on D Major", "Start D Major strictly from the open D string (string 4)"),
            ("Collapsing finger 3 onto high E string in D Major", "Curl ring finger sharply on B3 so F# on high E2 rings clear"),
            "Side-by-side G Major and D Major chord clarity demonstration with anchor-finger cue.",
            16, 90, 60, 80,
            "Use your ring finger on fret 3 as an anchor bridge between G and D!",
            None,
        ),
        (
            16, 4, "Chord Canopy", "The G - C - D Golden Progression",
            "Smooth Chord Transitions with Anchor Fingers",
            "Switching smoothly across G, C, and D on beat 1 without hesitating or dropping strum momentum",
            "Perform continuous 4-bar cycles of G-C-D with the Folk strum at 65 BPM",
            ("Stopping the right hand to search for left-hand chord shapes", "Keep strumming even if the left hand lands half a beat late — train continuous groove"),
            ("Placing chord fingers one by one slowly", "Form the entire chord shape in mid-air before landing all fingertips together"),
            "Live acoustic backing track demo of G-C-D progression with Folk strum at 65 BPM.",
            20, 160, 65, 85,
            "Chord Transition Virtuoso Boss! Ride the G-C-D cycle smoothly without breaking rhythm!",
            None,
        ),
        (
            17, 5, "Harmony Highlands", "A Minor & A Major Chords",
            "The 5-String Warm Harmonies",
            "Am shares E Major's exact geometry shifted one string treble-ward; A Major stacks frets 2-2-2",
            "Switch smoothly between C Major, A Minor, and A Major over 4/4 strumming",
            ("Moving all three fingers unnecessarily from C to Am", "Keep index (B1) and middle (D2) anchored and pivot only ring finger to G2"),
            ("Crowding fingers in A Major so high E buzzes", "Tuck fingers 1-2-3 closely behind fret 2 (or use 2-1-3) for clean high E clearance"),
            "Pivot-finger visual showing C-to-Am one-finger transition and 5-string A Major check.",
            15, 90, 65, 80,
            "Notice guitar's secret geometry: A Minor is just E Major shifted down one string!",
            None,
        ),
        (
            18, 5, "Harmony Highlands", "3/4 Time & The Acoustic Waltz",
            "Bass Note Strike Followed by Two Treble Brushes",
            "Boom-Chik-Chik 3/4 feel: single root bass pluck on beat 1 followed by light treble strums on 2-3",
            "Play a 3/4 acoustic waltz progression through G, C, and D Major at 75 BPM",
            ("Strumming all 6 strings heavily on beats 2 and 3", "Keep beats 2 and 3 airy on strings 1-3 so beat 1's bass root stands out"),
            ("Hitting the wrong bass string for each chord", "Target E6 for G, A5 for C, and D4 for D Major on beat 1"),
            "3/4 waltz bass-strum pattern demo alternating root bass plucks and treble brushes.",
            16, 90, 75, 80,
            "Sway with the 3/4 waltz pulse: Boom-chuck-chuck, Boom-chuck-chuck!",
            None,
        ),
        (
            19, 5, "Harmony Highlands", "Introduction to Fingerstyle (P-I-M-A)",
            "Thumb on Bass, Index, Middle & Ring on Treble",
            "Dedicated right-hand finger assignments: P (strings 6-4), I (G3), M (B2), A (E1)",
            "Play smooth P-I-M-A arpeggio cycles across C Major and E Minor at 60 BPM",
            ("Using only the thumb to pluck every string", "Assign I, M, and A permanently to strings 3, 2, and 1 for effortless speed"),
            ("Pulling strings outward so they snap against frets", "Cup the hand gently and flex fingers inward toward the palm"),
            "Fingerstyle P-I-M-A arpeggio harp demonstration with color-coded string assignment.",
            18, 100, 60, 80,
            "Set your pick aside and let P-I-M-A weave shimmering harp-like arpeggios!",
            None,
        ),
        (
            20, 5, "Harmony Highlands", "House of the Rising Sun Arpeggio",
            "6/8 Rolling Fingerstyle Ballad Recital",
            "Flowing 6/8 arpeggio sequence moving cleanly across Am-C-D-Fmaj7-Am-E-Am",
            "Perform the complete 8-measure 6/8 rolling arpeggio ballad at 65 BPM",
            ("Losing the 6/8 compound sway (1-2-3, 4-5-6)", "Accent beat 1 (bass) and beat 4 (high E peak) subtly to create rolling waves"),
            ("Cutting notes short while shifting chord shapes", "Hold chord fingers down until the final 6th eighth note completes"),
            "6/8 acoustic fingerstyle ballad demonstration highlighting smooth rolling waves.",
            20, 180, 65, 85,
            "Fingerstyle Bard Boss! Let every arpeggio wave ring smoothly through the classic ballad!",
            None,
        ),
        (
            21, 6, "Concert Grove Stage", "Power Chords & Movable Shapes",
            "Root-5th Powerhouses on Strings 6 & 5",
            "Movable root+5th+octave shapes (E5, G5, A5, C5) with unused treble strings muted by index finger",
            "Slide clean power chords across frets 3, 5, 7, and 8 on strings 6 and 5 at 75 BPM",
            ("Letting open treble strings ring dissonantly", "Rest the flat underside of your index finger lightly over strings 1-3 to mute them"),
            ("Squeezing too hard while sliding up the neck", "Release fingertip pressure 50% during slides while maintaining string contact"),
            "Movable root-5th power chord riff demonstration shifting cleanly across neck positions.",
            16, 100, 75, 80,
            "Power chords unlock the entire fretboard — one movable shape plays any rock anthem!",
            None,
        ),
        (
            22, 6, "Concert Grove Stage", "Minor Pentatonic Scale (Box 1)",
            "The Foundation of All Guitar Solos & Melodies",
            "A Minor Pentatonic Box 1 (frets 5-8, 5-7, 5-7, 5-7, 5-8, 5-8) with alternate picking",
            "Ascend and descend A Minor Pentatonic Box 1 cleanly at 70 BPM and craft a 2-bar riff",
            ("Using index and middle fingers for wide 3-fret stretches", "Use index on fret 5, ring on fret 7, and pinky cleanly on fret 8"),
            ("Running up and down mechanically without musical phrasing", "Pause on the A root notes (E6 fret 5, D4 fret 7, E1 fret 5) to resolve phrases"),
            "A Minor Pentatonic Box 1 interactive fretboard playback with root-note highlights.",
            18, 110, 70, 80,
            "This 5-note scale powers legends of blues, rock, and acoustic soloing!",
            None,
        ),
        (
            23, 6, "Concert Grove Stage", "Complete Song Structure: Intro, Verse & Chorus",
            "Dynamic Transitions & Arrangement Continuity",
            "Contrasting restrained verse accompaniment with energetic chorus strumming and clean fills",
            "Perform a full Intro-Verse-Chorus-Outro arrangement with dynamic shifts at 75 BPM",
            ("Playing verse and chorus at the exact same volume", "Lighten wrist sweep in verses and widen full-chord dynamics for the chorus"),
            ("Hesitating at section boundaries", "Anticipate the chorus chord two beats early before the transition bar"),
            "Full song-form acoustic arrangement demo showcasing verse-to-chorus dynamic lift.",
            20, 130, 75, 80,
            "A true song tells an emotional story — build tension in the verse and soar in the chorus!",
            None,
        ),
        (
            24, 6, "Concert Grove Stage", "Grand Concert Performance Showcase",
            "Full Acoustic Guitar Concert Recital on the Forest Stage",
            "Uniting clean chord transitions, strumming dynamics, arpeggios, and melodic fills",
            "Deliver a complete Act II acoustic recital performance at 80 BPM",
            ("Speeding up during exciting chorus sections", "Anchor your foot tap to the pulse so tempo stays steady from intro to finale"),
            ("Tensing fretting hand over a full 2-minute performance", "Micro-relax left hand during open-string transitions between phrases"),
            "Act II Concert Showcase demonstration combining rhythm strumming and pentatonic fills.",
            25, 220, 80, 88,
            "Act II Sovereign Showcase! Step onto the forest stage and play with total musical confidence!",
            None,
        ),
        # Act III: Advanced (gg_25..gg_36)
        (
            25, 7, "Barre Summit", "Movable E-Shape & A-Shape Barre Chord Navigation Up the Neck",
            "Index Finger Side-Edge Clamping & CAGED Fretboard Shifting",
            "Rolling the index finger slightly onto its bony outer edge to clamp full 6-string E-shape and 5-string A-shape barres",
            "Play clean F, G, Bb, and C barre chord progressions across frets 1-8 with zero muted strings",
            ("Pressing with the soft center pad of the index finger causing buzz on B/G strings", "Roll the index finger slightly toward the nut so its firmer bony edge seals every string"),
            ("Clamping with thumb strength alone until hand cramps", "Use gentle right-arm body leverage pulling the neck slightly into relaxed fingers"),
            "6-string diagnostic sweep for E-shape F Major and A-shape Bb Major barre voicings.",
            20, 140, 72, 82,
            "Welcome to Act III! Master movable E and A barres and every major/minor chord on the neck is yours!",
            None,
        ),
        (
            26, 7, "Barre Summit", "Precision Alternate Picking & String-Skipping Agility",
            "Minimal Pick Travel, Pick Slanting & Clean Cross-String Runs",
            "Economical wrist-driven down-up picking with upward/downward escape angles across non-adjacent strings",
            "Execute 16th-note alternate picking patterns and string-skipping arpeggio drills at 84 BPM",
            ("Making huge elbow swings between strings", "Keep pick excursions under 4 mm with pivot centered in the wrist"),
            ("Catching the pick between strings during string skips", "Angle the pick slightly to clear the intermediate string cleanly"),
            "Metronome-synced alternate picking and string-skipping clarity study at 84 BPM.",
            18, 145, 84, 84,
            "Speed comes from tiny, effortless movements — let your wrist glide cleanly across skipped strings!",
            None,
        ),
        (
            27, 7, "Barre Summit", "Expressive Legato — Hammer-Ons, Pull-Offs & Slides in Musical Phrases",
            "Fluid Vocal-Style Articulation Without Re-Picking Every Note",
            "Snapping hammer-ons from knuckle height, plucking downward on pull-offs, and maintaining pressure on slides",
            "Play connected hammer-on, pull-off, and slide phrasing licks across strings 1-3 at 80 BPM",
            ("Lifting straight up on pull-offs so the second note sounds faint", "Flick slightly downward toward the floor on pull-offs to pluck the lower note cleanly"),
            ("Landing slides short or sharp of the target fret", "Lock your eyes on the destination fret BEFORE beginning the slide"),
            "Vocal-style legato phrase showcase combining hammer-ons, pull-offs, and 2-fret slides.",
            18, 145, 80, 84,
            "Legato turns plucked strings into a singing human voice!",
            None,
        ),
        (
            28, 7, "Barre Summit", "Boss — Fingerstyle Travis Picking & Alternating Thumb Independence",
            "Syncopated Melodic Lines Over Unwavering Alternating Bass",
            "Independent steady alternating thumb bass (strings 6-4 / 5-4) beneath syncopated I-M melody notes",
            "Perform a 16-bar Travis picking etude over C-G-Am-F at 84 BPM without thumb hesitation",
            ("Letting the thumb pause whenever index or middle fingers pinch off-beat", "Drill the alternating bass thumb on autopilot before layering single melody notes"),
            ("Drowning the melody under loud bass plucks", "Lightly palm-mute the bass strings with the heel of your hand for warm contrast"),
            "Classic Travis picking polyphonic demo showcasing steady alternating bass and bright treble melody.",
            24, 210, 84, 86,
            "Travis Picking Boss! Split your right hand into an entire bass player and lead guitarist at once!",
            None,
        ),
        (
            29, 8, "Lead Horizon", "Pentatonic & Blues Scale Box Connections Across the Fretboard",
            "Linking Positions 1, 2 & 3 with the Expressive Flat-5 Blue Note",
            "Diagonal slide connectors bridging Pentatonic Boxes 1-3 plus b5 blues passing tones",
            "Solo fluidly from fret 5 to fret 12 linking Pentatonic/Blues positions over an A minor groove",
            ("Staying trapped vertically inside Box 1", "Practice 2-string horizontal slides connecting Box 1 -> Box 2 -> Box 3"),
            ("Landing and sitting on the tense b5 blue note", "Treat b5 as a spicy passing tone resolving swiftly to the 4th or 5th"),
            "Horizontal fretboard map connecting A Blues Boxes 1-3 across an octave-and-a-half.",
            20, 150, 84, 84,
            "Break out of Box 1! Diagonal connectors open the entire upper neck for expressive solos.",
            None,
        ),
        (
            30, 8, "Lead Horizon", "Pitch-Accurate String Bending & Controlled Finger Vibrato",
            "Multi-Finger Assisted Whole-Step Bends & Wrist-Pivot Vibrato",
            "Reinforcing ring finger bends with fingers 1-2 behind it and rotating the wrist like turning a key for vibrato",
            "Execute pitch-accurate half-step and whole-step bends into controlled vibrato on strings 2 and 3",
            ("Pushing bends with finger strength alone and falling flat", "Anchor thumb over the neck edge and twist the forearm to lift the string cleanly to target pitch"),
            ("Shaking vibrato nervously too fast and uneven", "Pulse vibrato rhythmically in eighth notes or triplets against the backing track"),
            "Target-pitch reference comparison checking unbent reference note vs full whole-step bend + vibrato.",
            20, 155, 76, 85,
            "Play the target pitch first, hear it in your ear, then bend right into its exact sweet spot!",
            None,
        ),
        (
            31, 8, "Lead Horizon", "Syncopated Funk & Percussion Palm-Muting Grooves",
            "16th-Note Scratch Chops, Left-Hand Ghost Mutes & Pocket Discipline",
            "Unstoppable 16th-note right-hand pendulum alternating pressed chord stabs with muted 'chicka' scratches",
            "Lock in a 16-bar syncopated 16th-note funk groove in E9 / Am7 at 92 BPM",
            ("Stopping the strumming wrist between accented stabs", "Keep steady 1-e-and-a wrist strokes continuously, releasing left-hand pressure for ghost chops"),
            ("Ringing natural harmonics during muted scratches", "Lay at least two fretting fingers lightly across strings to deaden overtones completely"),
            "Tight 16th-note funk pocket demo demonstrating crisp stabs and percussive ghost scratches.",
            20, 155, 92, 84,
            "Funk lives in the 16th-note pocket — your left hand turns chords on and off like a percussionist!",
            None,
        ),
        (
            32, 8, "Lead Horizon", "Boss — Modal Soloing & Improvisation (Dorian & Mixolydian Melodies)",
            "Highlighting Characteristic Modal Color Tones Over Backing Vamps",
            "Targeting the bright natural 6th in A Dorian (F#) and soulful flat-7th in G Mixolydian (F)",
            "Improvise contrasting 8-bar Dorian and 8-bar Mixolydian solos highlighting modal guide tones",
            ("Playing generic minor pentatonic without ever sounding the modal color note", "Land deliberately on the Dorian natural 6th or Mixolydian b7 on strong beats"),
            ("Over-playing without rhythmic motif development", "Repeat a short 3-note rhythmic motif and vary its ending across the modal vamp"),
            "Dual-mode backing track showcase contrasting A Dorian (Am7-D7) and G Mixolydian (G7-F) phrasing.",
            24, 220, 88, 86,
            "Modal Soloing Boss! Paint vivid harmonic colors using Dorian and Mixolydian guide tones!",
            None,
        ),
        (
            33, 9, "Woodland Amphitheater", "Extended Harmony — Major 7th, Minor 7th & Add9 Voicings",
            "Lush Contemporary Voicings for Acoustic & Jazz Arrangements",
            "Voicing Cmaj7, Am7, Dm9, G13, and Cadd9 shapes with smooth upper-voice melody motion",
            "Play an 8-bar lush extended-chord progression smoothly with fingerstyle or brushed strums",
            ("Muting open add9 or maj7 color tones by crowding fingers", "Curve fingertips steeply so open and extended color strings shimmer clearly"),
            ("Strumming extended voicings aggressively like power chords", "Use nuanced thumb sweeps or light pick dynamics to let close intervals breathe"),
            "Extended chord color comparison contrasting standard triads against Maj7, Min7, and Add9 voicings.",
            20, 165, 76, 84,
            "Enter Woodland Amphitheater! Extended 7th and 9th voicings bathe your guitar in rich modern color.",
            None,
        ),
        (
            34, 9, "Woodland Amphitheater", "Solo Chord-Melody Arrangement & Polyphonic Fingerpicking",
            "Carrying Bass, Inner Harmony & Top-String Melody Simultaneously",
            "Arranging melody notes on strings 1-2 directly on top of movable chord grips and bass roots",
            "Perform a 16-bar solo chord-melody piece projecting the top melody over sustained harmony",
            ("Letting inner chord tones mask the melody line", "Pluck melody strings with slightly firmer rest-stroke/ring-finger projection"),
            ("Dropping bass resonance prematurely during melody shifts", "Sustain bass notes across the full beat while treble fingers shift independently"),
            "Solo polyphonic chord-melody demonstration separating bass line, inner chords, and singing top line.",
            22, 175, 74, 85,
            "Become a one-person ensemble — bass, harmony, and melody woven seamlessly on six strings!",
            None,
        ),
        (
            35, 9, "Woodland Amphitheater", "Full-Song Concert Dynamics, Tone Shaping & Stage Endurance",
            "Pick-Position Tone Palette (Sul Ponticello to Sul Tasto) & Stamina",
            "Shaping timbre from warm soundhole resonance to crisp bridge bite while sustaining relaxed endurance",
            "Rehearse a complete 3-minute multi-technique showcase balancing fingerstyle, barre chords, and lead",
            ("Holding fretting hand tension throughout long songs", "Build micro-release breaths on open transitions to keep forearm stamina high"),
            ("Playing in one unchanging right-hand spot", "Move right hand toward the fingerboard for warm verses and near the bridge for energetic peaks"),
            "Acoustic timbre demonstration illustrating soundhole warmth vs bridge brilliance across song sections.",
            22, 185, 86, 86,
            "Great guitarists sculpt tone right from their fingers — command every dynamic shade with ease!",
            None,
        ),
        (
            36, 9, "Woodland Amphitheater", "Final Guitar Mastery Assessment & Woodland Concert Showcase",
            "Capstone Acoustic & Lead Virtuoso Recital Across Acts I-III",
            "Demonstrating barre fluency, Travis fingerpicking, expressive bends, modal improvisation, and stage artistry",
            "Perform the capstone Woodland Concert Showcase evaluation uniting rhythm, fingerstyle, and soloing",
            ("Rushing tempo transitions between fingerstyle and strummed sections", "Internalize the shared quarter-note pulse across every textural switch"),
            ("Forgetting dynamic contrast in the grand finale", "Shape a compelling arc from intimate fingerstyle intro to resonant climactic resolution"),
            "Capstone Guitar Grove Concert Showcase uniting chord-melody, barre rhythm, and expressive soloing.",
            30, 350, 90, 90,
            "The Woodland Amphitheater erupts in applause! Deliver your capstone performance as a VIBEX Guitarist!",
            None,
        ),
    ]
    return [
        _build_lesson_record(
            slug=f"gg_{num:02d}",
            instrument_slug="guitar",
            lesson_number=num,
            region_number=reg_num,
            region_name=reg_name,
            title=title,
            subtitle=sub,
            concept=concept,
            practice_target=target,
            mistake_pair_1=m1,
            mistake_pair_2=m2,
            demo_cue=demo,
            duration_minutes=dur,
            xp_reward=xp,
            target_bpm=bpm,
            passing_accuracy=acc,
            mentor_dialogue=dial,
            video_url=vurl,
        )
        for (num, reg_num, reg_name, title, sub, concept, target, m1, m2, demo, dur, xp, bpm, acc, dial, vurl) in raw
    ]


def _build_violin_lessons() -> List[Dict[str, Any]]:
    raw: List[Tuple[Any, ...]] = [
        # Act I: Beginner (vv_01..vv_12)
        (
            1, 1, "Resonant Foothills", "Anatomy of the Violin & Horsehair Bow",
            "Scroll, Pegs, Fingerboard, F-Holes, Bridge & Frog",
            "Acoustic spruce/maple body resonance, soundpost transmission, and rosined horsehair friction",
            "Identify every violin and bow component and inspect proper bow hair tension",
            ("Touching the rosined horsehair with oily fingers", "Handle the bow strictly by the wooden frog and stick"),
            ("Over-tightening the bow screw until the stick bends outward", "Tighten only until a pencil width fits between stick and hair at the middle"),
            "Interactive violin & bow anatomy guide with open-string resonance demonstration.",
            10, 50, 60, 70,
            "Welcome to Violin Valley. I am Echo. Let us honor the craftsmanship of violin and bow.",
        ),
        (
            2, 1, "Resonant Foothills", "Collarbone Balance & Instrument Hold",
            "Supporting the Violin Without Hands",
            "Resting the violin gently along the left collarbone with relaxed jaw weight and neutral neck",
            "Maintain steady 10-second hands-free violin balance with relaxed shoulders",
            ("Hunching the left shoulder upward to clamp the violin", "Use a properly fitted shoulder rest and let head weight rest effortlessly"),
            ("Letting the scroll droop downward toward the floor", "Keep the scroll level at eye-line height so the bow stays naturally on the string"),
            "Ergonomic posture alignment cue demonstrating weightless collarbone equilibrium.",
            10, 60, 60, 70,
            "The violin rests upon your collarbone like a calm bird — zero neck clamping, zero raised shoulder.",
        ),
        (
            3, 1, "Resonant Foothills", "The Master Bow Hold",
            "Curved Pinky, Flexible Thumb & Natural Finger Pronation",
            "Bent thumb under the frog stick, draped middle fingers, curved pinky perched atop the stick",
            "Perform silent bow hold checks, finger push-ups, and windshield-wiper balance drills",
            ("Locking the pinky straight and rigid on the stick", "Curve the pinky tip gently atop the stick like a coiled spring"),
            ("Jamming the thumb knuckle straight inward", "Bend the thumb outward gently so it cushions softly against the frog leather"),
            "Bow hold balance drill demonstrating curved pinky springiness and index pronation.",
            12, 70, 60, 75,
            "Think of your bow hand as a supple shock absorber — curved thumb, draped fingers, round pinky.",
        ),
        (
            4, 1, "Resonant Foothills", "Silent Bow Balance on the Shoulder",
            "The 3-Point Balance Test for Confident Playing",
            "Uniting upright spinal poise, collarbone instrument support, and balanced silent bow placement",
            "Complete a 30-second continuous silent posture and bow-balance evaluation",
            ("Collapsing posture when raising the bow arm", "Breathe deeply and verify level shoulders before setting the bow on the string"),
            ("Gripping the violin neck tightly with the left thumb", "Tap the left thumb gently to prove the collarbone carries the violin's weight"),
            "Silent 3-point posture readiness routine preparing cleanly for first bowed tone.",
            15, 100, 60, 85,
            "Boss Challenge! Demonstrate serene, tension-free posture and poised bow balance!",
        ),
        (
            5, 2, "Sound Highway Basin", "The Four Open Strings: G - D - A - E",
            "From Deep Warmth (G3) to Brilliant Treble (E5)",
            "Perfect-fifth tuning across G3 (196 Hz), D4 (293.7 Hz), A4 (440 Hz), and E5 (659.3 Hz)",
            "Explore all four open strings via clean pizzicato and match each pitch by ear",
            ("Plucking over the rosined bow area", "Anchor thumb against the side of the fingerboard and pluck cleanly over the fingerboard"),
            ("Confusing string order from low to high", "Memorize G-D-A-E from thickest left string to thinnest right string"),
            "Four open-string acoustic resonance references (G3, D4, A4, E5) with tuning cents display.",
            12, 70, 60, 75,
            "Pluck each open string softly and listen to its rich, ringing voice across the valley.",
        ),
        (
            6, 2, "Sound Highway Basin", "Drawing the Bow: The Sound Highway",
            "Keeping the Bow Parallel to the Bridge Between Frog & Tip",
            "Drawing straight along the Sound Highway halfway between bridge and fingerboard",
            "Draw long, pure 4-beat down-bows and up-bows on open D and A strings",
            ("Swinging the elbow backward so the bow angles crookedly", "Open the forearm forward past the middle to track parallel to the bridge"),
            ("Pressing hard with stiff shoulders creating scratchy crunch", "Let natural arm weight sink gently into the string with steady bow speed"),
            "Open D and A string tone model contrasting straight Sound Highway resonance vs crooked hiss.",
            14, 80, 60, 75,
            "Draw your bow straight like a train gliding along parallel steel tracks.",
        ),
        (
            7, 2, "Sound Highway Basin", "Whole Bows vs Half Bows (Détaché)",
            "Forearm Hinges at the Elbow for Smooth Weight Distribution",
            "Upper-half détaché strokes driven from the elbow hinge vs smooth whole-bow arm coordination",
            "Alternate 4-beat whole bows with crisp 1-beat middle-to-tip détaché strokes",
            ("Running out of bow hair on beat 2 of a 4-beat note", "Divide the bow visually into 4 equal quarters and pace travel evenly"),
            ("Stopping harshly with bow crunch between direction changes", "Allow the wrist and fingers to flex subtly through every bow turn"),
            "Bow-division rhythmic study alternating sustained whole bows and nimble half-bow détaché.",
            14, 80, 60, 80,
            "Swing your forearm smoothly from the elbow hinge while keeping tone warm from frog to tip.",
        ),
        (
            8, 2, "Sound Highway Basin", "String Crossing Levels with the Right Elbow",
            "Adjusting Bow Plane Between G, D, A, and E Strings",
            "Each string lives at a distinct right-elbow elevation plane from high G down to low E",
            "Perform a 4-string open crossing etude at 60 BPM with zero accidental double-string scrapes",
            ("Rolling only the wrist while leaving the elbow frozen", "Raise and lower the entire right arm unit smoothly to match each string plane"),
            ("Scraping adjacent strings during quick crossings", "Anticipate the next string level right before the bow changes direction"),
            "Four-plane string-crossing etude demonstrating clean G-D-A-E-A-D-G elevation transitions.",
            18, 120, 60, 85,
            "Open String Purity Boss! Glide silently between all four string planes with crystalline tone!",
        ),
        (
            9, 3, "Fingerboard Pines", "Left-Hand Frame & Straight Wrist",
            "The Magic Tunnel Under the Neck & Soft Thumb Contact",
            "Neutral straight left wrist with an open tunnel beneath the neck — avoiding the collapsed pancake wrist",
            "Hold aligned left-hand frame in first position while silently tapping fingers 1-2-3-4",
            ("Collapsing the left wrist inward against the violin neck (waiter's tray)", "Keep the back of the hand aligned seamlessly in a straight line with the forearm"),
            ("Gripping the neck tightly between thumb and index base", "Leave a small breathing gap beneath the neck so fingertips drop freely from above"),
            "First-position left-hand alignment visual paired with silent fingertip drop drill.",
            12, 70, 60, 75,
            "Keep your left wrist straight as a pine trunk, leaving a gentle open tunnel beneath the neck.",
        ),
        (
            10, 3, "Fingerboard Pines", "First Finger Placement (E on D, B on A)",
            "Curved Fingertip Drop One Whole Step Above Nut",
            "Dropping finger 1 cleanly from the base knuckle one whole step above open string",
            "Play clean alternating open-to-1st-finger long tones on D (D-E) and A (A-B) strings",
            ("Placing finger 1 too flat near the nut", "Listen for sympathetic ring on E (D string) ringing subtly with the open E string"),
            ("Flattening the fingertip pad across two strings", "Stand finger 1 curved cleanly on its inner corner pad"),
            "Intonation pitch-matching drill checking E4 (329.6 Hz) on D string against open E resonance.",
            14, 80, 60, 75,
            "When E on your D string is dead-center in tune, the open E string whispers back in harmony!",
        ),
        (
            11, 3, "Fingerboard Pines", "The High-2 Finger Pattern (Major Second)",
            "F# on D String and C# on A String",
            "Leaving a full whole-step gap between fingers 1 and 2 to sound bright Major 3rds (F# and C#)",
            "Play open-1-High2 melodic steps cleanly across both D and A strings",
            ("Letting finger 2 drift flat next to finger 1 (F natural)", "Stretch a clear finger-width gap between 1 and 2 for luminous F# and C#"),
            ("Lifting finger 1 off when placing finger 2", "Keep finger 1 anchored down as an intonation reference frame"),
            "Major-tetrachord pitch demo contrasting F# (high-2) brightness against open D drone.",
            15, 90, 60, 80,
            "Leave clear whole-step space between fingers 1 and 2 to unlock bright major intonation!",
        ),
        (
            12, 3, "Fingerboard Pines", "First Position Intonation & Sympathetic Ring",
            "Matching Natural String Harmonics",
            "Micro-adjusting fingertip placement within ±10 cents by listening to sympathetic string overtones",
            "Pass the First Position Intonation Gauntlet across D and A strings at 60 BPM",
            ("Ignoring slightly flat or sharp pitches without adjusting", "Freeze the bow and roll the fingertip millimeter by millimeter until the violin rings"),
            ("Pressing fingers down with excessive tension", "Use only enough fingertip weight to contact the fingerboard cleanly"),
            "Real-time pitch-ringing evaluation drill checking D-E-F# and A-B-C# against pure cents targets.",
            18, 140, 60, 85,
            "Intonation Sphinx Boss! Listen deeply and make every stopped note shimmer in sympathetic ring!",
        ),
        # Act II: Intermediate (vv_13..vv_24)
        (
            13, 4, "Cantabile Cascades", "Third Finger Placement (G on D, D on A)",
            "Half-Step Neighbor Snuggling Against Finger 2",
            "Snuggling finger 3 right against high-2 for the pure 4th (G on D rings with open G; D on A rings with open D)",
            "Play clean 0-1-2-3 ascending and descending tetrachords on D and A strings",
            ("Leaving a wide gap between fingers 2 and 3 making G sharp", "Let fingers 2 and 3 physically touch side-by-side for true half-step accuracy"),
            ("Dropping the left elbow inward making finger 3 reach short", "Swing the left elbow slightly inward under the violin to bring finger 3 effortlessly over the string"),
            "Sympathetic resonance check pairing 3rd-finger G4 on D string with open G3 octave ring.",
            14, 80, 60, 80,
            "Notice how finger 3 snuggles right against finger 2 — and rings directly with your open G string!",
        ),
        (
            14, 4, "Cantabile Cascades", "The One-Octave D Major Scale",
            "D - E - F# - G - A - B - C# - D Across D and A Strings",
            "Identical 0-1-High2-3 finger geometry mirrored across D and A strings for a pure one-octave scale",
            "Play one-octave D Major scale ascending and descending with steady whole bows at 60 BPM",
            ("Leaving fingers lifted on the descending D-to-A string crossing", "Set fingers 1-2-3 down as a ready block when crossing from open A back to 3rd finger G"),
            ("Uneven tone volume between open strings and stopped fingers", "Match bow speed and gentle weight so open A blends seamlessly with stopped G"),
            "Complete D Major octave playback demonstrating mirrored tetrachords and smooth A-string crossing.",
            16, 90, 60, 80,
            "Behold violin's golden symmetry: the exact finger shape on D mirrors identically on A!",
        ),
        (
            15, 4, "Cantabile Cascades", "D Major Arpeggio (D - F# - A - D)",
            "Skipping Strings & Finger Independence",
            "Landing non-adjacent triad tones (0-2 on D, 0-3 on A) cleanly without stepwise stepping stones",
            "Play one-octave D Major tonic arpeggio ascending and descending at 65 BPM",
            ("Hunting for F# or high D by sliding audibly", "Maintain a consistent first-position hand frame so fingers drop straight onto targets"),
            ("Hitting the open D string while crossing directly to A", "Pivot right elbow cleanly onto the A string plane before initiating the up-bow"),
            "D Major triad arpeggio intonation reference verifying pure 3rd and 5th intervals.",
            16, 90, 65, 80,
            "Leap across the tonic triad with ringing clarity and poised string-crossing angles!",
        ),
        (
            16, 4, "Cantabile Cascades", "French Folk Song Melody",
            "Expressive Singing Tone in 3/4 Time",
            "Combining full-bow cantabile legato, clean 3/4 meter phrasing, and accurate D Major intonation",
            "Perform the complete French Folk Song in 3/4 time at 68 BPM",
            ("Rushing dotted half notes at phrase endings", "Sustain slow, even bow travel across all 3 beats of every long note"),
            ("Cutting off tone abruptly during string crossings", "Connect the elbow pivot smoothly so phrases sing without gaps"),
            "Cantabile 3/4 violin rendition of French Folk Song demonstrating lyrical bow pacing.",
            20, 160, 68, 85,
            "One-Octave Cantabile Boss! Sing the French Folk Song with warm, flowing 3/4 tone!",
        ),
        (
            17, 5, "Twilight Hollow", "Fourth Finger Pinky Reach & Tone Unison",
            "Pinky Matches Next Open String Pitch (A on D, E on A)",
            "Curved pinky extension matching open-string pitch in unison to preserve unified warm timbre",
            "Check 4th-finger unison pitch against open A and open E strings, then play scale with 4th finger",
            ("Flattening the pinky so it collapses flat and plays low", "Rotate left elbow subtly under the instrument so pinky arches tall from above"),
            ("Pulling fingers 1-3 off the fingerboard to reach finger 4", "Keep fingers 1-3 poised over the string for stable hand frame"),
            "Unison intonation test comparing 4th-finger A4 on D string directly against open A4.",
            15, 90, 60, 80,
            "The 4th finger unlocks seamless tone color without abrupt open-string timbre shifts!",
        ),
        (
            18, 5, "Twilight Hollow", "Slurred Bowing (Two Notes Per Bow Stroke)",
            "Legato Finger Lifting During Continuous Bow Travel",
            "Articulating left-hand fingers crisply while maintaining uninterrupted, steady right-hand bow speed",
            "Play D Major scale in 2-note and 4-note slurs with even bow distribution at 65 BPM",
            ("Jerking the bow speed every time a left finger changes", "Decouple hands: let the bow glide like a calm river while left fingers tap cleanly"),
            ("Spending 80% of the bow on the first slurred note", "Plan half-bow per note on 2-note slurs so both pitches sound equally full"),
            "Slurred scale demonstration comparing separate détaché vs seamless 2-note and 4-note slurs.",
            16, 90, 65, 80,
            "Keep your bow flowing like moonlight on water while your left fingers articulate like raindrops!",
        ),
        (
            19, 5, "Twilight Hollow", "Staccato & Martelé Articulations",
            "Pinched Finger Pressure Release for Crisp Bites",
            "Index-finger micro-bite into the string followed by immediate fast bow release and clean stop",
            "Execute crisp martelé and hooked staccato strokes on the A string at 70 BPM",
            ("Continuing to press hard after the initial bite, creating gritty tone", "Release index pressure immediately upon launching the stroke so the note rings"),
            ("Letting the bow bounce uncontrollably off the string", "Keep bow hair firmly seated on the string during stops before the next bite"),
            "Articulation showcase contrasting smooth legato against crisp martelé bites.",
            16, 100, 70, 80,
            "Pinch gently with your index finger, launch cleanly, and let the violin ring!",
        ),
        (
            20, 5, "Twilight Hollow", "May Song Recital with Mixed Bowings",
            "Combining Slurs, Staccato & Dynamic Contrasts",
            "Synthesizing slurs, crisp staccato, dotted rhythms, and 4th-finger reaches in concert repertoire",
            "Perform the full May Song recital with crisp bow division at 72 BPM",
            ("Blurring dotted-quarter / eighth-note rhythms into even notes", "Reserve swift bow recovery on the short eighth note to stay balanced"),
            ("Forgetting dynamic contrast between repeated phrases", "Play the echo phrase softer near the fingerboard for musical charm"),
            "Expressive May Song recital demo highlighting crisp mixed articulations and dynamic phrasing.",
            20, 180, 72, 85,
            "Expressive Bow Control Boss! Bring May Song to life with crisp bowings and lyrical phrasing!",
        ),
        (
            21, 6, "Symphony Summit", "Dynamic Bow Speed Control (Piano vs Forte)",
            "Sound Highway Lanes, Weight, and Bow Speed Ratio",
            "Coordinating contact point (closer to bridge for forte, near fingerboard for piano) with speed and weight",
            "Execute 4-beat crescendo and decrescendo swells on open strings and D Major scale",
            ("Pressing heavily near the fingerboard causing choked tone", "Move contact point smoothly toward the bridge as weight increases for forte"),
            ("Losing tone core during soft piano passages", "Maintain steady bow straightness and lighter contact over the fingerboard edge"),
            "Dynamic spectrum demonstration sweeping smoothly from whisper piano (pp) to resonant forte (ff).",
            16, 100, 60, 80,
            "Learn to whisper like alpine mist and soar like a symphonic waterfall through bow physics!",
        ),
        (
            22, 6, "Symphony Summit", "Introduction to Gentle Wrist Vibrato",
            "The Warm Oscillation of Pitch Below Note Center",
            "Relaxed backward-and-return fingertip rocking driven by supple wrist hinge with zero neck squeeze",
            "Practice slow rhythmic wrist-rocking vibrato pulses (2, 3, 4 rocks per beat) on fingers 2 and 3",
            ("Oscillating sharp above the true note pitch", "Rock gently backward toward the scroll and return strictly to dead-center pitch"),
            ("Locking the wrist and shaking the entire violin", "Keep the thumb light and stabilize the violin calmly on the collarbone"),
            "Metronome-paced vibrato progression demonstrating 2-pulse, 4-pulse, and continuous warm vibrato.",
            18, 110, 60, 80,
            "Vibrato is the living heartbeat of violin tone — rock gently backward with complete ease.",
        ),
        (
            23, 6, "Symphony Summit", "Ode to Joy Concert Arrangement",
            "Symphonic Masterpiece with Full Expression",
            "Sustained cantabile phrasing, dynamic shaping, and expressive vibrato coloring on Beethoven's theme",
            "Perform the complete Ode to Joy concert violin arrangement at 75 BPM",
            ("Playing all 16 bars at uniform mezzo-forte", "Shape each phrase with subtle crescendos and tapered cadences"),
            ("Breaking bow continuity on repeat bar transitions", "Plan down-bow retakes cleanly so strong beats land naturally down-bow"),
            "Symphonic Ode to Joy violin performance showcasing warm vibrato and noble dynamic arcs.",
            20, 130, 75, 80,
            "Draw noble, singing phrases worthy of Beethoven's symphonic anthem!",
        ),
        (
            24, 6, "Symphony Summit", "Solo Concerto Performance Showcase",
            "The Grand Symphonic Recital in the Alpine Hall",
            "Uniting pure first-position intonation, mixed bowings, dynamic control, and expressive poise",
            "Deliver the complete Act II solo violin recital performance at 80 BPM",
            ("Tensing the bow arm during fast passages", "Reset shoulder and wrist softness at every phrase breath"),
            ("Cutting the final note short before resonance decays", "Float the bow gracefully off the string allowing the alpine hall ring to bloom"),
            "Act II Philharmonic Soloist demonstration uniting dynamic phrasing and warm tone.",
            25, 220, 80, 88,
            "Act II Solo Showcase! Let your violin's singing tone soar across the entire alpine valley!",
        ),
        # Act III: Advanced (vv_25..vv_36)
        (
            25, 7, "Third-Position Ridge", "Shifting Cleanly into Third Position & Guide-Finger Intonation",
            "Relaxed Thumb-Hand Unit Shift & Inaudible Guide-Finger Glides",
            "Shifting thumb and hand together as one relaxed unit from 1st to 3rd position (finger 1 lands on D/A)",
            "Execute clean 1st-to-3rd position shifts on D and A strings checking unison resonance",
            ("Leaving the thumb behind in 1st position while fingers stretch up", "Carry the thumb effortlessly alongside finger 1 as a unified frame"),
            ("Pressing hard during the shift creating heavy audible scoops", "Lighten fingertip pressure to harmonic weight during travel, then settle cleanly"),
            "Third-position shift pitch verification matching 3rd-position 1st finger against open-string ring.",
            20, 140, 68, 82,
            "Welcome to Act III! Glide lightly up the fingerboard to unlock the violin's radiant upper register.",
        ),
        (
            26, 7, "Third-Position Ridge", "Warm Wrist & Arm Vibrato Mechanics and Speed Control",
            "Continuous Connected Vibrato Across Finger Transitions",
            "Modulating vibrato width and speed between intimate wrist shimmer and broad arm resonance",
            "Sustain continuous connected vibrato seamlessly across fingers 1-2-3-4 in 1st and 3rd positions",
            ("Stopping vibrato whenever changing fingers", "Keep the oscillation pulse flowing across fingertip handoffs"),
            ("Using identical fast vibrato on both quiet and passionate passages", "Match slower, narrower vibrato to piano tones and richer width to forte peaks"),
            "Expressive vibrato color study demonstrating narrow/slow vs lush/vibrant sustained tones.",
            20, 145, 72, 84,
            "Sculpt emotional color by tailoring vibrato speed and width to every phrase!",
        ),
        (
            27, 7, "Third-Position Ridge", "Crisp Martelé & Accented Détaché Bow Articulation",
            "Clean Konsonant Attack & High-Velocity Bow Release",
            "Preparing silent index-finger pronation catch before explosive clean upper-half martelé release",
            "Perform upper-half martelé and accented détaché etudes across D, A, and E strings at 84 BPM",
            ("Crushing the string throughout the stroke", "Use instant catch-and-release so 90% of the stroke vibrates freely"),
            ("Drifting crooked near the tip", "Extend the right wrist slightly near the tip to stay dead-parallel to the bridge"),
            "Articulated martelé etude study highlighting crisp consonant starts and ringing tails.",
            18, 145, 84, 84,
            "Give each martelé stroke a sparkling diamond edge followed by pure ringing resonance!",
        ),
        (
            28, 7, "Third-Position Ridge", "Boss — Off-the-String Spiccato Bounce & Balance-Point Mastery",
            "Controlled Elastic Bounce at the Bow's Natural Balance Point",
            "Finding the lower-middle balance point where stick elasticity rebounds naturally in shallow U-arcs",
            "Execute continuous 16-bar spiccato scales and arpeggio bounces at 96 BPM",
            ("Forcing the bow up and down with a stiff arm", "Drop gently near the balance point and let the stick's natural camber rebound"),
            ("Bouncing too high vertically producing percussive thumps", "Trace tiny horizontal brush arcs across the string for crisp pitched sparkle"),
            "Off-the-string spiccato balance-point drill demonstrating crisp, airy Classical articulation.",
            24, 210, 96, 86,
            "Spiccato Boss! Trust the bow's natural spring and let every note dance off the string!",
        ),
        (
            29, 8, "Conservatory Cliffs", "Resonant Double Stops — Open-String Drones & Thirds/Sixths",
            "Dual-String Bow Plane Balance & Pure Harmonic Intonation",
            "Balancing bow weight evenly across two adjacent strings simultaneously to tune pure 3rds, 6ths, and octaves",
            "Play sustained open-string drone scales and fingered 3rd/6th double stops cleanly at 64 BPM",
            ("Pressing heavily to force both strings to speak", "Find the exact intermediate elbow plane so gentle bow weight engages both strings equally"),
            ("Tuning double stops visually instead of acoustically", "Listen for beating waves to disappear until clean combination tones lock in"),
            "Double-stop harmonic resonance demo comparing out-of-tune beating vs pure locked 3rds and 6ths.",
            20, 150, 64, 84,
            "Two strings singing in pure harmony turn your solo violin into a chamber ensemble!",
        ),
        (
            30, 8, "Conservatory Cliffs", "Two-Octave Major & Minor Scales with Position Shifts (G, A & Bb Major)",
            "Fluid Scale Architecture Across 1st & 3rd Positions",
            "Seamless ascending/descending shift choreography across two full octaves in G, A, and Bb Major",
            "Perform two-octave G Major, A Major, and Bb Major scales in detaché and 4-note slurs at 80 BPM",
            ("Squeezing pitch sharp on high E-string 3rd-position notes", "Remember finger spacing narrows progressively higher up the fingerboard"),
            ("Accenting the shift note with a sudden bow surge", "Slow the bow imperceptibly during the left-hand shift for seamless elegance"),
            "Two-octave scale reference model highlighting 3rd-position finger spacing in G, A, and Bb Major.",
            20, 155, 80, 84,
            "Two-octave fluency unlocks the entire classical concerto and orchestral repertoire!",
        ),
        (
            31, 8, "Conservatory Cliffs", "Expressive Bow-Speed, Weight & Sounding-Point Dynamics (pp to ff)",
            "Mastering the Five Kreutzer Sounding Lanes From Sul Tasto to Sul Ponticello",
            "Navigating exact combinations of bow lane, speed, and arm weight to project effortless pp through ff",
            "Perform dynamic terraced and hair-pin studies spanning pp, mp, mf, f, and ff on one bow stroke",
            ("Running out of bow mid-crescendo", "Start piano slowly near the fingerboard, accelerating smoothly toward the bridge for forte"),
            ("Breaking tone into whistles on E-string forte", "Keep hair flat and close to the bridge with focused arm weight"),
            "Five-lane sounding-point tone study showing dramatic color shifts from sul tasto to fortissimo.",
            20, 155, 72, 85,
            "Command all five sounding lanes and paint every orchestral color from a single horsehair ribbon!",
        ),
        (
            32, 8, "Conservatory Cliffs", "Boss — Baroque & Classical Concert Etude (Vivaldi / Wohlfahrt Study)",
            "Sustained Technical Fluency, Position Shifts & Crisp Articulation",
            "Uniting 3rd-position shifts, mixed slurs/détaché, and energetic Baroque rhythmic drive",
            "Perform a complete 24-bar Vivaldi/Wohlfahrt-style concert etude at 92 BPM",
            ("Losing rhythmic steadiness during string-crossing 16th-note runs", "Anchor downbeats subtly with crisp bow distribution and relaxed elbow tracking"),
            ("Letting intonation drift during repeated sequence passages", "Check open-string anchor pitches at the start of every sequential bar"),
            "Baroque concert etude performance showcase demonstrating crisp articulation and shifting agility.",
            24, 220, 92, 86,
            "Concert Etude Boss! Deliver Vivaldi's brilliance with razor-sharp rhythm and luminous tone!",
        ),
        (
            33, 9, "Alpine Conservatory Hall", "String Crossings & Broken Arpeggio Bariolage Fluency",
            "Fluid Wrist-Driven Wave Motion Across Three & Four Strings",
            "Executing shimmering Baroque bariolage (alternating stopped and open unison/triad strings) smoothly",
            "Play continuous 16th-note 3-string and 4-string bariolage arpeggios at 88 BPM",
            ("Whipping the whole upper arm awkwardly on rapid string crossings", "Keep the upper arm centered on the middle plane and let wrist/fingers trace smooth figure-8s"),
            ("Dropping left fingers late on broken chord arpeggios", "Block chord fingers down simultaneously before the bow sweeps across strings"),
            "Shimmering bariolage arpeggio showcase demonstrating smooth figure-8 wrist crossing.",
            20, 165, 88, 84,
            "Enter Alpine Conservatory Hall! Let bariolage weave sparkling cascading waves across all four strings!",
        ),
        (
            34, 9, "Alpine Conservatory Hall", "Chromatic Glissando, Harmonics & Expressive Rubato Phrasing",
            "Natural Octave Harmonics, Artistic Portamento & Flexible Time",
            "Sounding crystal-clear natural harmonics at half-string nodes and shaping tasteful Romantic rubato",
            "Play natural octave/5th harmonics and an expressive rubato melody phrase with poised phrasing",
            ("Pressing harmonic notes down to the fingerboard", "Touch the exact nodal point lightly with zero fingerboard contact and swift bow speed"),
            ("Overusing rubato until the underlying pulse disappears", "Borrow time gently on expressive peaks and repay it gracefully within the same phrase"),
            "Flute-like natural harmonic resonance showcase paired with Romantic rubato phrasing.",
            20, 175, 68, 85,
            "Natural harmonics shimmer like mountain glass — pair them with poetic, breathing rubato!",
        ),
        (
            35, 9, "Alpine Conservatory Hall", "Full Solo Violin Repertoire Preparation & Intonation Conditioning",
            "Concert Stamina, Intonation Anchor Checkpoints & Stage Storytelling",
            "Structuring complete solo performance arcs with tuning checkpoints, breath cues, and tonal variety",
            "Rehearse a complete multi-section solo concert piece integrating shifts, vibrato, and spiccato",
            ("Fatiguing the left hand through gripping during intense sections", "Schedule intentional micro-releases on every open string and rest"),
            ("Neglecting musical character while focused on technical notes", "Assign a vivid mood cue to every section so technique serves storytelling"),
            "Soloist stage rehearsal walkthrough integrating dynamic contrast, shifting, and poised breath.",
            22, 185, 86, 86,
            "Condition your ear, bow arm, and musical imagination for complete concert-hall authority!",
        ),
        (
            36, 9, "Alpine Conservatory Hall", "Final Violin Mastery Assessment & Alpine Conservatory Recital",
            "Capstone Solo Virtuoso Performance Across Acts I-III",
            "Uniting 3rd-position fluency, continuous vibrato, spiccato, double stops, and expressive artistry",
            "Perform the capstone Alpine Conservatory Recital evaluation across all violin disciplines",
            ("Allowing nerves to tighten bow speed on the opening phrase", "Take a calm full breath, hear the opening pitch internally, and draw smoothly from the frog"),
            ("Losing contact-point control during the final climax", "Anchor bow weight cleanly near the bridge for glowing, unforced fortissimo projection"),
            "Capstone Alpine Conservatory Solo Recital showcasing full expressive and technical violin mastery.",
            30, 350, 90, 90,
            "The Alpine Conservatory stands hushed in awe. Raise your bow and crown your journey as a VIBEX Violinist!",
        ),
    ]
    return [
        _build_lesson_record(
            slug=f"vv_{num:02d}",
            instrument_slug="violin",
            lesson_number=num,
            region_number=reg_num,
            region_name=reg_name,
            title=title,
            subtitle=sub,
            concept=concept,
            practice_target=target,
            mistake_pair_1=m1,
            mistake_pair_2=m2,
            demo_cue=demo,
            duration_minutes=dur,
            xp_reward=xp,
            target_bpm=bpm,
            passing_accuracy=acc,
            mentor_dialogue=dial,
        )
        for (num, reg_num, reg_name, title, sub, concept, target, m1, m2, demo, dur, xp, bpm, acc, dial) in raw
    ]


def _build_bansuri_lessons() -> List[Dict[str, Any]]:
    raw: List[Tuple[Any, ...]] = [
        # Act I: Beginner (bb_01..bb_12)
        (
            1, 1, "Bamboo Estuary", "Anatomy of the Indian Bamboo Flute",
            "Seasoned Bamboo, Embouchure Hole & Tone Holes",
            "Acoustic cylindrical bamboo air column excited across the mukharandhra (blowing hole) edge",
            "Inspect flute anatomy, cork stopper seal, blowing hole edge, and 6 tone hole layout",
            ("Holding the flute backwards with holes facing the wrong side", "Align the blowing hole and 6 finger holes facing straight upward along one axis"),
            ("Gripping the bamboo tightly near the blowing hole", "Hold lightly along the middle body leaving the blowing edge completely unobstructed"),
            "Interactive bansuri diagram highlighting mukharandhra, cork node, and 6 swara tone holes.",
            10, 50, 60, 70,
            "Welcome to Bansuri Bay. I am Echo. The bansuri is a sacred vessel of living breath.",
        ),
        (
            2, 1, "Bamboo Estuary", "Seated Asana Posture & Pranayamic Breath",
            "Sukhasana / Padmasana Seating & Diaphragmatic Support",
            "Upright spinal alignment with relaxed shoulders and deep diaphragmatic prana breath control",
            "Complete 5 deep pranayamic breath cycles with calm, steady 8-second exhalations",
            ("Breathing shallowly into the upper chest and lifting shoulders", "Expand the lower belly and ribs smoothly on inhale for deep breath capacity"),
            ("Slouching forward and compressing the diaphragm", "Sit tall on a firm cushion so lungs and windpipe stay wide open"),
            "Guided pranayama breath timer synced to a serene Tanpura Sa-Pa drone.",
            10, 60, 60, 70,
            "Sit tall with effortless poise — your steady breath flows from the quiet center of your belly.",
        ),
        (
            3, 1, "Bamboo Estuary", "Lip Placement & Generating the First Sound",
            "Resting the Blowing Hole Below the Lower Lip at 45°",
            "Nestling the blowing hole below the lower lip ridge and aiming a fine air ribbon across the far edge",
            "Produce clear initial open-flute tones consistently across 5 consecutive breath trials",
            ("Puffing cheeks wide and blowing a broad unfocused gust", "Shape a tiny rice-grain lip aperture as if cooling hot tea gently"),
            ("Covering too much or too little of the blowing hole", "Cover roughly one-third of the hole with the lower lip and micro-rotate until tone blooms"),
            "Woodwind embouchure acoustic demonstration contrasting airy hiss vs pure centered tone.",
            12, 70, 60, 75,
            "Imagine cooling a warm spoonful of tea — aim a fine ribbon of air across the opposite edge!",
        ),
        (
            4, 1, "Bamboo Estuary", "Sustained Open Tone Production",
            "Holding a Pure, Unbroken Tone for Five Full Seconds",
            "Maintaining steady air speed, relaxed embouchure, and centered pitch without wobble or hiss",
            "Sustain a clear, pure open tone steadily for 5 unbroken seconds over Tanpura drone",
            ("Letting pitch sag flat as breath runs low at second 4", "Maintain gentle abdominal support through the final second rather than collapsing"),
            ("Overblowing accidentally into a shrill upper harmonic", "Soften air velocity slightly and aim air stream a hair downward into the hole"),
            "5-second pure open-tone reference against Tanpura drone with stability envelope.",
            15, 100, 60, 85,
            "Prana Breath Boss! Sustain a serene, unbroken open tone for five full seconds!",
        ),
        (
            5, 2, "Lotus Waters", "Holding Technique & Flat Finger Pads",
            "Flat Fleshy Finger Pads vs Curved Fingertips",
            "Sealing bamboo holes airtight with flat fleshy middle finger pads rather than arched fingertips",
            "Seal all 6 holes cleanly with flat finger pads and verify complete circular pad impressions",
            ("Curving fingers like claws causing side air leaks", "Lay fingers softly flat like lotus petals so broad fleshy pads cover every hole"),
            ("Clenching fingers tightly against the bamboo", "Use feather-light sealing pressure — airtight coverage requires zero squeeze"),
            "Visual bansuri hand-posture guide demonstrating flat pad placement across holes 1-6.",
            12, 70, 60, 75,
            "Lay your fingers softly like lotus petals — flat fleshy pads seal bamboo completely.",
        ),
        (
            6, 2, "Lotus Waters", "Sounding Madhya Sa (The Keynote)",
            "Closing the Top Three Holes with the Upper Hand",
            "Closing holes 1, 2, and 3 airtight sounds the universal Hindustani keynote: Madhya Sa",
            "Sound pure, resonant Madhya Sa cleanly with zero squeak or air leakage",
            ("Leaving a tiny sliver of hole 3 uncovered causing pitch crack", "Feel the complete rim of hole 3 under the ring finger pad before blowing"),
            ("Blowing too forcefully on Madhya Sa", "Use a warm, calm breath stream tailored to the resonant fundamental"),
            "Tanpura drone paired with pure Madhya Sa tone reference for unison pitch matching.",
            14, 80, 60, 75,
            "Sa is the tranquil mother of all swaras. Seal holes 1-2-3 softly and breathe into resonance.",
        ),
        (
            7, 2, "Lotus Waters", "Swar Sadhana: The Deep Sa Meditation",
            "Developing Rich Acoustic Overtones & Warm Resonance",
            "Swar Sadhana long-tone meditation merging steady breath with centered bamboo resonance",
            "Sustain Madhya Sa for 8 full seconds with rich overtones and unwavering pitch",
            ("Drifting sharp at the attack then dropping flat", "Begin the breath gently at steady velocity so pitch enters dead-center"),
            ("Tensing jaw or throat muscles while sustaining long tones", "Keep throat open as if softly saying 'Aah' to deepen warm acoustic resonance"),
            "8-second meditative Swar Sadhana Sa drone exercise with microtonal pitch line.",
            15, 80, 60, 80,
            "Merge mind and breath with Sa until the bamboo vibrates warmly beneath your fingertips.",
        ),
        (
            8, 2, "Lotus Waters", "Airtight Seal & Breath Column Stability",
            "Eliminating Whistles, Squeaks & Leaks",
            "Diagnosing micro-leaks and locking Madhya Sa within ±5 cents of the Tanpura drone",
            "Complete the Steady Sa Swar Sadhana precision evaluation with zero air leaks",
            ("Pressing harder when a leak squeaks instead of recentering the pad", "Lift briefly and re-seat each finger pad squarely over the hole center"),
            ("Rolling the flute angle mid-breath", "Anchor thumb and pinky balance points so embouchure angle remains constant"),
            "Microtonal Swar Sadhana stability test tracking ±5-cent alignment on Madhya Sa.",
            18, 120, 60, 85,
            "Steady Sa Guardian Boss! Hold Sa in radiant, airtight harmony with the Tanpura drone!",
        ),
        (
            9, 3, "Swara Sanctuary", "Shuddha Re: Lifting the Third Finger",
            "Releasing Hole 3 with Gentle Finger Arch",
            "Lifting finger 3 cleanly while holes 1-2 remain sealed sounds Shuddha Re (Major 2nd)",
            "Alternate long sustained tones between Madhya Sa and Shuddha Re at 60 BPM",
            ("Accidentally unsealing hole 2 when lifting finger 3", "Keep index and middle pads calmly anchored as ring finger lifts just 1 cm"),
            ("Lifting finger 3 too high off the bamboo", "Hover lifted fingers close above the hole for swift, quiet return"),
            "Sa-Re alternating Swar Sadhana demo highlighting clean hole-3 release.",
            12, 70, 60, 75,
            "Welcome to Swara Sanctuary. Lift only your ring finger cleanly to awaken Shuddha Re.",
        ),
        (
            10, 3, "Swara Sanctuary", "Shuddha Ga: Lifting the Second Finger",
            "Holes 1 Closed, Holes 2 & 3 Open (Major 3rd)",
            "Keeping only hole 1 covered reveals luminous Shuddha Ga (Major 3rd above Sa)",
            "Play clean stepwise Sa-Re-Ga-Re-Sa long-tone phrases over Tanpura drone",
            ("Losing flute stability when lifting fingers 2 and 3", "Support balance smoothly with lower-hand pinky and upper thumb"),
            ("Overblowing Ga sharp", "Keep breath serene and relaxed as shorter air columns speak easily"),
            "Sa-Re-Ga-Re-Sa pure shruti intonation reference over steady Tanpura.",
            14, 80, 60, 75,
            "Lift your middle finger to unveil radiant Shuddha Ga — listen to its joyful harmony with Sa!",
        ),
        (
            11, 3, "Swara Sanctuary", "Shuddha Ma & Open Pa Exploration",
            "All Top Holes Open (Ma) & Overblown Fundamental (Pa)",
            "Shuddha Ma opens half/all top hole cleanly; Madhya Pa rings richly by sealing all 6 holes",
            "Play Sa-Re-Ga-Ma-Pa ascending and descending phrases cleanly at 60 BPM",
            ("Jumping sharp on Shuddha Ma by opening hole 1 completely on standard bansuri", "Learn your flute's exact Ma opening (half-open hole 1 for Shuddha Ma, full-open for Tivra Ma)"),
            ("Squeaking when landing all 6 fingers together for Madhya Pa", "Drop lower-hand pads softly together and engage slightly quicker breath for Madhya Pa"),
            "Sa-Re-Ga-Ma-Pa pentachord demo highlighting exact Ma tuning and resonant 6-hole Pa.",
            15, 90, 60, 80,
            "Balance Ma with delicate finger control and awaken resonant Pa across all six holes!",
        ),
        (
            12, 3, "Swara Sanctuary", "Mandra Saptak (Lower Octave Ni, Dha, Pa)",
            "Sealing Holes 4, 5 & 6 with Lower Hand",
            "Closing holes 4, 5, and 6 with soft warm breath descends into deep Mandra Ni, Dha, and Pa",
            "Descend cleanly from Madhya Sa through Mandra Ni-Dha-Pa and return to Sa at 60 BPM",
            ("Blowing too fast so lower notes jump up an octave", "Broaden the lip aperture slightly and send a warm, slow, downward-angled air column"),
            ("Leaking air at lower hole 6 with the lower ring finger", "Check lower-hand alignment so the fleshy pad covers hole 6 completely"),
            "Deep Mandra Saptak descent demo (Sa - Ni - Dha - Pa - Dha - Ni - Sa) over low drone.",
            18, 140, 60, 85,
            "Swara Intonation Rishi Boss! Descend into the tranquil depths of Mandra Saptak with warm breath!",
        ),
        # Act II: Intermediate (bb_13..bb_24)
        (
            13, 4, "Raga River", "The Complete Saptak: Sa Re Ga Ma Pa Dha Ni Sa",
            "The 7 Natural Swaras of Bilawal That",
            "Ascending Aaroh and descending Avroh across the complete 8-note natural saptak",
            "Play complete Bilawal Saptak ascending and descending cleanly at 60 BPM",
            ("Breaking tone flow at the Ma-to-Pa 6-hole transition", "Practice slow Ma-Pa-Ma transitions until all 5 dropping fingers seal instantaneously"),
            ("Rushing upper Dha and Ni", "Maintain calm, even quarter-note spacing across all seven swaras"),
            "Complete Bilawal Aaroh/Avroh reference synchronized with 6-hole fingering guide.",
            15, 80, 60, 80,
            "Flow seamlessly along Raga River through all seven pure swaras from Sa to Taar Sa!",
        ),
        (
            14, 4, "Raga River", "Saral Alankars: Pattern 1 & 2",
            "Paired Notes (SaSa ReRe GaGa) & Triplet Cascades",
            "Classical alankar patterns training finger agility, articulation, and rhythmic breath division",
            "Perform paired-note and 3-note Saral Alankars ascending and descending at 65 BPM",
            ("Puffing cheeks to separate repeated notes", "Articulate repeated swaras cleanly using soft 'tu-tu' tongue taps behind upper teeth"),
            ("Losing rhythmic evenness on descending cascades", "Lock every pattern cleanly to the metronome or tabla beat"),
            "Alankar Pattern 1 (SaSa ReRe) & Pattern 2 (SaReGa ReGaMa) demonstration at 65 BPM.",
            16, 90, 65, 80,
            "Articulate paired swaras with feather-light breath pulses for crystal-clear alankars!",
        ),
        (
            15, 4, "Raga River", "Taar Saptak (Higher Octave) Breath Acceleration",
            "Faster, Narrower Air Stream to Sound Higher Register",
            "Shifting cleanly into Taar Saptak (high Sa, Re, Ga) via narrower aperture and faster air speed",
            "Execute smooth octave leaps between Madhya Sa-Re-Ga and Taar Sa-Re-Ga at 65 BPM",
            ("Blowing louder with puffed cheeks causing harsh shrillness", "Tighten lips into a tiny focused stream — accelerate speed without forcing volume"),
            ("Forgetting slight inward/upward air angle adjustment", "Direct the focused air ribbon slightly higher across the blowing edge"),
            "Octave-leap woodwind demo contrasting calm Madhya register vs sparkling Taar Saptak.",
            16, 90, 65, 80,
            "Do not blow harder — blow faster through a laser-fine lip aperture to soar into Taar Saptak!",
        ),
        (
            16, 4, "Raga River", "Continuous Alankar Flow at 72 BPM",
            "Three-Note Clusters (SaReGa, ReGaMa, GaMaPa)",
            "Sustained medium-tempo alankar velocity with airtight pad seals and planned breath phrasing",
            "Perform full ascending and descending 3-note alankar cycles continuously at 72 BPM",
            ("Gasping noisily mid-pattern when breath runs out", "Take calm, silent breaths strictly at structural phrase turnarounds"),
            ("Blurring Ma-to-Pa finger transitions at faster tempo", "Keep hovering fingers millimeter-close to holes for crisp synchronous landings"),
            "Continuous 72 BPM 3-note alankar gauntlet demonstration over rhythmic click.",
            20, 160, 72, 85,
            "Alankar Speed Titan Boss! Glide cleanly up and down Raga River at 72 BPM!",
        ),
        (
            17, 5, "Whispering Reeds", "Half-Hole Finger Shading for Komal Swaras",
            "Uncovering 50% of the Hole for Komal Re, Ga, Dha, Ni",
            "Rolling fleshy finger pads halfway off tone holes to sound pure microtonal komal (flat) swaras",
            "Tune and sustain Komal Re, Komal Ga, Komal Dha, and Komal Ni against Tanpura drone",
            ("Tilting the finger stiffly on edge instead of sliding smoothly", "Roll or slide the flat pad steadily backward halfway across the hole opening"),
            ("Guessing half-hole width without ear verification", "Match each komal note carefully against the drone until soulful resonance locks in"),
            "Shuddha vs Komal swara comparison demo illuminating exact half-hole shading.",
            16, 90, 60, 80,
            "Roll your finger pad halfway across the hole to unlock the soulful ache of komal swaras.",
        ),
        (
            18, 5, "Whispering Reeds", "Tivra Ma: The Sharp Fourth in Raga Yaman",
            "Micro-Adjusted Flute Rotation & Breath Angle",
            "Sounding luminous Tivra Ma (augmented 4th) with open top holes and refined pitch balance",
            "Play Tivra Ma long tones and Yaman phrases (Ga - Ma(T) - Pa - Ma(T) - Ga) at 60 BPM",
            ("Sounding Shuddha Ma accidentally in a Yaman phrase", "Uncover hole 1 cleanly and listen for the magnetic upward pull toward Pa"),
            ("Going overly sharp on Tivra Ma", "Micro-roll the flute gently inward toward your lower lip to center intonation"),
            "Evening Raga Yaman Tivra Ma tuning reference against serene Sa-Pa Tanpura.",
            16, 90, 60, 80,
            "Tivra Ma paints the twilight sky of Raga Yaman — hear how tenderly it yearns toward Pa!",
        ),
        (
            19, 5, "Whispering Reeds", "The Art of Meend (Glissando & Smooth Slide)",
            "Gradual Finger Uncurling for Seamless Microtonal Glides",
            "Unbroken continuous pitch curves produced by peeling finger pads slowly off or onto holes",
            "Perform smooth meend glides across Sa->Re, Ga->Pa, and Dha->Sa at 60 BPM",
            ("Snapping fingers abruptly so notes sound terraced like piano keys", "Roll the finger pad progressively across 1 full beat so every microtone connects"),
            ("Breaking breath continuity mid-glide", "Keep the air stream steady and uninterrupted across the entire curved slide"),
            "Expressive bansuri meend demonstration highlighting unbroken vocal-style pitch curves.",
            18, 100, 60, 80,
            "Meend is the very soul of Indian melody — soar between swaras like a bird on wind!",
        ),
        (
            20, 5, "Whispering Reeds", "Raga Yaman Evening Melody (Chalan)",
            "Ni Re Ga, Re Sa, Pa Ma(T) Ga Re Sa",
            "Rendering Raga Yaman's iconic evening phrase (chalan) with authentic meend and serene tone",
            "Perform the complete Raga Yaman chalan with graceful meends at 65 BPM",
            ("Skipping the characteristic Mandra Ni opening phrase", "Begin serenely on Mandra Ni gliding upward into Re and luminous Ga"),
            ("Landing roughly on Sa without resolving Re gently", "Caress Re softly before resting into tranquil Madhya Sa"),
            "Complete Raga Yaman chalan performance over soothing evening Tanpura drone.",
            20, 180, 65, 85,
            "Raga Yaman Melodic Bard Boss! Breathe twilight serenity into every classic phrase!",
        ),
        (
            21, 6, "Sangeet Pavilion", "Ornamentation: Kan Swara & Murki",
            "Quick Grace Notes & Rapid Finger Flickers",
            "Delicate kan (single touch grace notes) and crisp murki (rapid 3-note clusters) ornamenting swaras",
            "Practice kan-swara touches and light murki flickers on Re, Ga, and Dha at 65 BPM",
            ("Making grace notes heavy and slow like main beats", "Keep kan finger taps lightning-brief so they shimmer like dew on the main note"),
            ("Tensing the fingers before a murki", "Stay feather-relaxed so fingertips rebound effortlessly off the bamboo"),
            "Ornamental bansuri demonstration comparing plain swaras vs kan-embellished classical phrasing.",
            16, 100, 65, 80,
            "Let your fingers flicker like starlight to adorn each swara with sparkling kan jewels!",
        ),
        (
            22, 6, "Sangeet Pavilion", "Introduction to Teental (16-Beat Rhythm Cycle)",
            "Dha Dhin Dhin Dha, Dha Dhin Dhin Dha, Dha Tin Tin Ta, Ta Dhin Dhin Dha",
            "Navigating 16-beat Teental with Sam (beat 1), Taali claps (1, 5, 13), and Khali wave (beat 9)",
            "Recite Teental bols, clap vibhags accurately, and play swaras landing squarely on Sam at 70 BPM",
            ("Losing count across the Khali (empty wave) on beat 9", "Listen for the lighter 'Tin-Tin-Ta' tabla timbre signaling beats 9-12"),
            ("Drifting off Sam when resolving melodic phrases", "Aim every melodic mukhda cleanly toward the golden beat-1 Sam landing"),
            "16-beat Teental cycle breakdown with audio Sam accent and vibhag clap markers.",
            18, 110, 70, 80,
            "Feel the magnetic gravity of Sam — beat 1 where breath, melody, and rhythm unite!",
        ),
        (
            23, 6, "Sangeet Pavilion", "Traditional Classical Bandish with Tanpura",
            "Sthayi and Antara Melodic Sections",
            "Structuring a composed classical Bandish balancing grounded Sthayi and soaring Antara sections",
            "Perform both Sthayi and Antara sections of a Raga Yaman Bandish locked to Teental at 72 BPM",
            ("Starting the mukhda on the wrong beat before Sam", "Count the pickup matras carefully (e.g., beat 9 or 13) so the climax hits beat 1"),
            ("Losing tone stability when rising into the Antara Taar Sa", "Prepare narrower lip aperture one beat ahead of the Antara ascent"),
            "Complete Bandish demonstration contrasting grounded Sthayi and elevated Antara over Teental.",
            20, 130, 72, 80,
            "Let the Tanpura cradle your breath as Sthayi blossoms upward into radiant Antara!",
        ),
        (
            24, 6, "Sangeet Pavilion", "Sunset Riverside Raga Recital",
            "The Grand Classical Performance on the River Ghats",
            "Uniting pure Swar Sadhana, airtight pad sealing, meend slides, kan ornaments, and Teental bandish",
            "Deliver a complete Act II Sunset Riverside Raga Recital at 75 BPM",
            ("Rushing the opening meditative phrases before tabla enters", "Unfold the opening alap patiently with spacious breath and stillness"),
            ("Dropping dynamic warmth during longer phrases", "Pace inhalations cleanly so every phrase finishes with resonant fullness"),
            "Act II Sunset Riverside Recital showcasing serene alap opening and poised Teental bandish.",
            25, 220, 75, 88,
            "Act II Sangeet Samrat Showcase! Offer your heartfelt evening raga across the lotus waters!",
        ),
        # Act III: Advanced (bb_25..bb_36)
        (
            25, 7, "Meend Lotus Terrace", "Meend Mastery — Seamless Finger-Roll Pitch Glides Between Swaras",
            "Multi-Hole Continuous Glides Across Thirds, Fourths & Fifths",
            "Sequentially rolling multiple finger pads smoothly to sustain unbroken vocal glides across wide intervals",
            "Execute slow controlled multi-swara meends (Sa-Ga, Ga-Pa, Pa-Taar Sa, and descending) cleanly",
            ("Leaving audible step seams between adjacent holes", "Overlap the final 20% of one finger roll with the opening 20% of the next finger"),
            ("Sagging air support mid-slide", "Keep steady core breath pressure so volume remains glowing throughout the curve"),
            "Vocal-style multi-swara meend showcase gliding seamlessly across 3-hole intervals.",
            20, 140, 62, 82,
            "Welcome to Act III! Master wide multi-swara meends until the bamboo sings like a human voice.",
        ),
        (
            26, 7, "Meend Lotus Terrace", "Kan Swaras (Grace Notes) & Murki Rapid Ornamental Turns",
            "Micro-Articulated Classical Embellishments in Live Raga Phrasing",
            "Weaving authentic kan approaches and swift 3-to-5 note murki flourishes naturally inside raga lines",
            "Perform ornamented raga phrases combining upper/lower kan touches and crisp murki turns at 74 BPM",
            ("Blurring murki notes into messy finger slaps", "Practice each murki triplet slowly at 50 BPM before accelerating to sparkling lightness"),
            ("Using identical ornaments on every swara", "Place kan and murki tastefully on vadi/samvadi anchor notes for classical elegance"),
            "Classical ornamentation study demonstrating crisp murki flourishes and subtle kan approaches.",
            20, 145, 74, 84,
            "True mastery lies in delicate filigree — adorn only the moments that ask for sparkle!",
        ),
        (
            27, 7, "Meend Lotus Terrace", "Deep Gamak Oscillations & Breath-Driven Vibrato Control",
            "Powerful Diaphragmatic Pulse & Heavy Classical Swara Oscillations",
            "Synchronizing firm diaphragmatic breath pulses with rapid neighboring-hole oscillations for authentic gamak",
            "Execute steady slow-to-fast gamak oscillations on Mandra/Madhya swaras and controlled breath vibrato",
            ("Shaking the throat harshly instead of engaging the diaphragm", "Drive each gamak pulse from relaxed lower-belly support with an open throat"),
            ("Losing pitch center during rapid oscillations", "Keep the base anchor swara grounded while the upper neighbor rebounds cleanly"),
            "Deep classical gamak demonstration contrasting forceful diaphragmatic waves with subtle breath vibrato.",
            20, 150, 76, 84,
            "Feel the ancient power of gamak — deep breath waves rolling effortlessly through the bamboo!",
        ),
        (
            28, 7, "Meend Lotus Terrace", "Boss — Taar Saptak (High Octave) Pure Tone & Air-Stream Velocity",
            "Sweet, Unforced High-Register Clarity Up to Taar Pa",
            "Refining micro-aperture focus and subtle embouchure lift so Taar Saptak rings sweet without shrillness",
            "Perform extended Taar Saptak phrases (Taar Sa-Re-Ga-Ma-Pa) with lyrical control at 76 BPM",
            ("Forcing harsh volume to reach Taar Ga and Taar Ma", "Narrow the lip aperture cleanly and maintain calm, focused velocity rather than brute pressure"),
            ("Drifting sharp in the highest register", "Angle the air column fractionally deeper into the blowing edge to sweeten intonation"),
            "High-register Taar Saptak purity benchmark showcasing luminous, velvety upper-octave phrases.",
            24, 210, 76, 86,
            "Taar Saptak Boss! Soar effortlessly into the sunlit upper octave with pure, velvet tone!",
        ),
        (
            29, 8, "Raga Horizon Ghat", "Komal & Tivra Swaras — Precision Half-Hole Microtonal Intonation",
            "Shruti-Accurate Vikrit Swaras Across Multiple Thaats",
            "Dialing in precise microtonal placements for Komal Re, Komal Ga, Tivra Ma, Komal Dha, and Komal Ni",
            "Switch seamlessly between Bilawal, Kalyan, Khamaj, and Bhairav swara shadings over Tanpura drone",
            ("Using one generic 50% opening for every komal swara", "Calibrate each specific hole's micro-shading by ear against the Tanpura harmonics"),
            ("Breaking airflow during half-hole transitions", "Slide pads smoothly without lifting vertically off the bamboo surface"),
            "Four-Thaat microtonal tuning comparison calibrating exact shruti shadings against Tanpura.",
            20, 150, 68, 84,
            "Master microtonal half-hole shading and unlock the full emotional universe of Indian ragas!",
        ),
        (
            30, 8, "Raga Horizon Ghat", "Alap Improvisation — Slow Meditative Raga Phrase Unfolding",
            "Meter-Free Note-by-Note Architecture (Vistar) in Raga Yaman",
            "Unfolding a raga organically note by note from Mandra Ni through Madhya register with vadi/samvadi focus",
            "Improvise a serene 12-phrase meter-free Alap unfolding Raga Yaman over Tanpura drone",
            ("Jumping immediately to Taar Saptak on the second phrase", "Build patience: establish Mandra Ni, Sa, Re, and Ga deeply before ascending higher"),
            ("Repeating identical phrases without repose", "Leave resonant silences (nyas) on Ga and Ni so the raga's mood breathes"),
            "Authentic Alap architecture walkthrough demonstrating progressive note-by-note raga unveiling.",
            20, 155, 60, 84,
            "In Alap, time dissolves — unveil each swara like a lotus opening petal by petal at dawn.",
        ),
        (
            31, 8, "Raga Horizon Ghat", "Jor & Jhala Rhythmic Acceleration Without Percussion",
            "Internal Pulse Generation & Crisp Tongued Drone Strokes",
            "Introducing steady internal pulse (Jor) and accelerating into sparkling tongued Sa-strike patterns (Jhala)",
            "Transition smoothly from pulse-driven Jor phrases into crisp rhythmic Jhala patterns at 96 BPM",
            ("Speeding up erratically without holding steady tempo tiers", "Lock each acceleration stage clearly (72 -> 84 -> 96 BPM) with crisp tonguing"),
            ("Sacrificing swara clarity for raw speed in Jhala", "Keep tongue strokes feather-light ('tu-ku') while finger pads seal completely"),
            "Progressive Alap -> Jor -> Jhala solo bansuri demonstration building vibrant rhythmic energy.",
            22, 160, 96, 84,
            "Become both soloist and percussionist as meditative Jor ignites into sparkling Jhala!",
        ),
        (
            32, 8, "Raga Horizon Ghat", "Boss — Raga Yaman Bandish in Teen Taal (16-Beat Cycle)",
            "Complete Bandish, Tihai Cadences & Crisp Sam Landings",
            "Performing Sthayi, Antara, improvised bol-taan variations, and a 3-repeat Tihai landing squarely on Sam",
            "Perform a full Raga Yaman Bandish in 16-beat Teen Taal culminating in a precise Tihai on beat 1",
            ("Miscalculating the Tihai start beat and missing Sam", "Count the 3 identical phrase lengths backward from beat 17 (Sam) before launching"),
            ("Losing Raga Yaman grammar during fast variations", "Preserve signature Ni-Re-Ga and Pa-Ma(T)-Ga contours inside every variation"),
            "Concert Raga Yaman Teen Taal showcase featuring Bandish, melodic improvisation, and crisp Tihai.",
            24, 220, 84, 86,
            "Raga Yaman Bandish Boss! Weave soaring improvisation and land your final Tihai right on golden Sam!",
        ),
        (
            33, 9, "Moonlight Bay Pavilion", "Rupak Taal (7-Beat) & Dadra Taal (6-Beat) Rhythmic Taan Patterns",
            "Asymmetric 3+2+2 & Lilting 3+3 Classical Meter Fluency",
            "Adapting melodic taans cleanly into 7-beat Rupak (Tin-Tin-Na | Dhin-Na | Dhin-Na) and 6-beat Dadra",
            "Play fluent taan patterns resolving cleanly on Sam across 7-beat Rupak and 6-beat Dadra cycles",
            ("Forcing 4-beat habits onto 7-beat Rupak causing drift", "Internalize the asymmetric 3-2-2 sway starting on the Khali wave at beat 1"),
            ("Losing lyrical bounce in 6-beat Dadra", "Lean gently into beats 1 and 4 to let Dadra's semi-classical lilt dance"),
            "Dual-taal rhythmic demo contrasting graceful 7-beat Rupak and lilting 6-beat Dadra phrasing.",
            20, 165, 82, 84,
            "Step onto Moonlight Bay Pavilion! Asymmetric taals expand your rhythmic horizon beyond 4/4.",
        ),
        (
            34, 9, "Moonlight Bay Pavilion", "Raga Bhupali & Raga Desh Expressive Folk-Classical Contrast",
            "Pentatonic Serenity (Bhupali) vs Monsoon Romanticism (Desh)",
            "Contrasting Raga Bhupali's pure 5-note poise (Sa-Re-Ga-Pa-Dha) with Raga Desh's dual-Ni monsoon grace",
            "Perform contrasting melodic suites in Raga Bhupali and Raga Desh highlighting distinct mood aesthetics",
            ("Accidentally playing Ma or Ni inside pentatonic Raga Bhupali", "Skip Ma and Ni completely and lean warmly on Ga (vadi) and Dha (samvadi)"),
            ("Confusing Shuddha Ni (ascending) and Komal Ni (descending) in Raga Desh", "Ascend brightly via Re-Ma-Pa-Ni(S)-Sa and descend tenderly via Sa-Ni(K)-Dha-Pa-Ma-Ga-Re"),
            "Comparative two-raga showcase contrasting Bhupali's temple stillness with Desh's monsoon lyricism.",
            22, 175, 76, 85,
            "Two ragas, two worlds — paint Bhupali's serene dawn and Desh's joyous monsoon rain!",
        ),
        (
            35, 9, "Moonlight Bay Pavilion", "Breath Circularity, Stamina & Complete Concert Presentation Structure",
            "Long-Phrase Breath Architecture, Pacing & Stage Serenity",
            "Structuring a complete Hindustani recital arc (Alap -> Jor -> Vilambit/Madhya Bandish -> Drut Taan -> Jhala)",
            "Rehearse a complete structured mini-concert balancing breath economy, pacing, and tonal warmth",
            ("Depleting breath stamina early by over-blowing", "Conserve prana with focused narrow aperture and relaxed phrasing pauses"),
            ("Skipping transitional calm between Alap and Bandish", "Establish the Tanpura and raga mood calmly before inviting rhythmic accompaniment"),
            "Concert-presentation blueprint demonstrating smooth transitions from Alap through Drut finale.",
            22, 185, 84, 86,
            "Balance breath stamina and classical architecture so your recital unfolds with timeless grace!",
        ),
        (
            36, 9, "Moonlight Bay Pavilion", "Final Bansuri Mastery Assessment & Moonlight Bay Recital",
            "Capstone Classical Flute Performance Across Acts I-III",
            "Uniting pure shruti intonation, seamless meends, gamak/murki ornaments, Taar Saptak, and raga mastery",
            "Perform the capstone Moonlight Bay Recital evaluation demonstrating complete bansuri artistry",
            ("Rushing the concluding Jhala at the cost of pitch clarity", "Keep breath focused and finger seals airtight through the climactic final Tihai"),
            ("Forgetting the meditative essence amid technical brilliance", "Begin and conclude with soulful devotion to pure resonant Sa"),
            "Capstone Moonlight Bay Bansuri Recital uniting serene Alap, Teen Taal Bandish, and sparkling Tihai.",
            30, 350, 88, 90,
            "Moonlight shimmers across Bansuri Bay. Offer your capstone recital and step forth as a VIBEX Bansuri Artist!",
        ),
    ]
    return [
        _build_lesson_record(
            slug=f"bb_{num:02d}",
            instrument_slug="bansuri",
            lesson_number=num,
            region_number=reg_num,
            region_name=reg_name,
            title=title,
            subtitle=sub,
            concept=concept,
            practice_target=target,
            mistake_pair_1=m1,
            mistake_pair_2=m2,
            demo_cue=demo,
            duration_minutes=dur,
            xp_reward=xp,
            target_bpm=bpm,
            passing_accuracy=acc,
            mentor_dialogue=dial,
        )
        for (num, reg_num, reg_name, title, sub, concept, target, m1, m2, demo, dur, xp, bpm, acc, dial) in raw
    ]


CURRICULUM_144_CATALOG: List[Dict[str, Any]] = (
    _build_piano_lessons()
    + _build_guitar_lessons()
    + _build_violin_lessons()
    + _build_bansuri_lessons()
)

CATALOG_BY_SLUG: Dict[str, Dict[str, Any]] = {
    entry["slug"]: entry for entry in CURRICULUM_144_CATALOG
}


def get_catalog_for_instrument(instrument: str) -> List[Dict[str, Any]]:
    inst = normalize_instrument_slug(instrument)
    return [
        entry
        for entry in CURRICULUM_144_CATALOG
        if entry["instrument_slug"] == inst
    ]


def _ensure_canonical_instruments(db: Session) -> None:
    existing_slugs = {
        row[0] for row in db.query(Instrument.slug).all()
    }
    for inst_data in INSTRUMENTS_SEED:
        if inst_data["slug"] not in existing_slugs:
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


def sync_curriculum_to_db(db: Session) -> Dict[str, int]:
    """
    Idempotently inserts any missing lessons from the authoritative 144-lesson catalog
    into PostgreSQL/SQLite without overwriting admin-edited rows or creating fake user progress.

    Also cleans up the 6 legacy seed placeholder stubs ONLY if no user progress references them.
    """
    _ensure_canonical_instruments(db)

    # Remove legacy 6 placeholder stub lessons if unreferenced by any LessonProgress row
    legacy_rows = (
        db.query(Lesson)
        .filter(Lesson.slug.in_(LEGACY_PLACEHOLDER_SLUGS))
        .all()
    )
    if legacy_rows:
        referenced_ids = {
            row[0]
            for row in db.query(LessonProgress.lesson_id)
            .filter(LessonProgress.lesson_id.isnot(None))
            .all()
        }
        for stub in legacy_rows:
            if stub.id not in referenced_ids:
                db.delete(stub)
        db.flush()

    existing_by_slug: Dict[str, Lesson] = {
        lesson.slug: lesson for lesson in db.query(Lesson).all()
    }

    inserted = 0
    existing = 0
    for item in CURRICULUM_144_CATALOG:
        row = existing_by_slug.get(item["slug"])
        if row is None:
            db.add(Lesson(**item))
            inserted += 1
        else:
            existing += 1
            # Never overwrite admin-edited fields; only backfill newly added nullable columns if empty
            if row.learning_objective is None:
                row.learning_objective = item["learning_objective"]
            if row.content_json is None:
                row.content_json = item["content_json"]
            if not row.difficulty:
                row.difficulty = item["difficulty"]
            if not row.mentor_name:
                row.mentor_name = item["mentor_name"]
            if not row.act_number:
                row.act_number = item["act_number"]

    db.commit()
    return {
        "inserted": inserted,
        "existing": existing,
        "total_catalog": len(CURRICULUM_144_CATALOG),
    }


def _has_complete_content(lesson: Lesson) -> bool:
    if not lesson.learning_objective or not lesson.learning_objective.strip():
        return False
    if not lesson.content_json or not lesson.content_json.strip():
        return False
    try:
        parsed = json.loads(lesson.content_json)
    except (TypeError, ValueError):
        return False
    if not isinstance(parsed, dict):
        return False
    for key in REQUIRED_CONTENT_KEYS:
        val = parsed.get(key)
        if not val:
            return False
        if isinstance(val, str) and not val.strip():
            return False
        if isinstance(val, list) and len(val) == 0:
            return False
    return True


def serialize_lesson(lesson: Lesson) -> Dict[str, Any]:
    parsed_content: Optional[Dict[str, Any]] = None
    if lesson.content_json:
        try:
            loaded = json.loads(lesson.content_json)
            if isinstance(loaded, dict):
                parsed_content = loaded
        except (TypeError, ValueError):
            parsed_content = None

    return {
        "id": lesson.id,
        "slug": lesson.slug,
        "instrument_slug": lesson.instrument_slug,
        "module_number": lesson.module_number,
        "lesson_number": lesson.lesson_number,
        "act_number": lesson.act_number,
        "difficulty": lesson.difficulty,
        "mentor_name": lesson.mentor_name,
        "title": lesson.title,
        "learning_objective": lesson.learning_objective,
        "description": lesson.description,
        "content": parsed_content,
        "content_json": lesson.content_json,
        "video_url": lesson.video_url,
        "artwork_url": lesson.artwork_url,
        "duration_minutes": lesson.duration_minutes,
        "xp_reward": lesson.xp_reward,
    }


def build_validation_summary(db: Session) -> Dict[str, Any]:
    """
    Computes live DB validation counts across all stored lessons.
    """
    all_lessons: List[Lesson] = (
        db.query(Lesson)
        .order_by(Lesson.instrument_slug.asc(), Lesson.lesson_number.asc(), Lesson.id.asc())
        .all()
    )

    slug_counts = Counter(l.slug.strip().lower() for l in all_lessons if l.slug)
    title_counts = Counter(l.title.strip().lower() for l in all_lessons if l.title)

    duplicate_slug_count = sum(c - 1 for c in slug_counts.values() if c > 1)
    duplicate_title_count = sum(c - 1 for c in title_counts.values() if c > 1)
    duplicate_count = duplicate_slug_count + duplicate_title_count

    missing_content_count = 0
    per_instrument: Dict[str, Dict[str, Any]] = {}

    for inst in CANONICAL_INSTRUMENTS:
        inst_rows = [l for l in all_lessons if l.instrument_slug == inst]
        inst_titles = Counter(l.title.strip().lower() for l in inst_rows if l.title)
        inst_dup_titles = sum(c - 1 for c in inst_titles.values() if c > 1)
        inst_missing = sum(1 for l in inst_rows if not _has_complete_content(l))
        missing_content_count += inst_missing

        beginner = sum(1 for l in inst_rows if (l.difficulty or "").lower() == "beginner")
        intermediate = sum(1 for l in inst_rows if (l.difficulty or "").lower() == "intermediate")
        advanced = sum(1 for l in inst_rows if (l.difficulty or "").lower() == "advanced")

        per_instrument[inst] = {
            "instrument_slug": inst,
            "display_name": INSTRUMENT_META[inst]["display_name"],
            "mentor_name": INSTRUMENT_META[inst]["mentor_name"],
            "total": len(inst_rows),
            "beginner": beginner,
            "intermediate": intermediate,
            "advanced": advanced,
            "act_1": sum(1 for l in inst_rows if l.act_number == 1),
            "act_2": sum(1 for l in inst_rows if l.act_number == 2),
            "act_3": sum(1 for l in inst_rows if l.act_number == 3),
            "duplicate_titles": inst_dup_titles,
            "missing_content": inst_missing,
        }

    # Account for any non-canonical instrument lessons if present
    other_rows = [l for l in all_lessons if l.instrument_slug not in CANONICAL_INSTRUMENTS]
    missing_content_count += sum(1 for l in other_rows if not _has_complete_content(l))

    total_lessons = len(all_lessons)
    all_instruments_valid = all(
        info["total"] == 36
        and info["beginner"] == 12
        and info["intermediate"] == 12
        and info["advanced"] == 12
        and info["duplicate_titles"] == 0
        and info["missing_content"] == 0
        for info in per_instrument.values()
    )

    return {
        "total_lessons": total_lessons,
        "expected_total": 144,
        "duplicate_slug_count": duplicate_slug_count,
        "duplicate_title_count": duplicate_title_count,
        "duplicate_count": duplicate_count,
        "missing_content_count": missing_content_count,
        "valid": (
            total_lessons == 144
            and duplicate_count == 0
            and missing_content_count == 0
            and all_instruments_valid
        ),
        "aliases": {"piano": "keyboard"},
        "instruments": per_instrument,
    }
