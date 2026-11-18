/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Play } from 'lucide-react';
import { InstrumentType } from '../../types/vibex';

export interface ContinueJourneyCardProps {
  instrument: InstrumentType;
  kingdomName: string;
  lessonNumber: number;
  lessonTitle: string;
  progressPercent: number;
  completedCount: number;
  totalCount: number;
  hasStartedOrCompleted: boolean;
  onContinue: () => void;
}

const INSTRUMENT_ARTWORK: Record<
  InstrumentType,
  {
    label: string;
    emoji: string;
    badgeBg: string;
    ringColor: string;
  }
> = {
  keyboard: {
    label: 'Piano',
    emoji: '🎹',
    badgeBg: 'linear-gradient(145deg, #FFE4EC 0%, #FFF0EC 100%)',
    ringColor: 'rgba(244, 96, 123, 0.25)',
  },
  guitar: {
    label: 'Guitar',
    emoji: '🎸',
    badgeBg: 'linear-gradient(145deg, #FFE9DD 0%, #FFF5DC 100%)',
    ringColor: 'rgba(249, 158, 133, 0.30)',
  },
  violin: {
    label: 'Violin',
    emoji: '🎻',
    badgeBg: 'linear-gradient(145deg, #ECE8FF 0%, #EBF5FF 100%)',
    ringColor: 'rgba(89, 78, 173, 0.24)',
  },
  bansuri: {
    label: 'Bansuri',
    emoji: '🪈',
    badgeBg: 'linear-gradient(145deg, #E3F7E7 0%, #EBF5FF 100%)',
    ringColor: 'rgba(120, 198, 129, 0.30)',
  },
};

export const ContinueJourneyCard: React.FC<ContinueJourneyCardProps> = ({
  instrument,
  kingdomName,
  lessonNumber,
  lessonTitle,
  progressPercent,
  completedCount,
  totalCount,
  hasStartedOrCompleted,
  onContinue,
}) => {
  const artwork = INSTRUMENT_ARTWORK[instrument] || INSTRUMENT_ARTWORK.keyboard;
  const clampedPct = Math.max(0, Math.min(100, Math.round(progressPercent)));
  const lessonSubtitle = hasStartedOrCompleted
    ? `Lesson ${lessonNumber} · ${lessonTitle}`
    : `Start Lesson ${lessonNumber} · ${lessonTitle}`;

  return (
    <section
      aria-label="Continue your journey"
      className="h-full"
    >
      <div
        role="button"
        tabIndex={0}
        onClick={onContinue}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onContinue();
          }
        }}
        className="w-full h-full bg-[#FFF9FD]/95 rounded-[28px] shadow-[0_14px_32px_rgba(56,39,117,0.18)] border border-white p-5 sm:p-6 flex flex-col justify-between gap-4 text-left cursor-pointer transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.995]"
        style={{
          boxShadow:
            '0 14px 32px rgba(56, 39, 117, 0.18), inset 0 2px 0 rgba(255, 255, 255, 0.96)',
        }}
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg sm:text-xl font-black tracking-tight text-[#2D2654]">
            Continue Your Journey
          </h2>
          <span className="text-xs font-bold text-[#625B84] bg-[#F3EFFC] px-2.5 py-1 rounded-full shrink-0">
            {completedCount}/{totalCount} lessons
          </span>
        </div>

        <div className="flex items-center gap-3.5 sm:gap-4">
          {/* Left: Pastel-tinted Instrument Artwork Badge */}
          <div
            className="w-16 h-16 sm:w-[74px] sm:h-[74px] rounded-[22px] shrink-0 flex items-center justify-center border"
            style={{
              background: artwork.badgeBg,
              borderColor: artwork.ringColor,
              boxShadow:
                '0 8px 18px rgba(89, 78, 173, 0.12), inset 0 2px 0 rgba(255, 255, 255, 0.9)',
            }}
            aria-hidden="true"
          >
            <span className="text-3xl sm:text-4xl leading-none select-none">
              {artwork.emoji}
            </span>
          </div>

          {/* Center: World Name, Lesson Title & Honest Progress Bar */}
          <div className="flex-1 min-w-0">
            <h3 className="text-base sm:text-lg font-extrabold text-[#2D2654] truncate leading-snug">
              {kingdomName}
            </h3>
            <p className="text-xs sm:text-sm font-semibold text-[#625B84] truncate mt-0.5">
              {lessonSubtitle}
            </p>

            {/* Honest Progress Bar (#F4607B Dusty Red Fill on Soft Lavender Track) */}
            <div className="mt-3 flex items-center gap-2.5">
              <div className="flex-1 h-2.5 rounded-full bg-[#EAE5F9] overflow-hidden shadow-inner">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${clampedPct}%`,
                    background: 'linear-gradient(90deg, #F4607B 0%, #F99E85 100%)',
                  }}
                />
              </div>
              <span className="text-xs font-extrabold text-[#594EAD] tabular-nums shrink-0">
                {clampedPct}%
              </span>
            </div>
          </div>

          {/* Right: Glossy Circular Play Button (< xl) & Pill CTA (xl+) */}
          <button
            type="button"
            aria-label={`${hasStartedOrCompleted ? 'Continue' : 'Start'} ${kingdomName} Lesson ${lessonNumber}`}
            onClick={(e) => {
              e.stopPropagation();
              onContinue();
            }}
            className="xl:hidden w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center shrink-0 cursor-pointer transition-transform hover:scale-105 active:scale-95"
            style={{
              background: 'linear-gradient(135deg, #F4607B 0%, #F99E85 100%)',
              border: '3px solid #FFFFFF',
              boxShadow:
                '0 8px 20px rgba(244, 96, 123, 0.44), inset 0 2px 3px rgba(255, 255, 255, 0.52)',
            }}
          >
            <Play
              className="w-5 h-5 sm:w-6 sm:h-6 text-white fill-white ml-0.5"
              strokeWidth={2.2}
            />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onContinue();
            }}
            className="hidden xl:inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-extrabold text-white shrink-0 cursor-pointer transition-all hover:-translate-y-0.5 active:translate-y-0.5"
            style={{
              background: 'linear-gradient(135deg, #F4607B 0%, #F99E85 100%)',
              border: '2px solid rgba(255, 255, 255, 0.72)',
              boxShadow:
                '0 8px 20px rgba(244, 96, 123, 0.42), inset 0 2px 3px rgba(255, 255, 255, 0.5)',
            }}
          >
            <span>{hasStartedOrCompleted ? 'Continue' : 'Start'}</span>
            <Play className="w-3.5 h-3.5 text-white fill-white" />
          </button>
        </div>
      </div>
    </section>
  );
};
