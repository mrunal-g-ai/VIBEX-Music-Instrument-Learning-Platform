import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

test('Redesigned Lesson Shell keeps only Back to Map and removes Warm-up, Mini Challenge, Previous/Next/Replay footer', () => {
  const shellSrc = fs.readFileSync(
    path.resolve('src/components/lessons/AdventureLessonShell.tsx'),
    'utf8'
  );
  assert.ok(shellSrc.includes('adventure-back-to-map'), 'Must include Back to Map button');
  assert.ok(!shellSrc.includes('lesson-prev-btn'), 'Must remove Previous lesson button');
  assert.ok(!shellSrc.includes('lesson-next-btn'), 'Must remove Next lesson button');
  assert.ok(!shellSrc.includes('getUserMedia'), 'Shell must not invoke camera directly');
  assert.ok(!shellSrc.includes("label: 'Warm-up'"), 'Must NOT include Warm-up section');
  assert.ok(!shellSrc.includes("label: 'Mini Challenge'"), 'Must NOT include Mini Challenge section');
});

test('All 4 instrument lesson views use AdventureLessonShell and Piano removes quiz & camera', () => {
  const pianoSrc = fs.readFileSync(
    path.resolve('src/components/lessons/PianoInteractiveLessonView.tsx'),
    'utf8'
  );
  assert.ok(!pianoSrc.includes('Knowledge Check'), 'Piano lesson must not render a quiz');
  assert.ok(!pianoSrc.includes('getUserMedia'), 'Piano lesson must NEVER call getUserMedia');

  for (const rel of [
    'src/components/lessons/PianoInteractiveLessonView.tsx',
    'src/components/lessons/BansuriInteractiveLessonView.tsx',
    'src/components/worlds/MapLessonExperienceView.tsx',
  ]) {
    const src = fs.readFileSync(path.resolve(rel), 'utf8');
    assert.ok(src.includes('AdventureLessonShell'), `${rel} must integrate AdventureLessonShell`);
  }
});
