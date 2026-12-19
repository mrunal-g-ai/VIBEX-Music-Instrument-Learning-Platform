/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Continuous Violin Note Recognition & Automatic Progression Engine
 *
 * Pure, deterministic state machine that consumes real microphone audio frames
 * (RMS, YIN pitch + clarity, and optional FFT spectrum for double stops) and
 * smoothly advances through sequential violin notes without manual "Next" clicks.
 */

import { ViolinCurriculumLesson, ViolinNoteEvent } from '../data/violinCurriculum40';

export interface ViolinAudioFrame {
  nowMs: number;
  rms: number;
  frequency: number | null;
  clarity: number;
  /** Optional FFT magnitude spectrum in dB (from AnalyserNode.getFloatFrequencyData) */
  spectrumDb?: Float32Array;
  sampleRate?: number;
  fftSize?: number;
}

export interface ViolinStepSpec {
  id: string;
  note: ViolinNoteEvent | null;
  autoPitchEligible: boolean;
}

export type ViolinRecognitionStatus =
  | 'idle'
  | 'listening'
  | 'holding'
  | 'confirmed'
  | 'incorrect'
  | 'paused'
  | 'completed';

export interface ViolinProgressionState {
  currentStepIdx: number;
  status: ViolinRecognitionStatus;
  /** 0..1 hold progress toward confirming the current sustained note */
  holdProgress: number;
  /** Concise feedback string (only set on real audio input — never fabricated) */
  feedback: string | null;
  /** Last confirmed step index for brief visual confirmation pulse */
  lastConfirmedStepIdx: number | null;
  lastConfirmedAtMs: number;
  paused: boolean;
  isComplete: boolean;
  /** Internal tracking */
  _matchStartMs: number | null;
  _stableMatchFrames: number;
  _wrongStartMs: number | null;
  _restStartMs: number | null;
  _cooldownUntilMs: number;
  _awaitRearticulation: boolean;
  _prevRms: number;
}

const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

export function freqToPitchName(freq: number): string {
  const midi = Math.round(69 + 12 * Math.log2(freq / 440));
  const name = NOTE_NAMES[((midi % 12) + 12) % 12];
  const octave = Math.floor(midi / 12) - 1;
  return `${name}${octave}`;
}

export function centsBetween(detectedHz: number, targetHz: number): number {
  return Math.round(1200 * Math.log2(detectedHz / targetHz));
}

export interface NoteRecognitionRules {
  minRms: number;
  minClarity: number;
  centsTolerance: number;
  minHoldMs: number;
  minStableFrames: number;
  requireRearticulationOnSamePitch: boolean;
  isPizzicato: boolean;
  isDoubleStop: boolean;
}

/**
 * Derives technique-accurate recognition rules from the target violin note and lesson.
 */
export function getRecognitionRules(
  note: ViolinNoteEvent,
  lesson: Pick<ViolinCurriculumLesson, 'bowTechnique' | 'targetBpm'>
): NoteRecognitionRules {
  const isPizzicato = note.articulation === 'pizzicato' || lesson.bowTechnique === 'left_hand_pizzicato';
  const isDoubleStop = Boolean(note.doubleStop);
  const isVibratoOrHarmonic =
    note.articulation === 'vibrato' ||
    note.articulation === 'harmonic' ||
    note.articulation === 'artificial_harmonic' ||
    lesson.bowTechnique === 'vibrato';

  if (isPizzicato) {
    return {
      minRms: 0.022,
      minClarity: 0.7,
      centsTolerance: 42,
      minHoldMs: 65,
      minStableFrames: 1,
      requireRearticulationOnSamePitch: true,
      isPizzicato: true,
      isDoubleStop,
    };
  }

  let minHoldMs = 220;
  let minStableFrames = 3;
  if (note.durationBeats <= 0.5) {
    minHoldMs = 110;
    minStableFrames = 2;
  } else if (note.durationBeats >= 4) {
    minHoldMs = 720;
    minStableFrames = 5;
  } else if (note.durationBeats >= 2) {
    minHoldMs = 420;
    minStableFrames = 4;
  }

  return {
    minRms: 0.018,
    minClarity: 0.78,
    centsTolerance: isVibratoOrHarmonic || note.position >= 4 ? 45 : 35,
    minHoldMs,
    minStableFrames,
    requireRearticulationOnSamePitch: true,
    isPizzicato: false,
    isDoubleStop,
  };
}

/**
 * Checks whether an FFT magnitude spectrum (dB) contains distinct energy peaks
 * near a target frequency within ±centsTolerance.
 */
