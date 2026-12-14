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
  'Chord Inversions',
  'Smooth Chord Changes',
  'Arpeggios',
  'More Major Scales',
  'Seventh Chords',
  'The ii–V–I Progression',
  'Sustain Pedal Technique',
  'Playing Dynamics and Expression',
  'Playing by Ear and Improvising',
  'Intermediate Piano Technique',
];

test('Acoustic Piano course defines all 30 sequential lessons synced with Piano Kingdom', () => {
  assert.equal(PIANO_BEGINNER_LESSONS.length, 30);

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

test('Lessons 21–30 implement intermediate acoustic piano concepts without electronic features or song lists', () => {
  const curriculumSrc = read('src/data/pianoBeginnerLessons.ts');
  const viewSrc = read('src/components/lessons/PianoInteractiveLessonView.tsx');
  const helperSrc = read('src/components/lessons/PianoLessonVisualHelpers.tsx');
  const combined = `${curriculumSrc}\n${viewSrc}\n${helperSrc}`;

  // Forbidden electronic/song terms across Lessons 1–30
  assert.doesNotMatch(
    combined,
    /Registration Memory|Strings|Organ|Flute|Auto Accompaniment|Split Mode|Syncro Start|Drum Pattern|Backing Track|Fill-In|weeklyGuidance|Mary Had a Little Lamb|Twinkle|Ode to Joy|Jingle Bells|When the Saints/i
  );
  assert.doesNotMatch(viewSrc, /getUserMedia|MediaPipe|<video|Knowledge Check/i);
  assert.match(viewSrc, /playInstrumentNote\(\s*'keyboard'/);
  assert.match(viewSrc, /SharedPianoKeyboard/);

  const l21 = getPianoBeginnerLesson(21);
  assert.deepEqual(
    l21.practiceSequence.slice(0, 3).map((s) => s.chordNotes?.join('-')),
    ['C3-E3-G3', 'E3-G3-C4', 'G3-C4-E4']
  );

  const l22 = getPianoBeginnerLesson(22);
  assert.equal(l22.visualFocus, 'voice_leading');
  assert.equal(l22.variants?.length, 2);

  const l23 = getPianoBeginnerLesson(23);
  assert.deepEqual(
    l23.practiceSequence.slice(0, 4).map((s) => `${s.pitch}:${s.finger}`),
    ['C4:1', 'E4:2', 'G4:3', 'C5:5']
  );

  const l24 = getPianoBeginnerLesson(24);
  assert.equal(l24.variants?.length, 3);
  assert.ok(l24.variants?.some((v) => v.label.includes('D Major') && v.steps.some((s) => s.pitch === 'F#4')));
  assert.ok(l24.variants?.some((v) => v.label.includes('F Major') && v.steps.some((s) => s.displayPitch === 'B♭3')));
  assert.ok(l24.variants?.some((v) => v.label.includes('B♭ Major') && v.steps.some((s) => s.displayPitch === 'E♭4')));

  const l25 = getPianoBeginnerLesson(25);
  assert.ok(l25.variants?.some((v) => v.steps.some((s) => s.chordNotes?.join('-') === 'C4-E4-G4-A#4')));
  assert.ok(l25.variants?.some((v) => v.steps.some((s) => s.chordNotes?.join('-') === 'G3-B3-D4-F4')));
  assert.ok(l25.variants?.some((v) => v.steps.some((s) => s.chordNotes?.join('-') === 'D4-F4-A4-C5')));

  const l26 = getPianoBeginnerLesson(26);
  assert.equal(l26.variants?.length, 3);

  const l27 = getPianoBeginnerLesson(27);
  assert.equal(l27.hasPedalToggle, true);

  const l28 = getPianoBeginnerLesson(28);
  assert.equal(l28.visualFocus, 'dynamics_expression');
  assert.equal(l28.hasDynamicsToggle, true);

  const l29 = getPianoBeginnerLesson(29);
  assert.ok(l29.variants?.some((v) => v.freePentatonic === true));

  const l30 = getPianoBeginnerLesson(30);
  assert.equal(l30.hasPedalToggle, true);
  assert.equal(l30.hasDynamicsToggle, true);
});

test('PianoInteractiveLessonView renders clean acoustic UI across L21–L30', () => {
  const cases: Array<{ lessonNumber: number; expectedMatch: RegExp }> = [
    { lessonNumber: 21, expectedMatch: /piano-visual-inversions/ },
    { lessonNumber: 22, expectedMatch: /piano-visual-voice-leading/ },
    { lessonNumber: 23, expectedMatch: /piano-visual-c-arpeggio/ },
    { lessonNumber: 24, expectedMatch: /piano-visual-more-scales/ },
    { lessonNumber: 25, expectedMatch: /piano-visual-sevenths/ },
    { lessonNumber: 26, expectedMatch: /piano-visual-ii-v-i/ },
    { lessonNumber: 27, expectedMatch: /piano-pedal-btn/ },
    { lessonNumber: 28, expectedMatch: /piano-visual-dynamics-arc/ },
    { lessonNumber: 29, expectedMatch: /piano-visual-ear-improv/ },
    { lessonNumber: 30, expectedMatch: /piano-visual-intermediate/ },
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
    assert.match(html, /Lesson \d+ of 30/);
    assert.doesNotMatch(html, /piano-lesson-completed-banner|Revisit or advance|min\/day/i);
    assert.doesNotMatch(html, /<video/i);
  }
});
