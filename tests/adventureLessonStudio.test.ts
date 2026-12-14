import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ADVENTURE_STAGES } from '../src/components/lessons/AdventureLessonShell.tsx';

test('Music Adventure Studio defines the 6-stage vertical Lesson Journey', () => {
  assert.deepEqual(
    ADVENTURE_STAGES.map((s) => s.label),
    ['Warm Up', 'Learn', 'Watch & Listen', 'Play with Me', 'Mini Challenge', 'Lesson Recap']
  );
});

test('All 4 instrument lesson views use AdventureLessonShell and Piano forbids camera', () => {
  const shellSrc = fs.readFileSync(
    path.resolve('src/components/lessons/AdventureLessonShell.tsx'),
    'utf8'
  );
  assert.ok(shellSrc.includes("const allowCamera = instrument !== 'keyboard'"));

  for (const rel of [
    'src/components/lessons/PianoInteractiveLessonView.tsx',
    'src/components/lessons/BansuriInteractiveLessonView.tsx',
    'src/components/worlds/MapLessonExperienceView.tsx',
  ]) {
    const src = fs.readFileSync(path.resolve(rel), 'utf8');
    assert.ok(src.includes('AdventureLessonShell'), `${rel} must integrate AdventureLessonShell`);
  }
});
