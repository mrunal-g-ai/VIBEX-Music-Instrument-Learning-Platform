/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Complete 20-Lesson Acoustic Piano Curriculum
 * Audio-only detection & finger-number guidance (strictly zero camera usage,
 * zero electronic keyboard voices/arranger controls, and natural acoustic piano sound only).
 */

export interface PianoKeyNoteStep {
  pitch: string; // e.g. 'C3', 'C4', 'D4', 'E4', 'F4', 'G4', 'C5'
  midi: number;
  freq: number;
  hand: 'RH' | 'LH' | 'BOTH';
  finger: number; // 1=thumb .. 5=pinky
  beats: number;
  label?: string;
  chordNotes?: string[]; // Simultaneous chord/two-hand notes if applicable
  crossingCue?: string;
}

export interface PianoPracticeVariant {
  id: string;
  label: string;
  hand: 'RH' | 'LH' | 'BOTH';
  steps: PianoKeyNoteStep[];
}

export type PianoVisualFocus =
  | 'black_key_groups'
  | 'octaves'
  | 'finger_numbers'
  | 'note_values'
  | 'rh_melody'
  | 'lh_basics'
  | 'staff_clef'
  | 'c_major_scale'
  | 'first_chords'
  | 'both_hands'
  | 'sharps_flats_touch'
  | 'g_major_scale'
  | 'articulation'
  | 'tempo_pulse'
  | 'lh_chord_progressions'
  | 'arpeggios'
  | 'downbeat_counting'
  | 'hand_balance'
  | 'phrasing_cadences'
  | 'recital_exercise';

export interface PianoBeginnerLesson {
  lessonNumber: number;
  lessonId: string;
  shortTitle: string;
  title: string;
  xpReward: number;
  mainObjective: string;
  shortInstruction: string;
  visualFocus: PianoVisualFocus;
  hasDynamicsToggle?: boolean;
  hasMetronomeToggle?: boolean;
  defaultBpm?: number;
  practiceSequence: PianoKeyNoteStep[];
  variants?: PianoPracticeVariant[];
}

export const PIANO_NOTE_FREQ: Record<string, { midi: number; freq: number }> = {
  C3: { midi: 48, freq: 130.81 },
  'C#3': { midi: 49, freq: 138.59 },
  D3: { midi: 50, freq: 146.83 },
  'D#3': { midi: 51, freq: 155.56 },
  E3: { midi: 52, freq: 164.81 },
  F3: { midi: 53, freq: 174.61 },
  'F#3': { midi: 54, freq: 185.0 },
  G3: { midi: 55, freq: 196.0 },
  'G#3': { midi: 56, freq: 207.65 },
  A3: { midi: 57, freq: 220.0 },
  'A#3': { midi: 58, freq: 233.08 },
  B3: { midi: 59, freq: 246.94 },
  C4: { midi: 60, freq: 261.63 },
  'C#4': { midi: 61, freq: 277.18 },
  D4: { midi: 62, freq: 293.66 },
  'D#4': { midi: 63, freq: 311.13 },
  E4: { midi: 64, freq: 329.63 },
  F4: { midi: 65, freq: 349.23 },
  'F#4': { midi: 66, freq: 369.99 },
  G4: { midi: 67, freq: 392.0 },
  'G#4': { midi: 68, freq: 415.3 },
  A4: { midi: 69, freq: 440.0 },
  'A#4': { midi: 70, freq: 466.16 },
  B4: { midi: 71, freq: 493.88 },
  C5: { midi: 72, freq: 523.25 },
  'C#5': { midi: 73, freq: 554.37 },
  D5: { midi: 74, freq: 587.33 },
  'D#5': { midi: 75, freq: 622.25 },
  E5: { midi: 76, freq: 659.25 },
};

function step(
  pitch: keyof typeof PIANO_NOTE_FREQ,
  hand: 'RH' | 'LH' | 'BOTH',
  finger: number,
  beats = 1,
  label?: string,
  chordNotes?: string[],
  crossingCue?: string
): PianoKeyNoteStep {
  const info = PIANO_NOTE_FREQ[pitch];
  return {
    pitch,
    midi: info.midi,
    freq: info.freq,
    hand,
    finger,
    beats,
    label,
    chordNotes,
    crossingCue,
  };
}

