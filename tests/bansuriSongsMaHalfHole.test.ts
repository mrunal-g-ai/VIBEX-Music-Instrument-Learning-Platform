import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  computeShadedCoverageSpans,
  formatFingerCoverageLabel,
  resolveHoleLaneIndex,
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

test('BansuriFingeringGuide renders split left-covered / vertical-divider / right-open half-hole markup', () => {
  const filePath = path.resolve('src/components/songs/BansuriFingeringGuide.tsx');
  const src = fs.readFileSync(filePath, 'utf8');
  assert.ok(src.includes('-left-half'), 'Expected left-half covered indicator');
  assert.ok(src.includes('-divider'), 'Expected vertical dividing line');
  assert.ok(src.includes('-right-half'), 'Expected right-half open dark indicator');
});
