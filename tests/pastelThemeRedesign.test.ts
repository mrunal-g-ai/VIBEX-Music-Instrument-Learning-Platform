/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { VIBEX_BOTANICAL_PALETTE } from '../src/theme/botanicalTheme';
import { VIBEX_BRAND_PALETTE } from '../src/theme/brandPalette';
import { CHERRY_BLOSSOM_LESSON_PALETTE } from '../src/theme/cherryBlossomLessonTheme';
import { PIANO_KINGDOM_CONFIG } from '../src/data/kingdoms/pianoKingdomData';
import { GUITAR_GROVE_CONFIG } from '../src/data/kingdoms/guitarGroveData';
import { VIOLIN_VALLEY_CONFIG } from '../src/data/kingdoms/violinValleyData';
import { BANSURI_BAY_CONFIG } from '../src/data/kingdoms/bansuriBayData';

describe('VIBEX — 5-Colour Light Botanical Theme Redesign & Strict Instrument Map Protection', () => {
  it('defines all 5 exact official botanical HEX tokens in botanicalTheme.ts and index.css', () => {
    assert.strictEqual(VIBEX_BOTANICAL_PALETTE.deepPlum, '#351E28');
    assert.strictEqual(VIBEX_BOTANICAL_PALETTE.coralOrange, '#FF5C34');
    assert.strictEqual(VIBEX_BOTANICAL_PALETTE.limeGreen, '#C7D92C');
    assert.strictEqual(VIBEX_BOTANICAL_PALETTE.dustyRose, '#DB8084');
    assert.strictEqual(VIBEX_BOTANICAL_PALETTE.warmCream, '#E8D284');

    const css = fs.readFileSync(path.resolve(process.cwd(), 'src/index.css'), 'utf8');
    Object.values(VIBEX_BOTANICAL_PALETTE).forEach((hex) => {
      assert.ok(css.includes(hex), `src/index.css must define ${hex}`);
    });
  });

  it('applies the official 6-colour brand palette across Home Dashboard & Sidebar and preserves non-map theming', () => {
    const css = fs.readFileSync(path.resolve(process.cwd(), 'src/index.css'), 'utf8');
    Object.values(VIBEX_BRAND_PALETTE).forEach((hex) => {
      assert.ok(css.includes(hex), `src/index.css must define official brand token ${hex}`);
    });

    const homeBrandFiles = [
      'src/components/layout/ResponsiveNavigation.tsx',
      'src/components/layout/Navbar.tsx',
      'src/components/layout/BottomNav.tsx',
      'src/views/HomeView.tsx',
      'src/components/home/MentorHero.tsx',
      'src/components/home/ContinueJourneyCard.tsx',
      'src/components/home/ProgressSummary.tsx',
      'src/components/home/RecentlyPlayed.tsx',
      'src/views/ProfileView.tsx',
      'src/components/songs/SongsLibrary.tsx',
      'src/components/songs/SongCard.tsx',
      'src/components/practice/MinimalPianoPractice.tsx',
      'src/components/practice/MinimalViolinPractice.tsx',
    ];
    for (const rel of homeBrandFiles) {
      const src = fs.readFileSync(path.resolve(process.cwd(), rel), 'utf8');
      const usesBrand =
        src.includes('#594EAD') ||
        src.includes('#F4607B') ||
        src.includes('#F99E85') ||
        src.includes('#5A9AD6') ||
        src.includes('VIBEX_BRAND_TOKENS');
      assert.ok(usesBrand, `${rel} must use the official 6-colour VIBEX brand palette`);
    }

    // Cherry Blossom lesson palette verification across all 4 instrument lesson screens
    Object.values(CHERRY_BLOSSOM_LESSON_PALETTE).forEach((hex) => {
      assert.ok(css.includes(hex), `src/index.css must define Cherry Blossom lesson token ${hex}`);
    });
    const lessonFiles = [
      'src/components/lessons/AdventureLessonShell.tsx',
      'src/components/lessons/ViolinInteractiveLessonView.tsx',
      'src/components/lessons/PianoInteractiveLessonView.tsx',
      'src/components/lessons/GuitarConceptPanel.tsx',
      'src/components/lessons/StringInstrumentLessonView.tsx',
    ];
    for (const rel of lessonFiles) {
      const src = fs.readFileSync(path.resolve(process.cwd(), rel), 'utf8');
      const usesCherry =
        src.includes('#A382F9') ||
        src.includes('#C068BA') ||
        src.includes('#F8F1F8') ||
        src.includes('CHERRY_BLOSSOM_LESSON_TOKENS');
      assert.ok(usesCherry, `${rel} must use the Cherry Blossom lesson palette`);
    }
    const guitarConceptSrc = fs.readFileSync(
      path.resolve(process.cwd(), 'src/components/lessons/GuitarConceptPanel.tsx'),
      'utf8'
    );
    assert.ok(!guitarConceptSrc.includes('#231552') && !guitarConceptSrc.includes('#160E35'), 'GuitarConceptPanel must not retain dark violet panels');
    const masterFretboardSrc = fs.readFileSync(
      path.resolve(process.cwd(), 'src/components/instruments/MasterGuitarFretboard.tsx'),
      'utf8'
    );
    assert.ok(
      !masterFretboardSrc.includes('#231552') && !masterFretboardSrc.includes('#120A2E') && masterFretboardSrc.includes('#F8F1F8'),
      'MasterGuitarFretboard outer container must use Cherry Blossom Jasmine surface without dark violet'
    );
  });

  it('strictly preserves all 4 instrument maps and their original map themes untouched', () => {
    assert.strictEqual(PIANO_KINGDOM_CONFIG.id, 'piano_kingdom');
    assert.strictEqual(GUITAR_GROVE_CONFIG.id, 'guitar_grove');
    assert.strictEqual(VIOLIN_VALLEY_CONFIG.id, 'violin_valley');
    assert.strictEqual(BANSURI_BAY_CONFIG.id, 'bansuri_bay');

    // Original map themes remain 100% intact
    assert.strictEqual(VIOLIN_VALLEY_CONFIG.palette.officialHexes.darkIndigo, '#3A3472');
    assert.strictEqual(VIOLIN_VALLEY_CONFIG.palette.officialHexes.lavender, '#8A70C7');
    assert.strictEqual(BANSURI_BAY_CONFIG.palette.officialHexes.warmPeach, '#E7AE75');
    assert.strictEqual(GUITAR_GROVE_CONFIG.palette.officialHexes.purple, '#987FD5');
  });
});
