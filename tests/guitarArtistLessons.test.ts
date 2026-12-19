import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { GuitarArtistInteractivePanel } from '../src/components/lessons/GuitarArtistInteractivePanel';
import { resolveChordsForLesson } from '../src/components/lessons/GuitarConceptPanel';
import {
  ALL_GUITAR_CURRICULUM_LESSONS,
  FINAL_ARTIST_MILESTONE_CHECKLIST,
  GUITAR_DETAILED_LESSONS,
} from '../src/data/guitarKingdomCurriculum';
import { GUITAR_GROVE_CONFIG } from '../src/data/kingdoms/guitarGroveData';

test('Guitar Kingdom extends to 50 lessons with Stage 5 PROFESSIONAL ARTIST – The Guitar Mastery Journey', () => {
  assert.strictEqual(GUITAR_DETAILED_LESSONS.length, 50);
  assert.strictEqual(ALL_GUITAR_CURRICULUM_LESSONS.length, 50);
  assert.strictEqual(GUITAR_GROVE_CONFIG.lessons.length, 50);
  assert.strictEqual(GUITAR_GROVE_CONFIG.regions.length, 5);

  const stage5 = GUITAR_GROVE_CONFIG.regions.find((r) => r.regionNumber === 5);
  assert.ok(stage5, 'Missing artist region in GUITAR_GROVE_CONFIG');
  assert.strictEqual(stage5.name, 'PROFESSIONAL ARTIST – The Guitar Mastery Journey');
  assert.strictEqual(stage5.subtitle, 'Develop your musical identity. Create, teach, record and perform.');
  assert.strictEqual(stage5.bossTitle, 'VIBEX – INDEPENDENT GUITAR ARTIST');
  assert.deepStrictEqual(
    stage5.lessonIds,
    ['gg_41', 'gg_42', 'gg_43', 'gg_44', 'gg_45', 'gg_46', 'gg_47', 'gg_48', 'gg_49', 'gg_50'],
  );

  const l50Node = GUITAR_GROVE_CONFIG.lessons.find((l) => l.id === 'gg_50');
  assert.ok(l50Node, 'Missing gg_50 lesson node');
  assert.strictEqual(l50Node.isBoss, true);
  assert.strictEqual(l50Node.isFinalPerformance, true);
  assert.strictEqual((l50Node as { rewardBadge?: string }).rewardBadge, 'VIBEX – INDEPENDENT GUITAR ARTIST');

  const maxY = Math.max(4100, GUITAR_GROVE_CONFIG.lessons.length * 220);
  for (let i = 1; i <= 50; i++) {
    const coord = GUITAR_GROVE_CONFIG.nodeCoordinates[i];
    assert.ok(coord, `Missing nodeCoordinates[${i}]`);
    assert.ok(coord.x >= 50 && coord.x <= 950, `Node ${i} x out of bounds`);
    assert.ok(coord.y >= 50 && coord.y <= maxY, `Node ${i} y (${coord.y}) out of [50, ${maxY}]`);
  }
});

test('Artist Lessons 41–50 include complete curriculum metadata and 10-item Final Mastery Checklist', () => {
  const expectedTitles: Record<number, string> = {
    41: 'Lesson 41: Advanced Solo Guitar and Chord Melody',
    42: 'Lesson 42: String Skipping',
    43: 'Lesson 43: Advanced Legato and Two-Hand Tapping',
    44: 'Lesson 44: Advanced Sweep and Arpeggio Sequences',
    45: 'Lesson 45: Jazz Comping and Advanced Voicings',
    46: 'Lesson 46: Outside Playing and Altered Harmony',
    47: 'Lesson 47: Metric Modulation and Advanced Rhythm',
    48: 'Lesson 48: Session and Studio Musicianship',
    49: 'Lesson 49: Teaching, Clinics, and Content Creation',
    50: 'Lesson 50: Capstone — Portfolio, Album, or Recital',
  };

  for (let num = 41; num <= 50; num++) {
    const lesson = GUITAR_DETAILED_LESSONS.find((l) => l.lessonNumber === num);
    assert.ok(lesson, `Missing Lesson ${num}`);
    assert.strictEqual(lesson.stage, 'artist');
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

  assert.strictEqual(FINAL_ARTIST_MILESTONE_CHECKLIST.length, 10);
});

test('GuitarArtistInteractivePanel renders SSR-safe topic-specific studios for Lessons 41–50', () => {
  const expectedTestIds: Record<number, string> = {
    41: 'artist-l41-solo-guitar',
    42: 'artist-l42-string-skipping',
    43: 'artist-l43-legato-tapping',
    44: 'artist-l44-sweep-sequences',
    45: 'artist-l45-jazz-comping',
    46: 'artist-l46-outside-playing',
    47: 'artist-l47-metric-modulation',
    48: 'artist-l48-session-studio',
    49: 'artist-l49-teaching-studio',
    50: 'artist-l50-portfolio-studio',
  };

  for (let num = 41; num <= 50; num++) {
    for (const mode of ['learn', 'practice'] as const) {
      const html = renderToStaticMarkup(
        React.createElement(GuitarArtistInteractivePanel, {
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
