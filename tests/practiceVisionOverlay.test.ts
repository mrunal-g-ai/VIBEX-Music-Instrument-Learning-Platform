import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  buildVisionOverlayStatus,
  estimateInstrumentRegion,
  extractHandOverlayGeometry,
  smoothLandmarks,
} from '../src/services/practiceVisionOverlay';
import { LandmarkList, VisionAnalysisResult } from '../src/types/vision';

function makeValidHand(offsetX = 0.3, offsetY = 0.4, visibility = 0.92): LandmarkList {
  return Array.from({ length: 21 }, (_, idx) => ({
    x: offsetX + (idx % 5) * 0.03,
    y: offsetY + Math.floor(idx / 5) * 0.03,
    z: 0,
    visibility,
  }));
}

test('smoothLandmarks applies EMA smoothing across frames', () => {
  const frame1 = makeValidHand(0.2, 0.2);
  const frame2 = makeValidHand(0.4, 0.4);
  const smoothed = smoothLandmarks(frame1, frame2, 0.5)!;
  assert.equal(Math.round(smoothed[0].x * 100) / 100, 0.3);
  assert.equal(Math.round(smoothed[0].y * 100) / 100, 0.3);
});

test('extractHandOverlayGeometry enforces confidence threshold and instrument-specific finger numbering', () => {
  const lowConfHand = makeValidHand(0.3, 0.4, 0.3);
  assert.equal(extractHandOverlayGeometry(lowConfHand, 'Left', 'guitar'), null);

  const validHand = makeValidHand(0.3, 0.4, 0.9);
  const guitarGeo = extractHandOverlayGeometry(validHand, 'Left', 'guitar')!;
  assert.deepEqual(
    guitarGeo.fingertips.map((f) => f.fingerNumber),
    [1, 2, 3, 4]
  );

  const pianoGeo = extractHandOverlayGeometry(validHand, 'Right', 'keyboard')!;
  assert.deepEqual(
    pianoGeo.fingertips.map((f) => f.fingerNumber),
    [1, 2, 3, 4, 5]
  );
});

test('estimateInstrumentRegion and buildVisionOverlayStatus remain honest when hands/instrument are absent', () => {
  assert.equal(estimateInstrumentRegion('guitar', []), null);

  const disconnected = buildVisionOverlayStatus({
    isCameraActive: false,
    instrument: 'guitar',
    hands: [],
    instrumentBox: null,
    biomechanics: null,
    expectedLabel: 'E3 · String 6 · Fret 0 (F0)',
  });
  assert.equal(disconnected.camera, 'Not Connected');
  assert.equal(disconnected.instrument, 'Not Detected');
  assert.equal(disconnected.hand, 'Not Detected');
  assert.equal(disconnected.fingers, 'Tracking Lost');
  assert.equal(disconnected.position, 'Unable to Assess');

  const validHand = makeValidHand(0.3, 0.4, 0.9);
  const geo = extractHandOverlayGeometry(validHand, 'Left', 'guitar')!;
  const box = estimateInstrumentRegion('guitar', [geo]);
  assert.ok(box && box.label === 'Fretboard Region');

  const trackingOk: VisionAnalysisResult = {
    status: 'tracking',
    confidence: 0.9,
    postureScore: 95,
    overallRating: 'perfect',
    metrics: { spineAngleDeg: 90, shoulderTiltDeg: 0 },
    violations: [],
    checklist: {
      visibleUpperBody: true,
      spineUpright: true,
      wristNeutral: true,
      shouldersRelaxed: true,
      handPositionValid: true,
    },
    primaryAdvice: '',
    technicalLimitationNotice: '',
    timestampMs: 0,
  };

  const activeStatus = buildVisionOverlayStatus({
    isCameraActive: true,
    instrument: 'guitar',
    hands: [geo],
    instrumentBox: box,
    biomechanics: trackingOk,
    expectedLabel: 'E3 · String 6 · Fret 0 (F0)',
  });
  assert.equal(activeStatus.camera, 'Connected');
  assert.equal(activeStatus.instrument, 'Detected');
  assert.equal(activeStatus.hand, 'Detected');
  assert.equal(activeStatus.fingers, 'Tracking');
  assert.equal(activeStatus.position, 'Correct');
});

test('PracticeDetectionControls renders canvas overlay, status block, and expand/close controls', () => {
  const src = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/practice/PracticeDetectionControls.tsx'),
    'utf8'
  );
  assert.match(src, /practice-vision-canvas/);
  assert.match(src, /practice-vision-status/);
  assert.match(src, /practice-camera-expand-btn/);
  assert.match(src, /drawVisionOverlay/);
});
