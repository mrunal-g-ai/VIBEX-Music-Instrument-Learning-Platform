/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { InstrumentType } from '../src/types/vibex';
import { KingdomLesson } from '../src/types/kingdomAdventure';
import {
  DEFAULT_BOTTOM_FOOTER,
  DEFAULT_NODE_SPACING_Y,
  DEFAULT_TOP_HEADROOM,
  generateContinuousWorldLayout,
} from '../src/services/mapLayoutEngine';
import {
  resolveContinuousWorldMap,
  resolveMapLessonNodes,
} from '../src/services/mapLessonResolver';
import { getKingdomByInstrument } from '../src/data/kingdoms/kingdomRegistry';
import { UnifiedKingdomProgressService } from '../src/services/unifiedKingdomProgressService';

function createSyntheticLessons(instrument: InstrumentType, count: number): KingdomLesson[] {
  const kingdomId =
    instrument === 'keyboard'
      ? 'piano_kingdom'
      : instrument === 'guitar'
      ? 'guitar_grove'
      : instrument === 'violin'
      ? 'violin_valley'
      : 'bansuri_bay';

  return Array.from({ length: count }, (_, idx) => {
    const lessonNumber = idx + 1;
    return {
      id: `${instrument}_synth_${String(lessonNumber).padStart(3, '0')}`,
      instrument,
      kingdomId,
      lessonNumber,
      regionNumber: Math.floor(idx / 4) + 1,
      regionName: `Region ${Math.floor(idx / 4) + 1}`,
      title: `${instrument} Synthetic Lesson ${lessonNumber}`,
      subtitle: `Dynamic layout verification lesson ${lessonNumber}`,
      durationMinutes: 10,
      xpReward: 60,
      isBoss: lessonNumber % 4 === 0,
      isFinalPerformance: lessonNumber === count,
      concept: `Musical skill ${lessonNumber}`,
      mentorDialogue: `Let's practice lesson ${lessonNumber}!`,
      practiceTarget: `Target pattern ${lessonNumber}`,
      targetBpm: 72 + (lessonNumber % 24),
      passingAccuracy: 85,
    };
  });
}

