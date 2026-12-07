/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Piano Practice: Nine Progressive Beginner Exercise Levels
 *
 * Categories:
 *  1. Finger Exercises: Levels 1, 2, 3, 4, 8, 9
 *  2. Scale Exercises:  Level 5 (C Major Scale)
 *  3. Chord Exercises:  Levels 6 (Broken Chords) & 7 (Chords and Arpeggios)
 */

export type PianoPracticeCategory = 'fingers' | 'scales' | 'chords';
export type PianoHandMode = 'right' | 'left' | 'both';
export type PianoScaleDirection = 'ascending' | 'descending' | 'both';
export type Level7PatternMode = 'combined' | 'blocked' | 'arpeggio' | 'progression';

export interface PianoKeySpec {
  /** e.g. 'C4', 'C#4', 'D4' */
  note: string;
  /** Short pitch class label e.g. 'C' */
  label: string;
  octave: number;
  freq: number;
  isBlack: boolean;
  /** 0-based white key index for layout; for black keys, the left white key index */
  whiteIndex: number;
}

/**
 * Realistic 2+ octave piano keyboard spanning C3 to E5 (17 white keys, 12 black keys)
 * Middle C = C4 (261.63 Hz); Left hand anchored at C3 (130.81 Hz).
 */
export const PIANO_KEYBOARD_KEYS: PianoKeySpec[] = [
  // Octave 3
  { note: 'C3', label: 'C', octave: 3, freq: 130.81, isBlack: false, whiteIndex: 0 },
  { note: 'C#3', label: 'C#', octave: 3, freq: 138.59, isBlack: true, whiteIndex: 0 },
  { note: 'D3', label: 'D', octave: 3, freq: 146.83, isBlack: false, whiteIndex: 1 },
  { note: 'D#3', label: 'D#', octave: 3, freq: 155.56, isBlack: true, whiteIndex: 1 },
  { note: 'E3', label: 'E', octave: 3, freq: 164.81, isBlack: false, whiteIndex: 2 },
  { note: 'F3', label: 'F', octave: 3, freq: 174.61, isBlack: false, whiteIndex: 3 },
  { note: 'F#3', label: 'F#', octave: 3, freq: 185.0, isBlack: true, whiteIndex: 3 },
  { note: 'G3', label: 'G', octave: 3, freq: 196.0, isBlack: false, whiteIndex: 4 },
  { note: 'G#3', label: 'G#', octave: 3, freq: 207.65, isBlack: true, whiteIndex: 4 },
  { note: 'A3', label: 'A', octave: 3, freq: 220.0, isBlack: false, whiteIndex: 5 },
  { note: 'A#3', label: 'A#', octave: 3, freq: 233.08, isBlack: true, whiteIndex: 5 },
  { note: 'B3', label: 'B', octave: 3, freq: 246.94, isBlack: false, whiteIndex: 6 },

  // Octave 4 (Middle C = C4)
  { note: 'C4', label: 'C', octave: 4, freq: 261.63, isBlack: false, whiteIndex: 7 },
  { note: 'C#4', label: 'C#', octave: 4, freq: 277.18, isBlack: true, whiteIndex: 7 },
  { note: 'D4', label: 'D', octave: 4, freq: 293.66, isBlack: false, whiteIndex: 8 },
  { note: 'D#4', label: 'D#', octave: 4, freq: 311.13, isBlack: true, whiteIndex: 8 },
  { note: 'E4', label: 'E', octave: 4, freq: 329.63, isBlack: false, whiteIndex: 9 },
  { note: 'F4', label: 'F', octave: 4, freq: 349.23, isBlack: false, whiteIndex: 10 },
  { note: 'F#4', label: 'F#', octave: 4, freq: 369.99, isBlack: true, whiteIndex: 10 },
  { note: 'G4', label: 'G', octave: 4, freq: 392.0, isBlack: false, whiteIndex: 11 },
  { note: 'G#4', label: 'G#', octave: 4, freq: 415.3, isBlack: true, whiteIndex: 11 },
  { note: 'A4', label: 'A', octave: 4, freq: 440.0, isBlack: false, whiteIndex: 12 },
  { note: 'A#4', label: 'A#', octave: 4, freq: 466.16, isBlack: true, whiteIndex: 12 },
  { note: 'B4', label: 'B', octave: 4, freq: 493.88, isBlack: false, whiteIndex: 13 },

  // Octave 5 (C5 - E5 for C major scale & G major chord D5)
  { note: 'C5', label: 'C', octave: 5, freq: 523.25, isBlack: false, whiteIndex: 14 },
  { note: 'C#5', label: 'C#', octave: 5, freq: 554.37, isBlack: true, whiteIndex: 14 },
  { note: 'D5', label: 'D', octave: 5, freq: 587.33, isBlack: false, whiteIndex: 15 },
  { note: 'D#5', label: 'D#', octave: 5, freq: 622.25, isBlack: true, whiteIndex: 15 },
  { note: 'E5', label: 'E', octave: 5, freq: 659.25, isBlack: false, whiteIndex: 16 },
];

