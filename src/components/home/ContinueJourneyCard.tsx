/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { CheckCircle2, Play } from 'lucide-react';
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
    badgeBg: 'linear-gradient(145deg, #FFE4ED 0%, #FFF2EE 100%)',
    ringColor: 'rgba(244, 96, 123, 0.24)',
  },
  guitar: {
    label: 'Guitar',
    emoji: '🎸',
    badgeBg: 'linear-gradient(145deg, #FFE9DD 0%, #FFF6DE 100%)',
    ringColor: 'rgba(249, 158, 133, 0.28)',
  },
  violin: {
    label: 'Violin',
    emoji: '🎻',
    badgeBg: 'linear-gradient(145deg, #ECE7FF 0%, #EAF4FF 100%)',
    ringColor: 'rgba(89, 78, 173, 0.22)',
  },
  bansuri: {
    label: 'Bansuri',
    emoji: '🪈',
    badgeBg: 'linear-gradient(145deg, #E3F7E7 0%, #EAF5FF 100%)',
    ringColor: 'rgba(120, 198, 129, 0.28)',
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
    <section aria-label="Continue your journey" className="h-full">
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
        className="w-full h-full bg-white/95 rounded-[26px] sm:rounded-[28px] border border-[#594EAD]/12 p-4 sm:p-5 md:p-4 lg:p-5 xl:p-6 flex flex-col justify-between gap-3 sm:gap-3.5 xl:gap-4 text-left cursor-pointer transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.995]"
        style={{
          boxShadow:
            '0 12px 28px rgba(89, 78, 173, 0.10), 0 2px 6px rgba(89, 78, 173, 0.05), inset 0 1px 0 rgba(255, 255, 255, 0.95)',
        }}
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-[17px] sm:text-lg xl:text-xl font-black tracking-tight text-[#594EAD]">
            Continue Your Journey
          </h2>
          <span
            className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-extrabold text-[#594EAD] px-2.5 py-1 rounded-full shrink-0 tabular-nums border"
            style={{
              background: 'rgba(246, 215, 129, 0.42)',
              borderColor: 'rgba(246, 215, 129, 0.85)',
            }}
          >
            {completedCount > 0 && (
              <CheckCircle2 className="w-3.5 h-3.5 text-[#78C681] shrink-0" strokeWidth={2.6} />
            )}
            <span>{completedCount}/{totalCount} lessons</span>
          </span>
        </div>

        <div className="flex items-center gap-3 sm:gap-4">
          {/* Left: Soft Instrument Artwork Badge */}
          <div
            className="w-14 h-14 sm:w-[66px] sm:h-[66px] xl:w-[74px] xl:h-[74px] rounded-[20px] xl:rounded-[22px] shrink-0 flex items-center justify-center border"
            style={{
              background: artwork.badgeBg,
              borderColor: artwork.ringColor,
              boxShadow: '0 6px 14px rgba(89, 78, 173, 0.08)',
            }}
            aria-hidden="true"
          >
            <span className="text-2xl sm:text-3xl xl:text-4xl leading-none select-none">
              {artwork.emoji}
            </span>
          </div>

          {/* Center: World Name, Lesson Title & Honest Progress Bar */}
          <div className="flex-1 min-w-0">
            <h3 className="text-[15px] sm:text-base xl:text-lg font-extrabold text-[#594EAD] truncate leading-snug">
              {kingdomName}
            </h3>
            <p className="text-xs sm:text-[13px] xl:text-sm font-semibold text-[#6B6396] truncate mt-0.5">
              {lessonSubtitle}
            </p>

            {/* Honest Progress Bar (Blue Lagoon #5A9AD6 -> Spring Green #78C681 on soft Plum track) */}
            <div className="mt-2.5 xl:mt-3 flex items-center gap-2.5">
              <div className="flex-1 h-2.5 rounded-full bg-[#594EAD]/10 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${clampedPct}%`,
                    background:
                      clampedPct >= 100
                        ? '#78C681'
                        : 'linear-gradient(90deg, #5A9AD6 0%, #78C681 100%)',
                  }}
                />
              </div>
              <span className="text-xs font-extrabold text-[#5A9AD6] tabular-nums shrink-0">
                {clampedPct}%
              </span>
            </div>
          </div>

          {/* Right: Dusty Red -> Dreamcicle Primary CTA */}
          <button
            type="button"
            aria-label={`${hasStartedOrCompleted ? 'Continue' : 'Start'} ${kingdomName} Lesson ${lessonNumber}`}
            onClick={(e) => {
              e.stopPropagation();
              onContinue();
            }}
            className="xl:hidden w-12 h-12 sm:w-[52px] sm:h-[52px] rounded-full flex items-center justify-center shrink-0 cursor-pointer transition-transform hover:scale-105 active:scale-95"
            style={{
              background: 'linear-gradient(135deg, #F4607B 0%, #F99E85 100%)',
              border: '2px solid #FFFFFF',
              boxShadow: '0 8px 18px rgba(244, 96, 123, 0.36)',
            }}
          >
            <Play
              className="w-5 h-5 sm:w-[22px] sm:h-[22px] text-white fill-white ml-0.5"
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
              border: '1.5px solid rgba(255, 255, 255, 0.65)',
              boxShadow: '0 8px 20px rgba(244, 96, 123, 0.34)',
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