function peakDbNearFrequency(
  spectrumDb: Float32Array,
  sampleRate: number,
  fftSize: number,
  targetHz: number,
  centsTolerance: number
): number {
  const lowHz = targetHz * Math.pow(2, -centsTolerance / 1200);
  const highHz = targetHz * Math.pow(2, centsTolerance / 1200);
  const binHz = sampleRate / fftSize;
  const startBin = Math.max(1, Math.floor(lowHz / binHz));
  const endBin = Math.min(spectrumDb.length - 1, Math.ceil(highHz / binHz));
  let peak = -Infinity;
  for (let b = startBin; b <= endBin; b++) {
    if (spectrumDb[b] > peak) peak = spectrumDb[b];
  }
  return peak;
}

export function createInitialProgressionState(startStepIdx = 0): ViolinProgressionState {
  return {
    currentStepIdx: startStepIdx,
    status: 'idle',
    holdProgress: 0,
    feedback: null,
    lastConfirmedStepIdx: null,
    lastConfirmedAtMs: 0,
    paused: false,
    isComplete: false,
    _matchStartMs: null,
    _stableMatchFrames: 0,
    _wrongStartMs: null,
    _restStartMs: null,
    _cooldownUntilMs: 0,
    _awaitRearticulation: false,
    _prevRms: 0,
  };
}

/**
 * Processes one real-time microphone frame and returns the next immutable progression state.
 */
