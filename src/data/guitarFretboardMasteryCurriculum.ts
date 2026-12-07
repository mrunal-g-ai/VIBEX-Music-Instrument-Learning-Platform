/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Interactive Guitar Fretboard Mastery — Music Theory Engine & 10-Lesson Curriculum
 *
 * Standard tuning strictly from 6th string (thickest) to 1st string (thinnest):
 *   6th: E2 (MIDI 40) | 5th: A2 (MIDI 45) | 4th: D3 (MIDI 50)
 *   3rd: G3 (MIDI 55) | 2nd: B3 (MIDI 59) | 1st: E4 (MIDI 64)
 *
 * Equal-tempered 12-TET pitch calculation (A4 = 440 Hz):
 *   freq = 440 * 2^((openMidi + fret - 69) / 12)
 */

export type NoteSpellingMode = 'sharp' | 'flat' | 'both' | 'natural_first';

export interface GuitarStringSpec {
  /** 0 = 6th Low E (thickest) ... 5 = 1st High E (thinnest) */
  index: number;
  /** Guitarist numbering: 6 (thickest) down to 1 (thinnest) */
  stringNumber: 6 | 5 | 4 | 3 | 2 | 1;
  /** Concise neck label ('E', 'A', 'D', 'G', 'B', 'e') */
  shortLabel: string;
  /** Pedagogical string label */
  label: string;
  /** String thickness descriptor where relevant */
  thicknessRole: string;
  openNoteName: string;
  openNoteWithOctave: string;
  openMidi: number;
  openFreq: number;
  gaugePx: number;
}

export interface FretboardCoord {
  stringIndex: number; // 0 (6th E) .. 5 (1st e)
  fret: number; // 0..24
}

export interface FretPositionInfo extends FretboardCoord {
  stringNumber: 6 | 5 | 4 | 3 | 2 | 1;
  stringLabel: string;
  midi: number;
  frequency: number;
  octave: number;
  pitchClass: number;
  noteSharp: string;
  noteFlat: string;
  noteBoth: string;
  isNatural: boolean;
  displayNote: string;
  displayNoteWithOctave: string;
}

export type ExerciseKind =
  | 'tap_fret' // Tap a specific string + fret (or one of valid frets)
  | 'listen_identify' // Hear a note played on guitar and pick its note/string
  | 'find_by_name' // Given a note name (+ optional string constraint), tap it
  | 'find_all_occurrences' // Find all matching instances of a note on visible fretboard
  | 'match_octave' // Starting from an anchor note, tap its two-string/two-fret or 12th-fret octave
  | 'identify_chord_root'; // Given an E-shape or A-shape barre chord Voicing/Root fret, identify/tap root & chord

export interface FretboardExerciseStep {
  id: string;
  kind: ExerciseKind;
  prompt: string;
  hint: string;
  /** Optional audio reference position (used especially by listen_identify & match_octave) */
  anchorCoord?: FretboardCoord;
  /** Visual helper highlights shown BEFORE answering (e.g., anchor dot, CAGED/barre chord voicing) */
  referenceHighlights?: Array<{
    stringIndex: number;
    fret: number;
    label?: string;
    variant?: 'anchor' | 'chord' | 'root';
  }>;
  /** Valid target fretboard coordinates (used for tap / find_by_name / find_all / match_octave) */
  targetCoords?: FretboardCoord[];
  /** Restrict fretboard to 0..12 or 0..24 for this exercise */
  recommendedMaxFret?: 12 | 24;
  /** Multiple choice options when identifying heard note, note name, or chord name */
  choices?: string[];
  correctChoice?: string;
  /** Optional target note class (e.g., 'G', 'C', 'Bb') */
  targetNoteName?: string;
  successMessage: string;
}

