/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Verified Guitar Practice Exercises: Scale Exercises, Chord Exercises, Finger Exercises
 *
 * Every note name, MIDI pitch, and frequency is derived directly from standard tuning:
 *   6th: E2 (MIDI 40) | 5th: A2 (MIDI 45) | 4th: D3 (MIDI 50)
 *   3rd: G3 (MIDI 55) | 2nd: B3 (MIDI 59) | 1st: E4 (MIDI 64)
 */

import {
  getFretPosition,
  NoteSpellingMode,
} from './guitarFretboardMasteryCurriculum';

export type GuitarPracticeCategory = 'scales' | 'chords' | 'fingers';
export type DifficultyTier = 'Beginner' | 'Intermediate' | 'Advanced';

export interface GuitarSequenceStep {
  stringIndex: number; // 0 (6th E) .. 5 (1st e)
  fret: number; // 0..15
  finger: 0 | 1 | 2 | 3 | 4; // 0 = Open, 1..4 = fretting finger
  durationBeats: number; // Musical beat length (e.g., 1 = quarter, 2 = half)
  noteName: string;
  midi: number;
  frequency: number;
}

export interface GuitarSequenceExercise {
  id: string;
  category: 'scales' | 'fingers';
  name: string;
  difficulty: DifficultyTier;
  defaultBpm: number;
  spellingMode: NoteSpellingMode;
  maxFret: 12 | 15;
  steps: GuitarSequenceStep[];
}

export interface GuitarChordVoicingStep {
  shortLabel: string;
  name: string;
  durationBeats: number;
  /** Length 6 from index 0 (6th Low E) to index 5 (1st High E); -1 = muted */
  frets: [number, number, number, number, number, number];
  /** Finger per string; -1 = muted, 0 = open, 1..4 = fretting finger */
  fingers: [
    -1 | 0 | 1 | 2 | 3 | 4,
    -1 | 0 | 1 | 2 | 3 | 4,
    -1 | 0 | 1 | 2 | 3 | 4,
    -1 | 0 | 1 | 2 | 3 | 4,
    -1 | 0 | 1 | 2 | 3 | 4,
    -1 | 0 | 1 | 2 | 3 | 4
  ];
}

export interface GuitarChordExercise {
  id: string;
  category: 'chords';
  name: string;
  shortLabel: string;
  difficulty: DifficultyTier;
  defaultBpm: number;
  placementBeats: number;
  strumBeats: number;
  expectedRoot: string; // e.g., 'E', 'C', 'G', 'F', 'B'
  expectedQuality: 'maj' | 'min' | '7';
  /** Length 6 from index 0 (6th Low E) to index 5 (1st High E); -1 = muted */
  frets: [number, number, number, number, number, number];
  /** Finger per string; -1 = muted, 0 = open, 1..4 = fretting finger */
  fingers: [-1 | 0 | 1 | 2 | 3 | 4, -1 | 0 | 1 | 2 | 3 | 4, -1 | 0 | 1 | 2 | 3 | 4, -1 | 0 | 1 | 2 | 3 | 4, -1 | 0 | 1 | 2 | 3 | 4, -1 | 0 | 1 | 2 | 3 | 4];
  /** Optional multi-chord transition progression; omitted for single simultaneous chord exercises */
  transitionSequence?: GuitarChordVoicingStep[];
}

export function computeStepDurationMs(durationBeats: number, bpm: number): number {
  const safeBpm = Math.max(40, Math.min(180, bpm));
  const safeBeats = Math.max(0.25, durationBeats);
  return Math.round((safeBeats * 60_000) / safeBpm);
}

/**
 * Computes exact cumulative millisecond deadlines relative to start = 0ms
 * so multi-step playback anchors to an absolute beat grid without cumulative timer drift.
 */
export function computeAbsoluteBeatTimelineMs(
  durationsBeats: readonly number[],
  bpm: number
): number[] {
  const safeBpm = Math.max(40, Math.min(180, bpm));
  let cumulativeBeats = 0;
  return durationsBeats.map((beats) => {
    cumulativeBeats += Math.max(0.25, beats);
    return Math.round((cumulativeBeats * 60_000) / safeBpm);
  });
}