export const PIANO_BEGINNER_LESSONS: PianoBeginnerLesson[] = [
  {
    lessonNumber: 1,
    lessonId: 'pk_01',
    shortTitle: 'Finding C',
    title: 'The Keyboard and Finding C',
    xpReward: 100,
    mainObjective: 'Find every C on the piano without help.',
    shortInstruction: 'C sits left of a two-black-key group; F sits left of three black keys.',
    visualFocus: 'black_key_groups',
    practiceSequence: [
      step('C3', 'LH', 5, 1, 'Low C'),
      step('C4', 'RH', 1, 1, 'Middle C'),
      step('C5', 'RH', 1, 1, 'High C'),
      step('F4', 'RH', 4, 1, 'F Landmark'),
      step('C4', 'RH', 1, 1, 'Middle C'),
    ],
  },
  {
    lessonNumber: 2,
    lessonId: 'pk_02',
    shortTitle: 'Octaves',
    title: 'Middle C and Octaves',
    xpReward: 120,
    mainObjective: 'Play Middle C, then the C one octave above and one octave below.',
    shortInstruction: 'Middle C sits near the center; an octave spans from one C to the next C.',
    visualFocus: 'octaves',
    practiceSequence: [
      step('C4', 'RH', 1, 1, 'Middle C'),
      step('C5', 'RH', 1, 1, 'High C'),
      step('C3', 'LH', 5, 1, 'Low C'),
      step('C4', 'RH', 1, 1, 'Middle C'),
    ],
  },
  {
    lessonNumber: 3,
    lessonId: 'pk_03',
    shortTitle: 'Hand Position',
    title: 'Finger Numbers and Hand Position',
    xpReward: 130,
    mainObjective: 'Play C–D–E–F–G with the correct fingers in each hand.',
    shortInstruction: '1 Thumb · 2 Index · 3 Middle · 4 Ring · 5 Pinky. Curve fingers gently with level wrists.',
    visualFocus: 'finger_numbers',
    practiceSequence: [
      step('C4', 'RH', 1, 1),
      step('D4', 'RH', 2, 1),
      step('E4', 'RH', 3, 1),
      step('F4', 'RH', 4, 1),
      step('G4', 'RH', 5, 1),
    ],
    variants: [
      {
        id: 'l3_rh',
        label: 'Right Hand: C4–G4 (1–2–3–4–5)',
        hand: 'RH',
        steps: [
          step('C4', 'RH', 1, 1),
          step('D4', 'RH', 2, 1),
          step('E4', 'RH', 3, 1),
          step('F4', 'RH', 4, 1),
          step('G4', 'RH', 5, 1),
        ],
      },
      {
        id: 'l3_lh',
        label: 'Left Hand: C3–G3 (5–4–3–2–1)',
        hand: 'LH',
        steps: [
          step('C3', 'LH', 5, 1),
          step('D3', 'LH', 4, 1),
          step('E3', 'LH', 3, 1),
          step('F3', 'LH', 2, 1),
          step('G3', 'LH', 1, 1),
        ],
      },
    ],
  },
  {
    lessonNumber: 4,
    lessonId: 'pk_04',
    shortTitle: 'Steady Beat',
    title: 'The Steady Beat and Note Values',
    xpReward: 150,
    mainObjective: 'Clap and play a four-beat rhythm evenly.',
    shortInstruction: 'Count "1 – 2 – 3 – 4": Whole = 4 beats · Half = 2 beats · Quarter = 1 beat.',
    visualFocus: 'note_values',
    practiceSequence: [
      step('C4', 'RH', 1, 1),
      step('C4', 'RH', 1, 1),
      step('C4', 'RH', 1, 1),
      step('C4', 'RH', 1, 1),
      step('C4', 'RH', 1, 2),
      step('C4', 'RH', 1, 2),
      step('C4', 'RH', 1, 4),
    ],
  },
  {
    lessonNumber: 5,
    lessonId: 'pk_05',
    shortTitle: 'RH Exercise',
    title: 'Your First Right-Hand Melody',
    xpReward: 160,
    mainObjective: 'Play a smooth right-hand melodic exercise using fingers 1–5.',
    shortInstruction: 'Right hand in C position: C–D–E–F–G–F–E–D–C (1–2–3–4–5–4–3–2–1).',
    visualFocus: 'rh_melody',
    practiceSequence: [
      step('C4', 'RH', 1),
      step('D4', 'RH', 2),
      step('E4', 'RH', 3),
      step('F4', 'RH', 4),
      step('G4', 'RH', 5),
      step('F4', 'RH', 4),
      step('E4', 'RH', 3),
      step('D4', 'RH', 2),
      step('C4', 'RH', 1),
    ],
    variants: [
      {
        id: 'l5_walk',
        label: 'C–D–E–F–G–F–E–D–C (1–2–3–4–5–4–3–2–1)',
        hand: 'RH',
        steps: [
          step('C4', 'RH', 1),
          step('D4', 'RH', 2),
          step('E4', 'RH', 3),
          step('F4', 'RH', 4),
          step('G4', 'RH', 5),
          step('F4', 'RH', 4),
          step('E4', 'RH', 3),
          step('D4', 'RH', 2),
          step('C4', 'RH', 1),
        ],
      },
      {
        id: 'l5_stepwise',
        label: 'Stepwise Pattern: E–D–C–D–E–E–E (3–2–1–2–3–3–3)',
        hand: 'RH',
        steps: [
          step('E4', 'RH', 3),
          step('D4', 'RH', 2),
          step('C4', 'RH', 1),
          step('D4', 'RH', 2),
          step('E4', 'RH', 3),
          step('E4', 'RH', 3),
          step('E4', 'RH', 3, 2),
        ],
      },
    ],
  },
  {
    lessonNumber: 6,
    lessonId: 'pk_06',
    shortTitle: 'LH Basics',
    title: 'Left-Hand Basics',
    xpReward: 170,
    mainObjective: 'Play the five-finger pattern comfortably with the left hand alone.',
    shortInstruction: 'Left hand on low C3–G3: C–D–E–F–G–F–E–D–C (5–4–3–2–1–2–3–4–5).',
    visualFocus: 'lh_basics',
    practiceSequence: [
      step('C3', 'LH', 5),
      step('D3', 'LH', 4),
      step('E3', 'LH', 3),
      step('F3', 'LH', 2),
      step('G3', 'LH', 1),
      step('F3', 'LH', 2),
      step('E3', 'LH', 3),
      step('D3', 'LH', 4),
      step('C3', 'LH', 5),
    ],
  },
  {
    lessonNumber: 7,
    lessonId: 'pk_07',
    shortTitle: 'Reading Music',
    title: 'Reading Music – Treble and Bass Clef',
    xpReward: 180,
    mainObjective: 'Identify Middle C, D, E, F, and G on the staff.',
    shortInstruction: 'Treble clef = Right Hand · Bass clef = Left Hand. Match C4–G4 on the staff.',
    visualFocus: 'staff_clef',
    practiceSequence: [
      step('C4', 'RH', 1, 1),
      step('D4', 'RH', 2, 1),
      step('E4', 'RH', 3, 1),
      step('F4', 'RH', 4, 1),
      step('G4', 'RH', 5, 1),
    ],
  },
  {
    lessonNumber: 8,
    lessonId: 'pk_08',
    shortTitle: 'C Major Scale',
    title: 'Major Scales – C Major',
    xpReward: 200,
    mainObjective: 'Play one octave of C major, hands separately.',
    shortInstruction: 'Right hand: 1–2–3, thumb under C4->F4, 1–2–3–4–5 · Left hand: 5–4–3–2–1, cross 3–2–1.',
    visualFocus: 'c_major_scale',
    practiceSequence: [
      step('C4', 'RH', 1),
      step('D4', 'RH', 2),
      step('E4', 'RH', 3),
      step('F4', 'RH', 1, 1, undefined, undefined, 'Thumb tucks under finger 3 onto F4'),
      step('G4', 'RH', 2),
      step('A4', 'RH', 3),
      step('B4', 'RH', 4),
      step('C5', 'RH', 5),
    ],
    variants: [
      {
        id: 'l8_rh',
        label: 'Right Hand: 1–2–3–1–2–3–4–5',
        hand: 'RH',
        steps: [
          step('C4', 'RH', 1),
          step('D4', 'RH', 2),
          step('E4', 'RH', 3),
          step('F4', 'RH', 1, 1, undefined, undefined, 'Thumb under finger 3 onto F4'),
          step('G4', 'RH', 2),
          step('A4', 'RH', 3),
          step('B4', 'RH', 4),
          step('C5', 'RH', 5),
        ],
      },
      {
        id: 'l8_lh',
        label: 'Left Hand: 5–4–3–2–1–3–2–1',
        hand: 'LH',
        steps: [
          step('C3', 'LH', 5),
          step('D3', 'LH', 4),
          step('E3', 'LH', 3),
          step('F3', 'LH', 2),
          step('G3', 'LH', 1),
          step('A3', 'LH', 3, 1, undefined, undefined, 'Cross finger 3 over thumb onto A3'),
          step('B3', 'LH', 2),
          step('C4', 'LH', 1),
        ],
      },
    ],
  },
  {
    lessonNumber: 9,
    lessonId: 'pk_09',
    shortTitle: 'First Chords',
    title: 'Your First Chords',
    xpReward: 220,
    mainObjective: 'Play C, F, and G major triads cleanly with each hand.',
    shortInstruction: 'C Major (C–E–G) · F Major (F–A–C) · G Major (G–B–D).',
    visualFocus: 'first_chords',
    practiceSequence: [
      step('C4', 'RH', 1, 2, undefined, ['C4', 'E4', 'G4']),
      step('F4', 'RH', 1, 2, undefined, ['F4', 'A4', 'C5']),
      step('G4', 'RH', 1, 2, undefined, ['G4', 'B4', 'D5']),
      step('C4', 'RH', 1, 2, undefined, ['C4', 'E4', 'G4']),
    ],
    variants: [
      {
        id: 'l9_rh',
        label: 'Right Hand: C – F – G Major (1–3–5)',
        hand: 'RH',
        steps: [
          step('C4', 'RH', 1, 2, undefined, ['C4', 'E4', 'G4']),
          step('F4', 'RH', 1, 2, undefined, ['F4', 'A4', 'C5']),
          step('G4', 'RH', 1, 2, undefined, ['G4', 'B4', 'D5']),
          step('C4', 'RH', 1, 2, undefined, ['C4', 'E4', 'G4']),
        ],
      },
      {
        id: 'l9_lh',
        label: 'Left Hand: C – F – G Major (5–3–2)',
        hand: 'LH',
        steps: [
          step('C3', 'LH', 5, 2, undefined, ['C3', 'E3', 'G3']),
          step('F3', 'LH', 5, 2, undefined, ['F3', 'A3', 'C4']),
          step('G3', 'LH', 5, 2, undefined, ['G3', 'B3', 'D4']),
          step('C3', 'LH', 5, 2, undefined, ['C3', 'E3', 'G3']),
        ],
      },
    ],
  },
  {
    lessonNumber: 10,
    lessonId: 'pk_10',
    shortTitle: 'Both Hands',
    title: 'Both Hands Together',
    xpReward: 250,
    mainObjective: 'Play a two-hand coordination exercise steadily.',
    shortInstruction: 'LEFT HAND: C–G bass · RIGHT HAND: C–D–E–F–G–F–E–D.',
    visualFocus: 'both_hands',
    practiceSequence: [
      step('C4', 'BOTH', 1, 1, undefined, ['C3', 'C4']),
      step('D4', 'BOTH', 2, 1, undefined, ['G3', 'D4']),
      step('E4', 'BOTH', 3, 1, undefined, ['C3', 'E4']),
      step('F4', 'BOTH', 4, 1, undefined, ['G3', 'F4']),
      step('G4', 'BOTH', 5, 1, undefined, ['C3', 'G4']),
      step('F4', 'BOTH', 4, 1, undefined, ['G3', 'F4']),
      step('E4', 'BOTH', 3, 1, undefined, ['C3', 'E4']),
      step('D4', 'BOTH', 2, 1, undefined, ['G3', 'D4']),
    ],
    variants: [
      {
        id: 'l10_both',
        label: 'Together (LH C–G + RH C–D–E–F–G–F–E–D)',
        hand: 'BOTH',
        steps: [
          step('C4', 'BOTH', 1, 1, undefined, ['C3', 'C4']),
          step('D4', 'BOTH', 2, 1, undefined, ['G3', 'D4']),
          step('E4', 'BOTH', 3, 1, undefined, ['C3', 'E4']),
          step('F4', 'BOTH', 4, 1, undefined, ['G3', 'F4']),
          step('G4', 'BOTH', 5, 1, undefined, ['C3', 'G4']),
          step('F4', 'BOTH', 4, 1, undefined, ['G3', 'F4']),
          step('E4', 'BOTH', 3, 1, undefined, ['C3', 'E4']),
          step('D4', 'BOTH', 2, 1, undefined, ['G3', 'D4']),
        ],
      },
      {
        id: 'l10_lh',
        label: 'Left Hand: C G C G C G C G',
        hand: 'LH',
        steps: [
          step('C3', 'LH', 5),
          step('G3', 'LH', 1),
          step('C3', 'LH', 5),
          step('G3', 'LH', 1),
          step('C3', 'LH', 5),
          step('G3', 'LH', 1),
          step('C3', 'LH', 5),
          step('G3', 'LH', 1),
        ],
      },
      {
        id: 'l10_rh',
        label: 'Right Hand: C D E F G F E D',
        hand: 'RH',
        steps: [
          step('C4', 'RH', 1),
          step('D4', 'RH', 2),
          step('E4', 'RH', 3),
          step('F4', 'RH', 4),
          step('G4', 'RH', 5),
          step('F4', 'RH', 4),
          step('E4', 'RH', 3),
          step('D4', 'RH', 2),
        ],
      },
      {
        id: 'l10_cadence',
        label: 'Contrary Motion & Cadence (Both Hands)',
        hand: 'BOTH',
        steps: [
          step('E4', 'BOTH', 3, 1, undefined, ['C3', 'E4']),
          step('D4', 'BOTH', 2, 1, undefined, ['D3', 'D4']),
          step('C4', 'BOTH', 1, 1, undefined, ['E3', 'C4']),
          step('D4', 'BOTH', 2, 1, undefined, ['G3', 'D4']),
          step('C4', 'BOTH', 1, 2, undefined, ['C3', 'C4']),
        ],
      },
    ],
  },
  // =========================================================================
  // LESSONS 11–20 · ACOUSTIC PIANO TECHNIQUE, RHYTHM, CHORDS & COORDINATION
  // =========================================================================
  {
    lessonNumber: 11,
    lessonId: 'pk_11',
    shortTitle: 'Sharps & Touch',
    title: 'Sharps, Flats and Touch Control',
    xpReward: 260,
    mainObjective: 'Play black keys (♯ / ♭) with controlled soft (p) and loud (f) acoustic dynamics.',
    shortInstruction: 'C♯ = right of C · D♭ = left of D. Practice soft (p) and loud (f) key control.',
    visualFocus: 'sharps_flats_touch',
    hasDynamicsToggle: true,
    practiceSequence: [
      step('C4', 'RH', 1, 1),
      step('C#4', 'RH', 2, 1),
      step('D4', 'RH', 3, 1),
      step('E4', 'RH', 4, 1),
      step('C4', 'RH', 1, 2),
    ],
    variants: [
      {
        id: 'l11_soft',
        label: 'Soft Touch (p): C–C♯–D–E–C',
        hand: 'RH',
        steps: [
          step('C4', 'RH', 1, 1),
          step('C#4', 'RH', 2, 1),
          step('D4', 'RH', 3, 1),
          step('E4', 'RH', 4, 1),
          step('C4', 'RH', 1, 2),
        ],
      },
      {
        id: 'l11_loud',
        label: 'Loud Touch (f): C–C♯–D–E–C',
        hand: 'RH',
        steps: [
          step('C4', 'RH', 1, 1),
          step('C#4', 'RH', 2, 1),
          step('D4', 'RH', 3, 1),
          step('E4', 'RH', 4, 1),
          step('C4', 'RH', 1, 2),
        ],
      },
    ],
  },
  {
    lessonNumber: 12,
    lessonId: 'pk_12',
    shortTitle: 'G Major & F♯',
    title: 'The G Major Scale and F♯',
    xpReward: 280,
    mainObjective: 'Play one octave of G major cleanly with F♯.',
    shortInstruction: 'G – A – B – C – D – E – F♯ – G · Right hand: 1–2–3, thumb under, 1–2–3–4–5.',
    visualFocus: 'g_major_scale',
    practiceSequence: [
      step('G3', 'RH', 1, 1),
      step('A3', 'RH', 2, 1),
      step('B3', 'RH', 3, 1),
      step('C4', 'RH', 1, 1, undefined, undefined, 'Thumb tucks smoothly under finger 3 onto C4'),
      step('D4', 'RH', 2, 1),
      step('E4', 'RH', 3, 1),
      step('F#4', 'RH', 4, 1),
      step('G4', 'RH', 5, 2),
    ],
    variants: [
      {
        id: 'l12_rh',
        label: 'Right Hand: 1–2–3, thumb under, 1–2–3–4–5',
        hand: 'RH',
        steps: [
          step('G3', 'RH', 1, 1),
          step('A3', 'RH', 2, 1),
          step('B3', 'RH', 3, 1),
          step('C4', 'RH', 1, 1, undefined, undefined, 'Thumb tucks under finger 3 onto C4'),
          step('D4', 'RH', 2, 1),
          step('E4', 'RH', 3, 1),
          step('F#4', 'RH', 4, 1),
          step('G4', 'RH', 5, 2),
        ],
      },
      {
        id: 'l12_lh',
        label: 'Left Hand: 5–4–3–2–1, cross over 3–2–1',
        hand: 'LH',
        steps: [
          step('G3', 'LH', 5, 1),
          step('A3', 'LH', 4, 1),
          step('B3', 'LH', 3, 1),
          step('C4', 'LH', 2, 1),
          step('D4', 'LH', 1, 1),
          step('E4', 'LH', 3, 1, undefined, undefined, 'Cross finger 3 over thumb onto E4'),
          step('F#4', 'LH', 2, 1),
          step('G4', 'LH', 1, 2),
        ],
      },
    ],
  },
  {
    lessonNumber: 13,
    lessonId: 'pk_13',
    shortTitle: 'Articulation',
    title: 'Piano Tone, Legato and Staccato',
    xpReward: 290,
    mainObjective: 'Contrast smooth connected legato playing with crisp detached staccato.',
    shortInstruction: 'Legato connects each note smoothly; staccato releases cleanly with light wrist bounce.',
    visualFocus: 'articulation',
    practiceSequence: [
      step('C4', 'RH', 1, 1),
      step('D4', 'RH', 2, 1),
      step('E4', 'RH', 3, 1),
      step('G4', 'RH', 5, 1),
      step('E4', 'RH', 3, 1),
      step('C4', 'RH', 1, 2),
    ],
    variants: [
      {
        id: 'l13_legato',
        label: 'Legato (Smooth & Connected)',
        hand: 'RH',
        steps: [
          step('C4', 'RH', 1, 1),
          step('D4', 'RH', 2, 1),
          step('E4', 'RH', 3, 1),
          step('G4', 'RH', 5, 1),
          step('E4', 'RH', 3, 1),
          step('C4', 'RH', 1, 2),
        ],
      },
      {
        id: 'l13_staccato',
        label: 'Staccato (Light & Crisp)',
        hand: 'RH',
        steps: [
          step('C4', 'RH', 1, 1),
          step('D4', 'RH', 2, 1),
          step('E4', 'RH', 3, 1),
          step('G4', 'RH', 5, 1),
          step('E4', 'RH', 3, 1),
          step('C4', 'RH', 1, 2),
        ],
      },
    ],
  },
  {
    lessonNumber: 14,
    lessonId: 'pk_14',
    shortTitle: 'Tempo Control',
    title: 'Steady Rhythm and Tempo Control',
    xpReward: 300,
    mainObjective: 'Keep an even pulse using an acoustic metronome click at 72 BPM.',
    shortInstruction: 'Turn on the metronome tick (72 BPM) and land every note squarely on the beat.',
    visualFocus: 'tempo_pulse',
    hasMetronomeToggle: true,
    defaultBpm: 72,
    practiceSequence: [
      step('C4', 'RH', 1, 1),
      step('D4', 'RH', 2, 1),
      step('E4', 'RH', 3, 1),
      step('G4', 'RH', 5, 1),
      step('E4', 'RH', 3, 1),
      step('D4', 'RH', 2, 1),
      step('C4', 'RH', 1, 2),
    ],
  },
  {
    lessonNumber: 15,
    lessonId: 'pk_15',
    shortTitle: 'LH Chords',
    title: 'Left-Hand Chord Progressions',
    xpReward: 310,
    mainObjective: 'Hold C, F, G, and A minor left-hand chords evenly for four beats each.',
    shortInstruction: 'Left hand chords: C (C–E–G), F (F–A–C), G (G–B–D), Am (A–C–E).',
    visualFocus: 'lh_chord_progressions',
    practiceSequence: [
      step('C3', 'LH', 5, 4, undefined, ['C3', 'E3', 'G3']),
      step('F3', 'LH', 5, 4, undefined, ['F3', 'A3', 'C4']),
      step('G3', 'LH', 5, 4, undefined, ['G3', 'B3', 'D4']),
      step('A3', 'LH', 5, 4, undefined, ['A3', 'C4', 'E4']),
    ],
  },
  {
    lessonNumber: 16,
    lessonId: 'pk_16',
    shortTitle: 'Arpeggios',
    title: 'Blocked Chords and Arpeggios',
    xpReward: 320,
    mainObjective: 'Play C–F–G–C triads both together (blocked) and broken (arpeggio).',
    shortInstruction: 'Blocked = press all 3 chord keys together · Arpeggio = roll bottom to top.',
    visualFocus: 'arpeggios',
    practiceSequence: [
      step('C3', 'LH', 5, 2, undefined, ['C3', 'E3', 'G3']),
      step('F3', 'LH', 5, 2, undefined, ['F3', 'A3', 'C4']),
      step('G3', 'LH', 5, 2, undefined, ['G3', 'B3', 'D4']),
      step('C3', 'LH', 5, 2, undefined, ['C3', 'E3', 'G3']),
    ],
    variants: [
      {
        id: 'l16_blocked',
        label: 'Blocked Chords (C – F – G – C)',
        hand: 'LH',
        steps: [
          step('C3', 'LH', 5, 2, undefined, ['C3', 'E3', 'G3']),
          step('F3', 'LH', 5, 2, undefined, ['F3', 'A3', 'C4']),
          step('G3', 'LH', 5, 2, undefined, ['G3', 'B3', 'D4']),
          step('C3', 'LH', 5, 2, undefined, ['C3', 'E3', 'G3']),
        ],
      },
      {
        id: 'l16_arpeggio',
        label: 'Broken Arpeggios (C–E–G · F–A–C · G–B–D)',
        hand: 'RH',
        steps: [
          step('C4', 'RH', 1, 1),
          step('E4', 'RH', 3, 1),
          step('G4', 'RH', 5, 1),
          step('F4', 'RH', 1, 1),
          step('A4', 'RH', 3, 1),
          step('C5', 'RH', 5, 1),
          step('G4', 'RH', 1, 1),
          step('B4', 'RH', 3, 1),
          step('D5', 'RH', 5, 1),
        ],
      },
    ],
  },
  {
    lessonNumber: 17,
    lessonId: 'pk_17',
    shortTitle: 'Downbeat Counting',
    title: 'Strong Downbeats and Lead-In Counting',
    xpReward: 330,
    mainObjective: 'Count one full 4/4 bar aloud before entering cleanly on Beat 1.',
    shortInstruction: 'Count "1 – 2 – 3 – 4", then land cleanly on Beat 1 through C–F–G–C.',
    visualFocus: 'downbeat_counting',
    hasMetronomeToggle: true,
    defaultBpm: 72,
    practiceSequence: [
      step('C3', 'LH', 5, 4, undefined, ['C3', 'E3', 'G3']),
      step('F3', 'LH', 5, 4, undefined, ['F3', 'A3', 'C4']),
      step('G3', 'LH', 5, 4, undefined, ['G3', 'B3', 'D4']),
      step('C3', 'LH', 5, 4, undefined, ['C3', 'E3', 'G3']),
    ],
  },
  {
    lessonNumber: 18,
    lessonId: 'pk_18',
    shortTitle: 'Hand Balance',
    title: 'Two-Hand Balance: Harmony and Melody',
    xpReward: 340,
    mainObjective: 'Keep the left-hand accompaniment gentle so the right-hand line sings clearly.',
    shortInstruction: 'LEFT HAND: soft C3/G3 support · RIGHT HAND: singing E4–F4–G4–E4–D4–C4 line.',
    visualFocus: 'hand_balance',
    practiceSequence: [
      step('E4', 'BOTH', 3, 1, undefined, ['C3', 'E4']),
      step('F4', 'RH', 4, 1),
      step('G4', 'BOTH', 5, 1, undefined, ['C3', 'G4']),
      step('E4', 'RH', 3, 1),
      step('D4', 'BOTH', 2, 1, undefined, ['G3', 'D4']),
      step('C4', 'BOTH', 1, 2, undefined, ['C3', 'C4']),
    ],
    variants: [
      {
        id: 'l18_both',
        label: 'Two-Hand Voicing (Soft LH + Singing RH)',
        hand: 'BOTH',
        steps: [
          step('E4', 'BOTH', 3, 1, undefined, ['C3', 'E4']),
          step('F4', 'RH', 4, 1),
          step('G4', 'BOTH', 5, 1, undefined, ['C3', 'G4']),
          step('E4', 'RH', 3, 1),
          step('D4', 'BOTH', 2, 1, undefined, ['G3', 'D4']),
          step('C4', 'BOTH', 1, 2, undefined, ['C3', 'C4']),
        ],
      },
      {
        id: 'l18_melody',
        label: 'Right-Hand Singing Line Alone',
        hand: 'RH',
        steps: [
          step('C4', 'RH', 1, 1),
          step('E4', 'RH', 3, 1),
          step('G4', 'RH', 5, 1),
          step('E4', 'RH', 3, 1),
          step('C4', 'RH', 1, 2),
        ],
      },
    ],
  },
  {
    lessonNumber: 19,
    lessonId: 'pk_19',
    shortTitle: 'Phrasing & Cadence',
    title: 'Musical Phrases and Clean Cadences',
    xpReward: 360,
    mainObjective: 'Shape a rising piano phrase and taper smoothly at the final cadence.',
    shortInstruction: 'Breathe gently at the phrase peak (G4) and resolve softly to C4 + C3.',
    visualFocus: 'phrasing_cadences',
    practiceSequence: [
      step('C4', 'BOTH', 1, 1, undefined, ['C3', 'C4']),
      step('D4', 'RH', 2, 1),
      step('E4', 'RH', 3, 1),
      step('G4', 'BOTH', 5, 1, undefined, ['G3', 'G4']),
      step('E4', 'RH', 3, 1),
      step('D4', 'BOTH', 2, 1, undefined, ['G3', 'D4']),
      step('C4', 'BOTH', 1, 2, undefined, ['C3', 'C4']),
    ],
  },
  {
    lessonNumber: 20,
    lessonId: 'pk_20',
    shortTitle: 'Recital Exercise',
    title: 'Your First Acoustic Piano Piece',
    xpReward: 420,
    mainObjective: 'Perform a complete two-hand acoustic piano etude smoothly without stopping.',
    shortInstruction: 'Combine C/G/F left-hand harmony with smooth right-hand phrasing and controlled dynamics.',
    visualFocus: 'recital_exercise',
    hasDynamicsToggle: true,
    practiceSequence: [
      step('C4', 'BOTH', 1, 1, undefined, ['C3', 'C4']),
      step('D4', 'RH', 2, 1),
      step('E4', 'RH', 3, 1),
      step('F4', 'BOTH', 4, 1, undefined, ['F3', 'F4']),
      step('G4', 'BOTH', 5, 1, undefined, ['C3', 'G4']),
      step('F4', 'RH', 4, 1),
      step('E4', 'RH', 3, 1),
      step('D4', 'BOTH', 2, 1, undefined, ['G3', 'D4']),
      step('C4', 'BOTH', 1, 2, undefined, ['C3', 'C4']),
    ],
    variants: [
      {
        id: 'l20_etude1',
        label: 'Study I: Two-Hand Legato Etude',
        hand: 'BOTH',
        steps: [
          step('C4', 'BOTH', 1, 1, undefined, ['C3', 'C4']),
          step('D4', 'RH', 2, 1),
          step('E4', 'RH', 3, 1),
          step('F4', 'BOTH', 4, 1, undefined, ['F3', 'F4']),
          step('G4', 'BOTH', 5, 1, undefined, ['C3', 'G4']),
          step('F4', 'RH', 4, 1),
          step('E4', 'RH', 3, 1),
          step('D4', 'BOTH', 2, 1, undefined, ['G3', 'D4']),
          step('C4', 'BOTH', 1, 2, undefined, ['C3', 'C4']),
        ],
      },
      {
        id: 'l20_etude2',
        label: 'Study II: Arpeggiated Harmony Study',
        hand: 'BOTH',
        steps: [
          step('E4', 'BOTH', 3, 1, undefined, ['C3', 'E4']),
          step('G4', 'RH', 5, 1),
          step('F4', 'BOTH', 4, 1, undefined, ['F3', 'F4']),
          step('E4', 'RH', 3, 1),
          step('D4', 'BOTH', 2, 1, undefined, ['G3', 'D4']),
          step('C4', 'BOTH', 1, 2, undefined, ['C3', 'C4']),
        ],
      },
    ],
  },
];

export function getPianoBeginnerLesson(lessonNumber: number): PianoBeginnerLesson {
  const idx = Math.max(0, Math.min(PIANO_BEGINNER_LESSONS.length - 1, lessonNumber - 1));
  return PIANO_BEGINNER_LESSONS[idx];
}
