/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { describe, it, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  PIANO_KINGDOM_WORLDS,
  PIANO_KINGDOM_LESSONS,
  getAllPianoKingdomLessons,
  getPianoKingdomLessonsByWorld,
  getPianoKingdomLessonById,
  getNextPianoKingdomLesson,
} from '../src/data/pianoKingdomCurriculum';
import { VideoAssetRegistryService } from '../src/services/videoAssetRegistry';
import { PianoProgressService } from '../src/services/pianoProgressService';
import { CharacterMentorService } from '../src/services/characterMentorService';
import { VIBE_MENTOR_PROFILE, ECHO_MENTOR_PROFILE } from '../src/types/characterMentor';

describe('Piano Kingdom – Beginner Curriculum Architecture', () => {
  it('should define exactly 6 themed musical worlds', () => {
    assert.strictEqual(PIANO_KINGDOM_WORLDS.length, 6, 'Must have exactly 6 worlds');

    PIANO_KINGDOM_WORLDS.forEach((world, index) => {
      assert.strictEqual(world.worldNumber, index + 1, `World number must be ${index + 1}`);
      assert.ok(world.name, 'World must have a name');
      assert.ok(world.subtitle, 'World must have a subtitle');
      assert.ok(world.description, 'World must have a description');
      assert.ok(world.icon, 'World must have an icon emoji');
      assert.ok(world.theme.primary.startsWith('#'), 'Primary color must be hex');
      assert.strictEqual(world.lessonIds.length, 4, `World ${world.name} must have exactly 4 lessons`);
      assert.ok(world.bossChallenge.title, 'World must have a boss challenge title');
      assert.ok(world.bossChallenge.passingScore >= 70, 'Boss passing score must be at least 70');
    });
  });

  it('should define exactly 24 sequentially numbered lessons', () => {
    const allLessons = getAllPianoKingdomLessons();
    assert.strictEqual(allLessons.length, 24, 'Total lessons must be 24');

    allLessons.forEach((lesson, idx) => {
      assert.strictEqual(lesson.lessonNumber, idx + 1, `Lesson number must match index + 1`);
      const expectedId = `pk_${String(idx + 1).padStart(2, '0')}`;
      assert.strictEqual(lesson.id, expectedId, `Lesson ID must match ${expectedId}`);
      assert.ok(PIANO_KINGDOM_LESSONS[lesson.id], `Lesson must be accessible via index`);
    });
  });

  it('should enforce complete 14-point pedagogical structure on all 24 lessons', () => {
    const allLessons = getAllPianoKingdomLessons();

    for (const lesson of allLessons) {
      // 1. Identification & Meta
      assert.ok(lesson.id, 'Lesson ID required');
      assert.ok(lesson.worldId, 'World ID required');
      assert.ok(lesson.title && lesson.title.length > 3, `Title required for ${lesson.id}`);
      assert.ok(lesson.subtitle, `Subtitle required for ${lesson.id}`);
      assert.ok(lesson.estimatedMinutes > 0, `Estimated minutes positive for ${lesson.id}`);
      assert.ok(lesson.xpReward >= 50, `XP reward at least 50 for ${lesson.id}`);

      // 2. Learning Objectives (at least 2)
      assert.ok(
        lesson.learningObjectives && lesson.learningObjectives.length >= 2,
        `Lesson ${lesson.id} must have >= 2 learning objectives`
      );

      // 3. Detailed Theory
      assert.ok(
        lesson.detailedTheory && lesson.detailedTheory.length > 50,
        `Lesson ${lesson.id} must have detailed theory text`
      );

      // 4. Important Concepts (at least 2)
      assert.ok(
        lesson.importantConcepts && lesson.importantConcepts.length >= 2,
        `Lesson ${lesson.id} must have >= 2 concepts with term & definition`
      );
      lesson.importantConcepts.forEach((c) => {
        assert.ok(c.term, 'Concept term required');
        assert.ok(c.definition, 'Concept definition required');
      });

      // 5. Common Mistakes & Corrections (at least 1)
      assert.ok(
        lesson.commonMistakes && lesson.commonMistakes.length >= 1,
        `Lesson ${lesson.id} must have >= 1 common mistakes`
      );
      lesson.commonMistakes.forEach((cm) => {
        assert.ok(cm.mistake, 'Mistake description required');
        assert.ok(cm.reason, 'Mistake reason required');
        assert.ok(cm.fix, 'Mistake fix required');
      });

      // 6. Lesson Summary (at least 2)
      assert.ok(
        lesson.lessonSummary && lesson.lessonSummary.length >= 2,
        `Lesson ${lesson.id} must have >= 2 summary points`
      );

      // 7. Diagram Keybed
      assert.ok(lesson.diagramKeybed, `Lesson ${lesson.id} must have diagram keybed`);
      assert.ok(
        lesson.diagramKeybed.highlightKeys && lesson.diagramKeybed.highlightKeys.length > 0,
        `Lesson ${lesson.id} must specify highlight keys`
      );
      assert.ok(lesson.diagramKeybed.caption, `Lesson ${lesson.id} must specify diagram caption`);

      // 8. Video Storyboard Scenes (at least 1 scene)
      assert.ok(
        lesson.videoScenes && lesson.videoScenes.length >= 1,
        `Lesson ${lesson.id} must have >= 1 video storyboard scenes`
      );
      lesson.videoScenes.forEach((scene) => {
        assert.ok(scene.sceneNumber > 0, 'Scene number positive');
        assert.ok(scene.title, 'Scene title required');
        assert.ok(scene.narration, 'Scene narration required');
        assert.ok(scene.visualCues, 'Scene visual cues required');
        assert.ok(scene.instructorPose, 'Instructor pose required');
        assert.ok(scene.generationPrompt, 'Generation prompt required');
      });

      // 9. Practice Specification & Strict Separation
      assert.ok(lesson.practiceSpec, `Lesson ${lesson.id} must have practiceSpec`);
      assert.ok(
        lesson.practiceSpec.targetNotes && lesson.practiceSpec.targetNotes.length >= 1,
        `Lesson ${lesson.id} must have targetNotes`
      );
      assert.ok(lesson.practiceSpec.targetBpm >= 40, `Target BPM valid for ${lesson.id}`);
      assert.ok(
        lesson.practiceSpec.passingAccuracy >= 60,
        `Passing accuracy >= 60 for ${lesson.id}`
      );
      assert.ok(
        lesson.practiceSpec.guidedSteps && lesson.practiceSpec.guidedSteps.length >= 1,
        `Guided steps required for ${lesson.id}`
      );
      assert.ok(
        lesson.practiceSpec.independentInstructions,
        `Independent instructions required for ${lesson.id}`
      );

      // 10. Comprehension Assessment Quiz
      assert.ok(
        lesson.assessmentQuiz && lesson.assessmentQuiz.length >= 1,
        `Lesson ${lesson.id} must have >= 1 quiz questions`
      );
      lesson.assessmentQuiz.forEach((q) => {
        assert.ok(q.question, 'Quiz question text required');
        assert.strictEqual(q.options.length, 4, 'Quiz must have exactly 4 options');
        assert.ok(
          q.correctIndex >= 0 && q.correctIndex < 4,
          'Quiz correctIndex must be 0-3'
        );
        assert.ok(q.explanation, 'Quiz explanation required');
      });
    }
  });

  it('should define exactly 6 Boss Challenge lessons with higher rewards', () => {
    const allLessons = getAllPianoKingdomLessons();
    const bossLessons = allLessons.filter((l) => l.isBoss);

    assert.strictEqual(bossLessons.length, 6, 'Must have exactly 6 boss lessons');

    // Boss lessons are 4, 8, 12, 16, 20, 24
    const bossNumbers = bossLessons.map((l) => l.lessonNumber);
    assert.deepStrictEqual(bossNumbers, [4, 8, 12, 16, 20, 24]);

    bossLessons.forEach((boss) => {
      assert.ok(boss.bossTitle, `Boss title required for ${boss.id}`);
      assert.ok(boss.xpReward >= 100, `Boss XP reward must be at least 100`);
    });

    // Final boss is lesson 24
    const finalBoss = bossLessons[5];
    assert.strictEqual(finalBoss.lessonNumber, 24);
    assert.strictEqual(finalBoss.xpReward, 250);
  });

  it('should accurately provide lesson lookup and navigation helpers', () => {
    // getPianoKingdomLessonsByWorld
    const world1Lessons = getPianoKingdomLessonsByWorld('piano_world_1_garden');
    assert.strictEqual(world1Lessons.length, 4);
    assert.strictEqual(world1Lessons[0].id, 'pk_01');
    assert.strictEqual(world1Lessons[3].id, 'pk_04');

    // getPianoKingdomLessonById
    const l1 = getPianoKingdomLessonById('pk_01');
    assert.ok(l1);
    assert.strictEqual(l1.lessonNumber, 1);

    const nonExistent = getPianoKingdomLessonById('pk_999' as any);
    assert.strictEqual(nonExistent, undefined);

    // getNextPianoKingdomLesson
    const nextOf1 = getNextPianoKingdomLesson('pk_01');
    assert.ok(nextOf1);
    assert.strictEqual(nextOf1.id, 'pk_02');

    const nextOf24 = getNextPianoKingdomLesson('pk_24');
    assert.strictEqual(nextOf24, undefined);
  });
});

