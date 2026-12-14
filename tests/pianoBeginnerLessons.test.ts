import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import test from 'node:test';

import { PianoInteractiveLessonView } from '../src/components/lessons/PianoInteractiveLessonView';
import { PIANO_KINGDOM_CONFIG } from '../src/data/kingdoms/pianoKingdomData';
import { PIANO_BEGINNER_LESSONS, getPianoBeginnerLesson } from '../src/data/pianoBeginnerLessons';

const read = (relPath: string) => fs.readFileSync(path.resolve(relPath), 'utf8');

const EXPECTED_TITLES = [
  'The Keyboard and Finding C',
  'Middle C and Octaves',
  'Finger Numbers and Hand Position',
  'The Steady Beat and Note Values',
  'Your First Right-Hand Melody',
  'Left-Hand Basics',
  'Reading Music – Treble and Bass Clef',
  'Major Scales – C Major',
  'Your First Chords',
  'Both Hands Together',
  'Sharps, Flats and Touch Sensitivity',
  'The G Major Scale and F♯',
  'Choosing Voices (Tones)',
  'Rhythm Styles and Tempo',
  'Auto Accompaniment and Left-Hand Chords',
  'Single-Finger and Fingered Chords',
  'Syncro Start and Count-In',
  'Split Mode and Layering',
  'Intros, Endings and Fills',
  'Your First Full Keyboard Performance',
];

test('Piano course defines all 20 sequential lessons with synced Piano Kingdom nodes', () => {
  assert.equal(PIANO_BEGINNER_LESSONS.length, 20);

  EXPECTED_TITLES.forEach((expectedTitle, idx) => {
    const lessonNumber = idx + 1;
    const lesson = getPianoBeginnerLesson(lessonNumber);
    assert.ok(lesson, `Missing Piano lesson ${lessonNumber}`);
    assert.equal(lesson.lessonNumber, lessonNumber);
    assert.equal(lesson.title, expectedTitle);
    assert.ok(lesson.weeklyGuidance.length > 10, `Missing weekly guidance for lesson ${lessonNumber}`);
    assert.ok(lesson.practiceSequence.length >= 3, `Lesson ${lessonNumber} must define playable keys`);

    const kingdomNode = PIANO_KINGDOM_CONFIG.lessons.find((item) => item.id === lesson.lessonId);
    assert.ok(kingdomNode, `Missing Piano Kingdom lesson ${lesson.lessonId}`);
    assert.equal(kingdomNode.title, expectedTitle);
  });
});

test('Piano Lessons 1–20 enforce accurate pedagogy & electronic keyboard features', () => {
  const l1 = getPianoBeginnerLesson(1);
  assert.equal(l1.visualFocus, 'black_key_groups');
  assert.deepEqual(l1.practiceSequence.map((k) => k.pitch), ['C3', 'C4', 'C5', 'F4', 'C4']);

  const l9 = getPianoBeginnerLesson(9);
  assert.equal(l9.visualFocus, 'first_chords');
  assert.ok(l9.variants?.some((v) => v.steps.some((k) => k.chordNotes?.join('-') === 'C4-E4-G4')));
  assert.ok(l9.variants?.some((v) => v.steps.some((k) => k.chordNotes?.join('-') === 'F4-A4-C5')));
  assert.ok(l9.variants?.some((v) => v.steps.some((k) => k.chordNotes?.join('-') === 'G4-B4-D5')));

  const l11 = getPianoBeginnerLesson(11);
  assert.equal(l11.visualFocus, 'sharps_flats_touch');
  assert.equal(l11.electronicFeature, 'touch_dynamics');
  assert.ok(l11.practiceSequence.some((k) => k.pitch === 'C#4'));

  const l12 = getPianoBeginnerLesson(12);
  assert.equal(l12.visualFocus, 'g_major_scale');
  assert.deepEqual(
    l12.practiceSequence.map((k) => k.pitch),
    ['G3', 'A3', 'B3', 'C4', 'D4', 'E4', 'F#4', 'G4']
  );
  assert.equal(l12.variants?.length, 2);

  const l13 = getPianoBeginnerLesson(13);
  assert.equal(l13.electronicFeature, 'voice_selector');

  const l14 = getPianoBeginnerLesson(14);
  assert.equal(l14.electronicFeature, 'rhythm_tempo');
  assert.equal(l14.defaultBpm, 75);

  const l15 = getPianoBeginnerLesson(15);
  assert.equal(l15.electronicFeature, 'auto_accomp');
  assert.deepEqual(
    l15.practiceSequence.map((k) => k.chordNotes?.join('-')),
    ['C3-E3-G3', 'F3-A3-C4', 'G3-B3-D4', 'A3-C4-E4']
  );

  const l16 = getPianoBeginnerLesson(16);
  assert.equal(l16.electronicFeature, 'chord_modes');
  assert.equal(l16.variants?.length, 2);

  const l17 = getPianoBeginnerLesson(17);
  assert.equal(l17.electronicFeature, 'syncro_count_in');

  const l18 = getPianoBeginnerLesson(18);
  assert.equal(l18.electronicFeature, 'split_layer');
  assert.equal(l18.variants?.length, 2);

  const l19 = getPianoBeginnerLesson(19);
  assert.equal(l19.electronicFeature, 'intros_endings_fills');

  const l20 = getPianoBeginnerLesson(20);
  assert.equal(l20.electronicFeature, 'full_performance');
  assert.deepEqual(
    l20.variants?.map((v) => v.label),
    ['Ode to Joy', 'Twinkle, Twinkle, Little Star', 'Jingle Bells', 'When the Saints Go Marching In']
  );
});

