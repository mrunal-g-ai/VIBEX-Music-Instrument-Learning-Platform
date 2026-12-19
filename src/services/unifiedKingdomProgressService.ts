/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { InstrumentType } from '../types/vibex';
import { KingdomLesson, KingdomProgressState } from '../types/kingdomAdventure';
import { getKingdomByInstrument, getLessonInKingdom } from '../data/kingdoms/kingdomRegistry';
import { fetchProgress } from './vibexApiClient';

const STORAGE_KEY = 'vibex_kingdom_progress_v2';
const LEGACY_PIANO_KEY = 'vibex_piano_kingdom_progress_v1';
const LEGACY_PRACTICE_MAP_KEY = 'vibex_practice_map_progress_v1';

export class UnifiedKingdomProgressService {
  private static instance: UnifiedKingdomProgressService;
  private state: KingdomProgressState;

  private constructor() {
    this.state = this.loadState();
  }

  public static getInstance(): UnifiedKingdomProgressService {
    if (!UnifiedKingdomProgressService.instance) {
      UnifiedKingdomProgressService.instance = new UnifiedKingdomProgressService();
    }
    return UnifiedKingdomProgressService.instance;
  }

  private getDefaultState(): KingdomProgressState {
    return {
      completedLessons: {},
      inProgressLessons: {},
      activeLessonId: {
        keyboard: 'pk_01',
        guitar: 'gg_01',
        violin: 'vv_01',
        bansuri: 'bb_01',
      },
      totalXp: 0,
      streakDays: 1,
      earnedBadges: [],
    };
  }