/** Scales frozen pause-remaining duration accurately when tempo BPM changes. */
export function computeScaledRemainingMs(
  remainingMs: number,
  prevBpm: number,
  nextBpm: number
): number {
  const safePrev = Math.max(40, Math.min(180, prevBpm));
  const safeNext = Math.max(40, Math.min(180, nextBpm));
  return Math.max(25, Math.round(remainingMs * (safePrev / safeNext)));
}

function makeSteps(
  raw: Array<{ s: number; f: number; finger: 0 | 1 | 2 | 3 | 4; beats?: number }>,
  spellingMode: NoteSpellingMode = 'sharp'
): GuitarSequenceStep[] {
  return raw.map(({ s, f, finger, beats }, idx) => {
    const info = getFretPosition(s, f, spellingMode);
    const durationBeats =
      typeof beats === 'number' ? beats : idx === raw.length - 1 ? 2 : 1;
    return {
      stringIndex: info.stringIndex,
      fret: info.fret,
      finger,
      durationBeats,
      noteName: info.displayNote,
      midi: info.midi,
      frequency: info.frequency,
    };
  });
}

export const GUITAR_SCALE_EXERCISES: readonly GuitarSequenceExercise[] = [
  {
    id: 'scale-em-pentatonic-open',
    category: 'scales',
    name: 'E Minor Pentatonic (Open)',
    difficulty: 'Beginner',
    defaultBpm: 80,
    spellingMode: 'sharp',
    maxFret: 12,
    steps: makeSteps([
      { s: 0, f: 0, finger: 0 },
      { s: 0, f: 3, finger: 3 },
      { s: 1, f: 0, finger: 0 },
      { s: 1, f: 2, finger: 2 },
      { s: 2, f: 0, finger: 0 },
      { s: 2, f: 2, finger: 2 },
      { s: 3, f: 0, finger: 0 },
      { s: 3, f: 2, finger: 2 },
      { s: 4, f: 0, finger: 0 },
      { s: 4, f: 3, finger: 3 },
      { s: 5, f: 0, finger: 0 },
      { s: 5, f: 3, finger: 3 },
    ]),
  },
  {
    id: 'scale-c-major-open',
    category: 'scales',
    name: 'C Major Scale (Open)',
    difficulty: 'Beginner',
    defaultBpm: 80,
    spellingMode: 'sharp',
    maxFret: 12,
    steps: makeSteps([
      { s: 1, f: 3, finger: 3 }, // C3
      { s: 2, f: 0, finger: 0 }, // D3
      { s: 2, f: 2, finger: 2 }, // E3
      { s: 2, f: 3, finger: 3 }, // F3
      { s: 3, f: 0, finger: 0 }, // G3
      { s: 3, f: 2, finger: 2 }, // A3
      { s: 4, f: 0, finger: 0 }, // B3
      { s: 4, f: 1, finger: 1 }, // C4
      { s: 4, f: 3, finger: 3 }, // D4
      { s: 5, f: 0, finger: 0 }, // E4
      { s: 5, f: 1, finger: 1 }, // F4
      { s: 5, f: 3, finger: 3 }, // G4
    ]),
  },
  {
    id: 'scale-g-major-open',
    category: 'scales',
    name: 'G Major Scale (1 Octave)',
    difficulty: 'Beginner',
    defaultBpm: 80,
    spellingMode: 'sharp',
    maxFret: 12,
    steps: makeSteps([
      { s: 0, f: 3, finger: 3 }, // G2
      { s: 1, f: 0, finger: 0 }, // A2
      { s: 1, f: 2, finger: 2 }, // B2
      { s: 1, f: 3, finger: 3 }, // C3
      { s: 2, f: 0, finger: 0 }, // D3
      { s: 2, f: 2, finger: 2 }, // E3
      { s: 2, f: 4, finger: 4 }, // F#3
      { s: 3, f: 0, finger: 0 }, // G3 (Apex)
      { s: 2, f: 4, finger: 4 }, // F#3 (Descending)
      { s: 2, f: 2, finger: 2 }, // E3
      { s: 2, f: 0, finger: 0 }, // D3
      { s: 1, f: 3, finger: 3 }, // C3
      { s: 1, f: 2, finger: 2 }, // B2
      { s: 1, f: 0, finger: 0 }, // A2
      { s: 0, f: 3, finger: 3 }, // G2
    ]),
  },
  {
    id: 'scale-am-pentatonic-pos5',
    category: 'scales',
    name: 'A Minor Pentatonic (Box 1 – Fret 5)',
    difficulty: 'Intermediate',
    defaultBpm: 88,
    spellingMode: 'sharp',
    maxFret: 12,
    steps: makeSteps([
      { s: 0, f: 5, finger: 1 }, // A2
      { s: 0, f: 8, finger: 4 }, // C3
      { s: 1, f: 5, finger: 1 }, // D3
      { s: 1, f: 7, finger: 3 }, // E3
      { s: 2, f: 5, finger: 1 }, // G3
      { s: 2, f: 7, finger: 3 }, // A3
      { s: 3, f: 5, finger: 1 }, // C4
      { s: 3, f: 7, finger: 3 }, // D4
      { s: 4, f: 5, finger: 1 }, // E4
      { s: 4, f: 8, finger: 4 }, // G4
      { s: 5, f: 5, finger: 1 }, // A4
      { s: 5, f: 8, finger: 4 }, // C5
    ]),
  },
  {
    id: 'scale-d-major-pos1',
    category: 'scales',
    name: 'D Major Scale (1st Position)',
    difficulty: 'Intermediate',
    defaultBpm: 88,
    spellingMode: 'sharp',
    maxFret: 12,
    steps: makeSteps([
      { s: 2, f: 0, finger: 0 }, // D3
      { s: 2, f: 2, finger: 2 }, // E3
      { s: 2, f: 4, finger: 4 }, // F#3
      { s: 3, f: 0, finger: 0 }, // G3
      { s: 3, f: 2, finger: 2 }, // A3
      { s: 4, f: 0, finger: 0 }, // B3
      { s: 4, f: 2, finger: 2 }, // C#4
      { s: 4, f: 3, finger: 3 }, // D4
      { s: 5, f: 0, finger: 0 }, // E4
      { s: 5, f: 2, finger: 2 }, // F#4
      { s: 5, f: 3, finger: 3 }, // G4
      { s: 5, f: 5, finger: 4 }, // A4
    ]),
  },
];

