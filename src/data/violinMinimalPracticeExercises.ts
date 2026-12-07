/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Violin Practice: Beginner Exercise Collection
 *
 * Verified First-Position Violin Fingering:
 *   - G3 (196.00 Hz): 0=G3, 1=A3, 2=B3,  3=C4, 4=D4
 *   - D4 (293.66 Hz): 0=D4, 1=E4, 2=F#4, 3=G4, 4=A4
 *   - A4 (440.00 Hz): 0=A4, 1=B4, 2=C#5, 3=D5, 4=E5
 *   - E5 (659.25 Hz): 0=E5, 1=F#5,2=G#5, 3=A5, 4=B5
 */

export type ViolinPracticeCategory = 'fingers' | 'bow' | 'scales' | 'rhythm';
export type ViolinStringId = 'G' | 'D' | 'A' | 'E';
export type BowDirection = 'down' | 'up';
export type ViolinScaleDirection = 'ascending' | 'descending' | 'both';
export type ViolinBowStringFilter = 'all' | ViolinStringId;
export type ViolinRhythmFilter = 'all' | 'whole' | 'half' | 'quarter' | 'eighth';

export interface ViolinStringSpec {
  id: ViolinStringId;
  label: string;
  openNote: string;
  openFreq: number;
  gaugePx: number;
  positions: Array<{
    finger: 0 | 1 | 2 | 3 | 4;
    noteName: string;
    shortNote: string;
    semitones: number;
  }>;
}

export const VIOLIN_STRINGS: ViolinStringSpec[] = [
  {
    id: 'G',
    label: 'G',
    openNote: 'G3',
    openFreq: 196.0,
    gaugePx: 3.4,
    positions: [
      { finger: 0, noteName: 'G3', shortNote: 'G', semitones: 0 },
      { finger: 1, noteName: 'A3', shortNote: 'A', semitones: 2 },
      { finger: 2, noteName: 'B3', shortNote: 'B', semitones: 4 },
      { finger: 3, noteName: 'C4', shortNote: 'C', semitones: 5 },
      { finger: 4, noteName: 'D4', shortNote: 'D', semitones: 7 },
    ],
  },
  {
    id: 'D',
    label: 'D',
    openNote: 'D4',
    openFreq: 293.66,
    gaugePx: 2.7,
    positions: [
      { finger: 0, noteName: 'D4', shortNote: 'D', semitones: 0 },
      { finger: 1, noteName: 'E4', shortNote: 'E', semitones: 2 },
      { finger: 2, noteName: 'F#4', shortNote: 'F#', semitones: 4 },
      { finger: 3, noteName: 'G4', shortNote: 'G', semitones: 5 },
      { finger: 4, noteName: 'A4', shortNote: 'A', semitones: 7 },
    ],
  },
  {
    id: 'A',
    label: 'A',
    openNote: 'A4',
    openFreq: 440.0,
    gaugePx: 2.1,
    positions: [
      { finger: 0, noteName: 'A4', shortNote: 'A', semitones: 0 },
      { finger: 1, noteName: 'B4', shortNote: 'B', semitones: 2 },
      { finger: 2, noteName: 'C#5', shortNote: 'C#', semitones: 4 },
      { finger: 3, noteName: 'D5', shortNote: 'D', semitones: 5 },
      { finger: 4, noteName: 'E5', shortNote: 'E', semitones: 7 },
    ],
  },
  {
    id: 'E',
    label: 'E',
    openNote: 'E5',
    openFreq: 659.25,
    gaugePx: 1.5,
    positions: [
      { finger: 0, noteName: 'E5', shortNote: 'E', semitones: 0 },
      { finger: 1, noteName: 'F#5', shortNote: 'F#', semitones: 2 },
      { finger: 2, noteName: 'G#5', shortNote: 'G#', semitones: 4 },
      { finger: 3, noteName: 'A5', shortNote: 'A', semitones: 5 },
      { finger: 4, noteName: 'B5', shortNote: 'B', semitones: 7 },
    ],
  },
];

