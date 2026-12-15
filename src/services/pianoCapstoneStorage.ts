/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Persistent Workspace State for Acoustic Piano Capstone Stage (Lessons 91–100).
 * Stores learner-authored media arrangements, music business plans, audience calendars,
 * portfolio specializations, capstone programme selections, and 1-year / 5-year visions.
 */

export const PIANO_CAPSTONE_STORAGE_KEY = 'vibex_piano_capstone_workspace_v1';

export interface BusinessBudget {
  teachingIncome: number;
  performanceIncome: number;
  accompanyingIncome: number;
  mediaIncome: number;
  maintenanceExpense: number;
  travelExpense: number;
  toolsExpense: number;
}

export interface ReleaseMonthPlan {
  month: number;
  focusType: 'Performance Clip' | 'Rehearsal Process' | 'Original Arrangement' | 'Small Local Show';
  releaseTitle: string;
  audienceNote: string;
}

export interface PianoCapstoneWorkspaceState {
  // Lesson 94 — Arranging for Media (60s scene)
  mediaSceneMood: 'Mystery' | 'Hopeful' | 'Urgent';
  mediaCueIntroNote: string;
  mediaCueBuildNote: string;
  mediaCueEndingNote: string;
  // Lesson 96 — Music Business
  budget: BusinessBudget;
  businessPlanNotes: string;
  // Lesson 97 — Building an Audience (3-month calendar)
  musicalIdentity: string;
  preferredAudience: string;
  releaseCalendar: ReleaseMonthPlan[];
  // Lesson 98 — Specialization & Portfolio Career
  primaryRole: 'Performer' | 'Accompanist' | 'Teacher' | 'Composer/Arranger' | 'Producer' | '';
  supportingRoles: string[];
  careerDevelopmentNote: string;
  // Lesson 99 — The Capstone Project
  selectedSongIds: string[];
  selectedLessonNumbers: number[];
  originalCompositionTitle: string;
  collaborativeDetails: string;
  collaborativeConfirmed: boolean;
  programmeNotes: string;
  capstoneChecklist: {
    threePeriods: boolean;
    originalWork: boolean;
    collaborativePerf: boolean;
    recordingReviewed: boolean;
    programmeNotesWritten: boolean;
  };
  // Lesson 100 — Artistic Mastery & Lifelong Growth
  artisticStrengths: string;
  growthAreas: string;
  oneYearPlan: string;
  fiveYearVision: string;
  selectedFinalPieceId: 'finale_lyrical' | 'finale_classical' | 'finale_contemporary';
}

export function getDefaultCapstoneWorkspaceState(): PianoCapstoneWorkspaceState {
  return {
    mediaSceneMood: 'Mystery',
    mediaCueIntroNote: 'Soft sparse minor-ninth motif establishing space',
    mediaCueBuildNote: 'Rising pulse and chord density toward peak',
    mediaCueEndingNote: 'Sustained tonic release at 0:54',
    budget: {
      teachingIncome: 600,
      performanceIncome: 450,
      accompanyingIncome: 250,
      mediaIncome: 150,
      maintenanceExpense: 120,
      travelExpense: 90,
      toolsExpense: 60,
    },
    businessPlanNotes: '',
    musicalIdentity: '',
    preferredAudience: '',
    releaseCalendar: [
      { month: 1, focusType: 'Performance Clip', releaseTitle: '', audienceNote: '' },
      { month: 2, focusType: 'Rehearsal Process', releaseTitle: '', audienceNote: '' },
      { month: 3, focusType: 'Small Local Show', releaseTitle: '', audienceNote: '' },
    ],
    primaryRole: '',
    supportingRoles: [],
    careerDevelopmentNote: '',
    selectedSongIds: [],
    selectedLessonNumbers: [],
    originalCompositionTitle: '',
    collaborativeDetails: '',
    collaborativeConfirmed: false,
    programmeNotes: '',
    capstoneChecklist: {
      threePeriods: false,
      originalWork: false,
      collaborativePerf: false,
      recordingReviewed: false,
      programmeNotesWritten: false,
    },
    artisticStrengths: '',
    growthAreas: '',
    oneYearPlan: '',
    fiveYearVision: '',
    selectedFinalPieceId: 'finale_lyrical',
  };
}

export function loadCapstoneWorkspaceState(): PianoCapstoneWorkspaceState {
  const defaults = getDefaultCapstoneWorkspaceState();
  if (typeof window === 'undefined' || !window.localStorage) {
    return defaults;
  }
  try {
    const raw = window.localStorage.getItem(PIANO_CAPSTONE_STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<PianoCapstoneWorkspaceState>;
    return {
      ...defaults,
      ...parsed,
      budget: { ...defaults.budget, ...(parsed.budget || {}) },
      releaseCalendar:
        Array.isArray(parsed.releaseCalendar) && parsed.releaseCalendar.length === 3
          ? parsed.releaseCalendar
          : defaults.releaseCalendar,
      supportingRoles: Array.isArray(parsed.supportingRoles) ? parsed.supportingRoles.slice(0, 2) : [],
      selectedSongIds: Array.isArray(parsed.selectedSongIds) ? parsed.selectedSongIds : [],
      selectedLessonNumbers: Array.isArray(parsed.selectedLessonNumbers) ? parsed.selectedLessonNumbers : [],
      capstoneChecklist: {
        ...defaults.capstoneChecklist,
        ...(parsed.capstoneChecklist || {}),
      },
    };
  } catch {
    return defaults;
  }
}

export function saveCapstoneWorkspaceState(next: PianoCapstoneWorkspaceState): void {
  if (typeof window === 'undefined' || !window.localStorage) {
    return;
  }
  try {
    window.localStorage.setItem(PIANO_CAPSTONE_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota issues silently
  }
}

export function computeMonthlyBudgetTotals(budget: BusinessBudget): {
  totalIncome: number;
  totalExpenses: number;
  netBalance: number;
} {
  const totalIncome =
    Math.max(0, Number(budget.teachingIncome) || 0) +
    Math.max(0, Number(budget.performanceIncome) || 0) +
    Math.max(0, Number(budget.accompanyingIncome) || 0) +
    Math.max(0, Number(budget.mediaIncome) || 0);
  const totalExpenses =
    Math.max(0, Number(budget.maintenanceExpense) || 0) +
    Math.max(0, Number(budget.travelExpense) || 0) +
    Math.max(0, Number(budget.toolsExpense) || 0);
  return {
    totalIncome,
    totalExpenses,
    netBalance: totalIncome - totalExpenses,
  };
}
