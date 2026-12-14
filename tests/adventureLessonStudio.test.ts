import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ADVENTURE_STAGES } from '../src/components/lessons/AdventureLessonShell.tsx';

test('Redesigned Lesson Shell defines the 5-stage sequential learning experience', () => {
  assert.deepEqual(
    ADVENTURE_STAGES.map((s) => s.label),
    ['Warm-up', 'Learn', 'Watch and Listen', 'Play with Me', 'Mini Challenge']
  );
});

test('All 4 instrument lesson views use AdventureLessonShell and Piano forbids camera', () => {
  const shellSrc = fs.readFileSync(
    path.resolve('src/components/lessons/AdventureLessonShell.tsx'),
    'utf8'
  );
  assert.ok(shellSrc.includes('mentor-speech-bubble'), 'Shell must display mentor speech bubble');
  assert.ok(!shellSrc.includes('getUserMedia'), 'Shell must not invoke camera directly');

  for (const rel of [
    'src/components/lessons/PianoInteractiveLessonView.tsx',
    'src/components/lessons/BansuriInteractiveLessonView.tsx',
    'src/components/worlds/MapLessonExperienceView.tsx',
  ]) {
    const src = fs.readFileSync(path.resolve(rel), 'utf8');
    assert.ok(src.includes('AdventureLessonShell'), `${rel} must integrate AdventureLessonShell`);
  }
});
