/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Persistent client-side storage and curated raga palettes for
 * Bansuri Bay Stage 7 (Professional Artist & Creative Mastery, Lessons 71–80).
 */

import { BANSURI_SWARA_STEPS, BansuriSwaraStep } from '../data/bansuriBeginnerLessons';

export type CreativeRagaKey =
  | 'Yaman'
  | 'Bhoopali'
  | 'Desh'
  | 'Bhairavi'
  | 'Shahana'
  | 'Shankara'
  | 'Tilak Kamod';

export type CreativeTaalKey = 'Teentaal (16)' | 'Dadra (6)' | 'Keherwa (8)';

export interface BansuriCompositionRecord {
  id: string;
  title: string;
  raga: CreativeRagaKey;
  taal: CreativeTaalKey;
  sthayi: string[];
  antara: string[];
  createdAt: string;
}

export interface BansuriRecordingRecord {
  id: string;
  title: string;
  raga: string;
  sourceLesson: 75 | 76;
  durationSec: number;
  trimStartSec: number;
  gain: number;
  audioDataUrl?: string;
  createdAt: string;
}

export interface BansuriPortfolioState {
  artistName: string;
  artistBio: string;
  programmeTitle: string;
  programmeNotes: string;
  recitalItems: Array<{
    id: string;
    raga: string;
    description: string;
  }>;
}

const COMPOSITIONS_KEY = 'vibex_bansuri_compositions_v1';
const RECORDINGS_KEY = 'vibex_bansuri_recordings_v1';
const PORTFOLIO_KEY = 'vibex_bansuri_portfolio_v1';

export const CREATIVE_RAGA_PALETTES: Record<CreativeRagaKey, string[]> = {
  Yaman: ['Ni', 'Re', 'Ga', 'TiMa', 'Pa', 'Dha', "Sa'"],
  Bhoopali: ['Sa', 'Re', 'Ga', 'Pa', 'Dha', "Sa'"],
  Desh: ['Sa', 'Re', 'Ma', 'Pa', 'Ni', "Sa'", 'Ni♭', 'Dha', 'Ga'],
  Bhairavi: ['Sa', 'Re♭', 'Ga♭', 'Ma', 'Pa', 'Dha♭', 'Ni♭', "Sa'"],
  Shahana: ['Sa', 'Re', 'Ga♭', 'Ma', 'Pa', 'Dha', 'Ni♭', "Sa'"],
  Shankara: ['Sa', 'Ga', 'Pa', 'Ni', 'Dha', "Sa'", 'Re'],
  'Tilak Kamod': ['Sa', 'Re', 'Ga', 'Ma', 'Pa', 'Dha', 'Ni', "Sa'"],
};

export function resolveSwarStep(swaraName: string): BansuriSwaraStep {
  if (swaraName === 'Ma♯' || swaraName === 'TiMa') {
    return BANSURI_SWARA_STEPS.TiMa;
  }
  return BANSURI_SWARA_STEPS[swaraName] || BANSURI_SWARA_STEPS.Sa;
}

export function loadBansuriCompositions(): BansuriCompositionRecord[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(COMPOSITIONS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveBansuriComposition(
  record: BansuriCompositionRecord
): BansuriCompositionRecord[] {
  const existing = loadBansuriCompositions().filter((c) => c.id !== record.id);
  const next = [record, ...existing].slice(0, 16);
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(COMPOSITIONS_KEY, JSON.stringify(next));
    } catch {
      // ignore storage quota errors
    }
  }
  return next;
}

export function loadBansuriRecordings(): BansuriRecordingRecord[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(RECORDINGS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveBansuriRecording(
  record: BansuriRecordingRecord
): BansuriRecordingRecord[] {
  const existing = loadBansuriRecordings().filter((r) => r.id !== record.id);
  const next = [record, ...existing].slice(0, 10);
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(RECORDINGS_KEY, JSON.stringify(next));
    } catch {
      // ignore storage quota errors (audio data URLs can exceed localStorage quota)
    }
  }
  return next;
}

const DEFAULT_PORTFOLIO: BansuriPortfolioState = {
  artistName: '',
  artistBio: 'Bansuri flautist exploring North Indian classical ragas, original bandish, and light folk melodies.',
  programmeTitle: 'Evening Bansuri Recital Programme',
  programmeNotes: 'Opening with contemplative alap before progressing through medium-tempo bandish, taans, and a closing folk dhun.',
  recitalItems: [
    { id: 'slot_1', raga: 'Raga Yaman', description: 'Opening Vilambit Alap & Drut Bandish' },
    { id: 'slot_2', raga: 'Raga Tilak Kamod', description: 'Lyrical Madhya-Laya Piece with Meend & Murki' },
    { id: 'slot_3', raga: 'Folk Pahadi Dhun', description: 'Closing Expressive Light Classical Melody' },
  ],
};

export function loadBansuriPortfolio(): BansuriPortfolioState {
  if (typeof window === 'undefined') return DEFAULT_PORTFOLIO;
  try {
    const raw = window.localStorage.getItem(PORTFOLIO_KEY);
    if (!raw) return DEFAULT_PORTFOLIO;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_PORTFOLIO,
      ...parsed,
      recitalItems:
        Array.isArray(parsed?.recitalItems) && parsed.recitalItems.length > 0
          ? parsed.recitalItems
          : DEFAULT_PORTFOLIO.recitalItems,
    };
  } catch {
    return DEFAULT_PORTFOLIO;
  }
}

export function saveBansuriPortfolio(state: BansuriPortfolioState): BansuriPortfolioState {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(PORTFOLIO_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }
  return state;
}
