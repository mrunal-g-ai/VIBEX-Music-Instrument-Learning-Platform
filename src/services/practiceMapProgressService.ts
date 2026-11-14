/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { InstrumentType } from '../types/vibex';
import { PracticeLessonStatus, PracticeMapLesson } from '../types/practiceMapCurriculum';

const STORAGE_KEY = 'vibex_practice_map_progress_v1';

export interface LessonProgressEntry {
  lessonId: string;
  completedAt?: string;
  quizScorePercent?: number;
  practiceDurationSeconds?: number;
}

export interface PracticeMapStorageState {
  completedLessonIds: Record<string, LessonProgressEntry>;
  inProgressLessonId?: string;
  activeInstrument: InstrumentType;
  lastActiveLessonId?: Record<InstrumentType, string>;
}

export class PracticeMapProgressService {
  private static instance: PracticeMapProgressService;
  private state: PracticeMapStorageState;

  private constructor() {
    this.state = this.loadState();
  }

  public static getInstance(): PracticeMapProgressService {
    if (!PracticeMapProgressService.instance) {
      PracticeMapProgressService.instance = new PracticeMapProgressService();
    }
    return PracticeMapProgressService.instance;
  }

  private isBrowser(): boolean {
    return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
  }

  private loadState(): PracticeMapStorageState {
    const defaultState: PracticeMapStorageState = {
      completedLessonIds: {},
      activeInstrument: 'guitar',
      lastActiveLessonId: {
        guitar: 'G1.1.1',
        keyboard: 'K1.1.1',
        violin: 'V1.1.1',
        bansuri: 'B1.1.1',
      },
    };

    if (!this.isBrowser()) return defaultState;

    try {
      const serialized = window.localStorage.getItem(STORAGE_KEY);
      if (serialized) {
        const parsed = JSON.parse(serialized);
        return {
          ...defaultState,
          ...parsed,
          completedLessonIds: parsed.completedLessonIds || {},
          lastActiveLessonId: {
            ...defaultState.lastActiveLessonId,
            ...(parsed.lastActiveLessonId || {}),
          },
        };
      }
    } catch {
      // Fallback on error
    }

    return defaultState;
  }

  private saveState(): void {
    if (!this.isBrowser()) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch {
      // Ignore quota errors
    }
  }

  public isLessonCompleted(lessonId: string): boolean {
    return Boolean(this.state.completedLessonIds[lessonId]);
  }

  public getLessonProgress(lessonId: string): LessonProgressEntry | undefined {
    return this.state.completedLessonIds[lessonId];
  }

  public markLessonStarted(lessonId: string, instrument: InstrumentType): void {
    this.state.inProgressLessonId = lessonId;
    if (!this.state.lastActiveLessonId) {
      this.state.lastActiveLessonId = {
        guitar: 'G1.1.1',
        keyboard: 'K1.1.1',
        violin: 'V1.1.1',
        bansuri: 'B1.1.1',
      };
    }
    this.state.lastActiveLessonId[instrument] = lessonId;
    this.saveState();
  }

  public markLessonCompleted(
    lessonId: string,
    instrument: InstrumentType,
    quizScorePercent: number = 100,
    practiceSeconds: number = 300
  ): void {
    this.state.completedLessonIds[lessonId] = {
      lessonId,
      completedAt: new Date().toISOString(),
      quizScorePercent,
      practiceDurationSeconds: practiceSeconds,
    };
    if (this.state.inProgressLessonId === lessonId) {
      this.state.inProgressLessonId = undefined;
    }
    this.saveState();
  }

  public getLessonStatus(
    lesson: PracticeMapLesson,
    allLessonsInOrder: PracticeMapLesson[]
  ): PracticeLessonStatus {
    if (this.isLessonCompleted(lesson.id)) {
      return 'completed';
    }

    if (this.state.inProgressLessonId === lesson.id) {
      return 'in_progress';
    }

    // Check if unlocked:
    // 1. If it's the very first lesson of the instrument, it's always unlocked
    if (allLessonsInOrder.length > 0 && allLessonsInOrder[0].id === lesson.id) {
      return 'not_started';
    }

    // 2. If prerequisites are defined and not empty, check all prerequisites
    if (lesson.prerequisites && lesson.prerequisites.length > 0) {
      const allPrereqsMet = lesson.prerequisites.every((prereqId) =>
        this.isLessonCompleted(prereqId)
      );
      if (allPrereqsMet) return 'not_started';
    }

    // 3. Sequential unlock: if the immediately preceding lesson in order is completed
    const currentIndex = allLessonsInOrder.findIndex((l) => l.id === lesson.id);
    if (currentIndex > 0) {
      const previousLesson = allLessonsInOrder[currentIndex - 1];
      if (this.isLessonCompleted(previousLesson.id)) {
        return 'not_started';
      }
    }

    // 4. Default: first lesson of any chapter whose previous chapter has completed lessons
    return 'locked';
  }

  public getInstrumentStats(
    instrumentLessons: PracticeMapLesson[]
  ): { total: number; completed: number; percentage: number; nextLesson?: PracticeMapLesson } {
    const total = instrumentLessons.length;
    if (total === 0) {
      return { total: 0, completed: 0, percentage: 0 };
    }

    const completed = instrumentLessons.filter((l) => this.isLessonCompleted(l.id)).length;
    const percentage = Math.round((completed / total) * 100);

    // Find next non-completed lesson
    const nextLesson = instrumentLessons.find((l) => !this.isLessonCompleted(l.id));

    return {
      total,
      completed,
      percentage,
      nextLesson,
    };
  }

  public resetProgress(): void {
    this.state.completedLessonIds = {};
    this.state.inProgressLessonId = undefined;
    this.saveState();
  }
}
