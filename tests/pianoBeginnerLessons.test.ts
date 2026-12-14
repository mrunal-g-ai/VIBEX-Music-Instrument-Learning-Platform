import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  PIANO_BEGINNER_LESSONS,
  getPianoBeginnerLesson,
} from '../src/data/pianoBeginnerLessons.ts';

test('Piano Beginner Curriculum defines all 5 map lessons with exact titles, XP, and 5 questions each', () => {
  assert.equal(PIANO_BEGINNER_LESSONS.length, 5);
  assert.deepEqual(
    PIANO_BEGINNER_LESSONS.map((l) => [l.shortTitle, l.xpReward]),
    [
      ['First Steps', 100],
      ['Key Explorer', 120],
      ['Pulse Keeper', 140],
      ['Step and Skip', 160],
      ['Hands Together', 200],
    ]
  );

  for (const lesson of PIANO_BEGINNER_LESSONS) {
    assert.equal(lesson.questions.length, 5, `${lesson.shortTitle} must have 5 knowledge questions`);
    assert.ok(lesson.practiceSequence.length >= 3, `${lesson.shortTitle} must have practical sequence`);
  }

  const l4 = getPianoBeginnerLesson(4);
  assert.deepEqual(
    l4.practiceSequence.map((s) => s.pitch),
    ['C4', 'D4', 'E4', 'G4', 'E4', 'D4', 'C4']
  );
});

test('PianoInteractiveLessonView strictly forbids camera/webcam/MediaPipe and wires into MapLessonExperienceView', () => {
  const pianoViewSrc = fs.readFileSync(
    path.resolve('src/components/lessons/PianoInteractiveLessonView.tsx'),
    'utf8'
  );
  assert.ok(!pianoViewSrc.includes('getUserMedia'), 'Piano lesson must NEVER call getUserMedia');
  assert.ok(
    !pianoViewSrc.includes('mediapipe/tasks-vision') &&
      !pianoViewSrc.includes('HandLandmarker') &&
      !pianoViewSrc.includes('PoseLandmarker'),
    'Piano lesson must NEVER import or use MediaPipe'
  );
  assert.ok(!pianoViewSrc.includes('<video'), 'Piano lesson must NEVER render a <video> preview');

  const mapViewSrc = fs.readFileSync(
    path.resolve('src/components/worlds/MapLessonExperienceView.tsx'),
    'utf8'
  );
  assert.ok(
    mapViewSrc.includes('PianoInteractiveLessonView'),
    'MapLessonExperienceView must render PianoInteractiveLessonView for Piano Lessons 1-5'
  );

  const worldExplorerSrc = fs.readFileSync(
    path.resolve('src/components/worlds/VibexUnityWorldExplorer.tsx'),
    'utf8'
  );
  assert.ok(
    worldExplorerSrc.includes('piano-bubble-number-'),
    'Piano Map bubbles must display lesson numbers 1-5'
  );
  assert.ok(
    !worldExplorerSrc.includes('setPreviewNode(node)'),
    'Map bubble tap must open lesson directly without intermediate preview modal'
  );
});
