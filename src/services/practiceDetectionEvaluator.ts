/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Practice Studio Detection Evaluator
 *
 * Pure signal-processing & feedback helpers for real-time microphone audio
 * and optional camera-based technique analysis.
 * Never fabricates accuracy scores or accepts low-confidence / noisy frames.
 */

import { InstrumentType } from '../types/vibex';
import { VisionAnalysisResult } from '../types/vision';

export const AUDIO_RMS_NOISE_GATE = 0.015;
export const AUDIO_CLARITY_THRESHOLD = 0.85;
export const MIN_INSTRUMENT_FREQ_HZ = 65;
export const MAX_INSTRUMENT_FREQ_HZ = 1500;

export interface AudioFrameInput {
  rms: number;
  detectedFreq: number | null;
  clarity: number;
  detectedNoteName: string | null;
  centsDeviation: number;
  expectedNoteNames: string[];
  stepElapsedMs: number;
}

export interface AudioEvaluationResult {
  accepted: boolean;
  reason?: 'noise_gated' | 'low_confidence' | 'out_of_range' | 'no_target';
  status?: 'correct' | 'timing_off' | 'retry';
  message?: string;
  detectedNote?: string;
}

/**
 * Computes Root Mean Square (RMS) energy of a time-domain audio buffer.
 */
export function computeAudioRms(buffer: Float32Array): number {
  if (buffer.length === 0) return 0;
  let sumSq = 0;
  for (let i = 0; i < buffer.length; i++) {
    const s = buffer[i];
    sumSq += s * s;
  }
  return Math.sqrt(sumSq / buffer.length);
}

/**
 * Normalizes a note name to its pitch class (e.g. "C#4" -> "C#", "F#" -> "F#").
 */
export function normalizePitchClass(note: string): string {
  const cleaned = note.trim().replace(/[0-9]/g, '').toUpperCase();
  const enharmonic: Record<string, string> = {
    DB: 'C#',
    EB: 'D#',
    GB: 'F#',
    AB: 'G#',
    BB: 'A#',
  };
  return enharmonic[cleaned] || cleaned;
}

/**
 * Evaluates a single detected audio pitch frame against expected target note(s).
 * Applies RMS noise gating, YIN/MPM confidence threshold, and honest pitch/timing comparison.
 */
export function evaluateAudioDetectionFrame(
  input: AudioFrameInput
): AudioEvaluationResult {
  if (input.rms < AUDIO_RMS_NOISE_GATE) {
    return { accepted: false, reason: 'noise_gated' };
  }

  if (
    !input.detectedFreq ||
    input.detectedFreq < MIN_INSTRUMENT_FREQ_HZ ||
    input.detectedFreq > MAX_INSTRUMENT_FREQ_HZ
  ) {
    return { accepted: false, reason: 'out_of_range' };
  }

  if (input.clarity < AUDIO_CLARITY_THRESHOLD || !input.detectedNoteName) {
    return { accepted: false, reason: 'low_confidence' };
  }

  if (input.expectedNoteNames.length === 0) {
    return { accepted: false, reason: 'no_target' };
  }

  const detectedPitchClass = normalizePitchClass(input.detectedNoteName);
  const expectedPitchClasses = input.expectedNoteNames.map(normalizePitchClass);
  const pitchMatched = expectedPitchClasses.includes(detectedPitchClass);

  if (pitchMatched && Math.abs(input.centsDeviation) <= 35) {
    if (input.stepElapsedMs > 750) {
      return {
        accepted: true,
        status: 'timing_off',
        message: 'Timing is slightly off.',
        detectedNote: input.detectedNoteName,
      };
    }
    return {
      accepted: true,
      status: 'correct',
      message: `Correct note (${input.detectedNoteName}).`,
      detectedNote: input.detectedNoteName,
    };
  }

  return {
    accepted: true,
    status: 'retry',
    message: `Try the note again (heard ${input.detectedNoteName}).`,
    detectedNote: input.detectedNoteName,
  };
}

/**
 * Extracts concise, honest technique feedback from a real VisionAnalysisResult.
 * Never fabricates posture scores or claims invisible details.
 */
export function formatConciseVisionFeedback(
  instrument: InstrumentType,
  analysis: VisionAnalysisResult
): { status: 'good' | 'adjust' | 'neutral'; message: string } | null {
  if (analysis.status === 'occluded') {
    return {
      status: 'neutral',
      message: 'Keep hands and posture visible in frame.',
    };
  }

  if (analysis.status === 'low_confidence') {
    return {
      status: 'neutral',
      message: 'Improve lighting for clearer hand tracking.',
    };
  }

  if (analysis.status !== 'tracking') {
    return null;
  }

  if (analysis.violations.length === 0) {
    if (instrument === 'violin') {
      return { status: 'good', message: 'Posture steady — keep bow movement smooth.' };
    }
    if (instrument === 'bansuri') {
      return { status: 'good', message: 'Good flute angle and relaxed hand posture.' };
    }
    if (instrument === 'keyboard') {
      return { status: 'good', message: 'Wrists level and fingers curved nicely.' };
    }
    return { status: 'good', message: 'Hand posture and wrist alignment look steady.' };
  }

  const top = analysis.violations[0];
  switch (top.id) {
    case 'guitar_wrist_collapse':
    case 'guitar_flat_fingers':
      return { status: 'adjust', message: 'Adjust your finger position and relax wrist.' };
    case 'keyboard_dropped_wrist':
    case 'keyboard_flat_fingers':
      return { status: 'adjust', message: 'Lift wrist slightly and curve your fingers.' };
    case 'violin_scroll_drop':
    case 'violin_waiters_tray_wrist':
      return { status: 'adjust', message: 'Keep your bow movement steady and lift scroll.' };
    case 'bansuri_arm_extension':
    case 'bansuri_curled_fingers':
      return { status: 'adjust', message: 'Cover the hole completely with relaxed finger pads.' };
    default:
      return { status: 'adjust', message: top.correction };
  }
}
