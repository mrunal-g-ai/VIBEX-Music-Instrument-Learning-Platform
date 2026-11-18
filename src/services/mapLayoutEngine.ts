/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Pure Data-Driven Deterministic Candy Crush Continuous Adventure Map Layout Engine.
 * Zero hardcoded lesson caps — cleanly scales for 24, 36, 48, 60, 100+ lessons
 * per instrument with organic alternating S-curve geometry, smooth cubic Bezier
 * road & river paths, dynamic Act Transition Gateways, and rich off-path landmarks.
 */

import { InstrumentType } from '../types/vibex';
import { KingdomLesson } from '../types/kingdomAdventure';

export type DynamicDifficultyLabel = 'beginner' | 'intermediate' | 'advanced' | 'mastery';

export interface LayoutNodePosition {
  lessonId: string;
  lessonNumber: number;
  x: number;
  y: number;
  xPct: number;
  yPct: number;
  actNumber: number;
  actLabel: string;
  difficulty: DynamicDifficultyLabel;
  isBoss: boolean;
}

export interface ActGatewayLandmark {
  actNumber: number;
  roman: string;
  title: string;
  subtitle: string;
  difficulty: DynamicDifficultyLabel;
  startLesson: number;
  endLesson: number;
  x: number;
  y: number;
  xPct: number;
  accentColor: string;
}

export interface WorldBiomeZone {
  actNumber: number;
  roman: string;
  title: string;
  difficultyLabel: string;
  startLesson: number;
  endLesson: number;
  topY: number;
  bottomY: number;
  accentColor: string;
}

export type DecorativeLandmarkKind =
  | 'bridge'
  | 'cottage'
  | 'gazebo'
  | 'tree_cluster'
  | 'flower_garden'
  | 'mushroom_ring'
  | 'waterfall'
  | 'lantern'
  | 'pond';

export interface WorldDecorativeLandmark {
  id: string;
  kind: DecorativeLandmarkKind;
  x: number;
  y: number;
  xPct: number;
  side: 'left' | 'right' | 'center';
  scale: number;
  rotation: number;
  variant: number;
  actNumber: number;
}

export interface ContinuousWorldLayout {
  instrument: InstrumentType;
  canvasWidth: number;
  totalHeight: number;
  nodeSpacingY: number;
  topHeadroom: number;
  bottomFooter: number;
  totalLessons: number;
  nodes: LayoutNodePosition[];
  roadPathD: string;
  riverPathD: string;
  actGateways: ActGatewayLandmark[];
  biomeZones: WorldBiomeZone[];
  landmarks: WorldDecorativeLandmark[];
  summitPoint: { x: number; y: number; xPct: number };
}

export const DEFAULT_CANVAS_WIDTH = 1000;
export const DEFAULT_NODE_SPACING_Y = 148;
export const DEFAULT_TOP_HEADROOM = 460;
export const DEFAULT_BOTTOM_FOOTER = 240;
export const MOBILE_NODE_SPACING_Y = 108;
export const MOBILE_TOP_HEADROOM = 290;
export const MOBILE_BOTTOM_FOOTER = 210;
export const LESSONS_PER_ACT = 12;

export interface ContinuousWorldLayoutOptions {
  nodeSpacingY?: number;
  topHeadroom?: number;
  bottomFooter?: number;
}

export type PaintedBiomeTier = 'act1' | 'act2' | 'act3';
export type PaintedBiomePosition = 'top' | 'middle' | 'bottom';

export interface PaintedBiomeBand {
  id: string;
  bandIndex: number;
  tier: PaintedBiomeTier;
  position: PaintedBiomePosition;
  mirrorX: boolean;
  topY: number;
  bottomY: number;
  height: number;
  topPct: number;
  heightPct: number;
  rawTopY: number;
  rawBottomY: number;
  zIndex: number;
  maskImage: string;
}

interface InstrumentCurveProfile {
  seed: number;
  phase: number;
  freq1: number;
  freq2: number;
  amp1: number;
  amp2: number;
  riverPhase: number;
  actNames: [string, string, string, string];
}

