/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Violin Valley — 40-Lesson Continuous 4-Stage Adventure Kingdom
 * Driven directly from VIOLIN_CURRICULUM_40 (source: violin_lessons_1_40.pdf).
 */

import { KingdomLesson, MusicalKingdomConfig } from '../../types/kingdomAdventure';
import {
  VIOLIN_CURRICULUM_40,
  VIOLIN_DAILY_PRACTICE_GUIDE,
  VIOLIN_FINAL_ACHIEVEMENT,
  getViolinStageForLesson,
} from '../violinCurriculum40';

export interface LessonPedagogyBlock {
  learningObjective: string;
  stepByStepExplanation: string[];
  instrumentDemonstration: string;
  practicalExercise: string;
  commonMistakesAndCorrections: { mistake: string; correction: string }[];
  guidedPractice: string;
  independentPractice: string;
  shortAssessment: string;
  completionCriteria: string;
  mediaStatus?: 'video_available' | 'interactive_synth_demo' | 'pending_video';
  videoUrl?: string;
}

type EnrichedKingdomLesson = KingdomLesson & {
  actNumber: 1 | 2 | 3;
  stageNumber: 1 | 2 | 3 | 4;
  actName:
    | 'Stage 1 · Beginner Foundations'
    | 'Stage 2 · Intermediate Technique'
    | 'Stage 3 · Advanced Technique'
    | 'Stage 4 · Professional Preparation';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedTime: string;
  notationTrack: string;
  earTrack: string;
  exercises: string[];
  passTest: string;
  pedagogy: LessonPedagogyBlock;
};

