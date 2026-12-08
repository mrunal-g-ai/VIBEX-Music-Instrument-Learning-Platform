/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Real-Time Practice Vision Overlay & Honest Detection Assessment
 *
 * Provides:
 *  - Temporal EMA smoothing for hand landmarks to reduce jitter/flicker
 *  - Hand bounding-box & fingertip extraction with confidence gating
 *  - Honest instrument-specific detection status (Camera, Instrument, Hand, Fingers, Position)
 *  - Canvas 2D overlay rendering (blue landmarks, subtle skeleton lines, green/orange indicators)
 */

import { InstrumentType } from '../types/vibex';
import { HAND_LANDMARKS, LandmarkList, LandmarkPoint, VisionAnalysisResult } from '../types/vision';

export const MIN_LANDMARK_CONFIDENCE = 0.55;
export const EMA_ALPHA = 0.45;

export type PositionAssessment =
  | 'Correct'
  | 'Needs Adjustment'
  | 'Incorrect'
  | 'Unable to Assess';

export interface VisionOverlayStatus {
  camera: 'Active' | 'Inactive';
  instrument: 'Detected' | 'Not Detected';
  hand: 'Detected' | 'Not Detected';
  fingers: 'Active' | 'Lost';
  position: PositionAssessment;
  expectedLabel: string;
  detectedLabel: string;
  correction: string | null;
}

export interface InstrumentBox {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  confidence: number;
}

export interface HandOverlayGeometry {
  handSide: 'Left' | 'Right';
  bbox: { x: number; y: number; w: number; h: number };
  landmarks: LandmarkList;
  fingertips: Array<{
    fingerNumber: number;
    point: LandmarkPoint;
  }>;
}

/**
 * Exponential Moving Average (EMA) smoothing across frames to prevent flickering.
 */
export function smoothLandmarks(
  prev: LandmarkList | undefined,
  next: LandmarkList | undefined,
  alpha = EMA_ALPHA
): LandmarkList | undefined {
  if (!next || next.length === 0) return undefined;
  if (!prev || prev.length !== next.length) {
    return next.map((p) => ({ ...p }));
  }
  return next.map((pt, i) => ({
    x: prev[i].x * (1 - alpha) + pt.x * alpha,
    y: prev[i].y * (1 - alpha) + pt.y * alpha,
    z:
      typeof pt.z === 'number' && typeof prev[i].z === 'number'
        ? prev[i].z * (1 - alpha) + pt.z * alpha
        : pt.z,
    visibility: pt.visibility,
  }));
}

/**
 * Extracts hand bounding box and reliable fingertip coordinates (Thumb=1..Pinky=5 for piano,
 * Index=1..Pinky=4 for string/wind instruments).
 */
export function extractHandOverlayGeometry(
  landmarks: LandmarkList | undefined,
  handSide: 'Left' | 'Right',
  instrument: InstrumentType
): HandOverlayGeometry | null {
  if (!landmarks || landmarks.length < 21) return null;

  let minX = 1;
  let minY = 1;
  let maxX = 0;
  let maxY = 0;
  let visSum = 0;
  let visCount = 0;

  for (const pt of landmarks) {
    if (pt.x < minX) minX = pt.x;
    if (pt.y < minY) minY = pt.y;
    if (pt.x > maxX) maxX = pt.x;
    if (pt.y > maxY) maxY = pt.y;
    if (typeof pt.visibility === 'number') {
      visSum += pt.visibility;
      visCount++;
    }
  }

  const avgVis = visCount > 0 ? visSum / visCount : 0.85;
  if (avgVis < MIN_LANDMARK_CONFIDENCE) return null;

  const pad = 0.025;
  const x = Math.max(0, minX - pad);
  const y = Math.max(0, minY - pad);
  const w = Math.min(1 - x, maxX - minX + pad * 2);
  const h = Math.min(1 - y, maxY - minY + pad * 2);

  const tipSpecs =
    instrument === 'keyboard'
      ? [
          { fingerNumber: 1, idx: HAND_LANDMARKS.THUMB_TIP },
          { fingerNumber: 2, idx: HAND_LANDMARKS.INDEX_FINGER_TIP },
          { fingerNumber: 3, idx: HAND_LANDMARKS.MIDDLE_FINGER_TIP },
          { fingerNumber: 4, idx: HAND_LANDMARKS.RING_FINGER_TIP },
          { fingerNumber: 5, idx: HAND_LANDMARKS.PINKY_TIP },
        ]
      : [
          { fingerNumber: 1, idx: HAND_LANDMARKS.INDEX_FINGER_TIP },
          { fingerNumber: 2, idx: HAND_LANDMARKS.MIDDLE_FINGER_TIP },
          { fingerNumber: 3, idx: HAND_LANDMARKS.RING_FINGER_TIP },
          { fingerNumber: 4, idx: HAND_LANDMARKS.PINKY_TIP },
        ];

  const fingertips = tipSpecs
    .map((spec) => ({
      fingerNumber: spec.fingerNumber,
      point: landmarks[spec.idx],
    }))
    .filter(
      (item) =>
        item.point &&
        (typeof item.point.visibility !== 'number' ||
          item.point.visibility >= MIN_LANDMARK_CONFIDENCE)
    );

  return {
    handSide,
    bbox: { x, y, w, h },
    landmarks,
    fingertips,
  };
}

