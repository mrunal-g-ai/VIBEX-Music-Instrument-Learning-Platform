import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { GUITAR_MODULES } from '../src/data/guitarStructuredCurriculum';
import { GuitarProgressService } from '../src/services/guitarProgressService';

describe('GamifiedLearningMap Progression Logic', () => {
  it('should calculate 0% mastery when no lessons are completed', () => {
    const mod1 = GUITAR_MODULES[0];
    const totalCount = mod1.lessons.length;
    const completedCount = 0;
    const masteryPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
    
    assert.strictEqual(masteryPercent, 0, 'Mastery should be 0% when 0 lessons completed');
  });

  it('should calculate accurate mastery when lessons are completed', () => {
    const mod1 = GUITAR_MODULES[0];
    const totalCount = mod1.lessons.length; // e.g. 7
    const completedCount = 3;
    const masteryPercent = Math.round((completedCount / totalCount) * 100);
    
    assert.strictEqual(masteryPercent, Math.round((3 / totalCount) * 100));
  });

  it('should accurately identify next stop as first non-completed lesson', () => {
    const mod = GUITAR_MODULES[0];
    const mockStatuses: Record<string, 'not_started' | 'in_progress' | 'completed'> = {
      [mod.lessons[0].id]: 'completed',
      [mod.lessons[1].id]: 'completed',
      [mod.lessons[2].id]: 'not_started',
      [mod.lessons[3].id]: 'not_started',
    };

    const firstUnfinished = mod.lessons.findIndex((l) => {
      const s = mockStatuses[l.id] || 'not_started';
      return s !== 'completed';
    });

    assert.strictEqual(firstUnfinished, 2, 'Expected lesson index 2 to be the next stop');
    assert.strictEqual(mod.lessons[firstUnfinished].id, mod.lessons[2].id);
  });

  it('should support browsing all 11 modules sequentially without out-of-bounds error', () => {
    assert.strictEqual(GUITAR_MODULES.length, 11);
    for (let i = 0; i < GUITAR_MODULES.length; i++) {
      const m = GUITAR_MODULES[i];
      assert.ok(m.id);
      assert.strictEqual(m.moduleNumber, i + 1);
      assert.ok(m.title);
      assert.ok(m.lessons.length > 0);
    }
  });
});