export const VIOLIN_STRING_MAP: Record<ViolinStringId, ViolinStringSpec> = {
  G: VIOLIN_STRINGS[0],
  D: VIOLIN_STRINGS[1],
  A: VIOLIN_STRINGS[2],
  E: VIOLIN_STRINGS[3],
};

export function getViolinNoteFrequency(
  stringId: ViolinStringId,
  finger: 0 | 1 | 2 | 3 | 4
): number {
  const str = VIOLIN_STRING_MAP[stringId];
  const pos = str.positions[finger];
  return str.openFreq * Math.pow(2, pos.semitones / 12);
}

export interface ViolinExerciseStep {
  stringId: ViolinStringId;
  finger: 0 | 1 | 2 | 3 | 4;
  noteLabel: string;
  bow: BowDirection;
  durationBeats: number;
  groupEnd?: boolean;
}

export interface ViolinPracticeExercise {
  id: string;
  name: string;
  category: ViolinPracticeCategory;
  defaultBpm: number;
  supportsScaleDirection?: boolean;
  supportsBowStringFilter?: boolean;
  supportsRhythmFilter?: boolean;
  buildSteps: (opts?: {
    direction?: ViolinScaleDirection;
    stringFilter?: ViolinBowStringFilter;
    rhythmFilter?: ViolinRhythmFilter;
  }) => ViolinExerciseStep[];
}

export const VIOLIN_CATEGORY_META: Array<{ id: ViolinPracticeCategory; label: string }> = [
  { id: 'fingers', label: 'Finger Exercises' },
  { id: 'bow', label: 'Bow Exercises' },
  { id: 'scales', label: 'Scale Exercises' },
  { id: 'rhythm', label: 'Rhythm Exercises' },
];

function vStep(
  stringId: ViolinStringId,
  finger: 0 | 1 | 2 | 3 | 4,
  bow: BowDirection,
  durationBeats = 1,
  groupEnd = false
): ViolinExerciseStep {
  const pos = VIOLIN_STRING_MAP[stringId].positions[finger];
  return {
    stringId,
    finger,
    noteLabel: pos.shortNote,
    bow,
    durationBeats,
    groupEnd,
  };
}

function alternatingSteps(
  items: Array<[ViolinStringId, 0 | 1 | 2 | 3 | 4]>,
  durationBeats = 1,
  startBow: BowDirection = 'down',
  groupBreakIndices: number[] = []
): ViolinExerciseStep[] {
  const breaks = new Set(groupBreakIndices);
  return items.map(([str, finger], idx) => {
    const bow: BowDirection =
      idx % 2 === 0 ? startBow : startBow === 'down' ? 'up' : 'down';
    return vStep(str, finger, bow, durationBeats, breaks.has(idx));
  });
}

const D_MAJOR_ASC: Array<[ViolinStringId, 0 | 1 | 2 | 3 | 4]> = [
  ['D', 0],
  ['D', 1],
  ['D', 2],
  ['D', 3],
  ['A', 0],
  ['A', 1],
  ['A', 2],
  ['A', 3],
];

const D_MAJOR_DESC: Array<[ViolinStringId, 0 | 1 | 2 | 3 | 4]> = [
  ['A', 3],
  ['A', 2],
  ['A', 1],
  ['A', 0],
  ['D', 3],
  ['D', 2],
  ['D', 1],
  ['D', 0],
];

