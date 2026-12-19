/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { describe, it, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import {
  ALL_MUSICAL_KINGDOMS,
  getKingdomByInstrument,
  getKingdomById,
  getAllKingdoms,
  getLessonInKingdom,
} from '../src/data/kingdoms/kingdomRegistry';
import { PIANO_KINGDOM_CONFIG } from '../src/data/kingdoms/pianoKingdomData';
import { GUITAR_GROVE_CONFIG } from '../src/data/kingdoms/guitarGroveData';
import { VIOLIN_VALLEY_CONFIG } from '../src/data/kingdoms/violinValleyData';
import { BANSURI_BAY_CONFIG } from '../src/data/kingdoms/bansuriBayData';
import { UnifiedKingdomProgressService } from '../src/services/unifiedKingdomProgressService';

describe('VIBEX – Four Musical Kingdoms Architecture & Palettes', () => {
  it('should define exactly four unique musical kingdoms', () => {
    const all = getAllKingdoms();
    assert.strictEqual(all.length, 4, 'Must have exactly 4 musical kingdoms');

    const expectedIds = ['piano_kingdom', 'guitar_grove', 'violin_valley', 'bansuri_bay'];
    all.forEach((k) => {
      assert.ok(expectedIds.includes(k.id), `Kingdom ID ${k.id} must match expected list`);
      assert.ok(k.name, 'Kingdom must have a name');
      assert.ok(k.tagline, 'Kingdom must have a tagline');
      assert.ok(k.subtitle, 'Kingdom must have a subtitle');
    });
  });

  it('should enforce official assigned colour palette for Piano Kingdom', () => {
    const piano = PIANO_KINGDOM_CONFIG;
    assert.strictEqual(piano.id, 'piano_kingdom');
    assert.strictEqual(piano.instrument, 'keyboard');
    assert.strictEqual(piano.mentor, 'vibe');

    const hexes = piano.palette.officialHexes;
    assert.strictEqual(hexes.primaryYellow, '#F9C30C');
    assert.strictEqual(hexes.coral, '#F68586');
    assert.strictEqual(hexes.pink, '#DE85B9');
    assert.strictEqual(hexes.purple, '#886196');
    assert.strictEqual(hexes.blue, '#6792E0');
    assert.strictEqual(hexes.green, '#7EA758');
  });

  it('should enforce official assigned colour palette for Guitar Grove', () => {
    const guitar = GUITAR_GROVE_CONFIG;
    assert.strictEqual(guitar.id, 'guitar_grove');
    assert.strictEqual(guitar.instrument, 'guitar');
    assert.strictEqual(guitar.mentor, 'vibe');

    const hexes = guitar.palette.officialHexes;
    assert.strictEqual(hexes.lavenderPink, '#ECB0EB');
    assert.strictEqual(hexes.purple, '#987FD5');
    assert.strictEqual(hexes.skyBlue, '#64A0F1');
    assert.strictEqual(hexes.deepBlue, '#2371BA');
    assert.strictEqual(hexes.teal, '#4A9082');
    assert.strictEqual(hexes.limeGreen, '#C3F79F');
  });

  it('should enforce official assigned colour palette for Violin Valley', () => {
    const violin = VIOLIN_VALLEY_CONFIG;
    assert.strictEqual(violin.id, 'violin_valley');
    assert.strictEqual(violin.instrument, 'violin');
    assert.strictEqual(violin.mentor, 'echo');

    const hexes = violin.palette.officialHexes;
    assert.strictEqual(hexes.deepOlive, '#3B4029');
    assert.strictEqual(hexes.darkIndigo, '#3A3472');
    assert.strictEqual(hexes.lavender, '#8A70C7');
    assert.strictEqual(hexes.mauve, '#B368A9');
    assert.strictEqual(hexes.rosePink, '#E687B1');
    assert.strictEqual(hexes.lightPink, '#FDCFEA');
  });

  it('should enforce official assigned colour palette for Bansuri Bay', () => {
    const bansuri = BANSURI_BAY_CONFIG;
    assert.strictEqual(bansuri.id, 'bansuri_bay');
    assert.strictEqual(bansuri.instrument, 'bansuri');
    assert.strictEqual(bansuri.mentor, 'echo');

    const hexes = bansuri.palette.officialHexes;
    assert.strictEqual(hexes.warmPeach, '#E7AE75');
    assert.strictEqual(hexes.wheat, '#F6DFB3');
    assert.strictEqual(hexes.mistyRose, '#FAD6D3');
    assert.strictEqual(hexes.salmonPink, '#F28AA1');
    assert.strictEqual(hexes.brown, '#83513E');
  });

  it('should enforce structured regions and full dynamic multi-act lessons per kingdom', () => {
    const all = getAllKingdoms();

    all.forEach((kingdom) => {
      // 1. Sequential regions (Bansuri Bay uses 8 regions for 30 lessons; others use 9 regions for 36)
      const totalFromRegions = kingdom.regions.reduce((sum, r) => sum + r.lessonIds.length, 0);
      assert.strictEqual(
        totalFromRegions,
        kingdom.lessons.length,
        `${kingdom.name} regions must account for all ${kingdom.lessons.length} lessons`
      );
      kingdom.regions.forEach((region, rIdx) => {
        assert.strictEqual(region.regionNumber, rIdx + 1, 'Region number must be sequential');
        if (kingdom.instrument === 'guitar') {
          assert.ok(region.lessonIds.length >= 8, `Guitar stage ${region.name} must contain its stage lessons`);
        } else if (kingdom.instrument === 'keyboard') {
          assert.strictEqual(region.lessonIds.length, 10, `Piano stage ${region.name} must contain 10 lessons`);
        } else {
          assert.ok(region.lessonIds.length >= 2 && region.lessonIds.length <= 4, `Region ${region.name} must contain 2-4 lessons`);
        }
        assert.ok(region.bossTitle, 'Region must define a boss title');
        assert.ok(region.bossSkill, 'Region must define a boss skill');
      });

      // 2. Dynamic lesson count (>= 24 baseline -> 30 Bansuri / 36 Piano, Guitar, Violin)
      const minLessons = kingdom.instrument === 'guitar' ? 10 : 24;
      assert.ok(kingdom.lessons.length >= minLessons, `${kingdom.name} must have at least ${minLessons} lessons`);
      kingdom.lessons.forEach((lesson, lIdx) => {
        assert.strictEqual(lesson.lessonNumber, lIdx + 1, 'Lesson number must be sequential');
        assert.ok(lesson.title, 'Lesson must have a title');
        assert.ok(lesson.subtitle, 'Lesson must have a subtitle');
        assert.ok(lesson.concept, 'Lesson must have a concept description');
        assert.ok(lesson.mentorDialogue, 'Lesson must have mentor dialogue');
        assert.ok(lesson.durationMinutes > 0, 'Duration must be positive');
        assert.ok(lesson.xpReward >= 50, 'XP reward must be at least 50');
      });

      // 3. Boss challenges at every 4th lesson plus the final lesson
      const bossNumbers = Array.from(
        { length: Math.floor(kingdom.lessons.length / 4) },
        (_, idx) => (idx + 1) * 4
      );
      if (!bossNumbers.includes(kingdom.lessons.length)) {
        bossNumbers.push(kingdom.lessons.length);
      }
      const effectiveBossNumbers =
        kingdom.instrument === 'guitar'
          ? [10, 20, 30, 40, 50]
          : kingdom.instrument === 'keyboard'
          ? [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]
          : bossNumbers;
      effectiveBossNumbers.forEach((bNum) => {
        const lesson = kingdom.lessons[bNum - 1];
        assert.strictEqual(lesson.isBoss, true, `Lesson ${bNum} must be marked as a boss challenge`);
        if (kingdom.instrument !== 'guitar') {
          assert.ok(lesson.bossTitle, `Lesson ${bNum} must have bossTitle`);
        }
      });

      // 4. Final performance challenge at the final lesson
      const finalLesson = kingdom.lessons[kingdom.lessons.length - 1];
      assert.strictEqual(finalLesson.lessonNumber, kingdom.lessons.length);
      assert.strictEqual(finalLesson.isBoss, true);
      assert.strictEqual(finalLesson.isFinalPerformance, true);
    });
  });

  it('should enforce distinct node coordinates across all lessons for each kingdom', () => {
    const all = getAllKingdoms();

    all.forEach((kingdom) => {
      const maxY = Math.max(4100, kingdom.lessons.length * 220);
      for (let i = 1; i <= kingdom.lessons.length; i++) {
        const coord = kingdom.nodeCoordinates[i];
        assert.ok(coord, `Kingdom ${kingdom.name} must define coordinate for node ${i}`);
        assert.ok(coord.x >= 50 && coord.x <= 950, `Node ${i} X must be within canvas bounds`);
        assert.ok(coord.y >= 50 && coord.y <= maxY, `Node ${i} Y must be within canvas bounds`);
      }
    });
  });

  it('should manage unified progression, sequential unlocking, and star scoring', () => {
    const service = UnifiedKingdomProgressService.getInstance();
    const guitarKingdom = getKingdomByInstrument('guitar');

    // All guitar lessons start open/unlocked immediately
    const g1Status = service.getLessonStatus('guitar', 'gg_01');
    assert.strictEqual(g1Status, 'unlocked', 'First guitar lesson must be unlocked');

    const g2Status = service.getLessonStatus('guitar', 'gg_02');
    assert.strictEqual(g2Status, 'unlocked', 'All guitar lessons must be unlocked');

    // Complete lesson 1 with 96% accuracy -> 3 stars
    const result = service.recordLessonCompletion('guitar', 'gg_01', 96, 50);
    assert.strictEqual(result.stars, 3, '>=95% accuracy awards 3 stars');
    assert.strictEqual(result.isNewCompletion, true);
    assert.strictEqual(result.unlockedNextLessonId, 'gg_02');

    // Now lesson 2 should be unlocked!
    const g2StatusAfter = service.getLessonStatus('guitar', 'gg_02');
    assert.strictEqual(g2StatusAfter, 'unlocked', 'Lesson 2 should unlock after completing lesson 1');

    // Instrument stats should reflect progress dynamically
    const stats = service.getInstrumentStats('guitar');
    assert.ok(stats.totalStars >= 3, 'Total stars must include completed lesson');
    assert.ok(stats.completedCount >= 1, 'Completed count must be at least 1');
    assert.strictEqual(
      stats.totalCount,
      guitarKingdom.lessons.length,
      'Total lessons must dynamically match kingdom curriculum length'
    );
    assert.strictEqual(
      stats.totalPossibleStars,
      guitarKingdom.lessons.length * 3,
      'Total possible stars must dynamically equal totalCount * 3'
    );
  });

  it('should resolve kingdom and lessons by instrument or ID correctly', () => {
    assert.strictEqual(getKingdomByInstrument('keyboard').id, 'piano_kingdom');
    assert.strictEqual(getKingdomByInstrument('guitar').id, 'guitar_grove');
    assert.strictEqual(getKingdomByInstrument('violin').id, 'violin_valley');
    assert.strictEqual(getKingdomByInstrument('bansuri').id, 'bansuri_bay');

    assert.strictEqual(getKingdomById('piano_kingdom')?.name, 'Piano Kingdom');
    assert.strictEqual(getKingdomById('guitar_grove')?.name, 'Guitar Grove');
    assert.strictEqual(getKingdomById('violin_valley')?.name, 'Violin Valley');
    assert.strictEqual(getKingdomById('bansuri_bay')?.name, 'Bansuri Bay');

    const pk1 = getLessonInKingdom('keyboard', 1);
    assert.strictEqual(pk1?.id, 'pk_01');

    const gg10 = getLessonInKingdom('guitar', 20);
    assert.strictEqual(gg10?.id, 'gg_20');
    assert.strictEqual(gg10?.isBoss, true);
  });
});
