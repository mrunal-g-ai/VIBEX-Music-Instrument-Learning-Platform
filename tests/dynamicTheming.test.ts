/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  PIANO_THEME,
  GUITAR_THEME,
  VIOLIN_THEME,
  BANSURI_THEME,
  getInstrumentTheme,
  getAllInstrumentThemes,
} from '../src/theme/instrumentThemes';
import { getCssVariablesForTheme } from '../src/theme/themeEngine';
import { UnifiedKingdomProgressService } from '../src/services/unifiedKingdomProgressService';
import { getKingdomByInstrument } from '../src/data/kingdoms/kingdomRegistry';

describe('VIBEX – Complete Application-Wide Dynamic Instrument Theming', () => {
  it('should define themes for all four supported instruments', () => {
    const all = getAllInstrumentThemes();
    assert.strictEqual(all.length, 4, 'Must have exactly 4 instrument themes');

    const expectedInstruments = ['keyboard', 'guitar', 'violin', 'bansuri'];
    all.forEach((theme) => {
      assert.ok(expectedInstruments.includes(theme.id), `Invalid instrument id: ${theme.id}`);
      assert.ok(theme.name, 'Theme must have a display name');
      assert.ok(theme.kingdomName, 'Theme must have a kingdom name');
      assert.ok(theme.tagline, 'Theme must have a tagline');
      assert.ok(theme.mentor, 'Theme must have a mentor assigned');
      assert.ok(theme.palette, 'Theme must have a palette');
      assert.ok(theme.buttons, 'Theme must define button styling');
      assert.ok(theme.cards, 'Theme must define card styling');
      assert.ok(theme.navigation, 'Theme must define navigation styling');
    });
  });

  it('should enforce official 6-Colour VIBEX Brand Palette and Vibe mentor for Piano Kingdom', () => {
    const theme = PIANO_THEME;
    assert.strictEqual(theme.id, 'keyboard');
    assert.strictEqual(theme.mentor, 'vibe');
    assert.strictEqual(theme.mentorName, 'Vibe');

    const p = theme.palette;
    assert.strictEqual(p.dustyRed, '#F4607B', 'Dusty Red must be #F4607B');
    assert.strictEqual(p.dreamcicle, '#F99E85', 'Dreamcicle must be #F99E85');
    assert.strictEqual(p.dandelion, '#F6D781', 'Dandelion must be #F6D781');
    assert.strictEqual(p.springGreen, '#78C681', 'Spring Green must be #78C681');
    assert.strictEqual(p.blueLagoon, '#5A9AD6', 'Blue Lagoon must be #5A9AD6');
    assert.strictEqual(p.plumPurple, '#594EAD', 'Plum Purple must be #594EAD');
  });

  it('should enforce official 6-Colour VIBEX Brand Palette and Vibe mentor for Guitar Grove', () => {
    const theme = GUITAR_THEME;
    assert.strictEqual(theme.id, 'guitar');
    assert.strictEqual(theme.mentor, 'vibe');
    assert.strictEqual(theme.mentorName, 'Vibe');

    const p = theme.palette;
    assert.strictEqual(p.dustyRed, '#F4607B', 'Dusty Red must be #F4607B');
    assert.strictEqual(p.dreamcicle, '#F99E85', 'Dreamcicle must be #F99E85');
    assert.strictEqual(p.dandelion, '#F6D781', 'Dandelion must be #F6D781');
    assert.strictEqual(p.springGreen, '#78C681', 'Spring Green must be #78C681');
    assert.strictEqual(p.blueLagoon, '#5A9AD6', 'Blue Lagoon must be #5A9AD6');
    assert.strictEqual(p.plumPurple, '#594EAD', 'Plum Purple must be #594EAD');
  });

  it('should enforce official 6-Colour VIBEX Brand Palette and Echo mentor for Violin Valley', () => {
    const theme = VIOLIN_THEME;
    assert.strictEqual(theme.id, 'violin');
    assert.strictEqual(theme.mentor, 'echo');
    assert.strictEqual(theme.mentorName, 'Echo');

    const p = theme.palette;
    assert.strictEqual(p.dustyRed, '#F4607B', 'Dusty Red must be #F4607B');
    assert.strictEqual(p.dreamcicle, '#F99E85', 'Dreamcicle must be #F99E85');
    assert.strictEqual(p.dandelion, '#F6D781', 'Dandelion must be #F6D781');
    assert.strictEqual(p.springGreen, '#78C681', 'Spring Green must be #78C681');
    assert.strictEqual(p.blueLagoon, '#5A9AD6', 'Blue Lagoon must be #5A9AD6');
    assert.strictEqual(p.plumPurple, '#594EAD', 'Plum Purple must be #594EAD');
  });

  it('should enforce official 6-Colour VIBEX Brand Palette and Echo mentor for Bansuri Bay', () => {
    const theme = BANSURI_THEME;
    assert.strictEqual(theme.id, 'bansuri');
    assert.strictEqual(theme.mentor, 'echo');
    assert.strictEqual(theme.mentorName, 'Echo');

    const p = theme.palette;
    assert.strictEqual(p.dustyRed, '#F4607B', 'Dusty Red must be #F4607B');
    assert.strictEqual(p.dreamcicle, '#F99E85', 'Dreamcicle must be #F99E85');
    assert.strictEqual(p.dandelion, '#F6D781', 'Dandelion must be #F6D781');
    assert.strictEqual(p.springGreen, '#78C681', 'Spring Green must be #78C681');
    assert.strictEqual(p.blueLagoon, '#5A9AD6', 'Blue Lagoon must be #5A9AD6');
    assert.strictEqual(p.plumPurple, '#594EAD', 'Plum Purple must be #594EAD');
  });

  it('should generate valid CSS variables for all themes including legacy token bridging', () => {
    const themes = getAllInstrumentThemes();

    themes.forEach((th) => {
      const vars = getCssVariablesForTheme(th);

      // Verify standard theme tokens
      assert.strictEqual(vars['--theme-primary'], th.palette.primary);
      assert.strictEqual(vars['--theme-secondary'], th.palette.secondary);
      assert.strictEqual(vars['--theme-bg-main'], th.palette.bgMain);
      assert.strictEqual(vars['--theme-bg-card'], th.palette.bgCard);
      assert.strictEqual(vars['--theme-text-primary'], th.palette.textPrimary);
      assert.strictEqual(vars['--theme-btn-primary-bg'], th.buttons.primaryBg);

      // Verify legacy bridging tokens
      assert.strictEqual(vars['--bg-main'], th.palette.bgMain);
      assert.strictEqual(vars['--surface-navy'], th.palette.bgCard);
      assert.strictEqual(vars['--brand-violet'], th.buttons.primaryBg);
      assert.strictEqual(vars['--text-white'], th.palette.textPrimary);
    });
  });

  it('should isolate instrument kingdom content and curriculum strictly', () => {
    const pianoKingdom = getKingdomByInstrument('keyboard');
    assert.strictEqual(pianoKingdom.id, 'piano_kingdom');
    assert.ok(pianoKingdom.lessons.length >= 24, 'Piano kingdom must have at least 24 lessons (36 in full 3-Act curriculum)');
    assert.ok(pianoKingdom.lessons.every((l) => l.instrument === 'keyboard'));

    const guitarKingdom = getKingdomByInstrument('guitar');
    assert.strictEqual(guitarKingdom.id, 'guitar_grove');
    assert.ok(guitarKingdom.lessons.length >= 24, 'Guitar kingdom must have at least 24 lessons (36 in full 3-Act curriculum)');
    assert.ok(guitarKingdom.lessons.every((l) => l.instrument === 'guitar'));

    const violinKingdom = getKingdomByInstrument('violin');
    assert.strictEqual(violinKingdom.id, 'violin_valley');
    assert.ok(violinKingdom.lessons.length >= 24, 'Violin kingdom must have at least 24 lessons (36 in full 3-Act curriculum)');
    assert.ok(violinKingdom.lessons.every((l) => l.instrument === 'violin'));

    const bansuriKingdom = getKingdomByInstrument('bansuri');
    assert.strictEqual(bansuriKingdom.id, 'bansuri_bay');
    assert.ok(bansuriKingdom.lessons.length >= 24, 'Bansuri kingdom must have at least 24 lessons (36 in full 3-Act curriculum)');
    assert.ok(bansuriKingdom.lessons.every((l) => l.instrument === 'bansuri'));
  });

  it('should maintain independent progress across instruments without overwrite', () => {
    const service = UnifiedKingdomProgressService.getInstance();

    // Record completion in guitar
    service.recordLessonCompletion('guitar', 'gg_01', 96);
    const guitarStars = service.getLessonStars('gg_01');
    assert.strictEqual(guitarStars, 3, 'Guitar lesson 1 should have 3 stars');

    // Verify piano progress is unaffected (no fake hardcoded completion)
    const pianoStatus = service.getLessonStatus('keyboard', 'pk_01');
    assert.strictEqual(pianoStatus, 'unlocked', 'Piano lesson 1 must be unlocked cleanly without fake completion');
    assert.strictEqual(service.getLessonStars('pk_01'), 0, 'Piano lesson 1 starts with 0 earned stars until completed');

    // Verify stats separation
    const guitarStats = service.getInstrumentStats('guitar');
    const violinStats = service.getInstrumentStats('violin');

    assert.ok(guitarStats.completedCount >= 1);
    assert.strictEqual(violinStats.currentLesson.instrument, 'violin');
    assert.strictEqual(guitarStats.currentLesson.instrument, 'guitar');
  });
});
