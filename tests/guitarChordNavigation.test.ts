import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  EXTENDED_GUITAR_CHORDS,
  GuitarConceptPanel,
  resolveChordsForLesson,
  shortChordSymbol,
} from '../src/components/lessons/GuitarConceptPanel';
import { GUITAR_DETAILED_LESSONS } from '../src/data/guitarKingdomCurriculum';

test('Lesson 6 resolves G Major -> C Major -> D Major -> E Minor in exact order', () => {
  const chords = resolveChordsForLesson(6, 'l6_ex1');
  assert.deepStrictEqual(chords, ['G Major', 'C Major', 'D Major', 'E Minor']);
  assert.deepStrictEqual(chords.map(shortChordSymbol), ['G', 'C', 'D', 'Em']);
});

test('Multi-chord lessons resolve valid voicings in EXTENDED_GUITAR_CHORDS', () => {
  assert.deepStrictEqual(resolveChordsForLesson(3, 'l3_ex1'), ['E Minor', 'A Minor']);
  assert.deepStrictEqual(resolveChordsForLesson(4, 'l4_ex1'), ['E Major', 'A Major', 'D Major']);

  const l12 = resolveChordsForLesson(12, 'l12_ex1');
  assert.ok(l12.includes('Emaj7'), 'Lesson 12 should include Major 7');
  assert.ok(l12.includes('Em7'), 'Lesson 12 should include Minor 7');
  assert.ok(l12.includes('E7') && l12.includes('A7') && l12.includes('D7'), 'Lesson 12 should include Dominant 7s');

  for (const lesson of GUITAR_DETAILED_LESSONS) {
    for (const ex of lesson.exercises) {
      for (const cName of resolveChordsForLesson(lesson.lessonNumber, ex.id)) {
        const voicing = EXTENDED_GUITAR_CHORDS[cName];
        assert.ok(voicing, `Missing voicing for "${cName}" in Lesson ${lesson.lessonNumber}`);
        assert.strictEqual(voicing.strings.length, 6, `${cName} must define 6 strings`);
      }
    }
  }
});

test('GuitarConceptPanel renders step-by-step chord progression and single chord diagram for Lesson 6', () => {
  const lesson6 = GUITAR_DETAILED_LESSONS.find((l) => l.lessonNumber === 6);
  assert.ok(lesson6, 'Lesson 6 must exist');
  const ex1 = lesson6.exercises[0];
  const noop = () => {};

  const gHtml = renderToStaticMarkup(
    React.createElement(GuitarConceptPanel, {
      lesson: lesson6,
      exercise: ex1,
      activeStep: ex1.notes[0],
      activeChordName: 'G Major',
      viewedChords: [],
      allChordsReadyToPractice: false,
      onSelectChord: noop,
      onPrevChord: noop,
      onNextChord: noop,
      onProceedToPractice: noop,
      onSelectNoteSpot: noop,
      onPlayChord: noop,
      onPlayExerciseDemo: noop,
      isPlayingDemo: false,
    })
  );
  assert.ok(gHtml.includes('Learn the Chords: 1 of 4'));
  assert.ok(gHtml.includes('chord-diagram-G Major'));
  assert.ok(!gHtml.includes('chord-diagram-C Major'));
  assert.ok(gHtml.includes('Next – Learn C Major'));
  assert.ok(!gHtml.includes('guitar-prev-chord-btn'));

  const cHtml = renderToStaticMarkup(
    React.createElement(GuitarConceptPanel, {
      lesson: lesson6,
      exercise: ex1,
      activeStep: ex1.notes[0],
      activeChordName: 'C Major',
      viewedChords: ['G Major'],
      allChordsReadyToPractice: false,
      onSelectChord: noop,
      onPrevChord: noop,
      onNextChord: noop,
      onProceedToPractice: noop,
      onSelectNoteSpot: noop,
      onPlayChord: noop,
      onPlayExerciseDemo: noop,
      isPlayingDemo: false,
    })
  );
  assert.ok(cHtml.includes('Learn the Chords: 2 of 4'));
  assert.ok(cHtml.includes('Previous – G Major'));
  assert.ok(cHtml.includes('Next – Learn D Major'));

  const dHtml = renderToStaticMarkup(
    React.createElement(GuitarConceptPanel, {
      lesson: lesson6,
      exercise: ex1,
      activeStep: ex1.notes[0],
      activeChordName: 'D Major',
      viewedChords: ['G Major', 'C Major'],
      allChordsReadyToPractice: false,
      onSelectChord: noop,
      onPrevChord: noop,
      onNextChord: noop,
      onProceedToPractice: noop,
      onSelectNoteSpot: noop,
      onPlayChord: noop,
      onPlayExerciseDemo: noop,
      isPlayingDemo: false,
    })
  );
  assert.ok(dHtml.includes('Learn the Chords: 3 of 4'));
  assert.ok(dHtml.includes('Previous – C Major'));
  assert.ok(dHtml.includes('Next – Learn E Minor'));

  const emHtml = renderToStaticMarkup(
    React.createElement(GuitarConceptPanel, {
      lesson: lesson6,
      exercise: ex1,
      activeStep: ex1.notes[0],
      activeChordName: 'E Minor',
      viewedChords: ['G Major', 'C Major', 'D Major', 'E Minor'],
      allChordsReadyToPractice: true,
      onSelectChord: noop,
      onPrevChord: noop,
      onNextChord: noop,
      onProceedToPractice: noop,
      onSelectNoteSpot: noop,
      onPlayChord: noop,
      onPlayExerciseDemo: noop,
      isPlayingDemo: false,
    })
  );
  assert.ok(emHtml.includes('Learn the Chords: 4 of 4'));
  assert.ok(emHtml.includes('Previous – D Major'));
  assert.ok(emHtml.includes('Next – Practise All Four Chords'));
  assert.ok(emHtml.includes("Great! You&#x27;ve learned all four chords. Now let&#x27;s practise them together."));
  assert.ok(emHtml.includes('Next: Practice on Fretboard'));
});

test('Guitar lesson components use responsive Laptop, Tablet, and Mobile layouts without invalid breakpoints', () => {
  const shellSrc = fs.readFileSync(
    path.resolve('src/components/lessons/AdventureLessonShell.tsx'),
    'utf8'
  );
  assert.ok(shellSrc.includes('max-w-[1400px]'), 'Shell should expand to max-w-[1400px] on laptop/desktop');
  assert.ok(!shellSrc.includes('xs:inline'), 'Shell must not use invalid Tailwind xs: breakpoint');
  assert.ok(shellSrc.includes('clamp('), 'Shell title should use responsive clamp() sizing');

  const viewSrc = fs.readFileSync(
    path.resolve('src/components/lessons/StringInstrumentLessonView.tsx'),
    'utf8'
  );
  assert.ok(viewSrc.includes('grid-cols-2 sm:flex'), '2-step progress bar must adapt cleanly on mobile');
  assert.ok(viewSrc.includes('flex-1 flex flex-col'), 'Guitar lesson view must distribute vertical space cleanly');

  const fretboardSrc = fs.readFileSync(
    path.resolve('src/components/instruments/MasterGuitarFretboard.tsx'),
    'utf8'
  );
  assert.ok(fretboardSrc.includes('md:min-w-0'), 'Fretboard must expand fluidly to 100% width on tablet/desktop');
  assert.ok(fretboardSrc.includes('overflow-x-auto'), 'Fretboard scroll must stay internal to the fretboard container');
  assert.ok(!fretboardSrc.includes('relative w-full h-7 flex'), 'Fretboard string rows must use flex-1 instead of fixed h-7');
});
