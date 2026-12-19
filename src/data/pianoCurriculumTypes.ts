/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Shared types, 10-stage metadata, and pitch helpers for the complete
 * 100-lesson VIBEX Piano Kingdom curriculum.
 */

export interface PianoKeyNoteStep {
  pitch: string; // Mapped to SharedPianoKeyboard key ID (C3..E5)
  midi: number;
  freq: number;
  hand: 'RH' | 'LH' | 'BOTH';
  finger: number; // 1=thumb .. 5=pinky (identical for both hands)
  beats: number;
  label?: string;
  displayPitch?: string; // e.g. 'B♭3', 'E♭4'
  velocity?: number;
  chordNotes?: string[];
  chordFingers?: number[];
  chordHands?: ('RH' | 'LH')[];
  crossingCue?: string;
  isRest?: boolean;
}

export interface PianoPracticeVariant {
  id: string;
  label: string;
  hand: 'RH' | 'LH' | 'BOTH';
  freePentatonic?: boolean;
  freeNotes?: string[];
  requiredTapCount?: number;
  steps: PianoKeyNoteStep[];
}

export interface PianoSessionActivity {
  minutes: number;
  activity: string;
}

export interface PianoWeeklyRhythmDay {
  day: string;
  focus: string;
}

export interface PianoStageMeta {
  stageNumber: number;
  id: string;
  name: string;
  subtitle: string;
  lessonRange: [number, number];
  icon: string;
  accentColor: string;
  bossTitle: string;
  bossSkill: string;
  notationChecklist: string[];
  weeklyRhythm: PianoWeeklyRhythmDay[];
}

export type PianoVisualFocus =
  | 'black_key_groups'
  | 'finger_numbers'
  | 'staff_treble'
  | 'staff_bass'
  | 'grand_staff'
  | 'note_values'
  | 'rhythm_meter'
  | 'scales_chords'
  | 'dynamics_pedal'
  | 'stage_assessment';

export interface PianoBeginnerLesson {
  lessonNumber: number;
  lessonId: string;
  stageNumber: number;
  stageName: string;
  shortTitle: string;
  title: string;
  xpReward: number;
  mainObjective: string; // Exact supplied Goal
  shortInstruction: string;
  sessionPlan: PianoSessionActivity[];
  notationTopic: string;
  memoryAid?: string;
  homePractice: string;
  passCriteria: string;
  suggestedPieces?: string[];
  isStageAssessment?: boolean;
  showStaff?: boolean;
  staffClef?: 'treble' | 'bass' | 'grand';
  visualFocus: PianoVisualFocus;
  hasDynamicsToggle?: boolean;
  hasMetronomeToggle?: boolean;
  hasPedalToggle?: boolean;
  hasRecordingReview?: boolean;
  defaultBpm?: number;
  practiceSequence: PianoKeyNoteStep[];
  variants?: PianoPracticeVariant[];
}

export const PIANO_FINAL_ACHIEVEMENT = {
  id: 'vibex_piano_mastery',
  title: 'VIBEX – PIANO MASTERY',
  subtitle: 'Completed all 100 Piano Kingdom lessons across all 10 progressive stages.',
  badgeIcon: '🏆',
} as const;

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

export function pianoStep(
  pitch: keyof typeof PIANO_NOTE_FREQ,
  hand: 'RH' | 'LH' | 'BOTH',
  finger: number,
  beats = 1,
  label?: string,
  chordNotes?: string[],
  crossingCue?: string,
  displayPitch?: string,
  velocity?: number,
  chordFingers?: number[],
  chordHands?: ('RH' | 'LH')[]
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
    chordFingers,
    chordHands,
    crossingCue,
    displayPitch,
    velocity,
  };
}

