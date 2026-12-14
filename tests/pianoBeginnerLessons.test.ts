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
  'Sharps, Flats and Touch Control',
  'The G Major Scale and F♯',
  'Piano Tone, Legato and Staccato',
  'Steady Rhythm and Tempo Control',
  'Left-Hand Chord Progressions',
  'Blocked Chords and Arpeggios',
  'Strong Downbeats and Lead-In Counting',
  'Two-Hand Balance: Harmony and Melody',
  'Musical Phrases and Clean Cadences',
  'Your First Acoustic Piano Piece',
];

test('Acoustic Piano course defines all 20 sequential lessons synced with Piano Kingdom', () => {
  assert.equal(PIANO_BEGINNER_LESSONS.length, 20);

  EXPECTED_TITLES.forEach((expectedTitle, idx) => {
    const lessonNumber = idx + 1;
    const lesson = getPianoBeginnerLesson(lessonNumber);
    assert.ok(lesson, `Missing Piano lesson ${lessonNumber}`);
    assert.equal(lesson.lessonNumber, lessonNumber);
    assert.equal(lesson.title, expectedTitle);
    assert.ok(lesson.practiceSequence.length >= 3, `Lesson ${lessonNumber} must define playable keys`);

    const kingdomNode = PIANO_KINGDOM_CONFIG.lessons.find((item) => item.id === lesson.lessonId);
    assert.ok(kingdomNode, `Missing Piano Kingdom lesson ${lesson.lessonId}`);
    assert.equal(kingdomNode.title, expectedTitle);
  });
});

test('Acoustic Piano course preserves authentic piano curriculum without song names or electronic keyboard features', () => {
  const curriculumSrc = read('src/data/pianoBeginnerLessons.ts');
  const viewSrc = read('src/components/lessons/PianoInteractiveLessonView.tsx');
  const helperSrc = read('src/components/lessons/PianoLessonVisualHelpers.tsx');
  const combined = `${curriculumSrc}\n${viewSrc}\n${helperSrc}`;

  // Zero song examples/recommendations in Piano lessons
  assert.doesNotMatch(combined, /Mary Had a Little Lamb|Twinkle|Ode to Joy|Jingle Bells|When the Saints/i);
  // Zero electronic keyboard / synth features or clutter
  assert.doesNotMatch(
    combined,
    /PianoElectronicControls|Auto Accompaniment|Single-Finger|Syncro Start|Split Mode|Fill-In|weeklyGuidance|Revisit or advance/i
  );
  // Zero camera / quiz
  assert.doesNotMatch(viewSrc, /getUserMedia|MediaPipe|<video|Knowledge Check/i);
  // Authentic acoustic piano sound & reused keyboard
  assert.match(viewSrc, /playInstrumentNote\(\s*'keyboard'/);
  assert.match(viewSrc, /SharedPianoKeyboard/);

  const l11 = getPianoBeginnerLesson(11);
  assert.equal(l11.hasDynamicsToggle, true);
  assert.ok(l11.practiceSequence.some((s) => s.pitch === 'C#4'));

  const l12 = getPianoBeginnerLesson(12);
  assert.deepEqual(
    l12.practiceSequence.map((s) => s.pitch),
    ['G3', 'A3', 'B3', 'C4', 'D4', 'E4', 'F#4', 'G4']
  );

  const l14 = getPianoBeginnerLesson(14);
  assert.equal(l14.hasMetronomeToggle, true);

  const l15 = getPianoBeginnerLesson(15);
  assert.deepEqual(
    l15.practiceSequence.map((s) => s.chordNotes?.join('-')),
    ['C3-E3-G3', 'F3-A3-C4', 'G3-B3-D4', 'A3-C4-E4']
  );

  const l16 = getPianoBeginnerLesson(16);
  assert.ok(l16.variants?.some((v) => v.label.includes('Blocked Chords')));
  assert.ok(l16.variants?.some((v) => v.label.includes('Broken Arpeggios')));

  const l20 = getPianoBeginnerLesson(20);
  assert.equal(l20.hasDynamicsToggle, true);
  assert.equal(l20.variants?.length, 2);
});

test('PianoInteractiveLessonView renders clean acoustic UI across L1, L5, L11, L14, L16, L20', () => {
  const cases: Array<{ lessonNumber: number; expectedMatch: RegExp }> = [
    { lessonNumber: 1, expectedMatch: /piano-visual-black-groups/ },
    { lessonNumber: 5, expectedMatch: /Stepwise Pattern/ },
    { lessonNumber: 11, expectedMatch: /piano-dynamics-soft-btn/ },
    { lessonNumber: 14, expectedMatch: /piano-metronome-btn/ },
    { lessonNumber: 16, expectedMatch: /Broken Arpeggios/ },
    { lessonNumber: 20, expectedMatch: /Study I: Two-Hand Legato Etude/ },
  ];

  for (const c of cases) {
    const html = renderToStaticMarkup(
      React.createElement(PianoInteractiveLessonView, {
        lessonNumber: c.lessonNumber,
        lessonId: `pk_${String(c.lessonNumber).padStart(2, '0')}`,
        isAlreadyCompleted: true,
        onBackToMap: () => {},
        onCompleteLesson: () => {},
        onSelectLessonNumber: () => {},
      })
    );

    assert.match(html, c.expectedMatch, `Lesson ${c.lessonNumber} missing expected element`);
    assert.match(html, /piano-lesson-keyboard/);
    assert.match(html, /piano-prev-lesson-btn/);
    assert.match(html, /piano-next-lesson-btn/);
    assert.doesNotMatch(html, /piano-lesson-completed-banner|Revisit or advance|min\/day/i);
    assert.doesNotMatch(html, /<video/i);
  }
});
