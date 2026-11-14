/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { InstrumentType } from '../types/vibex';
import {
  PracticeMapChapter,
  PracticeMapLesson,
  PracticeMapLevelId,
} from '../types/practiceMapCurriculum';
import { GUITAR_PRACTICE_CHAPTERS } from './practiceMap/guitarPracticeCurriculum';
import { KEYBOARD_PRACTICE_CHAPTERS } from './practiceMap/keyboardPracticeCurriculum';
import { VIOLIN_PRACTICE_CHAPTERS } from './practiceMap/violinPracticeCurriculum';
import { BANSURI_PRACTICE_CHAPTERS } from './practiceMap/bansuriPracticeCurriculum';

/**
 * Aggregated master practice map chapters registry across all four instruments
 */
export const ALL_PRACTICE_MAP_CHAPTERS: PracticeMapChapter[] = [
  ...GUITAR_PRACTICE_CHAPTERS,
  ...KEYBOARD_PRACTICE_CHAPTERS,
  ...VIOLIN_PRACTICE_CHAPTERS,
  ...BANSURI_PRACTICE_CHAPTERS,
];

/**
 * Get all chapters for a given instrument in sequential order
 */
export function getChaptersByInstrument(instrument: InstrumentType): PracticeMapChapter[] {
  switch (instrument) {
    case 'guitar':
      return GUITAR_PRACTICE_CHAPTERS;
    case 'keyboard':
      return KEYBOARD_PRACTICE_CHAPTERS;
    case 'violin':
      return VIOLIN_PRACTICE_CHAPTERS;
    case 'bansuri':
      return BANSURI_PRACTICE_CHAPTERS;
    default:
      return [];
  }
}

/**
 * Get all chapters for a specific instrument and learning level
 */
export function getChaptersByLevel(
  instrument: InstrumentType,
  level: PracticeMapLevelId
): PracticeMapChapter[] {
  return getChaptersByInstrument(instrument).filter((ch) => ch.level === level);
}

/**
 * Get all lessons for an instrument flattened in sequential learning order
 */
export function getAllLessonsByInstrument(instrument: InstrumentType): PracticeMapLesson[] {
  const chapters = getChaptersByInstrument(instrument);
  return chapters.flatMap((ch) => ch.lessons);
}

/**
 * Find a specific lesson by ID across the entire database
 */
export function getPracticeLessonById(lessonId: string): PracticeMapLesson | undefined {
  for (const chapter of ALL_PRACTICE_MAP_CHAPTERS) {
    const found = chapter.lessons.find((l) => l.id === lessonId);
    if (found) return found;
  }
  return undefined;
}

/**
 * Find the next sequential lesson given a current lesson ID
 */
export function getNextPracticeLesson(currentLessonId: string): PracticeMapLesson | undefined {
  const current = getPracticeLessonById(currentLessonId);
  if (!current) return undefined;

  // If explicit unlockNextLessonId is defined
  if (current.completionRequirements.unlockNextLessonId) {
    const nextExplicit = getPracticeLessonById(current.completionRequirements.unlockNextLessonId);
    if (nextExplicit) return nextExplicit;
  }

  // Otherwise find next in sequential instrument list
  const allLessons = getAllLessonsByInstrument(current.instrument);
  const currentIndex = allLessons.findIndex((l) => l.id === currentLessonId);
  if (currentIndex >= 0 && currentIndex < allLessons.length - 1) {
    return allLessons[currentIndex + 1];
  }

  return undefined;
}

/**
 * Get all lessons belonging to a specific chapter
 */
export function getLessonsByChapter(chapterId: string): PracticeMapLesson[] {
  const chapter = ALL_PRACTICE_MAP_CHAPTERS.find((ch) => ch.id === chapterId);
  return chapter ? chapter.lessons : [];
}