test('PianoInteractiveLessonView reuses SharedPianoKeyboard, supports Prev/Next across 20 lessons, and forbids camera/quiz', () => {
  const source = read('src/components/lessons/PianoInteractiveLessonView.tsx');

  assert.match(source, /SharedPianoKeyboard/);
  assert.match(source, /PianoElectronicControls/);
  assert.match(source, /piano-prev-lesson-btn/);
  assert.match(source, /piano-next-lesson-btn/);
  assert.match(source, /vibe-portrait\.png/);

  assert.doesNotMatch(source, /getUserMedia/i);
  assert.doesNotMatch(source, /MediaPipe/i);
  assert.doesNotMatch(source, /<video/i);
  assert.doesNotMatch(source, /Knowledge Check/i);
});

test('PianoInteractiveLessonView renders clean HTML across representative L11–L20 lessons', () => {
  const cases: Array<{ lessonNumber: number; expectedTestId: string; expectedControl: string }> = [
    { lessonNumber: 11, expectedTestId: 'piano-visual-sharps-touch', expectedControl: 'piano-touch-soft-btn' },
    { lessonNumber: 12, expectedTestId: 'piano-visual-g-major', expectedControl: 'piano-variant-switcher' },
    { lessonNumber: 13, expectedTestId: 'piano-visual-voices', expectedControl: 'piano-voice-organ-btn' },
    { lessonNumber: 14, expectedTestId: 'piano-visual-rhythm-styles', expectedControl: 'piano-rhythm-toggle-btn' },
    { lessonNumber: 15, expectedTestId: 'piano-visual-auto-accomp', expectedControl: 'piano-rhythm-bpm' },
    { lessonNumber: 16, expectedTestId: 'piano-visual-chord-modes', expectedControl: 'piano-chord-fingered-btn' },
    { lessonNumber: 17, expectedTestId: 'piano-visual-syncro', expectedControl: 'piano-syncro-btn' },
    { lessonNumber: 18, expectedTestId: 'piano-visual-split-layer', expectedControl: 'piano-layer-btn' },
    { lessonNumber: 19, expectedTestId: 'piano-visual-arranger', expectedControl: 'piano-fill-btn' },
    { lessonNumber: 20, expectedTestId: 'piano-visual-full-performance', expectedControl: 'piano-ending-btn' },
  ];

  for (const c of cases) {
    const html = renderToStaticMarkup(
      React.createElement(PianoInteractiveLessonView, {
        lessonNumber: c.lessonNumber,
        lessonId: `pk_${String(c.lessonNumber).padStart(2, '0')}`,
        onBackToMap: () => {},
        onCompleteLesson: () => {},
        onSelectLessonNumber: () => {},
      })
    );

    assert.match(html, new RegExp(c.expectedTestId), `Lesson ${c.lessonNumber} missing ${c.expectedTestId}`);
    assert.match(html, new RegExp(c.expectedControl), `Lesson ${c.lessonNumber} missing ${c.expectedControl}`);
    assert.match(html, /piano-lesson-keyboard/);
    assert.match(html, /Lesson \d+ of 20/);
    assert.doesNotMatch(html, /<video/i);
  }
});
