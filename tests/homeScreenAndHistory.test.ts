/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { describe, it, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  getRecentlyPlayed,
  recordSongPlayed,
  getTotalPracticeMinutes,
  recordPracticeMinutes,
  RECENTLY_PLAYED_STORAGE_KEY,
  PRACTICE_MINUTES_STORAGE_KEY,
  HISTORY_UPDATED_EVENT,
} from '../src/services/recentlyPlayedService';

class MemoryStorage {
  private map = new Map<string, string>();
  getItem(key: string): string | null {
    return this.map.has(key) ? this.map.get(key)! : null;
  }
  setItem(key: string, value: string): void {
    this.map.set(key, value);
  }
  removeItem(key: string): void {
    this.map.delete(key);
  }
  clear(): void {
    this.map.clear();
  }
}

describe('VIBEX Home Screen, Brand Lock & Recently Played Persistence', () => {
  let storage: MemoryStorage;
  let dispatchedEvents: string[];

  beforeEach(() => {
    storage = new MemoryStorage();
    dispatchedEvents = [];
    (globalThis as unknown as Record<string, unknown>).window = {
      localStorage: storage,
      dispatchEvent: (ev: { type?: string }) => {
        dispatchedEvents.push(ev?.type || 'unknown');
        return true;
      },
    };
    (globalThis as unknown as Record<string, unknown>).CustomEvent = class {
      type: string;
      constructor(type: string) {
        this.type = type;
      }
    };
  });

  it('starts with zero fake listening history and zero hardcoded practice minutes', () => {
    assert.deepStrictEqual(getRecentlyPlayed(), []);
    assert.deepStrictEqual(getRecentlyPlayed(3), []);
    assert.strictEqual(getTotalPracticeMinutes(), 0);
  });

  it('persists played songs deduplicated by id, sorted most-recent-first, capped at 20, and dispatches update event', () => {
    for (let i = 1; i <= 25; i++) {
      recordSongPlayed({
        id: `song-${i}`,
        title: `Song ${i}`,
        artist: 'Composer',
        instrument: 'keyboard',
        difficulty: 'Easy',
        artworkGradient: 'linear-gradient(135deg, #F4607B 0%, #F99E85 100%)',
        artworkEmoji: '🎹',
        playedAt: new Date(1700000000000 + i * 1000).toISOString(),
      });
    }

    const allStored = getRecentlyPlayed();
    assert.strictEqual(allStored.length, 20, 'Should cap stored recently played songs at 20');
    assert.strictEqual(allStored[0].id, 'song-25');

    // Re-playing an older song deduplicates and moves it to the top
    recordSongPlayed({
      id: 'song-10',
      title: 'Song 10',
      artist: 'Composer',
      instrument: 'keyboard',
      difficulty: 'Easy',
      artworkGradient: 'linear-gradient(135deg, #F4607B 0%, #F99E85 100%)',
      artworkEmoji: '🎹',
      playedAt: new Date(1700000099000).toISOString(),
    });

    const top3 = getRecentlyPlayed(3);
    assert.strictEqual(top3.length, 3);
    assert.strictEqual(top3[0].id, 'song-10');
    assert.strictEqual(top3[1].id, 'song-25');
    assert.strictEqual(top3[2].id, 'song-24');
    assert.ok(storage.getItem(RECENTLY_PLAYED_STORAGE_KEY));
    assert.ok(dispatchedEvents.includes(HISTORY_UPDATED_EVENT));
  });

  it('persists genuine recorded practice minutes and ignores invalid values', () => {
    assert.strictEqual(recordPracticeMinutes(0), 0);
    assert.strictEqual(recordPracticeMinutes(-5), 0);
    assert.strictEqual(recordPracticeMinutes(12), 12);
    assert.strictEqual(recordPracticeMinutes(8), 20);
    assert.strictEqual(getTotalPracticeMinutes(), 20);
    assert.strictEqual(storage.getItem(PRACTICE_MINUTES_STORAGE_KEY), '20');
  });

  it('locks official brand logo, Vibe/Echo hero cutouts, unified 5-icon nav, and 4-section Home without instrument picker', () => {
    const root = process.cwd();
    const indexHtml = fs.readFileSync(path.join(root, 'index.html'), 'utf-8');
    const brandLogo = fs.readFileSync(path.join(root, 'src/components/common/BrandLogo.tsx'), 'utf-8');
    const mentorHero = fs.readFileSync(path.join(root, 'src/components/home/MentorHero.tsx'), 'utf-8');
    const homeView = fs.readFileSync(path.join(root, 'src/views/HomeView.tsx'), 'utf-8');
    const respNav = fs.readFileSync(path.join(root, 'src/components/layout/ResponsiveNavigation.tsx'), 'utf-8');
    const navbar = fs.readFileSync(path.join(root, 'src/components/layout/Navbar.tsx'), 'utf-8');
    const bottomNav = fs.readFileSync(path.join(root, 'src/components/layout/BottomNav.tsx'), 'utf-8');

    assert.ok(indexHtml.includes('/assets/brand/vibex-logo.png'), 'Favicon must use official vibex-logo.png');
    assert.ok(brandLogo.includes('/assets/brand/vibex-logo.png'), 'BrandLogo must render locked PNG');
    assert.ok(!brandLogo.includes('lucide-react'), 'BrandLogo must not substitute Lucide icons');

    assert.ok(mentorHero.includes('/assets/characters/vibe-hero-cutout.png'), 'MentorHero must render Vibe cutout');
    assert.ok(mentorHero.includes('/assets/characters/echo-hero-cutout.png'), 'MentorHero must render Echo cutout');

    for (const navFile of [respNav, navbar, bottomNav]) {
      for (const iconName of ['Home', 'MapPinned', 'Music', 'Disc3', 'User']) {
        assert.ok(navFile.includes(iconName), `Navigation file must use unified Lucide icon ${iconName}`);
      }
      assert.ok(!navFile.includes('BookOpen'), 'Navigation file must not use BookOpen for Map');
    }

    assert.ok(homeView.includes('MentorHero'), 'HomeView must render MentorHero');
    assert.ok(homeView.includes('ContinueJourneyCard'), 'HomeView must render ContinueJourneyCard');
    assert.ok(homeView.includes('ProgressSummary'), 'HomeView must render ProgressSummary');
    assert.ok(homeView.includes('RecentlyPlayed'), 'HomeView must render RecentlyPlayed');
    assert.ok(!homeView.includes('Choose an Instrument'), 'HomeView must NOT render an instrument-selection grid');
  });

  it('implements all 8 reusable Home components, full-bleed sky hero -> #F4EAF9 lower surface, 5-item laptop sidebar without Achievements, edge-to-edge 100dvh Map, and direct RecentlyPlayed audio', () => {
    const root = process.cwd();
    const requiredFiles = [
      'src/components/common/VIBEXLogo.tsx',
      'src/components/home/VIBEXHeader.tsx',
      'src/components/home/ProgressMetricCard.tsx',
      'src/components/home/MentorHero.tsx',
      'src/components/home/ContinueJourneyCard.tsx',
      'src/components/home/ProgressSummary.tsx',
      'src/components/home/RecentlyPlayed.tsx',
      'src/components/layout/ResponsiveNavigation.tsx',
      'src/views/AchievementsView.tsx',
    ];
    for (const relPath of requiredFiles) {
      assert.ok(fs.existsSync(path.join(root, relPath)), `Missing required component: ${relPath}`);
    }

    const vibexLogo = fs.readFileSync(path.join(root, 'src/components/common/VIBEXLogo.tsx'), 'utf-8');
    const mentorHero = fs.readFileSync(path.join(root, 'src/components/home/MentorHero.tsx'), 'utf-8');
    const homeView = fs.readFileSync(path.join(root, 'src/views/HomeView.tsx'), 'utf-8');
    const appTsx = fs.readFileSync(path.join(root, 'src/App.tsx'), 'utf-8');
    const respNav = fs.readFileSync(path.join(root, 'src/components/layout/ResponsiveNavigation.tsx'), 'utf-8');
    const worldExplorer = fs.readFileSync(path.join(root, 'src/components/worlds/VibexUnityWorldExplorer.tsx'), 'utf-8');
    const progressSummary = fs.readFileSync(path.join(root, 'src/components/home/ProgressSummary.tsx'), 'utf-8');
    const recentlyPlayed = fs.readFileSync(path.join(root, 'src/components/home/RecentlyPlayed.tsx'), 'utf-8');

    assert.ok(vibexLogo.includes('/assets/brand/vibex-logo.png'), 'VIBEXLogo must use locked PNG');
    assert.ok(mentorHero.includes('#594EAD') && mentorHero.includes('#F2BBD9') && mentorHero.includes('#F4EAF9'), 'MentorHero must blend fantasy sky into #F4EAF9');
    assert.ok(homeView.includes('#F4EAF9') && homeView.includes('#FCECF5'), 'HomeView must use bright pale lavender-blush lower surface');
    assert.ok(appTsx.includes("currentTab === 'home'") && appTsx.includes('px-0 py-0'), 'App.tsx must allow full-bleed Home hero without outer padding');
    assert.ok(appTsx.includes("currentTab === 'achievements'") && appTsx.includes('AchievementsView'), 'App.tsx must preserve AchievementsView route');
    assert.ok(!respNav.includes('Trophy') && !respNav.includes("label: 'Achievements'"), 'Laptop sidebar must NOT include Achievements nav item');
    assert.ok(worldExplorer.includes('h-[100dvh]') && !worldExplorer.includes('h-[calc(100dvh-64px)]'), 'Map explorer must fill 100dvh edge-to-edge without 64px lavender footer band');
    assert.ok(progressSummary.includes('ProgressMetricCard'), 'ProgressSummary must use reusable ProgressMetricCard');
    assert.ok(recentlyPlayed.includes('VibexAudioEngine'), 'RecentlyPlayed must support direct Web Audio playback via VibexAudioEngine');
  });
});
