/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { InstrumentType } from './vibex';
import { CameraAngle } from './animatedLessonEngine';

export type CurriculumLevelId =
  | 'level_1'
  | 'level_2'
  | 'level_3'
  | 'level_4'
  | 'level_5'
  | 'level_6';

export interface CurriculumLevelMetadata {
  id: CurriculumLevelId;
  name: string;
  focus: string;
  durationEstimate: string;
  outcome: string;
  color: string;
  levelNumber: number;
}

export interface CurriculumChapter {
  id: string;
  instrument: InstrumentType;
  level: CurriculumLevelId;
  title: string;
  subtitle: string;
  description: string;
  estimatedMinutes: number;
  prerequisites: string[];
  lessonsCount: number;
}

export interface StepByStepInstruction {
  stepNumber: number;
  instruction: string;
  mechanicalCue: string;
  visualFocus: string;
}

export interface MusicalNotationDiagram {
  type: 'tab' | 'sheet' | 'sargam' | 'fingerboard_diagram';
  content: string;
  keySignature?: string;
  timeSignature?: string;
  fretOrHoleDiagram?: { stringOrHole: number; position: number; finger: number; label: string }[];
}

export interface AssessmentQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Complete19PointLesson {
  // Identification & Hierarchy
  id: string;
  instrument: InstrumentType;
  level: CurriculumLevelId;
  chapterId: string;
  lessonNumber: string;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  sourceReference: string;

  // 1. Lesson Introduction
  introduction: string;

  // 2. Learning Objectives
  learningObjectives: string[];

  // 3. Prerequisites
  prerequisites: string[];

  // 4. Detailed Theoretical Explanation
  theoreticalExplanation: string;

  // 5. Instrument-Specific Illustrations & Schematics
  illustrations: {
    title: string;
    diagramType: string;
    description: string;
    visualElements: string[];
  };

  // 6. Animated Instructor Demonstration
  animatedDemonstration: {
    mentorAction: 'explain' | 'hold_posture' | 'fret_note' | 'strum_chord' | 'bow_stroke' | 'blow_air';
    suggestedCameraAngle: CameraAngle;
    durationSeconds: number;
    movementVector?: {
      type: 'finger_press' | 'strum_vector' | 'bow_stroke' | 'breath_flow' | 'wrist_rotation';
      label: string;
      color: string;
    };
  };

  // 7. Step-by-Step Practical Demonstration
  stepByStepPractical: StepByStepInstruction[];

  // 8. Musical Notation or Diagrams
  musicalNotation: MusicalNotationDiagram;

  // 9. Reference Audio
  referenceAudio: {
    instrument: InstrumentType;
    frequencies: number[];
    durationMs: number;
    description: string;
  };

  // 10. Guided Practice
  guidedPractice: {
    prompt: string;
    tempoBpm: number;
    repetitions: number;
    visualGuidePrompt: string;
  };

  // 11. Independent Practice Exercise
  independentPractice: {
    dailyGoalMinutes: number;
    targetRepetitions: number;
    instructions: string;
    metronomeTargetBpm: number;
  };

  // 12. Common Mistakes Analysis
  commonMistakes: {
    mistake: string;
    rootCause: string;
    visualIndicator: string;
  }[];

  // 13. Correction Instructions
  correctionInstructions: {
    action: string;
    tactileFix: string;
  }[];

  // 14. AI-Assisted Practice
  aiAssistedPractice: {
    evaluationMode: 'vision_posture' | 'audio_pitch' | 'chord_recognition' | 'microtonal_swara' | 'rhythm_bpm';
    targetMetric: string;
    tolerance: number;
    guidancePrompt: string;
  };

  // 15. Knowledge Assessment (Quiz)
  knowledgeAssessment: AssessmentQuestion[];

  // 16. Practical Performance Assessment
  performanceAssessment: {
    prompt: string;
    expectedResult: string;
    targetNoteOrChord: string;
    targetFrequency?: number;
    passCriteria: string;
  };

  // 17. Lesson Summary
  lessonSummary: {
    keyTakeaways: string[];
    muscleMemoryAnchor: string;
  };

  // 18. Homework & Revision Plan
  homeworkRevision: {
    dailyDrill: string;
    targetRepetitions: number;
    reviewFrequency: string;
  };

  // 19. Completion Criteria
  completionCriteria: {
    minQuizScorePercent: number;
    practicalVerificationRequired: boolean;
    unlockNextLessonId?: string;
  };
}

export const CURRICULUM_LEVELS_METADATA: Record<CurriculumLevelId, CurriculumLevelMetadata> = {
  level_1: {
    id: 'level_1',
    name: 'Level 1: Absolute Beginner',
    focus: 'First Contact, Instrument Anatomy, Posture, Basic Coordination & First Notes',
    durationEstimate: 'Weeks 1–4',
    outcome: 'Play first chords, open strings, basic rhythms and 5+ foundational tunes',
    color: '#8067FF',
    levelNumber: 1,
  },
  level_2: {
    id: 'level_2',
    name: 'Level 2: Foundation',
    focus: 'Fundamental Playing Techniques, Scale Fingerings, Strumming Patterns & Inversions',
    durationEstimate: 'Months 2–4',
    outcome: 'Smooth chord transitions, fingerpicking, 1-octave scales and intermediate songs',
    color: '#54D6C3',
    levelNumber: 2,
  },
  level_3: {
    id: 'level_3',
    name: 'Level 3: Elementary / Early Intermediate',
    focus: 'Barre Chords, 2-Octave Scales, Shifting, Notation Reading & Soloing Foundations',
    durationEstimate: 'Months 5–8',
    outcome: 'Movable barre shapes, 3rd position shifting, expressive vibrato and classical etudes',
    color: '#38BDF8',
    levelNumber: 3,
  },
  level_4: {
    id: 'level_4',
    name: 'Level 4: Intermediate',
    focus: 'Modes, 3-Octave Arpeggios, Advanced Bowing, Multi-Genre Improvisation & Jazz Harmony',
    durationEstimate: 'Months 9–15',
    outcome: 'High-speed runs, modes, complex raga bandishes, full band performance repertoire',
    color: '#F59E0B',
    levelNumber: 4,
  },
  level_5: {
    id: 'level_5',
    name: 'Level 5: Upper Intermediate',
    focus: 'Virtuoso Mechanics, Sweep Picking, Double Stops, Polyrhythms & Microtonal Ornamentation',
    durationEstimate: 'Months 16–24',
    outcome: 'Mastery of styles, 3-octave classical concertos, raga alaap-jod-jhala and studio recording',
    color: '#EC4899',
    levelNumber: 5,
  },
  level_6: {
    id: 'level_6',
    name: 'Level 6: Advanced / Professional',
    focus: 'Concert Performance Mastery, Studio DAW Tracking, Pedagogy, Arranging & Virtuosity',
    durationEstimate: 'Ongoing Professional',
    outcome: 'Professional recital mastery, 2-hour performance stamina, teaching certification',
    color: '#10B981',
    levelNumber: 6,
  },
};
