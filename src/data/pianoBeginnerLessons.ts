/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Piano Beginner Curriculum (Lessons 1–5)
 * Audio-only detection & instructional finger-number guidance (no camera).
 */

export interface PianoKeyNoteStep {
  pitch: string; // e.g. 'C4', 'D4', 'E4', 'F4', 'G4', 'C3'
  midi: number;
  freq: number;
  hand: 'RH' | 'LH' | 'BOTH';
  finger: number; // 1=thumb .. 5=little finger (instructional only)
  beats: number;
  label?: string;
}

export interface PianoKnowledgeQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
}

export interface PianoBeginnerLesson {
  lessonNumber: number;
  lessonId: string;
  shortTitle: string;
  title: string;
  xpReward: number;
  unlockRequirementText: string;
  mainObjective: string;
  teachingSteps: Array<{
    title: string;
    explanation: string;
    instruction: string;
  }>;
  practiceSequence: PianoKeyNoteStep[];
  questions: PianoKnowledgeQuestion[];
}

export const PIANO_NOTE_FREQ: Record<string, { midi: number; freq: number }> = {
  C3: { midi: 48, freq: 130.81 },
  D3: { midi: 50, freq: 146.83 },
  E3: { midi: 52, freq: 164.81 },
  F3: { midi: 53, freq: 174.61 },
  G3: { midi: 55, freq: 196.0 },
  A3: { midi: 57, freq: 220.0 },
  B3: { midi: 59, freq: 246.94 },
  C4: { midi: 60, freq: 261.63 },
  D4: { midi: 62, freq: 293.66 },
  E4: { midi: 64, freq: 329.63 },
  F4: { midi: 65, freq: 349.23 },
  G4: { midi: 67, freq: 392.0 },
  A4: { midi: 69, freq: 440.0 },
  B4: { midi: 71, freq: 493.88 },
  C5: { midi: 72, freq: 523.25 },
};

function step(
  pitch: keyof typeof PIANO_NOTE_FREQ,
  hand: 'RH' | 'LH' | 'BOTH',
  finger: number,
  beats = 1,
  label?: string
): PianoKeyNoteStep {
  const info = PIANO_NOTE_FREQ[pitch];
  return { pitch, midi: info.midi, freq: info.freq, hand, finger, beats, label };
}

