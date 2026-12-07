/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Guitar Pitch & Chord Evaluation Helpers for Live Microphone Detection
 *
 * Strictly validates single-note pitches (within +-38 cents of expected note
 * and minimum signal clarity/RMS) and polyphonic guitar chords (using chromagram
 * template matching) so wrong notes/chords never falsely advance an exercise.
 */

import {
  classifyChordFromChromagram,
  extractChromagram,
  PITCH_CLASS_NAMES,
} from './polyphonicChordAnalyzer';
import { GuitarChordExercise, GuitarSequenceStep } from '../data/guitarMinimalPracticeExercises';

export interface PitchMatchEvaluation {
  matched: boolean;
  detectedNote: string | null;
  centsOff: number | null;
  clarity: number;
  rms: number;
}

export interface ChordMatchEvaluation {
  matched: boolean;
  detectedChord: string | null;
  confidence: number;
}

export function computeRmsAmplitude(samples: Float32Array): number {
  if (samples.length === 0) return 0;
  let sumSq = 0;
  for (let i = 0; i < samples.length; i++) {
    sumSq += samples[i] * samples[i];
  }
  return Math.sqrt(sumSq / samples.length);
}

/**
 * Compares a detected pitch frequency & clarity against an expected guitar step.
 * Rejects weak background noise (rms < 0.012 or clarity < 0.80) and notes more
 * than 38 cents away from expected frequency. Also prevents false positive triggers
 * from wrong octaves (>= 100 cents away) unless matching pitch-class within +-38c
 * on the exact target octave.
 */
export function evaluateDetectedPitchForStep(
  detectedFreq: number | null,
  clarity: number,
  rms: number,
  expectedStep: Pick<GuitarSequenceStep, 'frequency' | 'midi' | 'noteName'>
): PitchMatchEvaluation {
  if (!detectedFreq || detectedFreq < 65 || detectedFreq > 1500) {
    return { matched: false, detectedNote: null, centsOff: null, clarity, rms };
  }

  const detectedMidiFloat = 69 + 12 * Math.log2(detectedFreq / 440);
  const nearestMidi = Math.round(detectedMidiFloat);
  const pcName = PITCH_CLASS_NAMES[((nearestMidi % 12) + 12) % 12];
  const octave = Math.floor(nearestMidi / 12) - 1;
  const detectedNote = `${pcName}${octave}`;

  // Exact cents relative to expected target frequency
  const centsFromTarget = Math.round(1200 * Math.log2(detectedFreq / expectedStep.frequency));

  if (rms < 0.012 || clarity < 0.8) {
    return {
      matched: false,
      detectedNote,
      centsOff: centsFromTarget,
      clarity,
      rms,
    };
  }

  const matched = Math.abs(centsFromTarget) <= 38;
  return {
    matched,
    detectedNote,
    centsOff: centsFromTarget,
    clarity,
    rms,
  };
}

/**
 * Evaluates FFT linear spectrum bins against a target guitar chord shape.
 * Requires voiced spectrum, matching root & quality, and confidence >= 0.55.
 */
export function evaluateDetectedChordFromBins(
  magnitudes: Float32Array,
  sampleRate: number,
  targetChord: Pick<GuitarChordExercise, 'expectedRoot' | 'expectedQuality'>
): ChordMatchEvaluation {
  const chroma = extractChromagram(magnitudes, sampleRate, 70, 1400, 0.05);
  if (!chroma.isVoiced) {
    return { matched: false, detectedChord: null, confidence: 0 };
  }
  const candidate = classifyChordFromChromagram(chroma, 'guitar');
  if (!candidate) {
    return { matched: false, detectedChord: null, confidence: 0 };
  }

  const matched =
    candidate.root === targetChord.expectedRoot &&
    candidate.quality === targetChord.expectedQuality &&
    candidate.confidence >= 0.55;

  return {
    matched,
    detectedChord: candidate.displayName,
    confidence: candidate.confidence,
  };
}

/** Checks timing alignment when a beat reference interval is active (within 35% of beat). */
export function evaluateBeatTiming(
  hitTimestampMs: number,
  lastBeatTimestampMs: number,
  beatIntervalMs: number
): 'on_time' | 'early' | 'late' {
  if (beatIntervalMs <= 0 || lastBeatTimestampMs <= 0) return 'on_time';
  const elapsed = (hitTimestampMs - lastBeatTimestampMs) % beatIntervalMs;
  const distFromStart = elapsed;
  const distToNext = beatIntervalMs - elapsed;
  const minDist = Math.min(distFromStart, distToNext);
  if (minDist <= beatIntervalMs * 0.35) return 'on_time';
  return distToNext < distFromStart ? 'early' : 'late';
}
