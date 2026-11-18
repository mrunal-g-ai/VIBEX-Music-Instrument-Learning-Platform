/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { InstrumentType } from '../types/vibex';
import { KingdomLesson } from '../types/kingdomAdventure';
import { PracticeMapLesson } from '../types/practiceMapCurriculum';
import { EducationalAnimatedLesson } from '../types/animatedLessonEngine';
import { PianoLesson } from '../types/pianoKingdom';
import { getKingdomByInstrument } from '../data/kingdoms/kingdomRegistry';
import { getAllLessonsByInstrument } from '../data/practiceMapDatabase';
import { getPianoKingdomLessonById } from '../data/pianoKingdomCurriculum';
import { ANIMATED_LESSONS_COLLECTION } from '../data/animatedLessonsCollection';
import { UnifiedKingdomProgressService } from './unifiedKingdomProgressService';
import {
  ContinuousWorldLayout,
  DEFAULT_CANVAS_WIDTH,
  DynamicDifficultyLabel,
  computeDynamicNodeCoord,
  generateContinuousWorldLayout,
} from './mapLayoutEngine';

export type MapNodeStatus = 'locked' | 'unlocked' | 'in_progress' | 'completed';

export interface ResolvedMapLessonNode {
  lesson: KingdomLesson;
  lessonNumber: number;
  status: MapNodeStatus;
  stars: number;
  x: number;
  y: number;
  xPct: number;
  yPct: number;
  actNumber: number;
  actLabel: string;
  difficulty: DynamicDifficultyLabel;
  isBoss: boolean;
  /** Real existing curriculum data reference (no duplicated records) */
  pianoLessonRef?: PianoLesson;
  practiceMapLessonRef?: PracticeMapLesson;
  animatedLessonRef?: EducationalAnimatedLesson;
}

export interface ResolvedContinuousWorldMap {
  layout: ContinuousWorldLayout;
  nodes: ResolvedMapLessonNode[];
}

/**
 * Dynamically computes stepping-stone coordinates along the continuous Candy Crush
 * winding S-curve pathway for any curriculum length (zero hardcoded node cap).
 */
export function computePathwayNodeCoords(
  instrument: InstrumentType,
  lessonNumber: number,
  totalLessons?: number,
  canvasWidth: number = DEFAULT_CANVAS_WIDTH
): { x: number; y: number } {
  const resolvedTotal =
    typeof totalLessons === 'number' && totalLessons > 0
      ? totalLessons
      : getKingdomByInstrument(instrument).lessons.length;

  const { x, y } = computeDynamicNodeCoord(
    instrument,
    lessonNumber,
    resolvedTotal,
    canvasWidth
  );
  return { x, y };
}

/**
 * Resolves the full continuous world layout AND every dynamic curriculum lesson node
 * for the active instrument, linking each node to persisted progress and pedagogy assets.
 */
export function resolveContinuousWorldMap(
  instrument: InstrumentType,
  progressService: UnifiedKingdomProgressService = UnifiedKingdomProgressService.getInstance(),
  canvasWidth: number = DEFAULT_CANVAS_WIDTH
): ResolvedContinuousWorldMap {
  const kingdom = getKingdomByInstrument(instrument);
  const sortedLessons = [...kingdom.lessons].sort(
    (a, b) => a.lessonNumber - b.lessonNumber
  );
  const layout = generateContinuousWorldLayout(instrument, sortedLessons, canvasWidth);

  const practiceLessons = getAllLessonsByInstrument(instrument);
  const instrumentAnimations = Object.values(ANIMATED_LESSONS_COLLECTION).filter(
    (a) => a.instrument === instrument
  );

  const layoutByLessonId = new Map(layout.nodes.map((n) => [n.lessonId, n]));

  const nodes: ResolvedMapLessonNode[] = sortedLessons.map((lesson, idx) => {
    const status = progressService.getLessonStatus(instrument, lesson.id);
    const stars = progressService.getLessonStars(instrument, lesson.id);
    const layoutNode = layoutByLessonId.get(lesson.id) || layout.nodes[idx];

    const pianoLessonRef =
      instrument === 'keyboard' ? getPianoKingdomLessonById(lesson.id) : undefined;

    const practiceMapLessonRef =
      practiceLessons.length > 0
        ? practiceLessons[idx % practiceLessons.length]
        : undefined;

    const animatedLessonRef =
      instrumentAnimations.length > 0 && idx < instrumentAnimations.length
        ? instrumentAnimations[idx]
        : undefined;

    return {
      lesson,
      lessonNumber: lesson.lessonNumber,
      status,
      stars,
      x: layoutNode.x,
      y: layoutNode.y,
      xPct: layoutNode.xPct,
      yPct: layoutNode.yPct,
      actNumber: layoutNode.actNumber,
      actLabel: layoutNode.actLabel,
      difficulty: layoutNode.difficulty,
      isBoss: Boolean(lesson.isBoss),
      pianoLessonRef,
      practiceMapLessonRef,
      animatedLessonRef,
    };
  });

  return { layout, nodes };
}

/**
 * Resolves all authoritative curriculum nodes for the active instrument's adventure map,
 * scaling automatically to whatever number of lessons exist in the kingdom (24, 36, 60, 100+).
 */
export function resolveMapLessonNodes(
  instrument: InstrumentType,
  progressService: UnifiedKingdomProgressService = UnifiedKingdomProgressService.getInstance(),
  canvasWidth: number = DEFAULT_CANVAS_WIDTH
): ResolvedMapLessonNode[] {
  return resolveContinuousWorldMap(instrument, progressService, canvasWidth).nodes;
}
