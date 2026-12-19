/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { getViolinCurriculumLesson } from '../src/data/violinCurriculum40';
import {
  ViolinStepSpec,
  createInitialProgressionState,
  processViolinAudioFrame,
} from '../src/services/violinContinuousProgression';

function buildStepsFromLesson(lessonNum: number): ViolinStepSpec[] {
  const lesson = getViolinCurriculumLesson(lessonNum);
  return lesson.staffNotes.map((note, idx) => ({
    id: `${lesson.id}-n-${idx}`,
    note,
    autoPitchEligible: true,
  }));
}

function feedTone(
  state: ReturnType<typeof createInitialProgressionState>,
  steps: ViolinStepSpec[],
  lesson: ReturnType<typeof getViolinCurriculumLesson>,
  freq: number | null,
  startMs: number,
  frameCount: number,
  stepMs = 60,
  rms = 0.08,
  clarity = 0.92,
  spectrumDb?: Float32Array
) {
  let cur = state;
  for (let i = 0; i < frameCount; i++) {
    cur = processViolinAudioFrame(
      cur,
      {
        nowMs: startMs + i * stepMs,
        rms,
        frequency: freq,
        clarity,
        spectrumDb,
        sampleRate: 44100,
        fftSize: 2048,
      },
      steps,
      lesson
    );
  }
  return cur;
}

