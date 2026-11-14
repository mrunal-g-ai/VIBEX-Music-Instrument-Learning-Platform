/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { InstrumentType } from './vibex';

export type PracticeMapLevelId =
  | 'level_1'
  | 'level_2'
  | 'level_3'
  | 'level_4'
  | 'level_5'
  | 'level_6';

export type PracticeLessonStatus = 'locked' | 'not_started' | 'in_progress' | 'completed';

export interface PracticeMapLevelInfo {
  id: PracticeMapLevelId;
  levelNumber: number;
  name: string;
  subtitle: string;
  focus: string;
  accentColor: string;
  badge: string;
}

export interface PracticeMapDiagram {
  type: 'fretboard' | 'keyboard' | 'fingerboard' | 'bansuri_holes' | 'notation' | 'schematic';
  title: string;
  caption: string;
  svgData?: string;
  asciiDiagram?: string;
  keyElements: string[];
}

export interface PracticeMapStep {
  stepNumber: number;
  title: string;
  instruction: string;
  mechanicalCue: string;
  visualFocus: string;
}

export interface PracticeMapMistake {
  mistake: string;
  rootCause: string;
  visualIndicator: string;
  tactileFix: string;
}

export interface PracticeMapQuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface PracticeMapLesson {
  id: string;
  instrument: InstrumentType;
  level: PracticeMapLevelId;
  chapterId: string;
  chapterTitle: string;
  lessonNumber: string;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  sourceReference: string;

  // 14 Mandatory Educational Sections:
  // 1. Title is above
  // 2. Learning Objectives
  learningObjectives: string[];
  // 3. Prerequisites
  prerequisites: string[];
  // 4. Detailed Theory
  detailedTheory: string;
  // 5. Important Concepts
  importantConcepts: { term: string; definition: string }[];
  // 6. Instrument-Specific Diagrams or Illustrations
  diagram: PracticeMapDiagram;
  // 7. Step-by-Step Instructions
  stepByStepInstructions: PracticeMapStep[];
  // 8. Practical Exercises (Guided & Independent)
  guidedExercise: {
    prompt: string;
    targetTempoBpm: number;
    repetitions: number;
    audioFrequencyHz?: number;
  };
  independentExercise: {
    prompt: string;
    dailyGoalMinutes: number;
    repetitions: number;
    targetBpm?: number;
  };
  // 9 & 10. Common Mistakes & Correction Guidance
  commonMistakes: PracticeMapMistake[];
  // 11. Knowledge Assessment Quiz
  quiz: PracticeMapQuizQuestion[];
  // 12. Lesson Summary
  lessonSummary: {
    keyTakeaways: string[];
    muscleMemoryAnchor: string;
  };
  // 13. Practice Homework
  practiceHomework: {
    dailyDrill: string;
    targetRepetitions: number;
    reviewFrequency: string;
  };
  // 14. Completion Requirements
  completionRequirements: {
    minQuizScorePercent: number;
    practiceVerificationRequired: boolean;
    unlockNextLessonId?: string;
  };

  // Optional future animation integration hooks (Modular, no fake video players)
  animationHooks?: {
    assetId?: string;
    demonstrationType?: 'static' | 'svg_motion' | 'procedural' | 'interactive_canvas';
    cameraAngleDefault?: string;
  };
}

export interface PracticeMapChapter {
  id: string;
  instrument: InstrumentType;
  level: PracticeMapLevelId;
  order: number;
  title: string;
  subtitle: string;
  description: string;
  prerequisites: string[];
  lessons: PracticeMapLesson[];
}

export const PRACTICE_MAP_LEVELS: PracticeMapLevelInfo[] = [
  {
    id: 'level_1',
    levelNumber: 1,
    name: 'Level 1: Absolute Beginner',
    subtitle: 'First Contact, Instrument Anatomy, Posture & Foundations',
    focus: 'Acoustic physics, ergonomic posture, core finger shapes & first melodies',
    accentColor: '#8067FF',
    badge: 'Beginner',
  },
  {
    id: 'level_2',
    levelNumber: 2,
    name: 'Level 2: Foundation',
    subtitle: 'Technique Conditioning, Primary Scales & Chord Transitions',
    focus: 'Scale fingerings, smooth transitions, fingerpicking & lyrical repertoire',
    accentColor: '#54D6C3',
    badge: 'Foundation',
  },
  {
    id: 'level_3',
    levelNumber: 3,
    name: 'Level 3: Elementary',
    subtitle: 'Barre Chords, 2-Octave Scales, Shifting & Notation',
    focus: 'Movable shapes, 3rd position, legato weight transfer & classical pieces',
    accentColor: '#38BDF8',
    badge: 'Elementary',
  },
  {
    id: 'level_4',
    levelNumber: 4,
    name: 'Level 4: Intermediate',
    subtitle: 'Expressive Articulations, Modal Theory & Speed Mechanics',
    focus: 'Bends, vibrato, jazz extensions, gamaks, complex raga bandishes & etudes',
    accentColor: '#F59E0B',
    badge: 'Intermediate',
  },
  {
    id: 'level_5',
    levelNumber: 5,
    name: 'Level 5: Upper Intermediate',
    subtitle: 'Advanced Techniques, Polyrhythms & Chamber Repertoire',
    focus: 'Sweep picking, 3-octave scales, double stops, taans & sonata movements',
    accentColor: '#EC4899',
    badge: 'Upper Int.',
  },
  {
    id: 'level_6',
    levelNumber: 6,
    name: 'Level 6: Advanced',
    subtitle: 'Virtuoso Repertoire, Concert Mastery & Studio Recording',
    focus: 'Concertos, multi-taal layakari, DAW miking, live stamina & graduation recital',
    accentColor: '#A855F7',
    badge: 'Advanced',
  },
];