  private loadState(): KingdomProgressState {
    if (typeof window === 'undefined') return this.getDefaultState();

    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          ...this.getDefaultState(),
          ...parsed,
          completedLessons: {
            ...(parsed.completedLessons || {}),
          },
          inProgressLessons: {
            ...(parsed.inProgressLessons || {}),
          },
          activeLessonId: {
            ...this.getDefaultState().activeLessonId,
            ...(parsed.activeLessonId || {}),
          },
        };
      }

      // Check legacy Piano Kingdom storage to import existing progress safely
      const legacyPianoRaw = localStorage.getItem(LEGACY_PIANO_KEY);
      const state = this.getDefaultState();

      if (legacyPianoRaw) {
        try {
          const legacyPiano = JSON.parse(legacyPianoRaw);
          if (legacyPiano.completedLessons) {
            state.completedLessons = {
              ...state.completedLessons,
              ...legacyPiano.completedLessons,
            };
          }
          if (legacyPiano.currentLessonId) {
            state.activeLessonId.keyboard = legacyPiano.currentLessonId;
          }
          if (legacyPiano.totalXp) {
            state.totalXp = Math.max(state.totalXp, legacyPiano.totalXp);
          }
          if (legacyPiano.streakDays) {
            state.streakDays = legacyPiano.streakDays;
          }
        } catch {
          // ignore corrupted legacy entry
        }
      }

      return state;
    } catch {
      return this.getDefaultState();
    }
  }

  private saveState(): void {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch (e) {
      console.error('Failed to save kingdom progress:', e);
    }
  }

  public markLessonStarted(instrument: InstrumentType, lessonId: string): boolean {
    if (!this.isLessonUnlocked(instrument, lessonId)) {
      return false;
    }
    if (!this.state.completedLessons[lessonId]) {
      this.state.inProgressLessons = this.state.inProgressLessons || {};
      this.state.inProgressLessons[lessonId] = true;
    }
    this.state.activeLessonId[instrument] = lessonId;
    this.saveState();
    return true;
  }

  public getLessonStatus(
    instrument: InstrumentType,
    lessonId: string
  ): 'locked' | 'unlocked' | 'in_progress' | 'completed' {
    if (this.state.completedLessons[lessonId]) {
      return 'completed';
    }

    const kingdom = getKingdomByInstrument(instrument);
    const lessonIdx = kingdom.lessons.findIndex((l) => l.id === lessonId);
    if (lessonIdx < 0) return 'locked';

    if (this.state.inProgressLessons && this.state.inProgressLessons[lessonId]) {
      return 'in_progress';
    }

    return 'unlocked';
  }

  public isLessonUnlocked(instrument: InstrumentType, lessonId: string): boolean {
    return this.getLessonStatus(instrument, lessonId) !== 'locked';
  }

  public getLessonStars(instrumentOrId: string, maybeLessonId?: string): number {
    const lessonId = maybeLessonId || instrumentOrId;
    return this.state.completedLessons[lessonId]?.stars || 0;
  }

  public getCurrentLessonNumber(instrument: InstrumentType): number {
    return this.getActiveLesson(instrument).lessonNumber;
  }

  public getLessonProgress(lessonId: string) {
    return this.state.completedLessons[lessonId];
  }

  public getActiveLessonId(instrument: InstrumentType): string {
    const kingdom = getKingdomByInstrument(instrument);
    const assigned = this.state.activeLessonId[instrument];
    if (assigned && kingdom.lessons.some((l) => l.id === assigned)) {
      return assigned;
    }
    // Find first non-completed
    const firstNonCompleted = kingdom.lessons.find(
      (l) => !this.state.completedLessons[l.id]
    );
    return firstNonCompleted ? firstNonCompleted.id : kingdom.lessons[0].id;
  }

  public getActiveLesson(instrument: InstrumentType): KingdomLesson {
    const activeId = this.getActiveLessonId(instrument);
    const kingdom = getKingdomByInstrument(instrument);
    return (
      kingdom.lessons.find((l) => l.id === activeId) || kingdom.lessons[0]
    );
  }

  public getInstrumentStats(instrument: InstrumentType): {
    totalStars: number;
    totalPossibleStars: number;
    completedCount: number;
    totalCount: number;
    progressPercent: number;
    totalXp: number;
    streakDays: number;
    currentLesson: KingdomLesson;
    bossBadges: { id: string; title: string }[];
  } {
    const kingdom = getKingdomByInstrument(instrument);
    let totalStars = 0;
    let completedCount = 0;

    kingdom.lessons.forEach((l) => {
      const entry = this.state.completedLessons[l.id];
      if (entry) {
        completedCount++;
        totalStars += entry.stars;
      }
    });

    const totalCount = kingdom.lessons.length;
    const totalPossibleStars = totalCount * 3;
    const progressPercent =
      totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
    const currentLesson = this.getActiveLesson(instrument);
    const bossBadges = kingdom.lessons
      .filter((l) => l.isBoss && this.state.completedLessons[l.id])
      .map((l) => ({ id: `badge_${l.id}`, title: l.bossTitle || l.title }));

    return {
      totalStars,
      totalPossibleStars,
      completedCount,
      totalCount,
      progressPercent,
      totalXp: this.state.totalXp,
      streakDays: this.state.streakDays,
      currentLesson,
      bossBadges,
    };
  }

  public recordLessonCompletion(
    instrument: InstrumentType,
    lessonId: string,
    accuracy: number,
    baseXp: number = 50
  ): {
    stars: number;
    xpAwarded: number;
    isNewCompletion: boolean;
    unlockedNextLessonId?: string;
  } {
    let stars = 1;
    if (accuracy >= 95) stars = 3;
    else if (accuracy >= 85) stars = 2;

    const existing = this.state.completedLessons[lessonId];
    let isNewCompletion = false;
    let xpAwarded = 0;
    let unlockedNextLessonId: string | undefined;

    if (this.state.inProgressLessons && this.state.inProgressLessons[lessonId]) {
      delete this.state.inProgressLessons[lessonId];
    }

    if (!existing) {
      isNewCompletion = true;
      xpAwarded = baseXp + stars * 20;
      this.state.totalXp += xpAwarded;
      this.state.completedLessons[lessonId] = {
        stars,
        bestAccuracy: accuracy,
        completedAt: new Date().toISOString(),
        attempts: 1,
      };

      // Determine next lesson
      const kingdom = getKingdomByInstrument(instrument);
      const currIdx = kingdom.lessons.findIndex((l) => l.id === lessonId);
      if (currIdx >= 0 && currIdx < kingdom.lessons.length - 1) {
        unlockedNextLessonId = kingdom.lessons[currIdx + 1].id;
        this.state.activeLessonId[instrument] = unlockedNextLessonId;
      }

      // Persist final Violin Valley performance achievement badge when Lesson 40 is completed
      if (instrument === 'violin' && lessonId === 'vv_40') {
        this.state.earnedBadges = this.state.earnedBadges || [];
        if (!this.state.earnedBadges.some((b) => b.id === 'violin-performance-master')) {
          this.state.earnedBadges.push({
            id: 'violin-performance-master',
            kingdomId: 'violin_valley',
            name: 'VIBEX – VIOLIN PERFORMANCE MASTER',
            icon: '🏆',
            unlockedAt: new Date().toISOString(),
          });
        }
      }
    } else {
      existing.attempts += 1;
      if (accuracy > existing.bestAccuracy) {
        existing.bestAccuracy = accuracy;
      }
      if (stars > existing.stars) {
        const starDiff = stars - existing.stars;
        xpAwarded = starDiff * 25;
        this.state.totalXp += xpAwarded;
        existing.stars = stars;
      }
    }

    this.saveState();
    return {
      stars,
      xpAwarded,
      isNewCompletion,
      unlockedNextLessonId,
    };
  }

  /**
   * Merge persisted backend lesson records into local kingdom state when authenticated.
   */
  public async syncFromBackend(): Promise<boolean> {
    if (typeof window === 'undefined') return false;
    try {
      const res = await fetchProgress();
      if (!res.ok || !Array.isArray(res.data) || res.data.length === 0) {
        return false;
      }
      let changed = false;
      for (const rec of res.data) {
        const resolvedId = String(
          (rec as { lesson_slug?: string }).lesson_slug || rec.lesson_id || ''
        );
        if (!resolvedId) continue;
        if (rec.status === 'in_progress' && !this.state.completedLessons[resolvedId]) {
          this.state.inProgressLessons = this.state.inProgressLessons || {};
          if (!this.state.inProgressLessons[resolvedId]) {
            this.state.inProgressLessons[resolvedId] = true;
            changed = true;
          }
          continue;
        }
        if (rec.status !== 'completed') continue;
        const existing = this.state.completedLessons[resolvedId];
        if (!existing) {
          this.state.completedLessons[resolvedId] = {
            stars: rec.stars || 3,
            bestAccuracy: rec.accuracy ?? 95,
            completedAt: rec.completed_at || new Date().toISOString(),
            attempts: 1,
          };
          if (typeof rec.xp_earned === 'number' && rec.xp_earned > 0) {
            this.state.totalXp += rec.xp_earned;
          }
          if (resolvedId === 'vv_40') {
            this.state.earnedBadges = this.state.earnedBadges || [];
            if (!this.state.earnedBadges.some((b) => b.id === 'violin-performance-master')) {
              this.state.earnedBadges.push({
                id: 'violin-performance-master',
                kingdomId: 'violin_valley',
                name: 'VIBEX – VIOLIN PERFORMANCE MASTER',
                icon: '🏆',
                unlockedAt: new Date().toISOString(),
              });
            }
          }
          changed = true;
        }
      }
      if (changed) {
        this.saveState();
        window.dispatchEvent(new Event('vibex:progress-updated'));
      }
      return changed;
    } catch {
      return false;
    }
  }
}
