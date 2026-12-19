import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { GuitarMasteryInteractivePanel } from '../src/components/lessons/GuitarMasteryInteractivePanel';
import { resolveChordsForLesson } from '../src/components/lessons/GuitarConceptPanel';
import {
  ALL_GUITAR_CURRICULUM_LESSONS,
  GUITAR_DETAILED_LESSONS,
  MASTERY_MILESTONE_CHECKLIST,
} from '../src/data/guitarKingdomCurriculum';
import { GUITAR_GROVE_CONFIG } from '../src/data/kingdoms/guitarGroveData';

test('Guitar Kingdom extends to 50 lessons with Stage 4 GUITAR MASTERY – The Artist\'s Journey', () => {
  assert.strictEqual(GUITAR_DETAILED_LESSONS.length, 50);
  assert.strictEqual(ALL_GUITAR_CURRICULUM_LESSONS.length, 50);
  assert.strictEqual(GUITAR_GROVE_CONFIG.lessons.length, 50);
  assert.strictEqual(GUITAR_GROVE_CONFIG.regions.length, 5);

  const stage4 = GUITAR_GROVE_CONFIG.regions.find((r) => r.regionNumber === 4);
  assert.ok(stage4, 'Missing mastery region in GUITAR_GROVE_CONFIG');
  assert.strictEqual(stage4.name, "GUITAR MASTERY – The Artist's Journey");
  assert.strictEqual(stage4.subtitle, 'Master your sound, create original music, collaborate and perform.');
  assert.strictEqual(stage4.bossTitle, 'VIBEX – GUITAR MASTERY');
  assert.deepStrictEqual(
    stage4.lessonIds,
    ['gg_31', 'gg_32', 'gg_33', 'gg_34', 'gg_35', 'gg_36', 'gg_37', 'gg_38', 'gg_39', 'gg_40'],
  );

  const l40Node = GUITAR_GROVE_CONFIG.lessons.find((l) => l.id === 'gg_40');
  assert.ok(l40Node, 'Missing gg_40 lesson node');
  assert.strictEqual(l40Node.isBoss, true);
  assert.strictEqual(l40Node.isFinalPerformance, false);
  assert.strictEqual((l40Node as { rewardBadge?: string }).rewardBadge, 'VIBEX – GUITAR MASTERY');

  const maxY = Math.max(4100, GUITAR_GROVE_CONFIG.lessons.length * 220);
  for (let i = 1; i <= 40; i++) {
    const coord = GUITAR_GROVE_CONFIG.nodeCoordinates[i];
    assert.ok(coord, `Missing nodeCoordinates[${i}]`);
    assert.ok(coord.x >= 50 && coord.x <= 950, `Node ${i} x out of bounds`);
    assert.ok(coord.y >= 50 && coord.y <= maxY, `Node ${i} y (${coord.y}) out of [50, ${maxY}]`);
  }
});

test('Mastery Lessons 31–40 include complete curriculum metadata and 10-item checklist', () => {
  const expectedTitles: Record<number, string> = {
    31: 'Lesson 31: Advanced Improvisation and Modal Interchange',
    32: 'Lesson 32: Economy Picking and Advanced Arpeggios',
    33: 'Lesson 33: Hybrid Picking',
    34: 'Lesson 34: Odd Meters, Polyrhythms, and Groove',
    35: 'Lesson 35: Tone, Gear, and Signal Chain',
    36: 'Lesson 36: Home Recording and Production',
    37: 'Lesson 37: Playing in a Band and Collaboration',
    38: 'Lesson 38: Advanced Transcription and Style Study',
    39: 'Lesson 39: Composition and EP Project',
    40: 'Lesson 40: Final Recital and Master Assessment',
  };

  for (let num = 31; num <= 40; num++) {
    const lesson = GUITAR_DETAILED_LESSONS.find((l) => l.lessonNumber === num);
    assert.ok(lesson, `Missing Lesson ${num}`);
    assert.strictEqual(lesson.stage, 'mastery');
    assert.strictEqual(lesson.title, expectedTitles[num]);
    assert.ok(lesson.objective.trim().length > 10, `Lesson ${num} objective missing`);
    assert.ok(lesson.teach.length >= 3, `Lesson ${num} concepts missing`);
    assert.ok(lesson.exercises.length >= 2, `Lesson ${num} exercises missing`);
    assert.ok(lesson.completionTest.trim().length > 10, `Lesson ${num} completionTest missing`);
    assert.ok(lesson.commonMistakes.length >= 2, `Lesson ${num} commonMistakes missing`);
    assert.deepStrictEqual(
      resolveChordsForLesson(num, lesson.exercises[0].id),
      [],
      `Lesson ${num} should not show beginner chord diagrams`,
    );
  }

  assert.strictEqual(MASTERY_MILESTONE_CHECKLIST.length, 10);
});

test('GuitarMasteryInteractivePanel renders SSR-safe topic-specific views for Lessons 31–40', () => {
  const expectedTestIds: Record<number, string> = {
    31: 'mastery-l31-modal',
    32: 'mastery-l32-economy',
    33: 'mastery-l33-hybrid',
    34: 'mastery-l34-odd-meters',
    35: 'mastery-l35-tone',
    36: 'mastery-l36-recording',
    37: 'mastery-l37-band',
    38: 'mastery-l38-transcription',
    39: 'mastery-l39-composition',
    40: 'mastery-l40-recital',
  };

  for (let num = 31; num <= 40; num++) {
    for (const mode of ['learn', 'practice'] as const) {
      const html = renderToStaticMarkup(
        React.createElement(GuitarMasteryInteractivePanel, {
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