describe('VideoAssetRegistryService & Official 8-Scene AI Manifests', () => {
  const registry = VideoAssetRegistryService.getInstance();

  it('should manage 8-scene manifests for all 24 lessons', () => {
    const allManifests = registry.getAllManifests();
    assert.strictEqual(allManifests.length, 24, 'Must have manifests for all 24 lessons');

    allManifests.forEach((manifest) => {
      assert.ok(manifest.lessonId.startsWith('pk_'), 'Valid lesson ID');
      assert.strictEqual(manifest.targetResolution, '1080p');
      assert.strictEqual(manifest.aspectRatio, '16:9');
      assert.strictEqual(manifest.status, 'awaiting_generation');
      assert.strictEqual(manifest.scenes.length, 8, `Manifest for ${manifest.lessonId} must have all 8 mandatory scenes`);

      // Verify scene prompt specifications
      manifest.scenes.forEach((scene, sIdx) => {
        assert.strictEqual(scene.sceneIndex, sIdx + 1, 'Scene index matches');
        assert.ok(scene.sceneTitle, 'Scene title present');
        assert.ok(scene.cameraPerspective, 'Camera perspective set');
        assert.ok(scene.characterConsistencyPrompt.includes('Vibe'), 'Character baseline specifies Vibe');
        assert.ok(scene.characterConsistencyPrompt.includes('navy-blue'), 'Character appearance specified');
        assert.ok(scene.fullVideoGenPrompt.length > 50, 'Full generation prompt formatted');
        assert.ok(scene.audioNarrationScript, 'Narration script set');
        assert.ok(scene.closedCaptionsCue, 'Closed captions cue set');
      });

      // Verify strict 8-scene titles
      assert.ok(manifest.scenes[0].sceneTitle.includes('Introduction'), 'Scene 1 is Introduction');
      assert.ok(manifest.scenes[1].sceneTitle.includes('Concept'), 'Scene 2 is Concept Explanation');
      assert.ok(manifest.scenes[2].sceneTitle.includes('Demonstration'), 'Scene 3 is Instrument Demo');
      assert.ok(manifest.scenes[3].sceneTitle.includes('Hand & Finger'), 'Scene 4 is Hand and Finger Demo');
      assert.ok(manifest.scenes[4].sceneTitle.includes('Visual'), 'Scene 5 is Visual Explanation');
      assert.ok(manifest.scenes[5].sceneTitle.includes('Mistakes'), 'Scene 6 is Common Mistakes');
      assert.ok(manifest.scenes[6].sceneTitle.includes('Recap'), 'Scene 7 is Recap');
      assert.ok(manifest.scenes[7].sceneTitle.includes('Transition'), 'Scene 8 is Transition to Practice');
    });
  });

  it('should accurately compute registry statistics across 192 total scenes', () => {
    const stats = registry.getRegistryStats();
    assert.strictEqual(stats.totalLessons, 24);
    assert.strictEqual(stats.awaitingGeneration, 24);
    assert.strictEqual(stats.readyGenerated, 0);
    assert.strictEqual(stats.totalScenes, 192, 'Expected 24 lessons * 8 scenes = 192 total scenes');
  });

  it('should export all prompts as valid JSON', () => {
    const jsonStr = registry.exportPromptManifestJSON();
    const parsed = JSON.parse(jsonStr);
    assert.ok(Array.isArray(parsed));
    assert.strictEqual(parsed.length, 24);
  });
});

