/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { InstrumentType } from './vibex';

export type KingdomId =
  | 'piano_kingdom'
  | 'guitar_grove'
  | 'violin_valley'
  | 'bansuri_bay';

export type KingdomMentor = 'vibe' | 'echo';

export interface KingdomPalette {
  primary: string;
  secondary: string;
  accent: string;
  dark: string;
  light: string;
  highlight: string;
  pathColor: string;
  streamColor: string;
  groundColors: [string, string, string];
  officialHexes: Record<string, string>;
}

export interface KingdomRegion {
  regionNumber: number; // 1 to 6
  id: string;
  name: string;
  subtitle: string;
  description: string;
  icon: string;
  accentColor: string;
  bossTitle: string;
  bossSkill: string;
  targetY: number; // For smooth auto-scroll jump
  lessonIds: string[];
}

export interface KingdomLesson {
  id: string; // e.g. 'pk_01', 'gg_01', 'vv_01', 'bb_01'
  instrument: InstrumentType;
  kingdomId: KingdomId;
  lessonNumber: number; // 1 to 24
  regionNumber: number; // 1 to 6
  regionName: string;
  title: string;
  subtitle: string;
  durationMinutes: number;
  xpReward: number;
  isBoss: boolean;
  bossTitle?: string;
  isFinalPerformance?: boolean;
  concept: string;
  mentorDialogue: string;
  practiceTarget: string;
  targetBpm: number;
  passingAccuracy: number;
}

export interface KingdomNodeCoord {
  x: number;
  y: number;
  isSpecial?: boolean; // in water, bridge, mountain chasm, etc.
  isBoss?: boolean;
  landmarkNear?: string;
}

export interface MusicalKingdomConfig {
  id: KingdomId;
  instrument: InstrumentType;
  name: string;
  tagline: string;
  subtitle: string;
  mentor: KingdomMentor;
  mentorName: string;
  mentorTitle: string;
  palette: KingdomPalette;
  regions: KingdomRegion[];
  lessons: KingdomLesson[];
  nodeCoordinates: Record<number, KingdomNodeCoord>;
  nodeStyle: {
    shape: 'piano_key' | 'fretboard_pick' | 'violin_fhole' | 'bamboo_swara';
    accentBorder: string;
    numberColor: string;
    decorSymbol: string;
  };
}

export interface KingdomProgressState {
  completedLessons: Record<
    string,
    {
      stars: number; // 1, 2, or 3
      bestAccuracy: number;
      completedAt: string;
      attempts: number;
    }
  >;
  inProgressLessons?: Record<string, boolean>;
  activeLessonId: Record<InstrumentType, string>;
  totalXp: number;
  streakDays: number;
  earnedBadges: {
    id: string;
    kingdomId: KingdomId;
    name: string;
    icon: string;
    unlockedAt: string;
  }[];
}