describe('VIBEX Violin Valley — Continuous Playing & Automatic Note Progression', () => {
  it('recognizes correct pitch & octave while rejecting background noise, low clarity, and wrong octave', () => {
    const lesson = getViolinCurriculumLesson(6); // D major scale: D4, E4, F#4...
    const steps = buildStepsFromLesson(6);
    let state = createInitialProgressionState(0);

    // Background noise (low RMS) must NOT advance
    state = feedTone(state, steps, lesson, 293.66, 1000, 10, 60, 0.005, 0.95);
    assert.strictEqual(state.currentStepIdx, 0);

    // Unstable / low-clarity estimate must NOT advance
    state = feedTone(state, steps, lesson, 293.66, 2000, 10, 60, 0.08, 0.55);
    assert.strictEqual(state.currentStepIdx, 0);

    // Wrong octave (D5 = 587.33Hz instead of D4 = 293.66Hz) must NOT advance
    state = feedTone(state, steps, lesson, 587.33, 3000, 8, 60, 0.08, 0.94);
    assert.strictEqual(state.currentStepIdx, 0);
    assert.strictEqual(state.status, 'incorrect');

    // Correct D4 (293.66Hz) held cleanly advances automatically to E4 (index 1)
    state = feedTone(state, steps, lesson, 293.66, 4000, 6, 60, 0.08, 0.94);
    assert.strictEqual(state.currentStepIdx, 1);
    assert.strictEqual(state.status, 'confirmed');
  });

  it('handles incorrect notes by keeping target visible, giving retry cue, and allowing immediate retry without reset', () => {
    const lesson = getViolinCurriculumLesson(5); // A4, B4, A4, B4...
    const steps = buildStepsFromLesson(5);
    let state = createInitialProgressionState(0);

    // Advance first note (A4) -> now on B4 (index 1)
    state = feedTone(state, steps, lesson, 440.0, 1000, 6, 60);
    assert.strictEqual(state.currentStepIdx, 1);

    // Play wrong note G4 (392Hz) after cooldown
    state = feedTone(state, steps, lesson, 392.0, 2000, 7, 60);
    assert.strictEqual(state.currentStepIdx, 1, 'Must stay on B4 and NOT reset to 0 or advance to 2');
    assert.strictEqual(state.status, 'incorrect');
    assert.match(state.feedback || '', /try B4 again/i);

    // Immediately retry with correct B4 (493.88Hz) -> advances to index 2
    state = feedTone(state, steps, lesson, 493.88, 3000, 6, 60);
    assert.strictEqual(state.currentStepIdx, 2);
    assert.strictEqual(state.status, 'confirmed');
  });

  it('requires longer sustain duration for whole notes (4 beats) than rapid eighth notes (0.5 beat)', () => {
    const longLesson = getViolinCurriculumLesson(2); // 4-beat whole open strings
    const longSteps = buildStepsFromLesson(2);
    let longState = createInitialProgressionState(0);

    // 300ms hold is NOT enough for a 4-beat sustained note (needs >= 720ms)
    longState = feedTone(longState, longSteps, longLesson, 440.0, 1000, 6, 60);
    assert.strictEqual(longState.currentStepIdx, 0, '4-beat note must not advance after only 300ms');
    assert.strictEqual(longState.status, 'holding');
    assert.ok(longState.holdProgress > 0 && longState.holdProgress < 1);

    // Continuing to ~840ms confirms and advances
    longState = feedTone(longState, longSteps, longLesson, 440.0, 1360, 10, 60);
    assert.strictEqual(longState.currentStepIdx, 1);

    // Rapid eighth-note spiccato sequence (Lesson 16, 0.5 beat) advances swiftly in ~120ms
    const rapidLesson = getViolinCurriculumLesson(16);
    const rapidSteps = buildStepsFromLesson(16);
    let rapidState = createInitialProgressionState(0);
    rapidState = feedTone(rapidState, rapidSteps, rapidLesson, 440.0, 1000, 4, 50);
    assert.strictEqual(rapidState.currentStepIdx, 1, 'Rapid 0.5-beat note should advance within ~150ms');
  });

  it('supports pause and resume without losing position or advancing while paused', () => {
    const lesson = getViolinCurriculumLesson(6);
    const steps = buildStepsFromLesson(6);
    let state = createInitialProgressionState(0);

    // Advance to index 1 (E4)
    state = feedTone(state, steps, lesson, 293.66, 1000, 6, 60);
    assert.strictEqual(state.currentStepIdx, 1);

    // Pause and feed E4 (329.63Hz) — must NOT advance while paused
    state = { ...state, paused: true, status: 'paused' };
    state = feedTone(state, steps, lesson, 329.63, 2000, 10, 60);
    assert.strictEqual(state.currentStepIdx, 1);
    assert.strictEqual(state.status, 'paused');

    // Resume and feed E4 — advances cleanly to F#4 (index 2)
    state = { ...state, paused: false, status: 'listening' };
    state = feedTone(state, steps, lesson, 329.63, 3000, 6, 60);
    assert.strictEqual(state.currentStepIdx, 2);
  });

  it('auto-progresses through a complete scale and enters clean completion state after the final note', () => {
    const lesson = getViolinCurriculumLesson(6); // 8-note D major scale
    const steps = buildStepsFromLesson(6);
    let state = createInitialProgressionState(0);
    let t = 1000;

    for (let i = 0; i < steps.length; i++) {
      const targetHz = steps[i].note!.freq;
      state = feedTone(state, steps, lesson, targetHz, t, 6, 60);
      t += 800;
    }

    assert.strictEqual(state.isComplete, true);
    assert.strictEqual(state.status, 'completed');
    assert.strictEqual(state.currentStepIdx, steps.length - 1);
  });

  it('validates both pitches via FFT for double stops and detects rapid left-hand pizzicato plucks', () => {
    // Double stop (Lesson 14: D4=293.66 + A4=440.0)
    const dsLesson = getViolinCurriculumLesson(14);
    const dsSteps = buildStepsFromLesson(14);
    const binHz = 44100 / 2048;

    // Single string D4 only in spectrum -> must NOT pass double stop
    const singleSpec = new Float32Array(1024).fill(-90);
    singleSpec[Math.round(293.66 / binHz)] = -25;
    let dsState = createInitialProgressionState(0);
    dsState = feedTone(dsState, dsSteps, dsLesson, 293.66, 1000, 12, 60, 0.08, 0.92, singleSpec);
    assert.strictEqual(dsState.currentStepIdx, 0, 'Single string alone must not pass a double stop');

    // Both D4 and A4 strong in spectrum -> passes double stop cleanly
    const dualSpec = new Float32Array(1024).fill(-90);
    dualSpec[Math.round(293.66 / binHz)] = -25;
    dualSpec[Math.round(440.0 / binHz)] = -27;
    dsState = feedTone(dsState, dsSteps, dsLesson, 293.66, 2500, 10, 60, 0.08, 0.92, dualSpec);
    assert.strictEqual(dsState.currentStepIdx, 1, 'Simultaneous dual-string peaks must pass double stop');

    // Left-hand pizzicato (Lesson 33: step 1 is pizzicato A4)
    const pizzLesson = getViolinCurriculumLesson(33);
    const pizzSteps = buildStepsFromLesson(33);
    let pizzState = createInitialProgressionState(1);
    pizzState = feedTone(pizzState, pizzSteps, pizzLesson, 440.0, 1000, 3, 40, 0.04, 0.78);
    assert.strictEqual(pizzState.currentStepIdx, 2, 'Short left-hand pizzicato pluck must be recognized');
  });

  it('provides graceful microphone permission denial fallback and Pause/Resume controls in UI', () => {
    const src = fs.readFileSync(
      path.resolve(process.cwd(), 'src/components/lessons/ViolinInteractiveLessonView.tsx'),
      'utf8'
    );
    assert.match(src, /violin-pause-resume-btn/);
    assert.match(src, /violin-exercise-complete-banner/);
    assert.match(src, /violin-finish-lesson-btn/);
    assert.match(src, /Microphone permission denied/);
    assert.match(src, /processViolinAudioFrame/);
  });
});
