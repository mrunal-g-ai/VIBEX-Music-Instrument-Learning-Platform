/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Redesigned Sequential 5-Stage Lesson Shell
 *
 * Clean, spacious, distraction-free teaching experience:
 * - Simple top 5-stage progress indicator (Warm-up -> Learn -> Watch and Listen -> Play with Me -> Mini Challenge)
 * - Prominent Vibe/Echo mentor with a short speech bubble & expression badge
 * - Single focused central stage (zero crowded sidebars)
 */

import React from 'react';
import { ArrowLeft, CheckCircle2, Mic } from 'lucide-react';
import { InstrumentType } from '../../types/vibex';

export const ADVENTURE_STAGES = [
  { id: 'warmup', label: 'Warm-up' },
  { id: 'learn', label: 'Learn' },
  { id: 'watch', label: 'Watch and Listen' },
  { id: 'play', label: 'Play with Me' },
  { id: 'challenge', label: 'Mini Challenge' },
] as const;

export type AdventureStageId = (typeof ADVENTURE_STAGES)[number]['id'];

export type MentorExpression = 'talking' | 'pointing' | 'encouraging' | 'celebrating';

interface AdventureLessonShellProps {
  instrument: InstrumentType;
  lessonNumber: number;
  totalLessons: number;
  lessonTitle: string;
  activeStage: AdventureStageId;
  completedStages: AdventureStageId[];
  onSelectStage: (stage: AdventureStageId) => void;
  onBackToMap: () => void;
  mentorSpeech: string;
  mentorExpression?: MentorExpression;
  aiFeedbackMessage?: string | null;
  aiFeedbackTone?: 'success' | 'correction' | 'neutral';
  micActive?: boolean;
  children: React.ReactNode;
}

export const AdventureLessonShell: React.FC<AdventureLessonShellProps> = ({
  instrument,
  lessonNumber,
  totalLessons,
  lessonTitle,
  activeStage,
  completedStages,
  onSelectStage,
  onBackToMap,
  mentorSpeech,
  mentorExpression = 'talking',
  aiFeedbackMessage = null,
  aiFeedbackTone = 'neutral',
  micActive = false,
  children,
}) => {
  const isEcho = instrument === 'violin' || instrument === 'bansuri';
  const mentorName = isEcho ? 'Echo' : 'Vibe';
  const mentorImg = isEcho ? '/assets/mentors/echo.png' : '/assets/mentors/vibe.png';

  const expressionRing =
    mentorExpression === 'celebrating'
      ? 'ring-4 ring-[#78C681]'
      : mentorExpression === 'encouraging'
      ? 'ring-4 ring-[#F99E85]'
      : mentorExpression === 'pointing'
      ? 'ring-4 ring-[#5A9AD6]'
      : 'ring-4 ring-[#F6D781]';

  return (
    <div
      data-testid="adventure-lesson-shell"
      className="w-full min-h-[calc(100dvh-64px)] bg-[#F5F0FC] text-[#594EAD] px-3 sm:px-6 py-4 pb-24 flex flex-col gap-4"
    >
      {/* Top Bar + Simple 5-Stage Progress Indicator */}
      <div className="w-full max-w-5xl mx-auto flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            data-testid="adventure-back-to-map"
            onClick={onBackToMap}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-white border border-[#D6C9EE] text-[#594EAD] text-xs font-bold shadow-sm hover:bg-[#FAF7FE] cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Map</span>
          </button>

          <div className="text-center min-w-0">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#594EAD]/70">
              Lesson {lessonNumber} of {totalLessons}
            </p>
            <h1 className="text-sm sm:text-lg font-black text-[#231B4D] truncate">{lessonTitle}</h1>
          </div>

          <div className="shrink-0 flex items-center gap-1.5">
            {micActive && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#78C681] text-white text-[11px] font-bold">
                <Mic className="w-3 h-3" /> Mic On
              </span>
            )}
          </div>
        </div>

        {/* Simple Sequential 5-Stage Progress Bar */}
        <div
          data-testid="adventure-lesson-journey"
          className="flex items-center gap-1.5 overflow-x-auto pb-1"
        >
          {ADVENTURE_STAGES.map((st, idx) => {
            const isDone = completedStages.includes(st.id);
            const isActive = activeStage === st.id;
            return (
              <button
                key={st.id}
                type="button"
                data-testid={`journey-stage-${st.id}`}
                onClick={() => onSelectStage(st.id)}
                className={`flex-1 min-w-[110px] flex items-center justify-center gap-1.5 px-3 py-2 rounded-2xl text-xs font-bold transition-all cursor-pointer border ${
                  isActive
                    ? 'bg-[#594EAD] text-white border-[#594EAD] shadow-md'
                    : isDone
                    ? 'bg-[#78C681]/20 text-[#231B4D] border-[#78C681]/50'
                    : 'bg-white text-[#594EAD]/75 border-[#D6C9EE] hover:bg-white/90'
                }`}
              >
                <span
                  className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-black shrink-0 ${
                    isActive
                      ? 'bg-[#F4607B] text-white'
                      : isDone
                      ? 'bg-[#78C681] text-white'
                      : 'bg-[#E8E0F5] text-[#594EAD]'
                  }`}
                >
                  {isDone ? '✓' : idx + 1}
                </span>
                <span className="truncate">{st.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Prominent Mentor Companion + Short Speech Bubble */}
      <div className="w-full max-w-5xl mx-auto flex flex-col sm:flex-row items-center gap-3.5 bg-white/95 rounded-3xl border border-[#D6C9EE] p-3.5 sm:p-4 shadow-[0_8px_24px_rgba(89,78,173,0.10)]">
        <div className="relative shrink-0">
          <img
            src={mentorImg}
            alt={mentorName}
            data-mentor-expression={mentorExpression}
            className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover bg-[#E8E0F5] transition-all ${expressionRing}`}
          />
          <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-[#594EAD] text-white text-[10px] font-black shadow">
            {mentorName}
          </span>
        </div>

        <div className="flex-1 min-w-0 text-center sm:text-left">
          <p
            data-testid="mentor-speech-bubble"
            className="text-sm sm:text-base font-bold text-[#231B4D] leading-snug"
          >
            “{mentorSpeech}”
          </p>
        </div>

        {aiFeedbackMessage && (
          <div
            data-testid="adventure-ai-feedback"
            className={`px-3.5 py-2 rounded-2xl text-xs font-bold flex items-center gap-2 shrink-0 ${
              aiFeedbackTone === 'success'
                ? 'bg-[#78C681] text-white'
                : aiFeedbackTone === 'correction'
                ? 'bg-[#F4607B] text-white'
                : 'bg-[#E8E0F5] text-[#594EAD]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{aiFeedbackMessage}</span>
          </div>
        )}
      </div>

      {/* Spacious Central Stage (Only Current Stage Content) */}
      <main className="w-full max-w-5xl mx-auto flex-1 flex flex-col gap-4">{children}</main>
    </div>
  );
};
