/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Magical Fantasy Game-Inspired Lesson Shell (All 4 Instruments)
 *
 * Design:
 * - Fantasy kingdom backdrop with subtle floating notes, glow particles & waterfall sheen
 * - Compact glowing purple header (Back to Map, VIBEX logo, Instrument + Lesson, XP, Progress, Mentor avatar)
 * - Prominent colorful decorative lesson title banner + short 1-line intro
 * - Instrument-centered glowing glass stage + compact floating side AI feedback card
 * - Simple bottom Previous / progress dots / Complete / Next bar
 * - Audio-only Piano (never invokes camera here)
 */

import React from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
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
  onCompleteLesson?: () => void;
  canComplete?: boolean;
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
  isCompleted = false,
  onBackToMap,
  onPrevLesson,
  onNextLesson,
  onCompleteLesson,
  canComplete = false,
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
  const dotCount = Math.min(totalLessons, 10);

  return (
    <div
      data-testid="adventure-lesson-shell"
      className="fixed inset-0 z-[60] overflow-y-auto overflow-x-hidden w-full min-h-[100dvh] bg-[#1E104E] text-white px-3 sm:px-6 py-3.5 sm:py-5 flex flex-col justify-between gap-3.5"
    >
      {/* Magical Fantasy World Atmosphere Backdrop */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <img
          src={worldBg}
          alt=""
          className="w-full h-full object-cover opacity-28 scale-105 blur-[1px]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 18% 15%, rgba(244, 96, 123, 0.24), transparent 45%), radial-gradient(circle at 82% 20%, rgba(90, 154, 214, 0.28), transparent 45%), radial-gradient(circle at 50% 85%, rgba(120, 198, 129, 0.16), transparent 50%), linear-gradient(180deg, rgba(34, 18, 92, 0.84) 0%, rgba(48, 28, 118, 0.80) 50%, rgba(24, 12, 68, 0.92) 100%)',
          }}
        />
        {/* Subtle Fantasy Shimmer & Floating Notes */}
        <span className="absolute top-[14%] left-[8%] text-2xl text-[#F6D781]/45 animate-pulse select-none">
          ♪
        </span>
        <span className="absolute top-[22%] right-[10%] text-xl text-[#38BDF8]/45 animate-bounce select-none">
          ♫
        </span>
        <span className="absolute bottom-[18%] left-[12%] text-lg text-[#F4607B]/40 animate-pulse select-none">
          ✦
        </span>
        <span className="absolute bottom-[20%] right-[14%] text-2xl text-[#A78BFA]/45 animate-pulse select-none">
          ♪
        </span>
      </div>

      {/* 1. Compact Fantasy Top Navigation Bar */}
      <header className="relative z-10 w-full max-w-6xl mx-auto rounded-2xl bg-[#271563]/85 border border-[#B79DFF]/40 backdrop-blur-md px-3 sm:px-5 py-2 flex items-center justify-between gap-2 shadow-[0_8px_28px_rgba(12,6,42,0.5)]">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            type="button"
            data-testid="adventure-back-to-map"
            onClick={onBackToMap}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-b from-white/20 to-white/10 hover:from-white/30 hover:to-white/15 border border-white/30 text-white text-xs font-extrabold shadow-sm cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Map</span>
          </button>
          <img
            src="/assets/brand/vibex-logo.png"
            alt="VIBEX"
            className="w-7 h-7 object-contain hidden sm:block shrink-0"
          />
          <span className="text-xs sm:text-sm font-black text-purple-50 truncate">
            {instLabel} · Lesson {lessonNumber} of {totalLessons}
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {micActive && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#78C681] text-white text-[11px] font-black shadow-[0_0_12px_rgba(120,198,129,0.65)]">
              <Mic className="w-3 h-3 animate-pulse" /> Live
            </span>
          )}
          {typeof xpReward === 'number' && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F6D781]/20 border border-[#F6D781]/60 text-[#F6D781] text-xs font-black shadow-[0_0_12px_rgba(246,215,129,0.25)]">
              <Sparkles className="w-3 h-3" />+{xpReward} XP
            </span>
          )}
          {/* Circular Progress Indicator */}
          <div className="relative w-9 h-9 flex items-center justify-center" title={`${pct}%`}>
            <svg className="w-9 h-9 -rotate-90" viewBox="0 0 36 36">
              <circle cx="18" cy="18" r="14" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="3.5" />
              <circle
                cx="18"
                cy="18"
                r="14"
                fill="none"
                stroke="#2DD4BF"
                strokeWidth="3.5"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute text-[9px] font-black text-white">{pct}%</span>
          </div>
          {/* Compact Mentor Avatar in Header */}
          <img
            src={mentorImg}
            alt={mentorName}
            title={`${mentorName} — AI Music Mentor`}
            className="w-8 h-8 rounded-full object-cover border-2 border-[#F6D781]/70 shadow-[0_0_14px_rgba(164,139,255,0.55)] bg-[#1D124B]"
          />
        </div>
      </header>

      {/* 2. Colorful Decorative Lesson Title Banner */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-2 text-center">
        <div className="inline-flex flex-col items-center px-5 sm:px-8 py-2 sm:py-2.5 rounded-3xl bg-gradient-to-r from-[#F4607B]/28 via-[#594EAD]/55 to-[#5A9AD6]/28 border border-[#C4B5FD]/45 backdrop-blur-md shadow-[0_8px_28px_rgba(17,8,54,0.45)]">
          <h1 className="text-xl sm:text-3xl font-black tracking-tight text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.35)]">
            {lessonTitle}
          </h1>
          {!hideMentorAndReminder && lessonIntro && (
            <p className="text-xs sm:text-sm font-semibold text-purple-100/95 mt-0.5 max-w-2xl">
              {lessonIntro}
            </p>
          )}
        </div>
        {!hideMentorAndReminder && learningPanel && (
          <div className="mt-2.5 max-w-2xl mx-auto">{learningPanel}</div>
        )}
      </div>

      {/* 3. Main Instrument Centerpiece + Compact Side Floating AI Feedback */}
      <div className="relative z-10 w-full max-w-6xl mx-auto flex-1 flex flex-col lg:flex-row items-stretch justify-center gap-3">
        <div className="flex-1 min-w-0 rounded-3xl bg-gradient-to-b from-[#2B176D]/82 to-[#1D0F4F]/88 border-2 border-[#B79DFF]/45 backdrop-blur-md p-3.5 sm:p-5 shadow-[0_18px_48px_rgba(10,5,36,0.6),inset_0_1px_0_rgba(255,255,255,0.18)] flex flex-col justify-center">
          {children}
        </div>

        {aiFeedbackMessage && (
          <div
            data-testid="adventure-ai-feedback"
            className={`lg:w-56 shrink-0 self-center rounded-2xl px-4 py-3 border-2 text-xs font-extrabold flex items-center gap-2 shadow-[0_10px_28px_rgba(0,0,0,0.4)] transition-all ${
              aiFeedbackTone === 'success'
                ? 'bg-[#78C681] text-white border-[#DCFCE7]'
                : aiFeedbackTone === 'correction'
                ? 'bg-[#F4607B] text-white border-[#FFE4E6]'
                : 'bg-[#5A9AD6] text-white border-[#DBEAFE]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{aiFeedbackMessage}</span>
          </div>
        )}
      </div>

      {/* 4. Simple Bottom Lesson Controls */}
      <footer className="relative z-10 w-full max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3 pt-1">
        <button
          type="button"
          data-testid="lesson-prev-btn"
          disabled={!onPrevLesson || lessonNumber <= 1}
          onClick={onPrevLesson}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-gradient-to-b from-white/20 to-white/10 hover:from-white/30 hover:to-white/15 border border-white/30 text-white text-xs font-extrabold disabled:opacity-35 shadow-md cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous</span>
        </button>

        <div className="flex items-center gap-1.5" aria-label="Lesson progress">
          {Array.from({ length: dotCount }).map((_, idx) => {
            const active = idx + 1 === ((lessonNumber - 1) % dotCount) + 1;
            const passed = idx + 1 < ((lessonNumber - 1) % dotCount) + 1;
            return (
              <span
                key={idx}
                className={`h-2.5 rounded-full transition-all ${
                  active
                    ? 'w-7 bg-gradient-to-r from-[#F4607B] to-[#F6D781] shadow-[0_0_10px_rgba(244,96,123,0.75)]'
                    : passed
                    ? 'w-2.5 bg-[#78C681]'
                    : 'w-2.5 bg-white/25'
                }`}
              />
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          {onCompleteLesson && (isCompleted || canComplete) && (
            <button
              type="button"
              data-testid="lesson-complete-btn"
              onClick={onCompleteLesson}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-gradient-to-b from-[#8CE095] to-[#5BB366] text-white text-xs font-black shadow-[0_6px_18px_rgba(120,198,129,0.5)] cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isCompleted ? 'Completed' : 'Complete Lesson'}</span>
            </button>
          )}
          <button
            type="button"
            data-testid="lesson-next-btn"
            disabled={!onNextLesson || lessonNumber >= totalLessons}
            onClick={onNextLesson}
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-2xl bg-gradient-to-b from-[#FF758F] to-[#E64866] hover:opacity-95 text-white text-xs font-black disabled:opacity-35 shadow-[0_6px_18px_rgba(244,96,123,0.5)] cursor-pointer"
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </footer>
    </div>
  );
};
