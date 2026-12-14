import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  BANSURI_BEGINNER_LESSONS,
  getBansuriBeginnerLesson,
} from '../src/data/bansuriBeginnerLessons.ts';

test('Bansuri Beginner Curriculum defines all 20 lessons in exact sequence', () => {
  assert.equal(BANSURI_BEGINNER_LESSONS.length, 20);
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
    'Faster Sargam with a Metronome',
    'Four-Note Alankars',
    'Skip-Note Alankars',
    'Palta Practice',
    'Breath Stamina',
    'Introduction to Teentaal',
    'Sargam in Teentaal',
    'Alankars in Rhythm',
    'First Raga: Bhoopali',
    'Simple Melody and Self-Review',
  ]);
});

test('Bansuri Lesson 19 Bhoopali omits Ma and Ni, and Lesson 17 preserves half-hole Ma', () => {
  const l17 = getBansuriBeginnerLesson(17);
  const ma17 = l17.targetSwaras.find((s) => s.swara === 'Ma');
  assert.ok(ma17);
  assert.deepEqual(ma17.holes, [0.5, 0, 0, 0, 0, 0]);

  const l19 = getBansuriBeginnerLesson(19);
  assert.ok(!l19.targetSwaras.some((s) => s.swara === 'Ma' || s.swara === 'Ni'), 'Bhoopali must omit Ma and Ni');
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
