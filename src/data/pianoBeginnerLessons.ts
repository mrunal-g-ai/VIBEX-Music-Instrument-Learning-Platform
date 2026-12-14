/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Complete 10-Lesson Interactive Beginner Piano Curriculum
 * Audio-only detection & finger-number guidance (strictly zero camera usage).
 *
 * Sequence:
 *  1. The Keyboard and Finding C
 *  2. Middle C and Octaves
 *  3. Finger Numbers and Hand Position
 *  4. The Steady Beat and Note Values
 *  5. Your First Right-Hand Melody
 *  6. Left-Hand Basics
 *  7. Reading Music – Treble and Bass Clef
 *  8. Major Scales – C Major
 *  9. Your First Chords
 * 10. Both Hands Together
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
  formulaHint?: string;
  steps: PianoKeyNoteStep[];
}

export interface PianoBeginnerLesson {
  lessonNumber: number;
  lessonId: string;
  shortTitle: string;
  title: string;
  xpReward: number;
  weeklyGuidance: string;
  mainObjective: string;
  shortInstruction: string;
  visualFocus:
    | 'black_key_groups'
    | 'octaves'
    | 'finger_numbers'
    | 'note_values'
    | 'rh_melody'
    | 'lh_basics'
    | 'staff_clef'
    | 'c_major_scale'
    | 'first_chords'
    | 'both_hands';
  teachingSteps: Array<{
    title: string;
    explanation: string;
    instruction: string;
  }>;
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
    weeklyGuidance: 'Week 1 · ~10–15 min/day guidance',
    mainObjective: 'Find every C on the keyboard without help.',
    shortInstruction: 'C sits just left of a two-black-key group; F sits left of three black keys.',
    visualFocus: 'black_key_groups',
    teachingSteps: [
      {
        title: 'White Keys & Black Key Groups',
        explanation: 'Black keys are grouped in twos and threes. C is the white key immediately left of two black keys; F is left of three black keys.',
        instruction: 'Find and tap every C across the keyboard (C3, C4, C5).',
      },
    ],
    practiceSequence: [
      step('C3', 'LH', 5, 1, 'Low C (Left of 2 black keys)'),
      step('C4', 'RH', 1, 1, 'Middle C (Left of 2 black keys)'),
      step('C5', 'RH', 1, 1, 'High C (Left of 2 black keys)'),
      step('F4', 'RH', 4, 1, 'Bonus check: F (Left of 3 black keys)'),
      step('C4', 'RH', 1, 1, 'Finish on Middle C'),
    ],
  },
  {
    lessonNumber: 2,
    lessonId: 'pk_02',
    shortTitle: 'Octaves',
    title: 'Middle C and Octaves',
    xpReward: 120,
    weeklyGuidance: 'Week 2 · ~10–15 min/day guidance',
    mainObjective: 'Play Middle C, then the C one octave above and one octave below.',
    shortInstruction: 'Middle C is near the center; an octave spans from one C to the next C.',
    visualFocus: 'octaves',
    teachingSteps: [
      {
        title: 'Low C · Middle C · High C',
        explanation: 'The note pattern repeats every octave, making the same letter sound higher or lower.',
        instruction: 'Play Middle C (C4), High C (C5), and Low C (C3).',
      },
    ],
    practiceSequence: [
      step('C4', 'RH', 1, 1, 'Middle C'),
      step('C5', 'RH', 1, 1, 'High C (1 octave above)'),
      step('C3', 'LH', 5, 1, 'Low C (1 octave below)'),
      step('C4', 'RH', 1, 1, 'Return to Middle C'),
    ],
  },
  {
    lessonNumber: 3,
    lessonId: 'pk_03',
    shortTitle: 'Hand Position',
    title: 'Finger Numbers and Hand Position',
    xpReward: 130,
    weeklyGuidance: 'Week 3 · ~10–15 min/day guidance',
    mainObjective: 'Play C–D–E–F–G with the correct fingers in each hand.',
    shortInstruction: '1 Thumb · 2 Index · 3 Middle · 4 Ring · 5 Pinky. Curve fingers gently with level wrists.',
    visualFocus: 'finger_numbers',
    teachingSteps: [
      {
        title: 'Right & Left Hand C Position',
        explanation: 'Right thumb (1) rests on Middle C (C4); left pinky (5) rests on Low C (C3). Keep shoulders relaxed.',
        instruction: 'Play C–D–E–F–G using the numbered fingers in each hand.',
      },
    ],
    practiceSequence: [
      step('C4', 'RH', 1, 1, '1 Thumb'),
      step('D4', 'RH', 2, 1, '2 Index'),
      step('E4', 'RH', 3, 1, '3 Middle'),
      step('F4', 'RH', 4, 1, '4 Ring'),
      step('G4', 'RH', 5, 1, '5 Pinky'),
    ],
    variants: [
      {
        id: 'l3_rh',
        label: 'Right Hand (1–2–3–4–5)',
        hand: 'RH',
        steps: [
          step('C4', 'RH', 1, 1, '1 Thumb'),
          step('D4', 'RH', 2, 1, '2 Index'),
          step('E4', 'RH', 3, 1, '3 Middle'),
          step('F4', 'RH', 4, 1, '4 Ring'),
          step('G4', 'RH', 5, 1, '5 Pinky'),
        ],
      },
      {
        id: 'l3_lh',
        label: 'Left Hand (5–4–3–2–1)',
        hand: 'LH',
        steps: [
          step('C3', 'LH', 5, 1, '5 Pinky'),
          step('D3', 'LH', 4, 1, '4 Ring'),
          step('E3', 'LH', 3, 1, '3 Middle'),
          step('F3', 'LH', 2, 1, '2 Index'),
          step('G3', 'LH', 1, 1, '1 Thumb'),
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
    weeklyGuidance: 'Week 4 · ~10–15 min/day guidance',
    mainObjective: 'Clap and play a four-beat rhythm evenly.',
    shortInstruction: 'Count aloud "1 – 2 – 3 – 4": Whole = 4 beats · Half = 2 beats · Quarter = 1 beat.',
    visualFocus: 'note_values',
    teachingSteps: [
      {
        title: 'Quarter, Half & Whole Notes',
        explanation: 'Clap a steady 1–2–3–4 pulse before playing quarter (1 beat), half (2 beats), and whole (4 beats) notes on Middle C.',
        instruction: 'Play the four-beat rhythm sequence evenly on C4.',
      },
    ],
    practiceSequence: [
      step('C4', 'RH', 1, 1, 'Quarter (1)'),
      step('C4', 'RH', 1, 1, 'Quarter (2)'),
      step('C4', 'RH', 1, 1, 'Quarter (3)'),
      step('C4', 'RH', 1, 1, 'Quarter (4)'),
      step('C4', 'RH', 1, 2, 'Half (1–2)'),
      step('C4', 'RH', 1, 2, 'Half (3–4)'),
      step('C4', 'RH', 1, 4, 'Whole (1–2–3–4)'),
    ],
  },
  {
    lessonNumber: 5,
    lessonId: 'pk_05',
    shortTitle: 'RH Melody',
    title: 'Your First Right-Hand Melody',
    xpReward: 160,
    weeklyGuidance: 'Week 5 · ~10–15 min/day guidance',
    mainObjective: 'Play a short melody with the right hand, using correct fingers.',
    shortInstruction: 'Right hand in C position: C–D–E–F–G–F–E–D–C (1–2–3–4–5–4–3–2–1) & Mary Had a Little Lamb.',
    visualFocus: 'rh_melody',
    teachingSteps: [
      {
        title: 'Five-Note Melody & Mary Had a Little Lamb',
        explanation: 'Keep your right thumb on Middle C and follow the finger numbers above each key.',
        instruction: 'Play the right-hand melody cleanly in order.',
      },
    ],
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
        id: 'l5_mary',
        label: 'Mary Had a Little Lamb: E–D–C–D–E–E–E (3–2–1–2–3–3–3)',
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
    weeklyGuidance: 'Week 6 · ~10–15 min/day guidance',
    mainObjective: 'Play the five-finger pattern comfortably with the left hand alone.',
    shortInstruction: 'Left hand on low C3–G3: C–D–E–F–G–F–E–D–C with fingers 5–4–3–2–1–2–3–4–5.',
    visualFocus: 'lh_basics',
    teachingSteps: [
      {
        title: 'Bass C Position',
        explanation: 'Left pinky (5) starts on low C3, moving smoothly up to thumb (1) on G3 while keeping wrists relaxed.',
        instruction: 'Play the left-hand five-finger pattern slowly and evenly.',
      },
    ],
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
    weeklyGuidance: 'Week 7 · ~10–15 min/day guidance',
    mainObjective: 'Identify Middle C, D, E, F, and G on the staff.',
    shortInstruction: 'Treble clef = higher / Right Hand · Bass clef = lower / Left Hand. Match C4–G4 on the staff.',
    visualFocus: 'staff_clef',
    teachingSteps: [
      {
        title: 'Treble & Bass Grand Staff',
        explanation: 'Lines and spaces map directly to keys. Middle C sits on its short ledger line right between the treble and bass staffs.',
        instruction: 'Match C4, D4, E4, F4, and G4 on the mini staff to the keys.',
      },
    ],
    practiceSequence: [
      step('C4', 'RH', 1, 1, 'Middle C (Ledger Line)'),
      step('D4', 'RH', 2, 1, 'D (Below Bottom Line)'),
      step('E4', 'RH', 3, 1, 'E (Line 1)'),
      step('F4', 'RH', 4, 1, 'F (Space 1)'),
      step('G4', 'RH', 5, 1, 'G (Line 2)'),
    ],
  },
  {
    lessonNumber: 8,
    lessonId: 'pk_08',
    shortTitle: 'C Major Scale',
    title: 'Major Scales – C Major',
    xpReward: 200,
    weeklyGuidance: 'Week 8 · ~10–15 min/day guidance',
    mainObjective: 'Play one octave of C major, hands separately.',
    shortInstruction: 'Whole – Whole – Half – Whole – Whole – Whole – Half. RH: 1–2–3 (thumb under) 1–2–3–4–5 · LH: 5–4–3–2–1–3–2–1.',
    visualFocus: 'c_major_scale',
    teachingSteps: [
      {
        title: 'One-Octave C Major Scale',
        explanation: 'Right hand passes thumb (1) smoothly under finger 3 onto F4; left hand crosses finger 3 over thumb onto A3.',
        instruction: 'Practise RH (C4–C5) and LH (C3–C4) separately.',
      },
    ],
    practiceSequence: [
      step('C4', 'RH', 1),
      step('D4', 'RH', 2),
      step('E4', 'RH', 3),
      step('F4', 'RH', 1, 1, 'Thumb under!', undefined, 'Thumb under (3 → 1)'),
      step('G4', 'RH', 2),
      step('A4', 'RH', 3),
      step('B4', 'RH', 4),
      step('C5', 'RH', 5),
    ],
    variants: [
      {
        id: 'l8_rh',
        label: 'Right Hand: 1–2–3–1–2–3–4–5 (C4–C5)',
        hand: 'RH',
        formulaHint: 'W – W – H – W – W – W – H',
        steps: [
          step('C4', 'RH', 1),
          step('D4', 'RH', 2),
          step('E4', 'RH', 3),
          step('F4', 'RH', 1, 1, 'Thumb under!', undefined, 'Thumb under (3 → 1)'),
          step('G4', 'RH', 2),
          step('A4', 'RH', 3),
          step('B4', 'RH', 4),
          step('C5', 'RH', 5),
        ],
      },
      {
        id: 'l8_lh',
        label: 'Left Hand: 5–4–3–2–1–3–2–1 (C3–C4)',
        hand: 'LH',
        formulaHint: 'W – W – H – W – W – W – H',
        steps: [
          step('C3', 'LH', 5),
          step('D3', 'LH', 4),
          step('E3', 'LH', 3),
          step('F3', 'LH', 2),
          step('G3', 'LH', 1),
          step('A3', 'LH', 3, 1, 'Finger 3 over!', undefined, 'Cross 3 over (1 → 3)'),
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
    weeklyGuidance: 'Week 9 · ~10–15 min/day guidance',
    mainObjective: 'Play C, F, and G major chords cleanly with each hand.',
    shortInstruction: 'C (C–E–G) · F (F–A–C) · G (G–B–D). RH: 1–3–5 · LH: 5–3–2.',
    visualFocus: 'first_chords',
    teachingSteps: [
      {
        title: 'Triads: C Major, F Major & G Major',
        explanation: 'A triad sounds three notes together. Keep fingers curved and press all three keys evenly.',
        instruction: 'Play the highlighted chord tones cleanly with RH (1–3–5) and LH (5–3–2).',
      },
    ],
    practiceSequence: [
      step('C4', 'RH', 1, 2, 'C Major Triad (C–E–G)', ['C4', 'E4', 'G4']),
      step('E4', 'RH', 3, 1, 'C Major (3rd: E4)', ['C4', 'E4', 'G4']),
      step('G4', 'RH', 5, 1, 'C Major (5th: G4)', ['C4', 'E4', 'G4']),
      step('F4', 'RH', 1, 2, 'F Major Triad (F–A–C)', ['F4', 'A4', 'C5']),
      step('A4', 'RH', 3, 1, 'F Major (3rd: A4)', ['F4', 'A4', 'C5']),
      step('C5', 'RH', 5, 1, 'F Major (5th: C5)', ['F4', 'A4', 'C5']),
      step('G4', 'RH', 1, 2, 'G Major Triad (G–B–D)', ['G4', 'B4', 'D5']),
      step('B4', 'RH', 3, 1, 'G Major (3rd: B4)', ['G4', 'B4', 'D5']),
      step('D5', 'RH', 5, 1, 'G Major (5th: D5)', ['G4', 'B4', 'D5']),
    ],
    variants: [
      {
        id: 'l9_rh_c',
        label: 'RH: C – F – G Major (1–3–5)',
        hand: 'RH',
        steps: [
          step('C4', 'RH', 1, 2, 'C Major (C–E–G)', ['C4', 'E4', 'G4']),
          step('E4', 'RH', 3, 1, 'C Major: E4', ['C4', 'E4', 'G4']),
          step('G4', 'RH', 5, 1, 'C Major: G4', ['C4', 'E4', 'G4']),
          step('F4', 'RH', 1, 2, 'F Major (F–A–C)', ['F4', 'A4', 'C5']),
          step('A4', 'RH', 3, 1, 'F Major: A4', ['F4', 'A4', 'C5']),
          step('C5', 'RH', 5, 1, 'F Major: C5', ['F4', 'A4', 'C5']),
          step('G4', 'RH', 1, 2, 'G Major (G–B–D)', ['G4', 'B4', 'D5']),
          step('B4', 'RH', 3, 1, 'G Major: B4', ['G4', 'B4', 'D5']),
          step('D5', 'RH', 5, 1, 'G Major: D5', ['G4', 'B4', 'D5']),
        ],
      },
      {
        id: 'l9_lh_c',
        label: 'LH: C – F – G Major (5–3–2)',
        hand: 'LH',
        steps: [
          step('C3', 'LH', 5, 2, 'C Major LH (5–3–2)', ['C3', 'E3', 'G3']),
          step('E3', 'LH', 3, 1, 'C Major LH: E3', ['C3', 'E3', 'G3']),
          step('G3', 'LH', 2, 1, 'C Major LH: G3', ['C3', 'E3', 'G3']),
          step('F3', 'LH', 5, 2, 'F Major LH (5–3–2)', ['F3', 'A3', 'C4']),
          step('A3', 'LH', 3, 1, 'F Major LH: A3', ['F3', 'A3', 'C4']),
          step('C4', 'LH', 2, 1, 'F Major LH: C4', ['F3', 'A3', 'C4']),
          step('G3', 'LH', 5, 2, 'G Major LH (5–3–2)', ['G3', 'B3', 'D4']),
          step('B3', 'LH', 3, 1, 'G Major LH: B3', ['G3', 'B3', 'D4']),
          step('D4', 'LH', 2, 1, 'G Major LH: D4', ['G3', 'B3', 'D4']),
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
    weeklyGuidance: 'Week 10 · ~10–15 min/day guidance',
    mainObjective: 'Play a short piece with both hands, slowly and steadily.',
    shortInstruction: 'LEFT HAND: C G C G C G C G · RIGHT HAND: C D E F G F E D · Combine slowly!',
    visualFocus: 'both_hands',
    teachingSteps: [
      {
        title: 'Two-Hand Coordination & Starter Piece',
        explanation: 'Practice Left Hand (C–G) first, Right Hand (C–D–E–F–G–F–E–D) next, then combine slowly before finishing with Twinkle or Ode to Joy.',
        instruction: 'Complete the selected practice mode steadily.',
      },
    ],
    practiceSequence: [
      step('C4', 'BOTH', 1, 1, 'LH C3 + RH C4', ['C3', 'C4']),
      step('D4', 'BOTH', 2, 1, 'LH G3 + RH D4', ['G3', 'D4']),
      step('E4', 'BOTH', 3, 1, 'LH C3 + RH E4', ['C3', 'E4']),
      step('F4', 'BOTH', 4, 1, 'LH G3 + RH F4', ['G3', 'F4']),
      step('G4', 'BOTH', 5, 1, 'LH C3 + RH G4', ['C3', 'G4']),
      step('F4', 'BOTH', 4, 1, 'LH G3 + RH F4', ['G3', 'F4']),
      step('E4', 'BOTH', 3, 1, 'LH C3 + RH E4', ['C3', 'E4']),
      step('D4', 'BOTH', 2, 1, 'LH G3 + RH D4', ['G3', 'D4']),
    ],
    variants: [
      {
        id: 'l10_both',
        label: 'Together (LH C–G + RH C–D–E–F–G–F–E–D)',
        hand: 'BOTH',
        steps: [
          step('C4', 'BOTH', 1, 1, 'LH C3 + RH C4', ['C3', 'C4']),
          step('D4', 'BOTH', 2, 1, 'LH G3 + RH D4', ['G3', 'D4']),
          step('E4', 'BOTH', 3, 1, 'LH C3 + RH E4', ['C3', 'E4']),
          step('F4', 'BOTH', 4, 1, 'LH G3 + RH F4', ['G3', 'F4']),
          step('G4', 'BOTH', 5, 1, 'LH C3 + RH G4', ['C3', 'G4']),
          step('F4', 'BOTH', 4, 1, 'LH G3 + RH F4', ['G3', 'F4']),
          step('E4', 'BOTH', 3, 1, 'LH C3 + RH E4', ['C3', 'E4']),
          step('D4', 'BOTH', 2, 1, 'LH G3 + RH D4', ['G3', 'D4']),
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
        id: 'l10_twinkle',
        label: 'Twinkle Twinkle (Both Hands)',
        hand: 'BOTH',
        steps: [
          step('C4', 'BOTH', 1, 1, 'Twinkle', ['C3', 'C4']),
          step('C4', 'RH', 1, 1),
          step('G4', 'BOTH', 5, 1, 'G', ['C3', 'G4']),
          step('G4', 'RH', 5, 1),
          step('A4', 'BOTH', 5, 1, 'A', ['F3', 'A4']),
          step('A4', 'RH', 5, 1),
          step('G4', 'BOTH', 4, 2, 'G', ['C3', 'G4']),
        ],
      },
      {
        id: 'l10_ode',
        label: 'Ode to Joy (Both Hands)',
        hand: 'BOTH',
        steps: [
          step('E4', 'BOTH', 3, 1, 'Ode to Joy', ['C3', 'E4']),
          step('E4', 'RH', 3, 1),
          step('F4', 'RH', 4, 1),
          step('G4', 'BOTH', 5, 1, 'G', ['G3', 'G4']),
          step('G4', 'RH', 5, 1),
          step('F4', 'RH', 4, 1),
          step('E4', 'RH', 3, 1),
          step('D4', 'BOTH', 2, 1, 'D', ['G3', 'D4']),
          step('C4', 'BOTH', 1, 2, 'C', ['C3', 'C4']),
        ],
      },
    ],
  },
];

export function getPianoBeginnerLesson(lessonNumber: number): PianoBeginnerLesson {
  const idx = Math.max(0, Math.min(PIANO_BEGINNER_LESSONS.length - 1, lessonNumber - 1));
  return PIANO_BEGINNER_LESSONS[idx];
}