export const PIANO_BEGINNER_LESSONS: PianoBeginnerLesson[] = [
  {
    lessonNumber: 1,
    lessonId: 'piano_beg_01',
    shortTitle: 'First Steps',
    title: 'Sitting at the Piano and Finding Your First Note',
    xpReward: 100,
    unlockRequirementText: 'Available immediately',
    mainObjective: 'Sit with correct posture, form a rounded hand shape, identify fingers 1–5, and find Middle C.',
    teachingSteps: [
      {
        title: 'Posture & Bench Height',
        explanation: 'Sit on the front half of the bench with feet flat, back upright, shoulders relaxed, and forearms roughly parallel to the floor.',
        instruction: 'Adjust your seating so elbows sit level with or slightly above the keys.',
      },
      {
        title: 'Rounded Hand Shape & Finger Numbers',
        explanation: 'Curve your fingers as if holding a small soft ball under your palm. Both hands number thumb = 1 through little finger = 5.',
        instruction: 'Keep your wrist level and tap fingers 1–5 gently.',
      },
      {
        title: 'Finding Middle C',
        explanation: 'Every C is the white key immediately to the left of a group of two black keys. Middle C sits nearest the centre of the piano.',
        instruction: 'Play C4 (Middle C) and C5 using finger 1 (right thumb) three times.',
      },
    ],
    practiceSequence: [
      step('C4', 'RH', 1, 1, 'Middle C'),
      step('C4', 'RH', 1, 1, 'Middle C'),
      step('C5', 'RH', 1, 1, 'Upper C'),
    ],
    questions: [
      { id: 'p1_q1', question: 'Which finger is number 1?', options: ['Thumb', 'Index', 'Little finger'], correctIndex: 0 },
      { id: 'p1_q2', question: 'Which finger is number 5?', options: ['Ring', 'Little finger', 'Middle'], correctIndex: 1 },
      { id: 'p1_q3', question: 'Where is C?', options: ['Right of three black keys', 'Left of two black keys', 'Between two black keys'], correctIndex: 1 },
      { id: 'p1_q4', question: 'Where should the forearms be?', options: ['Parallel to the floor', 'Pointed steeply up', 'Below the knees'], correctIndex: 0 },
      { id: 'p1_q5', question: 'Which C do beginners start with?', options: ['Lowest C', 'Middle C', 'Highest C'], correctIndex: 1 },
    ],
  },
  {
    lessonNumber: 2,
    lessonId: 'piano_beg_02',
    shortTitle: 'Key Explorer',
    title: 'The Musical Alphabet and C Position',
    xpReward: 120,
    unlockRequirementText: 'Complete Lesson 1 (First Steps)',
    mainObjective: 'Name all white keys (A–G) and place both hands in C position.',
    teachingSteps: [
      {
        title: 'The Musical Alphabet (A–G)',
        explanation: 'Piano keys repeat seven letters: A, B, C, D, E, F, G. Around two black keys sit C, D, E; around three black keys sit F, G, A, B.',
        instruction: 'Locate C, D, E, F, G starting at Middle C.',
      },
      {
        title: 'Right-Hand & Left-Hand C Position',
        explanation: 'Right hand: 1-C, 2-D, 3-E, 4-F, 5-G. Left hand mirrors: 5-C, 4-D, 3-E, 2-F, 1-G.',
        instruction: 'Play C–D–E–F–G ascending and descending with curved fingers.',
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
    questions: [
      { id: 'p2_q1', question: 'What are the seven musical letters?', options: ['A B C D E F G', 'A B C D E F H', 'C D E F G H I'], correctIndex: 0 },
      { id: 'p2_q2', question: 'Which key is left of two black keys?', options: ['D', 'C', 'F'], correctIndex: 1 },
      { id: 'p2_q3', question: 'Which finger is 1?', options: ['Index', 'Thumb', 'Little finger'], correctIndex: 1 },
      { id: 'p2_q4', question: 'In right-hand C position, which finger plays G?', options: ['3', '4', '5'], correctIndex: 2 },
      { id: 'p2_q5', question: 'In left-hand C position, which finger plays C?', options: ['1', '5', '3'], correctIndex: 1 },
    ],
  },
  {
    lessonNumber: 3,
    lessonId: 'piano_beg_03',
    shortTitle: 'Pulse Keeper',
    title: 'Steady Pulse and Basic Note Values',
    xpReward: 140,
    unlockRequirementText: 'Complete Lesson 2 (Key Explorer)',
    mainObjective: 'Maintain a steady 4/4 pulse and play quarter (1 beat), half (2 beats), and whole (4 beats) notes.',
    teachingSteps: [
      {
        title: 'Steady Pulse & 4/4 Time',
        explanation: 'Pulse is the steady beat underneath music. In 4/4 time, count evenly 1–2–3–4 in each bar.',
        instruction: 'Count aloud while keeping each beat even.',
      },
      {
        title: 'Quarter, Half, and Whole Notes',
        explanation: 'Quarter note = 1 beat, Half note = 2 beats, Whole note = 4 beats.',
        instruction: 'Play four quarter notes on C4, two half notes on C4, and one whole note on C4.',
      },
    ],
    practiceSequence: [
      step('C4', 'RH', 1, 1, 'Quarter'),
      step('C4', 'RH', 1, 1, 'Quarter'),
      step('C4', 'RH', 1, 1, 'Quarter'),
      step('C4', 'RH', 1, 1, 'Quarter'),
      step('C4', 'RH', 1, 2, 'Half (1-2)'),
      step('C4', 'RH', 1, 2, 'Half (3-4)'),
      step('C4', 'RH', 1, 4, 'Whole (1-2-3-4)'),
    ],
    questions: [
      { id: 'p3_q1', question: 'How many beats does a quarter note get?', options: ['1', '2', '4'], correctIndex: 0 },
      { id: 'p3_q2', question: 'How many beats does a half note get?', options: ['1', '2', '3'], correctIndex: 1 },
      { id: 'p3_q3', question: 'How many beats does a whole note get?', options: ['2', '3', '4'], correctIndex: 2 },
      { id: 'p3_q4', question: 'How many beats are in a 4/4 bar?', options: ['3', '4', '6'], correctIndex: 1 },
      { id: 'p3_q5', question: 'What helps keep rhythm steady while playing?', options: ['Counting aloud', 'Playing faster', 'Skipping beats'], correctIndex: 0 },
    ],
  },
  {
    lessonNumber: 4,
    lessonId: 'piano_beg_04',
    shortTitle: 'Step and Skip',
    title: 'Steps, Skips, and Five-Finger Control',
    xpReward: 160,
    unlockRequirementText: 'Complete Lesson 3 practical: 4/4 rhythm at 60 BPM',
    mainObjective: 'Play steps and skips accurately with correct fingers and smooth legato in C position.',
    teachingSteps: [
      {
        title: 'Steps vs Skips & Legato',
        explanation: 'A step moves to the very next key (C to D). A skip jumps over one key (C to E). Legato connects notes smoothly without gaps.',
        instruction: 'Play the mixed step-and-skip pattern C–D–E–G–E–D–C using fingers 1–2–3–5–3–2–1.',
      },
    ],
    practiceSequence: [
      step('C4', 'RH', 1),
      step('D4', 'RH', 2),
      step('E4', 'RH', 3),
      step('G4', 'RH', 5),
      step('E4', 'RH', 3),
      step('D4', 'RH', 2),
      step('C4', 'RH', 1),
    ],
    questions: [
      { id: 'p4_q1', question: 'What is a step?', options: ['Next adjacent key', 'Jumping over one key', 'Playing two keys at once'], correctIndex: 0 },
      { id: 'p4_q2', question: 'What is a skip?', options: ['Next adjacent key', 'Moving over one key', 'Holding for 4 beats'], correctIndex: 1 },
      { id: 'p4_q3', question: 'Which finger plays G in right-hand C position?', options: ['3', '4', '5'], correctIndex: 2 },
      { id: 'p4_q4', question: 'Which finger plays C in left-hand C position?', options: ['1', '5', '2'], correctIndex: 1 },
      { id: 'p4_q5', question: 'What does legato mean?', options: ['Short and detached', 'Smooth and connected', 'Very loud'], correctIndex: 1 },
    ],
  },
  {
    lessonNumber: 5,
    lessonId: 'piano_beg_05',
    shortTitle: 'Hands Together',
    title: 'Hands Together — Your First Two-Hand Piece',
    xpReward: 200,
    unlockRequirementText: 'Complete Lesson 4 (Step and Skip)',
    mainObjective: 'Play "Five-Finger Walk" and "Step and Skip" with steady pulse and coordinated hands.',
    teachingSteps: [
      {
        title: 'Parallel Motion & Two-Hand Coordination',
        explanation: 'Learn each hand separately first, then combine them slowly in parallel motion at 60 BPM.',
        instruction: 'Play "Five-Finger Walk" (C–D–E–F–G–F–E–D–C) followed by "Step and Skip" (C–E–G–E–C–D–E–G).',
      },
    ],
    practiceSequence: [
      step('C4', 'BOTH', 1, 1, 'Walk'),
      step('D4', 'BOTH', 2, 1, 'Walk'),
      step('E4', 'BOTH', 3, 1, 'Walk'),
      step('F4', 'BOTH', 4, 1, 'Walk'),
      step('G4', 'BOTH', 5, 1, 'Walk'),
      step('F4', 'BOTH', 4, 1, 'Walk'),
      step('E4', 'BOTH', 3, 1, 'Walk'),
      step('D4', 'BOTH', 2, 1, 'Walk'),
      step('C4', 'BOTH', 1, 1, 'Walk'),
      step('C4', 'RH', 1, 1, 'Step & Skip'),
      step('E4', 'RH', 3, 1, 'Step & Skip'),
      step('G4', 'RH', 5, 1, 'Step & Skip'),
      step('E4', 'RH', 3, 1, 'Step & Skip'),
      step('C4', 'RH', 1, 1, 'Step & Skip'),
    ],
    questions: [
      { id: 'p5_q1', question: 'What is parallel motion?', options: ['Both hands move the same direction', 'Hands move opposite ways', 'Only left hand plays'], correctIndex: 0 },
      { id: 'p5_q2', question: 'Which hand usually plays the melody in this piece?', options: ['Left hand', 'Right hand', 'Neither'], correctIndex: 1 },
      { id: 'p5_q3', question: 'What should you do before playing hands together?', options: ['Learn each hand separately', 'Play as fast as possible', 'Skip counting'], correctIndex: 0 },
      { id: 'p5_q4', question: 'What is a good starting tempo?', options: ['160 BPM', 'Around 60 BPM', '120 BPM'], correctIndex: 1 },
      { id: 'p5_q5', question: 'What should you do if you make a mistake?', options: ['Stop immediately', 'Keep the pulse and continue', 'Restart from Lesson 1'], correctIndex: 1 },
    ],
  },
];

export function getPianoBeginnerLesson(lessonNumber: number): PianoBeginnerLesson {
  const idx = Math.max(0, Math.min(PIANO_BEGINNER_LESSONS.length - 1, lessonNumber - 1));
  return PIANO_BEGINNER_LESSONS[idx];
}
