/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { InstrumentType } from '../types/vibex';

export const RECENTLY_PLAYED_STORAGE_KEY = 'vibex_recently_played_v1';
export const PRACTICE_MINUTES_STORAGE_KEY = 'vibex_practice_minutes_v1';
export const HISTORY_UPDATED_EVENT = 'vibex:history-updated';

const MAX_RECENTLY_PLAYED_STORED = 20;

export interface RecentlyPlayedItem {
  id: string;
  title: string;
  artist: string;
  instrument: InstrumentType | string;
  difficulty: string;
  artworkGradient: string;
  artworkEmoji: string;
  playedAt: string;
}

function hasStorage(): boolean {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

function dispatchHistoryUpdated(): void {
  if (typeof window === 'undefined') return;
  try {
    window.dispatchEvent(new CustomEvent(HISTORY_UPDATED_EVENT));
  } catch {
    // ignore in restricted environments
  }
}

function readRawRecentlyPlayed(): RecentlyPlayedItem[] {
  if (!hasStorage()) return [];
  try {
    const raw = window.localStorage.getItem(RECENTLY_PLAYED_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (entry): entry is RecentlyPlayedItem =>
        Boolean(entry) &&
        typeof entry === 'object' &&
        typeof entry.id === 'string' &&
        typeof entry.title === 'string' &&
        typeof entry.playedAt === 'string'
    );
  } catch {
    return [];
  }
}

/**
 * Returns real persisted song listening history sorted most-recent-first.
 * Returns [] when the user has not played any songs yet (zero fake history).
 */
export function getRecentlyPlayed(limit?: number): RecentlyPlayedItem[] {
  const items = readRawRecentlyPlayed().sort((a, b) => {
    const timeA = Date.parse(a.playedAt) || 0;
    const timeB = Date.parse(b.playedAt) || 0;
    return timeB - timeA;
  });

  if (typeof limit === 'number' && limit >= 0) {
    return items.slice(0, limit);
  }
  return items;
}

/**
 * Persists a genuinely played song in localStorage (`vibex_recently_played_v1`),
 * deduplicated by `id`, sorted most-recent-first, capped at 20 items,
 * and dispatches `vibex:history-updated`.
 */
export function recordSongPlayed(
  item: Omit<RecentlyPlayedItem, 'playedAt'> & { playedAt?: string }
): RecentlyPlayedItem[] {
  const entry: RecentlyPlayedItem = {
    id: item.id,
    title: item.title,
    artist: item.artist || 'Traditional',
    instrument: item.instrument || 'keyboard',
    difficulty: item.difficulty || 'Easy',
    artworkGradient:
      item.artworkGradient || 'linear-gradient(135deg, #F4607B 0%, #F99E85 100%)',
    artworkEmoji: item.artworkEmoji || '🎵',
    playedAt: item.playedAt || new Date().toISOString(),
  };

  const existing = readRawRecentlyPlayed().filter((prev) => prev.id !== entry.id);
  const next = [entry, ...existing]
    .sort((a, b) => (Date.parse(b.playedAt) || 0) - (Date.parse(a.playedAt) || 0))
    .slice(0, MAX_RECENTLY_PLAYED_STORED);

  if (hasStorage()) {
    try {
      window.localStorage.setItem(RECENTLY_PLAYED_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage quota errors
    }
  }

  dispatchHistoryUpdated();
  return next;
}

/**
 * Returns genuinely recorded practice session minutes from `vibex_practice_minutes_v1`.
 * Strictly returns 0 initially (zero hardcoded demo values).
 */
export function getTotalPracticeMinutes(): number {
  if (!hasStorage()) return 0;
  try {
    const raw = window.localStorage.getItem(PRACTICE_MINUTES_STORAGE_KEY);
    if (!raw) return 0;
    const parsed = Number(raw);
    if (!Number.isFinite(parsed) || parsed < 0) return 0;
    return Math.round(parsed);
  } catch {
    return 0;
  }
}

/**
 * Adds genuine recorded practice session minutes to `vibex_practice_minutes_v1`
 * and notifies listeners via `vibex:history-updated`.
 */
export function recordPracticeMinutes(minutes: number): number {
  if (!Number.isFinite(minutes) || minutes <= 0) {
    return getTotalPracticeMinutes();
  }

  const current = getTotalPracticeMinutes();
  const nextTotal = Math.round(current + minutes);

  if (hasStorage()) {
    try {
      window.localStorage.setItem(PRACTICE_MINUTES_STORAGE_KEY, String(nextTotal));
    } catch {
      // ignore storage errors
    }
  }

  dispatchHistoryUpdated();
  return nextTotal;
}