export const VIOLIN_PRACTICE_EXERCISES: ViolinPracticeExercise[] = [
  // =========================================================================
  // 1. FINGER EXERCISES
  // =========================================================================
  {
    id: 'ex-1-open-first-finger',
    name: 'Exercise 1 – Open and First Finger',
    category: 'fingers',
    defaultBpm: 60,
    buildSteps: () =>
      alternatingSteps(
        [
          ['A', 0], ['A', 1], ['A', 0], ['A', 1],
          ['D', 0], ['D', 1], ['D', 0], ['D', 1],
        ],
        2,
        'down',
        [3]
      ),
  },
  {
    id: 'ex-2-first-finger-pattern',
    name: 'Exercise 2 – First Finger Pattern',
    category: 'fingers',
    defaultBpm: 60,
    buildSteps: () =>
      alternatingSteps(
        [
          ['D', 0], ['D', 1],
          ['A', 0], ['A', 1],
        ],
        2,
        'down',
        [1]
      ),
  },
  {
    id: 'ex-3-123-pattern',
    name: 'Exercise 3 – 1–2–3 Finger Pattern',
    category: 'fingers',
    defaultBpm: 60,
    buildSteps: () =>
      alternatingSteps(
        [
          ['A', 0], ['A', 1], ['A', 2], ['A', 3], ['A', 2], ['A', 1], ['A', 0],
          ['D', 0], ['D', 1], ['D', 2], ['D', 3], ['D', 2], ['D', 1], ['D', 0],
        ],
        1,
        'down',
        [6]
      ),
  },
  {
    id: 'ex-4-a-to-d-pattern',
    name: 'Exercise 4 – A-to-D String Pattern',
    category: 'fingers',
    defaultBpm: 60,
    buildSteps: () =>
      alternatingSteps(
        [
          ['A', 0], ['A', 1], ['A', 2], ['A', 3],
          ['D', 3], ['D', 2], ['D', 1], ['D', 0],
        ],
        1,
        'down',
        [3]
      ),
  },
  {
    id: 'ex-5-combined-finger-pattern',
    name: 'Exercise 5 – Combined Finger Pattern',
    category: 'fingers',
    defaultBpm: 60,
    buildSteps: () =>
      alternatingSteps(
        [
          ['A', 0], ['A', 1], ['A', 0], ['A', 1],
          ['D', 0], ['D', 1], ['D', 0], ['D', 1],
          ['A', 0], ['A', 1], ['A', 2], ['A', 3], ['A', 2], ['A', 1], ['A', 0],
          ['D', 0], ['D', 1], ['D', 2], ['D', 3], ['D', 2], ['D', 1], ['D', 0],
          ['A', 0], ['A', 1], ['A', 2], ['A', 3],
          ['D', 3], ['D', 2], ['D', 1], ['D', 0],
        ],
        1,
        'down',
        [7, 21]
      ),
  },
  {
    id: 'combined-beginner-routine',
    name: 'Combined Beginner Exercise',
    category: 'fingers',
    defaultBpm: 60,
    buildSteps: () => [
      // 1-2. Open A 4 beats down-bow, 4 beats up-bow
      vStep('A', 0, 'down', 4),
      vStep('A', 0, 'up', 4, true),
      // 3. A - B - A - B
      ...alternatingSteps([['A', 0], ['A', 1], ['A', 0], ['A', 1]], 1, 'down', [3]),
      // 4. A - B - C# - D - C# - B - A
      ...alternatingSteps(
        [['A', 0], ['A', 1], ['A', 2], ['A', 3], ['A', 2], ['A', 1], ['A', 0]],
        1,
        'down',
        [6]
      ),
      // 5. Same pattern on D string
      ...alternatingSteps(
        [['D', 0], ['D', 1], ['D', 2], ['D', 3], ['D', 2], ['D', 1], ['D', 0]],
        1,
        'down',
        [6]
      ),
      // 6. Finish with D major scale
      ...alternatingSteps(D_MAJOR_ASC, 1, 'down'),
    ],
  },

  // =========================================================================
  // 2. BOW EXERCISES
  // =========================================================================
  {
    id: 'ex-7-long-bows',
    name: 'Exercise 7 – Long Bows',
    category: 'bow',
    defaultBpm: 60,
    supportsBowStringFilter: true,
    buildSteps: (opts) => {
      const target = opts?.stringFilter || 'A';
      const strings: ViolinStringId[] =
        target === 'all' ? ['A', 'D', 'G', 'E'] : [target];
      const out: ViolinExerciseStep[] = [];
      strings.forEach((s, sIdx) => {
        for (let rep = 0; rep < 4; rep++) {
          out.push(vStep(s, 0, 'down', 4));
          out.push(
            vStep(
              s,
              0,
              'up',
              4,
              rep === 3 && sIdx < strings.length - 1
            )
          );
        }
      });
      return out;
    },
  },
  {
    id: 'ex-8-detache',
    name: 'Exercise 8 – Détaché',
    category: 'bow',
    defaultBpm: 60,
    buildSteps: () =>
      alternatingSteps(
        [['A', 0], ['A', 1], ['A', 0], ['A', 1]],
        2,
        'down'
      ),
  },
  {
    id: 'ex-9-short-bows',
    name: 'Exercise 9 – Short Bows',
    category: 'bow',
    defaultBpm: 60,
    supportsBowStringFilter: true,
    buildSteps: (opts) => {
      const target = opts?.stringFilter || 'A';
      const strings: ViolinStringId[] =
        target === 'all' ? ['A', 'D', 'G', 'E'] : [target];
      const out: ViolinExerciseStep[] = [];
      strings.forEach((s, sIdx) => {
        for (let i = 0; i < 8; i++) {
          out.push(
            vStep(
              s,
              0,
              i % 2 === 0 ? 'down' : 'up',
              0.5,
              i === 7 && sIdx < strings.length - 1
            )
          );
        }
      });
      return out;
    },
  },
  {
    id: 'ex-10-string-crossings',
    name: 'Exercise 10 – String Crossings',
    category: 'bow',
    defaultBpm: 60,
    buildSteps: () =>
      alternatingSteps(
        [
          ['A', 0], ['D', 0], ['A', 0], ['D', 0],
          ['D', 0], ['G', 0], ['D', 0], ['G', 0],
          ['A', 0], ['E', 0], ['A', 0], ['E', 0],
        ],
        2,
        'down',
        [3, 7]
      ),
  },

  // =========================================================================
  // 3. SCALE EXERCISES
  // =========================================================================
  {
    id: 'ex-6-d-major-scale',
    name: 'Exercise 6 – D Major Scale',
    category: 'scales',
    defaultBpm: 60,
    supportsScaleDirection: true,
    buildSteps: (opts) => {
      const dir = opts?.direction || 'both';
      if (dir === 'ascending') {
        return alternatingSteps(D_MAJOR_ASC, 1, 'down');
      }
      if (dir === 'descending') {
        return alternatingSteps(D_MAJOR_DESC, 1, 'down');
      }
      return alternatingSteps(
        [...D_MAJOR_ASC, ...D_MAJOR_DESC.slice(1)],
        1,
        'down',
        [7]
      );
    },
  },

  // =========================================================================
  // 4. RHYTHM EXERCISES
  // =========================================================================
  {
    id: 'ex-11-rhythm-bowing',
    name: 'Exercise 11 – Rhythm Bowing',
    category: 'rhythm',
    defaultBpm: 60,
    supportsRhythmFilter: true,
    buildSteps: (opts) => {
      const mode = opts?.rhythmFilter || 'all';
      const whole = [vStep('A', 0, 'down', 4), vStep('A', 0, 'up', 4, true)];
      const half = [
        vStep('A', 0, 'down', 2),
        vStep('A', 0, 'up', 2),
        vStep('A', 0, 'down', 2),
        vStep('A', 0, 'up', 2, true),
      ];
      const quarter = [
        vStep('A', 0, 'down', 1),
        vStep('A', 0, 'up', 1),
        vStep('A', 0, 'down', 1),
        vStep('A', 0, 'up', 1, true),
      ];
      const eighth = Array.from({ length: 8 }, (_, idx) =>
        vStep('A', 0, idx % 2 === 0 ? 'down' : 'up', 0.5)
      );

      if (mode === 'whole') return whole;
      if (mode === 'half') return half;
      if (mode === 'quarter') return quarter;
      if (mode === 'eighth') return eighth;
      return [...whole, ...half, ...quarter, ...eighth];
    },
  },
];

export function getViolinExercisesByCategory(
  category: ViolinPracticeCategory
): ViolinPracticeExercise[] {
  return VIOLIN_PRACTICE_EXERCISES.filter((ex) => ex.category === category);
}

export function computeViolinStepDurationMs(bpm: number, durationBeats = 1): number {
  const safeBpm = Math.max(30, Math.min(200, bpm));
  return Math.round((60000 / safeBpm) * Math.max(0.25, durationBeats));
}