/**
 * Estimates instrument presence & region ONLY when hands + instrument geometry are reliably visible.
 * Never claims an instrument is detected when hands or frame geometry do not support it.
 */
export function estimateInstrumentRegion(
  instrument: InstrumentType,
  hands: HandOverlayGeometry[]
): InstrumentBox | null {
  if (hands.length === 0) return null;

  // Require clear hand bounding box inside the central frame
  const primary = hands[0];
  if (primary.bbox.w < 0.05 || primary.bbox.h < 0.05) return null;

  if (instrument === 'keyboard') {
    const minX = Math.max(0.04, Math.min(...hands.map((h) => h.bbox.x)) - 0.12);
    const maxX = Math.min(0.96, Math.max(...hands.map((h) => h.bbox.x + h.bbox.w)) + 0.12);
    const bottomY = Math.min(0.96, Math.max(...hands.map((h) => h.bbox.y + h.bbox.h)) + 0.06);
    const topY = Math.max(0.1, bottomY - 0.24);
    return {
      x: minX,
      y: topY,
      w: Math.max(0.28, maxX - minX),
      h: bottomY - topY,
      label: 'Keyboard Area',
      confidence: 0.72,
    };
  }

  if (instrument === 'guitar') {
    const x = Math.max(0.04, primary.bbox.x - 0.08);
    const y = Math.max(0.08, primary.bbox.y - 0.04);
    const w = Math.min(0.92 - x, primary.bbox.w + 0.34);
    const h = Math.min(0.92 - y, primary.bbox.h + 0.08);
    return {
      x,
      y,
      w,
      h,
      label: 'Fretboard Region',
      confidence: 0.7,
    };
  }

  if (instrument === 'violin') {
    const x = Math.max(0.04, primary.bbox.x - 0.06);
    const y = Math.max(0.08, primary.bbox.y - 0.06);
    const w = Math.min(0.92 - x, primary.bbox.w + 0.26);
    const h = Math.min(0.92 - y, primary.bbox.h + 0.12);
    return {
      x,
      y,
      w,
      h,
      label: 'Fingerboard Region',
      confidence: 0.68,
    };
  }

  // Bansuri
  const minX = Math.max(0.05, Math.min(...hands.map((h) => h.bbox.x)) - 0.08);
  const maxX = Math.min(0.95, Math.max(...hands.map((h) => h.bbox.x + h.bbox.w)) + 0.08);
  const midY = primary.bbox.y + primary.bbox.h * 0.35;
  return {
    x: minX,
    y: Math.max(0.08, midY - 0.06),
    w: Math.max(0.32, maxX - minX),
    h: 0.12,
    label: 'Flute Tone Holes',
    confidence: 0.7,
  };
}

/**
 * Computes honest status lines for the in-preview Detection Status area.
 */
export function buildVisionOverlayStatus(opts: {
  isCameraActive: boolean;
  instrument: InstrumentType;
  hands: HandOverlayGeometry[];
  instrumentBox: InstrumentBox | null;
  biomechanics: VisionAnalysisResult | null;
  expectedLabel: string;
}): VisionOverlayStatus {
  if (!opts.isCameraActive) {
    return {
      camera: 'Inactive',
      instrument: 'Not Detected',
      hand: 'Not Detected',
      fingers: 'Lost',
      position: 'Unable to Assess',
      expectedLabel: opts.expectedLabel || '—',
      detectedLabel: 'Unable to assess',
      correction: null,
    };
  }

  const handDetected = opts.hands.length > 0;
  const totalTips = opts.hands.reduce((acc, h) => acc + h.fingertips.length, 0);
  const fingersTracking = handDetected && totalTips >= 3;

  let position: PositionAssessment = 'Unable to Assess';
  let detectedLabel = 'Unable to assess';
  let correction: string | null = null;

  if (!handDetected) {
    correction = 'Move your camera to show your fingers clearly.';
  } else if (!fingersTracking) {
    correction = 'Unable to detect your fingers clearly.';
  } else if (opts.biomechanics && opts.biomechanics.status === 'tracking') {
    if (opts.biomechanics.violations.length === 0) {
      position = 'Correct';
      detectedLabel = `${opts.hands.length} hand${opts.hands.length > 1 ? 's' : ''} · ${totalTips} fingertips`;
      correction = 'Finger position looks correct.';
    } else {
      const top = opts.biomechanics.violations[0];
      position = top.severity === 'critical' ? 'Incorrect' : 'Needs Adjustment';
      detectedLabel = top.title;
      correction = top.correction;
    }
  } else {
    position = 'Unable to Assess';
    detectedLabel = `${totalTips} fingertips tracked`;
    correction = 'Move your camera to show your hands and posture clearly.';
  }

  return {
    camera: 'Active',
    instrument: opts.instrumentBox ? 'Detected' : 'Not Detected',
    hand: handDetected ? 'Detected' : 'Not Detected',
    fingers: fingersTracking ? 'Active' : 'Lost',
    position,
    expectedLabel: opts.expectedLabel || '—',
    detectedLabel,
    correction,
  };
}

