/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Complete 30-Lesson Acoustic Piano Curriculum (Beginner -> Intermediate)
 * Audio-only detection & finger-number guidance (strictly zero camera usage,
 * zero electronic keyboard voices/arranger controls, and natural acoustic piano sound only).
 */

export interface PianoKeyNoteStep {
  pitch: string; // e.g. 'C3', 'C4', 'A#3' (mapped to SharedPianoKeyboard key ID)
  midi: number;
  freq: number;
  hand: 'RH' | 'LH' | 'BOTH';
  finger: number; // 1=thumb .. 5=pinky
  beats: number;
  label?: string;
  displayPitch?: string; // e.g. 'B♭3', 'E♭4' for flat scales/chords
  velocity?: number; // Optional dynamic curve step (e.g. crescendo/diminuendo)
  chordNotes?: string[]; // Simultaneous chord/two-hand notes if applicable
  crossingCue?: string;
}

export interface PianoPracticeVariant {
  id: string;
  label: string;
  hand: 'RH' | 'LH' | 'BOTH';
  freePentatonic?: boolean;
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
  | 'recital_exercise'
  | 'chord_inversions'
  | 'voice_leading'
  | 'c_major_arpeggio'
  | 'major_scales_sharps_flats'
  | 'seventh_chords'
  | 'ii_v_i_progression'
  | 'sustain_pedal'
  | 'dynamics_expression'
  | 'ear_improvisation'
  | 'intermediate_technique';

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
  hasPedalToggle?: boolean;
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
  crossingCue?: string,
  displayPitch?: string,
  velocity?: number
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
    displayPitch,
    velocity,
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
  // =========================================================================
  // LESSONS 21–30 · INTERMEDIATE ACOUSTIC PIANO
  // =========================================================================
  {
    lessonNumber: 21,
    lessonId: 'pk_21',
    shortTitle: 'Inversions',
    title: 'Chord Inversions',
    xpReward: 440,
    mainObjective: 'Play C major in all three positions with the left hand.',
    shortInstruction: 'Root: C–E–G · 1st Inversion: E–G–C · 2nd Inversion: G–C–E (rearranges notes without changing chord name).',
    visualFocus: 'chord_inversions',
    practiceSequence: [
      step('C3', 'LH', 5, 2, 'Root (C–E–G)', ['C3', 'E3', 'G3']),
      step('E3', 'LH', 5, 2, '1st Inv (E–G–C)', ['E3', 'G3', 'C4']),
      step('G3', 'LH', 5, 2, '2nd Inv (G–C–E)', ['G3', 'C4', 'E4']),
      step('C3', 'LH', 5, 2, 'Root (C–E–G)', ['C3', 'E3', 'G3']),
    ],
  },
  {
    lessonNumber: 22,
    lessonId: 'pk_22',
    shortTitle: 'Voice Leading',
    title: 'Smooth Chord Changes',
    xpReward: 450,
    mainObjective: 'Change between chords (C–F–G–C) with minimal hand movement.',
    shortInstruction: 'Keep shared tones in place: C (G3–C4–E4) → F (A3–C4–F4) → G (G3–B3–D4) → C (G3–C4–E4).',
    visualFocus: 'voice_leading',
    practiceSequence: [
      step('G3', 'LH', 5, 2, 'C (2nd Inv)', ['G3', 'C4', 'E4']),
      step('A3', 'LH', 3, 2, 'F (1st Inv · C stays)', ['A3', 'C4', 'F4']),
      step('G3', 'LH', 5, 2, 'G (Root · G stays)', ['G3', 'B3', 'D4']),
      step('G3', 'LH', 5, 2, 'C (2nd Inv)', ['G3', 'C4', 'E4']),
    ],
    variants: [
      {
        id: 'l22_lh',
        label: 'Left Hand Closest Positions: C → F → G → C',
        hand: 'LH',
        steps: [
          step('G3', 'LH', 5, 2, 'C (G3–C4–E4)', ['G3', 'C4', 'E4']),
          step('A3', 'LH', 3, 2, 'F (A3–C4–F4 · C stays)', ['A3', 'C4', 'F4'], 'Keep thumb/finger 2 on C4; move 5->A3 and 1->F4'),
          step('G3', 'LH', 5, 2, 'G (G3–B3–D4 · G stays)', ['G3', 'B3', 'D4'], 'Drop softly onto G3–B3–D4'),
          step('G3', 'LH', 5, 2, 'C (G3–C4–E4)', ['G3', 'C4', 'E4'], 'Keep G3 in place; fingers step to C4 and E4'),
        ],
      },
      {
        id: 'l22_rh',
        label: 'Right Hand Closest Positions: C → F → G → C',
        hand: 'RH',
        steps: [
          step('C4', 'RH', 1, 2, 'C (C4–E4–G4)', ['C4', 'E4', 'G4']),
          step('C4', 'RH', 1, 2, 'F (C4–F4–A4 · C stays)', ['C4', 'F4', 'A4'], 'Keep thumb on C4; lift 3->F4 and 5->A4'),
          step('B3', 'RH', 1, 2, 'G (B3–D4–G4 · G stays)', ['B3', 'D4', 'G4'], 'Keep pinky on G4; shift thumb to B3 and 2 to D4'),
          step('C4', 'RH', 1, 2, 'C (C4–E4–G4)', ['C4', 'E4', 'G4']),
        ],
      },
    ],
  },
  {
    lessonNumber: 23,
    lessonId: 'pk_23',
    shortTitle: 'Arpeggios',
    title: 'Arpeggios',
    xpReward: 460,
    mainObjective: 'Play a one-octave C major arpeggio correctly.',
    shortInstruction: 'C major arpeggio: C – E – G – C · Right hand: 1 – 2 – 3 – 5 · Left hand: 5 – 3 – 2 – 1.',
    visualFocus: 'c_major_arpeggio',
    practiceSequence: [
      step('C4', 'RH', 1, 1),
      step('E4', 'RH', 2, 1),
      step('G4', 'RH', 3, 1),
      step('C5', 'RH', 5, 1),
      step('G4', 'RH', 3, 1),
      step('E4', 'RH', 2, 1),
      step('C4', 'RH', 1, 2),
    ],
    variants: [
      {
        id: 'l23_rh',
        label: 'Right Hand: C4–E4–G4–C5 (1–2–3–5)',
        hand: 'RH',
        steps: [
          step('C4', 'RH', 1, 1),
          step('E4', 'RH', 2, 1),
          step('G4', 'RH', 3, 1),
          step('C5', 'RH', 5, 1),
          step('G4', 'RH', 3, 1),
          step('E4', 'RH', 2, 1),
          step('C4', 'RH', 1, 2),
        ],
      },
      {
        id: 'l23_lh',
        label: 'Left Hand: C3–E3–G3–C4 (5–3–2–1)',
        hand: 'LH',
        steps: [
          step('C3', 'LH', 5, 1),
          step('E3', 'LH', 3, 1),
          step('G3', 'LH', 2, 1),
          step('C4', 'LH', 1, 1),
          step('G3', 'LH', 2, 1),
          step('E3', 'LH', 3, 1),
          step('C3', 'LH', 5, 2),
        ],
      },
      {
        id: 'l23_both',
        label: 'Both Hands Together (Octave Apart)',
        hand: 'BOTH',
        steps: [
          step('C4', 'BOTH', 1, 1, undefined, ['C3', 'C4']),
          step('E4', 'BOTH', 2, 1, undefined, ['E3', 'E4']),
          step('G4', 'BOTH', 3, 1, undefined, ['G3', 'G4']),
          step('C5', 'BOTH', 5, 2, undefined, ['C4', 'C5']),
        ],
      },
    ],
  },
  {
    lessonNumber: 24,
    lessonId: 'pk_24',
    shortTitle: 'Major Scales',
    title: 'More Major Scales',
    xpReward: 480,
    mainObjective: 'Play D, F, and B♭ major scales slowly and evenly.',
    shortInstruction: 'D major (F♯, C♯) · F major (B♭) · B♭ major (B♭, E♭). Practise each octave calmly.',
    visualFocus: 'major_scales_sharps_flats',
    practiceSequence: [
      step('D4', 'RH', 1),
      step('E4', 'RH', 2),
      step('F#4', 'RH', 3, 1, undefined, undefined, undefined, 'F♯4'),
      step('G4', 'RH', 1, 1, undefined, undefined, 'Thumb tucks under finger 3 onto G4'),
      step('A4', 'RH', 2),
      step('B4', 'RH', 3),
      step('C#5', 'RH', 4, 1, undefined, undefined, undefined, 'C♯5'),
      step('D5', 'RH', 5, 2),
    ],
    variants: [
      {
        id: 'l24_d_major',
        label: 'D Major (F♯, C♯): 1–2–3–1–2–3–4–5',
        hand: 'RH',
        steps: [
          step('D4', 'RH', 1),
          step('E4', 'RH', 2),
          step('F#4', 'RH', 3, 1, undefined, undefined, undefined, 'F♯4'),
          step('G4', 'RH', 1, 1, undefined, undefined, 'Thumb tucks smoothly under finger 3 onto G4'),
          step('A4', 'RH', 2),
          step('B4', 'RH', 3),
          step('C#5', 'RH', 4, 1, undefined, undefined, undefined, 'C♯5'),
          step('D5', 'RH', 5, 2),
        ],
      },
      {
        id: 'l24_f_major',
        label: 'F Major (B♭): 1–2–3–4–1–2–3–4',
        hand: 'RH',
        steps: [
          step('F3', 'RH', 1),
          step('G3', 'RH', 2),
          step('A3', 'RH', 3),
          step('A#3', 'RH', 4, 1, undefined, undefined, undefined, 'B♭3'),
          step('C4', 'RH', 1, 1, undefined, undefined, 'Thumb tucks smoothly under finger 4 from B♭3 onto C4', 'C4'),
          step('D4', 'RH', 2),
          step('E4', 'RH', 3),
          step('F4', 'RH', 4, 2),
        ],
      },
      {
        id: 'l24_bb_major',
        label: 'B♭ Major (B♭, E♭): 3–1–2–3–1–2–3–4',
        hand: 'RH',
        steps: [
          step('A#3', 'RH', 3, 1, undefined, undefined, undefined, 'B♭3'),
          step('C4', 'RH', 1, 1, undefined, undefined, 'Thumb plays C4 cleanly after finger 3 on B♭3'),
          step('D4', 'RH', 2),
          step('D#4', 'RH', 3, 1, undefined, undefined, undefined, 'E♭4'),
          step('F4', 'RH', 1, 1, undefined, undefined, 'Thumb tucks under finger 3 from E♭4 onto F4'),
          step('G4', 'RH', 2),
          step('A4', 'RH', 3),
          step('A#4', 'RH', 4, 2, undefined, undefined, undefined, 'B♭4'),
        ],
      },
    ],
  },
  {
    lessonNumber: 25,
    lessonId: 'pk_25',
    shortTitle: '7th Chords',
    title: 'Seventh Chords',
    xpReward: 490,
    mainObjective: 'Play C–G7–C and recognise the harmonic resolution.',
    shortInstruction: 'C7 (C–E–G–B♭) · G7 (G–B–D–F) · Dm7 (D–F–A–C). Hear how G7 resolves strongly home to C!',
    visualFocus: 'seventh_chords',
    practiceSequence: [
      step('C4', 'RH', 1, 2, 'C Major', ['C4', 'E4', 'G4']),
      step('G3', 'RH', 1, 2, 'G7 (G–B–D–F)', ['G3', 'B3', 'D4', 'F4'], 'Notice F pulls downward to E on C major'),
      step('C4', 'RH', 1, 2, 'C Major (Resolved)', ['C4', 'E4', 'G4']),
    ],
    variants: [
      {
        id: 'l25_cadence',
        label: 'C → G7 → C Resolution',
        hand: 'RH',
        steps: [
          step('C4', 'RH', 1, 2, undefined, ['C4', 'E4', 'G4']),
          step('G3', 'RH', 1, 2, undefined, ['G3', 'B3', 'D4', 'F4']),
          step('C4', 'RH', 1, 2, undefined, ['C4', 'E4', 'G4']),
        ],
      },
      {
        id: 'l25_all_sevenths',
        label: 'Four-Note Sevenths: C7 · G7 · Dm7',
        hand: 'RH',
        steps: [
          step('C4', 'RH', 1, 2, 'C7', ['C4', 'E4', 'G4', 'A#4'], undefined, 'C7'),
          step('G3', 'RH', 1, 2, 'G7', ['G3', 'B3', 'D4', 'F4'], undefined, 'G7'),
          step('D4', 'RH', 1, 2, 'Dm7', ['D4', 'F4', 'A4', 'C5'], undefined, 'Dm7'),
        ],
      },
    ],
  },
  {
    lessonNumber: 26,
    lessonId: 'pk_26',
    shortTitle: 'ii–V–I',
    title: 'The ii–V–I Progression',
    xpReward: 510,
    mainObjective: 'Play a smooth ii–V–I progression in at least two keys.',
    shortInstruction: 'In C Major: Dm7 (ii) → G7 (V) → Cmaj7 (I) · Switch keys above to practice F and G Major!',
    visualFocus: 'ii_v_i_progression',
    practiceSequence: [
      step('D4', 'RH', 1, 2, 'ii: Dm7', ['D4', 'F4', 'A4', 'C5']),
      step('G3', 'RH', 1, 2, 'V: G7', ['G3', 'B3', 'D4', 'F4']),
      step('C4', 'RH', 1, 2, 'I: Cmaj7', ['C4', 'E4', 'G4', 'B4']),
    ],
    variants: [
      {
        id: 'l26_c',
        label: 'Key of C: Dm7 → G7 → Cmaj7',
        hand: 'RH',
        steps: [
          step('D4', 'RH', 1, 2, undefined, ['D4', 'F4', 'A4', 'C5']),
          step('G3', 'RH', 1, 2, undefined, ['G3', 'B3', 'D4', 'F4']),
          step('C4', 'RH', 1, 2, undefined, ['C4', 'E4', 'G4', 'B4']),
        ],
      },
      {
        id: 'l26_f',
        label: 'Key of F: Gm7 → C7 → Fmaj7',
        hand: 'RH',
        steps: [
          step('G3', 'RH', 1, 2, undefined, ['G3', 'A#3', 'D4', 'F4'], undefined, 'Gm7'),
          step('C4', 'RH', 1, 2, undefined, ['C4', 'E4', 'G4', 'A#4'], undefined, 'C7'),
          step('F3', 'RH', 1, 2, undefined, ['F3', 'A3', 'C4', 'E4'], undefined, 'Fmaj7'),
        ],
      },
      {
        id: 'l26_g',
        label: 'Key of G: Am7 → D7 → Gmaj7',
        hand: 'RH',
        steps: [
          step('A3', 'RH', 1, 2, undefined, ['A3', 'C4', 'E4', 'G4']),
          step('D4', 'RH', 1, 2, undefined, ['D4', 'F#4', 'A4', 'C5'], undefined, 'D7'),
          step('G3', 'RH', 1, 2, undefined, ['G3', 'B3', 'D4', 'F#4'], undefined, 'Gmaj7'),
        ],
      },
    ],
  },
  {
    lessonNumber: 27,
    lessonId: 'pk_27',
    shortTitle: 'Sustain Pedal',
    title: 'Sustain Pedal Technique',
    xpReward: 520,
    mainObjective: 'Play a chord progression with clear pedal changes.',
    shortInstruction: 'Press Sustain Pedal right after striking each chord; lift and re-press cleanly as harmony changes.',
    visualFocus: 'sustain_pedal',
    hasPedalToggle: true,
    practiceSequence: [
      step('C3', 'LH', 5, 2, 'C · Press Pedal', ['C3', 'E3', 'G3']),
      step('A3', 'LH', 5, 2, 'Am · Change Pedal', ['A3', 'C4', 'E4']),
      step('F3', 'LH', 5, 2, 'F · Change Pedal', ['F3', 'A3', 'C4']),
      step('G3', 'LH', 5, 2, 'G · Change Pedal', ['G3', 'B3', 'D4']),
      step('C3', 'LH', 5, 2, 'C · Clean Resolution', ['C3', 'E3', 'G3']),
    ],
  },
  {
    lessonNumber: 28,
    lessonId: 'pk_28',
    shortTitle: 'Dynamics & Expression',
    title: 'Playing Dynamics and Expression',
    xpReward: 540,
    mainObjective: 'Play a short exercise with controlled changes in dynamics.',
    shortInstruction: 'p (soft) → crescendo (<) → f (loud) → diminuendo (>). Control volume with finger weight, not force.',
    visualFocus: 'dynamics_expression',
    hasDynamicsToggle: true,
    practiceSequence: [
      step('C4', 'BOTH', 1, 1, 'p (Soft)', ['C3', 'C4'], undefined, 'C4 (p)', 0.25),
      step('D4', 'RH', 2, 1, 'cresc.', undefined, undefined, 'D4', 0.42),
      step('E4', 'RH', 3, 1, 'cresc.', undefined, undefined, 'E4', 0.65),
      step('G4', 'BOTH', 5, 1, 'f (Loud Peak)', ['C3', 'G4'], undefined, 'G4 (f)', 0.92),
      step('E4', 'RH', 3, 1, 'dim.', undefined, undefined, 'E4', 0.62),
      step('D4', 'BOTH', 2, 1, 'dim.', ['G3', 'D4'], undefined, 'D4', 0.4),
      step('C4', 'BOTH', 1, 2, 'p (Fade)', ['C3', 'C4'], undefined, 'C4 (p)', 0.26),
    ],
  },
  {
    lessonNumber: 29,
    lessonId: 'pk_29',
    shortTitle: 'Ear & Improvising',
    title: 'Playing by Ear and Improvising',
    xpReward: 560,
    mainObjective: 'Create and play a short original melody using C, D, E, G, and A.',
    shortInstruction: 'Listen and echo patterns across C–D–E–G–A, or switch to Create Your Own 8-note melody (piano only).',
    visualFocus: 'ear_improvisation',
    practiceSequence: [
      step('C4', 'RH', 1, 1),
      step('D4', 'RH', 2, 1),
      step('E4', 'RH', 3, 1),
      step('G4', 'RH', 4, 1),
      step('A4', 'RH', 5, 1),
      step('G4', 'RH', 4, 1),
      step('E4', 'RH', 3, 1),
      step('C4', 'RH', 1, 2),
    ],
    variants: [
      {
        id: 'l29_echo',
        label: 'Ear Echo: C–D–E–G–A–G–E–C',
        hand: 'RH',
        steps: [
          step('C4', 'RH', 1, 1),
          step('D4', 'RH', 2, 1),
          step('E4', 'RH', 3, 1),
          step('G4', 'RH', 4, 1),
          step('A4', 'RH', 5, 1),
          step('G4', 'RH', 4, 1),
          step('E4', 'RH', 3, 1),
          step('C4', 'RH', 1, 2),
        ],
      },
      {
        id: 'l29_improv',
        label: 'Create Your Own Melody (Any 8 Notes: C D E G A)',
        hand: 'RH',
        freePentatonic: true,
        steps: [
          step('C4', 'RH', 1, 1),
          step('D4', 'RH', 2, 1),
          step('E4', 'RH', 3, 1),
          step('G4', 'RH', 4, 1),
          step('A4', 'RH', 5, 1),
        ],
      },
    ],
  },
  {
    lessonNumber: 30,
    lessonId: 'pk_30',
    shortTitle: 'Intermediate Technique',
    title: 'Intermediate Piano Technique',
    xpReward: 600,
    mainObjective: 'Play a complete intermediate exercise combining inversions, arpeggios, 7th chords, pedal, and dynamics.',
    shortInstruction: 'Combine both hands smoothly: LH close inversions & pedal + expressive RH arpeggios & G7→C resolution.',
    visualFocus: 'intermediate_technique',
    hasDynamicsToggle: true,
    hasPedalToggle: true,
    practiceSequence: [
      step('C4', 'BOTH', 1, 1, 'C Arpeggio (p)', ['C3', 'E3', 'G3', 'C4'], undefined, 'C3–E3–G3 + C4', 0.35),
      step('E4', 'RH', 2, 1, 'Arpeggio Rise', undefined, undefined, 'E4', 0.52),
      step('G4', 'BOTH', 3, 1, 'F Inv (cresc.)', ['C3', 'F3', 'A3', 'G4'], undefined, 'C3–F3–A3 + G4', 0.72),
      step('C5', 'RH', 5, 1, 'Octave Peak (f)', undefined, undefined, 'C5 (f)', 0.92),
      step('F4', 'BOTH', 4, 1, 'G7 Harmony', ['G3', 'B3', 'D4', 'F4'], undefined, 'G7 (G–B–D–F)', 0.68),
      step('E4', 'RH', 3, 1, 'Taper (dim.)', undefined, undefined, 'E4', 0.48),
      step('D4', 'RH', 2, 1, 'Cadence Approach', undefined, undefined, 'D4', 0.36),
      step('C4', 'BOTH', 1, 2, 'Resolved C + Pedal', ['C3', 'E3', 'G3', 'C4'], undefined, 'C Resolved (p)', 0.3),
    ],
  },
];

export function getPianoBeginnerLesson(lessonNumber: number): PianoBeginnerLesson {
  const idx = Math.max(0, Math.min(PIANO_BEGINNER_LESSONS.length - 1, lessonNumber - 1));
  return PIANO_BEGINNER_LESSONS[idx];
}
