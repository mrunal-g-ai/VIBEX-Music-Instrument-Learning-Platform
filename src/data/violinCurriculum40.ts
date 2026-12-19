/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * VIBEX Violin Valley — Complete 40-Lesson Curriculum
 * Source of truth: violin_lessons_1_40.pdf (Pages 1–14)
 *
 * Organized into 4 continuous stages:
 *   Stage 1 (1–10):  Beginner Foundations (Initial–Grade 2)
 *   Stage 2 (11–20): Intermediate Technique (Grade 3–5)
 *   Stage 3 (21–30): Advanced Technique (Grade 6–8)
 *   Stage 4 (31–40): Professional Preparation (Grade 8–Diploma)
 */

export type ViolinStageNumber = 1 | 2 | 3 | 4;

export type ViolinConceptVisualKind =
  | 'anatomy_posture'
  | 'open_strings_tuner'
  | 'bow_highway'
  | 'staff_rhythm'
  | 'fingerboard_position'
  | 'vibrato_wave'
  | 'double_stops'
  | 'harmonics_color'
  | 'repertoire_performance'
  | 'audition_capstone';

export type ViolinBowTechnique =
  | 'posture'
  | 'open'
  | 'straight'
  | 'rhythm'
  | 'detache'
  | 'slur'
  | 'staccato'
  | 'martele'
  | 'spiccato'
  | 'sautille'
  | 'ricochet'
  | 'colle'
  | 'bariolage'
  | 'up_bow_staccato'
  | 'flying_staccato'
  | 'left_hand_pizzicato'
  | 'vibrato'
  | 'double_stop'
  | 'harmonic'
  | 'dynamics'
  | 'shifting'
  | 'trill'
  | 'repertoire';

export type ViolinPracticeTool =
  | 'fingerboard'
  | 'bowAnimation'
  | 'sheetMusic'
  | 'metronome'
  | 'tuner'
  | 'earTraining'
  | 'recorder'
  | 'drone';

export interface ViolinNoteEvent {
  id: string;
  pitch: string; // e.g., 'G3', 'D4', 'F#4', 'A4', 'C#5', 'E5'
  midi: number;
  freq: number;
  stringIdx: 0 | 1 | 2 | 3; // 0=G, 1=D, 2=A, 3=E
  finger: 0 | 1 | 2 | 3 | 4;
  position: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  durationBeats: number; // 0.5 eighth, 1 quarter, 2 half, 4 whole
  bowDir: 'down' | 'up';
  articulation?:
    | 'detache'
    | 'slur_start'
    | 'slur_end'
    | 'staccato'
    | 'accent'
    | 'spiccato'
    | 'harmonic'
    | 'artificial_harmonic'
    | 'pizzicato'
    | 'trill'
    | 'vibrato';
  isRest?: boolean;
  /** Optional second simultaneous note for double stops / tenths */
  doubleStop?: {
    pitch: string;
    midi: number;
    freq: number;
    stringIdx: 0 | 1 | 2 | 3;
    finger: 0 | 1 | 2 | 3 | 4;
  };
  /** Optional shift indicator from previous position */
  shiftFromPosition?: number;
  /** Optional dynamic marking */
  dynamic?: 'pp' | 'p' | 'mp' | 'mf' | 'f' | 'ff';
}

export interface ViolinStageMetadata {
  stageNumber: ViolinStageNumber;
  code: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  approxLevel: string;
  startLesson: number;
  endLesson: number;
  accentColor: string;
  badgeIcon: string;
}

export interface ViolinCurriculumLesson {
  id: string; // vv_01 .. vv_40
  lessonNumber: number;
  stageNumber: ViolinStageNumber;
  title: string;
  goal: string;
  notationTrack: string;
  earTrack: string;
  exercises: [string, string, string, string];
  passTest: string;
  estimatedTime: string;
  commonMistakes: Array<{ mistake: string; correction: string }>;
  conceptVisualKind: ViolinConceptVisualKind;
  bowTechnique: ViolinBowTechnique;
  position: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  contactPoint: 'sul_tasto' | 'normale' | 'sul_ponticello' | 'variable';
  targetBpm: number;
  xpReward: number;
  practiceTools: ViolinPracticeTool[];
  staffNotes: ViolinNoteEvent[];
  dronePitch?: { label: string; freq: number };
}

export const VIOLIN_DAILY_PRACTICE_GUIDE = {
  totalMinutes: '20–30 minutes daily',
  warmup: '5 minutes warm-up',
  lessonMaterial: '15 minutes lesson material',
  review: '5 minutes review',
  summary:
    'Practise 20–30 minutes daily: 5 minutes warm-up, 15 minutes lesson material, 5 minutes review. Study one lesson per 1–2 weeks (longer for intermediate and advanced lessons) and pass the current lesson before moving on.',
};

export const VIOLIN_PRACTICE_PRINCIPLES: string[] = [
  'Practise daily, even for 10–15 minutes.',
  'Always tune before playing.',
  'Play slowly enough that every note is clear.',
  'Use a metronome for rhythm work.',
  'Stop if you feel pain in the shoulder, neck, wrist, or fingers.',
  'Record yourself weekly and listen for uneven tone or timing.',
  "Follow your teacher's corrections before bad habits form.",
];

export const VIOLIN_POST_40_NOTE =
  'Lessons 41–50 cover virtuoso and conservatory-level material: Paganini Caprices, Bach solo works, major concertos, sonatas, contemporary techniques, and professional performance preparation.';

export const VIOLIN_FINAL_ACHIEVEMENT = {
  id: 'violin-performance-master',
  title: 'VIBEX – VIOLIN PERFORMANCE MASTER',
  description:
    'Completed all 40 Violin Valley lessons and performed a complete mock audition programme (scale, etude, concerto movement, and performance piece) with self-review.',
  xpReward: 500,
};

export const VIOLIN_STAGES: ViolinStageMetadata[] = [
  {
    stageNumber: 1,
    code: 'STAGE 1',
    title: 'STAGE 1 – BEGINNER FOUNDATIONS',
    shortTitle: 'Beginner Foundations',
    subtitle: 'Discover your violin and learn your first notes.',
    approxLevel: 'Initial–Grade 2',
    startLesson: 1,
    endLesson: 10,
    accentColor: '#78C681',
    badgeIcon: '🎻',
  },
  {
    stageNumber: 2,
    code: 'STAGE 2',
    title: 'STAGE 2 – INTERMEDIATE TECHNIQUE',
    shortTitle: 'Intermediate Technique',
    subtitle: 'Build control, expression and confidence.',
    approxLevel: 'Grade 3–5',
    startLesson: 11,
    endLesson: 20,
    accentColor: '#5A9AD6',
    badgeIcon: '🌊',
  },
  {
    stageNumber: 3,
    code: 'STAGE 3',
    title: 'STAGE 3 – ADVANCED TECHNIQUE',
    shortTitle: 'Advanced Technique',
    subtitle: 'Develop advanced bowing, shifting and musical expression.',
    approxLevel: 'Grade 6–8',
    startLesson: 21,
    endLesson: 30,
    accentColor: '#F4607B',
    badgeIcon: '🏔️',
  },
  {
    stageNumber: 4,
    code: 'STAGE 4',
    title: 'STAGE 4 – PROFESSIONAL PREPARATION',
    shortTitle: 'Professional Preparation',
    subtitle: 'Prepare for advanced performance and auditions.',
    approxLevel: 'Grade 8–Diploma',
    startLesson: 31,
    endLesson: 40,
    accentColor: '#F6D781',
    badgeIcon: '👑',
  },
];

// Standard equal-temperament frequency helper from MIDI (A4 = 69 = 440Hz)
function midiToFreq(midi: number): number {
  return Number((440 * Math.pow(2, (midi - 69) / 12)).toFixed(2));
}

const NOTE_SEMITONES: Record<string, number> = {
  C: 0,
  'C#': 1,
  Db: 1,
  D: 2,
  'D#': 3,
  Eb: 3,
  E: 4,
  F: 5,
  'F#': 6,
  Gb: 6,
  G: 7,
  'G#': 8,
  Ab: 8,
  A: 9,
  'A#': 10,
  Bb: 10,
  B: 11,
};

