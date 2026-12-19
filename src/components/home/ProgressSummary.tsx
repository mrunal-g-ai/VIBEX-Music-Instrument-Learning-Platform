/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Flame, Clock, CheckCircle2 } from 'lucide-react';
import { ProgressMetricCard } from './ProgressMetricCard';

export interface ProgressSummaryProps {
  streakDays: number;
  practiceMinutes: number;
  overallPercent: number;
  completedLessons: number;
}

export const ProgressSummary: React.FC<ProgressSummaryProps> = ({
  streakDays,
  practiceMinutes,
  overallPercent,
  completedLessons,
}) => {
  const safeStreak = Math.max(0, Math.round(streakDays));
  const safeMinutes = Math.max(0, Math.round(practiceMinutes));
  const safePercent = Math.max(0, Math.min(100, Math.round(overallPercent)));
  const safeLessons = Math.max(0, Math.round(completedLessons));

  // Circular progress ring math for Laptop/Desktop (xl+)
  const ringSize = 114;
  const strokeWidth = 11;
  const radius = (ringSize - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (safePercent / 100) * circumference;

  return (
    <section aria-label="Your progress" className="h-full">
      {/* ─── MOBILE & TABLET (< xl): Plum Purple Heading + 3 Official Brand Metric Tiles ─── */}
      <div className="xl:hidden">
        <h2 className="text-[16px] sm:text-[18px] font-black text-[#594EAD] tracking-tight mb-2.5 sm:mb-3 px-0.5">
          Your Progress
        </h2>

        <div className="grid grid-cols-3 gap-2.5 sm:gap-3.5 md:gap-4">
          <ProgressMetricCard
            variant="streak"
            value={safeStreak}
            label="Day Streak"
          />
          <ProgressMetricCard
            variant="minutes"
            value={safeMinutes}
            label="Practice Minutes"
            compactLabel="Minutes"
          />
          <ProgressMetricCard
            variant="progress"
            value={`${safePercent}%`}
            label="Overall Progress"
            compactLabel="Overall"
          />
        </div>
      </div>

      {/* ─── LAPTOP & DESKTOP (xl+): Soft White Card with Plum Purple Overall Ring ─── */}
      <div
        className="hidden xl:flex h-full bg-white/95 rounded-[28px] border border-[#594EAD]/12 p-6 flex-col justify-between gap-4"
        style={{
          boxShadow:
            '0 12px 28px rgba(89, 78, 173, 0.10), 0 2px 6px rgba(89, 78, 173, 0.05), inset 0 1px 0 rgba(255, 255, 255, 0.95)',
        }}
      >
        <h2 className="text-xl font-black tracking-tight text-[#594EAD]">
          Your Progress
        </h2>

        <div className="flex items-center gap-5">
          {/* Left: SVG Circular Progress Donut Ring — Overall Progress in Plum Purple (#594EAD) */}
          <div className="relative shrink-0 w-[114px] h-[114px] flex items-center justify-center">
            <svg
              width={ringSize}
              height={ringSize}
              viewBox={`0 0 ${ringSize} ${ringSize}`}
              className="-rotate-90"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="vibexProgressRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#594EAD" />
                  <stop offset="100%" stopColor="#5A9AD6" />
                </linearGradient>
              </defs>
              <circle
                cx={ringSize / 2}
                cy={ringSize / 2}
                r={radius}
                fill="none"
                stroke="rgba(89, 78, 173, 0.14)"
                strokeWidth={strokeWidth}
              />
              <circle
                cx={ringSize / 2}
                cy={ringSize / 2}
                r={radius}
                fill="none"
                stroke="url(#vibexProgressRingGrad)"
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                className="transition-all duration-500"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-2xl font-black text-[#594EAD] leading-none tabular-nums">
                {safePercent}%
              </span>
              <span className="text-[11px] font-bold text-[#6B6396] mt-1">
                Overall
              </span>
            </div>
          </div>

          {/* Right: 3 Crisp Semantic Metric Rows (Dusty Red Streak, Blue Lagoon Minutes, Spring Green Lessons) */}
          <div className="flex-1 min-w-0 flex flex-col gap-2.5">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-[#F4607B]/12 flex items-center justify-center shrink-0">
                <Flame className="w-4 h-4 text-[#F4607B]" strokeWidth={2.5} />
              </span>
              <div className="min-w-0 flex items-baseline gap-1.5">
                <span className="text-[15px] font-black text-[#594EAD] tabular-nums">
                  {safeStreak}
                </span>
                <span className="text-xs font-bold text-[#6B6396] truncate">
                  Day Streak
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-[#5A9AD6]/14 flex items-center justify-center shrink-0">
                <Clock className="w-4 h-4 text-[#5A9AD6]" strokeWidth={2.5} />
              </span>
              <div className="min-w-0 flex items-baseline gap-1.5">
                <span className="text-[15px] font-black text-[#594EAD] tabular-nums">
                  {safeMinutes}
                </span>
                <span className="text-xs font-bold text-[#6B6396] truncate">
                  Minutes
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-[#78C681]/16 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-4 h-4 text-[#78C681]" strokeWidth={2.5} />
              </span>
              <div className="min-w-0 flex items-baseline gap-1.5">
                <span className="text-[15px] font-black text-[#594EAD] tabular-nums">
                  {safeLessons}
                </span>
                <span className="text-xs font-bold text-[#6B6396] truncate">
                  Lessons Done
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