const INSTRUMENT_PROFILES: Record<InstrumentType, InstrumentCurveProfile> = {
  keyboard: {
    seed: 11,
    phase: -0.35,
    freq1: 0.72,
    freq2: 0.29,
    amp1: 0.22,
    amp2: 0.06,
    riverPhase: 1.9,
    actNames: ['Meadow Keys', 'Keyboard Bridges', 'Castle Summit', 'Grand Conservatory'],
  },
  guitar: {
    seed: 23,
    phase: 0.45,
    freq1: 0.68,
    freq2: 0.31,
    amp1: 0.23,
    amp2: 0.055,
    riverPhase: -1.4,
    actNames: ['Woodland Trail', 'String Bridges', 'Treehouse Crown', 'Starlight Canopy'],
  },
  violin: {
    seed: 37,
    phase: 1.15,
    freq1: 0.75,
    freq2: 0.26,
    amp1: 0.22,
    amp2: 0.06,
    riverPhase: 2.6,
    actNames: ['Flowerbed Path', 'Bow Bridges', 'Alpine Summit', 'Glacier Amphitheater'],
  },
  bansuri: {
    seed: 53,
    phase: -1.05,
    freq1: 0.66,
    freq2: 0.33,
    amp1: 0.21,
    amp2: 0.065,
    riverPhase: 0.55,
    actNames: ['Lotus Shore', 'Bamboo Crossing', 'Pagoda Ascent', 'Moonlight Sanctuary'],
  },
};

