import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

import {
  DAILY_FRETBOARD_ROUTINE,
  findAllPositionsForNote,
  getFretPosition,
  getNoteFrequencyFromMidi,
  getTwelfthFretEquivalent,
  getTwoStringOctavePartner,
  GUITAR_FRETBOARD_LESSONS,
  GUITAR_STRINGS_STANDARD,
  OPEN_STRING_MNEMONIC,
} from '../src/data/guitarFretboardMasteryCurriculum';
import {
  createInitialFretboardProgress,
  mergeFretboardProgress,
} from '../src/services/fretboardMasteryProgressService';

test('Lesson 1 & Standard Tuning: six open strings thickest (6th E) to thinnest (1st E) with exact 12-TET pitch', () => {
  assert.equal(GUITAR_STRINGS_STANDARD.length, 6);
  assert.deepEqual(
    GUITAR_STRINGS_STANDARD.map((s) => `${s.stringNumber}:${s.openNoteName}`),
    ['6:E', '5:A', '4:D', '3:G', '2:B', '1:E']
  );
  assert.equal(OPEN_STRING_MNEMONIC, 'Eddie Ate Dynamite, Good Bye Eddie');

  const expectedOpenFreqs = [82.41, 110.0, 146.83, 196.0, 246.94, 329.63];
  GUITAR_STRINGS_STANDARD.forEach((s, idx) => {
    const pos = getFretPosition(idx, 0, 'sharp');
    assert.ok(
      Math.abs(pos.frequency - expectedOpenFreqs[idx]) < 0.05,
      `String ${s.stringNumber} expected ~${expectedOpenFreqs[idx]} Hz, got ${pos.frequency}`
    );
  });
});

test('10-lesson curriculum order, titles, and zero missing pedagogy', () => {
  assert.equal(GUITAR_FRETBOARD_LESSONS.length, 10);
  const expectedTitles = [
    'Lesson 01 – Open Strings',
    'Lesson 02 – The Musical Alphabet',
    'Lesson 03 – Low E String',
    'Lesson 04 – A String',
    'Lesson 05 – Octaves',
    'Lesson 06 – The 12th-Fret Rule',
    'Lesson 07 – Learn Note Pairs',
    'Lesson 08 – Connect with CAGED',
    'Lesson 09 – Apply It to Chords',
    'Lesson 10 – Apply It to Scales',
  ];
  assert.deepEqual(
    GUITAR_FRETBOARD_LESSONS.map((l) => l.title),
    expectedTitles
  );

  for (const lesson of GUITAR_FRETBOARD_LESSONS) {
    assert.ok(lesson.explanation.length >= 2, `${lesson.id} needs explanation`);
    assert.ok(lesson.demoSequence.length >= 2, `${lesson.id} needs demo sequence`);
    assert.ok(lesson.exercises.length >= 2, `${lesson.id} needs interactive exercises`);
    assert.ok(
      lesson.knowledgeCheck.options.length === 4,
      `${lesson.id} knowledge check needs 4 options`
    );
  }
});

test('Lesson 3 & 4: Low E string and A string note mappings & chromatic consistency', () => {
  const lowEFrets = [0, 1, 3, 5, 7, 8, 10, 12];
  const lowENotes = lowEFrets.map((f) => getFretPosition(0, f, 'sharp').noteSharp);
  assert.deepEqual(lowENotes, ['E', 'F', 'G', 'A', 'B', 'C', 'D', 'E']);

  const aFrets = [0, 1, 3, 5, 7, 8, 10, 12];
  const aNotes = aFrets.map((f) => getFretPosition(1, f, 'flat').noteFlat);
  assert.deepEqual(aNotes, ['A', 'Bb', 'C', 'D', 'E', 'F', 'G', 'A']);

  // Verify complete chromatic sequence 0..12 on A string includes B natural at Fret 2
  const aChromatic = Array.from({ length: 13 }, (_, f) =>
    getFretPosition(1, f, 'flat').noteFlat
  );
  assert.deepEqual(aChromatic, [
    'A', 'Bb', 'B', 'C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A',
  ]);
});

test('Lesson 5 & 8: Two-string, two-fret octave pairs double pitch accurately', () => {
  // Example 1: Low E fret 3 = G -> D fret 5 = G
  const lowEG = getFretPosition(0, 3, 'sharp');
  const dOctaveG = getTwoStringOctavePartner({ stringIndex: 0, fret: 3 });
  assert.deepEqual(dOctaveG, { stringIndex: 2, fret: 5 });
  const dPosG = getFretPosition(dOctaveG!.stringIndex, dOctaveG!.fret, 'sharp');
  assert.equal(lowEG.noteSharp, 'G');
  assert.equal(dPosG.noteSharp, 'G');
  assert.equal(dPosG.midi - lowEG.midi, 12);
  assert.ok(Math.abs(dPosG.frequency / lowEG.frequency - 2) < 1e-6);

  // Example 2: A string fret 3 = C -> G fret 5 = C
  const aC = getFretPosition(1, 3, 'sharp');
  const gOctaveC = getTwoStringOctavePartner({ stringIndex: 1, fret: 3 });
  assert.deepEqual(gOctaveC, { stringIndex: 3, fret: 5 });
  const gPosC = getFretPosition(gOctaveC!.stringIndex, gOctaveC!.fret, 'sharp');
  assert.equal(aC.noteSharp, 'C');
  assert.equal(gPosC.noteSharp, 'C');
  assert.equal(gPosC.midi - aC.midi, 12);
  assert.ok(Math.abs(gPosC.frequency / aC.frequency - 2) < 1e-6);
});