export interface KnowledgeCheckItem {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LessonChartTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface LessonDemoStep {
  stringIndex: number;
  fret: number;
  label: string;
  noteLabel?: string;
}

export interface FretboardMasteryLesson {
  id: string;
  number: number; // 1..10
  title: string;
  shortTitle: string;
  subtitle: string;
  estimatedMinutes: number;
  spellingMode: NoteSpellingMode;
  recommendedMaxFret: 12 | 24;
  explanation: string[];
  keyTakeaways: string[];
  referenceTable?: LessonChartTable;
  curriculumNote?: string;
  vibeMentorTip: string;
  /** Key positions highlighted when inspecting the lesson diagram */
  focusHighlights: Array<{
    stringIndex: number;
    fret: number;
    label?: string;
    variant?: 'target' | 'root' | 'octave' | 'scale';
  }>;
  /** Ordered sequence played when learner hits "Play Demonstration" */
  demoSequence: LessonDemoStep[];
  /** Guided practice exercises for this lesson */
  exercises: FretboardExerciseStep[];
  /** Concise theory verification */
  knowledgeCheck: KnowledgeCheckItem;
}

export interface DailyRoutineBlock {
  id: string;
  order: number;
  minutes: number;
  durationSeconds: number;
  title: string;
  instruction: string;
  focusLabel: string;
  exercises: FretboardExerciseStep[];
}

const SHARP_NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'] as const;
const FLAT_NOTES = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'] as const;
const NATURAL_PITCH_CLASSES = new Set([0, 2, 4, 5, 7, 9, 11]);

export const GUITAR_STRINGS_STANDARD: readonly GuitarStringSpec[] = [
  {
    index: 0,
    stringNumber: 6,
    shortLabel: 'E',
    label: '6th · Low E',
    thicknessRole: 'Thickest',
    openNoteName: 'E',
    openNoteWithOctave: 'E2',
    openMidi: 40,
    openFreq: 82.4068892282175,
    gaugePx: 4.0,
  },
  {
    index: 1,
    stringNumber: 5,
    shortLabel: 'A',
    label: '5th · A',
    thicknessRole: 'Heavy bass',
    openNoteName: 'A',
    openNoteWithOctave: 'A2',
    openMidi: 45,
    openFreq: 110.0,
    gaugePx: 3.3,
  },
  {
    index: 2,
    stringNumber: 4,
    shortLabel: 'D',
    label: '4th · D',
    thicknessRole: 'Mid-low',
    openNoteName: 'D',
    openNoteWithOctave: 'D3',
    openMidi: 50,
    openFreq: 146.8323839587038,
    gaugePx: 2.7,
  },
  {
    index: 3,
    stringNumber: 3,
    shortLabel: 'G',
    label: '3rd · G',
    thicknessRole: 'Mid-high',
    openNoteName: 'G',
    openNoteWithOctave: 'G3',
    openMidi: 55,
    openFreq: 195.99771799087463,
    gaugePx: 2.1,
  },
  {
    index: 4,
    stringNumber: 2,
    shortLabel: 'B',
    label: '2nd · B',
    thicknessRole: 'Treble',
    openNoteName: 'B',
    openNoteWithOctave: 'B3',
    openMidi: 59,
    openFreq: 246.94165062806206,
    gaugePx: 1.6,
  },
  {
    index: 5,
    stringNumber: 1,
    shortLabel: 'e',
    label: '1st · High E',
    thicknessRole: 'Thinnest',
    openNoteName: 'E',
    openNoteWithOctave: 'E4',
    openMidi: 64,
    openFreq: 329.6275569128699,
    gaugePx: 1.25,
  },
] as const;

export function getNoteFrequencyFromMidi(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

export function normalizeNoteEquivalent(raw: string): string {
  const cleaned = raw
    .trim()
    .replace(/[0-9]+$/, '')
    .replace('♭', 'b')
    .replace('♯', '#')
    .toUpperCase();
  const map: Record<string, string> = {
    'C': 'C',
    'B#': 'C',
    'C#': 'C#',
    'DB': 'C#',
    'D': 'D',
    'D#': 'D#',
    'EB': 'D#',
    'E': 'E',
    'FB': 'E',
    'F': 'F',
    'E#': 'F',
    'F#': 'F#',
    'GB': 'F#',
    'G': 'G',
    'G#': 'G#',
    'AB': 'G#',
    'A': 'A',
    'A#': 'A#',
    'BB': 'A#',
    'B-FLAT': 'A#',
    'B': 'B',
    'CB': 'B',
  };
  return map[cleaned] || cleaned;
}

export function getFretPosition(
  stringIndex: number,
  fret: number,
  spellingMode: NoteSpellingMode = 'sharp'
): FretPositionInfo {
  const strSpec = GUITAR_STRINGS_STANDARD[Math.max(0, Math.min(5, stringIndex))];
  const clampedFret = Math.max(0, Math.min(24, Math.round(fret)));
  const midi = strSpec.openMidi + clampedFret;
  const frequency = getNoteFrequencyFromMidi(midi);
  const pitchClass = ((midi % 12) + 12) % 12;
  const octave = Math.floor(midi / 12) - 1;
  const noteSharp = SHARP_NOTES[pitchClass];
  const noteFlat = FLAT_NOTES[pitchClass];
  const isNatural = NATURAL_PITCH_CLASSES.has(pitchClass);
  const noteBoth = isNatural ? noteSharp : `${noteSharp}/${noteFlat}`;

  let displayNote: string = noteSharp;
  if (spellingMode === 'flat') {
    displayNote = noteFlat;
  } else if (spellingMode === 'both') {
    displayNote = noteBoth;
  } else if (spellingMode === 'natural_first') {
    displayNote = noteSharp;
  }

  return {
    stringIndex: strSpec.index,
    fret: clampedFret,
    stringNumber: strSpec.stringNumber,
    stringLabel: strSpec.label,
    midi,
    frequency,
    octave,
    pitchClass,
    noteSharp,
    noteFlat,
    noteBoth,
    isNatural,
    displayNote,
    displayNoteWithOctave: `${displayNote}${octave}`,
  };
}

/**
 * Computes the standard 2-string-up, 2-fret-up octave shape for anchor strings
 * whose tuning gap allows +2 frets = +12 semitones:
 *   6th E (40) -> 4th D (50) is +10 semitones open => +2 frets gives +12 semitones!
 *   5th A (45) -> 3rd G (55) is +10 semitones open => +2 frets gives +12 semitones!
 * Returns null for pairs crossing the G->B major third (where offset is +3 frets).
 */
export function getTwoStringOctavePartner(coord: FretboardCoord): FretboardCoord | null {
  if ((coord.stringIndex === 0 || coord.stringIndex === 1) && coord.fret + 2 <= 24) {
    return {
      stringIndex: coord.stringIndex + 2,
      fret: coord.fret + 2,
    };
  }
  return null;
}

/** Returns the octave partner on the same string via the 12th-fret rule. */
export function getTwelfthFretEquivalent(coord: FretboardCoord): FretboardCoord | null {
  if (coord.fret <= 12 && coord.fret + 12 <= 24) {
    return { stringIndex: coord.stringIndex, fret: coord.fret + 12 };
  }
  if (coord.fret > 12) {
    return { stringIndex: coord.stringIndex, fret: coord.fret - 12 };
  }
  return null;
}

/** Finds all coordinates on the fretboard matching a note name (supports sharps/flats). */
export function findAllPositionsForNote(
  noteName: string,
  maxFret: number = 12,
  allowedStringIndices?: number[]
): FretboardCoord[] {
  const canonical = normalizeNoteEquivalent(noteName);
  const results: FretboardCoord[] = [];
  const strings = allowedStringIndices ?? [0, 1, 2, 3, 4, 5];
  for (const sIdx of strings) {
    for (let f = 0; f <= maxFret; f++) {
      const info = getFretPosition(sIdx, f, 'sharp');
      if (normalizeNoteEquivalent(info.noteSharp) === canonical) {
        results.push({ stringIndex: sIdx, fret: f });
      }
    }
  }
  return results;
}

export const OPEN_STRING_MNEMONIC = 'Eddie Ate Dynamite, Good Bye Eddie';

export const COMMON_FRETBOARD_MISTAKES: readonly string[] = [
  'Trying to memorize every fret in one day.',
  'Learning only shapes without knowing note names.',
  'Ignoring the low E and A strings.',
  'Practicing too fast.',
  'Not connecting notes to chords and songs.',
  'Forgetting that fret 12 repeats the open-string note.',
];

export const TWO_WEEK_FRETBOARD_GOALS: readonly string[] = [
  'Name all six open strings instantly (E A D G B E).',
  'Find E, F, G, A, B, C, D on the low E string.',
  'Find A, B, C, D, E, F, G on the A string.',
  'Use one octave shape to find a note elsewhere on the neck.',
  'Identify the root note of an E-shaped or A-shaped barre chord.',
];

export const DAILY_FRETBOARD_ROUTINE: readonly DailyRoutineBlock[] = [
  {
    id: 'routine-open-strings',
    order: 1,
    minutes: 1,
    durationSeconds: 60,
    title: 'Open-String Practice',
    focusLabel: '1 minute · Say and play the 6 open strings (E A D G B E)',
    instruction: 'Pluck each open string from 6th (Low E) to 1st (High E), say its note aloud, and hit all six open strings cleanly.',
    exercises: [
      {
        id: 'daily-open-all',
        kind: 'find_all_occurrences',
        prompt: 'Pluck the 6 open strings on the nut (Fret 0): 6th E, 5th A, 4th D, 3rd G, 2nd B, and 1st E.',
        hint: 'Tap Fret 0 on all six strings from bottom (Low E) to top (High e).',
        targetCoords: [
          { stringIndex: 0, fret: 0 },
          { stringIndex: 1, fret: 0 },
          { stringIndex: 2, fret: 0 },
          { stringIndex: 3, fret: 0 },
          { stringIndex: 4, fret: 0 },
          { stringIndex: 5, fret: 0 },
        ],
        recommendedMaxFret: 12,
        successMessage: 'All 6 open strings mastered! Eddie Ate Dynamite, Good Bye Eddie.',
      },
    ],
  },
  {
    id: 'routine-low-e',
    order: 2,
    minutes: 3,
    durationSeconds: 180,
    title: 'Low E String Drill',
    focusLabel: '3 minutes · Natural notes E, F, G, A, B, C, D, E on 6th string',
    instruction: 'Locate target notes along the 6th (Low E) string without peeking at note labels.',
    exercises: [
      {
        id: 'daily-lowe-g',
        kind: 'find_by_name',
        prompt: 'Find G on the Low E (6th) string.',
        hint: 'Fret 0 is E, Fret 1 is F, so Fret 3 (first dot) is G.',
        targetCoords: [{ stringIndex: 0, fret: 3 }],
        targetNoteName: 'G',
        recommendedMaxFret: 12,
        successMessage: 'Correct! Low E Fret 3 is G (98.0 Hz).',
      },
      {
        id: 'daily-lowe-a',
        kind: 'find_by_name',
        prompt: 'Find A on the Low E (6th) string.',
        hint: 'Two frets up from G (Fret 3) lands on the second dot at Fret 5.',
        targetCoords: [{ stringIndex: 0, fret: 5 }],
        targetNoteName: 'A',
        recommendedMaxFret: 12,
        successMessage: 'Spot on! Low E Fret 5 is A — matches the open 5th string!',
      },
      {
        id: 'daily-lowe-c',
        kind: 'find_by_name',
        prompt: 'Find C on the Low E (6th) string.',
        hint: 'B is at Fret 7, and B–C is a half step (1 fret) -> Fret 8.',
        targetCoords: [{ stringIndex: 0, fret: 8 }],
        targetNoteName: 'C',
        recommendedMaxFret: 12,
        successMessage: 'Great! Low E Fret 8 is C.',
      },
    ],
  },
  {
    id: 'routine-a-string',
    order: 3,
    minutes: 3,
    durationSeconds: 180,
    title: 'A String Drill',
    focusLabel: '3 minutes · Practice notes A, Bb, C, D, E, F, G, A on 5th string',
    instruction: 'Drill the 5th (A) string landmark positions: 0 (A), 1 (Bb), 3 (C), 5 (D), 7 (E), 8 (F), 10 (G), 12 (A).',
    exercises: [
      {
        id: 'daily-a-bb',
        kind: 'find_by_name',
        prompt: 'Find B-flat (Bb) on the A (5th) string.',
        hint: 'One half step above open A (Fret 0) is Fret 1.',
        targetCoords: [{ stringIndex: 1, fret: 1 }],
        targetNoteName: 'Bb',
        recommendedMaxFret: 12,
        successMessage: 'Yes! A string Fret 1 is B-flat (Bb / A#).',
      },
      {
        id: 'daily-a-c',
        kind: 'find_by_name',
        prompt: 'Find C on the A (5th) string.',
        hint: 'Fret 3 (first inlay dot) on the 5th string is C.',
        targetCoords: [{ stringIndex: 1, fret: 3 }],
        targetNoteName: 'C',
        recommendedMaxFret: 12,
        successMessage: 'Nailed it! A string Fret 3 is C.',
      },
      {
        id: 'daily-a-e',
        kind: 'find_by_name',
        prompt: 'Find E on the A (5th) string.',
        hint: 'After D at Fret 5, move up a whole step (2 frets) to Fret 7.',
        targetCoords: [{ stringIndex: 1, fret: 7 }],
        targetNoteName: 'E',
        recommendedMaxFret: 12,
        successMessage: 'Right on! A string Fret 7 is E.',
      },
    ],
  },
  {
    id: 'routine-octaves',
    order: 4,
    minutes: 2,
    durationSeconds: 120,
    title: 'Octave Shapes Drill',
    focusLabel: '2 minutes · Find 5 notes using two-string, two-fret octave shapes',
    instruction: 'From Low E or A string notes, jump two strings up and two frets higher to sound the octave.',
    exercises: [
      {
        id: 'daily-oct-g',
        kind: 'match_octave',
        prompt: 'Low E Fret 3 is G. Tap its octave two strings up and two frets higher.',
        hint: 'From 6th string (Low E) + 2 strings = 4th string (D). Fret 3 + 2 = Fret 5.',
        anchorCoord: { stringIndex: 0, fret: 3 },
        referenceHighlights: [{ stringIndex: 0, fret: 3, label: 'G', variant: 'anchor' }],
        targetCoords: [{ stringIndex: 2, fret: 5 }],
        targetNoteName: 'G',
        recommendedMaxFret: 12,
        successMessage: 'Octave locked! D string Fret 5 is G (one octave above Low E Fret 3).',
      },
      {
        id: 'daily-oct-d',
        kind: 'match_octave',
        prompt: 'A string Fret 5 is D. Tap its octave two strings up and two frets higher.',
        hint: 'From 5th string (A) + 2 strings = 3rd string (G). Fret 5 + 2 = Fret 7.',
        anchorCoord: { stringIndex: 1, fret: 5 },
        referenceHighlights: [{ stringIndex: 1, fret: 5, label: 'D', variant: 'anchor' }],
        targetCoords: [{ stringIndex: 3, fret: 7 }],
        targetNoteName: 'D',
        recommendedMaxFret: 12,
        successMessage: 'Awesome! G string Fret 7 is D.',
      },
    ],
  },
  {
    id: 'routine-chord-roots',
    order: 5,
    minutes: 1,
    durationSeconds: 60,
    title: 'Chord Root Identification',
    focusLabel: '1 minute · Identify roots of E-shaped and A-shaped barre chords',
    instruction: 'Read the highlighted barre chord shape and identify its root note and chord name.',
    exercises: [
      {
        id: 'daily-root-gmaj',
        kind: 'identify_chord_root',
        prompt: 'An E-shaped barre chord has your index finger anchored at Low E Fret 3. What chord is this?',
        hint: 'Low E Fret 3 is G, so an E-shape barre chord at Fret 3 is G major.',
        anchorCoord: { stringIndex: 0, fret: 3 },
        referenceHighlights: [
          { stringIndex: 0, fret: 3, label: 'Root', variant: 'root' },
          { stringIndex: 1, fret: 5, variant: 'chord' },
          { stringIndex: 2, fret: 5, variant: 'chord' },
          { stringIndex: 3, fret: 4, variant: 'chord' },
          { stringIndex: 4, fret: 3, variant: 'chord' },
          { stringIndex: 5, fret: 3, variant: 'chord' },
        ],
        choices: ['F major', 'G major', 'A major', 'C major'],
        correctChoice: 'G major',
        recommendedMaxFret: 12,
        successMessage: 'G major! Root sits at Low E Fret 3 (G).',
      },
    ],
  },
];

export const GUITAR_FRETBOARD_LESSONS: readonly FretboardMasteryLesson[] = [
  {
    id: 'fb_lesson_01',
    number: 1,
    title: 'Lesson 01 – Open Strings',
    shortTitle: 'Open Strings',
    subtitle: 'E A D G B E from thickest (6th) to thinnest (1st)',
    estimatedMinutes: 4,
    spellingMode: 'sharp',
    recommendedMaxFret: 12,
    explanation: [
      'Memorize the six open-string notes from the thickest string (6th) to the thinnest string (1st): E, A, D, G, B, E.',
      'Use the classic phrase: "Eddie Ate Dynamite, Good Bye Eddie" — each word gives the open note from 6th string to 1st string.',
      'Daily practice instruction: Pluck each open string slowly, say its note name aloud, and play it again for 2 minutes every day until instant recall.',
    ],
    keyTakeaways: [
      '6th string (thickest) = Low E (82.4 Hz) · 1st string (thinnest) = High E (329.6 Hz)',
      'Order thickest -> thinnest: E · A · D · G · B · E',
      'Mnemonic: Eddie Ate Dynamite, Good Bye Eddie',
    ],
    referenceTable: {
      caption: 'Six Open-String Notes (Thickest to Thinnest)',
      headers: ['String number', 'Thickness', 'Note'],
      rows: [
        ['6th', 'Thickest', 'E'],
        ['5th', 'Bass', 'A'],
        ['4th', 'Mid-Low', 'D'],
        ['3rd', 'Mid-High', 'G'],
        ['2nd', 'Treble', 'B'],
        ['1st', 'Thinnest', 'E'],
      ],
    },
    vibeMentorTip:
      'Tap each string at Fret 0 (Open) while saying "Eddie Ate Dynamite, Good Bye Eddie". Your ears and fingers will lock in all 6 open strings within days!',
    focusHighlights: [
      { stringIndex: 0, fret: 0, label: 'E', variant: 'root' },
      { stringIndex: 1, fret: 0, label: 'A', variant: 'target' },
      { stringIndex: 2, fret: 0, label: 'D', variant: 'target' },
      { stringIndex: 3, fret: 0, label: 'G', variant: 'target' },
      { stringIndex: 4, fret: 0, label: 'B', variant: 'target' },
      { stringIndex: 5, fret: 0, label: 'E', variant: 'root' },
    ],
    demoSequence: [
      { stringIndex: 0, fret: 0, label: '6th (Thickest) · E2' },
      { stringIndex: 1, fret: 0, label: '5th · A2' },
      { stringIndex: 2, fret: 0, label: '4th · D3' },
      { stringIndex: 3, fret: 0, label: '3rd · G3' },
      { stringIndex: 4, fret: 0, label: '2nd · B3' },
      { stringIndex: 5, fret: 0, label: '1st (Thinnest) · E4' },
    ],
    exercises: [
      {
        id: 'l1-ex-tap-all-open',
        kind: 'find_all_occurrences',
        prompt: 'Pluck all 6 open strings on the nut (Fret 0) from 6th (E) up to 1st (e).',
        hint: 'Tap Fret 0 on every string along the left ivory nut.',
        targetCoords: [
          { stringIndex: 0, fret: 0 },
          { stringIndex: 1, fret: 0 },
          { stringIndex: 2, fret: 0 },
          { stringIndex: 3, fret: 0 },
          { stringIndex: 4, fret: 0 },
          { stringIndex: 5, fret: 0 },
        ],
        recommendedMaxFret: 12,
        successMessage: 'Brilliant! You sounded all six open strings: E A D G B E.',
      },
      {
        id: 'l1-ex-listen-open-d',
        kind: 'listen_identify',
        prompt: 'Listen to this open string ("Dynamite" in the mnemonic). Which open string is ringing?',
        hint: 'Click "Hear String" to replay the pitch — it is the 4th open string.',
        anchorCoord: { stringIndex: 2, fret: 0 },
        choices: ['6th (Low E)', '5th (A)', '4th (D)', '2nd (B)'],
        correctChoice: '4th (D)',
        recommendedMaxFret: 12,
        successMessage: 'Exact ear! That warm mid-low tone is the 4th open D string.',
      },
      {
        id: 'l1-ex-find-g-open',
        kind: 'tap_fret',
        prompt: 'Tap the open G string (3rd string) on the fretboard.',
        hint: '"Eddie Ate Dynamite, Good..." — the 3rd string from the bottom!',
        targetCoords: [{ stringIndex: 3, fret: 0 }],
        recommendedMaxFret: 12,
        successMessage: 'Correct! String 3 at Fret 0 is open G (196.0 Hz).',
      },
    ],
    knowledgeCheck: {
      id: 'l1-kc',
      question: 'From thickest (6th) to thinnest (1st), what are the six standard open-string notes?',
      options: [
        'E – B – G – D – A – E',
        'E – A – D – G – B – E',
        'G – D – A – E – B – E',
        'A – D – G – C – E – A',
      ],
      correctIndex: 1,
      explanation: 'From 6th (thickest) to 1st (thinnest), standard tuning is E – A – D – G – B – E ("Eddie Ate Dynamite, Good Bye Eddie").',
    },
  },
  {
    id: 'fb_lesson_02',
    number: 2,
    title: 'Lesson 02 – The Musical Alphabet',
    shortTitle: 'Musical Alphabet',
    subtitle: 'Natural notes A–G, sharps/flats, whole steps & half steps',
    estimatedMinutes: 5,
    spellingMode: 'both',
    recommendedMaxFret: 12,
    explanation: [
      'The musical alphabet uses only seven natural notes: A – B – C – D – E – F – G. After G, it cycles right back to A.',
      'Between most natural notes sits a sharp (#) or flat (b) — except B to C and E to F, which are natural half steps with NO note between them!',
      'On guitar, one fret equals one half step (semitone). Moving two frets moves a whole step (and usually lands on the next natural letter name).',
    ],
    keyTakeaways: [
      'Natural notes: A – B – C – D – E – F – G (no H!)',
      'Natural half steps (1 fret, no sharp/flat between): B–C and E–F',
      'Whole steps (2 frets, sharp/flat between): A–B, C–D, D–E, F–G, G–A',
    ],
    referenceTable: {
      caption: 'Chromatic Distances & Guitar Fret Steps',
      headers: ['Interval', 'Step Type', 'Frets', 'Between Note'],
      rows: [
        ['A to B', 'Whole step', '2 frets', 'A# / Bb'],
        ['B to C', 'Half step', '1 fret', 'None (adjacent)'],
        ['C to D', 'Whole step', '2 frets', 'C# / Db'],
        ['D to E', 'Whole step', '2 frets', 'D# / Eb'],
        ['E to F', 'Half step', '1 fret', 'None (adjacent)'],
        ['F to G', 'Whole step', '2 frets', 'F# / Gb'],
        ['G to A', 'Whole step', '2 frets', 'G# / Ab'],
      ],
    },
    vibeMentorTip:
      'Remember "Big Cats Eat Fish": B–C and E–F never have a fret skipped between them! Tap Fret 0 -> 1 on Low E (E -> F) and Fret 2 -> 3 on A string (B -> C) to hear those natural half steps.',
    focusHighlights: [
      { stringIndex: 0, fret: 0, label: 'E', variant: 'root' },
      { stringIndex: 0, fret: 1, label: 'F', variant: 'target' },
      { stringIndex: 1, fret: 0, label: 'A', variant: 'root' },
      { stringIndex: 1, fret: 1, label: 'A#/Bb', variant: 'octave' },
      { stringIndex: 1, fret: 2, label: 'B', variant: 'target' },
      { stringIndex: 1, fret: 3, label: 'C', variant: 'target' },
    ],
    demoSequence: [
      { stringIndex: 1, fret: 0, label: 'A (Fret 0)' },
      { stringIndex: 1, fret: 1, label: 'A#/Bb (Fret 1 · +1 half step)' },
      { stringIndex: 1, fret: 2, label: 'B (Fret 2 · whole step from A)' },
      { stringIndex: 1, fret: 3, label: 'C (Fret 3 · half step from B!)' },
      { stringIndex: 1, fret: 5, label: 'D (Fret 5 · whole step from C)' },
      { stringIndex: 1, fret: 7, label: 'E (Fret 7 · whole step from D)' },
      { stringIndex: 1, fret: 8, label: 'F (Fret 8 · half step from E!)' },
      { stringIndex: 1, fret: 10, label: 'G (Fret 10 · whole step from F)' },
      { stringIndex: 1, fret: 12, label: 'A (Fret 12 · octave!)' },
    ],
    exercises: [
      {
        id: 'l2-ex-ef-halfstep',
        kind: 'tap_fret',
        prompt: 'Open Low E is at Fret 0. Since E to F is a half step (1 fret), tap F on the Low E string.',
        hint: 'One fret up from open E (0) is Fret 1.',
        anchorCoord: { stringIndex: 0, fret: 0 },
        referenceHighlights: [{ stringIndex: 0, fret: 0, label: 'E', variant: 'anchor' }],
        targetCoords: [{ stringIndex: 0, fret: 1 }],
        recommendedMaxFret: 12,
        successMessage: 'Exactly! One fret above E is F — no sharp/flat lies between E and F.',
      },
      {
        id: 'l2-ex-cd-wholestep',
        kind: 'tap_fret',
        prompt: 'A string Fret 3 is C. Move up one whole step (2 frets) to tap D on the A string.',
        hint: 'From Fret 3 on the 5th string, add 2 frets -> Fret 5.',
        anchorCoord: { stringIndex: 1, fret: 3 },
        referenceHighlights: [{ stringIndex: 1, fret: 3, label: 'C', variant: 'anchor' }],
        targetCoords: [{ stringIndex: 1, fret: 5 }],
        recommendedMaxFret: 12,
        successMessage: 'Yes! C -> D is a whole step (2 frets), passing C#/Db at Fret 4.',
      },
      {
        id: 'l2-ex-listen-interval',
        kind: 'listen_identify',
        prompt: 'Listen to A string Fret 1 (between A and B). What enharmonic note is this?',
        hint: 'One half step above A and one half step below B.',
        anchorCoord: { stringIndex: 1, fret: 1 },
        choices: ['C# / Db', 'F# / Gb', 'A# / Bb', 'D# / Eb'],
        correctChoice: 'A# / Bb',
        recommendedMaxFret: 12,
        successMessage: 'Spot on! Fret 1 on the A string is A# / Bb.',
      },
    ],
    knowledgeCheck: {
      id: 'l2-kc',
      question: 'Which two natural note pairs have NO sharp or flat note between them (just 1 fret apart)?',
      options: [
        'A–B and D–E',
        'B–C and E–F',
        'C–D and G–A',
        'F–G and A–B',
      ],
      correctIndex: 1,
      explanation: 'B–C and E–F are natural half steps (1 fret apart on guitar) with no note between them.',
    },
  },
  {
    id: 'fb_lesson_03',
    number: 3,
    title: 'Lesson 03 – Low E String',
    shortTitle: 'Low E String',
    subtitle: 'Sixth-string landmarks: E, F, G, A, B, C, D, E',
    estimatedMinutes: 6,
    spellingMode: 'sharp',
    recommendedMaxFret: 12,
    explanation: [
      'Learn the 6th (Low E) string first — barre chords and major/pentatonic scale roots anchor right here.',
      'Master the natural notes along frets 0, 1, 3, 5, 7, 8, 10, and 12: E – F – G – A – B – C – D – E.',
      'Notice Fret 12 brings you back to E, exactly one octave higher than the open 6th string (half the string length!).',
    ],
    keyTakeaways: [
      'Fret markers guide you: 3 = G, 5 = A, 7 = B, 12 = E (double dots)',
      'Adjacent half steps sit at 0–1 (E–F) and 7–8 (B–C)',
      'Fret 12 is E again — one octave higher than open E2 (E3, 164.8 Hz)',
    ],
    referenceTable: {
      caption: '6th (Low E) String Landmark Positions',
      headers: ['Fret', '0', '1', '3', '5', '7', '8', '10', '12'],
      rows: [['Note', 'E', 'F', 'G', 'A', 'B', 'C', 'D', 'E']],
    },
    vibeMentorTip:
      'Say "E, F, G, A, B, C, D, E" aloud as you climb frets 0 -> 1 -> 3 -> 5 -> 7 -> 8 -> 10 -> 12 on the bottom string. Notice the inlay dots sit right under G (3), A (5), B (7), and octave E (12)!',
    focusHighlights: [
      { stringIndex: 0, fret: 0, label: 'E', variant: 'root' },
      { stringIndex: 0, fret: 1, label: 'F', variant: 'target' },
      { stringIndex: 0, fret: 3, label: 'G', variant: 'target' },
      { stringIndex: 0, fret: 5, label: 'A', variant: 'target' },
      { stringIndex: 0, fret: 7, label: 'B', variant: 'target' },
      { stringIndex: 0, fret: 8, label: 'C', variant: 'target' },
      { stringIndex: 0, fret: 10, label: 'D', variant: 'target' },
      { stringIndex: 0, fret: 12, label: 'E', variant: 'root' },
    ],
    demoSequence: [
      { stringIndex: 0, fret: 0, label: 'Fret 0 · E2' },
      { stringIndex: 0, fret: 1, label: 'Fret 1 · F2' },
      { stringIndex: 0, fret: 3, label: 'Fret 3 · G2' },
      { stringIndex: 0, fret: 5, label: 'Fret 5 · A2' },
      { stringIndex: 0, fret: 7, label: 'Fret 7 · B2' },
      { stringIndex: 0, fret: 8, label: 'Fret 8 · C3' },
      { stringIndex: 0, fret: 10, label: 'Fret 10 · D3' },
      { stringIndex: 0, fret: 12, label: 'Fret 12 · E3 (Octave!)' },
    ],
    exercises: [
      {
        id: 'l3-ex-find-g',
        kind: 'find_by_name',
        prompt: 'Find G on the Low E (6th) string without looking at a chart.',
        hint: 'First inlay dot above F (Fret 1) -> Fret 3 on the bottom string.',
        targetCoords: [{ stringIndex: 0, fret: 3 }],
        targetNoteName: 'G',
        recommendedMaxFret: 12,
        successMessage: 'Nailed it! Low E Fret 3 is G (G2, 98.0 Hz).',
      },
      {
        id: 'l3-ex-identify-fret5',
        kind: 'listen_identify',
        prompt: 'Identify the note highlighted at Fret 5 on the Low E (6th) string.',
        hint: 'Frets 0=E, 1=F, 3=G -> Fret 5 is the next natural letter.',
        anchorCoord: { stringIndex: 0, fret: 5 },
        referenceHighlights: [{ stringIndex: 0, fret: 5, label: '?', variant: 'anchor' }],
        choices: ['G', 'A', 'B', 'C'],
        correctChoice: 'A',
        recommendedMaxFret: 12,
        successMessage: 'Correct! Low E Fret 5 is A (110.0 Hz — exact match for open 5th string!).',
      },
      {
        id: 'l3-ex-find-d',
        kind: 'find_by_name',
        prompt: 'Find D on the Low E (6th) string.',
        hint: 'One whole step below the 12th-fret octave E -> Fret 10.',
        targetCoords: [{ stringIndex: 0, fret: 10 }],
        targetNoteName: 'D',
        recommendedMaxFret: 12,
        successMessage: 'Spot on! Low E Fret 10 is D.',
      },
      {
        id: 'l3-ex-find-12-octave',
        kind: 'find_by_name',
        prompt: 'Tap the 12th-fret octave E on the Low E (6th) string.',
        hint: 'Look for the double inlay dot at Fret 12 on the bottom string.',
        targetCoords: [{ stringIndex: 0, fret: 12 }],
        targetNoteName: 'E',
        recommendedMaxFret: 12,
        successMessage: 'Yes! Fret 12 on the Low E string repeats E one octave higher (E3).',
      },
    ],
    knowledgeCheck: {
      id: 'l3-kc',
      question: 'Which frets hold F, G, A, B, C, D, and octave E on the 6th (Low E) string?',
      options: [
        '1, 3, 5, 7, 8, 10, 12',
        '2, 4, 5, 7, 9, 11, 12',
        '1, 2, 4, 6, 8, 10, 12',
        '1, 3, 5, 6, 8, 10, 12',
      ],
      correctIndex: 0,
      explanation: 'On the 6th string: 0=E, 1=F, 3=G, 5=A, 7=B, 8=C, 10=D, and 12=E.',
    },
  },
  {
    id: 'fb_lesson_04',
    number: 4,
    title: 'Lesson 04 – A String',
    shortTitle: 'A String',
    subtitle: 'Fifth-string landmarks (A, Bb, C, D, E, F, G, A) & full chromatic map',
    estimatedMinutes: 6,
    spellingMode: 'flat',
    recommendedMaxFret: 12,
    explanation: [
      'Next learn the 5th (A) string — the second most important anchor string for barre chord roots (especially A-shape barre chords).',
      'Key lesson positions highlighted on the 5th string: Fret 0 = A, Fret 1 = B-flat (Bb), Fret 3 = C, Fret 5 = D, Fret 7 = E, Fret 8 = F, Fret 10 = G, and Fret 12 = A.',
      'Practice sequence: Play A open (0), C at fret 3, D at fret 5, E at fret 7, F at fret 8, G at fret 10, and A at fret 12.',
    ],
    keyTakeaways: [
      'Supplied landmark frets: 0=A, 1=B-flat (Bb), 3=C, 5=D, 7=E, 8=F, 10=G, 12=A',
      'Complete 0–12 chromatic sequence on 5th string: A (0) · Bb/A# (1) · B (2) · C (3) · Db/C# (4) · D (5) · Eb/D# (6) · E (7) · F (8) · Gb/F# (9) · G (10) · Ab/G# (11) · A (12)',
      'Notice B natural sits at Fret 2 (between Bb at Fret 1 and C at Fret 3)',
    ],
    referenceTable: {
      caption: '5th (A) String Landmark & Chromatic Reference (Frets 0–12)',
      headers: ['Fret', '0', '1', '2*', '3', '5', '7', '8', '10', '12'],
      rows: [
        ['Lesson Table', 'A', 'B-flat', '—', 'C', 'D', 'E', 'F', 'G', 'A'],
        ['Chromatic Fill', 'A', 'Bb / A#', 'B (natural)', 'C', 'D', 'E', 'F', 'G', 'A'],
      ],
    },
    curriculumNote:
      'Curriculum transparency note: Your supplied Lesson 4 table highlights Fret 1 as B-flat (common for F-major / Bb-key shapes), while natural B sits right next to it at Fret 2 (A -> Bb at 1 -> B at 2 -> C at 3). Both the exact Lesson 4 table and the complete chromatic 0–12 map are preserved here.',
    vibeMentorTip:
      'Think "A open, Bb at 1, C at 3, D at 5, E at 7, F at 8, G at 10, A at 12" — and remember B natural lives at Fret 2 whenever you walk chromatically from A to C!',
    focusHighlights: [
      { stringIndex: 1, fret: 0, label: 'A', variant: 'root' },
      { stringIndex: 1, fret: 1, label: 'Bb', variant: 'target' },
      { stringIndex: 1, fret: 2, label: 'B', variant: 'octave' },
      { stringIndex: 1, fret: 3, label: 'C', variant: 'target' },
      { stringIndex: 1, fret: 5, label: 'D', variant: 'target' },
      { stringIndex: 1, fret: 7, label: 'E', variant: 'target' },
      { stringIndex: 1, fret: 8, label: 'F', variant: 'target' },
      { stringIndex: 1, fret: 10, label: 'G', variant: 'target' },
      { stringIndex: 1, fret: 12, label: 'A', variant: 'root' },
    ],
    demoSequence: [
      { stringIndex: 1, fret: 0, label: 'Fret 0 · A2' },
      { stringIndex: 1, fret: 1, label: 'Fret 1 · Bb2 (Lesson 4 landmark)' },
      { stringIndex: 1, fret: 3, label: 'Fret 3 · C3' },
      { stringIndex: 1, fret: 5, label: 'Fret 5 · D3' },
      { stringIndex: 1, fret: 7, label: 'Fret 7 · E3' },
      { stringIndex: 1, fret: 8, label: 'Fret 8 · F3' },
      { stringIndex: 1, fret: 10, label: 'Fret 10 · G3' },
      { stringIndex: 1, fret: 12, label: 'Fret 12 · A3 (Octave!)' },
    ],
    exercises: [
      {
        id: 'l4-ex-find-c',
        kind: 'find_by_name',
        prompt: 'Find C on the A (5th) string.',
        hint: 'First inlay dot (Fret 3) on the 5th string.',
        targetCoords: [{ stringIndex: 1, fret: 3 }],
        targetNoteName: 'C',
        recommendedMaxFret: 12,
        successMessage: 'Spot on! A string Fret 3 is C (C3, 130.8 Hz).',
      },
      {
        id: 'l4-ex-find-bb',
        kind: 'find_by_name',
        prompt: 'Find B-flat (Bb) on the A (5th) string from Lesson 4.',
        hint: 'One half step (1 fret) above open A -> Fret 1.',
        targetCoords: [{ stringIndex: 1, fret: 1 }],
        targetNoteName: 'Bb',
        recommendedMaxFret: 12,
        successMessage: 'Yes! A string Fret 1 is B-flat (Bb / A#).',
      },
      {
        id: 'l4-ex-find-f',
        kind: 'find_by_name',
        prompt: 'Find F on the A (5th) string.',
        hint: 'E is at Fret 7, and E–F is one fret -> Fret 8!',
        targetCoords: [{ stringIndex: 1, fret: 8 }],
        targetNoteName: 'F',
        recommendedMaxFret: 12,
        successMessage: 'Correct! A string Fret 8 is F.',
      },
    ],
    knowledgeCheck: {
      id: 'l4-kc',
      question: 'Walking chromatically up the 5th (A) string from Fret 0 to Fret 5, which sequence is accurate?',
      options: [
        'A – B – C – D – E – F',
        'A – Bb – B – C – Db – D',
        'A – Bb – C – Db – D – Eb',
        'A – Ab – G – Gb – F – E',
      ],
      correctIndex: 1,
      explanation: 'Every fret is a half step: 0=A, 1=Bb (A#), 2=B, 3=C, 4=Db (C#), 5=D.',
    },
  },
  {
    id: 'fb_lesson_05',
    number: 5,
    title: 'Lesson 05 – Octaves',
    shortTitle: 'Octaves',
    subtitle: 'Find higher matching notes fast with the 2-string, 2-fret shape',
    estimatedMinutes: 5,
    spellingMode: 'sharp',
    recommendedMaxFret: 12,
    explanation: [
      'An octave is the exact same note letter ringing at a higher (or lower) pitch — double or half the frequency.',
      'Once you know a note on the Low E (6th) or A (5th) string, you can locate its octave immediately: move 2 frets higher and 2 strings higher!',
      'Why? Because 6th -> 4th (E to D) and 5th -> 3rd (A to G) are each tuned a minor seventh (10 semitones) apart; adding +2 frets completes 10 + 2 = 12 semitones (1 full octave). Note: from the 4th (D) or 3rd (G) strings across the B string, you shift +3 frets because G -> B is tuned a major third instead of a fourth.',
    ],
    keyTakeaways: [
      'Low E (6th) fret N -> D (4th) fret N + 2',
      'Example: Low E fret 3 = G  =>  D string fret 5 = G',
      'A (5th) fret N -> G (3rd) fret N + 2 (e.g., A fret 3 = C  =>  G fret 5 = C)',
    ],
    referenceTable: {
      caption: 'Two-String, Two-Fret Octave Shape Examples',
      headers: ['Anchor String & Fret', 'Anchor Note', 'Octave String & Fret', 'Octave Note'],
      rows: [
        ['6th (Low E) · Fret 3', 'G2 (98.0 Hz)', '4th (D) · Fret 5', 'G3 (196.0 Hz)'],
        ['5th (A) · Fret 3', 'C3 (130.8 Hz)', '3rd (G) · Fret 5', 'C4 (261.6 Hz)'],
        ['6th (Low E) · Fret 5', 'A2 (110.0 Hz)', '4th (D) · Fret 7', 'A3 (220.0 Hz)'],
      ],
    },
    vibeMentorTip:
      'Place your index finger on Low E Fret 3 (G) and ring finger on D Fret 5 (G). That diagonal 2-up, 2-over box unlocks the entire middle of your neck!',
    focusHighlights: [
      { stringIndex: 0, fret: 3, label: 'G2', variant: 'root' },
      { stringIndex: 2, fret: 5, label: 'G3', variant: 'octave' },
      { stringIndex: 1, fret: 3, label: 'C3', variant: 'root' },
      { stringIndex: 3, fret: 5, label: 'C4', variant: 'octave' },
    ],
    demoSequence: [
      { stringIndex: 0, fret: 3, label: 'Anchor: Low E Fret 3 (G2)' },
      { stringIndex: 2, fret: 5, label: 'Octave (+2 strings, +2 frets): D Fret 5 (G3)' },
      { stringIndex: 1, fret: 3, label: 'Anchor: A String Fret 3 (C3)' },
      { stringIndex: 3, fret: 5, label: 'Octave (+2 strings, +2 frets): G Fret 5 (C4)' },
    ],
    exercises: [
      {
        id: 'l5-ex-oct-g',
        kind: 'match_octave',
        prompt: 'Low E Fret 3 is G. Tap its matching octave two strings up and two frets higher.',
        hint: '6th string + 2 strings = 4th string (D); Fret 3 + 2 = Fret 5.',
        anchorCoord: { stringIndex: 0, fret: 3 },
        referenceHighlights: [{ stringIndex: 0, fret: 3, label: 'G2', variant: 'anchor' }],
        targetCoords: [{ stringIndex: 2, fret: 5 }],
        targetNoteName: 'G',
        recommendedMaxFret: 12,
        successMessage: 'Perfect match! Low E Fret 3 (G2) and D Fret 5 (G3) are an exact octave.',
      },
      {
        id: 'l5-ex-oct-c',
        kind: 'match_octave',
        prompt: 'A string Fret 3 is C. Find and tap its matching octave two strings up and two frets higher.',
        hint: '5th string + 2 strings = 3rd string (G); Fret 3 + 2 = Fret 5.',
        anchorCoord: { stringIndex: 1, fret: 3 },
        referenceHighlights: [{ stringIndex: 1, fret: 3, label: 'C3', variant: 'anchor' }],
        targetCoords: [{ stringIndex: 3, fret: 5 }],
        targetNoteName: 'C',
        recommendedMaxFret: 12,
        successMessage: 'Bullseye! G string Fret 5 is C (C4), one octave above A string Fret 3.',
      },
      {
        id: 'l5-ex-oct-a',
        kind: 'match_octave',
        prompt: 'Low E Fret 5 is A. Tap its matching octave on the D string.',
        hint: '4th (D) string, Fret 5 + 2 = Fret 7.',
        anchorCoord: { stringIndex: 0, fret: 5 },
        referenceHighlights: [{ stringIndex: 0, fret: 5, label: 'A2', variant: 'anchor' }],
        targetCoords: [{ stringIndex: 2, fret: 7 }],
        targetNoteName: 'A',
        recommendedMaxFret: 12,
        successMessage: 'Spot on! D string Fret 7 is A3 (220.0 Hz).',
      },
    ],
    knowledgeCheck: {
      id: 'l5-kc',
      question: 'Starting from A on the 5th string at Fret 3 (C), where does the two-string, two-fret octave shape place the higher C?',
      options: [
        '4th (D) string, Fret 5',
        '3rd (G) string, Fret 5',
        '3rd (G) string, Fret 4',
        '2nd (B) string, Fret 5',
      ],
      correctIndex: 1,
      explanation: 'Moving 2 strings higher from 5th (A) lands on the 3rd (G) string, and +2 frets from 3 gives Fret 5 = C.',
    },
  },
  {
    id: 'fb_lesson_06',
    number: 6,
    title: 'Lesson 06 – The 12th-Fret Rule',
    shortTitle: 'The 12th-Fret Rule',
    subtitle: 'Fret 12 repeats open strings; Frets 13–24 mirror Frets 1–12',
    estimatedMinutes: 4,
    spellingMode: 'sharp',
    recommendedMaxFret: 24,
    explanation: [
      'At Fret 12 (marked by double dots on the neck), every single string repeats its open-string note name one octave higher.',
      'Because there are 12 notes in the chromatic scale, the entire fretboard resets at Fret 12: Fret 13 matches Fret 1, Fret 14 matches Fret 2, Fret 15 matches Fret 3, and Fret 24 matches open strings two octaves up!',
      'This cuts your memorization job in half — once you know Frets 0–12, you automatically know Frets 13–24!',
    ],
    keyTakeaways: [
      'All 6 strings at Fret 12: 6th E · 5th A · 4th D · 3rd G · 2nd B · 1st E',
      'Formula for upper frets: Fret (12 + N) has the same note name as Fret N',
      'Fret 24 repeats the open strings a second octave higher',
    ],
    referenceTable: {
      caption: 'All Six Open-String vs. 12th-Fret Octave Relationships',
      headers: ['String', 'Open Note (Fret 0)', 'Fret 12 Note', 'Fret 15 Matches'],
      rows: [
        ['6th (Low E)', 'E (E2)', 'E (E3)', 'Fret 3 (G)'],
        ['5th (A)', 'A (A2)', 'A (A3)', 'Fret 3 (C)'],
        ['4th (D)', 'D (D3)', 'D (D4)', 'Fret 3 (F)'],
        ['3rd (G)', 'G (G3)', 'G (G4)', 'Fret 3 (A# / Bb)'],
        ['2nd (B)', 'B (B3)', 'B (B4)', 'Fret 3 (D)'],
        ['1st (High E)', 'E (E4)', 'E (E5)', 'Fret 3 (G)'],
      ],
    },
    vibeMentorTip:
      'Think of Fret 12 as a second nut! Toggle "0–24 Frets" above the board right now and compare Fret 3 (G) with Fret 15 (higher G) on Low E — same letter, one octave up.',
    focusHighlights: [
      { stringIndex: 0, fret: 12, label: 'E3', variant: 'root' },
      { stringIndex: 1, fret: 12, label: 'A3', variant: 'octave' },
      { stringIndex: 2, fret: 12, label: 'D4', variant: 'octave' },
      { stringIndex: 3, fret: 12, label: 'G4', variant: 'octave' },
      { stringIndex: 4, fret: 12, label: 'B4', variant: 'octave' },
      { stringIndex: 5, fret: 12, label: 'E5', variant: 'root' },
    ],
    demoSequence: [
      { stringIndex: 0, fret: 0, label: '6th Open · E2' },
      { stringIndex: 0, fret: 12, label: '6th Fret 12 · E3 (Octave)' },
      { stringIndex: 1, fret: 0, label: '5th Open · A2' },
      { stringIndex: 1, fret: 12, label: '5th Fret 12 · A3 (Octave)' },
      { stringIndex: 0, fret: 3, label: '6th Fret 3 · G2' },
      { stringIndex: 0, fret: 15, label: '6th Fret 15 · G3 (Fret 3 + 12!)' },
    ],
    exercises: [
      {
        id: 'l6-ex-12th-d',
        kind: 'tap_fret',
        prompt: 'Find the 12th-fret octave of the 4th (D) string.',
        hint: 'Double-dot Fret 12 on the 4th string (D).',
        anchorCoord: { stringIndex: 2, fret: 0 },
        referenceHighlights: [{ stringIndex: 2, fret: 0, label: 'D3', variant: 'anchor' }],
        targetCoords: [{ stringIndex: 2, fret: 12 }],
        recommendedMaxFret: 24,
        successMessage: 'Exact! 4th string Fret 12 is D (D4, 293.7 Hz).',
      },
      {
        id: 'l6-ex-upper-15',
        kind: 'find_by_name',
        prompt: 'Since Fret 3 on Low E is G, tap the repeated G at Fret 15 (Fret 3 + 12) on the Low E string.',
        hint: 'Scroll right past Fret 12 to Fret 15 on the bottom 6th string.',
        anchorCoord: { stringIndex: 0, fret: 3 },
        referenceHighlights: [{ stringIndex: 0, fret: 3, label: 'G', variant: 'anchor' }],
        targetCoords: [{ stringIndex: 0, fret: 15 }],
        targetNoteName: 'G',
        recommendedMaxFret: 24,
        successMessage: 'Awesome! Fret 15 repeats Fret 3 one octave higher (G3).',
      },
      {
        id: 'l6-ex-identify-17',
        kind: 'listen_identify',
        prompt: 'What note rings at Fret 17 on the 5th (A) string? (Hint: 17 - 12 = 5!)',
        hint: 'A string Fret 5 is D, so Fret 17 is the same letter one octave higher.',
        anchorCoord: { stringIndex: 1, fret: 17 },
        referenceHighlights: [{ stringIndex: 1, fret: 17, label: '?', variant: 'anchor' }],
        choices: ['C', 'D', 'E', 'G'],
        correctChoice: 'D',
        recommendedMaxFret: 24,
        successMessage: 'You nailed it! 17 - 12 = 5 -> D on the A string.',
      },
    ],
    knowledgeCheck: {
      id: 'l6-kc',
      question: 'Which fret repeats the exact same note name as Fret 3 one octave higher?',
      options: ['Fret 12', 'Fret 14', 'Fret 15', 'Fret 17'],
      correctIndex: 2,
      explanation: 'Every note repeats 12 frets higher: 3 + 12 = Fret 15.',
    },
  },
  {
    id: 'fb_lesson_07',
    number: 7,
    title: 'Lesson 07 – Learn Note Pairs',
    shortTitle: 'Learn Note Pairs',
    subtitle: '3-week chunked memorization & daily neck-wide drills',
    estimatedMinutes: 5,
    spellingMode: 'sharp',
    recommendedMaxFret: 12,
    explanation: [
      'Do not try to memorize all 12 frets across 6 strings in one day! Break the neck into small weekly note groups.',
      'Week 1: Focus on E, F, G and A, B, C along the Low E and A strings. Week 2: Add D, E, F and G, A, B across those anchor strings. Week 3: Fill in every remaining sharp/flat and drill full revision across all six strings using octave shapes!',
      'Daily drill: Pick one note (like "C"), find every C on the Low E and A strings, then map it onto the higher strings using octaves.',
    ],
    keyTakeaways: [
      'Week 1 pairs: E, F, G and A, B, C (Low E & A strings)',
      'Week 2 pairs: D, E, F and G, A, B',
      'Week 3: Remaining sharp/flat notes + full revision across all 6 strings',
    ],
    referenceTable: {
      caption: 'Three-Week Chunked Note Memorization Plan',
      headers: ['Phase', 'Group 1', 'Group 2', 'Daily Drill'],
      rows: [
        ['Week 1', 'E, F, G', 'A, B, C', 'Locate on 6th & 5th strings'],
        ['Week 2', 'D, E, F', 'G, A, B', 'Alternate strings & check octaves'],
        ['Week 3', 'Remaining sharps/flats', 'Full revision', 'Find target note across all 6 strings'],
      ],
    },
    vibeMentorTip:
      'Picking one target letter per day ("Today is C day!") turns confusion into automatic speed. Start on Low E & A, then trace up to the upper strings!',
    focusHighlights: [
      { stringIndex: 0, fret: 8, label: 'C', variant: 'target' },
      { stringIndex: 1, fret: 3, label: 'C', variant: 'target' },
      { stringIndex: 2, fret: 10, label: 'C', variant: 'octave' },
      { stringIndex: 3, fret: 5, label: 'C', variant: 'octave' },
      { stringIndex: 4, fret: 1, label: 'C', variant: 'octave' },
      { stringIndex: 5, fret: 8, label: 'C', variant: 'target' },
    ],
    demoSequence: [
      { stringIndex: 0, fret: 8, label: '6th · Fret 8 (C)' },
      { stringIndex: 1, fret: 3, label: '5th · Fret 3 (C)' },
      { stringIndex: 2, fret: 10, label: '4th · Fret 10 (C)' },
      { stringIndex: 3, fret: 5, label: '3rd · Fret 5 (C)' },
      { stringIndex: 4, fret: 1, label: '2nd · Fret 1 (C)' },
      { stringIndex: 5, fret: 8, label: '1st · Fret 8 (C)' },
    ],
    exercises: [
      {
        id: 'l7-ex-find-c-ea',
        kind: 'find_all_occurrences',
        prompt: 'Week 1 Drill: Find every C on the Low E (6th) and A (5th) strings (Frets 0–12).',
        hint: 'Low E Fret 8 is C, and A string Fret 3 is C.',
        targetCoords: [
          { stringIndex: 0, fret: 8 },
          { stringIndex: 1, fret: 3 },
        ],
        targetNoteName: 'C',
        recommendedMaxFret: 12,
        successMessage: 'Both anchor C locations found! Now you can project C anywhere via octaves.',
      },
      {
        id: 'l7-ex-find-all-g',
        kind: 'find_all_occurrences',
        prompt: 'Full Neck Drill: Find all 7 occurrences of G on Frets 0–12 across the 6 strings! (Wait: remember G open AND G fret 12 are on the 3rd string!)',
        hint: '6th Fret 3 · 5th Fret 10 · 4th Fret 5 · 3rd Fret 0 & Fret 12 · 2nd Fret 8 · 1st Fret 3.',
        targetCoords: [
          { stringIndex: 0, fret: 3 },
          { stringIndex: 1, fret: 10 },
          { stringIndex: 2, fret: 5 },
          { stringIndex: 3, fret: 0 },
          { stringIndex: 3, fret: 12 },
          { stringIndex: 4, fret: 8 },
          { stringIndex: 5, fret: 3 },
        ],
        targetNoteName: 'G',
        recommendedMaxFret: 12,
        successMessage: 'Incredible! You mapped every single G across Frets 0–12.',
      },
    ],
    knowledgeCheck: {
      id: 'l7-kc',
      question: 'According to Lesson 7, which two small note groups are studied during Week 1?',
      options: [
        'D, E, F and G, A, B',
        'E, F, G and A, B, C',
        'C, D, E and F#, G#, A#',
        'Only open strings',
      ],
      correctIndex: 1,
      explanation: 'Week 1 focuses on E, F, G and A, B, C on the low E and A strings before moving to D, E, F and G, A, B in Week 2.',
    },
  },
  {
    id: 'fb_lesson_08',
    number: 8,
    title: 'Lesson 08 – Connect with CAGED',
    shortTitle: 'Connect with CAGED',
    subtitle: 'Navigate chords & scales using C, A, G, E, D root octaves',
    estimatedMinutes: 5,
    spellingMode: 'sharp',
    recommendedMaxFret: 12,
    explanation: [
      'CAGED is a fretboard navigation system built on five familiar open-chord shapes: C, A, G, E, and D. Together they tile the entire neck cleanly.',
      'Start with root-note octave connections: pick a root on the 6th string and connect it via the octave shape to the 4th string; pick a root on the 5th string and connect it to the 3rd string.',
      'For example, Low E Fret 3 (G) links directly to D string Fret 5 (G) — giving you a visual "GPS" to locate chords and scales anywhere on the guitar.',
    ],
    keyTakeaways: [
      'Five shapes spell C – A – G – E – D seamlessly up the neck',
      '6th-to-4th string octave root anchor: Low E (Fret N) -> D (Fret N + 2)',
      '5th-to-3rd string octave root anchor: A (Fret N) -> G (Fret N + 2)',
    ],
    referenceTable: {
      caption: 'CAGED Root-Octave Neck GPS Connections',
      headers: ['Root Pair', 'Anchor String', 'Octave String', 'Example (G / C)'],
      rows: [
        ['6th -> 4th String', 'Low E (Fret N)', 'D String (Fret N + 2)', 'Low E Fret 3 (G) -> D Fret 5 (G)'],
        ['5th -> 3rd String', 'A String (Fret N)', 'G String (Fret N + 2)', 'A Fret 3 (C) -> G Fret 5 (C)'],
      ],
    },
    vibeMentorTip:
      'Think of CAGED root octaves as highway exits on the fretboard. Once you spot a 6th-string or 5th-string root, your octave GPS shows where the next shape begins!',
    focusHighlights: [
      { stringIndex: 0, fret: 3, label: 'G (6th)', variant: 'root' },
      { stringIndex: 2, fret: 5, label: 'G (4th)', variant: 'octave' },
      { stringIndex: 1, fret: 3, label: 'C (5th)', variant: 'root' },
      { stringIndex: 3, fret: 5, label: 'C (3rd)', variant: 'octave' },
      { stringIndex: 1, fret: 10, label: 'G (C-shape)', variant: 'target' },
    ],
    demoSequence: [
      { stringIndex: 0, fret: 3, label: 'E-shape Root: 6th Fret 3 (G)' },
      { stringIndex: 2, fret: 5, label: '4th String Octave Root: D Fret 5 (G)' },
      { stringIndex: 1, fret: 3, label: 'A-shape Root: 5th Fret 3 (C)' },
      { stringIndex: 3, fret: 5, label: '3rd String Octave Root: G Fret 5 (C)' },
    ],
    exercises: [
      {
        id: 'l8-ex-6to4',
        kind: 'match_octave',
        prompt: 'Find G on Low E (Fret 3), then tap its 4th-string octave companion to complete the 6th-to-4th CAGED link.',
        hint: '6th string Fret 3 -> 4th (D) string Fret 5.',
        anchorCoord: { stringIndex: 0, fret: 3 },
        referenceHighlights: [{ stringIndex: 0, fret: 3, label: 'Root G', variant: 'root' }],
        targetCoords: [{ stringIndex: 2, fret: 5 }],
        targetNoteName: 'G',
        recommendedMaxFret: 12,
        successMessage: 'Unlocked! The 6th-to-4th octave link anchors E-shape and D-shape CAGED voicings.',
      },
      {
        id: 'l8-ex-5to3',
        kind: 'match_octave',
        prompt: 'Now connect the 5th-to-3rd link for D: A string Fret 5 is D. Tap its 3rd-string octave.',
        hint: '5th (A) Fret 5 + 2 strings, + 2 frets -> 3rd (G) Fret 7.',
        anchorCoord: { stringIndex: 1, fret: 5 },
        referenceHighlights: [{ stringIndex: 1, fret: 5, label: 'Root D', variant: 'root' }],
        targetCoords: [{ stringIndex: 3, fret: 7 }],
        targetNoteName: 'D',
        recommendedMaxFret: 12,
        successMessage: 'Clean CAGED navigation! G string Fret 7 is D.',
      },
    ],
    knowledgeCheck: {
      id: 'l8-kc',
      question: 'What five open-chord shapes form the CAGED fretboard navigation system?',
      options: [
        'A, B, C, D, E',
        'C, A, G, E, D',
        'E, F, G, A, B',
        'C, D, E, F, G',
      ],
      correctIndex: 1,
      explanation: 'The CAGED system connects the five movable chord shapes C, A, G, E, and D across the fretboard.',
    },
  },
  {
    id: 'fb_lesson_09',
    number: 9,
    title: 'Lesson 09 – Apply It to Chords',
    shortTitle: 'Apply It to Chords',
    subtitle: 'E-shape & A-shape barre chord roots on Low E and A strings',
    estimatedMinutes: 5,
    spellingMode: 'sharp',
    recommendedMaxFret: 12,
    explanation: [
      'Now put your Low E and A string note knowledge directly to work playing movable barre chords!',
      'An E-shaped barre chord places its root under your index finger on the 6th (Low E) string: Low E Fret 3 = G -> G major barre chord.',
      'An A-shaped barre chord places its root on the 5th (A) string: A string Fret 3 = C -> C major barre chord. Knowing just those two strings lets you play any major barre chord on demand!',
    ],
    keyTakeaways: [
      'E-shaped barre chord: Root sits on the 6th (Low E) string',
      'Low E Fret 3 = G  =>  G major E-shape barre chord (3-5-5-4-3-3)',
      'A-shaped barre chord: Root sits on the 5th (A) string (Fret 3 = C => C major)',
    ],
    referenceTable: {
      caption: 'Movable Barre Chord Root Examples',
      headers: ['Barre Shape', 'Root String', 'Fret & Note', 'Resulting Chord'],
      rows: [
        ['E-shape barre', '6th (Low E)', 'Fret 1 = F', 'F major'],
        ['E-shape barre', '6th (Low E)', 'Fret 3 = G', 'G major'],
        ['E-shape barre', '6th (Low E)', 'Fret 5 = A', 'A major'],
        ['A-shape barre', '5th (A)', 'Fret 3 = C', 'C major'],
        ['A-shape barre', '5th (A)', 'Fret 5 = D', 'D major'],
      ],
    },
    vibeMentorTip:
      'Look ONLY at where your index finger lands on the Low E or A string! Fret 3 on Low E? That is G -> G major E-shape. Fret 3 on A string? That is C -> C major A-shape!',
    focusHighlights: [
      { stringIndex: 0, fret: 3, label: 'G Root', variant: 'root' },
      { stringIndex: 1, fret: 5, label: 'D', variant: 'target' },
      { stringIndex: 2, fret: 5, label: 'G', variant: 'octave' },
      { stringIndex: 3, fret: 4, label: 'B', variant: 'target' },
      { stringIndex: 4, fret: 3, label: 'D', variant: 'target' },
      { stringIndex: 5, fret: 3, label: 'G', variant: 'target' },
    ],
    demoSequence: [
      { stringIndex: 0, fret: 3, label: 'E-shape Root: Low E Fret 3 (G) -> G Major' },
      { stringIndex: 2, fret: 5, label: 'Octave G on D Fret 5' },
      { stringIndex: 1, fret: 3, label: 'A-shape Root: A String Fret 3 (C) -> C Major' },
      { stringIndex: 3, fret: 5, label: 'Octave C on G Fret 5' },
    ],
    exercises: [
      {
        id: 'l9-ex-eshape-g',
        kind: 'identify_chord_root',
        prompt: 'You form an E-shaped barre chord rooted at Low E Fret 3. Which chord does this produce?',
        hint: 'Check the note on the 6th string at Fret 3.',
        anchorCoord: { stringIndex: 0, fret: 3 },
        referenceHighlights: [
          { stringIndex: 0, fret: 3, label: 'Root', variant: 'root' },
          { stringIndex: 1, fret: 5, variant: 'chord' },
          { stringIndex: 2, fret: 5, variant: 'chord' },
          { stringIndex: 3, fret: 4, variant: 'chord' },
          { stringIndex: 4, fret: 3, variant: 'chord' },
          { stringIndex: 5, fret: 3, variant: 'chord' },
        ],
        choices: ['E major', 'F major', 'G major', 'C major'],
        correctChoice: 'G major',
        recommendedMaxFret: 12,
        successMessage: 'Spot on! Low E Fret 3 is G -> G major E-shaped barre chord.',
      },
      {
        id: 'l9-ex-ashape-c',
        kind: 'identify_chord_root',
        prompt: 'Now you hold an A-shaped barre chord rooted at A string Fret 3. What chord is this?',
        hint: 'Check the note on the 5th (A) string at Fret 3.',
        anchorCoord: { stringIndex: 1, fret: 3 },
        referenceHighlights: [
          { stringIndex: 1, fret: 3, label: 'Root', variant: 'root' },
          { stringIndex: 2, fret: 5, variant: 'chord' },
          { stringIndex: 3, fret: 5, variant: 'chord' },
          { stringIndex: 4, fret: 5, variant: 'chord' },
          { stringIndex: 5, fret: 3, variant: 'chord' },
        ],
        choices: ['Bb major', 'C major', 'D major', 'G major'],
        correctChoice: 'C major',
        recommendedMaxFret: 12,
        successMessage: 'Correct! A string Fret 3 is C -> C major A-shaped barre chord.',
      },
      {
        id: 'l9-ex-tap-amaj-root',
        kind: 'tap_fret',
        prompt: 'Where do you anchor an E-shaped A major barre chord? Tap its root note on the Low E string.',
        hint: 'Find A on the 6th (Low E) string -> Fret 5.',
        targetCoords: [{ stringIndex: 0, fret: 5 }],
        recommendedMaxFret: 12,
        successMessage: 'Awesome! Anchoring an E-shape barre at Low E Fret 5 gives A major.',
      },
    ],
    knowledgeCheck: {
      id: 'l9-kc',
      question: 'Which string holds the root note of an A-shaped barre chord?',
      options: [
        '6th (Low E) string',
        '5th (A) string',
        '3rd (G) string',
        '1st (High E) string',
      ],
      correctIndex: 1,
      explanation: 'An A-shaped barre chord takes its root note from the 5th (A) string — e.g., Fret 3 = C -> C major.',
    },
  },
  {
    id: 'fb_lesson_10',
    number: 10,
    title: 'Lesson 10 – Apply It to Scales',
    shortTitle: 'Apply It to Scales',
    subtitle: 'E minor pentatonic open position & octave root connections',
    estimatedMinutes: 6,
    spellingMode: 'sharp',
    recommendedMaxFret: 12,
    explanation: [
      'Scales lock note names into muscle memory while building clean picking and fretting coordination.',
      'Start with the E minor pentatonic scale (notes: E – G – A – B – D) in open position, focusing first on frets 0 and 3 on the Low E and A strings before continuing across D, G, B, and High E.',
      'Notice how on the 5th (A) string, open A (0) is the 4th degree and B sits at Fret 2 — while frets 0 and 3 on Low E (E, G) and frets 0 and 3 on A (A, C — wait: check C!) — HOLD ON: let us be crystal clear and musically honest here!',
    ],
    keyTakeaways: [
      'E minor pentatonic notes: E (Root), G (b3), A (4), B (5), D (b7)',
      'Introductory Low E & A exercise highlighted in curriculum: Low E Frets 0 (E) & 3 (G), A String Fret 0 (A) & Fret 2 (B) / Fret 3 blues-position note exploration',
      'Standard open E minor pentatonic pattern (Frets 0–3): 6th [0,3] · 5th [0,2] · 4th [0,2] · 3rd [0,2] · 2nd [0,3] · 1st [0,3]',
    ],
    referenceTable: {
      caption: 'Open-Position E Minor Pentatonic Map (Roots on 6th Fret 0, 4th Fret 2, 1st Fret 0)',
      headers: ['String', 'Open (Fret 0)', 'Scale Fret', 'Notes'],
      rows: [
        ['6th (Low E)', 'E (Root)', 'Fret 3 (G)', 'E, G'],
        ['5th (A)', 'A', 'Fret 2 (B) · Intro Focus: 0 & 3', 'A, B (Intro: A, C)'],
        ['4th (D)', 'D', 'Fret 2 (E Root · Octave of 6th open!)', 'D, E'],
        ['3rd (G)', 'G', 'Fret 2 (A)', 'G, A'],
        ['2nd (B)', 'B', 'Fret 3 (D)', 'B, D'],
        ['1st (High E)', 'E (Root)', 'Fret 3 (G)', 'E, G'],
      ],
    },
    curriculumNote:
      'Music theory accuracy note: Pure E minor pentatonic contains E, G, A, B, D (on the A string, that is Fret 0 = A and Fret 2 = B, whereas Fret 3 on the A string is C, the minor 6th / b6 from natural minor). We include both the curriculum intro exercise on frets 0 & 3 AND the exact E minor pentatonic pattern [6th: 0,3 | 5th: 0,2 | 4th: 0,2 | 3rd: 0,2 | 2nd: 0,3 | 1st: 0,3] so your ear and theory stay 100% accurate!',
    vibeMentorTip:
      'Notice the Root E appears three times right inside Open Position: 6th string Open (E2), 4th string Fret 2 (E3 — +2 frets from 0!), and 1st string Open (E4). Say "E!" each time you pass a root note!',
    focusHighlights: [
      { stringIndex: 0, fret: 0, label: 'E', variant: 'root' },
      { stringIndex: 0, fret: 3, label: 'G', variant: 'scale' },
      { stringIndex: 1, fret: 0, label: 'A', variant: 'scale' },
      { stringIndex: 1, fret: 2, label: 'B', variant: 'scale' },
      { stringIndex: 1, fret: 3, label: 'C*', variant: 'target' },
      { stringIndex: 2, fret: 0, label: 'D', variant: 'scale' },
      { stringIndex: 2, fret: 2, label: 'E', variant: 'root' },
      { stringIndex: 3, fret: 0, label: 'G', variant: 'scale' },
      { stringIndex: 3, fret: 2, label: 'A', variant: 'scale' },
      { stringIndex: 4, fret: 0, label: 'B', variant: 'scale' },
      { stringIndex: 4, fret: 3, label: 'D', variant: 'scale' },
      { stringIndex: 5, fret: 0, label: 'E', variant: 'root' },
      { stringIndex: 5, fret: 3, label: 'G', variant: 'scale' },
    ],
    demoSequence: [
      { stringIndex: 0, fret: 0, label: '6th Open · E (Root)' },
      { stringIndex: 0, fret: 3, label: '6th Fret 3 · G' },
      { stringIndex: 1, fret: 0, label: '5th Open · A' },
      { stringIndex: 1, fret: 2, label: '5th Fret 2 · B' },
      { stringIndex: 2, fret: 0, label: '4th Open · D' },
      { stringIndex: 2, fret: 2, label: '4th Fret 2 · E (Octave Root!)' },
      { stringIndex: 3, fret: 0, label: '3rd Open · G' },
      { stringIndex: 3, fret: 2, label: '3rd Fret 2 · A' },
      { stringIndex: 4, fret: 0, label: '2nd Open · B' },
      { stringIndex: 4, fret: 3, label: '2nd Fret 3 · D' },
      { stringIndex: 5, fret: 0, label: '1st Open · E (Top Root)' },
      { stringIndex: 5, fret: 3, label: '1st Fret 3 · G' },
    ],
    exercises: [
      {
        id: 'l10-ex-intro-ea',
        kind: 'find_all_occurrences',
        prompt: 'Intro Exercise: Play frets 0 and 3 on the Low E (6th) and A (5th) strings slowly to warm up your fingers.',
        hint: 'Tap (6th, Fret 0), (6th, Fret 3), (5th, Fret 0), and (5th, Fret 3).',
        targetCoords: [
          { stringIndex: 0, fret: 0 },
          { stringIndex: 0, fret: 3 },
          { stringIndex: 1, fret: 0 },
          { stringIndex: 1, fret: 3 },
        ],
        recommendedMaxFret: 12,
        successMessage: 'Smooth finger coordination! Low E gave E & G; A string gave A & C.',
      },
      {
        id: 'l10-ex-root-octave',
        kind: 'match_octave',
        prompt: 'From the open Low E root (6th string, Fret 0), use the 2-string, 2-fret octave shape to locate the next E root inside E minor pentatonic.',
        hint: '6th string + 2 strings = 4th (D) string; Fret 0 + 2 = Fret 2 (E3).',
        anchorCoord: { stringIndex: 0, fret: 0 },
        referenceHighlights: [{ stringIndex: 0, fret: 0, label: 'E2', variant: 'root' }],
        targetCoords: [{ stringIndex: 2, fret: 2 }],
        targetNoteName: 'E',
        recommendedMaxFret: 12,
        successMessage: 'Yes! D string Fret 2 is your E octave root inside the open E minor pentatonic box!',
      },
      {
        id: 'l10-ex-play-pentatonic',
        kind: 'find_all_occurrences',
        prompt: 'Playable E Minor Pentatonic Challenge: Locate the 4 bottom-half scale notes across 6th & 5th strings (6th: 0 & 3; 5th: 0 & 2) plus the D-string octave E (4th: 2).',
        hint: 'Tap Low E Fret 0 (E), Low E Fret 3 (G), A Fret 0 (A), A Fret 2 (B), and D Fret 2 (E).',
        targetCoords: [
          { stringIndex: 0, fret: 0 },
          { stringIndex: 0, fret: 3 },
          { stringIndex: 1, fret: 0 },
          { stringIndex: 1, fret: 2 },
          { stringIndex: 2, fret: 2 },
        ],
        recommendedMaxFret: 12,
        successMessage: 'Congratulations! You completed all 10 lessons of Guitar Fretboard Mastery!',
      },
    ],
    knowledgeCheck: {
      id: 'l10-kc',
      question: 'Which five notes make up the E minor pentatonic scale?',
      options: [
        'E – F# – G# – B – C#',
        'E – G – A – B – D',
        'E – F – G – A – C',
        'E – G – A – C – D',
      ],
      correctIndex: 1,
      explanation: 'E minor pentatonic uses Root (E), minor 3rd (G), 4th (A), 5th (B), and minor 7th (D).',
    },
  },
];
