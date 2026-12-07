import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  BANSURI_CATEGORY_META,
  BANSURI_EXERCISES,
  BANSURI_SWARA_SPECS,
  computeBansuriStepDurationMs,
  computeBansuriSwaraFrequency,
  getBansuriExercisesByCategory,
  getBansuriExerciseSteps,
} from '../src/data/bansuriMinimalPracticeExercises';

test('Bansuri Practice defines all 8 categories in exact order', () => {
  assert.deepEqual(
    BANSURI_CATEGORY_META.map((c) => c.label),
    [
      'Long Notes',
      'Sargam Exercises',
      'Repeat Notes',
      'Skipping Notes',
      'Palta Exercises',
      'Rhythm Exercises',
      'Octave Exercises',
      'Melody Exercises',
    ]
  );
});

test('Bansuri Practice includes all requested exercises across all 8 categories', () => {
  const expectedByCategory: Record<string, string[]> = {
    long_notes: [
      'Basic Long Notes',
      'Reverse Long Notes',
      'Anchor Notes',
      'Quiet to Loud',
      'Breath Recovery',
    ],
    sargam: ['Full Scale', 'Two-Note Steps', 'Three-Note Steps', 'Four-Note Steps'],
    repeat_notes: ['Double Notes', 'Triple Notes', 'Four-Time Repeats'],
    skipping_notes: ['Skip One Note', 'Skip Two Notes', 'Mixed Skips'],
    palta: ['Three-Note Palta', 'Four-Note Palta', 'Five-Note Palta', 'Return Pattern'],
    rhythm: [
      'One Note Per Beat',
      'Two Notes Per Beat',
      'Long-Short Pattern',
      'Short-Long Pattern',
      'Rest Practice',
    ],
    octave: [
      'Sa to Upper Sa',
      'Pa to Upper Pa',
      'Scale with Octave Change',
      'Same Note in Two Octaves',
      'Smooth Register Shift',
    ],
    melody: [
      'Simple Phrase',
      'Question and Answer',
      'Repeated Phrase',
      'Pause Practice',
      'Slow Phrase Ending',
    ],
  };

  for (const [cat, names] of Object.entries(expectedByCategory)) {
    const actual = getBansuriExercisesByCategory(cat as any).map((e) => e.name);
    assert.deepEqual(actual, names);
  }
});

test('Sargam, Repeat, Skipping, and Palta exercises provide ascending and descending sequences', () => {
  const directionalCategories = ['sargam', 'repeat_notes', 'skipping_notes', 'palta'] as const;
  for (const cat of directionalCategories) {
    const exercises = getBansuriExercisesByCategory(cat);
    for (const ex of exercises) {
      assert.equal(ex.supportsDirection, true, `${ex.name} should support direction`);
      const asc = getBansuriExerciseSteps(ex, 'ascending');
      const desc = getBansuriExerciseSteps(ex, 'descending');
      assert.ok(asc.length > 0);
      assert.ok(desc.length > 0);
      assert.notDeepEqual(
        asc.map((s) => s.swaraId),
        desc.map((s) => s.swaraId),
        `${ex.name} ascending and descending sequences should differ`
      );
    }
  }
});

test('Bansuri fingering holes match verified 6-hole North Indian Bansuri mapping', () => {
  assert.deepEqual(BANSURI_SWARA_SPECS.sa.holes, [true, true, true, false, false, false]);
  assert.deepEqual(BANSURI_SWARA_SPECS.re.holes, [true, true, false, false, false, false]);
  assert.deepEqual(BANSURI_SWARA_SPECS.ga.holes, [true, false, false, false, false, false]);
  assert.deepEqual(BANSURI_SWARA_SPECS.ma.holes, [false, false, false, false, false, false]);
  assert.equal(BANSURI_SWARA_SPECS.ma.halfHoleIndex, 0);
  assert.deepEqual(BANSURI_SWARA_SPECS.pa.holes, [true, true, true, true, true, true]);
  assert.deepEqual(BANSURI_SWARA_SPECS.dha.holes, [true, true, true, true, true, false]);
  assert.deepEqual(BANSURI_SWARA_SPECS.ni.holes, [true, true, true, true, false, false]);
  assert.deepEqual(BANSURI_SWARA_SPECS.sa_high.holes, [true, true, true, false, false, false]);
});

test('Bansuri frequency scales with Sa reference and step duration scales with BPM', () => {
  const saC4 = computeBansuriSwaraFrequency('sa', 261.63);
  const saHighC4 = computeBansuriSwaraFrequency('sa_high', 261.63);
  const saE3 = computeBansuriSwaraFrequency('sa', 164.81);

  assert.equal(Math.round(saC4 * 100) / 100, 261.63);
  assert.equal(Math.round(saHighC4 * 100) / 100, 523.26);
  assert.equal(Math.round(saE3 * 100) / 100, 164.81);

  assert.equal(computeBansuriStepDurationMs(60, 1), 1000);
  assert.equal(computeBansuriStepDurationMs(120, 1), 500);
  assert.equal(computeBansuriStepDurationMs(60, 0.5), 500);
});

test('MinimalBansuriPractice stays clean without extra theory or statistics panels', () => {
  const filePath = path.resolve(process.cwd(), 'src/components/practice/MinimalBansuriPractice.tsx');
  const src = fs.readFileSync(filePath, 'utf8');
  assert.match(src, /bansuri-play-pause-btn/);
  assert.match(src, /bansuri-tempo-value/);
  assert.match(src, /bansuri-fingering-display/);
  assert.doesNotMatch(src, /Microphone|MicOff|History|Theory/i);
});
