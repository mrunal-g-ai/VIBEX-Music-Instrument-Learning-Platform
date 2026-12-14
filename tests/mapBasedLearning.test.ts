/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  resolveContinuousWorldMap,
  resolveMapLessonNodes,
} from '../src/services/mapLessonResolver';
import { getKingdomByInstrument } from '../src/data/kingdoms/kingdomRegistry';
import { UnifiedKingdomProgressService } from '../src/services/unifiedKingdomProgressService';
import { VibexUnityWorldBridge } from '../src/services/unityWorldBridge';
import { getAllInstrumentThemes, VIBEX_OFFICIAL_COLORS } from '../src/theme/vibexBrandTheme';

describe('VIBEX — Map-Based Learning Restructure & Unified 6-Colour System', () => {
  it('should enforce single 6-colour palette across all instruments with zero competing palettes', () => {
    const themes = getAllInstrumentThemes();
    assert.strictEqual(themes.length, 4);

    for (const th of themes) {
      assert.strictEqual(th.palette.dustyRed, '#F4607B');
      assert.strictEqual(th.palette.dreamcicle, '#F99E85');
      assert.strictEqual(th.palette.dandelion, '#F6D781');
      assert.strictEqual(th.palette.springGreen, '#78C681');
      assert.strictEqual(th.palette.blueLagoon, '#5A9AD6');
      assert.strictEqual(th.palette.plumPurple, '#594EAD');
      assert.strictEqual(th.palette.primary, VIBEX_OFFICIAL_COLORS.dustyRed);
      assert.strictEqual(th.palette.secondary, VIBEX_OFFICIAL_COLORS.plumPurple);
    }
  });

  it('should remove Learn from both Desktop Navbar and Mobile BottomNav (HOME | MAP | PRACTICE | PROFILE)', () => {
    const navbarSrc = fs.readFileSync(
      path.resolve(process.cwd(), 'src/components/layout/Navbar.tsx'),
      'utf-8'
    );
    const bottomNavSrc = fs.readFileSync(
      path.resolve(process.cwd(), 'src/components/layout/BottomNav.tsx'),
      'utf-8'
    );

    assert.ok(!navbarSrc.includes("id: 'learn'"), 'Desktop Navbar must not include Learn tab');
    assert.ok(!bottomNavSrc.includes("id: 'learn'"), 'Mobile BottomNav must not include Learn tab');

    for (const tab of ["id: 'home'", "id: 'map'", "id: 'practice'", "id: 'profile'"]) {
      assert.ok(navbarSrc.includes(tab), `Desktop Navbar must include ${tab}`);
      assert.ok(bottomNavSrc.includes(tab), `Mobile BottomNav must include ${tab}`);
    }
  });

  it('should resolve all real, instrument-isolated curriculum nodes dynamically for each of the four adventure maps', () => {
    const instruments = ['keyboard', 'guitar', 'violin', 'bansuri'] as const;

    for (const inst of instruments) {
      const kingdom = getKingdomByInstrument(inst);
      const { layout, nodes } = resolveContinuousWorldMap(inst);
      assert.strictEqual(
        nodes.length,
        kingdom.lessons.length,
        `${inst} map must dynamically resolve every curriculum lesson without cap`
      );
      assert.ok(nodes.length >= 24, `${inst} map must contain at least 24 lessons (36 in full 3-Act curriculum)`);

      for (const node of nodes) {
        assert.strictEqual(node.lesson.instrument, inst, 'Nodes must be strictly isolated to active instrument');
        assert.ok(node.lesson.title.length > 0, 'Every node must have a real curriculum title');
        assert.ok(node.x >= 200 && node.x <= 800, 'Node X coordinate within continuous S-curve bounds');
        assert.ok(
          node.y >= layout.topHeadroom && node.y <= layout.totalHeight,
          'Node Y coordinate within dynamic continuous world height'
        );
      }
    }

    // Piano nodes link directly to real PianoLesson records
    const pianoNodes = resolveMapLessonNodes('keyboard');
    assert.ok(pianoNodes[0].pianoLessonRef, 'Piano Lesson 1 must link to real PianoKingdomCurriculum record');

    // Guitar nodes link to real animated lessons and 14-point practice curriculum
    const guitarNodes = resolveMapLessonNodes('guitar');
    assert.ok(guitarNodes[0].animatedLessonRef, 'Guitar Lesson 1 must link to real 10-step animated lesson');
    assert.ok(guitarNodes[0].practiceMapLessonRef, 'Guitar Lesson 1 must link to real 14-point curriculum');

    // Violin & Bansuri nodes link to real 14-point curriculum records
    const violinNodes = resolveMapLessonNodes('violin');
    assert.ok(violinNodes[0].practiceMapLessonRef, 'Violin Lesson 1 must link to real 14-point curriculum');

    const bansuriNodes = resolveMapLessonNodes('bansuri');
    assert.ok(bansuriNodes[0].practiceMapLessonRef, 'Bansuri Lesson 1 must link to real 14-point curriculum');
  });

  it('should enforce honest progression rules: locked cannot start, started becomes in_progress, completed unlocks next', () => {
    const service = UnifiedKingdomProgressService.getInstance();

    // Violin lesson 1 starts unlocked (no fake completion), lesson 2 starts locked
    assert.strictEqual(service.getLessonStatus('violin', 'vv_01'), 'unlocked');
    assert.strictEqual(service.getLessonStatus('violin', 'vv_02'), 'locked');

    // Attempting to start locked lesson 2 must be rejected
    assert.strictEqual(service.markLessonStarted('violin', 'vv_02'), false);
    assert.strictEqual(service.getLessonStatus('violin', 'vv_02'), 'locked');

    // Starting unlocked lesson 1 marks it in_progress
    assert.strictEqual(service.markLessonStarted('violin', 'vv_01'), true);
    assert.strictEqual(service.getLessonStatus('violin', 'vv_01'), 'in_progress');

    // Completing lesson 1 with 90% accuracy earns 2 stars and unlocks lesson 2
    const completion = service.recordLessonCompletion('violin', 'vv_01', 90, 50);
    assert.strictEqual(completion.stars, 2);
    assert.strictEqual(completion.unlockedNextLessonId, 'vv_02');
    assert.strictEqual(service.getLessonStatus('violin', 'vv_01'), 'completed');
    assert.strictEqual(service.getLessonStatus('violin', 'vv_02'), 'unlocked');
  });

  it('should support authoritative React -> Unity lesson node sync without duplicating data in Unity', () => {
    const sentMessages: Array<{ obj: string; method: string; val?: string | number }> = [];
    const bridge = VibexUnityWorldBridge.getInstance();
    bridge.attachUnityInstance({
      SendMessage: (obj, method, val) => sentMessages.push({ obj, method, val }),
    });

    const nodes = resolveMapLessonNodes('bansuri');
    bridge.syncLessonNodes(
      nodes.map((n) => ({
        id: n.lesson.id,
        lessonNumber: n.lessonNumber,
        title: n.lesson.title,
        status: n.status,
        stars: n.stars,
        isBoss: n.isBoss,
        x: n.x,
        y: n.y,
      }))
    );
    bridge.updateNodeProgress('bb_01', 'completed', 3);

    assert.ok(sentMessages.some((m) => m.method === 'LoadLessonNodes'));
    assert.ok(sentMessages.some((m) => m.method === 'UpdateNodeProgress'));

    bridge.attachUnityInstance(null);
  });
});
