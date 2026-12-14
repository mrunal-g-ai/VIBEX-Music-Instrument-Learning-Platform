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
  'Diminished Chords',
  'Augmented Chords',
  'Suspended Chords',
  'Sixth and Ninth Chords',
  'Minor Scales',
  'Modes of the Major Scale',
  'Pentatonic and Blues Scales',
  'Chord-Tone Soloing',
  'Shell Voicings and Rootless Chords',
  'Advanced Piano Technique and Expression',
];

test('Acoustic Piano course defines all 40 sequential lessons synced with Piano Kingdom', () => {
  assert.equal(PIANO_BEGINNER_LESSONS.length, 40);
  assert.equal(PIANO_KINGDOM_CONFIG.lessons.length, 40);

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

test('Lessons 31–40 implement early advanced harmony & improvisation without electronic features', () => {
  const curriculumSrc = read('src/data/pianoBeginnerLessons.ts');
  const viewSrc = read('src/components/lessons/PianoInteractiveLessonView.tsx');
  const helperSrc = read('src/components/lessons/PianoLessonVisualHelpers.tsx');
  const combined = `${curriculumSrc}\n${viewSrc}\n${helperSrc}`;

  assert.doesNotMatch(
    combined,
    /Registration Memory|Strings|Organ|Flute|Auto Accompaniment|Split Mode|Syncro Start|Drum Pattern|Backing Track|Fill-In|weeklyGuidance|Mary Had a Little Lamb|Twinkle|Ode to Joy|Jingle Bells|When the Saints/i
  );
  assert.doesNotMatch(viewSrc, /getUserMedia|MediaPipe|<video|Knowledge Check/i);
  assert.match(viewSrc, /playInstrumentNote\(\s*'keyboard'/);
  assert.match(viewSrc, /SharedPianoKeyboard/);

  const l31 = getPianoBeginnerLesson(31);
  assert.ok(l31.variants?.some((v) => v.steps.some((s) => s.chordNotes?.join('-') === 'C4-D#4-F#4')));
  assert.ok(l31.variants?.some((v) => v.steps.some((s) => s.chordNotes?.join('-') === 'C4-D#4-F#4-A4')));

  const l32 = getPianoBeginnerLesson(32);
  assert.ok(l32.practiceSequence.some((s) => s.chordNotes?.join('-') === 'C4-E4-G#4'));

  const l33 = getPianoBeginnerLesson(33);
  assert.ok(l33.variants?.some((v) => v.steps.some((s) => s.chordNotes?.join('-') === 'C4-D4-G4')));
  assert.ok(l33.variants?.some((v) => v.steps.some((s) => s.chordNotes?.join('-') === 'C4-F4-G4')));

  const l34 = getPianoBeginnerLesson(34);
  assert.ok(l34.variants?.some((v) => v.steps.some((s) => s.chordNotes?.join('-') === 'C4-E4-G4-A4')));
  assert.ok(l34.variants?.some((v) => v.steps.some((s) => s.chordNotes?.join('-') === 'C4-E4-G4-B4-D5')));
  assert.ok(l34.variants?.some((v) => v.steps.some((s) => s.chordNotes?.join('-') === 'C4-E4-G4-A#4-D5')));

  const l35 = getPianoBeginnerLesson(35);
  assert.equal(l35.variants?.length, 4);

  const l36 = getPianoBeginnerLesson(36);
  assert.equal(l36.visualFocus, 'major_modes');
  assert.equal(l36.variants?.length, 4);

  const l37 = getPianoBeginnerLesson(37);
  assert.ok(l37.variants?.some((v) => Array.isArray(v.freeNotes) && v.freeNotes.includes('F#4')));

  const l38 = getPianoBeginnerLesson(38);
  assert.equal(l38.visualFocus, 'chord_tone_soloing');

  const l39 = getPianoBeginnerLesson(39);
  assert.ok(l39.practiceSequence.some((s) => s.chordNotes?.join('-') === 'C3-B3'));
  assert.ok(l39.practiceSequence.some((s) => s.chordNotes?.join('-') === 'G3-F4'));
  assert.ok(l39.variants?.some((v) => v.steps.some((s) => s.chordNotes?.join('-') === 'F3-A3-C4-E4')));

  const l40 = getPianoBeginnerLesson(40);
  assert.equal(l40.hasDynamicsToggle, true);
  assert.equal(l40.hasPedalToggle, true);
  assert.ok(l40.variants?.some((v) => (v.requiredTapCount ?? 0) >= 8));
});

test('PianoInteractiveLessonView renders clean acoustic UI across L31–L40', () => {
  const cases: Array<{ lessonNumber: number; expectedMatch: RegExp }> = [
    { lessonNumber: 31, expectedMatch: /piano-visual-diminished/ },
    { lessonNumber: 32, expectedMatch: /piano-visual-augmented/ },
    { lessonNumber: 33, expectedMatch: /piano-visual-suspended/ },
    { lessonNumber: 34, expectedMatch: /piano-visual-extensions/ },
    { lessonNumber: 35, expectedMatch: /piano-visual-minor-scales/ },
    { lessonNumber: 36, expectedMatch: /piano-visual-modes/ },
    { lessonNumber: 37, expectedMatch: /piano-visual-blues/ },
    { lessonNumber: 38, expectedMatch: /piano-visual-chord-tones/ },
    { lessonNumber: 39, expectedMatch: /piano-visual-shells/ },
    { lessonNumber: 40, expectedMatch: /piano-visual-advanced/ },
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
    assert.match(html, /Lesson \d+ of 40/);
    assert.doesNotMatch(html, /piano-lesson-completed-banner|Revisit or advance|min\/day/i);
    assert.doesNotMatch(html, /<video/i);
  }
});
