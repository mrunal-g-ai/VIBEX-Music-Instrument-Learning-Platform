/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Rich Purple & Glowing Violet Lesson Shell (Strict Visual Hierarchy Match)
 *
 * - Slim purple top nav (Back, VIBEX logo, Instrument & Lesson #, XP, circular progress)
 * - Large centered lesson title + short subtitle
 * - 3-part middle row: Mentor illustration (left), Learning panel (center), Reminder panel (right)
 * - Large interactive instrument stage + compact floating feedback bubble on the right
 * - Bottom Previous / Progress Dots / Next navigation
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

interface AdventureLessonShellProps {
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

export const AdventureLessonShell: React.FC<AdventureLessonShellProps> = ({
  instrument,
  lessonNumber,
  totalLessons,
  lessonTitle,
  lessonIntro,
  reminderText = 'Keep shoulders relaxed and listen closely to each note.',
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
  const mentorImg = isEcho ? '/assets/characters/echo-portrait.png' : '/assets/characters/vibe-portrait.png';
  const instLabel = INSTRUMENT_LABELS[instrument];
  const pct = Math.round((lessonNumber / Math.max(1, totalLessons)) * 100);
  const circumference = 2 * Math.PI * 14;
  const dashOffset = circumference * (1 - pct / 100);
  const dotCount = Math.min(totalLessons, 10);

  return (
    <div
      data-testid="adventure-lesson-shell"
      className="fixed inset-0 z-[60] overflow-y-auto w-full min-h-[100dvh] bg-gradient-to-b from-[#2A1B6B] via-[#382382] to-[#1D124B] text-white px-3 sm:px-6 py-4 flex flex-col justify-between gap-4"
    >
      {/* 1. Slim Purple Top Navigation Bar */}
      <header className="w-full max-w-6xl mx-auto rounded-2xl bg-[#25165E]/85 border border-[#A48BFF]/35 backdrop-blur-md px-3.5 sm:px-5 py-2.5 flex items-center justify-between gap-3 shadow-[0_8px_24px_rgba(12,6,42,0.45)]">
        <div className="flex items-center gap-3">
          <button
            type="button"
            data-testid="adventure-back-to-map"
            onClick={onBackToMap}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Map</span>
          </button>
          <img
            src="/assets/brand/vibex-logo.png"
            alt="VIBEX"
            className="w-7 h-7 object-contain hidden sm:block"
          />
          <span className="text-xs sm:text-sm font-extrabold text-purple-100">
            {instLabel} · Lesson {lessonNumber} of {totalLessons}
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          {micActive && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#78C681] text-white text-[11px] font-bold">
              <Mic className="w-3 h-3" /> Mic
            </span>
          )}
          {typeof xpReward === 'number' && (
            <span className="px-2.5 py-1 rounded-full bg-[#F6D781]/20 border border-[#F6D781]/50 text-[#F6D781] text-xs font-extrabold">
              +{xpReward} XP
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
                stroke="#78C681"
                strokeWidth="3.5"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute text-[9px] font-black text-white">{pct}%</span>
          </div>
        </div>
      </header>

      {/* 2. Large Centered Lesson Title & Short Subtitle */}
      <div className="w-full max-w-4xl mx-auto text-center px-2">
        <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white drop-shadow-sm">
          {lessonTitle}
        </h1>
        {!hideMentorAndReminder && (
          <p className="text-xs sm:text-sm font-medium text-purple-200/90 mt-1">{lessonIntro}</p>
        )}
      </div>

      {/* 3. Mentor (Left) + Learning Panel (Center) + Reminder Panel (Right) */}
      {!hideMentorAndReminder && (
        <div className="w-full max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          {/* Left: Mentor Character Illustration */}
          <div className="md:col-span-3 flex flex-col items-center justify-center">
            <img
              src={mentorImg}
              alt={mentorName}
              className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover border-2 border-[#A48BFF]/60 shadow-[0_0_28px_rgba(164,139,255,0.45)] bg-[#25165E]"
            />
            <span className="mt-1.5 px-3 py-0.5 rounded-full bg-white/15 border border-white/25 text-[11px] font-extrabold text-purple-100">
              {mentorName}
            </span>
          </div>

          {/* Center: Learning / Concept Panel */}
          <div className="md:col-span-6 rounded-3xl bg-[#2D1C6E]/75 border border-[#A48BFF]/40 backdrop-blur-md p-4 sm:p-5 shadow-[0_12px_32px_rgba(12,6,42,0.45)]">
            {learningPanel || (
              <p className="text-sm font-semibold text-purple-100 text-center">{lessonIntro}</p>
            )}
          </div>

          {/* Right: Small Reminder Panel */}
          <div className="md:col-span-3 rounded-3xl bg-[#2D1C6E]/65 border border-[#A48BFF]/35 backdrop-blur-md p-4 shadow-[0_8px_24px_rgba(12,6,42,0.35)]">
            <div className="flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-[#F6D781] mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Reminder</span>
            </div>
            <p className="text-xs font-medium text-purple-100/90 leading-relaxed">{reminderText}</p>
          </div>
        </div>
      )}

      {/* 4. Lower-Middle: Large Interactive Instrument Panel + Compact Right Feedback Bubble */}
      <div className="w-full max-w-6xl mx-auto flex-1 flex flex-col md:flex-row items-stretch gap-3">
        <div className="flex-1 min-w-0 rounded-3xl bg-[#25165E]/80 border border-[#A48BFF]/45 backdrop-blur-md p-3.5 sm:p-5 shadow-[0_16px_42px_rgba(10,5,36,0.55)] flex flex-col justify-center">
          {children}
        </div>

        {aiFeedbackMessage && (
          <div
            data-testid="adventure-ai-feedback"
            className={`md:w-52 shrink-0 self-center rounded-2xl px-3.5 py-3 border text-xs font-bold flex items-center gap-2 shadow-lg ${
              aiFeedbackTone === 'success'
                ? 'bg-[#78C681] text-white border-white/40'
                : aiFeedbackTone === 'correction'
                ? 'bg-[#F4607B] text-white border-white/40'
                : 'bg-[#3A2585]/90 text-purple-100 border-[#A48BFF]/50'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{aiFeedbackMessage}</span>
          </div>
        )}
      </div>

      {/* 5. Bottom Previous & Next Navigation */}
      <footer className="w-full max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3 pt-1">
        <button
          type="button"
          data-testid="lesson-prev-btn"
          disabled={!onPrevLesson || lessonNumber <= 1}
          onClick={onPrevLesson}
          className="inline-flex items-center gap-1 px-4 py-2 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs font-bold disabled:opacity-35 cursor-pointer"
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
                className={`h-2 rounded-full transition-all ${
                  active ? 'w-6 bg-[#F4607B]' : passed ? 'w-2 bg-[#78C681]' : 'w-2 bg-white/25'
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
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-[#78C681] text-white text-xs font-extrabold shadow-md cursor-pointer"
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
            className="inline-flex items-center gap-1 px-4 py-2 rounded-2xl bg-[#F4607B] hover:opacity-95 text-white text-xs font-bold disabled:opacity-35 shadow-md cursor-pointer"
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </footer>
    </div>
  );
};
