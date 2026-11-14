/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { InstrumentType } from './vibex';

export type MentorPosture = 'sitting_upright' | 'relaxed' | 'focused' | 'demonstrating';

export type GuitarMentorAction =
  | 'explain'
  | 'hold_posture'
  | 'pick_string'
  | 'strum_down'
  | 'strum_up'
  | 'fret_note';

export type PianoMentorAction =
  | 'explain'
  | 'hand_posture_demo'
  | 'press_key'
  | 'press_chord'
  | 'scale_run';

export type ViolinMentorAction =
  | 'explain'
  | 'hold_posture'
  | 'bow_down'
  | 'bow_up'
  | 'finger_press';

export type BansuriMentorAction =
  | 'explain'
  | 'embouchure_guide'
  | 'blow_soft'
  | 'blow_medium'
  | 'finger_transition';

export type AnyMentorAction =
  | GuitarMentorAction
  | PianoMentorAction
  | ViolinMentorAction
  | BansuriMentorAction;

export interface ProceduralCue {
  id: string;
  time: number; // Start time in seconds
  duration: number; // Duration of this cue in seconds
  title: string;
  dialogue: string;
  mentorPosture: MentorPosture;
  mentorAction: AnyMentorAction;
  
  // Instrument visual state during this cue
  instrumentState: {
    guitarFrets?: Array<{ string: number; fret: number; finger?: number }>;
    strumDirection?: 'down' | 'up' | 'none';
    
    pianoKeys?: string[]; // e.g. ['C4', 'E4', 'G4']
    pianoFingers?: Record<string, number>; // e.g. { 'C4': 1, 'E4': 3, 'G4': 5 }
    
    violinString?: 'G' | 'D' | 'A' | 'E';
    violinBowPos?: number; // 0.0 (frog) to 1.0 (tip)
    violinBowDirection?: 'down' | 'up';
    violinFinger?: number; // 0 to 4
    
    bansuriSwara?: string; // 'Sa', 'Re', etc.
    bansuriHoles?: boolean[]; // 6 holes [true, true, true, false, false, false]
    breathIntensity?: number; // 0.0 to 1.0
  };

  // Audio synthesis triggers for this cue
  audioAction?: {
    notes: Array<{
      freq: number;
      durationMs: number;
      delayMs?: number;
      label?: string;
    }>;
  };

  // Synchronized notation highlight
  notationHighlight?: {
    symbol: string;
    label: string;
    tabFret?: string;
    swara?: string;
    finger?: number;
  };

  // Optional interactive practice checkpoint
  interactiveCheckpoint?: {
    prompt: string;
    targetNote?: string;
    targetFrequency?: number;
    targetChord?: string;
    guidanceTip: string;
    toleranceCents?: number;
  };
}

export interface ProceduralLessonScript {
  id: string;
  instrument: InstrumentType;
  title: string;
  subtitle: string;
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  durationSeconds: number;
  bpm: number;
  cues: ProceduralCue[];
}
