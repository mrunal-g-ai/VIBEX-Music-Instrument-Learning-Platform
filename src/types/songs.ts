/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { InstrumentType } from './vibex';

export type SongLearningMode = 'learn' | 'practice' | 'performance';

export type NoteFeedbackState = 'correct' | 'timing_warn' | 'missed' | 'upcoming';

export interface ArrangementNote {
  pitch: string;
  noteName: string;
  octave: number;
  midi: number;
  freq: number;
  startTimeSec: number;
  durationSec: number;
  section: string;
  articulation?: string;
  velocity?: number;
  chord?: string | null;
  // Guitar-specific
  stringNumber?: number; // 1=High E (top), 2=B, 3=G, 4=D, 5=A, 6=Low E (bottom)
  fret?: number;
  finger?: number;
  // Piano-specific
  hand?: 'RH' | 'LH';
  lyric?: string;
  isRest?: boolean;
  // Violin-specific
  stringName?: 'G3' | 'D4' | 'A4' | 'E5';
  bowDirection?: 'down' | 'up';
  // Bansuri-specific
  swara?: string;
  holes?: number[]; // 6 values: 1=closed, 0.5=half, 0=open
  breathIntensity?: 'soft' | 'medium' | 'strong';
}

export interface SongSectionData {
  order: number;
  name: string;
  startTimeSec: number;
  endTimeSec: number;
  chords: string[];
  description?: string;
  noteCount?: number;
}

export interface SongArrangement {
  id?: number;
  instrument_slug: InstrumentType;
  instrument: string; // 'piano' | 'guitar' | 'violin' | 'bansuri'
  difficulty: string;
  tempo_bpm: number;
  time_signature: string;
  musical_key: string;
  tuning: string[];
  chords: string[];
  strumming_pattern?: string | null;
  playback_source: 'arrangement_synth' | 'licensed_audio';
  is_playable: boolean;
  versionId?: string;
  versionLabel?: string;
  notation_source?: string;
  sargamLines?: string[];
  sections: SongSectionData[];
  notes: ArrangementNote[];
}

export interface SongLearningProgressRecord {
  song_id?: string | number;
  instrument_slug: InstrumentType | string;
  last_mode: SongLearningMode;
  completed_sections: string[];
  current_section_name?: string | null;
  current_time_sec: number;
  best_accuracy: number;
  attempts: number;
  last_played_at?: string | null;
}

export interface SongPerformanceSummary {
  id?: number;
  song_id?: string | number;
  instrument_slug: InstrumentType | string;
  mode: SongLearningMode;
  section_name?: string | null;
  accuracy_pct: number;
  correct_notes: number;
  timing_issues: number;
  missed_notes: number;
  duration_seconds: number;
  used_microphone: boolean;
  has_real_input?: boolean;
  created_at?: string;
}

export interface SongRecord {
  id: string;
  backendId?: number;
  slug: string;
  title: string;
  artist: string;
  instrument: InstrumentType;
  instrumentLabel: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  category: string;
  mood: string;
  bpm: number;
  timeSignature: string;
  musicalKey: string;
  featured: boolean;
  description: string;
  hasLicensedRecording: boolean;
  isPlayable: boolean;
  availableInstruments: InstrumentType[];
  durationSeconds: number;
  guitarDurationSeconds?: number;
  audioUrl?: string | null;
  artworkUrl?: string | null;
  gradient: string;
  emoji: string;
  stars: number;
  isFavorite: boolean;
  // Structured Bansuri & Educational Metadata
  requiredSwaras?: string[];
  taal?: string;
  suggestedLessonMilestone?: number;
  fingeringInstructions?: string;
  authorizedNotationUrl?: string;
  authorizedNotationLabel?: string;
  notationStatus?: 'verified' | 'external_reference' | 'unavailable';
  sargamDisplayLines?: string[];
  notationWarning?: string;
  pianoVersions?: Array<{
    id: string;
    label: string;
    arrangement: SongArrangement;
  }>;
  arrangements?: Partial<Record<InstrumentType, SongArrangement>>;
  learningProgress?: Partial<Record<InstrumentType, SongLearningProgressRecord>>;
  recentPerformances?: SongPerformanceSummary[];
}