export const GUITAR_CHORD_EXERCISES: readonly GuitarChordExercise[] = [
  {
    id: 'chord-em-open',
    category: 'chords',
    name: 'E Minor (Open)',
    shortLabel: 'Em',
    difficulty: 'Beginner',
    defaultBpm: 72,
    placementBeats: 1,
    strumBeats: 2,
    expectedRoot: 'E',
    expectedQuality: 'min',
    frets: [0, 2, 2, 0, 0, 0],
    fingers: [0, 2, 3, 0, 0, 0],
  },
  {
    id: 'chord-am-open',
    category: 'chords',
    name: 'A Minor (Open)',
    shortLabel: 'Am',
    difficulty: 'Beginner',
    defaultBpm: 72,
    placementBeats: 1,
    strumBeats: 2,
    expectedRoot: 'A',
    expectedQuality: 'min',
    frets: [-1, 0, 2, 2, 1, 0],
    fingers: [-1, 0, 2, 3, 1, 0],
  },
  {
    id: 'chord-c-major-open',
    category: 'chords',
    name: 'C Major (Open)',
    shortLabel: 'C',
    difficulty: 'Beginner',
    defaultBpm: 72,
    placementBeats: 1,
    strumBeats: 2,
    expectedRoot: 'C',
    expectedQuality: 'maj',
    frets: [-1, 3, 2, 0, 1, 0],
    fingers: [-1, 3, 2, 0, 1, 0],
  },
  {
    id: 'chord-g-major-open',
    category: 'chords',
    name: 'G Major (Open)',
    shortLabel: 'G',
    difficulty: 'Beginner',
    defaultBpm: 72,
    placementBeats: 1,
    strumBeats: 2,
    expectedRoot: 'G',
    expectedQuality: 'maj',
    frets: [3, 2, 0, 0, 0, 3],
    fingers: [2, 1, 0, 0, 0, 3],
  },
  {
    id: 'chord-d-major-open',
    category: 'chords',
    name: 'D Major (Open)',
    shortLabel: 'D',
    difficulty: 'Beginner',
    defaultBpm: 72,
    placementBeats: 1,
    strumBeats: 2,
    expectedRoot: 'D',
    expectedQuality: 'maj',
    frets: [-1, -1, 0, 2, 3, 2],
    fingers: [-1, -1, 0, 1, 3, 2],
  },
  {
    id: 'chord-f-barre-eshape',
    category: 'chords',
    name: 'F Major (E-Shape Barre)',
    shortLabel: 'F',
    difficulty: 'Intermediate',
    defaultBpm: 68,
    placementBeats: 1,
    strumBeats: 2,
    expectedRoot: 'F',
    expectedQuality: 'maj',
    frets: [1, 3, 3, 2, 1, 1],
    fingers: [1, 3, 4, 2, 1, 1],
  },
  {
    id: 'chord-bm-barre-ashape',
    category: 'chords',
    name: 'B Minor (A-Shape Barre)',
    shortLabel: 'Bm',
    difficulty: 'Intermediate',
    defaultBpm: 68,
    placementBeats: 1,
    strumBeats: 2,
    expectedRoot: 'B',
    expectedQuality: 'min',
    frets: [-1, 2, 4, 4, 3, 2],
    fingers: [-1, 1, 3, 4, 2, 1],
  },
  {
    id: 'chord-g7-open',
    category: 'chords',
    name: 'G Dominant 7 (Open)',
    shortLabel: 'G7',
    difficulty: 'Advanced',
    defaultBpm: 72,
    placementBeats: 1,
    strumBeats: 2,
    expectedRoot: 'G',
    expectedQuality: '7',
    frets: [3, 2, 0, 0, 0, 1],
    fingers: [3, 2, 0, 0, 0, 1],
  },
  {
    id: 'chord-transition-em-am-c-g',
    category: 'chords',
    name: 'Em → Am → C → G (Chord Transition)',
    shortLabel: 'Em–Am–C–G',
    difficulty: 'Beginner',
    defaultBpm: 72,
    placementBeats: 2,
    strumBeats: 2,
    expectedRoot: 'E',
    expectedQuality: 'min',
    frets: [0, 2, 2, 0, 0, 0],
    fingers: [0, 2, 3, 0, 0, 0],
    transitionSequence: [
      {
        shortLabel: 'Em',
        name: 'E Minor (Open)',
        durationBeats: 2,
        frets: [0, 2, 2, 0, 0, 0],
        fingers: [0, 2, 3, 0, 0, 0],
      },
      {
        shortLabel: 'Am',
        name: 'A Minor (Open)',
        durationBeats: 2,
        frets: [-1, 0, 2, 2, 1, 0],
        fingers: [-1, 0, 2, 3, 1, 0],
      },
      {
        shortLabel: 'C',
        name: 'C Major (Open)',
        durationBeats: 2,
        frets: [-1, 3, 2, 0, 1, 0],
        fingers: [-1, 3, 2, 0, 1, 0],
      },
      {
        shortLabel: 'G',
        name: 'G Major (Open)',
        durationBeats: 2,
        frets: [3, 2, 0, 0, 0, 3],
        fingers: [2, 1, 0, 0, 0, 3],
      },
    ],
  },
  {
    id: 'chord-transition-g-c-d-g',
    category: 'chords',
    name: 'G → C → D → G (Chord Transition)',
    shortLabel: 'G–C–D–G',
    difficulty: 'Beginner',
    defaultBpm: 72,
    placementBeats: 2,
    strumBeats: 2,
    expectedRoot: 'G',
    expectedQuality: 'maj',
    frets: [3, 2, 0, 0, 0, 3],
    fingers: [2, 1, 0, 0, 0, 3],
    transitionSequence: [
      {
        shortLabel: 'G',
        name: 'G Major (Open)',
        durationBeats: 2,
        frets: [3, 2, 0, 0, 0, 3],
        fingers: [2, 1, 0, 0, 0, 3],
      },
      {
        shortLabel: 'C',
        name: 'C Major (Open)',
        durationBeats: 2,
        frets: [-1, 3, 2, 0, 1, 0],
        fingers: [-1, 3, 2, 0, 1, 0],
      },
      {
        shortLabel: 'D',
        name: 'D Major (Open)',
        durationBeats: 2,
        frets: [-1, -1, 0, 2, 3, 2],
        fingers: [-1, -1, 0, 1, 3, 2],
      },
      {
        shortLabel: 'G',
        name: 'G Major (Open)',
        durationBeats: 2,
        frets: [3, 2, 0, 0, 0, 3],
        fingers: [2, 1, 0, 0, 0, 3],
      },
    ],
  },
];