const REGION_DEFS = [
  {
    regionNumber: 1,
    id: 'violin_region_1',
    name: 'Alpine Posture Glade',
    subtitle: 'Stage 1 · Beginner Foundations (Lessons 1–4)',
    description:
      'Hold the violin and bow comfortably, tune G-D-A-E, bow straight on the Sound Highway, and read treble staff rhythms.',
    icon: '🎻',
    accentColor: '#78C681',
    bossTitle: 'Treble Staff & Rhythm Foundation Check',
    bossSkill: 'Balanced Hold, Parallel Straight Bowing & 4/4 Rhythm Reading',
    targetY: 5600,
    lessonIds: ['vv_01', 'vv_02', 'vv_03', 'vv_04'],
  },
  {
    regionNumber: 2,
    id: 'violin_region_2',
    name: 'First Position Pines',
    subtitle: 'Stage 1 · Beginner Foundations (Lessons 5–8)',
    description:
      'Place fingers 1–2–3 cleanly, play your first D major scale, cross strings smoothly in detache, and connect slurs.',
    icon: '🌲',
    accentColor: '#78C681',
    bossTitle: 'Legato & Slur Flow Milestone',
    bossSkill: 'D Major Scale Intonation, Clean String Crossings & Smooth Slurs',
    targetY: 5020,
    lessonIds: ['vv_05', 'vv_06', 'vv_07', 'vv_08'],
  },
  {
    regionNumber: 3,
    id: 'violin_region_3',
    name: 'Shifting Cascades',
    subtitle: 'Stages 1–2 · First Piece & Third Position (Lessons 9–12)',
    description:
      'Master staccato rhythms, perform your first complete piece, discover third position, and shift cleanly 1st to 3rd.',
    icon: '💧',
    accentColor: '#5A9AD6',
    bossTitle: 'First-to-Third Shifting Bridge',
    bossSkill: 'First Complete Piece & Clean Guide-Finger Shifting',
    targetY: 4440,
    lessonIds: ['vv_09', 'vv_10', 'vv_11', 'vv_12'],
  },
  {
    regionNumber: 4,
    id: 'violin_region_4',
    name: 'Cantabile Bow Bridges',
    subtitle: 'Stage 2 · Intermediate Technique (Lessons 13–16)',
    description:
      'Develop warm vibrato, resonant double stops, crisp martele bites, and light off-the-string spiccato bounces.',
    icon: '🌊',
    accentColor: '#5A9AD6',
    bossTitle: 'Spiccato & Expressive Bow Control Check',
    bossSkill: 'Controlled Vibrato, Pure Double Stops, Martele & Spiccato',
    targetY: 3860,
    lessonIds: ['vv_13', 'vv_14', 'vv_15', 'vv_16'],
  },
  {
    regionNumber: 5,
    id: 'violin_region_5',
    name: 'Harmonic Mist Terrace',
    subtitle: 'Stage 2 · Intermediate Mastery (Lessons 17–20)',
    description:
      'Unlock rapid sautille rebound, bell-like harmonics, two-octave scales & arpeggios, and your intermediate recital.',
    icon: '✨',
    accentColor: '#5A9AD6',
    bossTitle: 'Intermediate Soloist Performance Review',
    bossSkill: 'Two-Octave Shifting, Sautille, Tone Color & Intermediate Repertoire',
    targetY: 3280,
    lessonIds: ['vv_17', 'vv_18', 'vv_19', 'vv_20'],
  },
  {
    regionNumber: 6,
    id: 'violin_region_6',
    name: 'Upper Position Ridge',
    subtitle: 'Stage 3 · Advanced Technique (Lessons 21–24)',
    description:
      'Conquer second, fourth, and fifth positions alongside virtuoso ricochet throws and finger-initiated colle.',
    icon: '🏔️',
    accentColor: '#F4607B',
    bossTitle: 'Articulated Bowing & High Position Check',
    bossSkill: '2nd/4th/5th Positions, Ricochet Bounces & Crisp Colle',
    targetY: 2700,
    lessonIds: ['vv_21', 'vv_22', 'vv_23', 'vv_24'],
  },
  {
    regionNumber: 7,
    id: 'violin_region_7',
    name: 'Polyphony Spire',
    subtitle: 'Stage 3 · Advanced Technique (Lessons 25–28)',
    description:
      'Shimmer through Baroque bariolage, advanced double-stop scales, three-octave scales, and crisp trills.',
    icon: '🎼',
    accentColor: '#F4607B',
    bossTitle: 'Three-Octave & Ornamentation Virtuoso',
    bossSkill: 'Bariolage, Double-Stop Scales, Three-Octave Intonation & Trills',
    targetY: 2120,
    lessonIds: ['vv_25', 'vv_26', 'vv_27', 'vv_28'],
  },
  {
    regionNumber: 8,
    id: 'violin_region_8',
    name: 'Virtuoso Bow Gallery',
    subtitle: 'Stages 3–4 · Expression & Staccato Runs (Lessons 29–32)',
    description:
      'Sculpt pp-to-ff phrasing, perform an advanced recital piece, and master up-bow and flying staccato.',
    icon: '🌟',
    accentColor: '#F4607B',
    bossTitle: 'Flying Staccato & Concert Phrasing Check',
    bossSkill: 'Dynamic Shaping, Up-Bow Staccato & Airy Flying Staccato',
    targetY: 1540,
    lessonIds: ['vv_29', 'vv_30', 'vv_31', 'vv_32'],
  },
  {
    regionNumber: 9,
    id: 'violin_region_9',
    name: 'High Summit Sanctuary',
    subtitle: 'Stage 4 · Professional Preparation (Lessons 33–36)',
    description:
      'Master left-hand pizzicato, extended tenths, sixth and seventh positions, and crystalline artificial harmonics.',
    icon: '💎',
    accentColor: '#F6D781',
    bossTitle: 'Artificial Harmonics & High Summit Check',
    bossSkill: 'Left-Hand Pizzicato, Relaxed Tenths, 6th–7th Positions & Artificial Harmonics',
    targetY: 960,
    lessonIds: ['vv_33', 'vv_34', 'vv_35', 'vv_36'],
  },
  {
    regionNumber: 10,
    id: 'violin_region_10',
    name: 'Grand Audition Conservatory',
    subtitle: 'Stage 4 · Professional Preparation (Lessons 37–40)',
    description:
      'Refine Kreutzer & Sevcik etudes, study a full concerto movement, prepare orchestral excerpts, and pass your mock audition.',
    icon: '👑',
    accentColor: '#F6D781',
    bossTitle: VIOLIN_FINAL_ACHIEVEMENT.title,
    bossSkill: 'Complete Audition Programme: Scale, Etude, Concerto Movement & Short Piece',
    targetY: 380,
    lessonIds: ['vv_37', 'vv_38', 'vv_39', 'vv_40'],
  },
];

const STAGE_ACT_NAMES: Record<1 | 2 | 3 | 4, EnrichedKingdomLesson['actName']> = {
  1: 'Stage 1 · Beginner Foundations',
  2: 'Stage 2 · Intermediate Technique',
  3: 'Stage 3 · Advanced Technique',
  4: 'Stage 4 · Professional Preparation',
};