export const PIANO_STAGES: PianoStageMeta[] = [
  {
    stageNumber: 1,
    id: 'piano_stage_1',
    name: 'Stage 1 – First Notes and the Staff',
    subtitle: 'Posture, finger numbers, treble & bass clefs, grand staff, and your first two-hand piece.',
    lessonRange: [1, 10],
    icon: '🌸',
    accentColor: '#7EA758',
    bossTitle: 'Stage 1 Assessment: First Two-Hand Piece',
    bossSkill: 'Grand Staff Reading & Steady Two-Hand Performance',
    notationChecklist: [
      'Name every line and space in both clefs.',
      'Identify whole, half, and quarter notes and their beats.',
      'Explain what 4/4 means.',
      'Find Middle C on the grand staff.',
      'Read a new four-bar passage slowly without help.',
      'Play a short piece with both hands from notation.',
    ],
    weeklyRhythm: [
      { day: 'Monday', focus: 'New lesson material' },
      { day: 'Tuesday', focus: 'Notation drills' },
      { day: 'Wednesday', focus: 'Right hand and left hand separately' },
      { day: 'Thursday', focus: 'Hands together, slowly' },
      { day: 'Friday', focus: 'Sight-reading a new short piece' },
      { day: 'Saturday', focus: 'Full run-through and recording' },
      { day: 'Sunday', focus: 'Rest or free playing' },
    ],
  },
  {
    stageNumber: 2,
    id: 'piano_stage_2',
    name: 'Stage 2 – Reading Fluency',
    subtitle: 'Bass fluency, rests, dotted notes, eighth notes, accidentals, key signatures, intervals, dynamics, and pedal.',
    lessonRange: [11, 20],
    icon: '🌲',
    accentColor: '#6792E0',
    bossTitle: 'Stage 2 Assessment: Reading Review Performance',
    bossSkill: 'Fluent Sight-Reading with Key Signatures, Dynamics & Pedal',
    notationChecklist: [
      'Name the key signature before playing.',
      'Read dotted notes, ties, and rests without losing count.',
      'Play eighth notes evenly.',
      'Apply sharps and flats correctly.',
      'Recognise 2nds, 3rds, 4ths, and 5ths by shape.',
      'Follow dynamic and pedal markings.',
    ],
    weeklyRhythm: [
      { day: 'Monday', focus: 'New notation concept' },
      { day: 'Tuesday', focus: 'Rhythm drills and clapping' },
      { day: 'Wednesday', focus: 'Right hand reading' },
      { day: 'Thursday', focus: 'Left hand reading' },
      { day: 'Friday', focus: 'Hands together and pedal' },
      { day: 'Saturday', focus: 'Sight-read a new short piece' },
      { day: 'Sunday', focus: 'Perform and record' },
    ],
  },
  {
    stageNumber: 3,
    id: 'piano_stage_3',
    name: 'Stage 3 – Scales and Chords',
    subtitle: 'Major & minor scales, triads, inversions, chord symbols, seventh chords, arpeggios, and cadences.',
    lessonRange: [21, 30],
    icon: '🏔️',
    accentColor: '#886196',
    bossTitle: 'Stage 3 Assessment: Scale-and-Chord Performance',
    bossSkill: 'Four-Key Scales, Chords, Lead Sheets & Cadences',
    notationChecklist: [
      'Identify any key signature up to two sharps or two flats.',
      'Read and play major and minor scales.',
      'Build triads and seventh chords from symbols.',
      'Recognise inversions on the staff.',
      'Identify perfect, plagal, and imperfect cadences.',
    ],
    weeklyRhythm: [
      { day: 'Monday', focus: 'New scale or chord concept' },
      { day: 'Tuesday', focus: 'Scale practice with metronome' },
      { day: 'Wednesday', focus: 'Chord inversions' },
      { day: 'Thursday', focus: 'Arpeggios' },
      { day: 'Friday', focus: 'Lead-sheet reading' },
      { day: 'Saturday', focus: 'Repertoire run-through' },
      { day: 'Sunday', focus: 'Analysis and recording' },
    ],
  },
  {
    stageNumber: 4,
    id: 'piano_stage_4',
    name: 'Stage 4 – Rhythm and Expression',
    subtitle: '3/4, 2/4, 6/8 meters, syncopation, triplets, tempo markings, phrasing, ornaments, repeats, and articulation.',
    lessonRange: [31, 40],
    icon: '🌊',
    accentColor: '#F9C30C',
    bossTitle: 'Stage 4 Assessment: Stage 4 Performance',
    bossSkill: 'Expressive Meter, Phrasing, Ornaments & Score Navigation',
    notationChecklist: [
      'Count in 3/4, 2/4, and 6/8.',
      'Play syncopation and triplets accurately.',
      'Interpret tempo terms and metronome marks.',
      'Shape phrases with slurs and dynamics.',
      'Execute basic ornaments.',
      'Follow repeats, D.C., D.S., and coda.',
    ],
    weeklyRhythm: [
      { day: 'Monday', focus: 'New meter or rhythm concept' },
      { day: 'Tuesday', focus: 'Clapping and counting drills' },
      { day: 'Wednesday', focus: 'Reading and articulation' },
      { day: 'Thursday', focus: 'Phrasing and ornaments' },
      { day: 'Friday', focus: 'Full-piece navigation' },
      { day: 'Saturday', focus: 'Performance run-through' },
      { day: 'Sunday', focus: 'Recording and review' },
    ],
  },
  {
    stageNumber: 5,
    id: 'piano_stage_5',
    name: 'Stage 5 – Harmony and Accompaniment',
    subtitle: 'Diatonic Roman numerals, ii–V–I, voice leading, secondary dominants, modulation, borrowed chords, and arranging.',
    lessonRange: [41, 50],
    icon: '🌾',
    accentColor: '#DE85B9',
    bossTitle: 'Stage 5 Assessment: Arranging a Song',
    bossSkill: 'Functional Harmony, Smooth Voice Leading & Complete Arrangement',
    notationChecklist: [
      'Label diatonic chords with Roman numerals.',
      'Play ii–V–I in several keys.',
      'Connect chords with smooth voice leading.',
      'Use a secondary dominant and a borrowed chord.',
      'Modulate between two related keys.',
      'Read and choose voicings and accompaniment patterns.',
    ],
    weeklyRhythm: [
      { day: 'Monday', focus: 'New harmonic concept' },
      { day: 'Tuesday', focus: 'Roman numeral analysis' },
      { day: 'Wednesday', focus: 'Chord voicings' },
      { day: 'Thursday', focus: 'Voice leading and progressions' },
      { day: 'Friday', focus: 'Accompaniment patterns' },
      { day: 'Saturday', focus: 'Arrangement work' },
      { day: 'Sunday', focus: 'Performance and recording' },
    ],
  },
  {
    stageNumber: 6,
    id: 'piano_stage_6',
    name: 'Stage 6 – Intermediate Repertoire and Independence',
    subtitle: 'Bach inventions, sonatina form, half-pedalling, sight-reading, memorisation, polyphony, octaves, and improvisation.',
    lessonRange: [51, 60],
    icon: '👑',
    accentColor: '#F68586',
    bossTitle: 'Stage 6 Assessment: Intermediate Recital',
    bossSkill: 'Polyphonic Independence, Memory & Intermediate Recital',
    notationChecklist: [
      'Follow two or three independent voices in a score.',
      'Identify sonata-form sections.',
      'Read and apply advanced pedal marks.',
      'Sight-read a new piece without stopping.',
      'Memorise using structure and starting points.',
      'Balance voices and play octaves and chords cleanly.',
    ],
    weeklyRhythm: [
      { day: 'Monday', focus: 'New repertoire section' },
      { day: 'Tuesday', focus: 'Hands separate and polyphony' },
      { day: 'Wednesday', focus: 'Technique: scales, octaves, chords' },
      { day: 'Thursday', focus: 'Memory and starting points' },
      { day: 'Friday', focus: 'Sight-reading' },
      { day: 'Saturday', focus: 'Full run-through' },
      { day: 'Sunday', focus: 'Recording and review' },
    ],
  },
  {
    stageNumber: 7,
    id: 'piano_stage_7',
    name: 'Stage 7 – Jazz, Harmony and Advanced Chords',
    subtitle: 'Extended & altered chords, tritone substitution, modal interchange, reharmonisation, upper structures, quartal voicings, and soloing.',
    lessonRange: [61, 70],
    icon: '🎷',
    accentColor: '#6792E0',
    bossTitle: 'Stage 7 Assessment: Improvising Over Changes',
    bossSkill: 'Extended Voicings, Lead Sheets, Transcription & Guide-Tone Soloing',
    notationChecklist: [
      'Read and build extended and altered chords.',
      'Apply tritone substitution and modal interchange.',
      'Reharmonise a melody while keeping it intact.',
      'Use upper-structure and quartal voicings.',
      'Read a lead sheet and follow its form.',
      'Transcribe by ear and improvise over changes.',
    ],
    weeklyRhythm: [
      { day: 'Monday', focus: 'New chord type' },
      { day: 'Tuesday', focus: 'Voicings and comping' },
      { day: 'Wednesday', focus: 'Lead-sheet repertoire' },
      { day: 'Thursday', focus: 'Transcription' },
      { day: 'Friday', focus: 'Improvisation over changes' },
      { day: 'Saturday', focus: 'Reharmonisation or arranging' },
      { day: 'Sunday', focus: 'Recording and review' },
    ],
  },
  {
    stageNumber: 8,
    id: 'piano_stage_8',
    name: 'Stage 8 – Advanced Technique and Repertoire',
    subtitle: 'Octave velocity, leaps, advanced ornaments, polyrhythm, expressive pedalling, Classical sonata, Chopin étude, Debussy/Ravel, and contemporary scores.',
    lessonRange: [71, 80],
    icon: '🎼',
    accentColor: '#886196',
    bossTitle: 'Stage 8 Assessment: Advanced Recital',
    bossSkill: 'Virtuosic Control, Polyrhythms & Multi-Period Programme',
    notationChecklist: [
      'Read octave passages and remote ledger lines.',
      'Execute ornaments in period style.',
      'Count and play polyrhythms.',
      'Use advanced pedalling for colour.',
      'Follow complex and contemporary notation.',
    ],
    weeklyRhythm: [
      { day: 'Monday', focus: 'Technical drill of the week' },
      { day: 'Tuesday', focus: 'Repertoire, hands separate' },
      { day: 'Wednesday', focus: 'Polyrhythm and coordination' },
      { day: 'Thursday', focus: 'Interpretation and pedal' },
      { day: 'Friday', focus: 'Run-through' },
      { day: 'Saturday', focus: 'Recording and review' },
      { day: 'Sunday', focus: 'Rest or listening' },
    ],
  },
  {
    stageNumber: 9,
    id: 'piano_stage_9',
    name: 'Stage 9 – Professional Skills and Collaboration',
    subtitle: 'Multi-stave score reading, collaborative piano, conducting, transposition, advanced sight-reading, chamber music, recording, teaching, and portfolio.',
    lessonRange: [81, 90],
    icon: '🎭',
    accentColor: '#DE85B9',
    bossTitle: 'Stage 9 Assessment: Professional Portfolio',
    bossSkill: 'Score Reading, Transposition, Ensemble Collaboration & Portfolio',
    notationChecklist: [
      'Read multi-stave scores and C clefs.',
      'Follow vocal and instrumental parts.',
      'Transpose at sight.',
      'Sight-read above your current level.',
      'Read and use parts in ensemble playing.',
    ],
    weeklyRhythm: [
      { day: 'Monday', focus: 'Score reading' },
      { day: 'Tuesday', focus: 'Collaboration or chamber music' },
      { day: 'Wednesday', focus: 'Transposition and sight-reading' },
      { day: 'Thursday', focus: 'Recording' },
      { day: 'Friday', focus: 'Teaching or business work' },
      { day: 'Saturday', focus: 'Portfolio and review' },
      { day: 'Sunday', focus: 'Listening and rest' },
    ],
  },
  {
    stageNumber: 10,
    id: 'piano_stage_10',
    name: 'Stage 10 – Interpretation and Professional Launch',
    subtitle: 'Personal interpretation, historical style, genre fluency, structured improvisation, composition, arranging, media music, programming, demo, and launch.',
    lessonRange: [91, 100],
    icon: '🏆',
    accentColor: '#F9C30C',
    bossTitle: 'Stage 10 Assessment: Professional Launch (VIBEX – PIANO MASTERY)',
    bossSkill: 'Independent Artistry, Composition, Arranging & Concert Launch',
    notationChecklist: [
      'Interpret a score with your own reasoned choices.',
      'Apply period style appropriately.',
      'Move between genres using correct notation conventions.',
      'Compose and arrange in full notation.',
      'Prepare scores for recording and media work.',
    ],
    weeklyRhythm: [
      { day: 'Monday', focus: 'Interpretation and analysis' },
      { day: 'Tuesday', focus: 'Composition or arranging' },
      { day: 'Wednesday', focus: 'Recording and production' },
      { day: 'Thursday', focus: 'Repertoire and programming' },
      { day: 'Friday', focus: 'Improvisation and style work' },
      { day: 'Saturday', focus: 'Performance or collaboration' },
      { day: 'Sunday', focus: 'Planning and listening' },
    ],
  },
];
