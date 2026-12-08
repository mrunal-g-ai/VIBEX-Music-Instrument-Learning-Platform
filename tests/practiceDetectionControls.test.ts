import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  estimateBansuriBreathConsistency,
  getInstrumentDetectionConfig,
} from '../src/services/detectionConfig';
import {
  AUDIO_CLARITY_THRESHOLD,
  AUDIO_RMS_NOISE_GATE,
  combineAudioAndVisionEvaluation,
  computeAudioRms,
  evaluateAudioDetectionFrame,
  evaluatePolyphonicChordFrame,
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

test('Polyphonic chord evaluator & unified audio-vision combiner work accurately', () => {
  // Synthetic FFT magnitudes peaking at C4 (261.63 Hz), E4 (329.63 Hz), G4 (392 Hz)
  const sampleRate = 44100;
  const numBins = 1024;
  const binRes = sampleRate / (numBins * 2);
  const mags = new Float32Array(numBins);
  [261.63, 329.63, 392.0].forEach((freq) => {
    const bin = Math.round(freq / binRes);
    mags[bin] = 0.9;
  });

  const chordRes = evaluatePolyphonicChordFrame({
    magnitudes: mags,
    sampleRate,
    expectedNoteNames: ['C4', 'E4', 'G4'],
    stepElapsedMs: 240,
  });
  assert.equal(chordRes.accepted, true);
  assert.equal(chordRes.resultLabel, 'Correct');

  // Never mark Correct from vision alone when audio is unaccepted
  const visionOnly = combineAudioAndVisionEvaluation(
    {
      accepted: false,
      reason: 'noise_gated',
      statusColor: 'GREY',
      resultLabel: 'Unable to detect',
    },
    'Correct'
  );
  assert.equal(visionOnly.resultLabel, 'Unable to detect');

  // Report posture adjustment when audio matches but vision flags adjustment
  const mixed = combineAudioAndVisionEvaluation(chordRes, 'Needs Adjustment');
  assert.equal(mixed.resultLabel, 'Correct');
  assert.equal(mixed.statusColor, 'YELLOW');
  assert.match(mixed.message, /adjusting posture/i);
});

test('Instrument detection config strictly disables camera for Piano and enables for Guitar, Violin, Bansuri', () => {
  assert.equal(getInstrumentDetectionConfig('keyboard').cameraEnabled, false);
  assert.equal(getInstrumentDetectionConfig('keyboard').micEnabled, true);
  assert.equal(getInstrumentDetectionConfig('guitar').cameraEnabled, true);
  assert.equal(getInstrumentDetectionConfig('violin').cameraEnabled, true);
  assert.equal(getInstrumentDetectionConfig('bansuri').cameraEnabled, true);
});

test('Piano octave error, Violin sharp/flat, and Bansuri breath consistency work accurately', () => {
  const octaveErr = evaluateAudioDetectionFrame({
    instrument: 'keyboard',
    rms: 0.08,
    detectedFreq: 130.81,
    clarity: 0.94,
    detectedNoteName: 'C3',
    centsDeviation: 0,
    expectedNoteNames: ['C4'],
    stepElapsedMs: 250,
  });
  assert.equal(octaveErr.statusColor, 'YELLOW');
  assert.match(octaveErr.message || '', /Octave error/i);

  const violinSharp = evaluateAudioDetectionFrame({
    instrument: 'violin',
    rms: 0.08,
    detectedFreq: 452,
    clarity: 0.94,
    detectedNoteName: 'A4',
    centsDeviation: 46,
    expectedNoteNames: ['A4'],
    stepElapsedMs: 250,
  });
  assert.equal(violinSharp.statusColor, 'YELLOW');
  assert.equal(violinSharp.message, 'Note is sharp.');

  assert.equal(estimateBansuriBreathConsistency([0.08, 0.082, 0.079, 0.081]), 'Steady');
  assert.equal(estimateBansuriBreathConsistency([0.02, 0.15, 0.03, 0.14]), 'Fluctuating');
  assert.equal(estimateBansuriBreathConsistency([0.002, 0.003, 0.002, 0.001]), 'Insufficient data');
});
