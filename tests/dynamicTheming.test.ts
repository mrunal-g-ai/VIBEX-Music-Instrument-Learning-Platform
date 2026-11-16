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

  it('should enforce official Piano Kingdom palette and Vibe mentor', () => {
    const theme = PIANO_THEME;
    assert.strictEqual(theme.id, 'keyboard');
    assert.strictEqual(theme.mentor, 'vibe');
    assert.strictEqual(theme.mentorName, 'Vibe');

    const p = theme.palette;
    assert.strictEqual(p.primary, '#F9C30C', 'Piano primary must be #F9C30C (Yellow)');
    assert.strictEqual(p.secondary, '#F68586', 'Piano secondary must be #F68586 (Coral)');
    assert.strictEqual(p.accentPink, '#DE85B9', 'Piano accent pink must be #DE85B9');
    assert.strictEqual(p.deepPurple, '#886196', 'Piano deep purple must be #886196');
    assert.strictEqual(p.blue, '#6792E0', 'Piano blue must be #6792E0');
    assert.strictEqual(p.natureGreen, '#7EA758', 'Piano green must be #7EA758');
  });

  it('should enforce official Guitar Grove palette and Vibe mentor', () => {
    const theme = GUITAR_THEME;
    assert.strictEqual(theme.id, 'guitar');
    assert.strictEqual(theme.mentor, 'vibe');
    assert.strictEqual(theme.mentorName, 'Vibe');

    const p = theme.palette;
    assert.strictEqual(p.primary, '#ECB0EB', 'Guitar primary must be #ECB0EB (Lavender Pink)');
    assert.strictEqual(p.secondary, '#987FD5', 'Guitar secondary must be #987FD5 (Purple)');
    assert.strictEqual(p.accentBlue, '#64A0F1', 'Guitar accent blue must be #64A0F1');
    assert.strictEqual(p.deepBlue, '#2371BA', 'Guitar deep blue must be #2371BA');
    assert.strictEqual(p.teal, '#4A9082', 'Guitar teal must be #4A9082');
    assert.strictEqual(p.natureGreen, '#C3F79F', 'Guitar green must be #C3F79F');
  });

  it('should enforce official Violin Valley palette and Echo mentor', () => {
    const theme = VIOLIN_THEME;
    assert.strictEqual(theme.id, 'violin');
    assert.strictEqual(theme.mentor, 'echo');
    assert.strictEqual(theme.mentorName, 'Echo');

    const p = theme.palette;
    assert.strictEqual(p.primary, '#3B4029', 'Violin primary must be #3B4029 (Deep Olive)');
    assert.strictEqual(p.secondary, '#3A3472', 'Violin secondary must be #3A3472 (Dark Indigo)');
    assert.strictEqual(p.accentPurple, '#8A70C7', 'Violin lavender must be #8A70C7');
    assert.strictEqual(p.mauve, '#B368A9', 'Violin mauve must be #B368A9');
    assert.strictEqual(p.rose, '#E687B1', 'Violin rose must be #E687B1');
    assert.strictEqual(p.lightPink, '#FDCFEA', 'Violin light pink must be #FDCFEA');
  });

  it('should enforce official Bansuri Bay palette and Echo mentor', () => {
    const theme = BANSURI_THEME;
    assert.strictEqual(theme.id, 'bansuri');
    assert.strictEqual(theme.mentor, 'echo');
    assert.strictEqual(theme.mentorName, 'Echo');

    const p = theme.palette;
    assert.strictEqual(p.primary, '#E7AE75', 'Bansuri primary must be #E7AE75 (Peach)');
    assert.strictEqual(p.secondary, '#F6DFB3', 'Bansuri secondary must be #F6DFB3 (Wheat)');
    assert.strictEqual(p.accent, '#FAD6D3', 'Bansuri accent must be #FAD6D3 (Misty Rose)');
    assert.strictEqual(p.salmon, '#F28AA1', 'Bansuri salmon must be #F28AA1');
    assert.strictEqual(p.earthBrown, '#83513E', 'Bansuri brown must be #83513E');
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
    assert.strictEqual(pianoKingdom.lessons.length, 24);
    assert.ok(pianoKingdom.lessons.every((l) => l.instrument === 'keyboard'));

    const guitarKingdom = getKingdomByInstrument('guitar');
    assert.strictEqual(guitarKingdom.id, 'guitar_grove');
    assert.strictEqual(guitarKingdom.lessons.length, 24);
    assert.ok(guitarKingdom.lessons.every((l) => l.instrument === 'guitar'));

    const violinKingdom = getKingdomByInstrument('violin');
    assert.strictEqual(violinKingdom.id, 'violin_valley');
    assert.strictEqual(violinKingdom.lessons.length, 24);
    assert.ok(violinKingdom.lessons.every((l) => l.instrument === 'violin'));

    const bansuriKingdom = getKingdomByInstrument('bansuri');
    assert.strictEqual(bansuriKingdom.id, 'bansuri_bay');
    assert.strictEqual(bansuriKingdom.lessons.length, 24);
    assert.ok(bansuriKingdom.lessons.every((l) => l.instrument === 'bansuri'));
  });

  it('should maintain independent progress across instruments without overwrite', () => {
    const service = UnifiedKingdomProgressService.getInstance();

    // Record completion in guitar
    service.recordLessonCompletion('guitar', 'gg_01', 96);
    const guitarStars = service.getLessonStars('gg_01');
    assert.strictEqual(guitarStars, 3, 'Guitar lesson 1 should have 3 stars');

    // Verify piano progress is unaffected
    const pianoStars = service.getLessonStars('pk_01');
    assert.ok(pianoStars >= 1, 'Piano lesson 1 should maintain its independent stars');

    // Verify stats separation
    const guitarStats = service.getInstrumentStats('guitar');
    const violinStats = service.getInstrumentStats('violin');

    assert.ok(guitarStats.completedCount >= 1);
    assert.strictEqual(violinStats.currentLesson.instrument, 'violin');
    assert.strictEqual(guitarStats.currentLesson.instrument, 'guitar');
  });
});
