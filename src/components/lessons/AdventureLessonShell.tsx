/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Shared Music Adventure Studio Lesson Shell
 *
 * Provides the unified 6-stage vertical Lesson Journey (Warm Up -> Learn ->
 * Watch & Listen -> Play with Me -> Mini Challenge -> Lesson Recap),
 * Vibe/Echo mentor header, and compact responsive AI Coach panel.
 *
 * Strictly enforces audio-only mode for Piano (allowCamera = false).
 */

import React, { useState } from 'react';
import {
  ArrowLeft,
  Camera,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Mic,
  Sparkles,
} from 'lucide-react';
import { InstrumentType } from '../../types/vibex';

export const ADVENTURE_STAGES = [
  { id: 'warmup', label: 'Warm Up' },
  { id: 'learn', label: 'Learn' },
  { id: 'watch', label: 'Watch & Listen' },
  { id: 'play', label: 'Play with Me' },
  { id: 'challenge', label: 'Mini Challenge' },
  { id: 'recap', label: 'Lesson Recap' },
] as const;

export type AdventureStageId = (typeof ADVENTURE_STAGES)[number]['id'];

interface AdventureLessonShellProps {
  instrument: InstrumentType;
  lessonNumber: number;
  totalLessons: number;
  lessonTitle: string;
  activeStage: AdventureStageId;
  completedStages: AdventureStageId[];
  onSelectStage: (stage: AdventureStageId) => void;
  onBackToMap: () => void;
  aiFeedbackMessage: string | null;
  aiFeedbackTone: 'success' | 'correction' | 'neutral';
  aiSuggestion: string;
  micActive?: boolean;
  cameraActive?: boolean;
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
  aiFeedbackMessage,
  aiFeedbackTone,
  aiSuggestion,
  micActive = false,
  cameraActive = false,
  children,
}) => {
  const [coachOpenMobile, setCoachOpenMobile] = useState(false);

  const isEcho = instrument === 'violin' || instrument === 'bansuri';
  const mentorName = isEcho ? 'Echo' : 'Vibe';
  const mentorImg = isEcho ? '/assets/mentors/echo.png' : '/assets/mentors/vibe.png';
  const allowCamera = instrument !== 'keyboard';

  return (
    <div
      data-testid="adventure-lesson-shell"
      className="w-full min-h-[calc(100dvh-64px)] bg-[#E8E0F5] text-[#594EAD] px-3 sm:px-5 py-4 pb-24 flex flex-col gap-3.5"
    >
      {/* Top Adventure Header */}
      <div className="w-full max-w-7xl mx-auto rounded-3xl bg-gradient-to-r from-[#4A3F96] via-[#594EAD] to-[#6B5EC2] px-4 py-3 text-white shadow-[0_10px_28px_rgba(89,78,173,0.28)] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            data-testid="adventure-back-to-map"
            onClick={onBackToMap}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold border border-white/20 cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Map</span>
          </button>
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-wider text-white/75">
              Lesson {lessonNumber} of {totalLessons} · Music Adventure Studio
            </p>
            <h1 className="text-sm sm:text-base font-black truncate">{lessonTitle}</h1>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <img
            src={mentorImg}
            alt={mentorName}
            className="w-8 h-8 rounded-full object-cover border border-white/40 bg-white/15"
          />
          <span className="text-xs font-extrabold">{mentorName} Mentor</span>
        </div>
      </div>

      {/* Main 3-Region Responsive Adventure Layout */}
      <div className="w-full max-w-7xl mx-auto flex-1 grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-start">
        {/* Left: 6-Stage Vertical Lesson Journey (compact horizontal scroll on mobile/tablet, vertical on laptop) */}
        <aside
          data-testid="adventure-lesson-journey"
          className="lg:col-span-3 rounded-3xl bg-[#F5F0FC] border border-[#D6C9EE] p-3.5 shadow-[0_8px_24px_rgba(89,78,173,0.12)]"
        >
          <p className="text-xs font-black uppercase tracking-wider text-[#594EAD]/75 mb-2.5 px-1">
            Lesson Journey
          </p>
          <div className="flex lg:flex-col gap-1.5 overflow-x-auto lg:overflow-visible pb-1 lg:pb-0">
            {ADVENTURE_STAGES.map((st, idx) => {
              const isDone = completedStages.includes(st.id);
              const isActive = activeStage === st.id;
              return (
                <button
                  key={st.id}
                  type="button"
                  data-testid={`journey-stage-${st.id}`}
                  onClick={() => onSelectStage(st.id)}
                  className={`flex items-center gap-2.5 px-3 py-2 rounded-2xl text-xs font-bold transition-all shrink-0 text-left cursor-pointer border ${
                    isActive
                      ? 'bg-[#594EAD] text-white border-[#594EAD] shadow-sm'
                      : isDone
                      ? 'bg-[#78C681]/18 text-[#2D2654] border-[#78C681]/40'
                      : 'bg-white text-[#594EAD] border-[#D6C9EE] hover:bg-white/80'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black shrink-0 ${
                      isActive
                        ? 'bg-[#F4607B] text-white'
                        : isDone
                        ? 'bg-[#78C681] text-white'
                        : 'bg-[#E8E0F5] text-[#594EAD]'
                    }`}
                  >
                    {isDone ? '✓' : idx + 1}
                  </span>
                  <span className="whitespace-nowrap">{st.label}</span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Center: Prominent Interactive Instrument & Activity Stage */}
        <section className="lg:col-span-6 flex flex-col gap-3 min-w-0">{children}</section>

        {/* Right: Compact AI Coach Panel (always visible on laptop, collapsible on mobile/tablet) */}
        <aside
          data-testid="adventure-ai-coach"
          className="lg:col-span-3 rounded-3xl bg-[#F5F0FC] border border-[#D6C9EE] p-3.5 shadow-[0_8px_24px_rgba(89,78,173,0.12)] flex flex-col gap-2.5"
        >
          <button
            type="button"
            onClick={() => setCoachOpenMobile((v) => !v)}
            className="w-full flex items-center justify-between lg:cursor-default"
          >
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#F4607B]" />
              <span className="text-xs font-black uppercase tracking-wider text-[#231B4D]">
                AI Coach ({mentorName})
              </span>
            </div>
            <span className="lg:hidden text-[#594EAD]">
              {coachOpenMobile ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </span>
          </button>

          <div className={`${coachOpenMobile ? 'flex' : 'hidden'} lg:flex flex-col gap-2.5`}>
            {/* Live Sensor Badges */}
            <div className="flex flex-wrap gap-1.5 text-[11px] font-bold">
              <span
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full ${
                  micActive ? 'bg-[#78C681] text-white' : 'bg-white text-[#594EAD] border border-[#D6C9EE]'
                }`}
              >
                <Mic className="w-3 h-3" />
                {micActive ? 'Audio Active' : 'Audio Ready'}
              </span>
              {allowCamera && (
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full ${
                    cameraActive ? 'bg-[#5A9AD6] text-white' : 'bg-white text-[#594EAD] border border-[#D6C9EE]'
                  }`}
                >
                  <Camera className="w-3 h-3" />
                  {cameraActive ? 'Posture Cam On' : 'Camera Optional'}
                </span>
              )}
            </div>

            {/* Temporary Feedback Toast */}
            {aiFeedbackMessage && (
              <div
                data-testid="adventure-ai-feedback"
                className={`px-3 py-2 rounded-2xl text-xs font-bold flex items-center gap-2 ${
                  aiFeedbackTone === 'success'
                    ? 'bg-[#78C681] text-white'
                    : aiFeedbackTone === 'correction'
                    ? 'bg-[#F4607B] text-white'
                    : 'bg-white text-[#594EAD] border border-[#D6C9EE]'
                }`}
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{aiFeedbackMessage}</span>
              </div>
            )}

            {/* One Short Actionable Suggestion */}
            <div className="p-3 rounded-2xl bg-white border border-[#D6C9EE] text-xs font-medium text-[#231B4D]/85 leading-relaxed">
              <span className="font-extrabold text-[#594EAD] block mb-0.5">Next Tip:</span>
              {aiSuggestion}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