export const GUITAR_FINGER_EXERCISES: readonly GuitarSequenceExercise[] = [
  {
    id: 'finger-1234-string1',
    category: 'fingers',
    name: '1-2-3-4 Chromatic Warmup (1st String)',
    difficulty: 'Beginner',
    defaultBpm: 80,
    spellingMode: 'sharp',
    maxFret: 12,
    steps: makeSteps([
      { s: 5, f: 5, finger: 1 }, // A4
      { s: 5, f: 6, finger: 2 }, // A#4
      { s: 5, f: 7, finger: 3 }, // B4
      { s: 5, f: 8, finger: 4 }, // C5
      { s: 5, f: 7, finger: 3 }, // B4
      { s: 5, f: 6, finger: 2 }, // A#4
      { s: 5, f: 5, finger: 1 }, // A4
    ]),
  },
  {
    id: 'finger-two-string-7-step',
    category: 'fingers',
    name: 'Two-String Finger Drill (7 Steps)',
    difficulty: 'Beginner',
    defaultBpm: 80,
    spellingMode: 'sharp',
    maxFret: 12,
    steps: makeSteps([
      { s: 0, f: 5, finger: 1 }, // 6th A2
      { s: 0, f: 6, finger: 2 }, // 6th A#2
      { s: 0, f: 7, finger: 3 }, // 6th B2
      { s: 0, f: 8, finger: 4 }, // 6th C3
      { s: 1, f: 5, finger: 1 }, // 5th D3
      { s: 1, f: 6, finger: 2 }, // 5th D#3
      { s: 1, f: 7, finger: 3 }, // 5th E3
    ]),
  },
  {
    id: 'finger-open-string-crossing',
    category: 'fingers',
    name: 'Open String Crossing (6-4-5-3-4-2)',
    difficulty: 'Beginner',
    defaultBpm: 80,
    spellingMode: 'sharp',
    maxFret: 12,
    steps: makeSteps([
      { s: 0, f: 0, finger: 0 }, // 6th E2
      { s: 2, f: 0, finger: 0 }, // 4th D3
      { s: 1, f: 0, finger: 0 }, // 5th A2
      { s: 3, f: 0, finger: 0 }, // 3rd G3
      { s: 2, f: 0, finger: 0 }, // 4th D3
      { s: 4, f: 0, finger: 0 }, // 2nd B3
      { s: 3, f: 0, finger: 0 }, // 3rd G3
      { s: 5, f: 0, finger: 0 }, // 1st E4
    ]),
  },
  {
    id: 'finger-1234-across-strings',
    category: 'fingers',
    name: '1-2-3-4 Ascent (6th to 4th String)',
    difficulty: 'Intermediate',
    defaultBpm: 88,
    spellingMode: 'sharp',
    maxFret: 12,
    steps: makeSteps([
      { s: 0, f: 5, finger: 1 },
      { s: 0, f: 6, finger: 2 },
      { s: 0, f: 7, finger: 3 },
      { s: 0, f: 8, finger: 4 },
      { s: 1, f: 5, finger: 1 },
      { s: 1, f: 6, finger: 2 },
      { s: 1, f: 7, finger: 3 },
      { s: 1, f: 8, finger: 4 },
      { s: 2, f: 5, finger: 1 },
      { s: 2, f: 6, finger: 2 },
      { s: 2, f: 7, finger: 3 },
      { s: 2, f: 8, finger: 4 },
    ]),
  },
  {
    id: 'finger-134-stretch',
    category: 'fingers',
    name: '1-3-4 Finger Independence (Frets 5-7-8)',
    difficulty: 'Intermediate',
    defaultBpm: 88,
    spellingMode: 'sharp',
    maxFret: 12,
    steps: makeSteps([
      { s: 0, f: 5, finger: 1 },
      { s: 0, f: 7, finger: 3 },
      { s: 0, f: 8, finger: 4 },
      { s: 1, f: 5, finger: 1 },
      { s: 1, f: 7, finger: 3 },
      { s: 1, f: 8, finger: 4 },
      { s: 2, f: 5, finger: 1 },
      { s: 2, f: 7, finger: 3 },
      { s: 2, f: 8, finger: 4 },
    ]),
  },
  {
    id: 'finger-1324-spider',
    category: 'fingers',
    name: '1-3-2-4 Spider Permutation',
    difficulty: 'Advanced',
    defaultBpm: 92,
    spellingMode: 'sharp',
    maxFret: 12,
    steps: makeSteps([
      { s: 1, f: 5, finger: 1 },
      { s: 1, f: 7, finger: 3 },
      { s: 1, f: 6, finger: 2 },
      { s: 1, f: 8, finger: 4 },
      { s: 2, f: 5, finger: 1 },
      { s: 2, f: 7, finger: 3 },
      { s: 2, f: 6, finger: 2 },
      { s: 2, f: 8, finger: 4 },
      { s: 3, f: 5, finger: 1 },
      { s: 3, f: 7, finger: 3 },
      { s: 3, f: 6, finger: 2 },
      { s: 3, f: 8, finger: 4 },
    ]),
  },
];