describe('CharacterMentorService & Official Mentor Assignments', () => {
  const mentorService = CharacterMentorService.getInstance();

  it('should strictly assign Vibe to Piano and Guitar only', () => {
    const keyboardMentor = mentorService.getMentorForInstrument('keyboard');
    assert.strictEqual(keyboardMentor.id, 'vibe');
    assert.strictEqual(keyboardMentor.name, 'Vibe');
    assert.strictEqual(keyboardMentor.gender, 'female');

    const guitarMentor = mentorService.getMentorForInstrument('guitar');
    assert.strictEqual(guitarMentor.id, 'vibe');

    // Strict validation
    assert.strictEqual(mentorService.validateInstrumentAssignment('vibe', 'keyboard'), true);
    assert.strictEqual(mentorService.validateInstrumentAssignment('vibe', 'guitar'), true);
    assert.strictEqual(mentorService.validateInstrumentAssignment('vibe', 'violin'), false);
    assert.strictEqual(mentorService.validateInstrumentAssignment('vibe', 'bansuri'), false);
  });

  it('should strictly assign Echo to Violin and Bansuri only', () => {
    const violinMentor = mentorService.getMentorForInstrument('violin');
    assert.strictEqual(violinMentor.id, 'echo');
    assert.strictEqual(violinMentor.name, 'Echo');
    assert.strictEqual(violinMentor.gender, 'male');

    const bansuriMentor = mentorService.getMentorForInstrument('bansuri');
    assert.strictEqual(bansuriMentor.id, 'echo');

    // Strict validation
    assert.strictEqual(mentorService.validateInstrumentAssignment('echo', 'violin'), true);
    assert.strictEqual(mentorService.validateInstrumentAssignment('echo', 'bansuri'), true);
    assert.strictEqual(mentorService.validateInstrumentAssignment('echo', 'keyboard'), false);
    assert.strictEqual(mentorService.validateInstrumentAssignment('echo', 'guitar'), false);
  });

  it('should verify official character reference assets exist on disk', () => {
    const refSheet = path.resolve(process.cwd(), 'public/assets/characters/vibex-mentor-reference.png');
    assert.ok(fs.existsSync(refSheet), 'Authoritative reference sheet must exist on disk');

    const vibePortrait = path.resolve(process.cwd(), 'public/assets/characters/vibe-portrait.png');
    assert.ok(fs.existsSync(vibePortrait), 'Vibe portrait must exist');

    const echoPortrait = path.resolve(process.cwd(), 'public/assets/characters/echo-portrait.png');
    assert.ok(fs.existsSync(echoPortrait), 'Echo portrait must exist');

    const vibeChibi = path.resolve(process.cwd(), 'public/assets/characters/vibe-chibi-celebrating.png');
    assert.ok(fs.existsSync(vibeChibi), 'Vibe chibi celebrating must exist');

    const echoChibi = path.resolve(process.cwd(), 'public/assets/characters/echo-chibi-celebrating.png');
    assert.ok(fs.existsSync(echoChibi), 'Echo chibi celebrating must exist');
  });
});

