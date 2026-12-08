import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  computeShadedCoverageSpans,
  formatFingerCoverageLabel,
  isHalfMaTile,
  resolveHoleLaneIndex,
  resolveValidatedBansuriHoles,
} from '../src/components/songs/BansuriFingeringGuide.tsx';

test('Ma half-hole ([0.5, 0, 0, 0, 0, 0]) terminates shaded blue beam at center dividing line', () => {
  const maSpans = computeShadedCoverageSpans([0.5, 0, 0, 0, 0, 0]);
  const gaSpans = computeShadedCoverageSpans([1, 0, 0, 0, 0, 0]);

  assert.equal(maSpans.length, 1);
  assert.equal(maSpans[0].isHalfEnd, true);
  assert.equal(gaSpans[0].isHalfEnd, false);
  assert.ok(maSpans[0].widthPct < gaSpans[0].widthPct, 'Ma half-hole beam must be narrower (left half only) than full Ga hole beam');
  assert.equal(resolveHoleLaneIndex([0.5, 0, 0, 0, 0, 0]), 0);
  assert.equal(formatFingerCoverageLabel([0.5, 0, 0, 0, 0, 0]), '1 finger – half hole covered');
});

test('BansuriFingeringGuide renders split left-covered / vertical-divider / right-open half-hole markup and left-half Ma tile', () => {
  const filePath = path.resolve('src/components/songs/BansuriFingeringGuide.tsx');
  const src = fs.readFileSync(filePath, 'utf8');
  assert.ok(src.includes('-left-half'), 'Expected left-half covered indicator');
  assert.ok(src.includes('-divider'), 'Expected vertical dividing line');
  assert.ok(src.includes('-right-half'), 'Expected right-half open dark indicator');
  assert.ok(src.includes('rounded-l-full rounded-r-none'), 'Expected left-half-only curved Ma tile');
  assert.ok(src.includes('border-r-0'), 'Expected no right border on Ma tile');

  assert.equal(
    isHalfMaTile({ pitch: 'F4', noteName: 'F', octave: 4, midi: 65, freq: 349.23, startTimeSec: 0, durationSec: 0.5, section: 'Intro', swara: 'Ma', holes: [0.5, 0, 0, 0, 0, 0] }),
    true
  );
  assert.equal(
    isHalfMaTile({ pitch: 'G4', noteName: 'G', octave: 4, midi: 67, freq: 392.0, startTimeSec: 0, durationSec: 0.5, section: 'Intro', swara: 'Pa', holes: [1, 1, 1, 1, 1, 1] }),
    false
  );
});

test('Global Ma rule applies across multiple Bansuri songs, newly imported notes without explicit holes, and Devanagari म', () => {
  // Newly imported Bansuri song note with swara='Ma' and no holes array yet
  const importedMa = { pitch: 'F4', noteName: 'F', octave: 4, midi: 65, freq: 349.23, startTimeSec: 1.0, durationSec: 0.5, section: 'Verse', swara: 'Ma' };
  const devanagariMa = { pitch: 'F4', noteName: 'F', octave: 4, midi: 65, freq: 349.23, startTimeSec: 2.0, durationSec: 0.5, section: 'Verse', swara: 'म' };

  assert.deepEqual(resolveValidatedBansuriHoles(importedMa), [0.5, 0, 0, 0, 0, 0]);
  assert.deepEqual(resolveValidatedBansuriHoles(devanagariMa), [0.5, 0, 0, 0, 0, 0]);
  assert.equal(isHalfMaTile(importedMa), true);
  assert.equal(isHalfMaTile(devanagariMa), true);
  assert.equal(resolveHoleLaneIndex(resolveValidatedBansuriHoles(importedMa)), 0);
  assert.equal(computeShadedCoverageSpans(resolveValidatedBansuriHoles(importedMa))[0].isHalfEnd, true);
});
