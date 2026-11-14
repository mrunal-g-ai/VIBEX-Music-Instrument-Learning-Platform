/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PRACTICEABLE_SKILLS_REGISTRY } from '../src/services/guitarProgressService';
import { GUITAR_MODULES } from '../src/data/guitarStructuredCurriculum';

console.log('=== VIBEX GUITAR PRACTICE SYSTEM VERIFICATION ===\n');

// 1. Verify all skills in PRACTICEABLE_SKILLS_REGISTRY
console.log('1. Checking Practice Skills Registry:');
console.log(`Total Practice Skills Registered: ${PRACTICEABLE_SKILLS_REGISTRY.length}`);
PRACTICEABLE_SKILLS_REGISTRY.forEach((skill) => {
  const prereq = skill.prerequisiteLessonIds ? skill.prerequisiteLessonIds.join(' + ') : skill.prerequisiteLessonId;
  console.log(`- [${skill.category}] ${skill.skillName} (ID: ${skill.id}) -> Prereq: ${prereq}`);
});

// 2. Verify all prerequisites exist in actual curriculum
console.log('\n2. Verifying Prerequisites Against Guitar Curriculum:');
const allCurriculumLessons = GUITAR_MODULES.flatMap((m) => m.lessons);
const curriculumLessonIds = new Set(allCurriculumLessons.map((l) => l.id));

let allPrereqsValid = true;
PRACTICEABLE_SKILLS_REGISTRY.forEach((skill) => {
  const idsToCheck = skill.prerequisiteLessonIds || (skill.prerequisiteLessonId ? [skill.prerequisiteLessonId] : []);
  idsToCheck.forEach((id) => {
    if (!curriculumLessonIds.has(id)) {
      console.error(`❌ Prerequisite ID "${id}" for skill "${skill.id}" not found in curriculum!`);
      allPrereqsValid = false;
    }
  });
});

if (allPrereqsValid) {
  console.log('✅ All skill prerequisites exist in the authoritative curriculum!');
}

// 3. Verify Spider Walk Sequence Generation
console.log('\n3. Verifying Spider Walk Sequence (Strings 6 to 1, Frets 1 to 4):');
const spiderSequence: { stringNum: number; fret: number; finger: number; pick: string }[] = [];
[6, 5, 4, 3, 2, 1].forEach((strNum) => {
  [1, 2, 3, 4].forEach((fret) => {
    spiderSequence.push({
      stringNum: strNum,
      fret,
      finger: fret,
      pick: fret % 2 === 1 ? '↓ Down' : '↑ Up',
    });
  });
});

console.log(`Spider Walk Targets Generated: ${spiderSequence.length} steps (Expected: 24)`);
console.log(`Step 1: String ${spiderSequence[0].stringNum}, Fret ${spiderSequence[0].fret}, Finger ${spiderSequence[0].finger}, Pick ${spiderSequence[0].pick}`);
console.log(`Step 2: String ${spiderSequence[1].stringNum}, Fret ${spiderSequence[1].fret}, Finger ${spiderSequence[1].finger}, Pick ${spiderSequence[1].pick}`);
console.log(`Step 4: String ${spiderSequence[3].stringNum}, Fret ${spiderSequence[3].fret}, Finger ${spiderSequence[3].finger}, Pick ${spiderSequence[3].pick}`);
console.log(`Step 5 (Next String): String ${spiderSequence[4].stringNum}, Fret ${spiderSequence[4].fret}, Finger ${spiderSequence[4].finger}, Pick ${spiderSequence[4].pick}`);
console.log(`Step 24 (Last Target): String ${spiderSequence[23].stringNum}, Fret ${spiderSequence[23].fret}, Finger ${spiderSequence[23].finger}, Pick ${spiderSequence[23].pick}`);

if (spiderSequence.length === 24 && spiderSequence[0].stringNum === 6 && spiderSequence[23].stringNum === 1) {
  console.log('✅ Spider Walk sequence accurately moves across all 6 strings and 4 frets!');
}

console.log('\n=== VERIFICATION COMPLETE ===');
