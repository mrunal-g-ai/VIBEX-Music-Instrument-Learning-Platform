import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { GuitarAdvancedInteractivePanel } from '../src/components/lessons/GuitarAdvancedInteractivePanel';
import { resolveChordsForLesson } from '../src/components/lessons/GuitarConceptPanel';
import {
  ADVANCED_MILESTONE_CHECKLIST,
  ALL_GUITAR_CURRICULUM_LESSONS,
  GUITAR_DETAILED_LESSONS,
} from '../src/data/guitarKingdomCurriculum';
import { GUITAR_GROVE_CONFIG } from '../src/data/kingdoms/guitarGroveData';

test('Guitar Kingdom includes 50 lessons with Stage 3 ADVANCED GUITAR – Master the Instrument', () => {
  assert.strictEqual(GUITAR_DETAILED_LESSONS.length, 50);
  assert.strictEqual(ALL_GUITAR_CURRICULUM_LESSONS.length, 50);
  assert.strictEqual(GUITAR_GROVE_CONFIG.lessons.length, 50);

  const stage3 = GUITAR_GROVE_CONFIG.regions.find((r) => r.regionNumber === 3);
  assert.ok(stage3, 'Missing advanced region in GUITAR_GROVE_CONFIG');
  assert.strictEqual(stage3.name, 'ADVANCED GUITAR – Master the Instrument');
  assert.strictEqual(stage3.bossTitle, 'VIBEX – ADVANCED GUITARIST');
  assert.deepStrictEqual(
    stage3.lessonIds,
    ['gg_21', 'gg_22', 'gg_23', 'gg_24', 'gg_25', 'gg_26', 'gg_27', 'gg_28', 'gg_29', 'gg_30'],
  );

  const l30Node = GUITAR_GROVE_CONFIG.lessons.find((l) => l.id === 'gg_30');
  assert.ok(l30Node, 'Missing gg_30 lesson node');
  assert.strictEqual(l30Node.isBoss, true);
  assert.strictEqual(l30Node.isFinalPerformance, false);
  assert.strictEqual((l30Node as { rewardBadge?: string }).rewardBadge, 'VIBEX – ADVANCED GUITARIST');
});

test('Advanced Lessons 21–30 include objectives, concepts, exercises, completion tests, and common mistakes', () => {
  const expectedTitles: Record<number, string> = {
    21: 'Lesson 21: Modes and the Major Scale Across the Neck',
    22: 'Lesson 22: Arpeggios and Chord-Tone Soloing',
    23: 'Lesson 23: Bending, Vibrato, and Legato',
    24: 'Lesson 24: Sweep Picking',
    25: 'Lesson 25: Tapping',
    26: 'Lesson 26: Chord Melody and Advanced Fingerstyle',
    27: 'Lesson 27: Advanced Harmony and Reharmonisation',
    28: 'Lesson 28: Arrangement and Composition',
    29: 'Lesson 29: Transcription and Style Study',
    30: 'Lesson 30: Performance, Recording, and Final Assessment',
  };

  for (let num = 21; num <= 30; num++) {
    const lesson = GUITAR_DETAILED_LESSONS.find((l) => l.lessonNumber === num);
    assert.ok(lesson, `Missing Lesson ${num}`);
    assert.strictEqual(lesson.stage, 'advanced');
    assert.strictEqual(lesson.title, expectedTitles[num]);
    assert.ok(lesson.objective.trim().length > 10, `Lesson ${num} objective missing`);
    assert.ok(lesson.teach.length >= 3, `Lesson ${num} needs concepts in teach[]`);
    assert.ok(lesson.exercises.length >= 2, `Lesson ${num} needs exercises`);
    assert.ok(lesson.completionTest.trim().length > 10, `Lesson ${num} completionTest missing`);
    assert.ok(lesson.commonMistakes.length >= 2, `Lesson ${num} commonMistakes missing`);
    assert.deepStrictEqual(
      resolveChordsForLesson(num, lesson.exercises[0].id),
      [],
      `Lesson ${num} should not inherit beginner chord diagrams`,
    );
  }

  assert.strictEqual(ADVANCED_MILESTONE_CHECKLIST.length, 10);
});

test('GuitarAdvancedInteractivePanel renders SSR-safe topic-specific views for Lessons 21–30', () => {
  const expectedTestIds: Record<number, string> = {
    21: 'adv-l21-modes',
    22: 'adv-l22-arpeggios',
    23: 'adv-l23-bends',
    24: 'adv-l24-sweep',
    25: 'adv-l25-tapping',
    26: 'adv-l26-chord-melody',
    27: 'adv-l27-reharm',
    28: 'adv-l28-arrangement',
    29: 'adv-l29-transcription',
    30: 'adv-l30-performance',
  };

  for (let num = 21; num <= 30; num++) {
    for (const mode of ['learn', 'practice'] as const) {
      const html = renderToStaticMarkup(
        React.createElement(GuitarAdvancedInteractivePanel, {
          lessonNumber: num,
          mode,
        }),
      );
      assert.ok(
        html.includes(`data-testid="${expectedTestIds[num]}"`),
        `Lesson ${num} (${mode}) should render ${expectedTestIds[num]}`,
      );
    }
  }
});
