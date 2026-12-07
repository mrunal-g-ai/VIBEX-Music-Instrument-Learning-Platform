import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  computePianoStepDurationMs,
  getPianoExercisesByCategory,
  PIANO_CATEGORY_META,
  PIANO_KEY_MAP,
  PIANO_PRACTICE_EXERCISES,
} from '../src/data/pianoMinimalPracticeExercises';

test('Piano Practice defines 3 categories and all 9 levels', () => {
  assert.deepEqual(
    PIANO_CATEGORY_META.map((c) => c.label),
    ['Finger Exercises', 'Scale Exercises', 'Chord Exercises']
  );

  const levels = PIANO_PRACTICE_EXERCISES.map((e) => e.level).sort((a, b) => a - b);
  assert.deepEqual(levels, [1, 2, 3, 4, 5, 6, 7, 8, 9]);

  assert.deepEqual(
    getPianoExercisesByCategory('fingers').map((e) => e.level),
    [1, 2, 3, 4, 8, 9]
  );
  assert.deepEqual(
    getPianoExercisesByCategory('scales').map((e) => e.level),
    [5]
  );
  assert.deepEqual(
    getPianoExercisesByCategory('chords').map((e) => e.level),
    [6, 7]
  );
});

test('Level 1 Five-Finger Walk matches exact notes and RH/LH fingers', () => {
  const ex = PIANO_PRACTICE_EXERCISES.find((e) => e.level === 1)!;
  const rh = ex.buildSteps({ hand: 'right' });
  assert.deepEqual(
    rh.map((s) => s.keys[0].note),
    ['C4', 'D4', 'E4', 'F4', 'G4', 'F4', 'E4', 'D4', 'C4']
  );
  assert.deepEqual(
    rh.map((s) => s.keys[0].finger),
    [1, 2, 3, 4, 5, 4, 3, 2, 1]
  );

  const lh = ex.buildSteps({ hand: 'left' });
  assert.deepEqual(
    lh.map((s) => s.keys[0].note),
    ['C3', 'D3', 'E3', 'F3', 'G3', 'F3', 'E3', 'D3', 'C3']
  );
  assert.deepEqual(
    lh.map((s) => s.keys[0].finger),
    [5, 4, 3, 2, 1, 2, 3, 4, 5]
  );
});

test('Level 3 Finger Skips & Level 4 Held-Note Exercise match exact patterns', () => {
  const l3 = PIANO_PRACTICE_EXERCISES.find((e) => e.level === 3)!;
  const l3Rh = l3.buildSteps({ hand: 'right' });
  assert.deepEqual(
    l3Rh.map((s) => s.keys[0].finger),
    [1, 3, 2, 4, 3, 5, 4, 2, 3, 1]
  );

  const l4 = PIANO_PRACTICE_EXERCISES.find((e) => e.level === 4)!;
  const l4Steps = l4.buildSteps({ hand: 'both' });
  assert.equal(l4Steps.length, 8);
  // First 4 counts: LH holds C3 while RH plays C4 D4 E4 F4
  for (let i = 0; i < 4; i++) {
    const lh = l4Steps[i].keys.find((k) => k.hand === 'left')!;
    assert.equal(lh.note, 'C3');
    assert.equal(i === 0 ? lh.isHoldStart : lh.isSustainedHold, true);
  }
  // Next 4 counts: RH holds C4 while LH plays C3 D3 E3 F3
  for (let i = 4; i < 8; i++) {
    const rh = l4Steps[i].keys.find((k) => k.hand === 'right')!;
    assert.equal(rh.note, 'C4');
    assert.equal(i === 4 ? rh.isHoldStart : rh.isSustainedHold, true);
  }
});

test('Level 5 C Major Scale, Level 6 Broken Chords, Level 7 Chords, Level 8 & 9 match exact specs', () => {
  const l5 = PIANO_PRACTICE_EXERCISES.find((e) => e.level === 5)!;
  const l5RhAsc = l5.buildSteps({ hand: 'right', direction: 'ascending' });
  assert.deepEqual(
    l5RhAsc.map((s) => s.keys[0].finger),
    [1, 2, 3, 1, 2, 3, 4, 5]
  );
  const l5LhAsc = l5.buildSteps({ hand: 'left', direction: 'ascending' });
  assert.deepEqual(
    l5LhAsc.map((s) => s.keys[0].finger),
    [5, 4, 3, 2, 1, 3, 2, 1]
  );

  const l6 = PIANO_PRACTICE_EXERCISES.find((e) => e.level === 6)!;
  const l6Rh = l6.buildSteps({ hand: 'right', direction: 'both' });
  assert.deepEqual(
    l6Rh.map((s) => s.keys[0].note),
    ['C4', 'E4', 'G4', 'C5', 'G4', 'E4', 'C4']
  );
  assert.deepEqual(
    l6Rh.map((s) => s.keys[0].finger),
    [1, 2, 3, 5, 3, 2, 1]
  );

  const l7 = PIANO_PRACTICE_EXERCISES.find((e) => e.level === 7)!;
  const l7Prog = l7.buildSteps({ hand: 'right', level7Mode: 'progression' });
  assert.equal(l7Prog.length, 4);
  assert.deepEqual(
    l7Prog[0].keys.map((k) => k.note),
    ['C4', 'E4', 'G4']
  );
  assert.deepEqual(
    l7Prog[1].keys.map((k) => k.note),
    ['F4', 'A4', 'C5']
  );
  assert.deepEqual(
    l7Prog[2].keys.map((k) => k.note),
    ['G4', 'B4', 'D5']
  );

  const l8 = PIANO_PRACTICE_EXERCISES.find((e) => e.level === 8)!;
  const l8Steps = l8.buildSteps({ hand: 'both' });
  assert.equal(l8Steps.length, 9);
  assert.deepEqual(
    l8Steps.map((s) => s.keys.find((k) => k.hand === 'left')!.note),
    ['C3', 'G3', 'C3', 'G3', 'C3', 'G3', 'C3', 'G3', 'C3']
  );

  const l9 = PIANO_PRACTICE_EXERCISES.find((e) => e.level === 9)!;
  const l9Rh = l9.buildSteps({ hand: 'right' });
  assert.equal(l9Rh.length, 24);

  // Every note referenced in every exercise must exist in PIANO_KEY_MAP
  for (const ex of PIANO_PRACTICE_EXERCISES) {
    for (const h of ex.supportedHands) {
      for (const s of ex.buildSteps({ hand: h })) {
        for (const k of s.keys) {
          assert.ok(PIANO_KEY_MAP[k.note], `Missing key ${k.note} in PIANO_KEY_MAP`);
        }
      }
    }
  }

  assert.equal(computePianoStepDurationMs(60, 1), 1000);
});

test('MinimalPianoPractice renders clean UI with zero arrows or extra clutter', () => {
  const src = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/practice/MinimalPianoPractice.tsx'),
    'utf8'
  );
  assert.match(src, /piano-play-pause-btn/);
  assert.match(src, /piano-tempo-value/);
  assert.match(src, /piano-keyboard-container/);
  assert.doesNotMatch(src, /<svg/i);
});
