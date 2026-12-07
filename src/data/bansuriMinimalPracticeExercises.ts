/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Bansuri Practice Exercise Collection & Verified 6-Hole Fingering Data
 *
 * Uses the existing North Indian 6-hole Bansuri fingering convention from
 * PracticeView.tsx / BansuriFingeringGuide.tsx:
 *   Hole 1..6 from top (closest to blowhole) to bottom:
 *   - Sa  : [true,  true,  true,  false, false, false]
 *   - Re  : [true,  true,  false, false, false, false]
 *   - Ga  : [true,  false, false, false, false, false]
 *   - Ma  : [false, false, false, false, false, false] + halfHoleIndex: 0
 *   - Pa  : [true,  true,  true,  true,  true,  true]
 *   - Dha : [true,  true,  true,  true,  true,  false]
 *   - Ni  : [true,  true,  true,  true,  false, false]
 *   - Sa' : [true,  true,  true,  false, false, false] (upper octave overblow)
 *   - Pa' : [true,  true,  true,  true,  true,  true]  (upper octave overblow)
 */

export type BansuriPracticeCategory =
  | 'long_notes'
  | 'sargam'
  | 'repeat_notes'
  | 'skipping_notes'
  | 'palta'
  | 'rhythm'
  | 'octave'
  | 'melody';

export type BansuriDirection = 'ascending' | 'descending';

export type BansuriSwaraId =
  | 'dha_low'
  | 'ni_low'
  | 'sa'
  | 're'
  | 'ga'
  | 'ma'
  | 'pa'
  | 'dha'
  | 'ni'
  | 'sa_high'
  | 'pa_high'
  | 'rest';

export interface BansuriSwaraSpec {
  id: BansuriSwaraId;
  label: string;
  /** Semitone offset relative to Madhya Sa (0) */
  semitoneOffset: number;
  /** 6 holes from top (index 0, closest to blowhole) to bottom (index 5): true = closed */
  holes: [boolean, boolean, boolean, boolean, boolean, boolean];
  /** Optional index of half-closed hole (0 for Shuddha Ma) */
  halfHoleIndex?: number;
  isRest?: boolean;
  register?: 'lower' | 'middle' | 'upper';
}

export const BANSURI_SWARA_SPECS: Record<BansuriSwaraId, BansuriSwaraSpec> = {
  dha_low: {
    id: 'dha_low',
    label: 'Dha.',
    semitoneOffset: -3,
    holes: [true, true, true, true, true, false],
    register: 'lower',
  },
  ni_low: {
    id: 'ni_low',
    label: 'Ni.',
    semitoneOffset: -1,
    holes: [true, true, true, true, false, false],
    register: 'lower',
  },
  sa: {
    id: 'sa',
    label: 'Sa',
    semitoneOffset: 0,
    holes: [true, true, true, false, false, false],
    register: 'middle',
  },
  re: {
    id: 're',
    label: 'Re',
    semitoneOffset: 2,
    holes: [true, true, false, false, false, false],
    register: 'middle',
  },
  ga: {
    id: 'ga',
    label: 'Ga',
    semitoneOffset: 4,
    holes: [true, false, false, false, false, false],
    register: 'middle',
  },
  ma: {
    id: 'ma',
    label: 'Ma',
    semitoneOffset: 5,
    holes: [false, false, false, false, false, false],
    halfHoleIndex: 0,
    register: 'middle',
  },
  pa: {
    id: 'pa',
    label: 'Pa',
    semitoneOffset: 7,
    holes: [true, true, true, true, true, true],
    register: 'middle',
  },
  dha: {
    id: 'dha',
    label: 'Dha',
    semitoneOffset: 9,
    holes: [true, true, true, true, true, false],
    register: 'middle',
  },
  ni: {
    id: 'ni',
    label: 'Ni',
    semitoneOffset: 11,
    holes: [true, true, true, true, false, false],
    register: 'middle',
  },
  sa_high: {
    id: 'sa_high',
    label: "Sa'",
    semitoneOffset: 12,
    holes: [true, true, true, false, false, false],
    register: 'upper',
  },
  pa_high: {
    id: 'pa_high',
    label: "Pa'",
    semitoneOffset: 19,
    holes: [true, true, true, true, true, true],
    register: 'upper',
  },
  rest: {
    id: 'rest',
    label: 'Rest',
    semitoneOffset: 0,
    holes: [false, false, false, false, false, false],
    isRest: true,
  },
};