export function pitchToMidi(pitch: string): number {
  const m = /^([A-G][#b]?)(\d)$/.exec(pitch.trim());
  if (!m) return 69;
  const semi = NOTE_SEMITONES[m[1]] ?? 9;
  const oct = parseInt(m[2], 10);
  return (oct + 1) * 12 + semi;
}

function n(
  id: string,
  pitch: string,
  stringIdx: 0 | 1 | 2 | 3,
  finger: 0 | 1 | 2 | 3 | 4,
  bowDir: 'down' | 'up',
  opts?: {
    position?: 1 | 2 | 3 | 4 | 5 | 6 | 7;
    durationBeats?: number;
    articulation?: ViolinNoteEvent['articulation'];
    isRest?: boolean;
    doubleStop?: { pitch: string; stringIdx: 0 | 1 | 2 | 3; finger: 0 | 1 | 2 | 3 | 4 };
    shiftFromPosition?: number;
    dynamic?: ViolinNoteEvent['dynamic'];
  }
): ViolinNoteEvent {
  const midi = pitchToMidi(pitch);
  return {
    id,
    pitch,
    midi,
    freq: midiToFreq(midi),
    stringIdx,
    finger,
    position: opts?.position ?? 1,
    durationBeats: opts?.durationBeats ?? 1,
    bowDir,
    articulation: opts?.articulation,
    isRest: opts?.isRest,
    doubleStop: opts?.doubleStop
      ? (() => {
          const dm = pitchToMidi(opts.doubleStop.pitch);
          return {
            pitch: opts.doubleStop.pitch,
            midi: dm,
            freq: midiToFreq(dm),
            stringIdx: opts.doubleStop.stringIdx,
            finger: opts.doubleStop.finger,
          };
        })()
      : undefined,
    shiftFromPosition: opts?.shiftFromPosition,
    dynamic: opts?.dynamic,
  };
}

export const VIOLIN_CURRICULUM_40: ViolinCurriculumLesson[] = [
  // =========================================================================
  // STAGE 1: BEGINNER FOUNDATIONS (Lessons 1–10)
  // =========================================================================
  {
    id: 'vv_01',
    lessonNumber: 1,
    stageNumber: 1,
    title: 'The Instrument and Posture',
    goal: 'Hold the violin and bow comfortably and identify all parts.',
    notationTrack: 'String names G-D-A-E and their pitch order; no staff reading yet.',
    earTrack: 'Hear each open string and say its name aloud; match pitch by humming.',
    exercises: [
      'Point to scroll, pegs, fine tuners, fingerboard, bridge, f-holes, chinrest, tailpiece.',
      'Set stance: balanced feet, relaxed shoulders, violin on left collarbone, jaw light on chinrest.',
      'Bow hold: bent thumb, curved fingers, pinky resting on top.',
      'Pencil-hold drill five times to feel a relaxed grip.',
    ],
    passTest: 'Hold the violin without left-hand support and hold the bow without squeezing.',
    estimatedTime: '1-2 weeks',
    commonMistakes: [
      {
        mistake: 'Raising the left shoulder to clamp the violin',
        correction: 'Keep both shoulders dropped and let the natural weight of the jaw rest on the chinrest.',
      },
      {
        mistake: 'Straightening the right thumb or pinky on the bow',
        correction: 'Maintain a gently bent thumb opposite the middle fingers and a curved pinky balanced on top of the stick.',
      },
    ],
    conceptVisualKind: 'anatomy_posture',
    bowTechnique: 'posture',
    position: 1,
    contactPoint: 'normale',
    targetBpm: 60,
    xpReward: 60,
    practiceTools: ['fingerboard', 'earTraining'],
    staffNotes: [
      n('l1-1', 'G3', 0, 0, 'down', { durationBeats: 2 }),
      n('l1-2', 'D4', 1, 0, 'up', { durationBeats: 2 }),
      n('l1-3', 'A4', 2, 0, 'down', { durationBeats: 2 }),
      n('l1-4', 'E5', 3, 0, 'up', { durationBeats: 2 }),
    ],
  },
  {
    id: 'vv_02',
    lessonNumber: 2,
    stageNumber: 1,
    title: 'Tuning and Open Strings',
    goal: 'Tune all four strings and produce a clean open-string sound.',
    notationTrack: 'Open strings written as G, D, A, E in treble clef; recognize the four letters.',
    earTrack: 'Play G-D-A-E and sing each note back to train pitch matching.',
    exercises: [
      'Tune A=440 first, then D, G, E with a tuner.',
      'Slow 4-beat down-bow and up-bow on each open string.',
      'Keep bow parallel to bridge, halfway between bridge and fingerboard.',
      'Pluck each string (pizzicato) to confirm pitch.',
    ],
    passTest: 'All strings in tune; each bowed with a steady, non-scratchy sound.',
    estimatedTime: '1-2 weeks',
    commonMistakes: [
      {
        mistake: 'Scratchy tone from pressing too hard near the bridge',
        correction: 'Place the bow halfway between bridge and fingerboard and draw with relaxed arm weight.',
      },
      {
        mistake: 'Over-tightening tuning pegs quickly',
        correction: 'Use fine tuners for small adjustments and turn pegs gently while plucking the string.',
      },
    ],
    conceptVisualKind: 'open_strings_tuner',
    bowTechnique: 'open',
    position: 1,
    contactPoint: 'normale',
    targetBpm: 60,
    xpReward: 65,
    practiceTools: ['fingerboard', 'tuner', 'bowAnimation', 'sheetMusic', 'earTraining'],
    staffNotes: [
      n('l2-1', 'A4', 2, 0, 'down', { durationBeats: 4 }),
      n('l2-2', 'D4', 1, 0, 'up', { durationBeats: 4 }),
      n('l2-3', 'G3', 0, 0, 'down', { durationBeats: 4 }),
      n('l2-4', 'E5', 3, 0, 'up', { durationBeats: 4 }),
    ],
    dronePitch: { label: 'A4 (440 Hz)', freq: 440 },
  },
  {
    id: 'vv_03',
    lessonNumber: 3,
    stageNumber: 1,
    title: 'Straight Bowing and Bow Control',
    goal: 'Bow straight at a consistent contact point with even tone.',
    notationTrack: 'Down-bow and up-bow symbols; how they appear above notes.',
    earTrack: 'Air-bow the arm path first, then apply the same motion to the string.',
    exercises: [
      'Long bows: 4 beats down, 4 up, on each string.',
      'Half-bow exercise using only the middle of the bow.',
      'Bow-speed game: faster bow for loud, slower for soft, no extra pressure.',
      'Mirror check: keep bow parallel to the bridge.',
    ],
    passTest: 'Eight slow bows on one string with no scratching, wobble, or drift.',
    estimatedTime: '2 weeks',
    commonMistakes: [
      {
        mistake: 'Swinging the right elbow backward past the body on a down-bow',
        correction: 'Open from the elbow hinge from the middle to the tip so the bow stays parallel to the bridge.',
      },
      {
        mistake: 'Adding heavy pressure to play louder',
        correction: 'Use faster bow speed for loud tone and slower speed for soft tone without squeezing.',
      },
    ],
    conceptVisualKind: 'bow_highway',
    bowTechnique: 'straight',
    position: 1,
    contactPoint: 'normale',
    targetBpm: 60,
    xpReward: 70,
    practiceTools: ['bowAnimation', 'fingerboard', 'sheetMusic', 'metronome'],
    staffNotes: [
      n('l3-1', 'A4', 2, 0, 'down', { durationBeats: 4 }),
      n('l3-2', 'A4', 2, 0, 'up', { durationBeats: 4 }),
      n('l3-3', 'D4', 1, 0, 'down', { durationBeats: 4 }),
      n('l3-4', 'D4', 1, 0, 'up', { durationBeats: 4 }),
      n('l3-5', 'G3', 0, 0, 'down', { durationBeats: 4 }),
      n('l3-6', 'E5', 3, 0, 'up', { durationBeats: 4 }),
    ],
  },
  {
    id: 'vv_04',
    lessonNumber: 4,
    stageNumber: 1,
    title: 'Reading the Staff and First Rhythms',
    goal: 'Read basic note values and the treble clef.',
    notationTrack: 'Five-line staff, treble clef, whole/half/quarter notes and rests, 4/4 time.',
    earTrack: 'Clap and count rhythms before reading them; say counts aloud.',
    exercises: [
      'Clap 4/4 rhythms: quarters, halves, whole notes, then mixed.',
      'Play the same rhythms on one open string at 60 BPM.',
      'Write a 4-beat rhythm and clap it.',
      'Match written note values to counted lengths.',
    ],
    passTest: 'Clap and then bow a simple 4/4 rhythm while counting aloud.',
    estimatedTime: '2 weeks',
    commonMistakes: [
      {
        mistake: 'Rushing half notes and rests instead of counting all 4 beats',
        correction: 'Count "1 – 2 – 3 – 4" aloud evenly with the 60 BPM metronome.',
      },
    ],
    conceptVisualKind: 'staff_rhythm',
    bowTechnique: 'rhythm',
    position: 1,
    contactPoint: 'normale',
    targetBpm: 60,
    xpReward: 85,
    practiceTools: ['sheetMusic', 'metronome', 'bowAnimation', 'earTraining'],
    staffNotes: [
      n('l4-1', 'A4', 2, 0, 'down', { durationBeats: 1 }),
      n('l4-2', 'A4', 2, 0, 'up', { durationBeats: 1 }),
      n('l4-3', 'A4', 2, 0, 'down', { durationBeats: 2 }),
      n('l4-4', 'D4', 1, 0, 'up', { durationBeats: 1 }),
      n('l4-5', 'D4', 1, 0, 'down', { durationBeats: 1, isRest: true }),
      n('l4-6', 'D4', 1, 0, 'down', { durationBeats: 2 }),
      n('l4-7', 'A4', 2, 0, 'up', { durationBeats: 4 }),
    ],
  },
  {
    id: 'vv_05',
    lessonNumber: 5,
    stageNumber: 1,
    title: 'First Finger and A/D Pattern',
    goal: 'Place finger 1 accurately and play the first two-note pattern.',
    notationTrack: 'Where A, B, D, E sit on the staff; open A in second space, B on middle line.',
    earTrack: 'Echo A-B-A-B by ear, then copy without looking at music.',
    exercises: [
      'Finger tapping: press and release finger 1 on A string eight times.',
      'Play A-B-A-B with separate bows.',
      'Repeat on D string: D-E-D-E.',
      'Check hand shape: curved finger, relaxed thumb, straight wrist.',
    ],
    passTest: 'Finger 1 lands in the same spot each time; both notes sound clear.',
    estimatedTime: '1-2 weeks',
    commonMistakes: [
      {
        mistake: 'Collapsing the left wrist inward against the violin neck',
        correction: 'Keep the left wrist straight and drop finger 1 cleanly on its fingertip.',
      },
    ],
    conceptVisualKind: 'fingerboard_position',
    bowTechnique: 'detache',
    position: 1,
    contactPoint: 'normale',
    targetBpm: 64,
    xpReward: 75,
    practiceTools: ['fingerboard', 'sheetMusic', 'tuner', 'earTraining'],
    staffNotes: [
      n('l5-1', 'A4', 2, 0, 'down'),
      n('l5-2', 'B4', 2, 1, 'up'),
      n('l5-3', 'A4', 2, 0, 'down'),
      n('l5-4', 'B4', 2, 1, 'up'),
      n('l5-5', 'D4', 1, 0, 'down'),
      n('l5-6', 'E4', 1, 1, 'up'),
      n('l5-7', 'D4', 1, 0, 'down'),
      n('l5-8', 'E4', 1, 1, 'up'),
    ],
  },
  {
    id: 'vv_06',
    lessonNumber: 6,
    stageNumber: 1,
    title: 'Fingers 2–3 and First Scale',
    goal: 'Play the 1-2-3 pattern and a one-octave D major scale.',
    notationTrack: 'Notes D-E-F#-G-A-B-C#-D and the sharp sign.',
    earTrack: 'Sing the scale, then play by feel listening for whole-whole-half steps.',
    exercises: [
      'A string: 0-1-2-3-2-1-0 (A-B-C#-D-C#-B-A).',
      'D string: 0-1-2-3-2-1-0 (D-E-F#-G-F#-E-D).',
      'D major scale, one bow per note, 60 BPM.',
      'Play the scale saying note names aloud.',
    ],
    passTest: 'Slow D major scale up and down with every note in tune.',
    estimatedTime: '2 weeks',
    commonMistakes: [
      {
        mistake: 'Leaving a wide gap between fingers 2 and 3 on D and A strings',
        correction: 'In D major (F#–G and C#–D), fingers 2 and 3 touch closely for the half step.',
      },
    ],
    conceptVisualKind: 'fingerboard_position',
    bowTechnique: 'detache',
    position: 1,
    contactPoint: 'normale',
    targetBpm: 60,
    xpReward: 80,
    practiceTools: ['fingerboard', 'sheetMusic', 'tuner', 'metronome', 'earTraining', 'drone'],
    staffNotes: [
      n('l6-1', 'D4', 1, 0, 'down'),
      n('l6-2', 'E4', 1, 1, 'up'),
      n('l6-3', 'F#4', 1, 2, 'down'),
      n('l6-4', 'G4', 1, 3, 'up'),
      n('l6-5', 'A4', 2, 0, 'down'),
      n('l6-6', 'B4', 2, 1, 'up'),
      n('l6-7', 'C#5', 2, 2, 'down'),
      n('l6-8', 'D5', 2, 3, 'up'),
    ],
    dronePitch: { label: 'D4 (293.7 Hz)', freq: 293.66 },
  },
  {
    id: 'vv_07',
    lessonNumber: 7,
    stageNumber: 1,
    title: 'Detache and String Crossings',
    goal: 'Play separate smooth strokes and cross strings cleanly.',
    notationTrack: 'Separate bows alternate down-up unless marked; detache means each note gets its own stroke.',
    earTrack: 'Listen for evenness and copy it; clap then air-bow before playing.',
    exercises: [
      'Open-string detache: eight down-up strokes on A.',
      'Crossings A-D-A-D, then D-G-D-G with long bows.',
      'Prepare the elbow early, moving toward the next string before the beat.',
      'Apply detache to the D major scale.',
    ],
    passTest: 'String crossings are clean with no accidental notes on neighboring strings.',
    estimatedTime: '2 weeks',
    commonMistakes: [
      {
        mistake: 'Dipping only the wrist instead of adjusting the whole right arm plane',
        correction: 'Move elbow, forearm, and hand together to each string level before starting the next note.',
      },
    ],
    conceptVisualKind: 'bow_highway',
    bowTechnique: 'detache',
    position: 1,
    contactPoint: 'normale',
    targetBpm: 68,
    xpReward: 80,
    practiceTools: ['bowAnimation', 'fingerboard', 'sheetMusic', 'metronome'],
    staffNotes: [
      n('l7-1', 'A4', 2, 0, 'down', { articulation: 'detache' }),
      n('l7-2', 'D4', 1, 0, 'up', { articulation: 'detache' }),
      n('l7-3', 'A4', 2, 0, 'down', { articulation: 'detache' }),
      n('l7-4', 'D4', 1, 0, 'up', { articulation: 'detache' }),
      n('l7-5', 'D4', 1, 0, 'down', { articulation: 'detache' }),
      n('l7-6', 'G3', 0, 0, 'up', { articulation: 'detache' }),
      n('l7-7', 'D4', 1, 0, 'down', { articulation: 'detache' }),
      n('l7-8', 'G3', 0, 0, 'up', { articulation: 'detache' }),
    ],
  },
  {
    id: 'vv_08',
    lessonNumber: 8,
    stageNumber: 1,
    title: 'Slurs and Legato',
    goal: 'Play two or more notes in one bow stroke.',
    notationTrack: 'Slur marking (curved line) and legato meaning smooth, connected notes.',
    earTrack: 'Sing a two-note phrase smoothly, then play it in one bow.',
    exercises: [
      'Two-note slurs on open strings: down for two, up for two.',
      'Slur A-B, then C#-D, then the scale in pairs.',
      'Bow division: split the bow evenly across slurred notes.',
      'Alternate slurred and separate bowing in one exercise.',
    ],
    passTest: 'A two-note slur sounds smooth with both notes equally audible.',
    estimatedTime: '2 weeks',
    commonMistakes: [
      {
        mistake: 'Using 80% of the bow on the first note and running out on the second',
        correction: 'Divide the bow evenly (50% / 50%) so both slurred notes share equal tone.',
      },
    ],
    conceptVisualKind: 'bow_highway',
    bowTechnique: 'slur',
    position: 1,
    contactPoint: 'normale',
    targetBpm: 64,
    xpReward: 95,
    practiceTools: ['bowAnimation', 'fingerboard', 'sheetMusic', 'metronome', 'earTraining'],
    staffNotes: [
      n('l8-1', 'A4', 2, 0, 'down', { articulation: 'slur_start' }),
      n('l8-2', 'B4', 2, 1, 'down', { articulation: 'slur_end' }),
      n('l8-3', 'C#5', 2, 2, 'up', { articulation: 'slur_start' }),
      n('l8-4', 'D5', 2, 3, 'up', { articulation: 'slur_end' }),
      n('l8-5', 'D5', 2, 3, 'down', { articulation: 'slur_start' }),
      n('l8-6', 'C#5', 2, 2, 'down', { articulation: 'slur_end' }),
      n('l8-7', 'B4', 2, 1, 'up', { articulation: 'slur_start' }),
      n('l8-8', 'A4', 2, 0, 'up', { articulation: 'slur_end' }),
    ],
  },
  {
    id: 'vv_09',
    lessonNumber: 9,
    stageNumber: 1,
    title: 'Staccato and Rhythm Patterns',
    goal: 'Play short separated notes and control different rhythms.',
    notationTrack: 'Staccato dot, eighth notes, and eighth rests.',
    earTrack: 'Say dit-dit-dit-dit for staccato and daa-daa for long notes.',
    exercises: [
      'Staccato on open A: short down-up strokes in mid-bow.',
      'Rhythm ladder at 60 BPM: whole, half, quarter, eighth notes.',
      'Mix detache and staccato in one exercise.',
      'Apply staccato to a two-bar passage.',
    ],
    passTest: 'A passage with clear short notes and steady rhythm.',
    estimatedTime: '2 weeks',
    commonMistakes: [
      {
        mistake: 'Lifting the bow violently off the string for beginner staccato',
        correction: 'Keep the hair on the string in the middle of the bow and make crisp, short stops.',
      },
    ],
    conceptVisualKind: 'staff_rhythm',
    bowTechnique: 'staccato',
    position: 1,
    contactPoint: 'normale',
    targetBpm: 60,
    xpReward: 85,
    practiceTools: ['sheetMusic', 'bowAnimation', 'metronome', 'earTraining'],
    staffNotes: [
      n('l9-1', 'A4', 2, 0, 'down', { durationBeats: 0.5, articulation: 'staccato' }),
      n('l9-2', 'A4', 2, 0, 'up', { durationBeats: 0.5, articulation: 'staccato' }),
      n('l9-3', 'B4', 2, 1, 'down', { durationBeats: 0.5, articulation: 'staccato' }),
      n('l9-4', 'B4', 2, 1, 'up', { durationBeats: 0.5, articulation: 'staccato' }),
      n('l9-5', 'C#5', 2, 2, 'down', { durationBeats: 1, articulation: 'detache' }),
      n('l9-6', 'D5', 2, 3, 'up', { durationBeats: 1, articulation: 'detache' }),
    ],
  },
  {
    id: 'vv_10',
    lessonNumber: 10,
    stageNumber: 1,
    title: 'First Complete Piece and Review',
    goal: 'Play a short beginner piece from start to finish, reading and by ear.',
    notationTrack: 'Read a simple piece in D or A major using D and A strings, quarter/half notes, basic slurs.',
    earTrack: 'Learn the same piece phrase by phrase by ear, then from memory.',
    exercises: [
      'Learn the piece in 2-4 note sections.',
      'Fix one problem per section: finger, bow, or rhythm.',
      'Play with a metronome at a slow tempo.',
      'Perform once; review posture, open strings, scale, detache, slur, staccato.',
    ],
    passTest: 'Play the piece through with steady rhythm, correct notes, even tone.',
    estimatedTime: '2-3 weeks',
    commonMistakes: [
      {
        mistake: 'Stopping and restarting from the beginning after a small slip',
        correction: 'Isolate the 2–4 note trouble spot slowly, then play through the full piece without stopping.',
      },
    ],
    conceptVisualKind: 'repertoire_performance',
    bowTechnique: 'repertoire',
    position: 1,
    contactPoint: 'normale',
    targetBpm: 68,
    xpReward: 120,
    practiceTools: ['fingerboard', 'sheetMusic', 'metronome', 'earTraining', 'recorder'],
    staffNotes: [
      n('l10-1', 'D4', 1, 0, 'down'),
      n('l10-2', 'F#4', 1, 2, 'up'),
      n('l10-3', 'A4', 2, 0, 'down'),
      n('l10-4', 'A4', 2, 0, 'up'),
      n('l10-5', 'B4', 2, 1, 'down', { articulation: 'slur_start' }),
      n('l10-6', 'C#5', 2, 2, 'down', { articulation: 'slur_end' }),
      n('l10-7', 'D5', 2, 3, 'up', { durationBeats: 2 }),
      n('l10-8', 'A4', 2, 0, 'down'),
      n('l10-9', 'G4', 1, 3, 'up'),
      n('l10-10', 'F#4', 1, 2, 'down'),
      n('l10-11', 'E4', 1, 1, 'up'),
      n('l10-12', 'D4', 1, 0, 'down', { durationBeats: 2 }),
    ],
  },

  // =========================================================================
  // STAGE 2: INTERMEDIATE TECHNIQUE (Lessons 11–20)
  // =========================================================================
  {
    id: 'vv_11',
    lessonNumber: 11,
    stageNumber: 2,
    title: 'Introduction to Third Position',
    goal: 'Place the left hand in third position and play clean notes.',
    notationTrack: 'In third position finger 1 takes the note finger 3 played in first position.',
    earTrack: 'Play a first-position note, then find the same pitch in third and compare.',
    exercises: [
      'Slide the whole hand up until finger 1 sits where finger 3 was.',
      'Play G-A-B-C on the D string in third position.',
      'Compare first-position G (finger 3) with third-position G (finger 1).',
      'Use a mirror or finger tape to check the landing spot.',
    ],
    passTest: 'Place the hand in third position and play four clear notes without looking.',
    estimatedTime: '2-4 weeks',
    commonMistakes: [
      {
        mistake: 'Leaving the left thumb behind in first position when moving to third',
        correction: 'Move the thumb, palm, and fingers as one relaxed unit until the heel of the hand gently meets the violin rib.',
      },
    ],
    conceptVisualKind: 'fingerboard_position',
    bowTechnique: 'shifting',
    position: 3,
    contactPoint: 'normale',
    targetBpm: 60,
    xpReward: 100,
    practiceTools: ['fingerboard', 'sheetMusic', 'tuner', 'earTraining', 'drone'],
    staffNotes: [
      n('l11-1', 'G4', 1, 1, 'down', { position: 3 }),
      n('l11-2', 'A4', 1, 2, 'up', { position: 3 }),
      n('l11-3', 'B4', 1, 3, 'down', { position: 3 }),
      n('l11-4', 'C5', 1, 4, 'up', { position: 3 }),
      n('l11-5', 'B4', 1, 3, 'down', { position: 3 }),
      n('l11-6', 'A4', 1, 2, 'up', { position: 3 }),
      n('l11-7', 'G4', 1, 1, 'down', { position: 3, durationBeats: 2 }),
    ],
    dronePitch: { label: 'G3 (196 Hz)', freq: 196.0 },
  },
  {
    id: 'vv_12',
    lessonNumber: 12,
    stageNumber: 2,
    title: 'Shifting First to Third',
    goal: 'Move smoothly between positions without losing pitch.',
    notationTrack: 'Shift markings and position indications in sheet music.',
    earTrack: 'Ghost shifts: slide lightly and listen for the target pitch before pressing.',
    exercises: [
      'Play first-position finger 1, slide to third-position finger 1, slide back.',
      'Play a stopped note, then the open string it should match.',
      'Shift on one string with a guide finger lightly touching.',
      'Play a scale starting in first and finishing in third.',
    ],
    passTest: 'A first-to-third shift lands in tune with no scratching or gap.',
    estimatedTime: '3-4 weeks',
    commonMistakes: [
      {
        mistake: 'Pressing the guide finger heavily into the fingerboard during the shift',
        correction: 'Release finger pressure slightly during the glide and lighten bow speed so the shift stays silky.',
      },
    ],
    conceptVisualKind: 'fingerboard_position',
    bowTechnique: 'shifting',
    position: 3,
    contactPoint: 'normale',
    targetBpm: 64,
    xpReward: 110,
    practiceTools: ['fingerboard', 'sheetMusic', 'tuner', 'earTraining'],
    staffNotes: [
      n('l12-1', 'E4', 1, 1, 'down', { position: 1 }),
      n('l12-2', 'G4', 1, 1, 'up', { position: 3, shiftFromPosition: 1 }),
      n('l12-3', 'A4', 1, 2, 'down', { position: 3 }),
      n('l12-4', 'A4', 2, 0, 'up', { position: 1 }),
      n('l12-5', 'B4', 2, 1, 'down', { position: 1 }),
      n('l12-6', 'D5', 2, 1, 'up', { position: 3, shiftFromPosition: 1 }),
      n('l12-7', 'E5', 2, 2, 'down', { position: 3 }),
      n('l12-8', 'D5', 2, 1, 'up', { position: 3 }),
    ],
  },
  {
    id: 'vv_13',
    lessonNumber: 13,
    stageNumber: 2,
    title: 'Vibrato Basics',
    goal: 'Produce a controlled, even vibrato on longer notes.',
    notationTrack: 'Vibrato is stylistic, not usually written note by note; identify sustained notes.',
    earTrack: "Listen to a singer's warm pulsing tone and copy that wave, not a wobble.",
    exercises: [
      'Wrist vibrato: knock lightly on the string with the wrist, finger in place.',
      'Arm vibrato: move from the forearm, not the shoulder.',
      'Start slow: four pulses per beat, then increase.',
      'Practise on a long note with a steady bow.',
    ],
    passTest: 'Add vibrato to a sustained note without changing pitch center or stopping the bow.',
    estimatedTime: '3-6 months',
    commonMistakes: [
      {
        mistake: 'Shaking the violin neck because the left hand grips too tightly',
        correction: 'Keep the base knuckle loose and roll the fingertip smoothly backward and back to pitch center.',
      },
    ],
    conceptVisualKind: 'vibrato_wave',
    bowTechnique: 'vibrato',
    position: 3,
    contactPoint: 'normale',
    targetBpm: 60,
    xpReward: 110,
    practiceTools: ['fingerboard', 'bowAnimation', 'metronome', 'tuner', 'recorder'],
    staffNotes: [
      n('l13-1', 'D5', 2, 1, 'down', { position: 3, durationBeats: 4, articulation: 'vibrato' }),
      n('l13-2', 'E5', 2, 2, 'up', { position: 3, durationBeats: 4, articulation: 'vibrato' }),
      n('l13-3', 'F#5', 2, 3, 'down', { position: 3, durationBeats: 4, articulation: 'vibrato' }),
      n('l13-4', 'D5', 2, 1, 'up', { position: 3, durationBeats: 4, articulation: 'vibrato' }),
    ],
  },
  {
    id: 'vv_14',
    lessonNumber: 14,
    stageNumber: 2,
    title: 'Double Stops',
    goal: 'Play two strings at once in tune.',
    notationTrack: 'Two notes stacked vertically; intervals of thirds, sixths, octaves.',
    earTrack: 'Tune each interval by listening for the ring; beating means out of tune.',
    exercises: [
      'Play open D and open A together; adjust bow pressure for even tone.',
      'Fingered double stops: hold one finger while adding another.',
      'Practise thirds, sixths, and octaves slowly.',
      'Check intonation by playing each note separately, then together.',
    ],
    passTest: 'A double stop with both notes clear and in tune, without crushing the bow.',
    estimatedTime: '2-3 months',
    commonMistakes: [
      {
        mistake: 'Crushing the bow to force both strings to sound',
        correction: 'Balance the bow angle evenly between the two strings and draw smoothly with light arm weight.',
      },
    ],
    conceptVisualKind: 'double_stops',
    bowTechnique: 'double_stop',
    position: 1,
    contactPoint: 'normale',
    targetBpm: 58,
    xpReward: 115,
    practiceTools: ['fingerboard', 'sheetMusic', 'tuner', 'earTraining', 'drone'],
    staffNotes: [
      n('l14-1', 'D4', 1, 0, 'down', {
        durationBeats: 2,
        doubleStop: { pitch: 'A4', stringIdx: 2, finger: 0 },
      }),
      n('l14-2', 'F#4', 1, 2, 'up', {
        durationBeats: 2,
        doubleStop: { pitch: 'A4', stringIdx: 2, finger: 0 },
      }),
      n('l14-3', 'G4', 1, 3, 'down', {
        durationBeats: 2,
        doubleStop: { pitch: 'B4', stringIdx: 2, finger: 1 },
      }),
      n('l14-4', 'F#4', 1, 2, 'up', {
        durationBeats: 2,
        doubleStop: { pitch: 'D5', stringIdx: 2, finger: 3 },
      }),
      n('l14-5', 'D4', 1, 0, 'down', {
        durationBeats: 4,
        doubleStop: { pitch: 'D5', stringIdx: 2, finger: 3 },
      }),
    ],
    dronePitch: { label: 'D4 (293.7 Hz)', freq: 293.66 },
  },
  {
    id: 'vv_15',
    lessonNumber: 15,
    stageNumber: 2,
    title: 'Martele',
    goal: 'Play firm accented notes with clean stops between them.',
    notationTrack: 'Accent marks (>) and the martele stroke: strong start, fast release, small space.',
    earTrack: 'Say TA-TA-TA with a crisp stop between sounds; copy on an open string.',
    exercises: [
      'Short accented down-bows on open A, stopping the bow between notes.',
      'Add up-bows: down-accent, up-accent.',
      'Keep the accent at the start of the note, not the middle.',
      'Apply martele to a two-bar scale passage.',
    ],
    passTest: 'Each note has a clear attack and clean stop with no scratching.',
    estimatedTime: '1-2 months',
    commonMistakes: [
      {
        mistake: 'Continuing to press after the initial bite, creating a crunch through the whole note',
        correction: 'Apply index-finger weight while stopped, then release instantaneously as the bow flashes forward.',
      },
    ],
    conceptVisualKind: 'bow_highway',
    bowTechnique: 'martele',
    position: 1,
    contactPoint: 'normale',
    targetBpm: 72,
    xpReward: 110,
    practiceTools: ['bowAnimation', 'fingerboard', 'sheetMusic', 'metronome'],
    staffNotes: [
      n('l15-1', 'A4', 2, 0, 'down', { articulation: 'accent' }),
      n('l15-2', 'A4', 2, 0, 'up', { articulation: 'accent' }),
      n('l15-3', 'B4', 2, 1, 'down', { articulation: 'accent' }),
      n('l15-4', 'C#5', 2, 2, 'up', { articulation: 'accent' }),
      n('l15-5', 'D5', 2, 3, 'down', { articulation: 'accent' }),
      n('l15-6', 'C#5', 2, 2, 'up', { articulation: 'accent' }),
      n('l15-7', 'B4', 2, 1, 'down', { articulation: 'accent' }),
      n('l15-8', 'A4', 2, 0, 'up', { articulation: 'accent' }),
    ],
  },
  {
    id: 'vv_16',
    lessonNumber: 16,
    stageNumber: 2,
    title: 'Spiccato',
    goal: 'Make the bow bounce lightly off the string.',
    notationTrack: 'Dot markings for short detached notes; recognize where spiccato suits music.',
    earTrack: 'Let the bow drop and bounce like a ball; listen for a light ping, not a thud.',
    exercises: [
      'Drop the bow from a small height and let it bounce once.',
      'Bounce in the lower-middle third of the bow.',
      'Play four bounces per beat at a slow tempo.',
      'Alternate spiccato and detache to feel the difference.',
    ],
    passTest: 'A controlled series of light bounces without lifting the whole arm.',
    estimatedTime: '2-3 months',
    commonMistakes: [
      {
        mistake: 'Bouncing too close to the tip where the stick feels lifeless',
        correction: 'Find the bow balance point in the lower-middle third and use small horizontal-scoop strokes.',
      },
    ],
    conceptVisualKind: 'bow_highway',
    bowTechnique: 'spiccato',
    position: 1,
    contactPoint: 'normale',
    targetBpm: 76,
    xpReward: 125,
    practiceTools: ['bowAnimation', 'sheetMusic', 'metronome', 'earTraining'],
    staffNotes: [
      n('l16-1', 'A4', 2, 0, 'down', { durationBeats: 0.5, articulation: 'spiccato' }),
      n('l16-2', 'A4', 2, 0, 'up', { durationBeats: 0.5, articulation: 'spiccato' }),
      n('l16-3', 'A4', 2, 0, 'down', { durationBeats: 0.5, articulation: 'spiccato' }),
      n('l16-4', 'A4', 2, 0, 'up', { durationBeats: 0.5, articulation: 'spiccato' }),
      n('l16-5', 'B4', 2, 1, 'down', { durationBeats: 0.5, articulation: 'spiccato' }),
      n('l16-6', 'C#5', 2, 2, 'up', { durationBeats: 0.5, articulation: 'spiccato' }),
      n('l16-7', 'D5', 2, 3, 'down', { durationBeats: 0.5, articulation: 'spiccato' }),
      n('l16-8', 'A4', 2, 0, 'up', { durationBeats: 0.5, articulation: 'spiccato' }),
    ],
  },
  {
    id: 'vv_17',
    lessonNumber: 17,
    stageNumber: 2,
    title: 'Sautille',
    goal: 'Play a fast light rebound stroke near the middle of the bow.',
    notationTrack: 'Rarely marked explicitly; recognize it in rapid separated note groups.',
    earTrack: 'Think fast even tic-tic-tic with almost no lifting; bounce comes from speed.',
    exercises: [
      'Start with fast detache in the middle of the bow.',
      'Increase speed until the bow begins to rebound naturally.',
      'Keep the hair close to the string; do not lift the arm.',
      'Practise on one open string, then a simple scale.',
    ],
    passTest: 'Fast even rebound passage without the bow jumping too high or losing control.',
    estimatedTime: '2-3 months',
    commonMistakes: [
      {
        mistake: 'Actively lifting the arm for each note at fast tempos',
        correction: 'Keep the stroke tiny and relaxed near the middle of the bow so stick elasticity creates the bounce.',
      },
    ],
    conceptVisualKind: 'bow_highway',
    bowTechnique: 'sautille',
    position: 1,
    contactPoint: 'normale',
    targetBpm: 112,
    xpReward: 120,
    practiceTools: ['bowAnimation', 'metronome', 'sheetMusic', 'earTraining'],
    staffNotes: [
      n('l17-1', 'A4', 2, 0, 'down', { durationBeats: 0.5, articulation: 'spiccato' }),
      n('l17-2', 'A4', 2, 0, 'up', { durationBeats: 0.5, articulation: 'spiccato' }),
      n('l17-3', 'B4', 2, 1, 'down', { durationBeats: 0.5, articulation: 'spiccato' }),
      n('l17-4', 'B4', 2, 1, 'up', { durationBeats: 0.5, articulation: 'spiccato' }),
      n('l17-5', 'C#5', 2, 2, 'down', { durationBeats: 0.5, articulation: 'spiccato' }),
      n('l17-6', 'C#5', 2, 2, 'up', { durationBeats: 0.5, articulation: 'spiccato' }),
      n('l17-7', 'D5', 2, 3, 'down', { durationBeats: 0.5, articulation: 'spiccato' }),
      n('l17-8', 'D5', 2, 3, 'up', { durationBeats: 0.5, articulation: 'spiccato' }),
    ],
  },
  {
    id: 'vv_18',
    lessonNumber: 18,
    stageNumber: 2,
    title: 'Harmonics and Tone Color',
    goal: 'Produce natural harmonics and vary tone color.',
    notationTrack: 'Small circle symbol for harmonics; diamond noteheads.',
    earTrack: 'Lightly touch a nodal point and listen for the clear bell-like sound.',
    exercises: [
      'Touch the string at halfway for an octave harmonic.',
      'Try harmonics at the third and fourth points.',
      'Compare normal tone, sul tasto (over fingerboard), sul ponticello (near bridge).',
      'Use tone color to change the mood of a short phrase.',
    ],
    passTest: 'Produce a clear harmonic and explain how contact point changes tone.',
    estimatedTime: '1-2 months',
    commonMistakes: [
      {
        mistake: 'Pressing the finger all the way down to the ebony fingerboard on a harmonic',
        correction: 'Rest the fingertip feather-lightly on the exact nodal point and bow cleanly closer to the bridge.',
      },
    ],
    conceptVisualKind: 'harmonics_color',
    bowTechnique: 'harmonic',
    position: 4,
    contactPoint: 'variable',
    targetBpm: 60,
    xpReward: 120,
    practiceTools: ['fingerboard', 'bowAnimation', 'sheetMusic', 'tuner', 'earTraining'],
    staffNotes: [
      n('l18-1', 'A5', 2, 4, 'down', { position: 4, durationBeats: 2, articulation: 'harmonic' }),
      n('l18-2', 'D5', 1, 4, 'up', { position: 4, durationBeats: 2, articulation: 'harmonic' }),
      n('l18-3', 'E6', 3, 4, 'down', { position: 4, durationBeats: 2, articulation: 'harmonic' }),
      n('l18-4', 'G4', 0, 4, 'up', { position: 4, durationBeats: 2, articulation: 'harmonic' }),
    ],
  },
  {
    id: 'vv_19',
    lessonNumber: 19,
    stageNumber: 2,
    title: 'Two-Octave Scales and Arpeggios',
    goal: 'Play two-octave scales, arpeggios, and broken thirds in first and third position.',
    notationTrack: 'Key signatures for G, D, A, C major; two-octave scales and arpeggios on staff.',
    earTrack: 'Sing the scale before playing; listen for the same step pattern in every key.',
    exercises: [
      'Two-octave G major, then D major, using first and third position.',
      'Arpeggios: root, third, fifth, octave, back down.',
      'Broken thirds up the scale.',
      'Check intonation on tonic and fifth with a drone or tuner.',
    ],
    passTest: 'Two-octave scale and arpeggio in tune at a steady tempo.',
    estimatedTime: '2-3 months',
    commonMistakes: [
      {
        mistake: 'Playing F natural instead of F# on the upper E string in G major',
        correction: 'Check half-step spacing (B–C and F#–G) against a G drone as you shift into third position.',
      },
    ],
    conceptVisualKind: 'fingerboard_position',
    bowTechnique: 'shifting',
    position: 3,
    contactPoint: 'normale',
    targetBpm: 68,
    xpReward: 125,
    practiceTools: ['fingerboard', 'sheetMusic', 'tuner', 'metronome', 'drone'],
    staffNotes: [
      n('l19-1', 'G3', 0, 0, 'down', { position: 1 }),
      n('l19-2', 'B3', 0, 2, 'up', { position: 1 }),
      n('l19-3', 'D4', 1, 0, 'down', { position: 1 }),
      n('l19-4', 'G4', 1, 3, 'up', { position: 1 }),
      n('l19-5', 'B4', 2, 1, 'down', { position: 1 }),
      n('l19-6', 'D5', 2, 1, 'up', { position: 3, shiftFromPosition: 1 }),
      n('l19-7', 'G5', 3, 2, 'down', { position: 3 }),
      n('l19-8', 'D5', 2, 1, 'up', { position: 3 }),
    ],
    dronePitch: { label: 'G3 (196 Hz)', freq: 196.0 },
  },
  {
    id: 'vv_20',
    lessonNumber: 20,
    stageNumber: 2,
    title: 'Intermediate Piece and Review',
    goal: 'Perform a short intermediate piece combining shifting, vibrato, and articulated bowing.',
    notationTrack: 'A piece with third position, slurs, staccato or martele, and double stops.',
    earTrack: 'Learn phrase by phrase by ear first, then check the notation.',
    exercises: [
      'Learn the piece in 4-8 bar phrases.',
      'Practise the hardest bar slowly with a metronome.',
      'Add vibrato only to long notes at first.',
      'Record and compare tone, intonation, rhythm; review all strokes.',
    ],
    passTest: 'Play the piece start to finish with stable intonation, clean shifts, expressive bowing.',
    estimatedTime: '3-4 weeks',
    commonMistakes: [
      {
        mistake: 'Adding vibrato before the shifted pitch is settled in tune',
        correction: 'Practise every shift straight-tone first; add warm vibrato only once the landing pitch rings.',
      },
    ],
    conceptVisualKind: 'repertoire_performance',
    bowTechnique: 'repertoire',
    position: 3,
    contactPoint: 'normale',
    targetBpm: 76,
    xpReward: 150,
    practiceTools: ['fingerboard', 'sheetMusic', 'metronome', 'tuner', 'recorder'],
    staffNotes: [
      n('l20-1', 'G4', 1, 1, 'down', { position: 3, durationBeats: 2, articulation: 'vibrato' }),
      n('l20-2', 'B4', 1, 3, 'up', { position: 3, articulation: 'slur_start' }),
      n('l20-3', 'D5', 2, 1, 'up', { position: 3, articulation: 'slur_end' }),
      n('l20-4', 'C5', 2, 2, 'down', { position: 1, shiftFromPosition: 3, articulation: 'accent' }),
      n('l20-5', 'B4', 2, 1, 'up', { position: 1, articulation: 'staccato' }),
      n('l20-6', 'A4', 2, 0, 'down', { position: 1, articulation: 'staccato' }),
      n('l20-7', 'G4', 1, 3, 'up', {
        position: 1,
        durationBeats: 2,
        doubleStop: { pitch: 'B4', stringIdx: 2, finger: 1 },
      }),
    ],
  },

  // =========================================================================
  // STAGE 3: ADVANCED TECHNIQUE (Lessons 21–30)
  // =========================================================================
  {
    id: 'vv_21',
    lessonNumber: 21,
    stageNumber: 3,
    title: 'Second Position',
    goal: 'Play in second position and shift between first, second, and third.',
    notationTrack: 'Finger 1 lands where finger 2 was in first position; position markings in etudes.',
    earTrack: 'Compare the same pitch in first, second, and third; the note must sound identical.',
    exercises: [
      'Slide from first to second and check finger 1 on each string.',
      'Play a one-octave scale in second position.',
      'Shift first-second-first on one string with a guide finger.',
      'Practise a short etude moving between first and second.',
    ],
    passTest: 'Play a scale in second position in tune and return to first cleanly.',
    estimatedTime: '1-2 months',
    commonMistakes: [
      {
        mistake: 'Confusing C natural and C# finger spacing in second position',
        correction: 'Anchor finger 1 against an open-string resonance check before running the full scale.',
      },
    ],
    conceptVisualKind: 'fingerboard_position',
    bowTechnique: 'shifting',
    position: 2,
    contactPoint: 'normale',
    targetBpm: 66,
    xpReward: 130,
    practiceTools: ['fingerboard', 'sheetMusic', 'tuner', 'earTraining', 'drone'],
    staffNotes: [
      n('l21-1', 'C5', 2, 1, 'down', { position: 2 }),
      n('l21-2', 'D5', 2, 2, 'up', { position: 2 }),
      n('l21-3', 'E5', 2, 3, 'down', { position: 2 }),
      n('l21-4', 'F5', 2, 4, 'up', { position: 2 }),
      n('l21-5', 'G5', 3, 1, 'down', { position: 2 }),
      n('l21-6', 'A5', 3, 2, 'up', { position: 2 }),
      n('l21-7', 'B5', 3, 3, 'down', { position: 2 }),
      n('l21-8', 'C6', 3, 4, 'up', { position: 2 }),
    ],
    dronePitch: { label: 'C4 (261.6 Hz)', freq: 261.63 },
  },
  {
    id: 'vv_22',
    lessonNumber: 22,
    stageNumber: 3,
    title: 'Fourth and Fifth Positions',
    goal: 'Extend range into the upper positions.',
    notationTrack: 'High notes above the staff with ledger lines; fourth and fifth position fingerings.',
    earTrack: 'Sing high notes before playing; spaces between notes get smaller up high.',
    exercises: [
      'Shift third to fourth using a guide finger.',
      'Play a slow scale from third into fourth.',
      'Check each landing note against an open string or drone.',
      'Explore fifth position on the E string.',
    ],
    passTest: 'Reach fourth position accurately and play a short phrase in tune.',
    estimatedTime: '2-3 months',
    commonMistakes: [
      {
        mistake: 'Using first-position finger spacing in fourth and fifth positions (playing sharp)',
        correction: 'Bring fingers closer together and rotate the left elbow gently under the violin body.',
      },
    ],
    conceptVisualKind: 'fingerboard_position',
    bowTechnique: 'shifting',
    position: 4,
    contactPoint: 'normale',
    targetBpm: 62,
    xpReward: 135,
    practiceTools: ['fingerboard', 'sheetMusic', 'tuner', 'earTraining', 'drone'],
    staffNotes: [
      n('l22-1', 'D5', 2, 1, 'down', { position: 3 }),
      n('l22-2', 'E5', 2, 1, 'up', { position: 4, shiftFromPosition: 3 }),
      n('l22-3', 'F#5', 2, 2, 'down', { position: 4 }),
      n('l22-4', 'G#5', 2, 3, 'up', { position: 4 }),
      n('l22-5', 'A5', 2, 4, 'down', { position: 4 }),
      n('l22-6', 'C6', 3, 1, 'up', { position: 5, shiftFromPosition: 4 }),
      n('l22-7', 'D6', 3, 2, 'down', { position: 5 }),
      n('l22-8', 'E6', 3, 3, 'up', { position: 5 }),
    ],
    dronePitch: { label: 'E4 (329.6 Hz)', freq: 329.63 },
  },
  {
    id: 'vv_23',
    lessonNumber: 23,
    stageNumber: 3,
    title: 'Ricochet',
    goal: 'Produce a controlled series of bounced notes in one bow.',
    notationTrack: 'Dots under a slur indicate several bounced notes in one stroke.',
    earTrack: 'Think of a stone skipping on water: one throw, several even bounces.',
    exercises: [
      'Drop the bow near the upper third and let it bounce.',
      'Start with two bounces, then three, then four per bow.',
      'Keep the bow hair close to the string.',
      'Practise a ricochet passage slowly, then faster.',
    ],
    passTest: 'Three or four even ricochet notes in a single bow stroke.',
    estimatedTime: '1-2 months',
    commonMistakes: [
      {
        mistake: 'Forcing each bounce manually instead of letting the bow rebound',
        correction: 'Drop cleanly near the upper third on a down-bow with supple fingers so the stick rebounds evenly.',
      },
    ],
    conceptVisualKind: 'bow_highway',
    bowTechnique: 'ricochet',
    position: 1,
    contactPoint: 'normale',
    targetBpm: 88,
    xpReward: 140,
    practiceTools: ['bowAnimation', 'sheetMusic', 'metronome', 'earTraining'],
    staffNotes: [
      n('l23-1', 'A4', 2, 0, 'down', { durationBeats: 0.5, articulation: 'spiccato' }),
      n('l23-2', 'A4', 2, 0, 'down', { durationBeats: 0.5, articulation: 'spiccato' }),
      n('l23-3', 'A4', 2, 0, 'down', { durationBeats: 0.5, articulation: 'spiccato' }),
      n('l23-4', 'A4', 2, 0, 'down', { durationBeats: 0.5, articulation: 'spiccato' }),
      n('l23-5', 'E5', 3, 0, 'up', { durationBeats: 1, articulation: 'detache' }),
    ],
  },
  {
    id: 'vv_24',
    lessonNumber: 24,
    stageNumber: 3,
    title: 'Colle',
    goal: 'Play a stuck stroke beginning from a weighted bow resting on the string.',
    notationTrack: 'Colle appears in articulated passages and etudes; initiated by fingers, not the arm.',
    earTrack: 'Say tuck for each note: a small sharp beginning with immediate release.',
    exercises: [
      'Rest the bow and pluck it with the fingers for one short note.',
      'Four colle strokes on open A, then D.',
      'Alternate colle and detache.',
      'Apply colle to a two-bar articulated passage.',
    ],
    passTest: 'Each colle note has a clear crisp start without arm tension.',
    estimatedTime: '1-2 months',
    commonMistakes: [
      {
        mistake: 'Jerking the whole right shoulder instead of pinching and releasing with flexible bow fingers',
        correction: 'Initiate the tiny "tuck" from the finger joints near the frog, releasing immediately off the string.',
      },
    ],
    conceptVisualKind: 'bow_highway',
    bowTechnique: 'colle',
    position: 1,
    contactPoint: 'normale',
    targetBpm: 72,
    xpReward: 150,
    practiceTools: ['bowAnimation', 'sheetMusic', 'metronome', 'earTraining'],
    staffNotes: [
      n('l24-1', 'A4', 2, 0, 'down', { articulation: 'accent' }),
      n('l24-2', 'A4', 2, 0, 'up', { articulation: 'accent' }),
      n('l24-3', 'D4', 1, 0, 'down', { articulation: 'accent' }),
      n('l24-4', 'D4', 1, 0, 'up', { articulation: 'accent' }),
      n('l24-5', 'E4', 1, 1, 'down', { articulation: 'accent' }),
      n('l24-6', 'F#4', 1, 2, 'up', { articulation: 'accent' }),
    ],
  },
  {
    id: 'vv_25',
    lessonNumber: 25,
    stageNumber: 3,
    title: 'Bariolage',
    goal: 'Alternate rapidly between strings, often with an open string.',
    notationTrack: 'Rapid string alternation, often with one repeated open string.',
    earTrack: 'Listen for the shimmering effect of the open string ringing against stopped notes.',
    exercises: [
      'Alternate open A with a stopped note on the D string.',
      'Keep the bow close to both strings with small crossings.',
      'Increase speed while keeping both notes even.',
      'Practise a short bariolage passage from Baroque repertoire.',
    ],
    passTest: 'String crossings smooth and the open string rings clearly.',
    estimatedTime: '1-2 months',
    commonMistakes: [
      {
        mistake: 'Making huge right-arm swings across the D and A strings',
        correction: 'Position the arm halfway between the two string planes and oscillate smoothly from the forearm and wrist.',
      },
    ],
    conceptVisualKind: 'bow_highway',
    bowTechnique: 'bariolage',
    position: 1,
    contactPoint: 'normale',
    targetBpm: 92,
    xpReward: 145,
    practiceTools: ['bowAnimation', 'fingerboard', 'sheetMusic', 'metronome'],
    staffNotes: [
      n('l25-1', 'A4', 2, 0, 'down', { durationBeats: 0.5 }),
      n('l25-2', 'A4', 1, 4, 'up', { durationBeats: 0.5 }),
      n('l25-3', 'A4', 2, 0, 'down', { durationBeats: 0.5 }),
      n('l25-4', 'G4', 1, 3, 'up', { durationBeats: 0.5 }),
      n('l25-5', 'A4', 2, 0, 'down', { durationBeats: 0.5 }),
      n('l25-6', 'F#4', 1, 2, 'up', { durationBeats: 0.5 }),
      n('l25-7', 'A4', 2, 0, 'down', { durationBeats: 0.5 }),
      n('l25-8', 'E4', 1, 1, 'up', { durationBeats: 0.5 }),
    ],
  },
  {
    id: 'vv_26',
    lessonNumber: 26,
    stageNumber: 3,
    title: 'Advanced Double Stops',
    goal: 'Play double stops in higher positions and larger intervals.',
    notationTrack: 'Double stops in thirds, sixths, octaves, combined with shifting.',
    earTrack: 'Tune each interval by the ring; beating means out of tune.',
    exercises: [
      'Two-octave double-stop scales in thirds and sixths.',
      'Practise octaves slowly, checking against open strings.',
      'Alternate single notes and double stops in one exercise.',
      'Use a drone to check the lower note of each double stop.',
    ],
    passTest: 'Play a double-stop scale in tune without excessive bow pressure.',
    estimatedTime: '3-4 months',
    commonMistakes: [
      {
        mistake: 'Listening only to the top voice and letting the lower voice drift flat',
        correction: 'Anchor the lower voice against a sustained drone first, then tune the upper voice until acoustic beating disappears.',
      },
    ],
    conceptVisualKind: 'double_stops',
    bowTechnique: 'double_stop',
    position: 3,
    contactPoint: 'normale',
    targetBpm: 56,
    xpReward: 155,
    practiceTools: ['fingerboard', 'sheetMusic', 'tuner', 'drone', 'earTraining'],
    staffNotes: [
      n('l26-1', 'G4', 1, 1, 'down', {
        position: 3,
        durationBeats: 2,
        doubleStop: { pitch: 'B4', stringIdx: 2, finger: 3 },
      }),
      n('l26-2', 'A4', 1, 2, 'up', {
        position: 3,
        durationBeats: 2,
        doubleStop: { pitch: 'C5', stringIdx: 2, finger: 4 },
      }),
      n('l26-3', 'G4', 1, 1, 'down', {
        position: 3,
        durationBeats: 2,
        doubleStop: { pitch: 'E5', stringIdx: 2, finger: 2 },
      }),
      n('l26-4', 'A4', 1, 1, 'up', {
        position: 4,
        durationBeats: 2,
        shiftFromPosition: 3,
        doubleStop: { pitch: 'A5', stringIdx: 2, finger: 4 },
      }),
    ],
    dronePitch: { label: 'G3 (196 Hz)', freq: 196.0 },
  },
  {
    id: 'vv_27',
    lessonNumber: 27,
    stageNumber: 3,
    title: 'Three-Octave Scales',
    goal: 'Play three-octave major and minor scales and arpeggios.',
    notationTrack: 'Ledger lines for high notes; key signatures across multiple keys.',
    earTrack: 'Sing the full range; listen closely for small intonation errors up high.',
    exercises: [
      'Three-octave G major, then A major.',
      'Arpeggios across three octaves.',
      'Chromatic scale across the full range.',
      'Play with a drone on tonic and fifth.',
    ],
    passTest: 'Three-octave scale in tune from bottom to top at a steady tempo.',
    estimatedTime: '3-6 months',
    commonMistakes: [
      {
        mistake: 'Playing too slowly with the bow in the third octave, causing thin whistles',
        correction: 'Move the contact point closer to the bridge on the high E string and keep bow speed luminous.',
      },
    ],
    conceptVisualKind: 'fingerboard_position',
    bowTechnique: 'shifting',
    position: 5,
    contactPoint: 'normale',
    targetBpm: 68,
    xpReward: 155,
    practiceTools: ['fingerboard', 'sheetMusic', 'tuner', 'metronome', 'drone'],
    staffNotes: [
      n('l27-1', 'G3', 0, 0, 'down', { position: 1 }),
      n('l27-2', 'D4', 1, 0, 'up', { position: 1 }),
      n('l27-3', 'G4', 1, 3, 'down', { position: 1 }),
      n('l27-4', 'D5', 2, 1, 'up', { position: 3, shiftFromPosition: 1 }),
      n('l27-5', 'G5', 3, 2, 'down', { position: 3 }),
      n('l27-6', 'B5', 3, 1, 'up', { position: 5, shiftFromPosition: 3 }),
      n('l27-7', 'D6', 3, 3, 'down', { position: 5 }),
      n('l27-8', 'G6', 3, 4, 'up', { position: 7, shiftFromPosition: 5 }),
    ],
    dronePitch: { label: 'G3 (196 Hz)', freq: 196.0 },
  },
  {
    id: 'vv_28',
    lessonNumber: 28,
    stageNumber: 3,
    title: 'Trills and Ornamentation',
    goal: 'Play clean trills and basic ornaments.',
    notationTrack: 'Trill marking (tr), mordents, and grace notes.',
    earTrack: 'Listen to Baroque and Classical ornaments and copy their light even quality.',
    exercises: [
      'Trill between two adjacent fingers slowly, then faster.',
      'Keep the bow steady while the left hand trills.',
      'Add trills to long notes in a scale or piece.',
      'Practise grace notes leading smoothly into the main note.',
    ],
    passTest: 'A trill is even, in tune, and does not disturb the bow.',
    estimatedTime: '2-3 months',
    commonMistakes: [
      {
        mistake: 'Tensing the bow arm to match the speed of the trilling left finger',
        correction: 'Keep the right arm gliding smoothly while the trilling finger drops and lifts lightly from the base knuckle.',
      },
    ],
    conceptVisualKind: 'fingerboard_position',
    bowTechnique: 'trill',
    position: 1,
    contactPoint: 'normale',
    targetBpm: 72,
    xpReward: 165,
    practiceTools: ['fingerboard', 'sheetMusic', 'metronome', 'earTraining'],
    staffNotes: [
      n('l28-1', 'B4', 2, 1, 'down', { durationBeats: 2, articulation: 'trill' }),
      n('l28-2', 'C#5', 2, 2, 'up', { durationBeats: 1 }),
      n('l28-3', 'D5', 2, 3, 'down', { durationBeats: 2, articulation: 'trill' }),
      n('l28-4', 'C#5', 2, 2, 'up', { durationBeats: 1 }),
      n('l28-5', 'B4', 2, 1, 'down', { durationBeats: 2 }),
    ],
  },
  {
    id: 'vv_29',
    lessonNumber: 29,
    stageNumber: 3,
    title: 'Tone, Dynamics and Phrasing',
    goal: 'Shape music with dynamics, articulation, and phrasing.',
    notationTrack: 'Dynamic markings pianissimo to fortissimo, crescendo/diminuendo, phrase marks.',
    earTrack: 'Listen to a phrase, find its rise and fall, sing it, then copy the shape.',
    exercises: [
      'Play one phrase at soft, medium, and loud levels.',
      'Shape a phrase with a clear climax and release.',
      'Vary bow speed and contact point for color, not just volume.',
      'Record yourself and check the phrase sounds like a sentence.',
    ],
    passTest: 'Play a short phrase with audible dynamic shape and natural breathing points.',
    estimatedTime: '3-6 months',
    commonMistakes: [
      {
        mistake: 'Playing every bar at uniform mezzo-forte with the same contact point',
        correction: 'Use sul tasto + slower bow for pp, and closer to the bridge + fuller bow weight/speed for ff climaxes.',
      },
    ],
    conceptVisualKind: 'bow_highway',
    bowTechnique: 'dynamics',
    position: 3,
    contactPoint: 'variable',
    targetBpm: 66,
    xpReward: 160,
    practiceTools: ['bowAnimation', 'sheetMusic', 'recorder', 'earTraining'],
    staffNotes: [
      n('l29-1', 'A4', 2, 0, 'down', { durationBeats: 2, dynamic: 'pp' }),
      n('l29-2', 'B4', 2, 1, 'up', { durationBeats: 2, dynamic: 'p' }),
      n('l29-3', 'C#5', 2, 2, 'down', { durationBeats: 2, dynamic: 'mf' }),
      n('l29-4', 'D5', 2, 3, 'up', { durationBeats: 2, dynamic: 'f' }),
      n('l29-5', 'E5', 3, 0, 'down', { durationBeats: 2, dynamic: 'ff' }),
      n('l29-6', 'D5', 2, 3, 'up', { durationBeats: 2, dynamic: 'mf' }),
      n('l29-7', 'A4', 2, 0, 'down', { durationBeats: 4, dynamic: 'p' }),
    ],
  },
  {
    id: 'vv_30',
    lessonNumber: 30,
    stageNumber: 3,
    title: 'Advanced Piece and Performance Review',
    goal: 'Perform an advanced intermediate piece with technical control and expression.',
    notationTrack: 'A piece using shifting, double stops, vibrato, articulated bowing.',
    earTrack: 'Learn the melody by ear first, then read the details.',
    exercises: [
      'Learn the piece in sections; drill the hardest bars slowly.',
      'Combine technique drills with the passage that needs them.',
      'Record a full run-through; evaluate intonation, tone, rhythm, expression.',
      'Perform once for a teacher, friend, or recording.',
    ],
    passTest: 'Perform the piece with stable technique and clear expression.',
    estimatedTime: '4-6 weeks',
    commonMistakes: [
      {
        mistake: 'Practising the whole piece repeatedly at full speed instead of isolating tricky shifts',
        correction: 'Drill the hardest 2–4 bars slowly, record a full run-through, and critique tone, intonation, rhythm, and phrasing.',
      },
    ],
    conceptVisualKind: 'repertoire_performance',
    bowTechnique: 'repertoire',
    position: 4,
    contactPoint: 'variable',
    targetBpm: 84,
    xpReward: 185,
    practiceTools: ['fingerboard', 'sheetMusic', 'metronome', 'tuner', 'recorder'],
    staffNotes: [
      n('l30-1', 'D5', 2, 1, 'down', { position: 3, durationBeats: 2, dynamic: 'mf', articulation: 'vibrato' }),
      n('l30-2', 'F#5', 2, 3, 'up', { position: 3, articulation: 'slur_start', dynamic: 'f' }),
      n('l30-3', 'A5', 3, 2, 'up', { position: 4, shiftFromPosition: 3, articulation: 'slur_end' }),
      n('l30-4', 'G5', 3, 1, 'down', { position: 4, articulation: 'trill' }),
      n('l30-5', 'F#5', 3, 1, 'up', { position: 3, shiftFromPosition: 4, articulation: 'spiccato' }),
      n('l30-6', 'D5', 2, 1, 'down', {
        position: 3,
        durationBeats: 2,
        doubleStop: { pitch: 'F#5', stringIdx: 3, finger: 1 },
      }),
    ],
  },

  // =========================================================================
  // STAGE 4: PROFESSIONAL PREPARATION (Lessons 31–40)
  // =========================================================================
  {
    id: 'vv_31',
    lessonNumber: 31,
    stageNumber: 4,
    title: 'Up-Bow Staccato',
    goal: 'Play several short separate notes in one up-bow.',
    notationTrack: 'Dots under a slur with an up-bow marking; common in concertos.',
    earTrack: 'Think of small pushes in one continuous direction, each note crisp.',
    exercises: [
      'Two notes per up-bow, then three, then four.',
      'Keep the hair on the string between notes.',
      'Practise on open A, then a scale.',
      'Increase speed only when every note is even.',
    ],
    passTest: 'Four even up-bow staccato notes in one stroke.',
    estimatedTime: '2-3 months',
    commonMistakes: [
      {
        mistake: 'Letting the bow bounce wildly instead of staying seated on the string',
        correction: 'Pronate slightly through the index finger and produce tiny, rhythmic stops along one continuous up-bow.',
      },
    ],
    conceptVisualKind: 'bow_highway',
    bowTechnique: 'up_bow_staccato',
    position: 1,
    contactPoint: 'normale',
    targetBpm: 84,
    xpReward: 170,
    practiceTools: ['bowAnimation', 'fingerboard', 'sheetMusic', 'metronome'],
    staffNotes: [
      n('l31-1', 'D5', 2, 3, 'up', { durationBeats: 0.5, articulation: 'staccato' }),
      n('l31-2', 'C#5', 2, 2, 'up', { durationBeats: 0.5, articulation: 'staccato' }),
      n('l31-3', 'B4', 2, 1, 'up', { durationBeats: 0.5, articulation: 'staccato' }),
      n('l31-4', 'A4', 2, 0, 'up', { durationBeats: 0.5, articulation: 'staccato' }),
      n('l31-5', 'D4', 1, 0, 'down', { durationBeats: 2, articulation: 'accent' }),
    ],
  },
  {
    id: 'vv_32',
    lessonNumber: 32,
    stageNumber: 4,
    title: 'Flying Staccato',
    goal: 'Play rapid staccato notes with the bow lifting slightly between them.',
    notationTrack: 'Written like up-bow staccato but played faster; found in virtuoso passages.',
    earTrack: 'Listen for a light airy series, not a heavy accent.',
    exercises: [
      'Begin with slow ricochet, then shorten each bounce.',
      'Practise two-note groups, then four-note groups.',
      'Keep the bow close to the string between bounces.',
      'Apply to a fast scale passage.',
    ],
    passTest: 'A fast staccato run sounds even and controlled without losing the bow.',
    estimatedTime: '3-6 months',
    commonMistakes: [
      {
        mistake: 'Hitting the string vertically too hard, making the bow rebound out of rhythm',
        correction: 'Keep the stick low and grazing the string on an airy up-bow impulse.',
      },
    ],
    conceptVisualKind: 'bow_highway',
    bowTechnique: 'flying_staccato',
    position: 3,
    contactPoint: 'normale',
    targetBpm: 108,
    xpReward: 185,
    practiceTools: ['bowAnimation', 'sheetMusic', 'metronome', 'earTraining'],
    staffNotes: [
      n('l32-1', 'G5', 3, 2, 'up', { position: 3, durationBeats: 0.5, articulation: 'spiccato' }),
      n('l32-2', 'F#5', 3, 1, 'up', { position: 3, durationBeats: 0.5, articulation: 'spiccato' }),
      n('l32-3', 'E5', 2, 2, 'up', { position: 3, durationBeats: 0.5, articulation: 'spiccato' }),
      n('l32-4', 'D5', 2, 1, 'up', { position: 3, durationBeats: 0.5, articulation: 'spiccato' }),
      n('l32-5', 'G4', 1, 1, 'down', { position: 3, durationBeats: 2 }),
    ],
  },
  {
    id: 'vv_33',
    lessonNumber: 33,
    stageNumber: 4,
    title: 'Left-Hand Pizzicato',
    goal: 'Pluck the string with a left-hand finger while the bow continues.',
    notationTrack: 'The + symbol above a note indicates left-hand pizzicato.',
    earTrack: 'The plucked note should ring clearly and match the stopped pitch.',
    exercises: [
      'Pluck an open string with the left index finger.',
      'Pluck a stopped note while holding the pitch with another finger.',
      'Alternate bowed notes and left-hand pizzicato in one phrase.',
      'Practise a short passage combining both hands.',
    ],
    passTest: 'Pluck a clear left-hand note without interrupting the bow.',
    estimatedTime: '1-2 months',
    commonMistakes: [
      {
        mistake: 'Pulling the violin sideways when plucking with finger 4 or 3',
        correction: 'Pull cleanly downward toward the palm while keeping the left hand anchored and balanced.',
      },
    ],
    conceptVisualKind: 'fingerboard_position',
    bowTechnique: 'left_hand_pizzicato',
    position: 1,
    contactPoint: 'normale',
    targetBpm: 72,
    xpReward: 175,
    practiceTools: ['fingerboard', 'sheetMusic', 'metronome', 'earTraining'],
    staffNotes: [
      n('l33-1', 'E5', 3, 0, 'down', { articulation: 'detache' }),
      n('l33-2', 'A4', 2, 0, 'down', { articulation: 'pizzicato' }),
      n('l33-3', 'F#5', 3, 1, 'up', { articulation: 'detache' }),
      n('l33-4', 'E5', 3, 0, 'up', { articulation: 'pizzicato' }),
      n('l33-5', 'G5', 3, 2, 'down', { articulation: 'detache' }),
      n('l33-6', 'E5', 3, 0, 'down', { articulation: 'pizzicato' }),
    ],
  },
  {
    id: 'vv_34',
    lessonNumber: 34,
    stageNumber: 4,
    title: 'Tenths and Extended Double Stops',
    goal: 'Play wide intervals including tenths.',
    notationTrack: 'Tenths and wide double stops; tenths stretch the hand to its limit.',
    earTrack: 'Tune the lower note first, reach the upper, check the interval by ear.',
    exercises: [
      'Play octaves slowly, expand to ninths and tenths.',
      'Keep the hand relaxed; never force the stretch.',
      'Check each interval against a drone.',
      'Practise short tenth passages, then rest the hand.',
    ],
    passTest: 'Play a tenth in tune without hand tension or pain.',
    estimatedTime: '3-6 months',
    commonMistakes: [
      {
        mistake: 'Forcing finger 4 upward while gripping the neck tightly (risk of strain)',
        correction: 'Place finger 4 first in comfortable balance, extend finger 1 slightly back, and stop immediately if you feel any tension or pain.',
      },
    ],
    conceptVisualKind: 'double_stops',
    bowTechnique: 'double_stop',
    position: 3,
    contactPoint: 'normale',
    targetBpm: 54,
    xpReward: 185,
    practiceTools: ['fingerboard', 'sheetMusic', 'tuner', 'drone', 'earTraining'],
    staffNotes: [
      n('l34-1', 'G4', 1, 1, 'down', {
        position: 3,
        durationBeats: 2,
        doubleStop: { pitch: 'G5', stringIdx: 2, finger: 4 },
      }),
      n('l34-2', 'G4', 1, 1, 'up', {
        position: 3,
        durationBeats: 2,
        doubleStop: { pitch: 'A5', stringIdx: 2, finger: 4 },
      }),
      n('l34-3', 'G4', 1, 1, 'down', {
        position: 3,
        durationBeats: 4,
        doubleStop: { pitch: 'B5', stringIdx: 2, finger: 4 },
      }),
    ],
    dronePitch: { label: 'G3 (196 Hz)', freq: 196.0 },
  },
  {
    id: 'vv_35',
    lessonNumber: 35,
    stageNumber: 4,
    title: 'Sixth and Seventh Positions',
    goal: 'Extend range into the highest positions.',
    notationTrack: 'Notes high above the staff with multiple ledger lines; sixth and seventh fingerings.',
    earTrack: 'Notes are close together up high; sing carefully and listen for small differences.',
    exercises: [
      'Shift fourth to sixth on the E string.',
      'Play a high-position scale fragment.',
      'Check each note against a tuner or drone.',
      'Return to first position with a controlled shift.',
    ],
    passTest: 'Reach sixth position accurately and play a short high phrase in tune.',
    estimatedTime: '2-4 months',
    commonMistakes: [
      {
        mistake: 'Playing over the fingerboard with a wide, slow bow on high E-string positions',
        correction: 'Bring the bow closer to the bridge and keep the left thumb sliding softly around the neck shoulder.',
      },
    ],
    conceptVisualKind: 'fingerboard_position',
    bowTechnique: 'shifting',
    position: 6,
    contactPoint: 'sul_ponticello',
    targetBpm: 60,
    xpReward: 185,
    practiceTools: ['fingerboard', 'sheetMusic', 'tuner', 'drone', 'earTraining'],
    staffNotes: [
      n('l35-1', 'B5', 3, 1, 'down', { position: 4 }),
      n('l35-2', 'D6', 3, 1, 'up', { position: 6, shiftFromPosition: 4 }),
      n('l35-3', 'E6', 3, 2, 'down', { position: 6 }),
      n('l35-4', 'F#6', 3, 3, 'up', { position: 6 }),
      n('l35-5', 'G6', 3, 4, 'down', { position: 6 }),
      n('l35-6', 'E6', 3, 1, 'up', { position: 7, shiftFromPosition: 6 }),
      n('l35-7', 'F#6', 3, 2, 'down', { position: 7 }),
      n('l35-8', 'G6', 3, 3, 'up', { position: 7 }),
    ],
    dronePitch: { label: 'D4 (293.7 Hz)', freq: 293.66 },
  },
  {
    id: 'vv_36',
    lessonNumber: 36,
    stageNumber: 4,
    title: 'Advanced Harmonics',
    goal: 'Play artificial harmonics and harmonic double stops.',
    notationTrack: 'Diamond noteheads for artificial harmonics: one finger stops, another touches a node.',
    earTrack: 'The harmonic sounds an octave or more above the stopped note; match by ear.',
    exercises: [
      'Play a natural harmonic at halfway.',
      'Add an artificial harmonic with finger 1 stopped and finger 4 touching.',
      'Practise harmonic scales slowly.',
      'Use harmonics in a short expressive passage.',
    ],
    passTest: 'Artificial harmonics sound clear and in tune.',
    estimatedTime: '2-3 months',
    commonMistakes: [
      {
        mistake: 'Placing finger 4 slightly narrow of a pure perfect fourth above finger 1',
        correction: 'Stop finger 1 firmly, touch finger 4 lightly at an exact perfect fourth above, and bow fast near the bridge.',
      },
    ],
    conceptVisualKind: 'harmonics_color',
    bowTechnique: 'harmonic',
    position: 3,
    contactPoint: 'sul_ponticello',
    targetBpm: 58,
    xpReward: 200,
    practiceTools: ['fingerboard', 'bowAnimation', 'sheetMusic', 'tuner', 'earTraining'],
    staffNotes: [
      n('l36-1', 'A5', 2, 4, 'down', { position: 4, durationBeats: 2, articulation: 'harmonic' }),
      n('l36-2', 'B6', 2, 4, 'up', { position: 1, durationBeats: 2, articulation: 'artificial_harmonic' }),
      n('l36-3', 'C#7', 2, 4, 'down', { position: 2, durationBeats: 2, articulation: 'artificial_harmonic' }),
      n('l36-4', 'D7', 2, 4, 'up', { position: 3, durationBeats: 2, articulation: 'artificial_harmonic' }),
    ],
  },
  {
    id: 'vv_37',
    lessonNumber: 37,
    stageNumber: 4,
    title: 'Kreutzer and Sevcik Etudes',
    goal: 'Build technique through focused studies.',
    notationTrack: 'Etudes by Kreutzer and Sevcik isolate string crossings, detache, staccato.',
    earTrack: "Identify each etude's technical goal before playing.",
    exercises: [
      'Kreutzer No. 2 for intonation and smooth string crossings.',
      'Kreutzer No. 6 for detache and dynamic control.',
      'Kreutzer No. 8 for staccato and articulation.',
      'Practise each slowly, then at performance tempo.',
    ],
    passTest: 'One Kreutzer etude played cleanly at a steady tempo.',
    estimatedTime: '3-6 months',
    commonMistakes: [
      {
        mistake: 'Playing etudes mechanically without listening to intonation or phrasing',
        correction: 'State the single technical objective before every repetition and check bow-arm relaxation with a metronome.',
      },
    ],
    conceptVisualKind: 'repertoire_performance',
    bowTechnique: 'detache',
    position: 3,
    contactPoint: 'normale',
    targetBpm: 92,
    xpReward: 195,
    practiceTools: ['fingerboard', 'bowAnimation', 'sheetMusic', 'metronome', 'recorder'],
    staffNotes: [
      n('l37-1', 'C4', 0, 3, 'down', { durationBeats: 0.5, articulation: 'detache' }),
      n('l37-2', 'E4', 1, 1, 'up', { durationBeats: 0.5, articulation: 'detache' }),
      n('l37-3', 'G4', 1, 3, 'down', { durationBeats: 0.5, articulation: 'detache' }),
      n('l37-4', 'E4', 1, 1, 'up', { durationBeats: 0.5, articulation: 'detache' }),
      n('l37-5', 'C5', 2, 2, 'down', { durationBeats: 0.5, articulation: 'staccato' }),
      n('l37-6', 'G4', 1, 3, 'up', { durationBeats: 0.5, articulation: 'staccato' }),
      n('l37-7', 'E4', 1, 1, 'down', { durationBeats: 0.5, articulation: 'staccato' }),
      n('l37-8', 'C4', 0, 3, 'up', { durationBeats: 0.5, articulation: 'staccato' }),
    ],
  },
  {
    id: 'vv_38',
    lessonNumber: 38,
    stageNumber: 4,
    title: 'Concerto Movement Study',
    goal: 'Learn and perform a complete concerto movement.',
    notationTrack: 'A full movement with accompaniment; mark fingerings, bowings, phrasing.',
    earTrack: 'Listen to professional recordings and sing the themes before technical work.',
    exercises: [
      'Learn the exposition in sections.',
      'Isolate the hardest passage and build an exercise from it.',
      'Practise with a metronome, then with accompaniment.',
      'Perform the movement start to finish.',
    ],
    passTest: 'Play a full movement with stable technique and expressive phrasing.',
    estimatedTime: '4-8 months',
    commonMistakes: [
      {
        mistake: 'Rushing lyrical transitions or changing bowings inconsistently on every take',
        correction: 'Commit to marked fingerings and bowings in pencil and rehearse transitions with a steady pulse.',
      },
    ],
    conceptVisualKind: 'repertoire_performance',
    bowTechnique: 'repertoire',
    position: 5,
    contactPoint: 'variable',
    targetBpm: 104,
    xpReward: 210,
    practiceTools: ['fingerboard', 'sheetMusic', 'metronome', 'tuner', 'recorder'],
    staffNotes: [
      n('l38-1', 'A4', 2, 0, 'down', { durationBeats: 2, dynamic: 'f', articulation: 'vibrato' }),
      n('l38-2', 'C#5', 2, 2, 'up', { articulation: 'slur_start' }),
      n('l38-3', 'E5', 3, 0, 'up', { articulation: 'slur_end' }),
      n('l38-4', 'A5', 3, 3, 'down', { position: 3, shiftFromPosition: 1, durationBeats: 2, dynamic: 'ff' }),
      n('l38-5', 'G#5', 3, 2, 'up', { position: 3, articulation: 'trill' }),
      n('l38-6', 'A5', 3, 3, 'down', { position: 3, durationBeats: 2, dynamic: 'f' }),
    ],
  },
  {
    id: 'vv_39',
    lessonNumber: 39,
    stageNumber: 4,
    title: 'Orchestral Excerpts',
    goal: 'Prepare standard orchestral audition excerpts.',
    notationTrack: 'Excerpts with complex rhythms, dynamics, and section markings.',
    earTrack: 'Listen to recordings to match style, tempo, and balance.',
    exercises: [
      'Choose three standard excerpts.',
      'Identify the technical demand in each.',
      'Practise slowly, then at audition tempo.',
      'Record and compare with a professional recording.',
    ],
    passTest: 'Each excerpt rhythmically exact and stylistically appropriate.',
    estimatedTime: '2-4 months',
    commonMistakes: [
      {
        mistake: 'Taking excessive soloistic rubato during an orchestral section excerpt',
        correction: 'Hold rock-solid tempo with a metronome and observe every printed dynamic and articulation mark.',
      },
    ],
    conceptVisualKind: 'repertoire_performance',
    bowTechnique: 'repertoire',
    position: 4,
    contactPoint: 'variable',
    targetBpm: 116,
    xpReward: 215,
    practiceTools: ['sheetMusic', 'metronome', 'tuner', 'recorder', 'earTraining'],
    staffNotes: [
      n('l39-1', 'E5', 3, 0, 'down', { durationBeats: 0.5, dynamic: 'p', articulation: 'spiccato' }),
      n('l39-2', 'G5', 3, 2, 'up', { durationBeats: 0.5, dynamic: 'p', articulation: 'spiccato' }),
      n('l39-3', 'B5', 3, 1, 'down', { position: 4, shiftFromPosition: 1, durationBeats: 1, dynamic: 'mf' }),
      n('l39-4', 'A5', 3, 3, 'up', { position: 3, shiftFromPosition: 4, durationBeats: 0.5, articulation: 'accent' }),
      n('l39-5', 'G5', 3, 2, 'down', { position: 3, durationBeats: 0.5, articulation: 'accent' }),
      n('l39-6', 'F#5', 3, 1, 'up', { position: 3, durationBeats: 1, dynamic: 'f' }),
    ],
  },
  {
    id: 'vv_40',
    lessonNumber: 40,
    stageNumber: 4,
    title: 'Performance and Audition Preparation',
    goal: 'Prepare a complete program for performance or audition.',
    notationTrack: 'Assemble scale, etude, concerto movement, and short piece; mark all bowings.',
    earTrack: 'Perform for an audience or record to simulate pressure.',
    exercises: [
      'Run the full program in order without stopping.',
      'Record a mock audition.',
      'Review intonation, tone, rhythm, and stage presence.',
      'Rest the day before the performance.',
    ],
    passTest: 'Perform the full program confidently from start to finish.',
    estimatedTime: '2-3 months',
    commonMistakes: [
      {
        mistake: 'Cramming long fatiguing practice hours the day before a performance',
        correction: 'Run mock auditions ahead of time, evaluate your recording objectively, and rest the day before the performance.',
      },
    ],
    conceptVisualKind: 'audition_capstone',
    bowTechnique: 'repertoire',
    position: 5,
    contactPoint: 'variable',
    targetBpm: 96,
    xpReward: 300,
    practiceTools: ['fingerboard', 'sheetMusic', 'metronome', 'tuner', 'recorder'],
    staffNotes: [
      n('l40-1', 'G3', 0, 0, 'down', { position: 1, durationBeats: 1, dynamic: 'mf' }),
      n('l40-2', 'B4', 2, 1, 'up', { position: 1, durationBeats: 1, dynamic: 'f' }),
      n('l40-3', 'D5', 2, 1, 'down', { position: 3, shiftFromPosition: 1, durationBeats: 2, articulation: 'vibrato', dynamic: 'f' }),
      n('l40-4', 'G5', 3, 2, 'up', { position: 3, durationBeats: 2, dynamic: 'ff', articulation: 'vibrato' }),
      n('l40-5', 'D6', 3, 3, 'down', { position: 5, shiftFromPosition: 3, durationBeats: 2, dynamic: 'ff' }),
      n('l40-6', 'G6', 3, 4, 'up', { position: 7, shiftFromPosition: 5, durationBeats: 4, articulation: 'harmonic', dynamic: 'p' }),
    ],
  },
];

export function getViolinCurriculumLesson(lessonNumberOrId: number | string): ViolinCurriculumLesson {
  if (typeof lessonNumberOrId === 'number') {
    const found = VIOLIN_CURRICULUM_40.find((l) => l.lessonNumber === lessonNumberOrId);
    return found || VIOLIN_CURRICULUM_40[0];
  }
  const byId = VIOLIN_CURRICULUM_40.find((l) => l.id === lessonNumberOrId);
  if (byId) return byId;
  const numMatch = /(\d+)/.exec(lessonNumberOrId);
  if (numMatch) {
    const nVal = parseInt(numMatch[1], 10);
    const byNum = VIOLIN_CURRICULUM_40.find((l) => l.lessonNumber === nVal);
    if (byNum) return byNum;
  }
  return VIOLIN_CURRICULUM_40[0];
}

export function getViolinStageForLesson(lessonNumber: number): ViolinStageMetadata {
  return (
    VIOLIN_STAGES.find(
      (s) => lessonNumber >= s.startLesson && lessonNumber <= s.endLesson
    ) || VIOLIN_STAGES[0]
  );
}
