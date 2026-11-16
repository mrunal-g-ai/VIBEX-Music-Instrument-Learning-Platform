/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type PianoWorldId =
  | 'piano_world_1_garden'
  | 'piano_world_2_forest'
  | 'piano_world_3_mountains'
  | 'piano_world_4_river'
  | 'piano_world_5_meadows'
  | 'piano_world_6_castle';

export type PianoLessonId =
  | 'pk_01' | 'pk_02' | 'pk_03' | 'pk_04'
  | 'pk_05' | 'pk_06' | 'pk_07' | 'pk_08'
  | 'pk_09' | 'pk_10' | 'pk_11' | 'pk_12'
  | 'pk_13' | 'pk_14' | 'pk_15' | 'pk_16'
  | 'pk_17' | 'pk_18' | 'pk_19' | 'pk_20'
  | 'pk_21' | 'pk_22' | 'pk_23' | 'pk_24';

export type PianoLessonStatus = 'locked' | 'unlocked' | 'in_progress' | 'completed';

export interface PianoWorldTheme {
  primary: string;
  secondary: string;
  glow: string;
  pastelBg: string;
  cardGlassBg: string;
  borderColor: string;
  textColor: string;
  badgeBg: string;
  environmentName: string;
}

export interface PianoWorld {
  id: PianoWorldId;
  worldNumber: number;
  name: string;
  subtitle: string;
  description: string;
  icon: string;
  theme: PianoWorldTheme;
  lessonIds: PianoLessonId[];
  bossChallenge: {
    title: string;
    description: string;
    targetSkill: string;
    passingScore: number;
  };
}

export interface PianoTargetNote {
  note: string; // e.g. 'C4', 'E4', 'G4'
  octave: number;
  frequency: number;
  midi: number;
  finger?: number; // 1 to 5 (1=Thumb, 5=Pinky)
  hand?: 'RH' | 'LH' | 'Both';
  durationBeats: number;
  label?: string;
}

export interface PianoPracticeSpec {
  type:
    | 'note_exploration'
    | 'key_identification'
    | 'posture_balance'
    | 'five_finger'
    | 'note_reading'
    | 'rhythm_timing'
    | 'scale'
    | 'chords'
    | 'melody'
    | 'recital';
  targetBpm: number;
  timeSignature: string; // e.g. '4/4'
  targetNotes: PianoTargetNote[];
  passingAccuracy: number; // e.g. 70 for 1 star, 85 for 2 stars, 95 for 3 stars
  guidedSteps: string[];
  independentInstructions: string;
}

export interface PianoVideoScene {
  sceneNumber: number;
  title: string;
  narration: string;
  visualCues: string;
  instructorPose: 'welcome' | 'explaining' | 'playing' | 'pointing' | 'correcting' | 'celebrating';
  activeKeys?: string[];
  activeFingers?: number[];
  generationPrompt: string;
}

export interface PianoAssessmentQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface PianoLesson {
  id: PianoLessonId;
  worldId: PianoWorldId;
  lessonNumber: number;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  xpReward: number;
  isBoss: boolean;
  bossTitle?: string;
  mentorId?: 'vibe' | 'echo'; // Vibe for piano/guitar, Echo for violin/bansuri

  // 1. LEARN SECTION CONTENT
  learningObjectives: string[];
  detailedTheory: string;
  importantConcepts: { term: string; definition: string }[];
  commonMistakes: { mistake: string; reason: string; fix: string }[];
  lessonSummary: string[];
  diagramKeybed: {
    highlightKeys: string[];
    highlightFingers?: { key: string; finger: number; hand: 'RH' | 'LH' }[];
    caption: string;
  };

  // Video storyboard & generation metadata
  videoGenerationStatus: 'awaiting_generation' | 'procedural_interactive' | 'ready_generated';
  videoScenes: PianoVideoScene[];

  // 2. PRACTICE SECTION CONTENT
  practiceSpec: PianoPracticeSpec;

  // 3. KNOWLEDGE ASSESSMENT
  assessmentQuiz: PianoAssessmentQuestion[];
}

export interface PianoUserProgress {
  completedLessons: Record<
    string,
    {
      stars: number; // 1, 2, or 3
      bestAccuracy: number;
      completedAt: string;
      attempts: number;
    }
  >;
  learnCompleted: Record<string, boolean>; // Has viewed teaching section
  totalXp: number;
  streakDays: number;
  currentLessonId: PianoLessonId;
  earnedBadges: { id: string; name: string; icon: string; unlockedAt: string }[];
  lastPracticeDate?: string;
}
