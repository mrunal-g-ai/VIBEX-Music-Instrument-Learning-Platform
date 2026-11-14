/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { InstrumentType } from './vibex';

export type LessonPedagogyPhase =
  | 'intro'
  | 'instrument_demo'
  | 'posture_guide'
  | 'hand_positioning'
  | 'finger_movement'
  | 'note_chord_demo'
  | 'reference_sound'
  | 'common_mistakes'
  | 'corrective_demo'
  | 'guided_practice';

export type CameraAngle =
  | 'front_full'         // Full view of mentor, posture, and instrument
  | 'closeup_action'     // Close-up on frets, keys, fingerboard, or flute holes
  | 'overhead_hands'     // Top-down / bird's eye view showing finger curvature
  | 'side_posture';      // Side profile showing wrist angle, spine, and elbow

export type LessonImplementationTier =
  | 'fully_implemented_animation'
  | 'rendered_video_asset'
  | 'interactive_3d_demonstration'
  | 'planned_content';

export interface FingerHighlight {
  finger: number; // 0=Thumb, 1=Index, 2=Middle, 3=Ring, 4=Pinky
  hand: 'left' | 'right';
  name: string; // e.g., '1st Finger (Index)'
  color: string; // Hex color code
  targetStringOrKey?: string | number;
  fretOrHole?: number;
  isCurvedKnuckle?: boolean;
}

export interface MovementPath {
  id: string;
  type: 'finger_press' | 'strum_vector' | 'bow_stroke' | 'breath_flow' | 'wrist_rotation';
  from: { x: number; y: number };
  to: { x: number; y: number };
  controlPoint?: { x: number; y: number };
  direction?: 'down' | 'up' | 'in' | 'out';
  label?: string;
  color?: string;
}

export interface MistakeComparison {
  mistakeDescription: string;
  mistakeVisualCue: string;
  cause: string;
  correctiveDescription: string;
  correctiveVisualCue: string;
  correctiveAction: string;
}

export interface PedagogicalStep {
  id: string;
  phase: LessonPedagogyPhase;
  phaseNumber: number; // 1 to 10
  phaseTitle: string;
  dialogue: string;
  durationSeconds: number;
  suggestedCameraAngle: CameraAngle;
  
  // Visual technique elements
  postureDescription?: string;
  wristAngleDegrees?: number;
  fingerHighlights?: FingerHighlight[];
  movementPaths?: MovementPath[];
  
  // Instrument visual state
  instrumentState: {
    activeFrets?: Array<{ string: number; fret: number; finger?: number }>;
    activeKeys?: string[];
    activeViolinString?: 'G' | 'D' | 'A' | 'E';
    activeViolinFinger?: number;
    activeBowDirection?: 'down' | 'up';
    activeBansuriHoles?: boolean[];
    activeSwara?: string;
    breathIntensity?: number;
  };

  // Acoustic reference sound
  referenceSound?: {
    instrument: InstrumentType;
    frequencies: number[];
    durationMs: number;
    description: string;
  };

  // Common Mistakes & Correction (Required for phases 8 & 9)
  mistakeComparison?: MistakeComparison;

  // Guided Practice Checkpoint (Required for phase 10)
  practiceCheckpoint?: {
    prompt: string;
    targetNoteName: string;
    targetFrequency: number;
    toleranceCents: number;
    hint: string;
  };
}

export interface EducationalAnimatedLesson {
  id: string;
  instrument: InstrumentType;
  title: string;
  subtitle: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  durationSeconds: number;
  bpm: number;
  implementationTier: LessonImplementationTier;
  learningObjectives: string[];
  prerequisites: string[];
  steps: PedagogicalStep[];
}