const ACT_ACCENT_COLORS = ['#78C681', '#5A9AD6', '#F4607B', '#F6D781', '#594EAD'] as const;

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function deterministicHash(seed: number): number {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

export function toRomanNumeral(num: number): string {
  const map: Array<[number, string]> = [
    [10, 'X'],
    [9, 'IX'],
    [5, 'V'],
    [4, 'IV'],
    [1, 'I'],
  ];
  let n = Math.max(1, Math.floor(num));
  let out = '';
  for (const [val, sym] of map) {
    while (n >= val) {
      out += sym;
      n -= val;
    }
  }
  return out;
}

export function getActMetaForLessonNumber(
  lessonNumber: number,
  instrument: InstrumentType
): {
  actNumber: number;
  roman: string;
  difficulty: DynamicDifficultyLabel;
  difficultyTitle: string;
  actLabel: string;
  zoneTitle: string;
  accentColor: string;
} {
  const actNumber = Math.floor(Math.max(0, lessonNumber - 1) / LESSONS_PER_ACT) + 1;
  const roman = `Act ${toRomanNumeral(actNumber)}`;
  const profile = INSTRUMENT_PROFILES[instrument] || INSTRUMENT_PROFILES.keyboard;

  let difficulty: DynamicDifficultyLabel;
  let difficultyTitle: string;
  if (actNumber === 1) {
    difficulty = 'beginner';
    difficultyTitle = 'Beginner';
  } else if (actNumber === 2) {
    difficulty = 'intermediate';
    difficultyTitle = 'Intermediate';
  } else if (actNumber === 3) {
    difficulty = 'advanced';
    difficultyTitle = 'Advanced';
  } else {
    difficulty = 'mastery';
    difficultyTitle = 'Mastery';
  }

  const zoneTitle =
    profile.actNames[Math.min(actNumber - 1, profile.actNames.length - 1)] ||
    `${difficultyTitle} Realm`;
  const accentColor = ACT_ACCENT_COLORS[(actNumber - 1) % ACT_ACCENT_COLORS.length];

  return {
    actNumber,
    roman,
    difficulty,
    difficultyTitle,
    actLabel: `${roman} · ${difficultyTitle}`,
    zoneTitle,
    accentColor,
  };
}

/**
 * Computes a single smooth alternating S-curve coordinate for a given 1-based lessonNumber
 * inside a world with `totalLessons` lessons.
 */
export function computeDynamicNodeCoord(
  instrument: InstrumentType,
  lessonNumber: number,
  totalLessons: number,
  canvasWidth: number = DEFAULT_CANVAS_WIDTH,
  nodeSpacingY: number = DEFAULT_NODE_SPACING_Y,
  topHeadroom: number = DEFAULT_TOP_HEADROOM,
  bottomFooter: number = DEFAULT_BOTTOM_FOOTER
): { x: number; y: number; xPct: number; yPct: number; totalHeight: number } {
  const safeTotal = Math.max(1, totalLessons);
  const idx = Math.max(0, lessonNumber - 1);
  const totalHeight =
    topHeadroom + Math.max(safeTotal - 1, 1) * nodeSpacingY + bottomFooter;

  // Lesson 1 sits at the bottom meadow; Lesson N climbs cleanly to topHeadroom
  const y = Math.round(totalHeight - bottomFooter - idx * nodeSpacingY);

  const profile = INSTRUMENT_PROFILES[instrument] || INSTRUMENT_PROFILES.keyboard;

  // Smooth alternating Candy Crush S-curve sweeping organically between 22% and 78%
  const rawXNorm =
    0.5 +
    Math.sin(idx * profile.freq1 + profile.phase) * profile.amp1 +
    Math.cos(idx * profile.freq2 - profile.phase * 0.7) * profile.amp2;

  // Gently steer the final summit node toward center approach while staying organic
  let xNorm = clamp(rawXNorm, 0.22, 0.78);
  if (safeTotal > 1 && idx === safeTotal - 1) {
    xNorm = clamp(xNorm * 0.55 + 0.5 * 0.45, 0.34, 0.66);
  }

  const x = Math.round(xNorm * canvasWidth);
  const xPct = Number((xNorm * 100).toFixed(2));
  const yPct = Number(((y / totalHeight) * 100).toFixed(2));

  return { x, y, xPct, yPct, totalHeight };
}

/**
 * Generates a smooth SVG Cubic Bezier path connecting ordered waypoints with
 * natural Catmull-Rom tangents so the cobblestone road curves seamlessly.
 */
export function buildSmoothCubicRoadPath(
  points: Array<{ x: number; y: number }>
): string {
  if (points.length === 0) return '';
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;

  let d = `M ${points[0].x} ${points[0].y}`;
  const tension = 0.24;

  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(0, i - 1)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(points.length - 1, i + 2)];

    const cp1x = Math.round((p1.x + (p2.x - p0.x) * tension) * 10) / 10;
    const cp1y = Math.round((p1.y + (p2.y - p0.y) * tension) * 10) / 10;
    const cp2x = Math.round((p2.x - (p3.x - p1.x) * tension) * 10) / 10;
    const cp2y = Math.round((p2.y - (p3.y - p1.y) * tension) * 10) / 10;

    d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`;
  }

  return d;
}

/**
 * Evaluates the deterministic winding river X coordinate at any vertical Y position.
 */
function evaluateRiverX(
  y: number,
  totalHeight: number,
  canvasWidth: number,
  profile: InstrumentCurveProfile
): number {
  const normDepth = (totalHeight - y) / Math.max(1, DEFAULT_NODE_SPACING_Y);
  const riverNorm =
    0.5 +
    Math.sin(normDepth * 0.34 + profile.riverPhase) * 0.31 +
    Math.cos(normDepth * 0.17 - profile.riverPhase * 0.5) * 0.08;
  return Math.round(clamp(riverNorm, 0.12, 0.88) * canvasWidth);
}

/**
 * Generates the complete deterministic continuous Candy Crush adventure world layout
 * for ANY number of lessons (24, 36, 48, 60, 100+).
 */
export function generateContinuousWorldLayout(
  instrument: InstrumentType,
  lessons: KingdomLesson[],
  canvasWidth: number = DEFAULT_CANVAS_WIDTH,
  options?: ContinuousWorldLayoutOptions
): ContinuousWorldLayout {
  const profile = INSTRUMENT_PROFILES[instrument] || INSTRUMENT_PROFILES.keyboard;
  const nodeSpacingY =
    typeof options?.nodeSpacingY === 'number' && options.nodeSpacingY > 0
      ? options.nodeSpacingY
      : DEFAULT_NODE_SPACING_Y;
  const topHeadroom =
    typeof options?.topHeadroom === 'number' && options.topHeadroom >= 0
      ? options.topHeadroom
      : DEFAULT_TOP_HEADROOM;
  const bottomFooter =
    typeof options?.bottomFooter === 'number' && options.bottomFooter >= 0
      ? options.bottomFooter
      : DEFAULT_BOTTOM_FOOTER;

  const sortedLessons = [...lessons].sort((a, b) => a.lessonNumber - b.lessonNumber);
  const totalLessons = sortedLessons.length;
  const totalHeight =
    topHeadroom + Math.max(totalLessons - 1, 1) * nodeSpacingY + bottomFooter;

  // 1. Compute all lesson node positions deterministically (Lesson 1 at bottom -> Lesson N at top)
  const nodes: LayoutNodePosition[] = sortedLessons.map((lesson, idx) => {
    const seqNumber = idx + 1;
    const coord = computeDynamicNodeCoord(
      instrument,
      seqNumber,
      totalLessons,
      canvasWidth,
      nodeSpacingY,
      topHeadroom,
      bottomFooter
    );
    const actMeta = getActMetaForLessonNumber(lesson.lessonNumber || seqNumber, instrument);

    return {
      lessonId: lesson.id,
      lessonNumber: lesson.lessonNumber || seqNumber,
      x: coord.x,
      y: coord.y,
      xPct: coord.xPct,
      yPct: coord.yPct,
      actNumber: actMeta.actNumber,
      actLabel: actMeta.actLabel,
      difficulty: actMeta.difficulty,
      isBoss: Boolean(lesson.isBoss),
    };
  });

  // 2. Smooth cobblestone road path from bottom meadow entry through all nodes up to Summit Crown
  const summitPoint = {
    x: Math.round(canvasWidth * 0.5),
    y: Math.max(120, topHeadroom - 125),
    xPct: 50,
  };

  const roadWaypoints: Array<{ x: number; y: number }> = [];
  if (nodes.length > 0) {
    const first = nodes[0];
    roadWaypoints.push({
      x: Math.round(clamp(first.x + (first.x < canvasWidth * 0.5 ? -55 : 55), canvasWidth * 0.18, canvasWidth * 0.82)),
      y: Math.min(totalHeight - 28, first.y + Math.min(150, Math.round(nodeSpacingY * 1.02))),
    });
    for (const n of nodes) {
      roadWaypoints.push({ x: n.x, y: n.y });
    }
    roadWaypoints.push({ x: summitPoint.x, y: summitPoint.y });
  }
  const roadPathD = buildSmoothCubicRoadPath(roadWaypoints);

  // 3. Continuous meandering turquoise river from summit falls down to lower meadow
  const riverPoints: Array<{ x: number; y: number }> = [];
  const riverStepY = 185;
  for (let y = totalHeight + 20; y >= 220; y -= riverStepY) {
    riverPoints.push({
      x: evaluateRiverX(y, totalHeight, canvasWidth, profile),
      y,
    });
  }
  riverPoints.push({
    x: Math.round(canvasWidth * (instrument === 'violin' ? 0.28 : 0.76)),
    y: 190,
  });
  const riverPathD = buildSmoothCubicRoadPath(riverPoints);

  // 4. Dynamic Act Gateways (between Act I->II at 12->13, Act II->III at 24->25, Act III->IV at 36->37, etc.)
  const actGateways: ActGatewayLandmark[] = [];
  const totalActs = Math.max(1, Math.ceil(totalLessons / LESSONS_PER_ACT));

  for (let actIdx = 2; actIdx <= totalActs; actIdx++) {
    const boundaryLessonBefore = (actIdx - 1) * LESSONS_PER_ACT;
    const nodeBefore = nodes[boundaryLessonBefore - 1];
    const nodeAfter = nodes[boundaryLessonBefore];
    if (!nodeBefore || !nodeAfter) continue;

    const meta = getActMetaForLessonNumber(boundaryLessonBefore + 1, instrument);
    const gx = Math.round((nodeBefore.x + nodeAfter.x) / 2);
    const gy = Math.round((nodeBefore.y + nodeAfter.y) / 2);
    const endLesson = Math.min(totalLessons, actIdx * LESSONS_PER_ACT);

    actGateways.push({
      actNumber: actIdx,
      roman: meta.roman,
      title: `${meta.roman} · ${meta.difficultyTitle}`,
      subtitle: `${meta.zoneTitle} · Lessons ${boundaryLessonBefore + 1}–${endLesson}`,
      difficulty: meta.difficulty,
      startLesson: boundaryLessonBefore + 1,
      endLesson,
      x: gx,
      y: gy,
      xPct: Number(((gx / canvasWidth) * 100).toFixed(2)),
      accentColor: meta.accentColor,
    });
  }

  // 5. Biome Zones (covering every Act present in the curriculum)
  const biomeZones: WorldBiomeZone[] = [];
  for (let actIdx = 1; actIdx <= totalActs; actIdx++) {
    const startLesson = (actIdx - 1) * LESSONS_PER_ACT + 1;
    const endLesson = Math.min(totalLessons, actIdx * LESSONS_PER_ACT);
    const firstInAct = nodes[startLesson - 1];
    const lastInAct = nodes[endLesson - 1];
    const meta = getActMetaForLessonNumber(startLesson, instrument);

    const topY =
      actIdx === totalActs
        ? 0
        : Math.max(0, (lastInAct ? lastInAct.y : topHeadroom) - Math.round(nodeSpacingY * 0.5));
    const bottomY =
      actIdx === 1
        ? totalHeight
        : Math.min(totalHeight, (firstInAct ? firstInAct.y : totalHeight) + Math.round(nodeSpacingY * 0.5));

    biomeZones.push({
      actNumber: actIdx,
      roman: meta.roman,
      title: meta.zoneTitle,
      difficultyLabel: meta.difficultyTitle,
      startLesson,
      endLesson,
      topY,
      bottomY,
      accentColor: meta.accentColor,
    });
  }

  // 6. Deterministic Decorative Landmarks (Bridges at river crossings + lush off-path scenery)
  const landmarks: WorldDecorativeLandmark[] = [];
  const scenicKinds: DecorativeLandmarkKind[] = [
    'tree_cluster',
    'flower_garden',
    'cottage',
    'mushroom_ring',
    'gazebo',
    'lantern',
    'pond',
    'waterfall',
  ];

  // 6a. Place instrument-themed bridges wherever the road crosses the winding river
  for (let i = 0; i < nodes.length - 1; i++) {
    const curr = nodes[i];
    const next = nodes[i + 1];
    const rCurr = evaluateRiverX(curr.y, totalHeight, canvasWidth, profile);
    const rNext = evaluateRiverX(next.y, totalHeight, canvasWidth, profile);
    const dCurr = curr.x - rCurr;
    const dNext = next.x - rNext;

    if ((dCurr <= 0 && dNext >= 0) || (dCurr >= 0 && dNext <= 0)) {
      const denom = Math.abs(dCurr) + Math.abs(dNext) || 1;
      const frac = Math.abs(dCurr) / denom;
      const bx = Math.round(curr.x + (next.x - curr.x) * frac);
      const by = Math.round(curr.y + (next.y - curr.y) * frac);
      const angle = (Math.atan2(next.y - curr.y, next.x - curr.x) * 180) / Math.PI + 90;

      landmarks.push({
        id: `bridge-${i + 1}`,
        kind: 'bridge',
        x: bx,
        y: by,
        xPct: Number(((bx / canvasWidth) * 100).toFixed(2)),
        side: 'center',
        scale: 1,
        rotation: Math.round(clamp(angle, -28, 28)),
        variant: i % 3,
        actNumber: curr.actNumber,
      });
    }
  }

  // 6b. Place lush off-path cottages, trees, gardens, mushrooms, waterfalls & lanterns safely clear of nodes
  for (let i = 0; i < nodes.length; i++) {
    const node = nodes[i];
    const h1 = deterministicHash(i * 19 + profile.seed * 3.7);
    const h2 = deterministicHash(i * 31 + profile.seed * 7.3);
    const h3 = deterministicHash(i * 47 + profile.seed * 11.1);

    // Primary scenic feature on the opposite margin from the road node
    const primarySide: 'left' | 'right' = node.xPct >= 50 ? 'left' : 'right';
    const primaryXNorm =
      primarySide === 'left'
        ? clamp(0.06 + h1 * 0.14, 0.05, Math.max(0.08, node.xPct / 100 - 0.18))
        : clamp(0.8 + h1 * 0.14, Math.min(0.92, node.xPct / 100 + 0.18), 0.95);

    const primaryKind = scenicKinds[Math.floor(h2 * scenicKinds.length) % scenicKinds.length];
    const px = Math.round(primaryXNorm * canvasWidth);
    const py = Math.round(node.y + (h3 - 0.5) * 68);

    landmarks.push({
      id: `decor-primary-${i + 1}`,
      kind: primaryKind,
      x: px,
      y: py,
      xPct: Number((primaryXNorm * 100).toFixed(2)),
      side: primarySide,
      scale: Number((0.86 + h3 * 0.34).toFixed(2)),
      rotation: Math.round((h1 - 0.5) * 12),
      variant: Math.floor(h2 * 4),
      actNumber: node.actNumber,
    });

    // Secondary soft foliage / garden accent on every other band for lush visual richness
    if (i % 2 === 0) {
      const secSide: 'left' | 'right' = primarySide === 'left' ? 'right' : 'left';
      const secXNorm =
        secSide === 'left'
          ? clamp(0.04 + h3 * 0.09, 0.04, Math.max(0.06, node.xPct / 100 - 0.16))
          : clamp(0.87 + h3 * 0.09, Math.min(0.94, node.xPct / 100 + 0.16), 0.96);

      const secondaryKinds: DecorativeLandmarkKind[] = [
        'tree_cluster',
        'flower_garden',
        'lantern',
        'mushroom_ring',
      ];
      const secKind = secondaryKinds[i % secondaryKinds.length];

      landmarks.push({
        id: `decor-accent-${i + 1}`,
        kind: secKind,
        x: Math.round(secXNorm * canvasWidth),
        y: Math.round(node.y - 42 + h1 * 84),
        xPct: Number((secXNorm * 100).toFixed(2)),
        side: secSide,
        scale: Number((0.75 + h2 * 0.28).toFixed(2)),
        rotation: Math.round((h3 - 0.5) * 10),
        variant: (i + 1) % 4,
        actNumber: node.actNumber,
      });
    }
  }

  return {
    instrument,
    canvasWidth,
    totalHeight,
    nodeSpacingY,
    topHeadroom,
    bottomFooter,
    totalLessons,
    nodes,
    roadPathD,
    riverPathD,
    actGateways,
    biomeZones,
    landmarks,
    summitPoint,
  };
}

/**
 * Computes the seamless vertically stacked painted 3D multi-biome bands for ANY
 * curriculum length (`Math.max(3, Math.ceil(totalLessons / 12))`).
 *
 * - Top Summit band ALWAYS crowns the top with Act III artwork (`act3`).
 * - Bottom Entrance band ALWAYS anchors the bottom meadow with Act I artwork (`act1`).
 * - Middle bands seamlessly alternate Act II / Act I with gentle horizontal mirror
 *   variation so curricula with 36, 48, 60, or 100+ lessons scale infinitely.
 * - Each band overlaps adjacent bands (~12–20% feathered overlap) with exact CSS
 *   vertical feather masks and top-over-bottom z-index stacking for 100% opaque,
 *   zero-seam transitions right across every Act Transition Gateway.
 */
export function computePaintedBiomeBands(
  layout: ContinuousWorldLayout
): PaintedBiomeBand[] {
  const totalHeight = Math.max(1, layout.totalHeight);
  const bandCount = Math.max(3, Math.ceil(layout.totalLessons / LESSONS_PER_ACT));

  const rawSpans: Array<{ rawTopY: number; rawBottomY: number }> = [];

  if (layout.biomeZones.length >= 3 && layout.biomeZones.length === bandCount) {
    // Sort top-to-bottom (highest actNumber at top -> Act I at bottom)
    const zonesTopToBottom = [...layout.biomeZones].sort(
      (a, b) => b.actNumber - a.actNumber
    );
    for (let i = 0; i < zonesTopToBottom.length; i++) {
      const zone = zonesTopToBottom[i];
      rawSpans.push({
        rawTopY: i === 0 ? 0 : zone.topY,
        rawBottomY: i === zonesTopToBottom.length - 1 ? totalHeight : zone.bottomY,
      });
    }
  } else {
    // Curricula with < 3 acts (e.g. 24 lessons) still get all 3 painted biome bands
    const topSplit = Math.round(totalHeight * 0.36);
    const bottomSplit = Math.round(totalHeight * 0.68);
    rawSpans.push(
      { rawTopY: 0, rawBottomY: topSplit },
      { rawTopY: topSplit, rawBottomY: bottomSplit },
      { rawTopY: bottomSplit, rawBottomY: totalHeight }
    );
  }

  return rawSpans.map((span, idx) => {
    const rawH = Math.max(1, span.rawBottomY - span.rawTopY);
    const isTop = idx === 0;
    const isBottom = idx === rawSpans.length - 1;

    let position: PaintedBiomePosition;
    let tier: PaintedBiomeTier;
    let mirrorX = false;
    let overlapUp = 0;
    let overlapDown = 0;
    let maskImage: string;

    if (isTop) {
      position = 'top';
      tier = 'act3';
      mirrorX = false;
      overlapUp = 0;
      overlapDown = Math.round(rawH * 0.16);
      maskImage = 'linear-gradient(to bottom, black 0%, black 84%, transparent 100%)';
    } else if (isBottom) {
      position = 'bottom';
      tier = 'act1';
      mirrorX = false;
      overlapUp = Math.round(rawH * 0.2);
      overlapDown = 0;
      maskImage = 'linear-gradient(to bottom, transparent 0%, black 14%, black 100%)';
    } else {
      position = 'middle';
      const midIdx = idx - 1;
      tier = midIdx % 2 === 0 ? 'act2' : 'act1';
      // Gently alternate horizontal mirror on expanded bands (> 36 lessons)
      mirrorX =
        midIdx > 0 &&
        (Math.floor(midIdx / 2) % 2 === 1 ||
          (idx === rawSpans.length - 2 && tier === 'act1'));
      overlapUp = Math.round(rawH * 0.19);
      overlapDown = Math.round(rawH * 0.16);
      maskImage =
        'linear-gradient(to bottom, transparent 0%, black 12%, black 86%, transparent 100%)';
    }

    const topY = Math.max(0, span.rawTopY - overlapUp);
    const bottomY = Math.min(totalHeight, span.rawBottomY + overlapDown);
    const height = Math.max(1, bottomY - topY);

    return {
      id: `biome-band-${idx}-${tier}`,
      bandIndex: idx,
      tier,
      position,
      mirrorX,
      topY,
      bottomY,
      height,
      topPct: Number(((topY / totalHeight) * 100).toFixed(4)),
      heightPct: Number(((height / totalHeight) * 100).toFixed(4)),
      rawTopY: span.rawTopY,
      rawBottomY: span.rawBottomY,
      zIndex: rawSpans.length - idx,
      maskImage,
    };
  });
}
