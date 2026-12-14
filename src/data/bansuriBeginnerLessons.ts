/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Complete 10-Lesson Interactive Beginner Bansuri Curriculum
 * Validated for 6-hole C-Medium North Indian Bansuri (Sa = C4, 261.63 Hz).
 */

export interface BansuriSwaraStep {
  swara: string;
  pitch: string;
  freq: number;
  holes: [number, number, number, number, number, number];
  durationSec: number;
}

export interface BansuriBeginnerLesson {
  lessonNumber: number;
  title: string;
  shortExplanation: string;
  currentInstruction: string;
  objective: string;
  mode: 'posture' | 'embouchure' | 'long_tone' | 'fingering' | 'sequence' | 'rhythm';
  requiresCamera: boolean;
  requiresMic: boolean;
  targetDurationSec: number;
  targetSwaras: BansuriSwaraStep[];
}

export const BANSURI_SWARA_STEPS: Record<string, BansuriSwaraStep> = {
  Open: { swara: 'Open', pitch: 'C#5', freq: 554.37, holes: [0, 0, 0, 0, 0, 0], durationSec: 4 },
  Sa: { swara: 'Sa', pitch: 'C4', freq: 261.63, holes: [1, 1, 1, 0, 0, 0], durationSec: 4 },
  Re: { swara: 'Re', pitch: 'D4', freq: 293.66, holes: [1, 1, 0, 0, 0, 0], durationSec: 2 },
  Ga: { swara: 'Ga', pitch: 'E4', freq: 329.63, holes: [1, 0, 0, 0, 0, 0], durationSec: 2 },
  Ma: { swara: 'Ma', pitch: 'F4', freq: 349.23, holes: [0.5, 0, 0, 0, 0, 0], durationSec: 2 },
  Pa: { swara: 'Pa', pitch: 'G4', freq: 392.0, holes: [1, 1, 1, 1, 1, 1], durationSec: 2 },
  Dha: { swara: 'Dha', pitch: 'A4', freq: 440.0, holes: [1, 1, 1, 1, 1, 0], durationSec: 2 },
  Ni: { swara: 'Ni', pitch: 'B4', freq: 493.88, holes: [1, 1, 1, 1, 0, 0], durationSec: 2 },
  "Sa'": { swara: "Sa'", pitch: 'C5', freq: 523.25, holes: [1, 1, 1, 0, 0, 0], durationSec: 2 },
};

