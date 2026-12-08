/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Practice Studio Detection Evaluator
 *
 * Pure signal-processing & unified exercise comparison helpers for:
 *  - Monophonic YIN pitch detection (Guitar single notes, Piano single notes, Violin, Bansuri)
 *  - Polyphonic FFT chromagram chord detection (Guitar chords, Piano chords)
 *  - MediaPipe biomechanics posture/hand evaluation
 *
 * Never fabricates accuracy scores or accepts low-confidence / noisy frames.
 */

import { InstrumentType } from '../types/vibex';
import { VisionAnalysisResult } from '../types/vision';
import {
  classifyChordFromChromagram,
  extractChromagram,
  PITCH_CLASS_NAMES,
} from './polyphonicChordAnalyzer';
import { PositionAssessment } from './practiceVisionOverlay';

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

export type TimingStatus = 'On time' | 'Early' | 'Late';
export type ComparisonResultLabel =
  | 'Correct'
  | 'Incorrect'
  | 'Missed'
  | 'Unable to detect';

export interface AudioEvaluationResult {
  accepted: boolean;
  reason?: 'noise_gated' | 'low_confidence' | 'out_of_range' | 'no_target';
  status?: 'correct' | 'timing_off' | 'retry';
  resultLabel: ComparisonResultLabel;
  timingStatus?: TimingStatus;
  centsDeviation?: number;
  message?: string;
  detectedNote?: string;
}

export function computeAudioRms(buffer: Float32Array): number {
  if (buffer.length === 0) return 0;
  let sumSq = 0;
  for (let i = 0; i < buffer.length; i++) {
    const s = buffer[i];
    sumSq += s * s;
  }
  return Math.sqrt(sumSq / buffer.length);
}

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

function getPitchClassSemitone(note: string): number {
  const norm = normalizePitchClass(note);
  return PITCH_CLASS_NAMES.indexOf(norm as (typeof PITCH_CLASS_NAMES)[number]);
}

function computeTimingStatus(stepElapsedMs: number): TimingStatus {
  if (stepElapsedMs < 70) return 'Early';
  if (stepElapsedMs > 750) return 'Late';
  return 'On time';
}

/**
 * Evaluates a monophonic detected audio pitch frame against expected target note(s).
 */
export function evaluateAudioDetectionFrame(
  input: AudioFrameInput
): AudioEvaluationResult {
  if (input.rms < AUDIO_RMS_NOISE_GATE) {
    return { accepted: false, reason: 'noise_gated', resultLabel: 'Unable to detect' };
  }

  if (
    !input.detectedFreq ||
    input.detectedFreq < MIN_INSTRUMENT_FREQ_HZ ||
    input.detectedFreq > MAX_INSTRUMENT_FREQ_HZ
  ) {
    return { accepted: false, reason: 'out_of_range', resultLabel: 'Unable to detect' };
  }

  if (input.clarity < AUDIO_CLARITY_THRESHOLD || !input.detectedNoteName) {
    return { accepted: false, reason: 'low_confidence', resultLabel: 'Unable to detect' };
  }

  if (input.expectedNoteNames.length === 0) {
    return { accepted: false, reason: 'no_target', resultLabel: 'Unable to detect' };
  }

  const detectedPitchClass = normalizePitchClass(input.detectedNoteName);
  const expectedPitchClasses = input.expectedNoteNames.map(normalizePitchClass);
  const pitchMatched = expectedPitchClasses.includes(detectedPitchClass);
  const timingStatus = computeTimingStatus(input.stepElapsedMs);

  if (pitchMatched && Math.abs(input.centsDeviation) <= 35) {
    if (timingStatus === 'Late') {
      return {
        accepted: true,
        status: 'timing_off',
        resultLabel: 'Correct',
        timingStatus,
        centsDeviation: input.centsDeviation,
        message: 'Timing is slightly late.',
        detectedNote: input.detectedNoteName,
      };
    }
    return {
      accepted: true,
      status: 'correct',
      resultLabel: 'Correct',
      timingStatus,
      centsDeviation: input.centsDeviation,
      message: `Correct note (${input.detectedNoteName}).`,
      detectedNote: input.detectedNoteName,
    };
  }

  // Pitch direction hint when slightly flat/sharp or adjacent semitone
  let directionHint = `Try the note again (heard ${input.detectedNoteName}).`;
  if (pitchMatched) {
    directionHint =
      input.centsDeviation < 0
        ? 'Play the next note slightly higher.'
        : 'Play the next note slightly lower.';
  } else {
    const detIdx = getPitchClassSemitone(input.detectedNoteName);
    const expIdx = getPitchClassSemitone(input.expectedNoteNames[0]);
    if (detIdx >= 0 && expIdx >= 0) {
      const diff = (expIdx - detIdx + 12) % 12;
      if (diff > 0 && diff <= 5) {
        directionHint = 'Play the next note slightly higher.';
      } else if (diff >= 7) {
        directionHint = 'Play the next note slightly lower.';
      }
    }
  }

  return {
    accepted: true,
    status: 'retry',
    resultLabel: 'Incorrect',
    timingStatus,
    centsDeviation: input.centsDeviation,
    message: directionHint,
    detectedNote: input.detectedNoteName,
  };
}