export function processViolinAudioFrame(
  prev: ViolinProgressionState,
  frame: ViolinAudioFrame,
  steps: ViolinStepSpec[],
  lesson: Pick<ViolinCurriculumLesson, 'bowTechnique' | 'targetBpm'>
): ViolinProgressionState {
  if (prev.isComplete) return prev;
  if (prev.paused) {
    return prev.status === 'paused' ? prev : { ...prev, status: 'paused', holdProgress: 0 };
  }

  const step = steps[prev.currentStepIdx];
  if (!step || !step.autoPitchEligible || !step.note) {
    return prev;
  }

  const note = step.note;

  // Cooldown right after auto-advancing so a single sustained tone never skips multiple notes
  if (frame.nowMs < prev._cooldownUntilMs) {
    return {
      ...prev,
      _prevRms: frame.rms,
    };
  }

  // Handle Rest beats automatically without requiring manual Next
  if (note.isRest) {
    const restStart = prev._restStartMs ?? frame.nowMs;
    const restDurationMs = Math.min(
      1200,
      Math.max(350, Math.round((60 / Math.max(40, lesson.targetBpm)) * note.durationBeats * 1000))
    );
    const elapsed = frame.nowMs - restStart;
    if (elapsed >= restDurationMs) {
      return advanceToNextStep(prev, steps, frame.nowMs, false);
    }
    return {
      ...prev,
      status: 'holding',
      holdProgress: Math.min(1, elapsed / restDurationMs),
      _restStartMs: restStart,
      _prevRms: frame.rms,
    };
  }

  const rules = getRecognitionRules(note, lesson);

  // If the previous step had the exact same pitch (e.g., repeated open A strokes),
  // wait for either a brief amplitude dip (< 0.02) or a clear fresh attack (+35% RMS jump)
  if (prev._awaitRearticulation) {
    const dipped = frame.rms < rules.minRms * 1.1;
    const freshAttack = frame.rms > prev._prevRms * 1.35 && frame.rms >= rules.minRms;
    if (!dipped && !freshAttack) {
      return {
        ...prev,
        status: 'listening',
        holdProgress: 0,
        _prevRms: frame.rms,
      };
    }
  }

  // Reject background noise and low-confidence frames
  if (frame.rms < rules.minRms || frame.frequency === null || frame.clarity < rules.minClarity) {
    return {
      ...prev,
      status: prev.status === 'incorrect' ? 'incorrect' : 'listening',
      holdProgress: 0,
      _matchStartMs: null,
      _stableMatchFrames: 0,
      _wrongStartMs: null,
      _awaitRearticulation: false,
      _prevRms: frame.rms,
    };
  }

  // Out of violin playable range
  if (frame.frequency < 175 || frame.frequency > 3600) {
    return {
      ...prev,
      holdProgress: 0,
      _matchStartMs: null,
      _stableMatchFrames: 0,
      _prevRms: frame.rms,
    };
  }

  // Check pitch match (including double-stop FFT dual-peak validation when spectrum is provided)
  let isMatch = false;
  const primaryCents = centsBetween(frame.frequency, note.freq);

  if (rules.isDoubleStop && note.doubleStop && frame.spectrumDb && frame.sampleRate && frame.fftSize) {
    const p1 = peakDbNearFrequency(
      frame.spectrumDb,
      frame.sampleRate,
      frame.fftSize,
      note.freq,
      rules.centsTolerance + 10
    );
    const p2 = peakDbNearFrequency(
      frame.spectrumDb,
      frame.sampleRate,
      frame.fftSize,
      note.doubleStop.freq,
      rules.centsTolerance + 10
    );
    // Both target pitches must have strong spectral energy and balanced volume
    isMatch = p1 >= -58 && p2 >= -58 && Math.abs(p1 - p2) <= 20;
  } else if (rules.isDoubleStop && note.doubleStop) {
    const secondaryCents = centsBetween(frame.frequency, note.doubleStop.freq);
    isMatch =
      Math.abs(primaryCents) <= rules.centsTolerance ||
      Math.abs(secondaryCents) <= rules.centsTolerance;
  } else {
    isMatch = Math.abs(primaryCents) <= rules.centsTolerance;
  }

  if (isMatch) {
    const matchStart = prev._matchStartMs ?? frame.nowMs;
    const stableFrames = prev._stableMatchFrames + 1;
    const heldMs = frame.nowMs - matchStart;
    const holdProgress = Math.min(1, heldMs / Math.max(1, rules.minHoldMs));

    if (heldMs >= rules.minHoldMs && stableFrames >= rules.minStableFrames) {
      const nextStep = steps[prev.currentStepIdx + 1];
      const samePitchNext = Boolean(
        nextStep?.note && !nextStep.note.isRest && nextStep.note.midi === note.midi
      );
      return advanceToNextStep(prev, steps, frame.nowMs, samePitchNext);
    }

    return {
      ...prev,
      status: 'holding',
      holdProgress,
      feedback: `Good pitch (${note.pitch}) — hold steady…`,
      _matchStartMs: matchStart,
      _stableMatchFrames: stableFrames,
      _wrongStartMs: null,
      _awaitRearticulation: false,
      _prevRms: frame.rms,
    };
  }

  // Incorrect pitch: keep current target visible, never advance, give concise retry cue
  const wrongStart = prev._wrongStartMs ?? frame.nowMs;
  const wrongHeldMs = frame.nowMs - wrongStart;
  if (wrongHeldMs >= 260 && frame.clarity >= 0.8) {
    const heard = freqToPitchName(frame.frequency);
    const hint =
      heard === note.pitch
        ? primaryCents > 0
          ? `Slightly sharp (+${primaryCents}¢) — try ${note.pitch} again`
          : `Slightly flat (${primaryCents}¢) — try ${note.pitch} again`
        : `Heard ${heard} — try ${note.pitch} again`;
    return {
      ...prev,
      status: 'incorrect',
      holdProgress: 0,
      feedback: hint,
      _matchStartMs: null,
      _stableMatchFrames: 0,
      _wrongStartMs: wrongStart,
      _awaitRearticulation: false,
      _prevRms: frame.rms,
    };
  }

  return {
    ...prev,
    holdProgress: 0,
    _matchStartMs: null,
    _stableMatchFrames: 0,
    _wrongStartMs: wrongStart,
    _awaitRearticulation: false,
    _prevRms: frame.rms,
  };
}

function advanceToNextStep(
  prev: ViolinProgressionState,
  steps: ViolinStepSpec[],
  nowMs: number,
  samePitchNext: boolean
): ViolinProgressionState {
  const nextIdx = prev.currentStepIdx + 1;
  if (nextIdx >= steps.length) {
    return {
      ...prev,
      status: 'completed',
      holdProgress: 1,
      feedback: 'All notes completed!',
      lastConfirmedStepIdx: prev.currentStepIdx,
      lastConfirmedAtMs: nowMs,
      isComplete: true,
      _matchStartMs: null,
      _stableMatchFrames: 0,
      _wrongStartMs: null,
      _restStartMs: null,
      _cooldownUntilMs: nowMs + 250,
      _awaitRearticulation: false,
    };
  }

  return {
    ...prev,
    currentStepIdx: nextIdx,
    status: 'confirmed',
    holdProgress: 0,
    feedback: 'Nice! Next note…',
    lastConfirmedStepIdx: prev.currentStepIdx,
    lastConfirmedAtMs: nowMs,
    _matchStartMs: null,
    _stableMatchFrames: 0,
    _wrongStartMs: null,
    _restStartMs: null,
    _cooldownUntilMs: nowMs + 260,
    _awaitRearticulation: samePitchNext,
  };
}