/** Utility returning active (non-muted) string positions for a voicing from low to high. */
export function getVoicingActivePositions(
  frets: readonly number[],
  fingers: readonly number[]
): Array<{
  stringIndex: number;
  fret: number;
  finger: 0 | 1 | 2 | 3 | 4;
  noteName: string;
  frequency: number;
}> {
  const out: Array<{
    stringIndex: number;
    fret: number;
    finger: 0 | 1 | 2 | 3 | 4;
    noteName: string;
    frequency: number;
  }> = [];
  frets.forEach((fret, stringIndex) => {
    if (fret < 0) return;
    const info = getFretPosition(stringIndex, fret, 'sharp');
    const finger = fingers[stringIndex];
    out.push({
      stringIndex,
      fret,
      finger: (finger < 0 ? 0 : finger) as 0 | 1 | 2 | 3 | 4,
      noteName: info.displayNote,
      frequency: info.frequency,
    });
  });
  return out;
}

/** Utility returning active (non-muted) string indices for a chord exercise from low to high. */
export function getActiveChordPositions(chord: GuitarChordExercise): Array<{
  stringIndex: number;
  fret: number;
  finger: 0 | 1 | 2 | 3 | 4;
  noteName: string;
  frequency: number;
}> {
  return getVoicingActivePositions(chord.frets, chord.fingers);
}

