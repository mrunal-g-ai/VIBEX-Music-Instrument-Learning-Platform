/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import fs from 'fs';
import path from 'path';
import { GUITAR_BASICS_STEPS } from '../src/components/lessons/Lesson1_1Player';
import { GUITAR_MODULES } from '../src/data/guitarStructuredCurriculum';
import { GuitarProgressService } from '../src/services/guitarProgressService';

console.log('=== VIBEX GUITAR BASICS 8-STEP LESSON VERIFICATION ===\n');

// 1. Verify all 8 video steps
console.log('1. Verifying 8-Step Video Sequence:');
console.log(`Total Steps Defined: ${GUITAR_BASICS_STEPS.length} (Expected: 8)`);
if (GUITAR_BASICS_STEPS.length !== 8) {
  throw new Error(`Expected 8 steps, got ${GUITAR_BASICS_STEPS.length}`);
}

const expectedVideos = [
  'lesson_1_1_01_what_is_a_guitar.mp4',
  'lesson_1_1_02_guitar_anatomy.mp4',
  'lesson_1_1_03_six_strings.mp4',
  'lesson_1_1_04_hold_the_guitar.mp4',
  'lesson_1_1_05_hold_the_pick.mp4',
  'lesson_1_1_06_play_with_the_pick.mp4',
  'lesson_1_1_07_first_guitar_sound.mp4',
  'lesson_1_1_08_left_hand_position.mp4',
];

GUITAR_BASICS_STEPS.forEach((step, idx) => {
  const expectedName = expectedVideos[idx];
  const expectedUrl = `/assets/videos/guitar/lessons/${expectedName}`;
  console.log(`Step ${step.stepNumber}: "${step.title}" -> ${step.videoSrc}`);
  if (step.stepNumber !== idx + 1) {
    throw new Error(`Step number mismatch: expected ${idx + 1}, got ${step.stepNumber}`);
  }
  if (step.videoSrc !== expectedUrl) {
    throw new Error(`Video URL mismatch for step ${idx + 1}: expected ${expectedUrl}, got ${step.videoSrc}`);
  }
});
console.log('✅ All 8 steps match the exact specified video filenames!\n');

// 2. Verify all 8 video files exist on disk in public/assets/videos/guitar/lessons/
console.log('2. Verifying Video Files on Disk:');
const videoDir = path.resolve('public/assets/videos/guitar/lessons');
expectedVideos.forEach((f) => {
  const fullPath = path.join(videoDir, f);
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Video file missing on disk: ${fullPath}`);
  }
  const stat = fs.statSync(fullPath);
  console.log(`✓ ${f} (${stat.size} bytes)`);
  if (stat.size === 0) {
    throw new Error(`Video file is empty: ${f}`);
  }
});
console.log('✅ All 8 actual video files are present on disk with valid file size!\n');

// 3. Verify curriculum structure integrity
console.log('3. Verifying Curriculum Structure:');
const mod1 = GUITAR_MODULES.find((m) => m.id === 'mod_1');
if (!mod1) throw new Error('Module 1 not found in curriculum');
const lesson1 = mod1.lessons.find((l) => l.id === 'lesson_1_1');
if (!lesson1) throw new Error('Lesson 1.1 not found in Module 1');

console.log(`Module 1 Title: "${mod1.title}"`);
console.log(`Lesson 1.1 Title: "${lesson1.title}" (Expected: "Guitar Basics")`);
console.log(`Lesson 1.1 Number of Steps: ${lesson1.steps.length}`);
console.log(`Total Modules in Curriculum: ${GUITAR_MODULES.length}`);

if (lesson1.title !== 'Guitar Basics') {
  throw new Error(`Expected Lesson 1.1 title to be "Guitar Basics", got "${lesson1.title}"`);
}
console.log('✅ Curriculum structure intact and Lesson 1.1 properly named "Guitar Basics"!\n');

// 4. Verify Progress & Step Resume Mock
console.log('4. Verifying Step Save & Resume Mechanism:');
// Mock localStorage in Node
const storage = new Map<string, string>();
(global as any).window = {
  dispatchEvent: () => true,
};
(global as any).localStorage = {
  getItem: (k: string) => storage.get(k) || null,
  setItem: (k: string, v: string) => storage.set(k, v),
  removeItem: (k: string) => storage.delete(k),
};

const progressService = GuitarProgressService.getInstance();

// Simulate user reaching Step 5 (index 4)
progressService.saveActiveLessonState('lesson_1_1', 4, 'Step 5 of 8');
const savedState = progressService.getActiveLessonState();
console.log('Saved Active Lesson State at Step 5:', savedState);

if (!savedState || savedState.lessonId !== 'lesson_1_1' || savedState.stepIndex !== 4) {
  throw new Error('Active lesson state was not saved correctly for Step 5');
}
console.log('✅ Progress system correctly persists Step 5 (index 4) with label "Step 5 of 8"!\n');

// Simulate completion
progressService.markLessonCompleted('lesson_1_1');
progressService.clearActiveLessonState();
const clearedState = progressService.getActiveLessonState();
const status = progressService.getLessonStatus('lesson_1_1');
console.log(`After Completion -> Status: "${status}", Cleared State: ${clearedState}`);
if (status !== 'completed' || clearedState !== null) {
  throw new Error('Lesson completion failed to update status or clear active state');
}
console.log('✅ Lesson completion correctly marks lesson completed and clears active state!\n');

console.log('====================================================');
console.log('ALL GUITAR BASICS LESSON SYSTEM TESTS PASSED! 🎉');
console.log('====================================================');
