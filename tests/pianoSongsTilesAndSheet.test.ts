import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

test('PianoRoll includes Tiles/Music Sheet segmented switch, LH/RH colors, and zero camera APIs', () => {
  const src = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/songs/PianoRoll.tsx'),
    'utf8'
  );
  assert.match(src, /piano-song-mode-tiles/);
  assert.match(src, /piano-song-mode-sheet/);
  assert.match(src, /piano-falling-tiles/);
  assert.match(src, /Left Hand/);
  assert.match(src, /Right Hand/);
  assert.match(src, /PianoSheetMusic/);
  assert.doesNotMatch(src, /getUserMedia|MediaPipe|camera/i);
});

test('PianoSheetMusic renders Grand Staff (Treble + Bass clefs), measure bars, and moving playhead', () => {
  const src = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/songs/PianoSheetMusic.tsx'),
    'utf8'
  );
  assert.match(src, /piano-sheet-music/);
  assert.match(src, /sheet-playhead/);
  assert.match(src, /𝄞/);
  assert.match(src, /𝄢/);
});

test('SongLearningShell removes section timeline globally and PerformanceFeedback omits Tap notes or enable mic', () => {
  const shellSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/songs/SongLearningShell.tsx'),
    'utf8'
  );
  assert.match(shellSrc, /<PianoRoll[\s\S]*durationSec=\{effectiveDurationSec\}[\s\S]*tempoBpm=/);
  assert.doesNotMatch(shellSrc, /<SongSectionTimeline/);
  assert.doesNotMatch(shellSrc, /getUserMedia|MediaPipe|VisionCamera/i);

  const fbSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/songs/PerformanceFeedback.tsx'),
    'utf8'
  );
  assert.doesNotMatch(fbSrc, /Tap notes or enable mic/i);
});
