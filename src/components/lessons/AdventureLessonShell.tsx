/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Magical Fantasy Game-Inspired Lesson Shell (All 4 Instruments)
 *
 * Clean focused layout:
 * - Compact glowing header (Back to Map, VIBEX logo, Instrument + Lesson, XP, Progress, Mentor avatar)
 * - Prominent colorful decorative lesson title banner
 * - Instrument-centered glowing glass stage + compact floating side AI feedback card
 * - Zero bottom navigation clutter (auto-navigates back to Map on real completion)
 * - Audio-only Piano (never invokes camera here)
 */

import React from 'react';
import { CHERRY_BLOSSOM_LESSON_TOKENS } from '../../theme/cherryBlossomLessonTheme';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Mic,
  Sparkles,
} from 'lucide-react';
import { InstrumentType } from '../../types/vibex';

export interface AdventureLessonShellProps {
  instrument: InstrumentType;
  lessonNumber: number;
  totalLessons: number;
  lessonTitle: string;
  lessonIntro: string;
  reminderText?: string;
  xpReward?: number;
  isCompleted?: boolean;
  onBackToMap: () => void;
  onPrevLesson?: () => void;
  onNextLesson?: () => void;
  canPrev?: boolean;
  canNext?: boolean;
  aiFeedbackMessage?: string | null;
  aiFeedbackTone?: 'success' | 'correction' | 'neutral';
  micActive?: boolean;
  hideMentorAndReminder?: boolean;
  learningPanel?: React.ReactNode;
  children: React.ReactNode;
}

const INSTRUMENT_LABELS: Record<InstrumentType, string> = {
  keyboard: 'Piano',
  guitar: 'Guitar',
  violin: 'Violin',
  bansuri: 'Bansuri',
};

const FANTASY_WORLD_BG: Record<InstrumentType, string> = {
  keyboard: '/assets/maps/piano-kingdom-world.jpg',
  guitar: '/assets/maps/guitar-grove-world.jpg',
  violin: '/assets/maps/violin-valley-world.jpg',
  bansuri: '/assets/maps/bansuri-bay-world.jpg',
};

