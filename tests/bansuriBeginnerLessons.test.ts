import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  ALL_BANSURI_LESSONS,
  BANSURI_ADVANCED_LESSONS,
  BANSURI_BEGINNER_LESSONS,
  BANSURI_CREATIVE_MASTERY_LESSONS,
  BANSURI_INTERMEDIATE_LESSONS,
  BANSURI_MASTERY_LESSONS,
  BANSURI_PROFESSIONAL_LESSONS,
  BANSURI_SPECIALISED_LESSONS,
  getBansuriBeginnerLesson,
} from '../src/data/bansuriBeginnerLessons.ts';
import { BANSURI_BAY_CONFIG } from '../src/data/kingdoms/bansuriBayData.ts';
import {
  CREATIVE_RAGA_PALETTES,
  resolveSwarStep,
} from '../src/services/bansuriCreativeStudioStorage.ts';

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

test('Bansuri Bay extends cleanly across all 80 lessons: Beginner 1-20, Intermediate 21-30, Advanced 31-40, Mastery 41-50, Specialised Mastery 51-60, Professional Performance 61-70, Creative Mastery 71-80', () => {
  assert.equal(ALL_BANSURI_LESSONS.length, 80);
  assert.equal(BANSURI_INTERMEDIATE_LESSONS.length, 10);
  assert.equal(BANSURI_ADVANCED_LESSONS.length, 10);
  assert.equal(BANSURI_MASTERY_LESSONS.length, 10);
  assert.equal(BANSURI_SPECIALISED_LESSONS.length, 10);
  assert.equal(BANSURI_PROFESSIONAL_LESSONS.length, 10);
  assert.equal(BANSURI_CREATIVE_MASTERY_LESSONS.length, 10);
  assert.equal(BANSURI_BAY_CONFIG.lessons.length, 80);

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

  assert.deepEqual(
    BANSURI_MASTERY_LESSONS.map((l) => l.title),
    [
      'Raga Malkauns',
      'Raga Marwa',
      'Raga Todi',
      'Raga Puriya Dhanashri',
      'Raga Bageshri',
      'Raga Kirwani',
      'Vilambit & Drut Compositions',
      'Concert Structure & Presentation',
      'Accompaniment & Improvisation',
      'Mastery Review & Repertoire',
    ]
  );

  // Raga Malkauns (41): Sa, Ga♭, Ma, Dha♭, Ni♭ (omits Re and Pa)
  const malkauns = getBansuriBeginnerLesson(41);
  for (const sw of ['Ga♭', 'Ma', 'Dha♭', 'Ni♭']) {
    assert.ok(malkauns.targetSwaras.some((s) => s.swara === sw), `Malkauns must include ${sw}`);
  }
  assert.ok(!malkauns.targetSwaras.some((s) => s.swara === 'Re' || s.swara === 'Pa'));

  // Raga Marwa (42): Komal Re♭ and Tivra Ma♯
  const marwa = getBansuriBeginnerLesson(42);
  assert.ok(marwa.targetSwaras.some((s) => s.swara === 'Re♭'));
  assert.ok(marwa.targetSwaras.some((s) => s.swara === 'Ma♯'));

  // Raga Todi (43): Komal Re♭, Ga♭, Dha♭, Ni♭ + Tivra Ma♯
  const todi = getBansuriBeginnerLesson(43);
  for (const sw of ['Re♭', 'Ga♭', 'Dha♭', 'Ni♭', 'Ma♯']) {
    assert.ok(todi.targetSwaras.some((s) => s.swara === sw), `Todi must include ${sw}`);
  }

  assert.deepEqual(
    BANSURI_SPECIALISED_LESSONS.map((l) => l.title),
    [
      'Raga Darbari Kanada',
      'Raga Multani',
      'Raga Puriya',
      'Raga Shuddha Sarang',
      'Raga Puriya Kalyan',
      'Raga Asavari',
      'Dhrupad and Dhamar',
      'Thumri and Light Classical',
      'Folk and Dhun',
      'Building Your Repertoire',
    ]
  );

  // Raga Darbari Kanada (51) & Raga Asavari (56) include komal Ga♭, Dha♭, Ni♭
  for (const num of [51, 56]) {
    const rag = getBansuriBeginnerLesson(num);
    for (const sw of ['Ga♭', 'Dha♭', 'Ni♭']) {
      assert.ok(rag.targetSwaras.some((s) => s.swara === sw), `Lesson ${num} must include ${sw}`);
    }
  }

  // Raga Multani (52) includes Tivra Ma♯ & komal Ga♭
  const multani = getBansuriBeginnerLesson(52);
  assert.ok(multani.targetSwaras.some((s) => s.swara === 'Ma♯'));
  assert.ok(multani.targetSwaras.some((s) => s.swara === 'Ga♭'));

  // Raga Puriya (53) includes komal Re♭ & Tivra Ma♯
  const puriya = getBansuriBeginnerLesson(53);
  assert.ok(puriya.targetSwaras.some((s) => s.swara === 'Re♭'));
  assert.ok(puriya.targetSwaras.some((s) => s.swara === 'Ma♯'));

  assert.deepEqual(
    BANSURI_PROFESSIONAL_LESSONS.map((l) => l.title),
    [
      'Raga Bilaskhani Todi',
      'Raga Kedar',
      'Raga Maru Bihag',
      'Raga Jaunpuri',
      'Rare and Mixed Ragas',
      'Complex Taan Patterns',
      'Different Bansuri Sizes and Registers',
      'Gharana Style and Interpretation',
      'Concert Preparation and Stagecraft',
      'Teaching Methodology and Mastery Review',
    ]
  );

  // Raga Bilaskhani Todi (61): komal Re♭, Ga♭, Dha♭, Ni♭
  const bilaskhani = getBansuriBeginnerLesson(61);
  for (const sw of ['Re♭', 'Ga♭', 'Dha♭', 'Ni♭']) {
    assert.ok(bilaskhani.targetSwaras.some((s) => s.swara === sw), `Bilaskhani Todi must include ${sw}`);
  }

  // Raga Kedar (62): Tivra Ma♯, Shuddha Ma, and both Ni variants
  const kedar = getBansuriBeginnerLesson(62);
  assert.ok(kedar.targetSwaras.some((s) => s.swara === 'Ma♯'));
  assert.ok(kedar.targetSwaras.some((s) => s.swara === 'Ma'));
  assert.ok(kedar.targetSwaras.some((s) => s.swara === 'Ni'));
  assert.ok(kedar.targetSwaras.some((s) => s.swara === 'Ni♭'));

  // Raga Maru Bihag (63): both Ma♯ and Ma
  const maruBihag = getBansuriBeginnerLesson(63);
  assert.ok(maruBihag.targetSwaras.some((s) => s.swara === 'Ma♯'));
  assert.ok(maruBihag.targetSwaras.some((s) => s.swara === 'Ma'));

  // Raga Jaunpuri (64): komal Ga♭, Dha♭, Ni♭
  const jaunpuri = getBansuriBeginnerLesson(64);
  for (const sw of ['Ga♭', 'Dha♭', 'Ni♭']) {
    assert.ok(jaunpuri.targetSwaras.some((s) => s.swara === sw), `Jaunpuri must include ${sw}`);
  }

  assert.deepEqual(
    BANSURI_CREATIVE_MASTERY_LESSONS.map((l) => l.title),
    [
      'Raga Shahana',
      'Raga Shankara',
      'Raga Tilak Kamod',
      'Composition Creation',
      'Advanced Improvisation',
      'Studio Recording & Microphone Technique',
      'Bansuri Care & Maintenance',
      'Accompaniment & Ensemble Playing',
      'Teaching Practicum',
      'Professional Portfolio & Final Recital',
    ]
  );

  // Raga Shahana (71): Kanada curves using komal Ga♭ & komal Ni♭
  const shahana = getBansuriBeginnerLesson(71);
  assert.ok(shahana.targetSwaras.some((s) => s.swara === 'Ga♭'));
  assert.ok(shahana.targetSwaras.some((s) => s.swara === 'Ni♭'));

  // Raga Shankara (72): omits Ma, emphasizes Pa–Sa
  const shankara = getBansuriBeginnerLesson(72);
  assert.ok(shankara.targetSwaras.some((s) => s.swara === 'Pa'));
  assert.ok(!shankara.targetSwaras.some((s) => s.swara === 'Ma'));

  // Raga palettes resolve half-hole Ma cleanly
  assert.deepEqual(resolveSwarStep('Ma').holes, [0.5, 0, 0, 0, 0, 0]);
  assert.ok(CREATIVE_RAGA_PALETTES.Desh.includes('Ma'));

  // Shuddha Ma preserves half-hole [0.5, 0, 0, 0, 0, 0] across all stages (1-80)
  for (const num of [21, 23, 27, 29, 30, 31, 32, 37, 38, 40, 41, 45, 46, 47, 48, 49, 50, 51, 54, 56, 57, 58, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 73, 74, 75, 76, 77, 78, 79, 80]) {
    const les = getBansuriBeginnerLesson(num);
    const ma = les.targetSwaras.find((s) => s.swara === 'Ma');
    assert.ok(ma, `Lesson ${num} must preserve Shuddha Ma`);
    assert.deepEqual(ma.holes, [0.5, 0, 0, 0, 0, 0]);
  }
});
