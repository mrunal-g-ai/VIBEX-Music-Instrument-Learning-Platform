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

export type MapNodeStatus = 'locked' | 'unlocked' | 'in_progress' | 'completed';

export interface ResolvedMapLessonNode {
  lesson: KingdomLesson;
  lessonNumber: number;
  status: MapNodeStatus;
  stars: number;
  x: number;
  y: number;
  isBoss: boolean;
  /** Real existing curriculum data reference (no duplicated records) */
  pianoLessonRef?: PianoLesson;
  practiceMapLessonRef?: PracticeMapLesson;
  animatedLessonRef?: EducationalAnimatedLesson;
}

/**
 * Computes 24 visually balanced stepping-stone coordinates along the winding sunlit
 * pathway (from bottom foreground entrance y=1510 up to summit landmark y=365)
 * inside the 900x1600 illustrated 2.5D worlds.
 */
export function computePathwayNodeCoords(
  instrument: InstrumentType,
  lessonNumber: number
): { x: number; y: number } {
  const t = (lessonNumber - 1) / 23; // 0 = bottom entrance, 1 = summit landmark
  const y = Math.round(1505 - t * 1145);

  // Instrument-tailored smooth S-curve matching each world's illustrated sunlit pathway
  let xOffset: number;
  switch (instrument) {
    case 'guitar':
      xOffset = Math.sin(t * Math.PI * 3.1 + 0.4) * 145;
      break;
    case 'violin':
      xOffset = Math.sin(t * Math.PI * 3.0 - 0.35) * 140;
      break;
    case 'bansuri':
      xOffset = Math.sin(t * Math.PI * 2.9 + 0.15) * 135;
      break;
    case 'keyboard':
    default:
      xOffset = Math.sin(t * Math.PI * 3.2 - 0.2) * 145;
      break;
  }

  const x = Math.round(450 + xOffset);
  return { x, y };
}

/**
 * Resolves the authoritative 24 curriculum nodes for the active instrument's adventure map,
 * linking every node to real saved progress and existing curriculum/video/animated records.
 */
export function resolveMapLessonNodes(
  instrument: InstrumentType,
  progressService: UnifiedKingdomProgressService = UnifiedKingdomProgressService.getInstance()
): ResolvedMapLessonNode[] {
  const kingdom = getKingdomByInstrument(instrument);
  const practiceLessons = getAllLessonsByInstrument(instrument);
  const instrumentAnimations = Object.values(ANIMATED_LESSONS_COLLECTION).filter(
    (a) => a.instrument === instrument
  );

  return kingdom.lessons.map((lesson, idx) => {
    const status = progressService.getLessonStatus(instrument, lesson.id);
    const stars = progressService.getLessonStars(instrument, lesson.id);
    const { x, y } = computePathwayNodeCoords(instrument, lesson.lessonNumber);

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
      x,
      y,
      isBoss: Boolean(lesson.isBoss),
      pianoLessonRef,
      practiceMapLessonRef,
      animatedLessonRef,
    };
  });
}