export const AdventureLessonShell: React.FC<AdventureLessonShellProps> = ({
  instrument,
  lessonNumber,
  totalLessons,
  lessonTitle,
  lessonIntro,
  xpReward,
  onBackToMap,
  onPrevLesson,
  onNextLesson,
  canPrev = false,
  canNext = false,
  aiFeedbackMessage = null,
  aiFeedbackTone = 'neutral',
  micActive = false,
  hideMentorAndReminder = false,
  learningPanel,
  children,
}) => {
  const isEcho = instrument === 'violin' || instrument === 'bansuri';
  const mentorName = isEcho ? 'Echo' : 'Vibe';
  const mentorImg = isEcho
    ? '/assets/characters/echo-portrait.png'
    : '/assets/characters/vibe-portrait.png';
  const instLabel = INSTRUMENT_LABELS[instrument];
  const worldBg = FANTASY_WORLD_BG[instrument];
  const pct = Math.round((lessonNumber / Math.max(1, totalLessons)) * 100);
  const circumference = 2 * Math.PI * 14;
  const dashOffset = circumference * (1 - pct / 100);

  const isViolinMinimal = instrument === 'violin';
  const isPianoMinimal = instrument === 'keyboard';

  if (isPianoMinimal) {
    return (
      <div
        data-testid="adventure-lesson-shell"
        className="fixed inset-0 z-[60] overflow-y-auto overflow-x-hidden w-full max-w-full min-h-[100dvh] text-[#690207] px-3 sm:px-6 lg:px-10 py-4 sm:py-6 flex flex-col gap-5"
        style={{ background: CHERRY_BLOSSOM_LESSON_TOKENS.lessonBg }}
      >
        {/* Minimal Piano Top Row: Previous | Title & Short Explanation | Next */}
        <header className="w-full max-w-[1360px] mx-auto grid grid-cols-[auto_1fr_auto] items-start sm:items-center gap-3 sm:gap-6">
          <button
            type="button"
            data-testid="piano-prev-lesson-btn"
            onClick={() => (canPrev && onPrevLesson ? onPrevLesson() : onBackToMap())}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-full bg-white/95 hover:bg-white border border-[#C484C3]/55 text-[#690207] text-xs sm:text-sm font-black shadow-[0_6px_18px_rgba(105,2,7,0.08)] cursor-pointer transition-all shrink-0"
          >
            <ArrowLeft className="w-4 h-4 text-[#690207]" />
            <span>Previous</span>
          </button>

          <div className="text-center min-w-0 px-1">
            <h1 className="text-xl sm:text-3xl font-black text-[#690207] tracking-tight leading-tight">
              {lessonTitle}
            </h1>
            <p className="mt-1 text-xs sm:text-sm font-semibold text-[#690207]/80 max-w-2xl mx-auto leading-snug">
              {lessonIntro}
            </p>
          </div>

          <button
            type="button"
            data-testid="piano-next-lesson-btn"
            disabled={!canNext || !onNextLesson}
            onClick={() => onNextLesson?.()}
            className={`inline-flex items-center gap-1.5 min-h-[40px] px-5 py-2 rounded-full text-xs sm:text-sm font-black transition-all shrink-0 ${
              !canNext || !onNextLesson
                ? 'bg-white/60 text-[#690207]/40 border border-[#C484C3]/35 cursor-not-allowed'
                : 'text-white shadow-[0_8px_22px_rgba(147,51,234,0.38)] hover:brightness-105 cursor-pointer'
            }`}
            style={
              canNext && onNextLesson
                ? { background: 'linear-gradient(135deg, #A855F7 0%, #7C3AED 100%)' }
                : undefined
            }
          >
            <span>Next</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </header>

        {/* Main Frosted Piano Learning Area */}
        <main className="w-full max-w-[1360px] mx-auto flex-1 min-w-0 flex flex-col">
          <div className="w-full min-w-0 rounded-[28px] bg-white/65 border border-white/85 shadow-[0_18px_48px_rgba(105,2,7,0.08)] backdrop-blur-md px-3.5 sm:px-7 py-6 sm:py-8 flex flex-col items-center justify-center gap-6 sm:gap-8">
            {children}
          </div>
        </main>
      </div>
    );
  }

  if (isViolinMinimal) {
    return (
      <div
        data-testid="adventure-lesson-shell"
        className="fixed inset-0 z-[60] overflow-y-auto overflow-x-hidden w-full max-w-full min-h-[100dvh] text-[#690207] px-3 sm:px-6 lg:px-8 py-3 sm:py-4 flex flex-col gap-3"
        style={{ background: CHERRY_BLOSSOM_LESSON_TOKENS.lessonBg }}
      >
        <header className="w-full max-w-6xl mx-auto flex items-center justify-between gap-2.5 pb-2.5 border-b border-[#C484C3]/40">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              data-testid="adventure-back-to-map"
              onClick={onBackToMap}
              className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-xl bg-[#F8F1F8] hover:bg-white border border-[#A382F9]/55 text-[#690207] text-xs font-extrabold shadow-sm cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#A382F9]" />
              <span className="sm:hidden">Back</span>
              <span className="hidden sm:inline">Back to Map</span>
            </button>
            <div className="min-w-0">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#7D3B62]">
                Lesson {lessonNumber} of {totalLessons}
              </div>
              <h1 className="text-sm sm:text-lg font-black text-[#690207] truncate leading-tight">
                {lessonTitle}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {micActive && (
              <span
                className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-white text-[11px] font-black shadow-sm"
                style={{ background: CHERRY_BLOSSOM_LESSON_TOKENS.primaryGradient }}
              >
                <Mic className="w-3 h-3" /> Live
              </span>
            )}
            <div className="relative w-8 h-8 flex items-center justify-center" title={`${pct}%`}>
              <svg className="w-8 h-8 -rotate-90" viewBox="0 0 36 36">
                <circle cx="18" cy="18" r="14" fill="none" stroke="rgba(196,132,195,0.32)" strokeWidth="3.5" />
                <circle
                  cx="18"
                  cy="18"
                  r="14"
                  fill="none"
                  stroke="#C068BA"
                  strokeWidth="3.5"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  strokeLinecap="round"
                />
              </svg>
              <span className="absolute text-[9px] font-black text-[#690207]">{pct}%</span>
            </div>
          </div>
        </header>

        <main className="w-full max-w-6xl mx-auto flex-1 min-w-0 flex flex-col">
          {children}
        </main>
      </div>
    );
  }

  return (
    <div
      data-testid="adventure-lesson-shell"
      className="fixed inset-0 z-[60] overflow-y-auto overflow-x-hidden w-full max-w-full min-h-[100dvh] text-[#690207] px-2.5 sm:px-5 lg:px-8 py-2.5 sm:py-4 flex flex-col gap-2.5 sm:gap-3.5"
      style={{ background: CHERRY_BLOSSOM_LESSON_TOKENS.lessonBg }}
    >
      {/* 1. Cherry Blossom Top Navigation Bar */}
      <header className="relative z-10 w-full max-w-[1400px] mx-auto rounded-2xl bg-[#F8F1F8]/95 border border-[#C484C3]/45 px-2.5 sm:px-5 py-2 flex items-center justify-between gap-2 shadow-[0_8px_22px_rgba(105,2,7,0.07)]">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            type="button"
            data-testid="adventure-back-to-map"
            onClick={onBackToMap}
            className="inline-flex items-center gap-1.5 min-h-[36px] px-2.5 sm:px-3.5 py-1.5 rounded-xl bg-white/90 hover:bg-white border border-[#A382F9]/55 text-[#690207] text-xs font-extrabold cursor-pointer shrink-0 shadow-sm"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#A382F9]" />
            <span className="sm:hidden">Back</span>
            <span className="hidden sm:inline">Back to Map</span>
          </button>
          <img
            src="/assets/brand/vibex-logo.png"
            alt="VIBEX"
            className="w-7 h-7 object-contain hidden sm:block shrink-0"
          />
          <span className="text-xs sm:text-sm lg:text-base font-black text-[#690207] truncate">
            {instLabel} · Lesson {lessonNumber} of {totalLessons}
          </span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {micActive && (
            <span
              className="inline-flex items-center gap-1 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full text-white text-[11px] font-black shadow-sm"
              style={{ background: CHERRY_BLOSSOM_LESSON_TOKENS.primaryGradient }}
            >
              <Mic className="w-3 h-3 animate-pulse" /> Live
            </span>
          )}
          {typeof xpReward === 'number' && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-[#C484C3]/22 border border-[#C068BA]/45 text-[#690207] text-[11px] sm:text-xs font-black">
              <Sparkles className="w-3 h-3 text-[#C068BA]" />+{xpReward} XP
            </span>
          )}
          {/* Circular Progress Indicator (Purple Urn Orchid #C068BA) */}
          <div className="relative w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center" title={`${pct}%`}>
            <svg className="w-8 h-8 sm:w-9 sm:h-9 -rotate-90" viewBox="0 0 36 36">
              <circle cx="18" cy="18" r="14" fill="none" stroke="rgba(196,132,195,0.32)" strokeWidth="3.5" />
              <circle
                cx="18"
                cy="18"
                r="14"
                fill="none"
                stroke="#C068BA"
                strokeWidth="3.5"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute text-[9px] font-black text-[#690207]">{pct}%</span>
          </div>
          {/* Compact Mentor Avatar in Header */}
          <img
            src={mentorImg}
            alt={mentorName}
            title={`${mentorName} — AI Music Mentor`}
            className="hidden sm:block w-8 h-8 rounded-full object-cover border-2 border-[#C068BA] bg-[#F8F1F8]"
          />
        </div>
      </header>

      {/* 2. Jasmine & Lupine Lesson Title Banner */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-1 sm:px-2 text-center">
        <div
          className="max-w-full inline-flex flex-col items-center px-4 sm:px-7 py-1.5 sm:py-2 rounded-3xl border border-[#C484C3]/45 shadow-[0_8px_20px_rgba(105,2,7,0.07)]"
          style={{ background: CHERRY_BLOSSOM_LESSON_TOKENS.secondaryGradient }}
        >
          <h1 className="text-[clamp(1.1rem,2.4vw,1.85rem)] font-black tracking-tight text-[#690207] leading-tight">
            {lessonTitle}
          </h1>
          {!hideMentorAndReminder && lessonIntro && (
            <p className="text-xs sm:text-sm lg:text-base font-semibold text-[#7D3B62] mt-0.5 max-w-3xl">
              {lessonIntro}
            </p>
          )}
        </div>
        {!hideMentorAndReminder && learningPanel && (
          <div className="mt-2 max-w-3xl mx-auto">{learningPanel}</div>
        )}
      </div>

      {/* 3. Main Instrument Centerpiece (Jasmine Surface) + Compact Side AI Feedback */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto flex-1 min-w-0 flex flex-col lg:flex-row items-stretch justify-center gap-3 pb-2">
        <div className="w-full flex-1 min-w-0 max-w-full rounded-3xl bg-[#F8F1F8]/95 border border-[#C484C3]/45 p-2.5 sm:p-5 lg:p-6 shadow-[0_12px_28px_rgba(105,2,7,0.08)] flex flex-col justify-start overflow-x-hidden">
          {children}
        </div>

        {aiFeedbackMessage && (
          <div
            data-testid="adventure-ai-feedback"
            className={`lg:w-56 shrink-0 self-center rounded-2xl px-4 py-3 border text-xs font-extrabold flex items-center gap-2 shadow-md transition-all ${
              aiFeedbackTone === 'success'
                ? 'bg-[#2E8B57] text-white border-[#247246]'
                : aiFeedbackTone === 'correction'
                ? 'bg-[#AB0F14] text-white border-[#690207]'
                : 'bg-[#F8F1F8] text-[#690207] border-[#C484C3]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{aiFeedbackMessage}</span>
          </div>
        )}
      </div>
    </div>
  );
};
