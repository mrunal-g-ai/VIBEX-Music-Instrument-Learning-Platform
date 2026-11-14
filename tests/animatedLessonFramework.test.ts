/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { ANIMATED_LESSONS_COLLECTION } from '../src/data/animatedLessonsCollection';
import { LessonPedagogyPhase, LessonImplementationTier, CameraAngle } from '../src/types/animatedLessonEngine';
import { InstrumentType } from '../src/types/vibex';

describe('VIBEX Animated Music Lesson Content Engine', () => {
  const REQUIRED_10_PHASES: LessonPedagogyPhase[] = [
    'intro',
    'instrument_demo',
    'posture_guide',
    'hand_positioning',
    'finger_movement',
    'note_chord_demo',
    'reference_sound',
    'common_mistakes',
    'corrective_demo',
    'guided_practice',
  ];

  const instruments: InstrumentType[] = ['guitar', 'keyboard', 'violin', 'bansuri'];

  test('should provide a complete 10-step masterclass lesson for all 4 supported instruments', () => {
    for (const inst of instruments) {
      const match = Object.values(ANIMATED_LESSONS_COLLECTION).find((l) => l.instrument === inst);
      assert.ok(match, `Missing animated educational lesson for ${inst}`);
      assert.equal(match.steps.length, 10, `${inst} lesson must contain all 10 pedagogical steps`);
    }
  });

  test('should enforce the strict 10-step pedagogical phase sequence without omission', () => {
    for (const [key, lesson] of Object.entries(ANIMATED_LESSONS_COLLECTION)) {
      assert.equal(lesson.steps.length, 10, `Lesson ${key} does not have exactly 10 steps`);
      lesson.steps.forEach((step, idx) => {
        assert.equal(
          step.phase,
          REQUIRED_10_PHASES[idx],
          `Step ${idx + 1} of ${key} must be ${REQUIRED_10_PHASES[idx]} but got ${step.phase}`
        );
        assert.equal(step.phaseNumber, idx + 1);
        assert.ok(step.dialogue.length >= 15, `Step ${idx + 1} dialogue in ${key} is too brief`);
      });
    }
  });

  test('should strictly distinguish implementation tiers and avoid false completion claims', () => {
    const validTiers: LessonImplementationTier[] = [
      'fully_implemented_animation',
      'rendered_video_asset',
      'interactive_3d_demonstration',
      'planned_content',
    ];

    for (const [key, lesson] of Object.entries(ANIMATED_LESSONS_COLLECTION)) {
      assert.ok(
        validTiers.includes(lesson.implementationTier),
        `Lesson ${key} has invalid tier: ${lesson.implementationTier}`
      );
      assert.ok(lesson.learningObjectives.length >= 2, `Lesson ${key} must have at least 2 clear learning objectives`);
    }
  });

  test('should validate mechanical mistake comparison and corrective actions in phases 8 and 9', () => {
    for (const [key, lesson] of Object.entries(ANIMATED_LESSONS_COLLECTION)) {
      const mistakeStep = lesson.steps[7]; // Phase 8
      assert.equal(mistakeStep.phase, 'common_mistakes');
      assert.ok(mistakeStep.mistakeComparison, `Lesson ${key} missing mistakeComparison in Phase 8`);
      assert.ok(mistakeStep.mistakeComparison!.cause.length > 5, `Lesson ${key} missing root cause explanation`);
      assert.ok(mistakeStep.mistakeComparison!.correctiveAction.length > 5, `Lesson ${key} missing corrective action`);

      const correctiveStep = lesson.steps[8]; // Phase 9
      assert.equal(correctiveStep.phase, 'corrective_demo');
    }
  });

  test('should validate reference sound acoustics and guided practice pitch tolerance', () => {
    for (const [key, lesson] of Object.entries(ANIMATED_LESSONS_COLLECTION)) {
      // Phase 7 Reference sound
      const soundStep = lesson.steps[6];
      assert.equal(soundStep.phase, 'reference_sound');
      assert.ok(soundStep.referenceSound, `Lesson ${key} missing reference sound`);
      assert.ok(soundStep.referenceSound!.frequencies.length >= 1, `Lesson ${key} must have target frequencies`);

      // Phase 10 Guided practice checkpoint
      const practiceStep = lesson.steps[9];
      assert.equal(practiceStep.phase, 'guided_practice');
      assert.ok(practiceStep.practiceCheckpoint, `Lesson ${key} missing practiceCheckpoint`);
      const cp = practiceStep.practiceCheckpoint!;
      assert.ok(cp.targetFrequency >= 50 && cp.targetFrequency <= 1500, `Frequency out of bounds: ${cp.targetFrequency}`);
      assert.ok(cp.toleranceCents >= 20 && cp.toleranceCents <= 50, `Tolerance out of bounds: ${cp.toleranceCents}`);
    }
  });

  test('should validate movement paths and camera angles across visual stages', () => {
    const validAngles: CameraAngle[] = ['front_full', 'closeup_action', 'overhead_hands', 'side_posture'];

    for (const [key, lesson] of Object.entries(ANIMATED_LESSONS_COLLECTION)) {
      for (const step of lesson.steps) {
        assert.ok(validAngles.includes(step.suggestedCameraAngle), `Invalid camera angle in ${key}`);
        if (step.movementPaths) {
          for (const path of step.movementPaths) {
            assert.ok(path.from.x >= 0 && path.to.x >= 0);
            assert.ok(path.from.y >= 0 && path.to.y >= 0);
            assert.ok(path.type.length > 0);
          }
        }
      }
    }
  });
});
