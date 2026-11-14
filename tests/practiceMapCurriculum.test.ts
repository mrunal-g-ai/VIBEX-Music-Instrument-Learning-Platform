/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { test, describe, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { InstrumentType } from '../src/types/vibex';
import {
  ALL_PRACTICE_MAP_CHAPTERS,
  getChaptersByInstrument,
  getChaptersByLevel,
  getAllLessonsByInstrument,
  getPracticeLessonById,
  getNextPracticeLesson,
} from '../src/data/practiceMapDatabase';
import {
  PRACTICE_MAP_LEVELS,
  PracticeMapLevelId,
} from '../src/types/practiceMapCurriculum';
import { PracticeMapProgressService } from '../src/services/practiceMapProgressService';

describe('Practice Map Curriculum Master Database', () => {
  const instruments: InstrumentType[] = ['guitar', 'keyboard', 'violin', 'bansuri'];
  const allLevelIds: PracticeMapLevelId[] = [
    'level_1',
    'level_2',
    'level_3',
    'level_4',
    'level_5',
    'level_6',
  ];

  test('contains registered chapters for all 4 instruments', () => {
    for (const inst of instruments) {
      const chapters = getChaptersByInstrument(inst);
      assert.ok(
        chapters.length >= 10,
        `Expected ${inst} to have >= 10 chapters, found ${chapters.length}`
      );
    }
  });

  test('guarantees 100% coverage across all 6 levels for every instrument', () => {
    for (const inst of instruments) {
      for (const levelId of allLevelIds) {
        const chaptersAtLevel = getChaptersByLevel(inst, levelId);
        assert.ok(
          chaptersAtLevel.length >= 1,
          `Expected ${inst} to have chapters at ${levelId}`
        );

        const lessonsAtLevel = chaptersAtLevel.flatMap((ch) => ch.lessons);
        assert.ok(
          lessonsAtLevel.length >= 1,
          `Expected ${inst} to have lessons at ${levelId}`
        );
      }
    }
  });

  test('strictly validates all 14 mandatory educational points for every lesson', () => {
    let totalLessonsCount = 0;

    for (const chapter of ALL_PRACTICE_MAP_CHAPTERS) {
      assert.ok(chapter.id, 'Chapter ID must exist');
      assert.ok(chapter.title, 'Chapter Title must exist');
      assert.ok(chapter.lessons.length > 0, `Chapter ${chapter.id} must have lessons`);

      for (const lesson of chapter.lessons) {
        totalLessonsCount++;

        // 1. Identification & Titles
        assert.match(lesson.id, /^[GKVEB]\d+\.\d+\.\d+$/);
        assert.ok(lesson.title);
        assert.ok(lesson.subtitle);
        assert.ok(lesson.estimatedMinutes > 0);
        assert.strictEqual(lesson.chapterId, chapter.id);
        assert.strictEqual(lesson.instrument, chapter.instrument);
        assert.strictEqual(lesson.level, chapter.level);

        // 2. Learning Objectives (>= 3 actionable points)
        assert.ok(
          lesson.learningObjectives.length >= 3,
          `Lesson ${lesson.id} must have at least 3 learning objectives`
        );

        // 3. Prerequisites
        assert.ok(Array.isArray(lesson.prerequisites));

        // 4. Detailed Theory (substantial educational explanation)
        assert.ok(
          lesson.detailedTheory.length >= 80,
          `Lesson ${lesson.id} detailedTheory too short (${lesson.detailedTheory.length})`
        );

        // 5. Important Concepts (>= 2 defined terms)
        assert.ok(
          lesson.importantConcepts.length >= 2,
          `Lesson ${lesson.id} must have at least 2 important concepts, found ${lesson.importantConcepts.length}`
        );
        for (const concept of lesson.importantConcepts) {
          assert.ok(concept.term, `Concept in ${lesson.id} missing term`);
          assert.ok(concept.definition, `Concept in ${lesson.id} missing definition`);
        }

        // 6. Instrument-Specific Diagram
        assert.ok(lesson.diagram, `Lesson ${lesson.id} missing diagram`);
        assert.ok(lesson.diagram.title);
        assert.ok(lesson.diagram.caption);
        assert.ok(
          ['fretboard', 'keyboard', 'fingerboard', 'bansuri_holes', 'notation', 'schematic'].includes(
            lesson.diagram.type
          ),
          `Invalid diagram type in ${lesson.id}: ${lesson.diagram.type}`
        );
        assert.ok(lesson.diagram.keyElements.length >= 2);

        // 7. Step-by-Step Instructions (>= 3 steps with mechanical cues and visual focus)
        assert.ok(
          lesson.stepByStepInstructions.length >= 3,
          `Lesson ${lesson.id} must have >= 3 steps`
        );
        for (const step of lesson.stepByStepInstructions) {
          assert.ok(step.stepNumber > 0);
          assert.ok(step.title);
          assert.ok(step.instruction);
          assert.ok(step.mechanicalCue);
          assert.ok(step.visualFocus);
        }

        // 8. Practical Exercises (Guided + Independent)
        assert.ok(lesson.guidedExercise);
        assert.ok(lesson.guidedExercise.prompt);
        assert.ok(lesson.guidedExercise.targetTempoBpm > 0);
        assert.ok(lesson.guidedExercise.repetitions > 0);

        assert.ok(lesson.independentExercise);
        assert.ok(lesson.independentExercise.prompt);
        assert.ok(lesson.independentExercise.dailyGoalMinutes > 0);
        assert.ok(lesson.independentExercise.repetitions > 0);

        // 9 & 10. Common Mistakes & Correction Guidance
        assert.ok(
          lesson.commonMistakes.length >= 1,
          `Lesson ${lesson.id} must have >= 1 common mistake`
        );
        for (const mistake of lesson.commonMistakes) {
          assert.ok(mistake.mistake);
          assert.ok(mistake.rootCause);
          assert.ok(mistake.tactileFix);
        }

        // 11. Knowledge Assessment Quiz
        assert.ok(lesson.quiz.length >= 1, `Lesson ${lesson.id} must have >= 1 quiz question`);
        for (const q of lesson.quiz) {
          assert.ok(q.prompt);
          assert.ok(q.options.length >= 2);
          assert.ok(q.correctIndex >= 0 && q.correctIndex < q.options.length);
          assert.ok(q.explanation);
        }

        // 12. Lesson Summary
        assert.ok(lesson.lessonSummary);
        assert.ok(lesson.lessonSummary.keyTakeaways.length >= 2);
        assert.ok(lesson.lessonSummary.muscleMemoryAnchor);

        // 13. Practice Homework
        assert.ok(lesson.practiceHomework);
        assert.ok(lesson.practiceHomework.dailyDrill);
        assert.ok(lesson.practiceHomework.targetRepetitions > 0);

        // 14. Completion Requirements
        assert.ok(lesson.completionRequirements);
        assert.ok(lesson.completionRequirements.minQuizScorePercent >= 80);
        assert.strictEqual(typeof lesson.completionRequirements.practiceVerificationRequired, 'boolean');
      }
    }

    assert.ok(totalLessonsCount >= 80, `Expected >= 80 total lessons, found ${totalLessonsCount}`);
  });

  test('correctly resolves next sequential lesson via getNextPracticeLesson', () => {
    const firstGuitar = getPracticeLessonById('G1.1.1');
    assert.ok(firstGuitar);

    const secondGuitar = getNextPracticeLesson('G1.1.1');
    assert.ok(secondGuitar);
    assert.strictEqual(secondGuitar?.id, 'G1.1.2');

    const firstKeyboard = getPracticeLessonById('K1.1.1');
    assert.ok(firstKeyboard);
    const secondKeyboard = getNextPracticeLesson('K1.1.1');
    assert.ok(secondKeyboard);
    assert.strictEqual(secondKeyboard?.id, 'K1.1.2');
  });
});

describe('PracticeMapProgressService Progression Logic', () => {
  let service: PracticeMapProgressService;

  beforeEach(() => {
    service = PracticeMapProgressService.getInstance();
    service.resetProgress();
  });

  test('marks the very first lesson of an instrument as not_started and future lessons as locked', () => {
    const guitarLessons = getAllLessonsByInstrument('guitar');
    assert.ok(guitarLessons.length > 1);

    const firstLesson = guitarLessons[0];
    const secondLesson = guitarLessons[1];

    assert.strictEqual(service.getLessonStatus(firstLesson, guitarLessons), 'not_started');
    assert.strictEqual(service.getLessonStatus(secondLesson, guitarLessons), 'locked');
  });

  test('unlocks the second lesson when the first lesson is completed', () => {
    const guitarLessons = getAllLessonsByInstrument('guitar');
    const firstLesson = guitarLessons[0];
    const secondLesson = guitarLessons[1];

    service.markLessonCompleted(firstLesson.id, 'guitar', 100, 300);
    assert.strictEqual(service.isLessonCompleted(firstLesson.id), true);
    assert.strictEqual(service.getLessonStatus(firstLesson, guitarLessons), 'completed');
    assert.strictEqual(service.getLessonStatus(secondLesson, guitarLessons), 'not_started');
  });

  test('computes instrument stats accurately', () => {
    const guitarLessons = getAllLessonsByInstrument('guitar');
    const initialStats = service.getInstrumentStats(guitarLessons);
    assert.strictEqual(initialStats.total, guitarLessons.length);
    assert.strictEqual(initialStats.completed, 0);
    assert.strictEqual(initialStats.percentage, 0);

    // Complete 2 lessons
    service.markLessonCompleted(guitarLessons[0].id, 'guitar', 100, 300);
    service.markLessonCompleted(guitarLessons[1].id, 'guitar', 100, 300);

    const updatedStats = service.getInstrumentStats(guitarLessons);
    assert.strictEqual(updatedStats.completed, 2);
    assert.strictEqual(updatedStats.percentage, Math.round((2 / guitarLessons.length) * 100));
    assert.strictEqual(updatedStats.nextLesson?.id, guitarLessons[2].id);
  });
});