export interface BansuriExerciseStep {
  swaraId: BansuriSwaraId;
  /** Display label shown in the sequence pill */
  displayLabel: string;
  /** Duration in quarter-note beats (1 = 1 beat at current BPM) */
  durationBeats: number;
  /** Optional dynamic cue for Quiet-to-Loud */
  dynamic?: 'soft' | 'medium' | 'strong';
  /** Optional visual group divider after this step (e.g. phrase/group break) */
  groupEnd?: boolean;
}

export interface BansuriExercise {
  id: string;
  name: string;
  category: BansuriPracticeCategory;
  supportsDirection: boolean;
  defaultBpm: number;
  steps: BansuriExerciseStep[];
  descendingSteps?: BansuriExerciseStep[];
}

export const BANSURI_CATEGORY_META: Array<{
  id: BansuriPracticeCategory;
  label: string;
}> = [
  { id: 'long_notes', label: 'Long Notes' },
  { id: 'sargam', label: 'Sargam Exercises' },
  { id: 'repeat_notes', label: 'Repeat Notes' },
  { id: 'skipping_notes', label: 'Skipping Notes' },
  { id: 'palta', label: 'Palta Exercises' },
  { id: 'rhythm', label: 'Rhythm Exercises' },
  { id: 'octave', label: 'Octave Exercises' },
  { id: 'melody', label: 'Melody Exercises' },
];

function step(
  swaraId: BansuriSwaraId,
  durationBeats = 1,
  opts?: { displayLabel?: string; dynamic?: 'soft' | 'medium' | 'strong'; groupEnd?: boolean }
): BansuriExerciseStep {
  return {
    swaraId,
    displayLabel: opts?.displayLabel ?? BANSURI_SWARA_SPECS[swaraId].label,
    durationBeats,
    dynamic: opts?.dynamic,
    groupEnd: opts?.groupEnd,
  };
}

function mapSwaras(
  tokens: BansuriSwaraId[],
  durationBeats = 1,
  groupSize?: number
): BansuriExerciseStep[] {
  return tokens.map((id, idx) =>
    step(id, durationBeats, {
      groupEnd: groupSize ? (idx + 1) % groupSize === 0 && idx < tokens.length - 1 : false,
    })
  );
}