const VIOLIN_LESSONS: EnrichedKingdomLesson[] = VIOLIN_CURRICULUM_40.map((item) => {
  const region =
    REGION_DEFS.find((r) => r.lessonIds.includes(item.id)) || REGION_DEFS[0];
  const stage = getViolinStageForLesson(item.lessonNumber);
  const isBoss = item.lessonNumber % 4 === 0 || item.lessonNumber === 40;
  const isFinalPerformance = item.lessonNumber === 40;
  const difficulty: 'beginner' | 'intermediate' | 'advanced' =
    item.stageNumber === 1
      ? 'beginner'
      : item.stageNumber === 2
      ? 'intermediate'
      : 'advanced';

  const bossTitle = isFinalPerformance
    ? VIOLIN_FINAL_ACHIEVEMENT.title
    : isBoss
    ? region.bossTitle
    : undefined;

  return {
    id: item.id,
    instrument: 'violin',
    kingdomId: 'violin_valley',
    lessonNumber: item.lessonNumber,
    regionNumber: region.regionNumber,
    regionName: region.name,
    title: item.title,
    subtitle: `${stage.shortTitle} · ${item.estimatedTime}`,
    durationMinutes: 25,
    xpReward: item.xpReward,
    isBoss,
    bossTitle,
    isFinalPerformance,
    concept: item.notationTrack,
    mentorDialogue: `${item.goal} ${item.earTrack}`,
    practiceTarget: item.passTest,
    targetBpm: item.targetBpm,
    passingAccuracy: item.stageNumber <= 2 ? 82 : 86,
    actNumber: (item.stageNumber === 4 ? 3 : item.stageNumber) as 1 | 2 | 3,
    stageNumber: item.stageNumber,
    actName: STAGE_ACT_NAMES[item.stageNumber],
    difficulty,
    estimatedTime: item.estimatedTime,
    notationTrack: item.notationTrack,
    earTrack: item.earTrack,
    exercises: [...item.exercises],
    passTest: item.passTest,
    pedagogy: {
      learningObjective: item.goal,
      stepByStepExplanation: [...item.exercises],
      instrumentDemonstration: item.notationTrack,
      practicalExercise: item.earTrack,
      commonMistakesAndCorrections: item.commonMistakes,
      guidedPractice: VIOLIN_DAILY_PRACTICE_GUIDE.summary,
      independentPractice: `Estimated study pace: ${item.estimatedTime}. ${VIOLIN_DAILY_PRACTICE_GUIDE.totalMinutes}.`,
      shortAssessment: item.passTest,
      completionCriteria: `Complete all 4 core exercises and pass: ${item.passTest}`,
      mediaStatus: 'interactive_synth_demo',
    },
  };
});

// Deterministic S-curve node coordinates for all 40 lessons (Lesson 1 at bottom -> Lesson 40 at summit)
const VIOLIN_NODE_COORDINATES: Record<number, { x: number; y: number }> = {};
for (let i = 1; i <= VIOLIN_LESSONS.length; i++) {
  const idx = i - 1;
  const xNorm =
    0.5 +
    Math.sin(idx * 0.75 + 1.15) * 0.22 +
    Math.cos(idx * 0.26 - 0.8) * 0.06;
  const x = Math.round(Math.max(220, Math.min(780, xNorm * 1000)));
  const y = Math.round(5850 - idx * 144);
  VIOLIN_NODE_COORDINATES[i] = { x, y };
}

export const VIOLIN_VALLEY_CONFIG: MusicalKingdomConfig = {
  id: 'violin_valley',
  instrument: 'violin',
  name: 'Violin Valley',
  tagline: 'The Twilight Alpine Valley',
  subtitle:
    'A complete 40-lesson journey across 4 stages — from holding the violin and tuning open strings to shifting, vibrato, spiccato, harmonics, Kreutzer etudes, concerto study, and mock audition preparation.',
  mentor: 'echo',
  mentorName: 'Echo',
  mentorTitle: 'Violin AI Mentor',
  nodeStyle: {
    shape: 'violin_fhole',
    accentBorder: '#FDCFEA',
    numberColor: '#FFFFFF',
    decorSymbol: '🎻',
  },
  palette: {
    primary: '#8A70C7', // Lavender
    secondary: '#E687B1', // Rose pink
    accent: '#FDCFEA', // Light pink
    dark: '#3A3472', // Dark indigo
    light: '#B368A9', // Mauve
    highlight: '#3B4029', // Deep olive
    pathColor: '#FDCFEA',
    streamColor: '#8A70C7',
    groundColors: ['#3A3472', '#2c2759', '#1e1a40'],
    officialHexes: {
      deepOlive: '#3B4029',
      darkIndigo: '#3A3472',
      lavender: '#8A70C7',
      mauve: '#B368A9',
      rosePink: '#E687B1',
      lightPink: '#FDCFEA',
    },
  },
  regions: REGION_DEFS,
  lessons: VIOLIN_LESSONS,
  nodeCoordinates: VIOLIN_NODE_COORDINATES,
};
