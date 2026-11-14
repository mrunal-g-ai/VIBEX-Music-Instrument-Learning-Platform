/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import {
  CURRICULUM_CHAPTERS,
  COMPLETE_LESSONS_DATABASE,
} from '../src/data/curriculumDatabase';
import {
  CURRICULUM_LEVELS_METADATA,
  CurriculumLevelId,
} from '../src/types/curriculumMaster';
import { InstrumentType } from '../src/types/vibex';

describe('VIBEX Complete Music Education Curriculum Suite (19-Point Specification)', () => {
  const instruments: InstrumentType[] = ['guitar', 'keyboard', 'violin', 'bansuri'];
  const expectedLevels: CurriculumLevelId[] = [
    'level_1',
    'level_2',
    'level_3',
    'level_4',
    'level_5',
    'level_6',
  ];

  test('should validate 6-level progressive metadata structure and consistency', () => {
    assert.equal(Object.keys(CURRICULUM_LEVELS_METADATA).length, 6);
    for (const lvl of expectedLevels) {
      const meta = CURRICULUM_LEVELS_METADATA[lvl];
      assert.ok(meta, `Missing level metadata for ${lvl}`);
      assert.ok(meta.name.length > 5);
      assert.ok(meta.focus.length > 10);
      assert.ok(meta.outcome.length > 10);
      assert.ok(meta.durationEstimate.length > 3);
      assert.ok(meta.color.startsWith('#'));
      assert.ok(meta.levelNumber >= 1 && meta.levelNumber <= 6);
    }
  });

  test('should provide structured chapters across all 4 instruments', () => {
    for (const inst of instruments) {
      const instChapters = CURRICULUM_CHAPTERS.filter((c) => c.instrument === inst);
      assert.ok(
        instChapters.length >= 10,
        `Instrument ${inst} must have at least 10 structured chapters (got ${instChapters.length})`
      );
      // Verify chapters cover multiple levels
      const levelsCovered = new Set(instChapters.map((c) => c.level));
      assert.ok(levelsCovered.size >= 4, `Instrument ${inst} must cover multiple levels (got ${levelsCovered.size})`);
    }
  });

  test('should enforce chapter data model integrity and unique IDs', () => {
    const chapterIds = new Set<string>();
    for (const ch of CURRICULUM_CHAPTERS) {
      assert.ok(!chapterIds.has(ch.id), `Duplicate chapter ID found: ${ch.id}`);
      chapterIds.add(ch.id);
      assert.ok(ch.title.length > 5, `Chapter ${ch.id} title too short`);
      assert.ok(ch.description.length > 15, `Chapter ${ch.id} description too short`);
      assert.ok(ch.estimatedMinutes >= 30, `Chapter ${ch.id} duration too short`);
      assert.ok(ch.lessonsCount >= 1, `Chapter ${ch.id} has no lessons`);
    }
  });

  test('should enforce the strict 19-point pedagogical structure on all lessons without omission', () => {
    const lessons = Object.values(COMPLETE_LESSONS_DATABASE);
    assert.ok(lessons.length >= 4, 'Must have complete 19-point lessons in database');

    for (const lesson of lessons) {
      // 1. Introduction
      assert.ok(
        lesson.introduction && lesson.introduction.length >= 30,
        `Point 1 (Introduction) missing or too brief in ${lesson.id}`
      );

      // 2. Learning Objectives (minimum 3)
      assert.ok(
        lesson.learningObjectives && lesson.learningObjectives.length >= 3,
        `Point 2 (Objectives) must contain >= 3 items in ${lesson.id}`
      );

      // 3. Prerequisites
      assert.ok(
        Array.isArray(lesson.prerequisites),
        `Point 3 (Prerequisites) must be an array in ${lesson.id}`
      );

      // 4. Theoretical Explanation
      assert.ok(
        lesson.theoreticalExplanation && lesson.theoreticalExplanation.length >= 50,
        `Point 4 (Theory) must be in-depth (>= 50 chars) in ${lesson.id}`
      );

      // 5. Instrument-Specific Illustrations
      assert.ok(lesson.illustrations, `Point 5 (Illustrations) missing in ${lesson.id}`);
      assert.ok(lesson.illustrations.title.length > 3);
      assert.ok(lesson.illustrations.visualElements.length >= 2);

      // 6. Animated Demonstration
      assert.ok(lesson.animatedDemonstration, `Point 6 (Animated Demo) missing in ${lesson.id}`);
      assert.ok(lesson.animatedDemonstration.durationSeconds >= 10);
      assert.ok(lesson.animatedDemonstration.suggestedCameraAngle.length > 0);

      // 7. Step-by-Step Practical Demonstration
      assert.ok(
        lesson.stepByStepPractical && lesson.stepByStepPractical.length >= 3,
        `Point 7 (Step-by-step) must have >= 3 detailed steps in ${lesson.id}`
      );
      for (const step of lesson.stepByStepPractical) {
        assert.ok(step.instruction.length > 10);
        assert.ok(step.mechanicalCue.length > 5);
        assert.ok(step.visualFocus.length > 5);
      }

      // 8. Musical Notation or Diagrams
      assert.ok(lesson.musicalNotation, `Point 8 (Notation) missing in ${lesson.id}`);
      assert.ok(lesson.musicalNotation.content.length > 5);

      // 9. Reference Audio
      assert.ok(lesson.referenceAudio, `Point 9 (Reference Audio) missing in ${lesson.id}`);
      assert.ok(lesson.referenceAudio.frequencies.length >= 1);
      for (const freq of lesson.referenceAudio.frequencies) {
        assert.ok(freq >= 40 && freq <= 3000, `Audio frequency ${freq} out of bounds in ${lesson.id}`);
      }

      // 10. Guided Practice
      assert.ok(lesson.guidedPractice, `Point 10 (Guided Practice) missing in ${lesson.id}`);
      assert.ok(lesson.guidedPractice.tempoBpm >= 40 && lesson.guidedPractice.tempoBpm <= 180);
      assert.ok(lesson.guidedPractice.repetitions >= 1);

      // 11. Independent Practice Drill
      assert.ok(lesson.independentPractice, `Point 11 (Independent Practice) missing in ${lesson.id}`);
      assert.ok(lesson.independentPractice.dailyGoalMinutes >= 5);
      assert.ok(lesson.independentPractice.targetRepetitions >= 5);

      // 12. Common Mistakes Analysis
      assert.ok(
        lesson.commonMistakes && lesson.commonMistakes.length >= 1,
        `Point 12 (Common Mistakes) missing in ${lesson.id}`
      );
      for (const cm of lesson.commonMistakes) {
        assert.ok(cm.mistake.length > 10);
        assert.ok(cm.rootCause.length > 10);
      }

      // 13. Correction Instructions
      assert.ok(
        lesson.correctionInstructions && lesson.correctionInstructions.length >= 1,
        `Point 13 (Corrections) missing in ${lesson.id}`
      );
      for (const ci of lesson.correctionInstructions) {
        assert.ok(ci.action.length > 5);
        assert.ok(ci.tactileFix.length > 5);
      }

      // 14. AI-Assisted Practice
      assert.ok(lesson.aiAssistedPractice, `Point 14 (AI Practice) missing in ${lesson.id}`);
      assert.ok(
        ['vision_posture', 'audio_pitch', 'chord_recognition', 'microtonal_swara', 'rhythm_bpm'].includes(
          lesson.aiAssistedPractice.evaluationMode
        )
      );
      assert.ok(lesson.aiAssistedPractice.tolerance > 0);

      // 15. Knowledge Assessment (Quiz)
      assert.ok(
        lesson.knowledgeAssessment && lesson.knowledgeAssessment.length >= 1,
        `Point 15 (Quiz) missing in ${lesson.id}`
      );
      for (const q of lesson.knowledgeAssessment) {
        assert.ok(q.prompt.length > 10);
        assert.ok(q.options.length >= 2);
        assert.ok(q.correctIndex >= 0 && q.correctIndex < q.options.length);
        assert.ok(q.explanation.length > 10);
      }

      // 16. Performance Assessment
      assert.ok(lesson.performanceAssessment, `Point 16 (Performance Assessment) missing in ${lesson.id}`);
      assert.ok(lesson.performanceAssessment.expectedResult.length > 5);
      assert.ok(lesson.performanceAssessment.passCriteria.length > 5);

      // 17. Lesson Summary
      assert.ok(lesson.lessonSummary, `Point 17 (Summary) missing in ${lesson.id}`);
      assert.ok(lesson.lessonSummary.keyTakeaways.length >= 2);
      assert.ok(lesson.lessonSummary.muscleMemoryAnchor.length > 5);

      // 18. Homework & Revision Plan
      assert.ok(lesson.homeworkRevision, `Point 18 (Homework) missing in ${lesson.id}`);
      assert.ok(lesson.homeworkRevision.dailyDrill.length > 10);
      assert.ok(lesson.homeworkRevision.targetRepetitions >= 1);

      // 19. Completion Criteria
      assert.ok(lesson.completionCriteria, `Point 19 (Completion Criteria) missing in ${lesson.id}`);
      assert.ok(lesson.completionCriteria.minQuizScorePercent >= 50);
    }
  });

  test('should validate that each supported instrument has multiple complete 19-point lessons with valid chapter linkage', () => {
    const totalLessons = Object.values(COMPLETE_LESSONS_DATABASE);
    assert.ok(
      totalLessons.length >= 15,
      `Expected at least 15 comprehensive 19-point lessons, found ${totalLessons.length}`
    );

    const validChapterIds = new Set(CURRICULUM_CHAPTERS.map((c) => c.id));

    for (const inst of instruments) {
      const instLessons = totalLessons.filter((l) => l.instrument === inst);
      assert.ok(
        instLessons.length >= 3,
        `Instrument ${inst} must have at least 3 complete 19-point lessons (got ${instLessons.length})`
      );

      for (const lesson of instLessons) {
        assert.ok(
          validChapterIds.has(lesson.chapterId),
          `Lesson ${lesson.id} references invalid chapterId ${lesson.chapterId}`
        );
        assert.ok(lesson.title.length > 5);
        assert.ok(lesson.learningObjectives.length >= 3);
        assert.ok(lesson.referenceAudio.frequencies.length >= 1);
        assert.ok(lesson.stepByStepPractical.length >= 3);
      }
    }
  });
});
