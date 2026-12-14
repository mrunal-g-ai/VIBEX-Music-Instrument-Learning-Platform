/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Clean Interactive Music Classroom Lesson Shell
 *
 * Layout:
 * 1. Top navigation (Back to Map, Instrument & Lesson #, compact progress, XP)
 * 2. Integrated Mentor + Lesson Title & 1-sentence intro (no heavy card)
 * 3. Spacious Learning & Interactive Practice Area (Learn / See it / Try it yourself)
 * 4. Bottom navigation (Previous, compact progress dots, Next, completion status)
 *
 * Zero Warm-up, Watch & Listen, Play with Me, Mini Challenge, or quiz clutter.
 */

import React from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Mic,
} from 'lucide-react';
import { InstrumentType } from '../../types/vibex';

interface AdventureLessonShellProps {
  instrument: InstrumentType;
  lessonNumber: number;
  totalLessons: number;
  lessonTitle: string;
  lessonIntro: string;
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
  children,
}) => {
  const isEcho = instrument === 'violin' || instrument === 'bansuri';
  const mentorName = isEcho ? 'Echo' : 'Vibe';
  const mentorImg = isEcho ? '/assets/mentors/echo.png' : '/assets/mentors/vibe.png';
  const instLabel = INSTRUMENT_LABELS[instrument];
  const dotCount = Math.min(totalLessons, 10);

  return (
    <div
      data-testid="adventure-lesson-shell"
      className="w-full min-h-[calc(100dvh-64px)] bg-gradient-to-b from-[#EDE6FA] via-[#E8E0F5] to-[#DFD4F2] text-[#594EAD] px-3 sm:px-6 py-4 pb-20 flex flex-col justify-between gap-4"
    >
      {/* 1. Top Navigation */}
      <header className="w-full max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          data-testid="adventure-back-to-map"
          onClick={onBackToMap}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-white/90 border border-[#D6C9EE] text-[#594EAD] text-xs font-bold shadow-sm hover:bg-white cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Map</span>
        </button>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-[#594EAD] text-white text-xs font-extrabold">
            {instLabel} · Lesson {lessonNumber}/{totalLessons}
          </span>
          {typeof xpReward === 'number' && (
            <span className="px-2.5 py-1 rounded-full bg-white/90 border border-[#D6C9EE] text-[#594EAD] text-xs font-extrabold">
              +{xpReward} XP
            </span>
          )}
          {micActive && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#78C681] text-white text-xs font-bold">
              <Mic className="w-3 h-3" /> Mic On
            </span>
          )}
        </div>
      </header>

      {/* 2. Integrated Mentor + Lesson Title & Short Intro */}
      <div className="w-full max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 px-1">
        <div className="flex items-center gap-3.5 min-w-0">
          <img
            src={mentorImg}
            alt={mentorName}
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover border-2 border-white shadow-[0_6px_16px_rgba(89,78,173,0.22)] bg-white shrink-0"
          />
          <div className="min-w-0">
            <h1 className="text-xl sm:text-2xl font-black text-[#231B4D] leading-tight truncate">
              {lessonTitle}
            </h1>
            <p className="text-xs sm:text-sm font-medium text-[#594EAD]/85 mt-0.5">
              {lessonIntro}
            </p>
          </div>
        </div>

        {/* Unobtrusive Side Feedback Message */}
        {aiFeedbackMessage && (
          <div
            data-testid="adventure-ai-feedback"
            className={`px-3.5 py-2 rounded-2xl text-xs font-bold flex items-center gap-2 shadow-sm shrink-0 transition-all ${
              aiFeedbackTone === 'success'
                ? 'bg-[#78C681] text-white'
                : aiFeedbackTone === 'correction'
                ? 'bg-[#F4607B] text-white'
                : 'bg-white/90 text-[#594EAD] border border-[#D6C9EE]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{aiFeedbackMessage}</span>
          </div>
        )}
      </div>

      {/* 3. Spacious Learning & Interactive Practice Area */}
      <main className="w-full max-w-6xl mx-auto flex-1 flex flex-col gap-4">{children}</main>

      {/* 4. Bottom Navigation (Previous, Progress Dots, Next, Completion) */}
      <footer className="w-full max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#594EAD]/15">
        <button
          type="button"
          data-testid="lesson-prev-btn"
          disabled={!onPrevLesson || lessonNumber <= 1}
          onClick={onPrevLesson}
          className="inline-flex items-center gap-1 px-4 py-2 rounded-2xl bg-white/90 border border-[#D6C9EE] text-[#594EAD] text-xs font-bold disabled:opacity-40 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous</span>
        </button>

        {/* Compact Progress Dots */}
        <div className="flex items-center gap-1.5" aria-label="Lesson progress">
          {Array.from({ length: dotCount }).map((_, idx) => {
            const active = idx + 1 === ((lessonNumber - 1) % dotCount) + 1;
            const passed = idx + 1 < ((lessonNumber - 1) % dotCount) + 1;
            return (
              <span
                key={idx}
                className={`h-2 rounded-full transition-all ${
                  active
                    ? 'w-6 bg-[#F4607B]'
                    : passed
                    ? 'w-2 bg-[#78C681]'
                    : 'w-2 bg-[#594EAD]/25'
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
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-[#78C681] text-white text-xs font-extrabold shadow-sm cursor-pointer"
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
            className="inline-flex items-center gap-1 px-4 py-2 rounded-2xl bg-[#594EAD] text-white text-xs font-bold disabled:opacity-40 cursor-pointer"
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </footer>
    </div>
  );
};