test('Lesson 6: 12th-fret rule across all 6 strings & frets 13..24 mirror frets 1..12', () => {
  for (let s = 0; s < 6; s++) {
    const openPos = getFretPosition(s, 0, 'sharp');
    const twelfthPos = getFretPosition(s, 12, 'sharp');
    assert.equal(openPos.noteSharp, twelfthPos.noteSharp);
    assert.equal(twelfthPos.midi - openPos.midi, 12);
    assert.ok(Math.abs(twelfthPos.frequency - openPos.frequency * 2) < 1e-6);

    const upper = getTwelfthFretEquivalent({ stringIndex: s, fret: 3 });
    assert.deepEqual(upper, { stringIndex: s, fret: 15 });
    assert.equal(
      getFretPosition(s, 3, 'sharp').noteSharp,
      getFretPosition(s, 15, 'sharp').noteSharp
    );
  }
  assert.ok(Math.abs(getNoteFrequencyFromMidi(69) - 440) < 1e-9);
});

test('Lesson 7, 9, 10 & Daily 10-Min Routine: note finder, barre roots, E minor pentatonic, and 10m split', () => {
  const gPositions = findAllPositionsForNote('G', 12);
  assert.equal(gPositions.length, 7);

  const cAnchorPositions = findAllPositionsForNote('C', 12, [0, 1]);
  assert.deepEqual(cAnchorPositions, [
    { stringIndex: 0, fret: 8 },
    { stringIndex: 1, fret: 3 },
  ]);

  // Barre chord root checks
  assert.equal(getFretPosition(0, 3, 'sharp').noteSharp, 'G'); // E-shape G major
  assert.equal(getFretPosition(1, 3, 'sharp').noteSharp, 'C'); // A-shape C major

  // E minor pentatonic open notes on 6th..1st strings
  const empLesson = GUITAR_FRETBOARD_LESSONS[9];
  const scaleNotes = new Set(
    empLesson.demoSequence.map((d) => getFretPosition(d.stringIndex, d.fret, 'sharp').noteSharp)
  );
  assert.deepEqual(Array.from(scaleNotes).sort(), ['A', 'B', 'D', 'E', 'G']);

  // Daily 10-minute routine sums strictly to 10 minutes
  assert.deepEqual(
    DAILY_FRETBOARD_ROUTINE.map((b) => b.minutes),
    [1, 3, 3, 2, 1]
  );
  assert.equal(
    DAILY_FRETBOARD_ROUTINE.reduce((sum, b) => sum + b.minutes, 0),
    10
  );
});

test('Progress persistence starts at honest zeros & merges monotonically', () => {
  const initial = createInitialFretboardProgress();
  assert.equal(initial.instrumentSlug, 'guitar');
  assert.equal(initial.completedLessons.length, 0);
  assert.equal(initial.correctNoteIdentifications, 0);
  assert.equal(initial.totalNoteAttempts, 0);
  assert.equal(initial.practiceDurationSeconds, 0);
  assert.equal(initial.currentLesson, 1);

  const merged = mergeFretboardProgress(
    { ...initial, completedLessons: ['fb_lesson_01'], practiceDurationSeconds: 120 },
    { ...initial, currentLesson: 2, completedLessons: ['fb_lesson_02'], totalNoteAttempts: 5 }
  );
  assert.deepEqual(merged.completedLessons, ['fb_lesson_01', 'fb_lesson_02']);
  assert.equal(merged.currentLesson, 2);
  assert.equal(merged.practiceDurationSeconds, 120);
  assert.equal(merged.totalNoteAttempts, 5);
});

test('PracticeView isolates Fretboard Mastery strictly to Guitar', () => {
  const src = fs.readFileSync(
    path.resolve(process.cwd(), 'src/views/PracticeView.tsx'),
    'utf8'
  );
  assert.ok(src.includes("activeInstrument === 'guitar'"));
  assert.ok(src.includes('GuitarFretboardMastery'));
  // Ensure GuitarFretboardMastery is only rendered under activeInstrument === 'guitar'
  const matches = [...src.matchAll(/<GuitarFretboardMastery/g)];
  assert.equal(matches.length, 1);
  const idx = matches[0].index!;
  const preceding = src.slice(Math.max(0, idx - 180), idx);
  assert.ok(preceding.includes("activeInstrument === 'guitar'"));
});
