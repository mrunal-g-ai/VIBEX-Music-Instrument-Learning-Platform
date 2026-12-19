/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Persistent Violin Valley Lesson Exercise, Pass-Test & Lesson 40 Audition Store.
 * Mirrors resume state in localStorage while syncing lesson status, XP,
 * practice history, and achievements with UnifiedKingdomProgressService & VIBEX backend.
 */

import { VIOLIN_FINAL_ACHIEVEMENT } from '../data/violinCurriculum40';

const STORAGE_KEY = 'vibex_violin_curriculum_state_v1';

export interface ViolinLessonExerciseState {
  lessonId: string;
  lastSection: 'learn' | 'practice';
  checkedExercises: [boolean, boolean, boolean, boolean];
  passTestConfirmed: boolean;
  verifiedNotesCount: number;
  updatedAt: string;
}

export interface ViolinAuditionProgrammeItem {
  id: 'scale' | 'etude' | 'concerto' | 'piece';
  category: 'Scale' | 'Etude' | 'Concerto Movement' | 'Short Performance Piece';
  title: string;
  bowingMarks: string;
  ready: boolean;
}

export interface ViolinAuditionReview {
  intonation: { score: number; note: string };
  tone: { score: number; note: string };
  rhythm: { score: number; note: string };
  stagePresence: { score: number; note: string };
}

export interface ViolinLesson40AuditionState {
  programme: ViolinAuditionProgrammeItem[];
  mockAuditionRecorded: boolean;
  mockAuditionDurationSec: number;
  review: ViolinAuditionReview;
  masterAchievementUnlockedAt: string | null;
}

export interface ViolinCurriculumPersistedState {
  lessons: Record<string, ViolinLessonExerciseState>;
  audition40: ViolinLesson40AuditionState;
}

export function getDefaultAudition40State(): ViolinLesson40AuditionState {
  return {
    programme: [
      {
        id: 'scale',
        category: 'Scale',
        title: 'Three-Octave G Major Scale & Arpeggio',
        bowingMarks: 'Slurred 4 per bow (legato), crisp detaché top',
        ready: false,
      },
      {
        id: 'etude',
        category: 'Etude',
        title: 'Kreutzer Etude No. 2 (or No. 8)',
        bowingMarks: 'Middle-bow detaché / martelé accents (>)',
        ready: false,
      },
      {
        id: 'concerto',
        category: 'Concerto Movement',
        title: 'Standard Concerto First Movement (Exposition)',
        bowingMarks: '⨅ opening forte, lyrical slurs in 2nd theme',
        ready: false,
      },
      {
        id: 'piece',
        category: 'Short Performance Piece',
        title: 'Expressive Solo Recital Piece',
        bowingMarks: 'Sul tasto pp opening, warm vibrato climax',
        ready: false,
      },
    ],
    mockAuditionRecorded: false,
    mockAuditionDurationSec: 0,
    review: {
      intonation: { score: 0, note: '' },
      tone: { score: 0, note: '' },
      rhythm: { score: 0, note: '' },
      stagePresence: { score: 0, note: '' },
    },
    masterAchievementUnlockedAt: null,
  };
}

export function getDefaultViolinLessonState(lessonId: string): ViolinLessonExerciseState {
  return {
    lessonId,
    lastSection: 'learn',
    checkedExercises: [false, false, false, false],
    passTestConfirmed: false,
    verifiedNotesCount: 0,
    updatedAt: new Date().toISOString(),
  };
}

function readRoot(): ViolinCurriculumPersistedState {
  if (typeof window === 'undefined') {
    return { lessons: {}, audition40: getDefaultAudition40State() };
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { lessons: {}, audition40: getDefaultAudition40State() };
    const parsed = JSON.parse(raw) as Partial<ViolinCurriculumPersistedState>;
    return {
      lessons: parsed.lessons || {},
      audition40: {
        ...getDefaultAudition40State(),
        ...(parsed.audition40 || {}),
        review: {
          ...getDefaultAudition40State().review,
          ...(parsed.audition40?.review || {}),
        },
        programme:
          Array.isArray(parsed.audition40?.programme) && parsed.audition40.programme.length === 4
            ? parsed.audition40.programme
            : getDefaultAudition40State().programme,
      },
    };
  } catch {
    return { lessons: {}, audition40: getDefaultAudition40State() };
  }
}

function writeRoot(state: ViolinCurriculumPersistedState): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore quota errors
  }
}

export function loadViolinLessonExerciseState(lessonId: string): ViolinLessonExerciseState {
  const root = readRoot();
  return root.lessons[lessonId] || getDefaultViolinLessonState(lessonId);
}

export function saveViolinLessonExerciseState(state: ViolinLessonExerciseState): void {
  const root = readRoot();
  root.lessons[state.lessonId] = {
    ...state,
    updatedAt: new Date().toISOString(),
  };
  writeRoot(root);
}

export function loadViolinAudition40State(): ViolinLesson40AuditionState {
  return readRoot().audition40;
}

export function saveViolinAudition40State(state: ViolinLesson40AuditionState): void {
  const root = readRoot();
  root.audition40 = state;
  writeRoot(root);
}

export function isAudition40ReadyForMasterAward(
  lessonState: ViolinLessonExerciseState,
  audition: ViolinLesson40AuditionState
): { ready: boolean; missing: string[] } {
  const missing: string[] = [];
  if (!lessonState.checkedExercises.every(Boolean)) {
    missing.push('Complete all 4 Lesson 40 core exercises');
  }
  if (
    !audition.programme.every(
      (item) => item.title.trim().length > 0 && item.bowingMarks.trim().length > 0 && item.ready
    )
  ) {
    missing.push('Prepare & mark bowings for all 4 programme items (Scale, Etude, Concerto, Piece)');
  }
  if (!audition.mockAuditionRecorded) {
    missing.push('Record or complete a mock audition run-through');
  }
  const rev = audition.review;
  if (
    rev.intonation.score < 1 ||
    rev.tone.score < 1 ||
    rev.rhythm.score < 1 ||
    rev.stagePresence.score < 1
  ) {
    missing.push('Review all 4 audition criteria: Intonation, Tone, Rhythm & Stage Presence');
  }
  return { ready: missing.length === 0, missing };
}

export function unlockViolinPerformanceMasterAchievement(): string {
  const root = readRoot();
  if (!root.audition40.masterAchievementUnlockedAt) {
    root.audition40.masterAchievementUnlockedAt = new Date().toISOString();
    writeRoot(root);
  }
  return VIOLIN_FINAL_ACHIEVEMENT.title;
}