/**
 * Returns the chord progression sequence as simultaneous chord voicings.
 * Single chords stay simultaneous (1 full chord step) rather than splitting into single-note steps.
 */
export function getChordProgressionSteps(
  chord: GuitarChordExercise
): GuitarChordVoicingStep[] {
  if (chord.transitionSequence && chord.transitionSequence.length > 0) {
    return chord.transitionSequence;
  }
  return [
    {
      shortLabel: chord.shortLabel,
      name: chord.name,
      durationBeats: Math.max(2, chord.strumBeats),
      frets: chord.frets,
      fingers: chord.fingers,
    },
  ];
}

/**
 * Derives ordered finger-placement steps for constructing a chord cleanly:
 * builds fretted positions in natural finger order (1 -> 2 -> 3 -> 4, then string order
 * low-to-high so e.g. barre finger 1 steps cleanly without duplicating the barre anchor).
 */
export function getChordConstructionSteps(chord: GuitarChordExercise): Array<{
  stringIndex: number;
  fret: number;
  finger: 1 | 2 | 3 | 4;
  noteName: string;
  frequency: number;
}> {
  const fretted = getActiveChordPositions(chord)
    .filter((p): p is typeof p & { finger: 1 | 2 | 3 | 4 } => p.fret > 0 && p.finger >= 1)
    .sort((a, b) => {
      if (a.finger !== b.finger) return a.finger - b.finger;
      return a.stringIndex - b.stringIndex;
    });
  return fretted;
}