export const BANSURI_EXERCISES: BansuriExercise[] = [
  // =========================================================================
  // A. LONG NOTES
  // =========================================================================
  {
    id: 'long-basic',
    name: 'Basic Long Notes',
    category: 'long_notes',
    supportsDirection: false,
    defaultBpm: 60,
    steps: mapSwaras(['sa', 're', 'ga', 'ma', 'pa', 'dha', 'ni', 'sa_high'], 3),
  },
  {
    id: 'long-reverse',
    name: 'Reverse Long Notes',
    category: 'long_notes',
    supportsDirection: false,
    defaultBpm: 60,
    steps: mapSwaras(['sa_high', 'ni', 'dha', 'pa', 'ma', 'ga', 're', 'sa'], 3),
  },
  {
    id: 'long-anchor',
    name: 'Anchor Notes',
    category: 'long_notes',
    supportsDirection: false,
    defaultBpm: 60,
    steps: mapSwaras(['sa', 'pa', 'sa_high'], 4),
  },
  {
    id: 'long-quiet-to-loud',
    name: 'Quiet to Loud',
    category: 'long_notes',
    supportsDirection: false,
    defaultBpm: 60,
    steps: [
      step('sa', 3, { displayLabel: 'Sa (soft)', dynamic: 'soft' }),
      step('sa', 3, { displayLabel: 'Sa (medium)', dynamic: 'medium' }),
      step('sa', 3, { displayLabel: 'Sa (strong)', dynamic: 'strong' }),
    ],
  },
  {
    id: 'long-breath-recovery',
    name: 'Breath Recovery',
    category: 'long_notes',
    supportsDirection: false,
    defaultBpm: 60,
    steps: [
      step('sa', 4),
      step('rest', 2, { displayLabel: 'Breathe' }),
      step('pa', 4),
      step('rest', 2, { displayLabel: 'Breathe' }),
    ],
  },

  // =========================================================================
  // B. SARGAM EXERCISES
  // =========================================================================
  {
    id: 'sargam-full-scale',
    name: 'Full Scale',
    category: 'sargam',
    supportsDirection: true,
    defaultBpm: 75,
    steps: mapSwaras(['sa', 're', 'ga', 'ma', 'pa', 'dha', 'ni', 'sa_high'], 1),
    descendingSteps: mapSwaras(['sa_high', 'ni', 'dha', 'pa', 'ma', 'ga', 're', 'sa'], 1),
  },
  {
    id: 'sargam-two-note-steps',
    name: 'Two-Note Steps',
    category: 'sargam',
    supportsDirection: true,
    defaultBpm: 75,
    steps: mapSwaras(
      ['sa', 're', 're', 'ga', 'ga', 'ma', 'ma', 'pa', 'pa', 'dha', 'dha', 'ni', 'ni', 'sa_high'],
      1,
      2
    ),
    descendingSteps: mapSwaras(
      ['sa_high', 'ni', 'ni', 'dha', 'dha', 'pa', 'pa', 'ma', 'ma', 'ga', 'ga', 're', 're', 'sa'],
      1,
      2
    ),
  },
  {
    id: 'sargam-three-note-steps',
    name: 'Three-Note Steps',
    category: 'sargam',
    supportsDirection: true,
    defaultBpm: 80,
    steps: mapSwaras(
      [
        'sa', 're', 'ga',
        're', 'ga', 'ma',
        'ga', 'ma', 'pa',
        'ma', 'pa', 'dha',
        'pa', 'dha', 'ni',
        'dha', 'ni', 'sa_high',
      ],
      1,
      3
    ),
    descendingSteps: mapSwaras(
      [
        'sa_high', 'ni', 'dha',
        'ni', 'dha', 'pa',
        'dha', 'pa', 'ma',
        'pa', 'ma', 'ga',
        'ma', 'ga', 're',
        'ga', 're', 'sa',
      ],
      1,
      3
    ),
  },
  {
    id: 'sargam-four-note-steps',
    name: 'Four-Note Steps',
    category: 'sargam',
    supportsDirection: true,
    defaultBpm: 80,
    steps: mapSwaras(
      [
        'sa', 're', 'ga', 'ma',
        're', 'ga', 'ma', 'pa',
        'ga', 'ma', 'pa', 'dha',
        'ma', 'pa', 'dha', 'ni',
        'pa', 'dha', 'ni', 'sa_high',
      ],
      1,
      4
    ),
    descendingSteps: mapSwaras(
      [
        'sa_high', 'ni', 'dha', 'pa',
        'ni', 'dha', 'pa', 'ma',
        'dha', 'pa', 'ma', 'ga',
        'pa', 'ma', 'ga', 're',
        'ma', 'ga', 're', 'sa',
      ],
      1,
      4
    ),
  },

  // =========================================================================
  // C. REPEAT NOTES
  // =========================================================================
  {
    id: 'repeat-double-notes',
    name: 'Double Notes',
    category: 'repeat_notes',
    supportsDirection: true,
    defaultBpm: 70,
    steps: mapSwaras(
      [
        'sa', 'sa',
        're', 're',
        'ga', 'ga',
        'ma', 'ma',
        'pa', 'pa',
        'dha', 'dha',
        'ni', 'ni',
        'sa_high', 'sa_high',
      ],
      1,
      2
    ),
    descendingSteps: mapSwaras(
      [
        'sa_high', 'sa_high',
        'ni', 'ni',
        'dha', 'dha',
        'pa', 'pa',
        'ma', 'ma',
        'ga', 'ga',
        're', 're',
        'sa', 'sa',
      ],
      1,
      2
    ),
  },
  {
    id: 'repeat-triple-notes',
    name: 'Triple Notes',
    category: 'repeat_notes',
    supportsDirection: true,
    defaultBpm: 75,
    steps: mapSwaras(
      ['sa', 'sa', 'sa', 're', 're', 're', 'ga', 'ga', 'ga', 'ma', 'ma', 'ma'],
      1,
      3
    ),
    descendingSteps: mapSwaras(
      ['ma', 'ma', 'ma', 'ga', 'ga', 'ga', 're', 're', 're', 'sa', 'sa', 'sa'],
      1,
      3
    ),
  },
  {
    id: 'repeat-four-time',
    name: 'Four-Time Repeats',
    category: 'repeat_notes',
    supportsDirection: true,
    defaultBpm: 80,
    steps: mapSwaras(
      ['sa', 'sa', 'sa', 'sa', 're', 're', 're', 're', 'ga', 'ga', 'ga', 'ga'],
      1,
      4
    ),
    descendingSteps: mapSwaras(
      ['ga', 'ga', 'ga', 'ga', 're', 're', 're', 're', 'sa', 'sa', 'sa', 'sa'],
      1,
      4
    ),
  },

  // =========================================================================
  // D. SKIPPING NOTES
  // =========================================================================
  {
    id: 'skip-one-note',
    name: 'Skip One Note',
    category: 'skipping_notes',
    supportsDirection: true,
    defaultBpm: 75,
    steps: mapSwaras(
      ['sa', 'ga', 're', 'ma', 'ga', 'pa', 'ma', 'dha', 'pa', 'ni', 'dha', 'sa_high'],
      1,
      2
    ),
    descendingSteps: mapSwaras(
      ['sa_high', 'dha', 'ni', 'pa', 'dha', 'ma', 'pa', 'ga', 'ma', 're', 'ga', 'sa'],
      1,
      2
    ),
  },
  {
    id: 'skip-two-notes',
    name: 'Skip Two Notes',
    category: 'skipping_notes',
    supportsDirection: true,
    defaultBpm: 75,
    steps: mapSwaras(
      ['sa', 'ma', 're', 'pa', 'ga', 'dha', 'ma', 'ni', 'pa', 'sa_high'],
      1,
      2
    ),
    descendingSteps: mapSwaras(
      ['sa_high', 'pa', 'ni', 'ma', 'dha', 'ga', 'pa', 're', 'ma', 'sa'],
      1,
      2
    ),
  },
  {
    id: 'skip-mixed',
    name: 'Mixed Skips',
    category: 'skipping_notes',
    supportsDirection: true,
    defaultBpm: 75,
    steps: mapSwaras(
      ['sa', 'ma', 're', 'ga', 'ga', 'pa', 'ma', 're', 'pa', 'dha', 'dha', 'ni'],
      1,
      2
    ),
    descendingSteps: mapSwaras(
      ['sa_high', 'ni', 'dha', 'pa', 'pa', 'ga', 'ma', 're', 'ga', 'ma', 're', 'sa'],
      1,
      2
    ),
  },

  // =========================================================================
  // E. PALTA EXERCISES
  // =========================================================================
  {
    id: 'palta-three-note',
    name: 'Three-Note Palta',
    category: 'palta',
    supportsDirection: true,
    defaultBpm: 80,
    steps: mapSwaras(
      ['sa', 're', 'ga', 're', 'ga', 'ma', 'ga', 'ma', 'pa', 'ma', 'pa', 'dha'],
      1,
      3
    ),
    descendingSteps: mapSwaras(
      ['pa', 'ma', 'ga', 'ma', 'ga', 're', 'ga', 're', 'sa'],
      1,
      3
    ),
  },
  {
    id: 'palta-four-note',
    name: 'Four-Note Palta',
    category: 'palta',
    supportsDirection: true,
    defaultBpm: 80,
    steps: mapSwaras(
      ['sa', 're', 'ga', 'ma', 're', 'ga', 'ma', 'pa', 'ga', 'ma', 'pa', 'dha'],
      1,
      4
    ),
    descendingSteps: mapSwaras(
      ['pa', 'ma', 'ga', 're', 'ma', 'ga', 're', 'sa'],
      1,
      4
    ),
  },
  {
    id: 'palta-five-note',
    name: 'Five-Note Palta',
    category: 'palta',
    supportsDirection: true,
    defaultBpm: 80,
    steps: mapSwaras(
      [
        'sa', 're', 'ga', 'ma', 'pa',
        're', 'ga', 'ma', 'pa', 'dha',
        'ga', 'ma', 'pa', 'dha', 'ni',
      ],
      1,
      5
    ),
    descendingSteps: mapSwaras(
      [
        'pa', 'ma', 'ga', 're', 'sa',
        'ma', 'ga', 're', 'sa', 'ni_low',
        'ga', 're', 'sa', 'ni_low', 'dha_low',
      ],
      1,
      5
    ),
  },
  {
    id: 'palta-return-pattern',
    name: 'Return Pattern',
    category: 'palta',
    supportsDirection: true,
    defaultBpm: 80,
    steps: mapSwaras(
      [
        'sa', 're', 'ga', 're', 'sa',
        're', 'ga', 'ma', 'ga', 're',
        'ga', 'ma', 'pa', 'ma', 'ga',
      ],
      1,
      5
    ),
    descendingSteps: mapSwaras(
      [
        'pa', 'ma', 'ga', 'ma', 'pa',
        'ma', 'ga', 're', 'ga', 'ma',
        'ga', 're', 'sa', 're', 'ga',
      ],
      1,
      5
    ),
  },

  // =========================================================================
  // F. RHYTHM EXERCISES
  // =========================================================================
  {
    id: 'rhythm-one-per-beat',
    name: 'One Note Per Beat',
    category: 'rhythm',
    supportsDirection: false,
    defaultBpm: 75,
    steps: mapSwaras(['sa', 're', 'ga', 'ma', 'pa', 'dha', 'ni', 'sa_high'], 1),
  },
  {
    id: 'rhythm-two-per-beat',
    name: 'Two Notes Per Beat',
    category: 'rhythm',
    supportsDirection: false,
    defaultBpm: 70,
    steps: mapSwaras(
      ['sa', 're', 're', 'ga', 'ga', 'ma', 'ma', 'pa', 'pa', 'dha', 'dha', 'ni', 'ni', 'sa_high'],
      0.5,
      2
    ),
  },
  {
    id: 'rhythm-long-short',
    name: 'Long-Short Pattern',
    category: 'rhythm',
    supportsDirection: false,
    defaultBpm: 75,
    steps: [
      step('sa', 2, { displayLabel: 'Sa~~~' }),
      step('re', 1, { groupEnd: true }),
      step('re', 2, { displayLabel: 'Re~~~' }),
      step('ga', 1, { groupEnd: true }),
      step('ga', 2, { displayLabel: 'Ga~~~' }),
      step('ma', 1),
    ],
  },
  {
    id: 'rhythm-short-long',
    name: 'Short-Long Pattern',
    category: 'rhythm',
    supportsDirection: false,
    defaultBpm: 75,
    steps: [
      step('sa', 1),
      step('re', 2, { displayLabel: 'Re~~~', groupEnd: true }),
      step('re', 1),
      step('ga', 2, { displayLabel: 'Ga~~~', groupEnd: true }),
      step('ga', 1),
      step('ma', 2, { displayLabel: 'Ma~~~' }),
    ],
  },
  {
    id: 'rhythm-rest-practice',
    name: 'Rest Practice',
    category: 'rhythm',
    supportsDirection: false,
    defaultBpm: 75,
    steps: [
      step('sa', 1),
      step('rest', 1, { displayLabel: '(rest)' }),
      step('re', 1),
      step('rest', 1, { displayLabel: '(rest)' }),
      step('ga', 1),
      step('rest', 1, { displayLabel: '(rest)' }),
      step('ma', 1),
      step('rest', 1, { displayLabel: '(rest)' }),
    ],
  },

  // =========================================================================
  // G. OCTAVE EXERCISES
  // =========================================================================
  {
    id: 'octave-sa-to-upper-sa',
    name: 'Sa to Upper Sa',
    category: 'octave',
    supportsDirection: false,
    defaultBpm: 65,
    steps: [
      step('sa', 3, { displayLabel: 'Sa~~~~' }),
      step('sa_high', 3, { displayLabel: "Sa'~~~~" }),
      step('sa', 3, { displayLabel: 'Sa~~~~' }),
    ],
  },
  {
    id: 'octave-pa-to-upper-pa',
    name: 'Pa to Upper Pa',
    category: 'octave',
    supportsDirection: false,
    defaultBpm: 65,
    steps: [
      step('pa', 3, { displayLabel: 'Pa~~~~' }),
      step('pa_high', 3, { displayLabel: "Pa'~~~~" }),
      step('pa', 3, { displayLabel: 'Pa~~~~' }),
    ],
  },
  {
    id: 'octave-scale-change',
    name: 'Scale with Octave Change',
    category: 'octave',
    supportsDirection: false,
    defaultBpm: 75,
    steps: [
      ...mapSwaras(['sa', 're', 'ga', 'ma', 'pa', 'dha', 'ni'], 1),
      step('sa_high', 1.5, { groupEnd: true }),
      ...mapSwaras(['sa_high', 'ni', 'dha', 'pa', 'ma', 'ga', 're', 'sa'], 1),
    ],
  },
  {
    id: 'octave-same-note-two',
    name: 'Same Note in Two Octaves',
    category: 'octave',
    supportsDirection: false,
    defaultBpm: 65,
    steps: [
      step('sa', 3, { displayLabel: 'Sa~~~~' }),
      step('sa_high', 3, { displayLabel: "Sa'~~~~" }),
      step('sa', 3, { displayLabel: 'Sa~~~~' }),
    ],
  },
  {
    id: 'octave-smooth-register',
    name: 'Smooth Register Shift',
    category: 'octave',
    supportsDirection: false,
    defaultBpm: 75,
    steps: mapSwaras(
      ['sa', 're', 'ga', 'ma', 'pa', 'dha', 'ni', 'sa_high', 'ni', 'dha', 'pa', 'ma', 'ga', 're', 'sa'],
      1
    ),
  },

  // =========================================================================
  // H. MELODY EXERCISES
  // =========================================================================
  {
    id: 'melody-simple-phrase',
    name: 'Simple Phrase',
    category: 'melody',
    supportsDirection: false,
    defaultBpm: 75,
    steps: [
      ...mapSwaras(['sa', 're', 'ga'], 1),
      step('ma', 1, { groupEnd: true }),
      ...mapSwaras(['pa', 'ma', 'ga'], 1),
      step('re', 1, { groupEnd: true }),
      step('sa', 2),
    ],
  },
  {
    id: 'melody-question-answer',
    name: 'Question and Answer',
    category: 'melody',
    supportsDirection: false,
    defaultBpm: 75,
    steps: [
      ...mapSwaras(['sa', 're', 'ga'], 1),
      step('ma', 1, { groupEnd: true }),
      ...mapSwaras(['pa', 'dha', 'ni', 'sa_high'], 1),
      step('sa_high', 1),
      ...mapSwaras(['ni', 'dha'], 1),
      step('pa', 1, { groupEnd: true }),
      ...mapSwaras(['ma', 'ga', 're', 'sa'], 1),
    ],
  },
  {
    id: 'melody-repeated-phrase',
    name: 'Repeated Phrase',
    category: 'melody',
    supportsDirection: false,
    defaultBpm: 75,
    steps: [
      ...mapSwaras(['sa', 're'], 1),
      step('ga', 1, { groupEnd: true }),
      ...mapSwaras(['sa', 're'], 1),
      step('ga', 1, { groupEnd: true }),
      ...mapSwaras(['sa', 're'], 1),
      step('ga', 1, { groupEnd: true }),
      step('sa', 2),
    ],
  },
  {
    id: 'melody-pause-practice',
    name: 'Pause Practice',
    category: 'melody',
    supportsDirection: false,
    defaultBpm: 70,
    steps: [
      ...mapSwaras(['sa', 're', 'ga'], 1),
      step('rest', 1.5, { displayLabel: '(breathe)' }),
      ...mapSwaras(['ma', 'pa', 'dha'], 1),
      step('rest', 1.5, { displayLabel: '(breathe)' }),
      ...mapSwaras(['ni', 'sa_high'], 1),
    ],
  },
  {
    id: 'melody-slow-phrase-ending',
    name: 'Slow Phrase Ending',
    category: 'melody',
    supportsDirection: false,
    defaultBpm: 70,
    steps: [
      ...mapSwaras(['sa', 're', 'ga', 'ma'], 1),
      step('pa', 1, { groupEnd: true }),
      ...mapSwaras(['ma', 'ga'], 1),
      step('re', 1, { groupEnd: true }),
      step('sa', 3, { displayLabel: 'Sa~~~~' }),
    ],
  },
];

export function getBansuriExercisesByCategory(
  category: BansuriPracticeCategory
): BansuriExercise[] {
  return BANSURI_EXERCISES.filter((ex) => ex.category === category);
}

export function getBansuriExerciseSteps(
  exercise: BansuriExercise,
  direction: BansuriDirection
): BansuriExerciseStep[] {
  if (direction === 'descending' && exercise.supportsDirection && exercise.descendingSteps) {
    return exercise.descendingSteps;
  }
  return exercise.steps;
}

export function computeBansuriSwaraFrequency(
  swaraId: BansuriSwaraId,
  baseSaFrequency: number
): number {
  const spec = BANSURI_SWARA_SPECS[swaraId];
  return baseSaFrequency * Math.pow(2, spec.semitoneOffset / 12);
}

export function computeBansuriStepDurationMs(
  bpm: number,
  durationBeats = 1
): number {
  const safeBpm = Math.max(30, Math.min(200, bpm));
  return Math.round((60000 / safeBpm) * Math.max(0.25, durationBeats));
}
