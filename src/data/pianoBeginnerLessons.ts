/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Complete 100-Lesson Acoustic Piano Curriculum (10 Stages × 10 Lessons)
 * Audio-only detection & finger-number guidance (strictly zero camera usage,
 * zero electronic keyboard voices/arranger controls, and natural acoustic piano sound only).
 */

export * from './pianoCurriculumTypes';

import {
  PIANO_STAGES,
  PianoBeginnerLesson,
  PianoStageMeta,
} from './pianoCurriculumTypes';
import { PIANO_LESSONS_STAGES_1_TO_5 } from './pianoCurriculumStages1to5';
import { PIANO_LESSONS_STAGES_6_TO_10 } from './pianoCurriculumStages6to10';

export const PIANO_BEGINNER_LESSONS: PianoBeginnerLesson[] = [
  ...PIANO_LESSONS_STAGES_1_TO_5,
  ...PIANO_LESSONS_STAGES_6_TO_10,
];

export function getPianoBeginnerLesson(lessonNumber: number): PianoBeginnerLesson {
  const idx = Math.max(0, Math.min(PIANO_BEGINNER_LESSONS.length - 1, lessonNumber - 1));
  return PIANO_BEGINNER_LESSONS[idx];
}

export function getPianoStageForLesson(lessonNumber: number): PianoStageMeta {
  const clamped = Math.max(1, Math.min(100, lessonNumber));
  const stageIdx = Math.floor((clamped - 1) / 10);
  return PIANO_STAGES[stageIdx] || PIANO_STAGES[0];
}
