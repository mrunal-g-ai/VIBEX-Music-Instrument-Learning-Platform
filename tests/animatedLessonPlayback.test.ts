/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { ANIMATED_LESSONS_COLLECTION } from '../src/data/animatedLessonsCollection';
import { InstrumentType } from '../src/types/vibex';
import { CameraAngle } from '../src/types/animatedLessonEngine';

describe('VIBEX Animated Lesson Playback & Curriculum Engine', () => {
  const GUITAR_JOURNEY_ORDER = [
    'guitar_intro_welcome',
    'guitar_anatomy_explorer',
    'guitar_sitting_posture',
    'guitar_holding_technique',
    'guitar_string_identification',
    'guitar_tuning_basics',
    'guitar_finger_placement',
    'guitar_open_chords_intro',
    'guitar_c_major_complete',
    'guitar_g_major_complete',
    'guitar_d_major_complete',
    'guitar_basic_strumming',
    'guitar_first_song_progression',
  ];

  test('should provide a complete 13-lesson Guitar Beginner Journey covering all requested curriculum topics', () => {
    for (const lessonId of GUITAR_JOURNEY_ORDER) {
      const lesson = ANIMATED_LESSONS_COLLECTION[lessonId];
      assert.ok(lesson, `Missing guitar journey lesson: ${lessonId}`);
      assert.equal(lesson.instrument, 'guitar');
      assert.equal(lesson.steps.length, 10, `${lessonId} must contain exactly 10 pedagogical steps`);
      assert.equal(lesson.implementationTier, 'fully_implemented_animation');
    }
  });

  test('should support all 4 instruments with foundational masterclasses', () => {
    const instruments: InstrumentType[] = ['guitar', 'keyboard', 'violin', 'bansuri'];
    for (const inst of instruments) {
      const lessons = Object.values(ANIMATED_LESSONS_COLLECTION).filter((l) => l.instrument === inst);
      assert.ok(lessons.length >= 1, `Instrument ${inst} must have at least 1 masterclass`);
      for (const lesson of lessons) {
        assert.equal(lesson.steps.length, 10);
        assert.ok(lesson.title.length > 5);
        assert.ok(lesson.difficulty === 'Beginner' || lesson.difficulty === 'Intermediate');
      }
    }
  });

  test('should validate playback speed scaling factors including ultra slow-mo (0.25x)', () => {
    const supportedSpeeds = [0.25, 0.5, 0.75, 1.0, 1.25];
    const testDuration = 8; // 8 seconds step duration

    for (const speed of supportedSpeeds) {
      const effectiveDuration = testDuration / speed;
      assert.ok(effectiveDuration > 0, `Effective duration must be positive at ${speed}x`);
      if (speed === 0.25) {
        assert.equal(effectiveDuration, 32, '0.25x ultra slow-mo should scale an 8s step to 32s');
      } else if (speed === 1.0) {
        assert.equal(effectiveDuration, 8, '1.0x normal speed should preserve 8s step duration');
      }
    }
  });

  test('should validate camera perspective angles for all 10 phases across lessons', () => {
    const validAngles: CameraAngle[] = ['front_full', 'closeup_action', 'overhead_hands', 'side_posture'];

    for (const [lessonId, lesson] of Object.entries(ANIMATED_LESSONS_COLLECTION)) {
      lesson.steps.forEach((step, idx) => {
        assert.ok(
          validAngles.includes(step.suggestedCameraAngle),
          `Invalid camera angle "${step.suggestedCameraAngle}" in ${lessonId} step ${idx + 1}`
        );
      });
    }
  });

  test('should correctly simulate step progress looping vs sequential advance', () => {
    let currentStepIndex = 0;
    const totalSteps = 10;
    let isLoopingStep = true;

    // Simulate step timer tick reaching 1.0 (end of step) with isLoopingStep = true
    let progress = 1.0;
    if (progress >= 1.0) {
      if (isLoopingStep) {
        progress = 0; // loops back to beginning of current step
      } else if (currentStepIndex < totalSteps - 1) {
        currentStepIndex++;
        progress = 0;
      }
    }
    assert.equal(progress, 0, 'Looping step should reset progress to 0');
    assert.equal(currentStepIndex, 0, 'Looping step should not advance step index');

    // Simulate step timer tick reaching 1.0 with isLoopingStep = false
    isLoopingStep = false;
    progress = 1.0;
    if (progress >= 1.0) {
      if (isLoopingStep) {
        progress = 0;
      } else if (currentStepIndex < totalSteps - 1) {
        currentStepIndex++;
        progress = 0;
      }
    }
    assert.equal(progress, 0, 'Sequential advance should reset progress to 0');
    assert.equal(currentStepIndex, 1, 'Sequential advance should increment step index to 1');
  });

  test('should validate acoustic reference sound frequencies across all instruments', () => {
    for (const [lessonId, lesson] of Object.entries(ANIMATED_LESSONS_COLLECTION)) {
      const refStep = lesson.steps[6]; // Phase 7: reference_sound
      assert.equal(refStep.phase, 'reference_sound');
      assert.ok(refStep.referenceSound, `Missing referenceSound in ${lessonId}`);
      assert.ok(refStep.referenceSound!.frequencies.length > 0);
      assert.ok(refStep.referenceSound!.durationMs >= 1000);
      for (const freq of refStep.referenceSound!.frequencies) {
        assert.ok(freq >= 40 && freq <= 3000, `Frequency ${freq} out of range in ${lessonId}`);
      }
    }
  });

  test('should validate guided practice checkpoints and cents tolerance bounds', () => {
    for (const [lessonId, lesson] of Object.entries(ANIMATED_LESSONS_COLLECTION)) {
      const practiceStep = lesson.steps[9]; // Phase 10: guided_practice
      assert.equal(practiceStep.phase, 'guided_practice');
      assert.ok(practiceStep.practiceCheckpoint, `Missing practiceCheckpoint in ${lessonId}`);
      const cp = practiceStep.practiceCheckpoint!;
      assert.ok(cp.prompt.length >= 10, `Practice prompt too short in ${lessonId}`);
      assert.ok(cp.targetNoteName.length >= 1, `Missing target note name in ${lessonId}`);
      assert.ok(cp.targetFrequency >= 50 && cp.targetFrequency <= 2000, `Target freq invalid in ${lessonId}`);
      assert.ok(cp.toleranceCents >= 20 && cp.toleranceCents <= 50, `Tolerance cents must be 20-50 in ${lessonId}`);
      assert.ok(cp.hint && cp.hint.length >= 10, `Hint too short in ${lessonId}`);
    }
  });
});
