/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { InstrumentType } from '../../types/vibex';
import { SongRecord } from '../../types/songs';

export interface InstrumentUiMeta {
  slug: InstrumentType;
  label: string;
  shortLabel: string;
  emoji: string;
  mentor: 'vibe' | 'echo';
  mentorName: string;
  accentHex: string;
  bgGradient: string;
  badgeClass: string;
  description: string;
}

export const INSTRUMENT_UI_META: Record<InstrumentType, InstrumentUiMeta> = {
  keyboard: {
    slug: 'keyboard',
    label: 'Piano',
    shortLabel: 'Piano',
    emoji: '🎹',
    mentor: 'vibe',
    mentorName: 'Vibe',
    accentHex: '#F26B4F',
    bgGradient: 'linear-gradient(135deg, #F26B4F 0%, #183B63 100%)',
    badgeClass: 'bg-[#F26B4F]/15 text-[#F26B4F] border-[#F26B4F]/35',
    description: 'Interactive scrolling piano roll, highlighted keyboard lanes & two-hand cues',
  },
  guitar: {
    slug: 'guitar',
    label: 'Guitar',
    shortLabel: 'Guitar',
    emoji: '🎸',
    mentor: 'vibe',
    mentorName: 'Vibe',
    accentHex: '#F26B4F',
    bgGradient: 'linear-gradient(135deg, #F26B4F 0%, #F26B4F 100%)',
    badgeClass: 'bg-[#F26B4F]/20 text-[#C94B2B] border-[#F26B4F]/45',
    description: '6-string horizontal tablature play-along, chord shapes & live strum feedback',
  },
  violin: {
    slug: 'violin',
    label: 'Violin',
    shortLabel: 'Violin',
    emoji: '🎻',
    mentor: 'echo',
    mentorName: 'Echo',
    accentHex: '#183B63',
    bgGradient: 'linear-gradient(135deg, #183B63 0%, #79C9A5 100%)',
    badgeClass: 'bg-[#183B63]/15 text-[#183B63] border-[#183B63]/35',
    description: 'Synchronized treble staff notation, G-D-A-E finger positions & bow directions',
  },
  bansuri: {
    slug: 'bansuri',
    label: 'Bansuri',
    shortLabel: 'Bansuri',
    emoji: '🪈',
    mentor: 'echo',
    mentorName: 'Echo',
    accentHex: '#79C9A5',
    bgGradient: 'linear-gradient(135deg, #79C9A5 0%, #79C9A5 100%)',
    badgeClass: 'bg-[#79C9A5]/20 text-[#2E7D3B] border-[#79C9A5]/45',
    description: '6-hole bamboo fingering diagram, Indian Sargam swaras & breath meend flow',
  },
};

export function normalizeSongDifficulty(raw?: string): 'Beginner' | 'Intermediate' | 'Advanced' {
  const val = (raw || '').toLowerCase();
  if (val.includes('begin') || val.includes('easy')) return 'Beginner';
  if (val.includes('adv') || val.includes('hard')) return 'Advanced';
  return 'Intermediate';
}

export function getDifficultyBadgeStyle(difficulty: string): {
  bg: string;
  text: string;
  label: string;
} {
  const norm = normalizeSongDifficulty(difficulty);
  if (norm === 'Beginner') {
    return { bg: 'bg-[#79C9A5]/18 border-[#79C9A5]/40', text: 'text-[#287D37]', label: 'Beginner' };
  }
  if (norm === 'Advanced') {
    return { bg: 'bg-[#F26B4F]/16 border-[#F26B4F]/35', text: 'text-[#C82847]', label: 'Advanced' };
  }
  return { bg: 'bg-[#FFF1A8]/28 border-[#FFF1A8]/60', text: 'text-[#8B5E00]', label: 'Intermediate' };
}

export function formatSongDuration(seconds?: number | null): string {
  if (!seconds || !Number.isFinite(seconds) || seconds <= 0) return '0:00';
  const total = Math.round(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function getSongGradient(slugOrTitle: string, instrument?: InstrumentType): string {
  const key = (slugOrTitle || '').toLowerCase();
  if (key.includes('tum')) return 'linear-gradient(135deg, #F26B4F 0%, #F26B4F 52%, #183B63 100%)';
  if (key.includes('river')) return 'linear-gradient(135deg, #79C9A5 0%, #F26B4F 60%, #F26B4F 100%)';
  if (key.includes('twinkle')) return 'linear-gradient(135deg, #183B63 0%, #79C9A5 65%, #FFF1A8 100%)';
  if (key.includes('yaman')) return 'linear-gradient(135deg, #79C9A5 0%, #79C9A5 60%, #183B63 100%)';
  if (instrument) return INSTRUMENT_UI_META[instrument].bgGradient;
  return 'linear-gradient(135deg, #183B63 0%, #F26B4F 100%)';
}

export function getInstrumentAvailableList(song: SongRecord): InstrumentType[] {
  if (song.availableInstruments && song.availableInstruments.length > 0) {
    return song.availableInstruments;
  }
  return [song.instrument];
}
