/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Reusable Lesson-to-Song Recommendation Mapping using authoritative lesson IDs & song IDs.
 */

import { InstrumentType } from '../../types/vibex';
import { SongRecord } from '../../types/songs';
import { FALLBACK_SONG_RECORDS } from './songCatalogFallback';

export interface LessonSongRecommendation {
  instrument: InstrumentType;
  lessonId: string;
  lessonNumber: number;
  songId: string;
  songTitle: string;
  milestoneSummary: string;
}

export const BANSURI_LESSON_SONG_RECOMMENDATIONS: LessonSongRecommendation[] = [
  {
    instrument: 'bansuri',
    lessonId: 'bb_10',
    lessonNumber: 10,
    songId: 'song_twinkle_star',
    songTitle: 'Twinkle Twinkle Little Star',
    milestoneSummary: 'Uses the full Shuddha sargam and steady rhythm you just mastered.',
  },
  {
    instrument: 'bansuri',
    lessonId: 'bb_20',
    lessonNumber: 20,
    songId: 'song_tum_hi_ho',
    songTitle: 'Tum Hi Ho',
    milestoneSummary: 'Put your breath stamina, Teentaal control, and clean phrasing into a full song.',
  },
  {
    instrument: 'bansuri',
    lessonId: 'bb_30',
    lessonNumber: 30,
    songId: 'song_pal_pal_dil_ke_paas',
    songTitle: 'Pal Pal Dil Ke Paas',
    milestoneSummary: 'Apply your meend, kan, and expressive ornamentation on a lyrical classic.',
  },
  {
    instrument: 'bansuri',
    lessonId: 'bb_40',
    lessonNumber: 40,
    songId: 'song_titanic_theme',
    songTitle: 'Titanic Theme (My Heart Will Go On)',
    milestoneSummary: 'Challenge your sustained breath tone and upper-octave clarity.',
  },
  {
    instrument: 'bansuri',
    lessonId: 'bb_60',
    lessonNumber: 60,
    songId: 'song_bhajan_thumri_collection',
    songTitle: 'Bhajan, Thumri & Classical Theme Collection',
    milestoneSummary: 'Explore Bhairavi bhajan, light classical thumri ornaments, and expressive themes.',
  },
  {
    instrument: 'bansuri',
    lessonId: 'bb_80',
    lessonNumber: 80,
    songId: 'song_concert_raga_collection',
    songTitle: 'Concert Ragas & Original Compositions',
    milestoneSummary: 'Present complete concert ragas alongside your own Lesson 74 compositions.',
  },
];

export const ALL_LESSON_SONG_RECOMMENDATIONS: LessonSongRecommendation[] = [
  ...BANSURI_LESSON_SONG_RECOMMENDATIONS,
];

/**
 * Looks up a song recommendation by authoritative lessonId first, falling back to (instrument, lessonNumber).
 */
export function getLessonSongRecommendation(
  instrument: InstrumentType,
  lessonId?: string,
  lessonNumber?: number
): LessonSongRecommendation | null {
  if (lessonId) {
    const byId = ALL_LESSON_SONG_RECOMMENDATIONS.find(
      (r) => r.instrument === instrument && r.lessonId === lessonId
    );
    if (byId) return byId;
  }
  if (typeof lessonNumber === 'number') {
    const byNum = ALL_LESSON_SONG_RECOMMENDATIONS.find(
      (r) => r.instrument === instrument && r.lessonNumber === lessonNumber
    );
    if (byNum) return byNum;
  }
  return null;
}

export function getRecommendedSongRecord(songId: string): SongRecord | null {
  return (
    FALLBACK_SONG_RECORDS.find((s) => s.id === songId || s.slug === songId) || null
  );
}
