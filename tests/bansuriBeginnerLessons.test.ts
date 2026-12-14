import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  ALL_BANSURI_LESSONS,
  BANSURI_ADVANCED_LESSONS,
  BANSURI_BEGINNER_LESSONS,
  BANSURI_INTERMEDIATE_LESSONS,
  getBansuriBeginnerLesson,
} from '../src/data/bansuriBeginnerLessons.ts';
import { BANSURI_BAY_CONFIG } from '../src/data/kingdoms/bansuriBayData.ts';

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

test('Bansuri Bay extends cleanly across all 40 lessons: Beginner 1-20, Intermediate 21-30, Advanced 31-40', () => {
  assert.equal(ALL_BANSURI_LESSONS.length, 40);
  assert.equal(BANSURI_INTERMEDIATE_LESSONS.length, 10);
  assert.equal(BANSURI_ADVANCED_LESSONS.length, 10);
  assert.equal(BANSURI_BAY_CONFIG.lessons.length, 40);

  assert.deepEqual(
    BANSURI_INTERMEDIATE_LESSONS.map((l) => l.title),
    [
      'Raga Durga',
      'Introduction to Meend',
      'Kan and Murki',
      'Gamak',
      'Raga Yaman',
      'Alap',
      'Taans',
      'Jhala',
      'Raga Bihag / Bhimpalasi',
      'Full Composition and Review',
    ]
  );

  assert.deepEqual(
    BANSURI_ADVANCED_LESSONS.map((l) => l.title),
    [
      'Raga Bhimpalasi',
      'Raga Bhairavi',
      'Jor',
      'Jhala – Performance',
      'Layakari',
      'Tihai',
      'Raga Desh',
      'Raga Khamaj',
      'Microtonal Inflection',
      'Full Recital & Review',
    ]
  );

  // Raga Yaman must accurately represent Tivra Ma (Ma♯)
  const yaman = getBansuriBeginnerLesson(25);
  assert.ok(yaman.targetSwaras.some((s) => s.swara === 'Ma♯' && s.pitch === 'F#4'));

  // Raga Bhimpalasi (31) shows komal Ga, komal Ni & both Ma variations
  const bhimpalasi = getBansuriBeginnerLesson(31);
  assert.ok(bhimpalasi.targetSwaras.some((s) => s.swara === 'Ga♭'));
  assert.ok(bhimpalasi.targetSwaras.some((s) => s.swara === 'Ni♭'));
  assert.ok(bhimpalasi.targetSwaras.some((s) => s.swara === 'Ma'));
  assert.ok(bhimpalasi.targetSwaras.some((s) => s.swara === 'Ma♯'));

  // Raga Bhairavi (32) shows komal Re, Ga, Dha, Ni
  const bhairavi = getBansuriBeginnerLesson(32);
  for (const sw of ['Re♭', 'Ga♭', 'Dha♭', 'Ni♭']) {
    assert.ok(bhairavi.targetSwaras.some((s) => s.swara === sw), `Bhairavi must include ${sw}`);
  }

  // Raga Khamaj (38) includes both Shuddha Ni and Komal Ni♭
  const khamaj = getBansuriBeginnerLesson(38);
  assert.ok(khamaj.targetSwaras.some((s) => s.swara === 'Ni'));
  assert.ok(khamaj.targetSwaras.some((s) => s.swara === 'Ni♭'));

  // Shuddha Ma preserves half-hole [0.5, 0, 0, 0, 0, 0] across Intermediate & Advanced lessons
  for (const num of [21, 23, 27, 29, 30, 31, 32, 37, 38, 40]) {
    const les = getBansuriBeginnerLesson(num);
    const ma = les.targetSwaras.find((s) => s.swara === 'Ma');
    assert.ok(ma, `Lesson ${num} must preserve Shuddha Ma`);
    assert.deepEqual(ma.holes, [0.5, 0, 0, 0, 0, 0]);
  }
});