/**
 * Evaluates polyphonic chord audio (Guitar chords / Piano chords) using FFT chromagram matching.
 */
export function evaluatePolyphonicChordFrame(opts: {
  magnitudes: Float32Array;
  sampleRate: number;
  expectedNoteNames: string[];
  stepElapsedMs: number;
}): AudioEvaluationResult {
  const chroma = extractChromagram(opts.magnitudes, opts.sampleRate);
  if (!chroma.isVoiced || opts.expectedNoteNames.length === 0) {
    return { accepted: false, reason: 'noise_gated', resultLabel: 'Unable to detect' };
  }

  const expectedClasses = Array.from(
    new Set(opts.expectedNoteNames.map(normalizePitchClass))
  );
  const candidate = classifyChordFromChromagram(chroma);

  // Check energy concentration across expected pitch classes
  const matchedClasses = expectedClasses.filter((cls) => {
    const idx = PITCH_CLASS_NAMES.indexOf(cls as (typeof PITCH_CLASS_NAMES)[number]);
    return idx >= 0 && chroma.bins[idx] >= 0.14;
  });

  const coverageRatio = matchedClasses.length / expectedClasses.length;
  const timingStatus = computeTimingStatus(opts.stepElapsedMs);
  const detectedSummary = candidate ? candidate.displayName : matchedClasses.join('+') || 'Chord';

  if (coverageRatio >= 0.66) {
    return {
      accepted: true,
      status: timingStatus === 'Late' ? 'timing_off' : 'correct',
      resultLabel: 'Correct',
      timingStatus,
      message:
        timingStatus === 'Late'
          ? `Chord matched (${detectedSummary}) — timing slightly late.`
          : `Correct chord (${detectedSummary}).`,
      detectedNote: detectedSummary,
    };
  }

  if (!candidate || candidate.confidence < 0.45) {
    return { accepted: false, reason: 'low_confidence', resultLabel: 'Unable to detect' };
  }

  return {
    accepted: true,
    status: 'retry',
    resultLabel: 'Incorrect',
    timingStatus,
    message: `Heard ${candidate.displayName} — check chord fingering.`,
    detectedNote: candidate.displayName,
  };
}

/**
 * Combines audio & vision results without ever marking a note Correct from camera alone,
 * and reports uncertainty when audio and vision disagree.
 */
export function combineAudioAndVisionEvaluation(
  audioEval: AudioEvaluationResult,
  visionPosition: PositionAssessment
): {
  resultLabel: ComparisonResultLabel;
  message: string;
} {
  if (!audioEval.accepted) {
    return {
      resultLabel: 'Unable to detect',
      message:
        visionPosition === 'Needs Adjustment' || visionPosition === 'Incorrect'
          ? 'Adjust posture — play note to verify audio.'
          : 'Listening for note audio...',
    };
  }

  if (
    audioEval.resultLabel === 'Correct' &&
    (visionPosition === 'Needs Adjustment' || visionPosition === 'Incorrect')
  ) {
    return {
      resultLabel: 'Correct',
      message: 'Pitch matched, though camera suggests adjusting posture/hand position.',
    };
  }

  return {
    resultLabel: audioEval.resultLabel,
    message: audioEval.message || '',
  };
}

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