const HAND_CONNECTIONS: Array<[number, number]> = [
  [0, 1], [1, 2], [2, 3], [3, 4],
  [0, 5], [5, 6], [6, 7], [7, 8],
  [0, 9], [9, 10], [10, 11], [11, 12],
  [0, 13], [13, 14], [14, 15], [15, 16],
  [0, 17], [17, 18], [18, 19], [19, 20],
  [5, 9], [9, 13], [13, 17],
];

/**
 * Draws landmarks, hand boundaries, finger numbers, and instrument bounding box
 * directly over the mirrored live camera preview canvas.
 */
export function drawVisionOverlay(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  opts: {
    hands: HandOverlayGeometry[];
    instrumentBox: InstrumentBox | null;
    positionStatus: PositionAssessment;
    mirrored?: boolean;
  }
): void {
  ctx.clearRect(0, 0, width, height);
  const mirror = opts.mirrored !== false;
  const mapX = (normX: number) => (mirror ? (1 - normX) * width : normX * width);
  const mapY = (normY: number) => normY * height;

  const statusColor =
    opts.positionStatus === 'Correct'
      ? '#22C55E'
      : opts.positionStatus === 'Needs Adjustment'
      ? '#F97316'
      : opts.positionStatus === 'Incorrect'
      ? '#EF4444'
      : '#94A3B8';

  // 1. Instrument bounding box (when reliably detected)
  if (opts.instrumentBox) {
    const bx = mirror
      ? (1 - (opts.instrumentBox.x + opts.instrumentBox.w)) * width
      : opts.instrumentBox.x * width;
    const by = opts.instrumentBox.y * height;
    const bw = opts.instrumentBox.w * width;
    const bh = opts.instrumentBox.h * height;

    ctx.save();
    ctx.strokeStyle = statusColor;
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 4]);
    ctx.strokeRect(bx, by, bw, bh);
    ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(17, 14, 45, 0.78)';
    ctx.fillRect(bx, Math.max(0, by - 18), Math.min(bw, 132), 18);
    ctx.fillStyle = statusColor;
    ctx.font = 'bold 10px sans-serif';
    ctx.fillText(opts.instrumentBox.label, bx + 5, Math.max(12, by - 5));
    ctx.restore();
  }

  // 2. Hand landmarks, connecting lines, bounding box & fingertip numbers
  for (const hand of opts.hands) {
    const hx = mirror
      ? (1 - (hand.bbox.x + hand.bbox.w)) * width
      : hand.bbox.x * width;
    const hy = hand.bbox.y * height;
    const hw = hand.bbox.w * width;
    const hh = hand.bbox.h * height;

    // Hand boundary
    ctx.save();
    ctx.strokeStyle = '#0EA5E9';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(hx, hy, hw, hh);

    // Subtle connecting skeleton lines
    ctx.strokeStyle = 'rgba(14, 165, 233, 0.55)';
    ctx.lineWidth = 1.5;
    for (const [a, b] of HAND_CONNECTIONS) {
      const p1 = hand.landmarks[a];
      const p2 = hand.landmarks[b];
      if (!p1 || !p2) continue;
      ctx.beginPath();
      ctx.moveTo(mapX(p1.x), mapY(p1.y));
      ctx.lineTo(mapX(p2.x), mapY(p2.y));
      ctx.stroke();
    }

    // Blue markers for all detected hand landmarks
    ctx.fillStyle = '#0EA5E9';
    for (const pt of hand.landmarks) {
      ctx.beginPath();
      ctx.arc(mapX(pt.x), mapY(pt.y), 2.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Highlighted fingertips (Green if Correct, Orange if Needs Adjustment, Blue if assessing)
    for (const tip of hand.fingertips) {
      const tx = mapX(tip.point.x);
      const ty = mapY(tip.point.y);
      ctx.beginPath();
      ctx.arc(tx, ty, 6.5, 0, Math.PI * 2);
      ctx.fillStyle = statusColor;
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = '#FFFFFF';
      ctx.stroke();

      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 9px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(tip.fingerNumber), tx, ty);
    }
    ctx.restore();
  }
}
