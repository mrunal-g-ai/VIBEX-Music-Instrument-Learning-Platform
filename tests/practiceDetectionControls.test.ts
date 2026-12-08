import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  AUDIO_CLARITY_THRESHOLD,
  AUDIO_RMS_NOISE_GATE,
  computeAudioRms,
  evaluateAudioDetectionFrame,
  formatConciseVisionFeedback,
} from '../src/services/practiceDetectionEvaluator';
import { VisionAnalysisResult } from '../src/types/vision';

test('Audio RMS noise gate & confidence threshold reject noise and uncertain detections', () => {
  const quiet = new Float32Array(256).fill(0.002);
  const rmsQuiet = computeAudioRms(quiet);
  assert.ok(rmsQuiet < AUDIO_RMS_NOISE_GATE);

  const gated = evaluateAudioDetectionFrame({
    rms: rmsQuiet,
    detectedFreq: 440,
    clarity: 0.96,
    detectedNoteName: 'A4',
    centsDeviation: 0,
    expectedNoteNames: ['A4'],
    stepElapsedMs: 200,
  });
  assert.equal(gated.accepted, false);
  assert.equal(gated.reason, 'noise_gated');

  const lowConf = evaluateAudioDetectionFrame({
    rms: 0.08,
    detectedFreq: 440,
    clarity: AUDIO_CLARITY_THRESHOLD - 0.1,
    detectedNoteName: 'A4',
    centsDeviation: 0,
    expectedNoteNames: ['A4'],
    stepElapsedMs: 200,
  });
  assert.equal(lowConf.accepted, false);
  assert.equal(lowConf.reason, 'low_confidence');
});

test('Audio evaluator accurately distinguishes correct note, timing off, and incorrect note', () => {
  const correct = evaluateAudioDetectionFrame({
    rms: 0.09,
    detectedFreq: 261.63,
    clarity: 0.94,
    detectedNoteName: 'C4',
    centsDeviation: 4,
    expectedNoteNames: ['C4'],
    stepElapsedMs: 250,
  });
  assert.equal(correct.accepted, true);
  assert.equal(correct.status, 'correct');

  const timingOff = evaluateAudioDetectionFrame({
    rms: 0.09,
    detectedFreq: 261.63,
    clarity: 0.94,
    detectedNoteName: 'C4',
    centsDeviation: 4,
    expectedNoteNames: ['C4'],
    stepElapsedMs: 920,
  });
  assert.equal(timingOff.accepted, true);
  assert.equal(timingOff.status, 'timing_off');

  const retry = evaluateAudioDetectionFrame({
    rms: 0.09,
    detectedFreq: 293.66,
    clarity: 0.94,
    detectedNoteName: 'D4',
    centsDeviation: 0,
    expectedNoteNames: ['C4'],
    stepElapsedMs: 250,
  });
  assert.equal(retry.accepted, true);
  assert.equal(retry.status, 'retry');
});

test('Vision feedback formats instrument-specific guidance honestly without fake scores', () => {
  const baseMetrics = {
    spineAngleDeg: 90,
    shoulderTiltDeg: 0,
  };

  const occluded: VisionAnalysisResult = {
    status: 'occluded',
    confidence: 0,
    postureScore: 0,
    overallRating: 'try_again',
    metrics: baseMetrics,
    violations: [],
    checklist: {
      visibleUpperBody: false,
      spineUpright: true,
      wristNeutral: true,
      shouldersRelaxed: true,
      handPositionValid: true,
    },
    primaryAdvice: '',
    technicalLimitationNotice: '',
    timestampMs: 0,
  };
  assert.match(formatConciseVisionFeedback('guitar', occluded)!.message, /visible in frame/i);

  const bansuriHoleViolation: VisionAnalysisResult = {
    ...occluded,
    status: 'tracking',
    confidence: 0.9,
    violations: [
      {
        id: 'bansuri_curled_fingers',
        severity: 'warning',
        title: 'Claw Fingertips',
        description: '',
        correction: 'Use soft middle pads',
        metricValue: 0.45,
        expectedRange: [0.65, 0.85],
      },
    ],
  };
  assert.match(
    formatConciseVisionFeedback('bansuri', bansuriHoleViolation)!.message,
    /Cover the hole completely/i
  );
});

test('All 4 Minimal Practice Studios include PracticeDetectionControls', () => {
  const files = [
    'src/components/practice/MinimalGuitarPractice.tsx',
    'src/components/practice/MinimalPianoPractice.tsx',
    'src/components/practice/MinimalViolinPractice.tsx',
    'src/components/practice/MinimalBansuriPractice.tsx',
  ];
  for (const f of files) {
    const src = fs.readFileSync(path.resolve(process.cwd(), f), 'utf8');
    assert.match(src, /<PracticeDetectionControls/);
  }
});