export const BANSURI_BEGINNER_LESSONS: BansuriBeginnerLesson[] = [
  {
    lessonNumber: 1,
    title: 'Holding and Posture',
    shortExplanation: 'Sit or stand tall with relaxed shoulders, holding the Bansuri horizontally with a slight downward slope.',
    currentInstruction: 'Left hand covers the upper three holes; right hand covers the lower three holes using flat finger pads.',
    objective: 'Hold the flute comfortably without tension or slipping.',
    mode: 'posture',
    requiresCamera: true,
    requiresMic: false,
    targetDurationSec: 4,
    targetSwaras: [BANSURI_SWARA_STEPS.Sa],
  },
  {
    lessonNumber: 2,
    title: 'Embouchure and First Sound',
    shortExplanation: 'Shape your lips into a small, relaxed opening and direct a narrow air stream across the blowing hole.',
    currentInstruction: 'Avoid blowing too hard; adjust the flute angle slightly until a clear tone emerges.',
    objective: 'Produce a steady open-flute sound for 4–5 seconds.',
    mode: 'embouchure',
    requiresCamera: false,
    requiresMic: true,
    targetDurationSec: 4,
    targetSwaras: [BANSURI_SWARA_STEPS.Open],
  },
  {
    lessonNumber: 3,
    title: 'Long Tones on Open Flute',
    shortExplanation: 'Sustain the open-flute note with steady, relaxed airflow and zero airy or squeaky breaks.',
    currentInstruction: 'Hold the open tone evenly for 6–8 seconds, resting briefly between attempts.',
    objective: 'Produce three clean, stable open tones consecutively.',
    mode: 'long_tone',
    requiresCamera: false,
    requiresMic: true,
    targetDurationSec: 6,
    targetSwaras: [BANSURI_SWARA_STEPS.Open],
  },
  {
    lessonNumber: 4,
    title: 'Your First Sa',
    shortExplanation: 'Close the top three playing holes while keeping the lower three holes open to sound Sa.',
    currentInstruction: 'Seal holes 1, 2, and 3 gently with flat finger pads and sustain Sa.',
    objective: 'Play a clear, steady Sa for 4 seconds and extend toward 8–10 seconds.',
    mode: 'fingering',
    requiresCamera: true,
    requiresMic: true,
    targetDurationSec: 4,
    targetSwaras: [BANSURI_SWARA_STEPS.Sa],
  },
  {
    lessonNumber: 5,
    title: 'Sealing the Finger Holes',
    shortExplanation: 'Use flat finger pads to seal each hole completely and prevent air leakage.',
    currentInstruction: 'Keep fingers close to the holes and lift/replace one finger at a time.',
    objective: 'Play Sa without noticeable air leakage.',
    mode: 'fingering',
    requiresCamera: true,
    requiresMic: true,
    targetDurationSec: 4,
    targetSwaras: [BANSURI_SWARA_STEPS.Sa, BANSURI_SWARA_STEPS.Re, BANSURI_SWARA_STEPS.Sa],
  },
  {
    lessonNumber: 6,
    title: 'Sa–Re–Ga',
    shortExplanation: 'Transition smoothly between Sa (3 holes closed), Re (2 holes closed), and Ga (1 hole closed).',
    currentInstruction: 'Lift one finger at a time without disturbing the remaining finger positions.',
    objective: 'Move cleanly between Sa, Re, and Ga.',
    mode: 'sequence',
    requiresCamera: true,
    requiresMic: true,
    targetDurationSec: 2,
    targetSwaras: [BANSURI_SWARA_STEPS.Sa, BANSURI_SWARA_STEPS.Re, BANSURI_SWARA_STEPS.Ga],
  },
  {
    lessonNumber: 7,
    title: 'The Full Sargam',
    shortExplanation: "Play the complete octave ascending (Sa Re Ga Ma Pa Dha Ni Sa') and descending.",
    currentInstruction: 'Use the half-covered left hole for Ma and close all 6 holes for Pa.',
    objective: 'Play one complete octave ascending and descending slowly and cleanly.',
    mode: 'sequence',
    requiresCamera: true,
    requiresMic: true,
    targetDurationSec: 2,
    targetSwaras: [
      BANSURI_SWARA_STEPS.Sa,
      BANSURI_SWARA_STEPS.Re,
      BANSURI_SWARA_STEPS.Ga,
      BANSURI_SWARA_STEPS.Ma,
      BANSURI_SWARA_STEPS.Pa,
      BANSURI_SWARA_STEPS.Dha,
      BANSURI_SWARA_STEPS.Ni,
      BANSURI_SWARA_STEPS["Sa'"],
      BANSURI_SWARA_STEPS.Ni,
      BANSURI_SWARA_STEPS.Dha,
      BANSURI_SWARA_STEPS.Pa,
      BANSURI_SWARA_STEPS.Ma,
      BANSURI_SWARA_STEPS.Ga,
      BANSURI_SWARA_STEPS.Re,
      BANSURI_SWARA_STEPS.Sa,
    ],
  },
  {
    lessonNumber: 8,
    title: 'Long Notes Across the Scale',
    shortExplanation: 'Sustain every swara in the scale for 6–10 seconds using one steady breath per note.',
    currentInstruction: 'Keep pitch stable and avoid fading or wobbling at the end of each breath.',
    objective: 'Sustain each note evenly.',
    mode: 'long_tone',
    requiresCamera: false,
    requiresMic: true,
    targetDurationSec: 6,
    targetSwaras: [
      BANSURI_SWARA_STEPS.Sa,
      BANSURI_SWARA_STEPS.Re,
      BANSURI_SWARA_STEPS.Ga,
      BANSURI_SWARA_STEPS.Pa,
    ],
  },
  {
    lessonNumber: 9,
    title: 'Basic Alankars',
    shortExplanation: 'Practice 3-note ascending (Sa Re Ga, Re Ga Ma, Ga Ma Pa) and descending (Pa Ma Ga, Ma Ga Re, Ga Re Sa) patterns.',
    currentInstruction: 'Repeat each 3-note pattern evenly with clean finger transitions.',
    objective: 'Play one three-note alankar ascending and descending without mistakes.',
    mode: 'sequence',
    requiresCamera: true,
    requiresMic: true,
    targetDurationSec: 2,
    targetSwaras: [
      BANSURI_SWARA_STEPS.Sa,
      BANSURI_SWARA_STEPS.Re,
      BANSURI_SWARA_STEPS.Ga,
      BANSURI_SWARA_STEPS.Re,
      BANSURI_SWARA_STEPS.Ga,
      BANSURI_SWARA_STEPS.Ma,
      BANSURI_SWARA_STEPS.Ga,
      BANSURI_SWARA_STEPS.Ma,
      BANSURI_SWARA_STEPS.Pa,
      BANSURI_SWARA_STEPS.Ma,
      BANSURI_SWARA_STEPS.Ga,
      BANSURI_SWARA_STEPS.Re,
      BANSURI_SWARA_STEPS.Ga,
      BANSURI_SWARA_STEPS.Re,
      BANSURI_SWARA_STEPS.Sa,
    ],
  },
  {
    lessonNumber: 10,
    title: 'Rhythm and First Melody',
    shortExplanation: 'Play Sargam and a simple beginner melody along with a steady slow metronome.',
    currentInstruction: 'Keep one note per beat with relaxed breathing and even timing.',
    objective: 'Perform a simple musical phrase with clean notes and steady rhythm.',
    mode: 'rhythm',
    requiresCamera: true,
    requiresMic: true,
    targetDurationSec: 2,
    targetSwaras: [
      BANSURI_SWARA_STEPS.Ga,
      BANSURI_SWARA_STEPS.Re,
      BANSURI_SWARA_STEPS.Sa,
      BANSURI_SWARA_STEPS.Re,
      BANSURI_SWARA_STEPS.Ga,
      BANSURI_SWARA_STEPS.Ga,
      BANSURI_SWARA_STEPS.Ga,
    ],
  },
];

export function getBansuriBeginnerLesson(lessonNumber: number): BansuriBeginnerLesson {
  const idx = Math.max(0, Math.min(BANSURI_BEGINNER_LESSONS.length - 1, lessonNumber - 1));
  return BANSURI_BEGINNER_LESSONS[idx];
}
