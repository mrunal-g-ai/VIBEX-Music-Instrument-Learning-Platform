/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Minimal Acoustic Piano Visual Diagrams (Lessons 1, 4, 7, 11, 14, 17 only).
 * Zero capstone/progress/career banners, zero formula/reminder strips, zero text clutter.
 */

import React from 'react';
import { PianoBeginnerLesson } from '../../data/pianoBeginnerLessons';

interface PianoLessonVisualHelpersProps {
  lesson: PianoBeginnerLesson;
  activePitch: string | null;
  activeBeat: number;
  activeHand: 'RH' | 'LH' | 'BOTH';
  practicalDone?: boolean;
}

const STAFF_NOTES: Array<{ pitch: string; label: string; cy: number; hasLedger?: boolean }> = [
  { pitch: 'C4', label: 'Middle C', cy: 76, hasLedger: true },
  { pitch: 'D4', label: 'D4', cy: 69 },
  { pitch: 'E4', label: 'E4', cy: 62 },
  { pitch: 'F4', label: 'F4', cy: 55 },
  { pitch: 'G4', label: 'G4', cy: 48 },
];

export const PianoLessonVisualHelpers: React.FC<PianoLessonVisualHelpersProps> = ({
  lesson,
  activePitch,
  activeBeat,
}) => {
  if (lesson.visualFocus === 'black_key_groups') {
    return (
      <div
        data-testid="piano-visual-black-groups"
        className="flex flex-wrap items-center justify-center gap-4 px-2"
      >
        <div className="flex items-center gap-2">
          <div className="flex items-end gap-0.5 h-8 bg-[#120A30] px-1.5 pt-1 rounded-lg">
            <span className="w-3.5 h-7 rounded-b bg-[#F6D781] text-[#1E104E] text-[9px] font-black flex items-end justify-center pb-0.5">
              C
            </span>
            <span className="w-2.5 h-4 -mt-3 rounded-b bg-[#0B061D] border border-white/25" />
            <span className="w-3.5 h-7 rounded-b bg-white/90" />
            <span className="w-2.5 h-4 -mt-3 rounded-b bg-[#0B061D] border border-white/25" />
            <span className="w-3.5 h-7 rounded-b bg-white/90" />
          </div>
          <span className="text-[11px] font-extrabold text-[#FEF08A]">
            2 Black Keys → C
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-end gap-0.5 h-8 bg-[#120A30] px-1.5 pt-1 rounded-lg">
            <span className="w-3.5 h-7 rounded-b bg-[#38BDF8] text-[#082F49] text-[9px] font-black flex items-end justify-center pb-0.5">
              F
            </span>
            <span className="w-2.5 h-4 -mt-3 rounded-b bg-[#0B061D] border border-white/25" />
            <span className="w-3.5 h-7 rounded-b bg-white/90" />
            <span className="w-2.5 h-4 -mt-3 rounded-b bg-[#0B061D] border border-white/25" />
            <span className="w-3.5 h-7 rounded-b bg-white/90" />
            <span className="w-2.5 h-4 -mt-3 rounded-b bg-[#0B061D] border border-white/25" />
            <span className="w-3.5 h-7 rounded-b bg-white/90" />
          </div>
          <span className="text-[11px] font-extrabold text-[#BAE6FD]">
            3 Black Keys → F
          </span>
        </div>
      </div>
    );
  }

  if (
    lesson.visualFocus === 'note_values' ||
    lesson.visualFocus === 'tempo_pulse' ||
    lesson.visualFocus === 'downbeat_counting'
  ) {
    const testId =
      lesson.visualFocus === 'note_values'
        ? 'piano-visual-rhythm'
        : lesson.visualFocus === 'tempo_pulse'
        ? 'piano-visual-tempo-pulse'
        : 'piano-visual-downbeat';
    return (
      <div
        data-testid={testId}
        className="flex flex-wrap items-center justify-center gap-1.5 text-xs font-black"
      >
        {[1, 2, 3, 4].map((b) => (
          <span
            key={b}
            className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-black transition-all ${
              activeBeat === b
                ? 'bg-[#F6D781] text-[#1E104E] scale-110 shadow-[0_0_10px_rgba(246,215,129,0.7)]'
                : 'bg-white/10 text-purple-200'
            }`}
          >
            {b}
          </span>
        ))}
      </div>
    );
  }

  if (lesson.visualFocus === 'staff_clef') {
    return (
      <div
        data-testid="piano-visual-staff"
        className="w-full max-w-md mx-auto rounded-2xl bg-[#180E42]/70 border border-[#C4B5FD]/30 px-4 py-2 flex items-center justify-between gap-3"
      >
        <svg viewBox="0 0 260 124" className="w-56 sm:w-64 h-24 shrink-0" aria-label="Treble and Bass mini staff">
          {[20, 34, 48, 62].map((y) => (
            <line key={y} x1="22" y1={y} x2="248" y2={y} stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" />
          ))}
          <line x1="22" y1="6" x2="248" y2="6" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" />
          <text x="24" y="54" fill="#F6D781" fontSize="34" fontWeight="bold">
            𝄞
          </text>

          {[94, 108].map((y) => (
            <line key={y} x1="22" y1={y} x2="248" y2={y} stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" />
          ))}
          <text x="26" y="112" fill="#93C5FD" fontSize="22" fontWeight="bold">
            𝄢
          </text>

          {STAFF_NOTES.map((sn, idx) => {
            const cx = 82 + idx * 36;
            const isCur = activePitch === sn.pitch;
            return (
              <g key={sn.pitch}>
                {sn.hasLedger && (
                  <line
                    x1={cx - 12}
                    y1={sn.cy}
                    x2={cx + 12}
                    y2={sn.cy}
                    stroke={isCur ? '#F6D781' : 'rgba(255,255,255,0.75)'}
                    strokeWidth="2"
                  />
                )}
                <ellipse
                  cx={cx}
                  cy={sn.cy}
                  rx="7"
                  ry="5"
                  fill={isCur ? '#0EA5E9' : '#FFFFFF'}
                  stroke={isCur ? '#FEF08A' : '#A78BFA'}
                  strokeWidth={isCur ? '2.2' : '1.4'}
                />
                <text
                  x={cx}
                  y="90"
                  textAnchor="middle"
                  fill={isCur ? '#FEF08A' : '#DDD6FE'}
                  fontSize="9"
                  fontWeight="800"
                >
                  {sn.pitch.replace('4', '')}
                </text>
              </g>
            );
          })}
        </svg>
        <div className="text-[11px] font-bold text-purple-100 leading-snug">
          <div>
            <span className="text-[#F6D781]">𝄞 Treble:</span> Right Hand
          </div>
          <div className="mt-1">
            <span className="text-[#93C5FD]">𝄢 Bass:</span> Left Hand
          </div>
        </div>
      </div>
    );
  }

  if (lesson.visualFocus === 'sharps_flats_touch') {
    return (
      <div
        data-testid="piano-visual-sharps-touch"
        className="flex flex-wrap items-center justify-center gap-2 px-2 text-[11px] font-extrabold"
      >
        <div className="flex items-end gap-0.5 h-8 bg-[#120A30] px-1.5 pt-1 rounded-lg">
          <span className="w-4 h-7 rounded-b bg-white/95 text-[#1E104E] text-[9px] font-black flex items-end justify-center pb-0.5">
            C
          </span>
          <span className="w-5 h-5 -mt-3 -mx-2 z-10 rounded-b bg-[#F4607B] text-white text-[8px] font-black flex items-end justify-center pb-0.5 border border-white/60">
            ♯/♭
          </span>
          <span className="w-4 h-7 rounded-b bg-white/95 text-[#1E104E] text-[9px] font-black flex items-end justify-center pb-0.5">
            D
          </span>
        </div>
        <span className="text-[#FEF08A]">C♯ / D♭</span>
      </div>
    );
  }

  return null;
};
