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
];

test('Beginner Piano course defines all 10 sequential lessons with synced Piano Kingdom nodes', () => {
  assert.equal(PIANO_BEGINNER_LESSONS.length, 10);

  EXPECTED_TITLES.forEach((expectedTitle, idx) => {
    const lessonNumber = idx + 1;
    const lesson = getPianoBeginnerLesson(lessonNumber);
    assert.ok(lesson, `Missing beginner lesson ${lessonNumber}`);
    assert.equal(lesson.lessonNumber, lessonNumber);
    assert.equal(lesson.title, expectedTitle);
    assert.ok(lesson.weeklyGuidance.length > 10, `Missing weekly practice guidance for lesson ${lessonNumber}`);
    assert.ok(lesson.practiceSequence.length >= 3, `Lesson ${lessonNumber} must define playable keys`);

    const kingdomNode = PIANO_KINGDOM_CONFIG.lessons.find((item) => item.id === lesson.lessonId);
    assert.ok(kingdomNode, `Missing Piano Kingdom lesson ${lesson.lessonId}`);
    assert.equal(kingdomNode.title, expectedTitle);
  });
});

test('Beginner Piano course enforces pedagogy details for L1–L10 (octaves, variants, clefs, C major, C/F/G chords, both hands)', () => {
  const l1 = getPianoBeginnerLesson(1);
  assert.equal(l1.visualFocus, 'black_key_groups');
  assert.deepEqual(l1.practiceSequence.map((k) => k.pitch), ['C3', 'C4', 'C5', 'F4', 'C4']);

  const l2 = getPianoBeginnerLesson(2);
  assert.equal(l2.visualFocus, 'octaves');
  assert.deepEqual(l2.practiceSequence.map((k) => k.pitch), ['C4', 'C5', 'C3', 'C4']);

  const l3 = getPianoBeginnerLesson(3);
  assert.equal(l3.visualFocus, 'finger_numbers');
  assert.ok(l3.variants && l3.variants.length >= 2);

  const l4 = getPianoBeginnerLesson(4);
  assert.equal(l4.visualFocus, 'note_values');

  const l5 = getPianoBeginnerLesson(5);
  assert.ok(l5.variants?.some((v) => v.label.includes('Mary Had a Little Lamb')));

  const l6 = getPianoBeginnerLesson(6);
  assert.equal(l6.practiceSequence[0]?.hand, 'LH');

  const l7 = getPianoBeginnerLesson(7);
  assert.equal(l7.visualFocus, 'staff_clef');

  const l8 = getPianoBeginnerLesson(8);
  assert.equal(l8.visualFocus, 'c_major_scale');
  assert.equal(l8.practiceSequence.length, 8);

  const l9 = getPianoBeginnerLesson(9);
  assert.equal(l9.visualFocus, 'first_chords');
  assert.ok(l9.variants?.some((v) => v.steps.some((k) => k.chordNotes?.join('-') === 'C4-E4-G4')));
  assert.ok(l9.variants?.some((v) => v.steps.some((k) => k.chordNotes?.join('-') === 'F4-A4-C5')));
  assert.ok(l9.variants?.some((v) => v.steps.some((k) => k.chordNotes?.join('-') === 'G4-B4-D5')));

  const l10 = getPianoBeginnerLesson(10);
  assert.equal(l10.visualFocus, 'both_hands');
  assert.equal(l10.variants?.[0]?.hand, 'BOTH');
  assert.ok(l10.variants && l10.variants.length >= 3);
});

test('PianoInteractiveLessonView reuses SharedPianoKeyboard, supports Prev/Next, and forbids all camera/quiz code', () => {
  const source = read('src/components/lessons/PianoInteractiveLessonView.tsx');

  assert.match(source, /SharedPianoKeyboard/);
  assert.match(source, /piano-prev-lesson-btn/);
  assert.match(source, /piano-next-lesson-btn/);
  assert.match(source, /Play the next key\./);
  assert.match(source, /Try that note again\./);
  assert.match(source, /vibe-portrait\.png/);

  assert.doesNotMatch(source, /getUserMedia/i);
  assert.doesNotMatch(source, /MediaPipe/i);
  assert.doesNotMatch(source, /<video/i);
  assert.doesNotMatch(source, /Knowledge Check/i);
});

test('PianoInteractiveLessonView renders clean interactive HTML across representative lessons 1, 4, 7, 9, 10', () => {
  const cases: Array<{ lessonNumber: number; expectedTestId: string; expectedHand: string }> = [
    { lessonNumber: 1, expectedTestId: 'piano-visual-black-groups', expectedHand: 'LEFT HAND' },
    { lessonNumber: 4, expectedTestId: 'piano-visual-rhythm', expectedHand: 'RIGHT HAND' },
    { lessonNumber: 7, expectedTestId: 'piano-visual-staff', expectedHand: 'RIGHT HAND' },
    { lessonNumber: 9, expectedTestId: 'piano-visual-chords', expectedHand: 'RIGHT HAND' },
    { lessonNumber: 10, expectedTestId: 'piano-visual-both-hands', expectedHand: 'BOTH HANDS' },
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

    assert.match(html, new RegExp(c.expectedTestId), `Lesson ${c.lessonNumber} should render ${c.expectedTestId}`);
    assert.match(html, new RegExp(c.expectedHand), `Lesson ${c.lessonNumber} should show ${c.expectedHand}`);
    assert.match(html, /piano-lesson-keyboard/);
    assert.match(html, /piano-prev-lesson-btn/);
    assert.match(html, /piano-next-lesson-btn/);
    assert.doesNotMatch(html, /<video/i);
  }
});
