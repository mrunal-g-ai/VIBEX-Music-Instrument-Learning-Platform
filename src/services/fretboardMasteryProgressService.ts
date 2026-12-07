/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Guitar-Only Fretboard Mastery Persistence Service
 *
 * Tracks honest learner progress strictly for Guitar (`instrumentSlug = 'guitar'`):
 * - Completed lessons (`fb_lesson_01`..`fb_lesson_10`)
 * - Individual exercise & knowledge check results
 * - Correct note identifications & total real attempts
 * - Cumulative practice duration in seconds
 * - Active / resume lesson pointer (1..10)
 * - Daily 10-minute routine history keyed by ISO date (`YYYY-MM-DD`)
 *
 * Never fabricates accuracy, completion, or timer statistics.
 */

import {
  fetchGuitarFretboardProgress,
  getAuthToken,
  GuitarFretboardDailyEntryDto,
  GuitarFretboardExerciseDto,
  GuitarFretboardProgressDto,
  logPracticeSession,
  saveGuitarFretboardProgress,
} from './vibexApiClient';

const STORAGE_KEY_PREFIX = 'vibex_guitar_fretboard_mastery_v1';

function resolveScopedStorageKey(): string {
  if (typeof window === 'undefined') return STORAGE_KEY_PREFIX;
  try {
    const rawUser = localStorage.getItem('vibex_auth_user');
    if (rawUser) {
      const parsed = JSON.parse(rawUser);
      if (parsed && typeof parsed.email === 'string' && parsed.email.trim()) {
        return `${STORAGE_KEY_PREFIX}:${parsed.email.trim().toLowerCase()}`;
      }
    }
  } catch {
    // Fallback cleanly to default scoped key
  }
  return STORAGE_KEY_PREFIX;
}

export function getTodayDateKey(): string {
  return new Date().toISOString().slice(0, 10);
}

export function createInitialFretboardProgress(): GuitarFretboardProgressDto {
  return {
    instrumentSlug: 'guitar',
    currentLesson: 1,
    completedLessons: [],
    exerciseResults: {},
    correctNoteIdentifications: 0,
    totalNoteAttempts: 0,
    practiceDurationSeconds: 0,
    dailyHistory: {},
  };
}

export function loadLocalFretboardProgress(): GuitarFretboardProgressDto {
  const initial = createInitialFretboardProgress();
  if (typeof window === 'undefined') return initial;
  try {
    const key = resolveScopedStorageKey();
    const raw = localStorage.getItem(key);
    if (!raw) return initial;
    const parsed = JSON.parse(raw) as Partial<GuitarFretboardProgressDto>;
    return {
      instrumentSlug: 'guitar',
      currentLesson: Math.max(1, Math.min(10, Number(parsed.currentLesson ?? 1))),
      completedLessons: Array.isArray(parsed.completedLessons)
        ? Array.from(new Set(parsed.completedLessons.map(String)))
        : [],
      exerciseResults:
        parsed.exerciseResults && typeof parsed.exerciseResults === 'object'
          ? parsed.exerciseResults
          : {},
      correctNoteIdentifications: Math.max(0, Number(parsed.correctNoteIdentifications ?? 0)),
      totalNoteAttempts: Math.max(0, Number(parsed.totalNoteAttempts ?? 0)),
      practiceDurationSeconds: Math.max(0, Number(parsed.practiceDurationSeconds ?? 0)),
      dailyHistory:
        parsed.dailyHistory && typeof parsed.dailyHistory === 'object'
          ? parsed.dailyHistory
          : {},
      updatedAt: parsed.updatedAt,
    };
  } catch {
    return initial;
  }
}

export function saveLocalFretboardProgress(state: GuitarFretboardProgressDto): void {
  if (typeof window === 'undefined') return;
  try {
    const key = resolveScopedStorageKey();
    localStorage.setItem(
      key,
      JSON.stringify({
        ...state,
        instrumentSlug: 'guitar',
        updatedAt: new Date().toISOString(),
      })
    );
  } catch {
    // Ignore quota errors cleanly
  }
}