describe('PianoProgressService & Gamification Engine', () => {
  let progressService: PianoProgressService;

  beforeEach(() => {
    progressService = PianoProgressService.getInstance();
    progressService.resetProgress();
  });

  it('should unlock lesson pk_01 by default and lock subsequent lessons', () => {
    assert.strictEqual(progressService.isLessonUnlocked('pk_01'), true);
    assert.strictEqual(progressService.isLessonUnlocked('pk_02'), false);
    assert.strictEqual(progressService.isLessonUnlocked('pk_24'), false);
    assert.strictEqual(progressService.getLessonStatus('pk_01'), 'unlocked');
    assert.strictEqual(progressService.getLessonStatus('pk_02'), 'locked');
  });

  it('should award stars accurately based on passing accuracy thresholds', () => {
    // Less than passing (e.g. 50% accuracy on pk_01 where passing is 70%)
    const failResult = progressService.recordPracticeAttempt('pk_01', 50, 4, 8, 30);
    assert.strictEqual(failResult.stars, 0);
    assert.strictEqual(failResult.isNewCompletion, false);
    assert.strictEqual(failResult.xpAwarded, 0);

    // 1 Star: 75% accuracy
    const star1Result = progressService.recordPracticeAttempt('pk_01', 75, 6, 8, 30);
    assert.strictEqual(star1Result.stars, 1);
    assert.strictEqual(star1Result.isNewCompletion, true);
    assert.ok(star1Result.xpAwarded >= 50);
    assert.strictEqual(star1Result.unlockedNextLessonId, 'pk_02');

    // Lesson 2 should now be unlocked!
    assert.strictEqual(progressService.isLessonUnlocked('pk_02'), true);

    // Replay Lesson 1 with 98% accuracy -> Upgrades to 3 stars!
    const star3Result = progressService.recordPracticeAttempt('pk_01', 98, 8, 8, 25);
    assert.strictEqual(star3Result.stars, 3);
    assert.strictEqual(star3Result.isNewCompletion, false);
    assert.strictEqual(star3Result.xpAwarded, 50); // 2 extra stars * 25 XP
  });

  it('should unlock world badges when completing boss challenge lessons', () => {
    // Directly record passing attempt for pk_04 (Boss 1)
    const bossResult = progressService.recordPracticeAttempt('pk_04', 92, 10, 10, 45);
    assert.strictEqual(bossResult.stars, 2);
    assert.strictEqual(bossResult.unlockedBadge, 'Piano Garden Explorer');

    const badges = progressService.getEarnedBadges();
    const hasGardenBadge = badges.some((b) => b.id === 'badge_garden');
    assert.ok(hasGardenBadge, 'Badge must be recorded in user profile');
  });

  it('should track global statistics and world progress percentages', () => {
    progressService.recordPracticeAttempt('pk_01', 90, 8, 8, 30); // 2 stars
    progressService.recordPracticeAttempt('pk_02', 96, 8, 8, 30); // 3 stars

    const stats = progressService.getGlobalStats();
    assert.strictEqual(stats.totalCompleted, 2);
    assert.strictEqual(stats.totalStars, 5);

    const world1 = progressService.getWorldProgress('piano_world_1_garden');
    assert.strictEqual(world1.completedCount, 2);
    assert.strictEqual(world1.totalCount, 4);
    assert.strictEqual(world1.percentage, 50);
    assert.strictEqual(world1.starsEarned, 5);
  });
});