export const PIANO_KEY_MAP: Record<string, PianoKeySpec> = Object.fromEntries(
  PIANO_KEYBOARD_KEYS.map((k) => [k.note, k])
);

export interface PianoKeyAction {
  note: string;
  finger: number;
  hand: 'right' | 'left';
  /** True when key is held continuously from an earlier step (e.g. Level 4) */
  isSustainedHold?: boolean;
  /** True when this step initiates a held key (triggers audio once) */
  isHoldStart?: boolean;
  /** Duration in beats to sound when triggered */
  soundBeats?: number;
}

export interface PianoExerciseStep {
  label: string;
  durationBeats: number;
  keys: PianoKeyAction[];
}

export interface PianoPracticeExercise {
  id: string;
  level: number;
  name: string;
  category: PianoPracticeCategory;
  defaultBpm: number;
  supportedHands: PianoHandMode[];
  supportsDirection?: boolean;
  isLevel7ChordSuite?: boolean;
  buildSteps: (opts: {
    hand: PianoHandMode;
    direction?: PianoScaleDirection;
    level7Mode?: Level7PatternMode;
  }) => PianoExerciseStep[];
}

export const PIANO_CATEGORY_META: Array<{ id: PianoPracticeCategory; label: string }> = [
  { id: 'fingers', label: 'Finger Exercises' },
  { id: 'scales', label: 'Scale Exercises' },
  { id: 'chords', label: 'Chord Exercises' },
];

function makeLinearSteps(
  rhNotes: string[],
  rhFingers: number[],
  lhNotes: string[],
  lhFingers: number[],
  hand: PianoHandMode,
  durationBeats = 1
): PianoExerciseStep[] {
  const len = Math.max(rhNotes.length, lhNotes.length);
  const steps: PianoExerciseStep[] = [];
  for (let i = 0; i < len; i++) {
    const keys: PianoKeyAction[] = [];
    if ((hand === 'right' || hand === 'both') && rhNotes[i]) {
      keys.push({
        note: rhNotes[i],
        finger: rhFingers[i],
        hand: 'right',
        soundBeats: durationBeats,
      });
    }
    if ((hand === 'left' || hand === 'both') && lhNotes[i]) {
      keys.push({
        note: lhNotes[i],
        finger: lhFingers[i],
        hand: 'left',
        soundBeats: durationBeats,
      });
    }
    const displayNote =
      hand === 'left'
        ? lhNotes[i]
        : rhNotes[i] || lhNotes[i];
    steps.push({
      label: displayNote,
      durationBeats,
      keys,
    });
  }
  return steps;
}

