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
      {/* ─── MOBILE & TABLET (< xl): Bold Dark-Plum Heading + 3 Reusable Pastel Clay Tiles ─── */}
      <div className="xl:hidden">
        <h2 className="text-[16px] sm:text-[18px] font-black text-[#2D2654] tracking-tight mb-2.5 sm:mb-3 px-0.5">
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

      {/* ─── LAPTOP & DESKTOP (xl+): Creamy-White Clay Card with Circular Progress Ring ─── */}
      <div
        className="hidden xl:flex h-full bg-[#FFFDFE]/96 rounded-[28px] border border-white p-6 flex-col justify-between gap-4"
        style={{
          boxShadow:
            '0 14px 32px rgba(89, 78, 173, 0.13), 0 2px 6px rgba(89, 78, 173, 0.06), inset 0 2px 0 rgba(255, 255, 255, 1)',
        }}
      >
        <h2 className="text-xl font-black tracking-tight text-[#2D2654]">
          Your Progress
        </h2>

        <div className="flex items-center gap-5">
          {/* Left: SVG Circular Progress Donut Ring */}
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
                  <stop offset="0%" stopColor="#F4607B" />
                  <stop offset="100%" stopColor="#F99E85" />
                </linearGradient>
              </defs>
              <circle
                cx={ringSize / 2}
                cy={ringSize / 2}
                r={radius}
                fill="none"
                stroke="#ECE5FA"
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
              <span className="text-2xl font-black text-[#2D2654] leading-none tabular-nums">
                {safePercent}%
              </span>
              <span className="text-[11px] font-bold text-[#625B84] mt-1">
                Overall
              </span>
            </div>
          </div>

          {/* Right: 3 Crisp Icon Metric Rows */}
          <div className="flex-1 min-w-0 flex flex-col gap-2.5">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-[#FFF0EC] flex items-center justify-center shrink-0">
                <Flame className="w-4 h-4 text-[#F4607B]" strokeWidth={2.5} />
              </span>
              <div className="min-w-0 flex items-baseline gap-1.5">
                <span className="text-[15px] font-black text-[#2D2654] tabular-nums">
                  {safeStreak}
                </span>
                <span className="text-xs font-bold text-[#625B84] truncate">
                  Day Streak
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-[#EBF5FF] flex items-center justify-center shrink-0">
                <Clock className="w-4 h-4 text-[#5A9AD6]" strokeWidth={2.5} />
              </span>
              <div className="min-w-0 flex items-baseline gap-1.5">
                <span className="text-[15px] font-black text-[#2D2654] tabular-nums">
                  {safeMinutes}
                </span>
                <span className="text-xs font-bold text-[#625B84] truncate">
                  Minutes
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-[#ECF9EF] flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-4 h-4 text-[#58B064]" strokeWidth={2.5} />
              </span>
              <div className="min-w-0 flex items-baseline gap-1.5">
                <span className="text-[15px] font-black text-[#2D2654] tabular-nums">
                  {safeLessons}
                </span>
                <span className="text-xs font-bold text-[#625B84] truncate">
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
