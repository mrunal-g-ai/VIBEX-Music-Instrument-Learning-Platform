/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  PianoLessonId,
  PianoLessonStatus,
  PianoUserProgress,
  PianoWorldId,
} from '../types/pianoKingdom';
import {
  PIANO_KINGDOM_LESSONS,
  PIANO_KINGDOM_WORLDS,
  getAllPianoKingdomLessons,
} from '../data/pianoKingdomCurriculum';

const STORAGE_KEY = 'vibex_piano_kingdom_progress_v1';

export class PianoProgressService {
  private static instance: PianoProgressService;
  private progress: PianoUserProgress;

  private constructor() {
    this.progress = this.loadFromStorage();
  }

  public static getInstance(): PianoProgressService {
    if (!PianoProgressService.instance) {
      PianoProgressService.instance = new PianoProgressService();
    }
    return PianoProgressService.instance;
  }

  private getDefaultProgress(): PianoUserProgress {
    return {
      completedLessons: {},
      learnCompleted: {},
      totalXp: 0,
      streakDays: 7,
      currentLessonId: 'pk_01',
      earnedBadges: [
        {
          id: 'badge_piano_starter',
          name: 'Keyboard Traveler',
          icon: '🎹',
          unlockedAt: new Date().toISOString(),
        },
      ],
      lastPracticeDate: new Date().toISOString().split('T')[0],
    };
  }

  private loadFromStorage(): PianoUserProgress {
    try {
      if (typeof window === 'undefined') return this.getDefaultProgress();
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return this.getDefaultProgress();
      const parsed = JSON.parse(raw);
      return {
        ...this.getDefaultProgress(),
        ...parsed,
      };
    } catch {
      return this.getDefaultProgress();
    }
  }

