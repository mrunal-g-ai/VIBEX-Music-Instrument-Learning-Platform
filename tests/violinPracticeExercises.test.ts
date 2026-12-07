import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  computeViolinStepDurationMs,
  getViolinExercisesByCategory,
  getViolinNoteFrequency,
  VIOLIN_CATEGORY_META,
  VIOLIN_PRACTICE_EXERCISES,
  VIOLIN_STRINGS,
} from '../src/data/violinMinimalPracticeExercises';

test('Violin Practice defines all 4 categories and 4 strings (G, D, A, E)', () => {
  assert.deepEqual(
    VIOLIN_CATEGORY_META.map((c) => c.label),
    ['Finger Exercises', 'Bow Exercises', 'Scale Exercises', 'Rhythm Exercises']
  );
  assert.deepEqual(
    VIOLIN_STRINGS.map((s) => s.id),
    ['G', 'D', 'A', 'E']
  );
});

test('Violin Practice includes Exercises 1-11 plus Combined Beginner Exercise', () => {
  assert.equal(getViolinExercisesByCategory('fingers').length, 6);
  assert.equal(getViolinExercisesByCategory('bow').length, 4);
  assert.equal(getViolinExercisesByCategory('scales').length, 1);
  assert.equal(getViolinExercisesByCategory('rhythm').length, 1);
});

test('Exercise 1, Exercise 3, Exercise 4, and Exercise 6 D Major Scale match exact notes and fingers', () => {
  const ex1 = VIOLIN_PRACTICE_EXERCISES.find((e) => e.id === 'ex-1-open-first-finger')!;
  const ex1Steps = ex1.buildSteps();
  assert.deepEqual(
    ex1Steps.map((s) => `${s.stringId}:${s.noteLabel}:${s.finger}`),
    ['A:A:0', 'A:B:1', 'A:A:0', 'A:B:1', 'D:D:0', 'D:E:1', 'D:D:0', 'D:E:1']
  );
  assert.ok(ex1Steps.every((s) => s.durationBeats === 2));

  const ex3 = VIOLIN_PRACTICE_EXERCISES.find((e) => e.id === 'ex-3-123-pattern')!;
  const ex3Steps = ex3.buildSteps();
  assert.deepEqual(
    ex3Steps.slice(0, 7).map((s) => s.noteLabel),
    ['A', 'B', 'C#', 'D', 'C#', 'B', 'A']
  );
  assert.deepEqual(
    ex3Steps.slice(7).map((s) => s.noteLabel),
    ['D', 'E', 'F#', 'G', 'F#', 'E', 'D']
  );

  const ex6 = VIOLIN_PRACTICE_EXERCISES.find((e) => e.id === 'ex-6-d-major-scale')!;
  const asc = ex6.buildSteps({ direction: 'ascending' });
  assert.deepEqual(
    asc.map((s) => `${s.noteLabel}(${s.stringId}${s.finger})`),
    ['D(D0)', 'E(D1)', 'F#(D2)', 'G(D3)', 'A(A0)', 'B(A1)', 'C#(A2)', 'D(A3)']
  );
  const desc = ex6.buildSteps({ direction: 'descending' });
  assert.deepEqual(
    desc.map((s) => s.noteLabel),
    ['D', 'C#', 'B', 'A', 'G', 'F#', 'E', 'D']
  );
});

test('Bow and Rhythm exercises alternate down/up bows and use accurate beat durations', () => {
  const ex8 = VIOLIN_PRACTICE_EXERCISES.find((e) => e.id === 'ex-8-detache')!;
  const ex8Steps = ex8.buildSteps();
  assert.deepEqual(
    ex8Steps.map((s) => s.bow),
    ['down', 'up', 'down', 'up']
  );
  assert.ok(ex8Steps.every((s) => s.durationBeats === 2));

  const ex10 = VIOLIN_PRACTICE_EXERCISES.find((e) => e.id === 'ex-10-string-crossings')!;
  assert.deepEqual(
    ex10.buildSteps().map((s) => s.stringId),
    ['A', 'D', 'A', 'D', 'D', 'G', 'D', 'G', 'A', 'E', 'A', 'E']
  );

  const ex11 = VIOLIN_PRACTICE_EXERCISES.find((e) => e.id === 'ex-11-rhythm-bowing')!;
  assert.deepEqual(
    ex11.buildSteps({ rhythmFilter: 'whole' }).map((s) => s.durationBeats),
    [4, 4]
  );
  assert.deepEqual(
    ex11.buildSteps({ rhythmFilter: 'eighth' }).map((s) => s.durationBeats),
    [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5]
  );

  assert.equal(Math.round(getViolinNoteFrequency('A', 0)), 440);
  assert.equal(computeViolinStepDurationMs(60, 1), 1000);
});

test('MinimalViolinPractice renders clean fingerboard and bow indicator without SVG arrows', () => {
  const src = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/practice/MinimalViolinPractice.tsx'),
    'utf8'
  );
  assert.match(src, /violin-fingerboard/);
  assert.match(src, /violin-bow-indicator/);
  assert.match(src, /violin-play-pause-btn/);
  assert.doesNotMatch(src, /<svg/i);
});
