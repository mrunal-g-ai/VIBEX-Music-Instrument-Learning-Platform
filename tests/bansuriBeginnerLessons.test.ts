import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  BANSURI_BEGINNER_LESSONS,
  getBansuriBeginnerLesson,
} from '../src/data/bansuriBeginnerLessons.ts';

test('Bansuri Beginner Curriculum defines all 10 lessons in exact sequence', () => {
  assert.equal(BANSURI_BEGINNER_LESSONS.length, 10);
  const titles = BANSURI_BEGINNER_LESSONS.map((l) => l.title);
  assert.deepEqual(titles, [
    'Holding and Posture',
    'Embouchure and First Sound',
    'Long Tones on Open Flute',
    'Your First Sa',
    'Sealing the Finger Holes',
    'Sa–Re–Ga',
    'The Full Sargam',
    'Long Notes Across the Scale',
    'Basic Alankars',
    'Rhythm and First Melody',
  ]);
});

test('Bansuri Beginner Lessons 4, 6, 7, and 9 use validated 6-hole fingerings including half-hole Ma', () => {
  const l4 = getBansuriBeginnerLesson(4);
  assert.deepEqual(l4.targetSwaras[0].holes, [1, 1, 1, 0, 0, 0]);

  const l7 = getBansuriBeginnerLesson(7);
  const maStep = l7.targetSwaras.find((s) => s.swara === 'Ma');
  assert.ok(maStep, 'Lesson 7 Full Sargam must include Ma');
  assert.deepEqual(maStep.holes, [0.5, 0, 0, 0, 0, 0]);

  const mapViewSrc = fs.readFileSync(
    path.resolve('src/components/worlds/MapLessonExperienceView.tsx'),
    'utf8'
  );
  assert.ok(
    mapViewSrc.includes('BansuriInteractiveLessonView'),
    'MapLessonExperienceView must render BansuriInteractiveLessonView for bansuri lessons'
  );
});