describe('VIBEX — Full-Screen Continuous Candy Crush Adventure Map & Dynamic Layout Engine', () => {
  it('should scale deterministically for 24, 36, 48, 60, and 100 lessons with zero arbitrary cap', () => {
    const testCounts = [24, 36, 48, 60, 100];

    for (const count of testCounts) {
      const lessons = createSyntheticLessons('keyboard', count);
      const layoutA = generateContinuousWorldLayout('keyboard', lessons, 1000);
      const layoutB = generateContinuousWorldLayout('keyboard', lessons, 1000);

      // Exact determinism
      assert.deepStrictEqual(layoutA.nodes, layoutB.nodes, `Layout for ${count} must be deterministic`);
      assert.strictEqual(layoutA.roadPathD, layoutB.roadPathD, `Road SVG path for ${count} must be deterministic`);

      // Exact node count & height scaling formula
      assert.strictEqual(layoutA.nodes.length, count, `Must emit all ${count} nodes`);
      const expectedHeight =
        DEFAULT_TOP_HEADROOM + (count - 1) * DEFAULT_NODE_SPACING_Y + DEFAULT_BOTTOM_FOOTER;
      assert.strictEqual(layoutA.totalHeight, expectedHeight, `Height for ${count} lessons must match formula`);

      // Monotonically rising vertical path (Lesson 1 at bottom -> Lesson N at top summit)
      for (let i = 1; i < layoutA.nodes.length; i++) {
        const prev = layoutA.nodes[i - 1];
        const curr = layoutA.nodes[i];
        assert.strictEqual(
          prev.y - curr.y,
          DEFAULT_NODE_SPACING_Y,
          `Consecutive node vertical spacing must be exactly ${DEFAULT_NODE_SPACING_Y}px`
        );
        assert.ok(curr.y < prev.y, 'Nodes must climb upward continuously');
      }

      // Organic alternating S-curve between 22% and 78% of canvas width (never a straight vertical line!)
      const xPcts = layoutA.nodes.map((n) => n.xPct);
      const minX = Math.min(...xPcts);
      const maxX = Math.max(...xPcts);
      assert.ok(minX >= 22 && maxX <= 78, `S-curve X% [${minX}, ${maxX}] must stay within [22%, 78%]`);
      assert.ok(maxX - minX >= 28, 'S-curve must sweep organically left and right, never a straight line');

      // Smooth cubic Bezier road & river SVG paths
      assert.ok(layoutA.roadPathD.startsWith('M '), 'Road path must start with SVG move command');
      assert.ok(layoutA.roadPathD.includes(' C '), 'Road path must use smooth cubic Bezier curves');
      assert.ok(layoutA.riverPathD.includes(' C '), 'River path must use smooth cubic Bezier curves');

      // Rich decorative landmarks & bridges
      assert.ok(layoutA.landmarks.length >= count, `World with ${count} lessons must have rich off-path landmarks`);
      assert.ok(
        layoutA.landmarks.some((lm) => lm.kind === 'bridge'),
        'Continuous world must include river-crossing bridges'
      );
    }

    // Check key expected heights from architecture spec
    assert.strictEqual(
      generateContinuousWorldLayout('guitar', createSyntheticLessons('guitar', 36)).totalHeight,
      5880
    );
    assert.strictEqual(
      generateContinuousWorldLayout('violin', createSyntheticLessons('violin', 60)).totalHeight,
      9432
    );
    assert.strictEqual(
      generateContinuousWorldLayout('bansuri', createSyntheticLessons('bansuri', 100)).totalHeight,
      15352
    );
  });

  it('should place Act Transition Gateways dynamically at boundaries 12->13, 24->25, and 36->37+', () => {
    const layout36 = generateContinuousWorldLayout('keyboard', createSyntheticLessons('keyboard', 36));
    assert.strictEqual(layout36.actGateways.length, 2, '36-lesson world must have 2 gateways (Act II & Act III)');
    assert.strictEqual(layout36.actGateways[0].actNumber, 2);
    assert.strictEqual(layout36.actGateways[0].startLesson, 13);
    assert.strictEqual(layout36.actGateways[0].endLesson, 24);
    assert.strictEqual(layout36.actGateways[1].actNumber, 3);
    assert.strictEqual(layout36.actGateways[1].startLesson, 25);
    assert.strictEqual(layout36.actGateways[1].endLesson, 36);

    // Gateway Y must sit cleanly between Lesson 12 & 13, and between Lesson 24 & 25
    const n12 = layout36.nodes[11];
    const n13 = layout36.nodes[12];
    assert.ok(
      layout36.actGateways[0].y < n12.y && layout36.actGateways[0].y > n13.y,
      'Act II gateway must lie between Lesson 12 and Lesson 13'
    );
    const n24 = layout36.nodes[23];
    const n25 = layout36.nodes[24];
    assert.ok(
      layout36.actGateways[1].y < n24.y && layout36.actGateways[1].y > n25.y,
      'Act III gateway must lie between Lesson 24 and Lesson 25'
    );

    // 48 lessons automatically spawns Act IV gateway at 36->37!
    const layout48 = generateContinuousWorldLayout('guitar', createSyntheticLessons('guitar', 48));
    assert.strictEqual(layout48.actGateways.length, 3, '48-lesson world must spawn Act II, III & IV gateways');
    assert.strictEqual(layout48.actGateways[2].actNumber, 4);
    assert.strictEqual(layout48.actGateways[2].startLesson, 37);
  });

  it('should resolve continuous world maps dynamically across all 4 instruments with zero hardcoded cap', () => {
    const instruments: InstrumentType[] = ['keyboard', 'guitar', 'violin', 'bansuri'];
    const progress = UnifiedKingdomProgressService.getInstance();

    for (const inst of instruments) {
      const kingdom = getKingdomByInstrument(inst);
      const { layout, nodes } = resolveContinuousWorldMap(inst, progress);
      const directNodes = resolveMapLessonNodes(inst, progress);

      assert.strictEqual(nodes.length, kingdom.lessons.length);
      assert.strictEqual(directNodes.length, kingdom.lessons.length);
      const minLessons = inst === 'guitar' ? 10 : 24;
      assert.ok(nodes.length >= minLessons, `${inst} must have >= ${minLessons} lessons`);

      // Zero duplicate IDs or titles
      const ids = new Set(nodes.map((n) => n.lesson.id));
      const titles = new Set(nodes.map((n) => n.lesson.title));
      assert.strictEqual(ids.size, nodes.length, `${inst} must have unique lesson IDs`);
      assert.strictEqual(titles.size, nodes.length, `${inst} must have unique lesson titles`);

      // Dynamic instrument stats
      const stats = progress.getInstrumentStats(inst);
      assert.strictEqual(stats.totalCount, kingdom.lessons.length);
      assert.strictEqual(stats.totalPossibleStars, kingdom.lessons.length * 3);

      // Act gateway count aligns dynamically with total lessons
      const expectedGateways = Math.max(0, Math.ceil(kingdom.lessons.length / 12) - 1);
      assert.strictEqual(layout.actGateways.length, expectedGateways);
    }
  });

  it('should enforce 100% full-screen continuous map layout with ZERO right-hand side panel', () => {
    const explorerSrc = fs.readFileSync(
      path.resolve(process.cwd(), 'src/components/worlds/VibexUnityWorldExplorer.tsx'),
      'utf-8'
    );
    const appSrc = fs.readFileSync(
      path.resolve(process.cwd(), 'src/App.tsx'),
      'utf-8'
    );

    // ZERO right-hand panel or Realm Mastery side dashboard in VibexUnityWorldExplorer
    assert.ok(!explorerSrc.includes('<aside'), 'Adventure map must NOT contain any <aside> right-hand panel');
    assert.ok(!explorerSrc.includes('Realm Mastery'), 'Adventure map must NOT render a Realm Mastery side panel');
    assert.ok(
      explorerSrc.includes('data-adventure-map-mode="full-screen-continuous"'),
      'Adventure map must mount in full-screen continuous mode'
    );
    assert.ok(
      explorerSrc.includes('data-continuous-world-scroll="true"'),
      'Adventure map must provide a continuous vertical scroll viewport'
    );

    // App.tsx must render map tab full-bleed edge-to-edge
    assert.ok(
      appSrc.includes('max-w-none px-0 py-0'),
      'App.tsx must render <main> full-bleed with px-0 py-0 and max-w-none on map tab'
    );
  });
});