  private saveToStorage(): void {
    try {
      if (typeof window === 'undefined') return;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.progress));
    } catch (e) {
      console.error('Failed to save Piano Kingdom progress to localStorage:', e);
    }
  }

  public getLessonStatus(lessonId: PianoLessonId): PianoLessonStatus {
    // If completed
    if (this.progress.completedLessons[lessonId]) {
      return 'completed';
    }

    // First lesson is always unlocked
    if (lessonId === 'pk_01') {
      return this.progress.learnCompleted['pk_01'] ? 'in_progress' : 'unlocked';
    }

    // Find previous lesson
    const all = getAllPianoKingdomLessons();
    const idx = all.findIndex((l) => l.id === lessonId);
    if (idx <= 0) return 'unlocked';

    const prevLesson = all[idx - 1];
    // Unlocked if previous lesson is completed
    if (this.progress.completedLessons[prevLesson.id]) {
      return this.progress.learnCompleted[lessonId] ? 'in_progress' : 'unlocked';
    }

    return 'locked';
  }

  public isLessonUnlocked(lessonId: PianoLessonId): boolean {
    const status = this.getLessonStatus(lessonId);
    return status !== 'locked';
  }

  public markLearnCompleted(lessonId: PianoLessonId): void {
    if (!this.progress.learnCompleted[lessonId]) {
      this.progress.learnCompleted[lessonId] = true;
      this.progress.totalXp += 15; // Small bonus for studying theory
      this.saveToStorage();
    }
  }

  public recordPracticeAttempt(
    lessonId: PianoLessonId,
    accuracy: number,
    correctNotes: number,
    totalNotes: number,
    durationSeconds: number
  ): {
    stars: number;
    xpAwarded: number;
    isNewCompletion: boolean;
    unlockedNextLessonId?: PianoLessonId;
    unlockedBadge?: string;
  } {
    const lesson = PIANO_KINGDOM_LESSONS[lessonId];
    if (!lesson) {
      return { stars: 0, xpAwarded: 0, isNewCompletion: false };
    }

    // Calculate stars:
    // 1 star >= passingAccuracy (default 70%)
    // 2 stars >= 85%
    // 3 stars >= 95%
    let stars = 0;
    if (accuracy >= 95) stars = 3;
    else if (accuracy >= 85) stars = 2;
    else if (accuracy >= lesson.practiceSpec.passingAccuracy) stars = 1;

    let xpAwarded = 0;
    let isNewCompletion = false;
    let unlockedNextLessonId: PianoLessonId | undefined;
    let unlockedBadge: string | undefined;

    // Check if passed minimum requirement
    if (stars >= 1) {
      const existing = this.progress.completedLessons[lessonId];
      if (!existing) {
        isNewCompletion = true;
        xpAwarded = lesson.xpReward;
        this.progress.totalXp += xpAwarded;

        this.progress.completedLessons[lessonId] = {
          stars,
          bestAccuracy: accuracy,
          completedAt: new Date().toISOString(),
          attempts: 1,
        };

        // Determine next lesson
        const all = getAllPianoKingdomLessons();
        const currIdx = all.findIndex((l) => l.id === lessonId);
        if (currIdx >= 0 && currIdx < all.length - 1) {
          unlockedNextLessonId = all[currIdx + 1].id;
          this.progress.currentLessonId = unlockedNextLessonId;
        }

        // Check for world boss badges
        if (lesson.isBoss) {
          const badgeMap: Record<string, { id: string; name: string; icon: string }> = {
            pk_04: { id: 'badge_garden', name: 'Piano Garden Explorer', icon: '🌸' },
            pk_08: { id: 'badge_forest', name: 'Finger Forest Virtuoso', icon: '🌲' },
            pk_12: { id: 'badge_mountains', name: 'Melody Mountain Reader', icon: '🏔️' },
            pk_16: { id: 'badge_river', name: 'Rhythm River Rhythmist', icon: '🌊' },
            pk_20: { id: 'badge_meadows', name: 'Melody Meadow Singer', icon: '🌾' },
            pk_24: { id: 'badge_castle', name: 'Grand Piano Kingdom Master', icon: '👑' },
          };

          const badge = badgeMap[lessonId];
          if (badge && !this.progress.earnedBadges.some((b) => b.id === badge.id)) {
            this.progress.earnedBadges.push({
              ...badge,
              unlockedAt: new Date().toISOString(),
            });
            unlockedBadge = badge.name;
          }
        }
      } else {
        // Already completed - update best stars & accuracy
        const prevStars = existing.stars;
        existing.attempts += 1;
        if (accuracy > existing.bestAccuracy) {
          existing.bestAccuracy = accuracy;
        }
        if (stars > prevStars) {
          const starDiff = stars - prevStars;
          const extraXp = starDiff * 25;
          xpAwarded = extraXp;
          this.progress.totalXp += extraXp;
          existing.stars = stars;
        }
      }
    }

    this.saveToStorage();

    return {
      stars,
      xpAwarded,
      isNewCompletion,
      unlockedNextLessonId,
      unlockedBadge,
    };
  }

  public getLessonProgress(lessonId: PianoLessonId) {
    return this.progress.completedLessons[lessonId];
  }

  public getLessonStars(lessonId: PianoLessonId): number {
    return this.progress.completedLessons[lessonId]?.stars || 0;
  }

  public getWorldProgress(worldId: PianoWorldId): {
    completedCount: number;
    totalCount: number;
    percentage: number;
    starsEarned: number;
    totalPossibleStars: number;
    isCompleted: boolean;
  } {
    const world = PIANO_KINGDOM_WORLDS.find((w) => w.id === worldId);
    if (!world) {
      return {
        completedCount: 0,
        totalCount: 0,
        percentage: 0,
        starsEarned: 0,
        totalPossibleStars: 0,
        isCompleted: false,
      };
    }

    const totalCount = world.lessonIds.length;
    let completedCount = 0;
    let starsEarned = 0;

    for (const lid of world.lessonIds) {
      const c = this.progress.completedLessons[lid];
      if (c && c.stars >= 1) {
        completedCount++;
        starsEarned += c.stars;
      }
    }

    const percentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

    return {
      completedCount,
      totalCount,
      percentage,
      starsEarned,
      totalPossibleStars: totalCount * 3,
      isCompleted: completedCount === totalCount,
    };
  }

  public getGlobalStats(): {
    totalCompleted: number;
    totalLessons: number;
    percentage: number;
    totalStars: number;
    maxStars: number;
    totalXp: number;
    streakDays: number;
    earnedBadgesCount: number;
  } {
    const all = getAllPianoKingdomLessons();
    const totalLessons = all.length;
    let totalCompleted = 0;
    let totalStars = 0;

    for (const l of all) {
      const c = this.progress.completedLessons[l.id];
      if (c && c.stars >= 1) {
        totalCompleted++;
        totalStars += c.stars;
      }
    }

    return {
      totalCompleted,
      totalLessons,
      percentage: totalLessons > 0 ? Math.round((totalCompleted / totalLessons) * 100) : 0,
      totalStars,
      maxStars: totalLessons * 3,
      totalXp: this.progress.totalXp,
      streakDays: this.progress.streakDays,
      earnedBadgesCount: this.progress.earnedBadges.length,
    };
  }

  public getOverallStats() {
    const stats = this.getGlobalStats();
    return {
      ...stats,
      totalPossibleStars: stats.maxStars,
    };
  }

  public getUserProgress(): PianoUserProgress {
    return { ...this.progress };
  }

  public getEarnedBadges() {
    return this.progress.earnedBadges;
  }

  public resetProgress(): void {
    this.progress = this.getDefaultProgress();
    this.saveToStorage();
  }
}