export function mergeFretboardProgress(
  local: GuitarFretboardProgressDto,
  remote: GuitarFretboardProgressDto
): GuitarFretboardProgressDto {
  const completedLessons = Array.from(
    new Set([...local.completedLessons, ...remote.completedLessons])
  );
  const exerciseResults: Record<string, GuitarFretboardExerciseDto> = {
    ...local.exerciseResults,
  };
  for (const [exId, rVal] of Object.entries(remote.exerciseResults || {})) {
    const lVal = exerciseResults[exId];
    if (!lVal) {
      exerciseResults[exId] = rVal;
    } else {
      exerciseResults[exId] = {
        completed: Boolean(lVal.completed || rVal.completed),
        attempts: Math.max(lVal.attempts || 0, rVal.attempts || 0),
        correctCount: Math.max(lVal.correctCount || 0, rVal.correctCount || 0),
        knowledgeCheckPassed: Boolean(
          lVal.knowledgeCheckPassed || rVal.knowledgeCheckPassed
        ),
        lastPracticedAt: lVal.lastPracticedAt || rVal.lastPracticedAt,
      };
    }
  }

  const dailyHistory: Record<string, GuitarFretboardDailyEntryDto> = {
    ...local.dailyHistory,
  };
  for (const [day, rDay] of Object.entries(remote.dailyHistory || {})) {
    const lDay = dailyHistory[day];
    if (!lDay) {
      dailyHistory[day] = rDay;
    } else {
      dailyHistory[day] = {
        seconds: Math.max(lDay.seconds || 0, rDay.seconds || 0),
        blocksCompleted: Array.from(
          new Set([...(lDay.blocksCompleted || []), ...(rDay.blocksCompleted || [])])
        ),
        correctNotes: Math.max(lDay.correctNotes || 0, rDay.correctNotes || 0),
        exercisesCompleted: Math.max(
          lDay.exercisesCompleted || 0,
          rDay.exercisesCompleted || 0
        ),
      };
    }
  }

  return {
    instrumentSlug: 'guitar',
    currentLesson: Math.max(
      1,
      Math.min(10, Math.max(local.currentLesson || 1, remote.currentLesson || 1))
    ),
    completedLessons,
    exerciseResults,
    correctNoteIdentifications: Math.max(
      local.correctNoteIdentifications || 0,
      remote.correctNoteIdentifications || 0
    ),
    totalNoteAttempts: Math.max(
      local.totalNoteAttempts || 0,
      remote.totalNoteAttempts || 0
    ),
    practiceDurationSeconds: Math.max(
      local.practiceDurationSeconds || 0,
      remote.practiceDurationSeconds || 0
    ),
    dailyHistory,
    updatedAt: new Date().toISOString(),
  };
}

export async function syncLoadFretboardProgress(): Promise<GuitarFretboardProgressDto> {
  const local = loadLocalFretboardProgress();
  if (!getAuthToken()) return local;
  const res = await fetchGuitarFretboardProgress();
  if (!res.ok || !res.data) return local;
  const merged = mergeFretboardProgress(local, res.data);
  saveLocalFretboardProgress(merged);
  return merged;
}

export async function persistFretboardProgress(
  nextState: GuitarFretboardProgressDto
): Promise<GuitarFretboardProgressDto> {
  const stamped: GuitarFretboardProgressDto = {
    ...nextState,
    instrumentSlug: 'guitar',
    updatedAt: new Date().toISOString(),
  };
  saveLocalFretboardProgress(stamped);
  if (getAuthToken()) {
    await saveGuitarFretboardProgress(stamped);
  }
  return stamped;
}

export async function logFretboardPracticeActivity(params: {
  exerciseName: string;
  durationSeconds: number;
  notesPlayed: number;
  accuracyScore: number;
}): Promise<void> {
  if (params.durationSeconds <= 0 && params.notesPlayed <= 0) return;
  await logPracticeSession({
    instrument: 'guitar',
    mode: 'Fretboard Mastery',
    exerciseName: params.exerciseName,
    category: 'Fretboard Mastery',
    bpm: 80,
    durationSeconds: Math.max(1, Math.round(params.durationSeconds)),
    accuracyScore: Math.max(0, Math.min(100, Math.round(params.accuracyScore))),
    notesPlayed: Math.max(0, params.notesPlayed),
    cleanRepetitions: Math.max(0, params.notesPlayed),
  });
}