export const PIANO_PRACTICE_EXERCISES: PianoPracticeExercise[] = [
  // =========================================================================
  // LEVEL 1 – FIVE-FINGER WALK
  // =========================================================================
  {
    id: 'level-1-five-finger-walk',
    level: 1,
    name: 'Level 1 – Five-Finger Walk',
    category: 'fingers',
    defaultBpm: 60,
    supportedHands: ['right', 'left', 'both'],
    buildSteps: ({ hand }) =>
      makeLinearSteps(
        ['C4', 'D4', 'E4', 'F4', 'G4', 'F4', 'E4', 'D4', 'C4'],
        [1, 2, 3, 4, 5, 4, 3, 2, 1],
        ['C3', 'D3', 'E3', 'F3', 'G3', 'F3', 'E3', 'D3', 'C3'],
        [5, 4, 3, 2, 1, 2, 3, 4, 5],
        hand
      ),
  },

  // =========================================================================
  // LEVEL 2 – REPEATED NOTES (Ascending + Descending)
  // =========================================================================
  {
    id: 'level-2-repeated-notes',
    level: 2,
    name: 'Level 2 – Repeated Notes',
    category: 'fingers',
    defaultBpm: 60,
    supportedHands: ['right', 'left', 'both'],
    buildSteps: ({ hand }) =>
      makeLinearSteps(
        [
          'C4', 'C4', 'D4', 'D4', 'E4', 'E4', 'F4', 'F4', 'G4', 'G4',
          'G4', 'G4', 'F4', 'F4', 'E4', 'E4', 'D4', 'D4', 'C4', 'C4',
        ],
        [
          1, 1, 2, 2, 3, 3, 4, 4, 5, 5,
          5, 5, 4, 4, 3, 3, 2, 2, 1, 1,
        ],
        [
          'C3', 'C3', 'D3', 'D3', 'E3', 'E3', 'F3', 'F3', 'G3', 'G3',
          'G3', 'G3', 'F3', 'F3', 'E3', 'E3', 'D3', 'D3', 'C3', 'C3',
        ],
        [
          5, 5, 4, 4, 3, 3, 2, 2, 1, 1,
          1, 1, 2, 2, 3, 3, 4, 4, 5, 5,
        ],
        hand
      ),
  },

  // =========================================================================
  // LEVEL 3 – FINGER SKIPS
  // =========================================================================
  {
    id: 'level-3-finger-skips',
    level: 3,
    name: 'Level 3 – Finger Skips',
    category: 'fingers',
    defaultBpm: 60,
    supportedHands: ['right', 'left', 'both'],
    buildSteps: ({ hand }) =>
      makeLinearSteps(
        ['C4', 'E4', 'D4', 'F4', 'E4', 'G4', 'F4', 'D4', 'E4', 'C4'],
        [1, 3, 2, 4, 3, 5, 4, 2, 3, 1],
        ['C3', 'E3', 'D3', 'F3', 'E3', 'G3', 'F3', 'D3', 'E3', 'C3'],
        [5, 3, 4, 2, 3, 1, 2, 4, 3, 5],
        hand
      ),
  },

  // =========================================================================
  // LEVEL 4 – HELD-NOTE EXERCISE
  // =========================================================================
  {
    id: 'level-4-held-note',
    level: 4,
    name: 'Level 4 – Held-Note Exercise',
    category: 'fingers',
    defaultBpm: 60,
    supportedHands: ['both'],
    buildSteps: () => {
      const rhNotes = ['C4', 'D4', 'E4', 'F4'];
      const rhFingers = [1, 2, 3, 4];
      const lhNotes = ['C3', 'D3', 'E3', 'F3'];
      const lhFingers = [5, 4, 3, 2];

      const part1: PianoExerciseStep[] = rhNotes.map((note, idx) => ({
        label: `LH Hold C3 + RH ${note}`,
        durationBeats: 1,
        keys: [
          {
            note: 'C3',
            finger: 5,
            hand: 'left',
            isHoldStart: idx === 0,
            isSustainedHold: idx > 0,
            soundBeats: idx === 0 ? 4 : 0,
          },
          {
            note,
            finger: rhFingers[idx],
            hand: 'right',
            soundBeats: 1,
          },
        ],
      }));

      const part2: PianoExerciseStep[] = lhNotes.map((note, idx) => ({
        label: `RH Hold C4 + LH ${note}`,
        durationBeats: 1,
        keys: [
          {
            note: 'C4',
            finger: 1,
            hand: 'right',
            isHoldStart: idx === 0,
            isSustainedHold: idx > 0,
            soundBeats: idx === 0 ? 4 : 0,
          },
          {
            note,
            finger: lhFingers[idx],
            hand: 'left',
            soundBeats: 1,
          },
        ],
      }));

      return [...part1, ...part2];
    },
  },

  // =========================================================================
  // LEVEL 8 – TWO-HAND COORDINATION
  // =========================================================================
  {
    id: 'level-8-two-hand-coordination',
    level: 8,
    name: 'Level 8 – Two-Hand Coordination',
    category: 'fingers',
    defaultBpm: 60,
    supportedHands: ['both'],
    buildSteps: () =>
      makeLinearSteps(
        ['C4', 'D4', 'E4', 'F4', 'G4', 'F4', 'E4', 'D4', 'C4'],
        [1, 2, 3, 4, 5, 4, 3, 2, 1],
        ['C3', 'G3', 'C3', 'G3', 'C3', 'G3', 'C3', 'G3', 'C3'],
        [5, 1, 5, 1, 5, 1, 5, 1, 5],
        'both'
      ),
  },

  // =========================================================================
  // LEVEL 9 – HANON-STYLE PATTERN
  // =========================================================================
  {
    id: 'level-9-hanon-style',
    level: 9,
    name: 'Level 9 – Hanon-Style Pattern',
    category: 'fingers',
    defaultBpm: 60,
    supportedHands: ['right', 'left', 'both'],
    buildSteps: ({ hand }) =>
      makeLinearSteps(
        [
          'C4', 'D4', 'E4', 'F4', 'G4', 'F4', 'E4', 'D4',
          'D4', 'E4', 'F4', 'G4', 'A4', 'G4', 'F4', 'E4',
          'E4', 'F4', 'G4', 'A4', 'B4', 'A4', 'G4', 'F4',
        ],
        [
          1, 2, 3, 4, 5, 4, 3, 2,
          1, 2, 3, 4, 5, 4, 3, 2,
          1, 2, 3, 4, 5, 4, 3, 2,
        ],
        [
          'C3', 'D3', 'E3', 'F3', 'G3', 'F3', 'E3', 'D3',
          'D3', 'E3', 'F3', 'G3', 'A3', 'G3', 'F3', 'E3',
          'E3', 'F3', 'G3', 'A3', 'B3', 'A3', 'G3', 'F3',
        ],
        [
          5, 4, 3, 2, 1, 2, 3, 4,
          5, 4, 3, 2, 1, 2, 3, 4,
          5, 4, 3, 2, 1, 2, 3, 4,
        ],
        hand
      ),
  },

  // =========================================================================
  // LEVEL 5 – C MAJOR SCALE
  // =========================================================================
  {
    id: 'level-5-c-major-scale',
    level: 5,
    name: 'Level 5 – C Major Scale',
    category: 'scales',
    defaultBpm: 60,
    supportedHands: ['right', 'left', 'both'],
    supportsDirection: true,
    buildSteps: ({ hand, direction = 'both' }) => {
      const rhAscNotes = ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5'];
      const rhAscFingers = [1, 2, 3, 1, 2, 3, 4, 5];
      const rhDescNotes = ['C5', 'B4', 'A4', 'G4', 'F4', 'E4', 'D4', 'C4'];
      const rhDescFingers = [5, 4, 3, 2, 1, 3, 2, 1];

      const lhAscNotes = ['C3', 'D3', 'E3', 'F3', 'G3', 'A3', 'B3', 'C4'];
      const lhAscFingers = [5, 4, 3, 2, 1, 3, 2, 1];
      const lhDescNotes = ['C4', 'B3', 'A3', 'G3', 'F3', 'E3', 'D3', 'C3'];
      const lhDescFingers = [1, 2, 3, 1, 2, 3, 4, 5];

      if (direction === 'ascending') {
        return makeLinearSteps(rhAscNotes, rhAscFingers, lhAscNotes, lhAscFingers, hand);
      }
      if (direction === 'descending') {
        return makeLinearSteps(rhDescNotes, rhDescFingers, lhDescNotes, lhDescFingers, hand);
      }
      return makeLinearSteps(
        [...rhAscNotes, ...rhDescNotes],
        [...rhAscFingers, ...rhDescFingers],
        [...lhAscNotes, ...lhDescNotes],
        [...lhAscFingers, ...lhDescFingers],
        hand
      );
    },
  },

  // =========================================================================
  // LEVEL 6 – BROKEN CHORDS
  // =========================================================================
  {
    id: 'level-6-broken-chords',
    level: 6,
    name: 'Level 6 – Broken Chords',
    category: 'chords',
    defaultBpm: 60,
    supportedHands: ['right', 'left', 'both'],
    supportsDirection: true,
    buildSteps: ({ hand, direction = 'both' }) => {
      const rhAscNotes = ['C4', 'E4', 'G4', 'C5'];
      const rhAscFingers = [1, 2, 3, 5];
      const rhDescNotes = ['C5', 'G4', 'E4', 'C4'];
      const rhDescFingers = [5, 3, 2, 1];

      const lhAscNotes = ['C3', 'E3', 'G3', 'C4'];
      const lhAscFingers = [5, 3, 2, 1];
      const lhDescNotes = ['C4', 'G3', 'E3', 'C3'];
      const lhDescFingers = [1, 2, 3, 5];

      if (direction === 'ascending') {
        return makeLinearSteps(rhAscNotes, rhAscFingers, lhAscNotes, lhAscFingers, hand);
      }
      if (direction === 'descending') {
        return makeLinearSteps(rhDescNotes, rhDescFingers, lhDescNotes, lhDescFingers, hand);
      }
      return makeLinearSteps(
        ['C4', 'E4', 'G4', 'C5', 'G4', 'E4', 'C4'],
        [1, 2, 3, 5, 3, 2, 1],
        ['C3', 'E3', 'G3', 'C4', 'G3', 'E3', 'C3'],
        [5, 3, 2, 1, 2, 3, 5],
        hand
      );
    },
  },

  // =========================================================================
  // LEVEL 7 – CHORDS AND ARPEGGIOS
  // =========================================================================
  {
    id: 'level-7-chords-arpeggios',
    level: 7,
    name: 'Level 7 – Chords and Arpeggios',
    category: 'chords',
    defaultBpm: 60,
    supportedHands: ['right', 'left', 'both'],
    isLevel7ChordSuite: true,
    buildSteps: ({ hand, level7Mode = 'combined' }) => {
      const makeChordStep = (
        label: string,
        rhNotes: [string, string, string],
        lhNotes: [string, string, string],
        durationBeats = 2
      ): PianoExerciseStep => {
        const keys: PianoKeyAction[] = [];
        if (hand === 'right' || hand === 'both') {
          keys.push(
            { note: rhNotes[0], finger: 1, hand: 'right', soundBeats: durationBeats },
            { note: rhNotes[1], finger: 3, hand: 'right', soundBeats: durationBeats },
            { note: rhNotes[2], finger: 5, hand: 'right', soundBeats: durationBeats }
          );
        }
        if (hand === 'left' || hand === 'both') {
          keys.push(
            { note: lhNotes[0], finger: 5, hand: 'left', soundBeats: durationBeats },
            { note: lhNotes[1], finger: 3, hand: 'left', soundBeats: durationBeats },
            { note: lhNotes[2], finger: 1, hand: 'left', soundBeats: durationBeats }
          );
        }
        return { label, durationBeats, keys };
      };

      const cMajorBlocked = makeChordStep('C Major (C+E+G)', ['C4', 'E4', 'G4'], ['C3', 'E3', 'G3'], 2);
      const fMajorBlocked = makeChordStep('F Major (F+A+C)', ['F4', 'A4', 'C5'], ['F3', 'A3', 'C4'], 2);
      const gMajorBlocked = makeChordStep('G Major (G+B+D)', ['G4', 'B4', 'D5'], ['G3', 'B3', 'D4'], 2);

      const arpeggioSteps = makeLinearSteps(
        ['C4', 'E4', 'G4', 'C5'],
        [1, 2, 3, 5],
        ['C3', 'E3', 'G3', 'C4'],
        [5, 3, 2, 1],
        hand,
        1
      );

      if (level7Mode === 'blocked') {
        return [cMajorBlocked, fMajorBlocked, gMajorBlocked];
      }
      if (level7Mode === 'arpeggio') {
        return arpeggioSteps;
      }
      if (level7Mode === 'progression') {
        return [cMajorBlocked, fMajorBlocked, gMajorBlocked, cMajorBlocked];
      }
      // Combined: C major blocked -> C-E-G-C arpeggio -> F major -> G major -> C major
      return [cMajorBlocked, ...arpeggioSteps, fMajorBlocked, gMajorBlocked, cMajorBlocked];
    },
  },
];

export function getPianoExercisesByCategory(
  category: PianoPracticeCategory
): PianoPracticeExercise[] {
  return PIANO_PRACTICE_EXERCISES.filter((ex) => ex.category === category);
}

export function computePianoStepDurationMs(bpm: number, durationBeats = 1): number {
  const safeBpm = Math.max(30, Math.min(200, bpm));
  return Math.round((60000 / safeBpm) * Math.max(0.25, durationBeats));
}
