/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { InstrumentType } from './vibex';

export type ChordQuality =
  | 'maj'
  | 'min'
  | 'dim'
  | 'aug'
  | 'sus2'
  | 'sus4'
  | '7'
  | 'maj7'
  | 'min7'
  | '5';

export interface ChordCandidate {
  root: string; // e.g. "C", "F#"
  quality: ChordQuality;
  displayName: string; // e.g. "C Maj", "A min7", "G7", "D sus4"
  confidence: number; // 0 to 1
  notes: string[]; // e.g. ["C", "E", "G"]
  pitchClasses: number[]; // 0 to 11
}

export interface ChromagramResult {
  bins: Float32Array; // 12-element normalized array (0=C, 1=C#, ..., 11=B)
  dominantPitchClass: number; // 0 to 11
  totalEnergy: number;
  noiseFloor: number;
  isVoiced: boolean;
}

export type SwaraType = 'achala' | 'shuddha' | 'komal' | 'tivra';
export type SaptakOctave = 'mandra' | 'madhya' | 'taar';

export interface ShrutiDefinition {
  index: number; // 1 to 22
  name: string; // e.g. "Kshobhini", "Tivra", "Chandovati", "Marjani"
  swaraKey: string; // e.g. "Sa", "komal Re", "shuddha Re", "tivra Ma", "Pa"
  ratio: [number, number]; // Just intonation ratio e.g. [1, 1], [9, 8], [3, 2]
  ratioDecimal: number;
  centsFromSa: number;
}

export interface SwaraDetectionResult {
  swaraName: string; // e.g. "Sa", "re", "Re", "ga", "Ga", "ma", "Ma", "Pa", "dha", "Dha", "ni", "Ni"
  swaraFullTitle: string; // e.g. "Shuddha Gandhar", "Tivra Madhyam", "Komal Rishabh"
  swaraType: SwaraType;
  saptak: SaptakOctave; // Lower (Mandra), Middle (Madhya), Higher (Taar)
  exactFrequency: number;
  targetFrequency: number;
  centsDeviation: number; // Deviation from the just-intonation Swara target
  shruti: ShrutiDefinition;
  tonicFrequency: number;
  tonicName: string;
}

export interface GuitarStringTuning {
  stringNumber: number; // 1 (High E) to 6 (Low E)
  targetNote: string; // e.g. "E2", "A2", "D3", "G3", "B3", "E4"
  targetFrequency: number;
  detectedFrequency: number | null;
  centsDeviation: number;
  isInTune: boolean; // within +/- 5 cents
  tuningAdvice: string;
}

export interface VibratoAnalysis {
  hasVibrato: boolean;
  rateHz: number; // Typical violin/voice vibrato is 4.5 - 7.5 Hz
  depthCents: number; // Extent of pitch oscillation (e.g. +/- 15 to 40 cents)
  stabilityScore: number; // 0 to 100
}

export interface BansuriBreathAnalysis {
  stabilityScore: number; // 0 to 100
  pitchJitterCents: number;
  breathTurbulenceRatio: number; // High frequency air turbulence vs harmonic resonance
  octaveClarity: number; // Energy distribution between fundamental and upper octaves
}

export interface ComprehensiveAudioAnalysis {
  timestampMs: number;
  isVoiced: boolean;
  rmsAmplitude: number;
  fundamentalFrequency: number | null;
  centsDeviation: number;
  noteName: string | null;
  chromagram: ChromagramResult;
  detectedChord: ChordCandidate | null;
  swara: SwaraDetectionResult | null;
  instrumentSpecific: {
    guitarTuning?: GuitarStringTuning[];
    strummingBpm?: number;
    violinVibrato?: VibratoAnalysis;
    bansuriBreath?: BansuriBreathAnalysis;
  };
}
