/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ChevronRight } from 'lucide-react';

export interface PracticeTargetData {
  stringNum: number; // 1 to 6 (6=Low E, 1=High E)
  fret: number; // 0=Open, 1-12
  finger?: 1 | 2 | 3 | 4; // 1=Index, 2=Middle, 3=Ring, 4=Pinky
  note?: string;
  pickDirection?: 'down' | 'up' | 'alternate';
  howText?: string;
}

interface PracticeTargetProps {
  current: PracticeTargetData | null;
  next: PracticeTargetData | null;
  exerciseName?: string;
  tempoBpm?: number;
  timingNote?: string;
}

const FINGER_LABELS: Record<number, string> = {
  1: 'Index (1)',
  2: 'Middle (2)',
  3: 'Ring (3)',
  4: 'Pinky (4)',
};

const STRING_NAMES: Record<number, string> = {
  6: 'Low E (6th)',
  5: 'A (5th)',
  4: 'D (4th)',
  3: 'G (3rd)',
  2: 'B (2nd)',
  1: 'High E (1st)',
};

export const PracticeTarget: React.FC<PracticeTargetProps> = ({
  current,
  next,
  exerciseName,
  tempoBpm,
  timingNote,
}) => {
  if (!current) return null;

  return (
    <div className="w-full bg-[#151725] border border-[#303348] rounded-2xl p-3 sm:p-4 shadow-xl flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 text-xs">
      {/* CURRENT ACTIVE TARGET */}
      <div className="flex-1 flex items-center gap-3">
        {/* Finger Badge */}
        {current.finger ? (
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#FF8066] to-[#ff5d3b] text-[#0D0E17] font-black text-xl flex flex-col items-center justify-center shrink-0 shadow-lg shadow-[#FF8066]/25 border border-white/20">
            <span className="leading-none">{current.finger}</span>
            <span className="text-[8px] font-mono tracking-tight uppercase font-bold opacity-90 leading-tight">
              {current.finger === 1 ? 'Idx' : current.finger === 2 ? 'Mid' : current.finger === 3 ? 'Rng' : 'Pnk'}
            </span>
          </div>
        ) : (
          <div className="w-12 h-12 rounded-xl bg-[#54D6C3]/20 border border-[#54D6C3] text-[#54D6C3] font-black text-sm flex items-center justify-center shrink-0">
            <span>OPEN</span>
          </div>
        )}

        <div className="flex flex-col gap-0.5">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase font-bold text-[#FF8066] bg-[#FF8066]/15 px-2 py-0.5 rounded">
              CURRENT TARGET
            </span>
            {current.note && (
              <span className="text-xs font-mono font-bold text-[#54D6C3]">
                Note {current.note}
              </span>
            )}
          </div>

          <div className="text-sm sm:text-base font-extrabold text-[#F6F4FF] flex items-center gap-2">
            <span>String {current.stringNum} ({STRING_NAMES[current.stringNum] || ''})</span>
            <span className="text-[#A9A8BA]">•</span>
            <span className="text-[#FF8066]">
              {current.fret === 0 ? 'Open String' : `Fret ${current.fret}`}
            </span>
            {current.finger && (
              <>
                <span className="text-[#A9A8BA]">•</span>
                <span className="text-[#F6F4FF]">{FINGER_LABELS[current.finger]}</span>
              </>
            )}
          </div>

          {/* HOW & PICK GUIDANCE */}
          <div className="flex items-center gap-3 text-[11px] text-[#A9A8BA] mt-0.5">
            {current.pickDirection && (
              <span className="font-mono font-bold text-[#F6F4FF] flex items-center gap-1 bg-[#0D0E17] px-2 py-0.5 rounded border border-[#303348]">
                <span>PICK:</span>
                <span className="text-[#FF8066]">
                  {current.pickDirection === 'down' ? '↓ Downstroke' : current.pickDirection === 'up' ? '↑ Upstroke' : '↓↑ Alternate'}
                </span>
              </span>
            )}
            {current.howText && <span>{current.howText}</span>}
          </div>
        </div>
      </div>

      {/* UPCOMING NEXT TARGET */}
      {next && (
        <div className="flex items-center gap-2.5 bg-[#0D0E17] border border-[#303348] rounded-xl px-3.5 py-2.5 shrink-0">
          <ChevronRight className="w-4 h-4 text-[#A9A8BA] shrink-0" />
          <div className="flex flex-col">
            <span className="text-[9px] font-mono uppercase font-bold text-[#A9A8BA]">
              NEXT TARGET
            </span>
            <div className="text-xs font-bold text-[#E2E1EC] flex items-center gap-1.5 font-mono">
              <span>Str {next.stringNum}</span>
              <span>•</span>
              <span className="text-[#54D6C3]">{next.fret === 0 ? 'Open' : `Fret ${next.fret}`}</span>
              {next.finger && (
                <>
                  <span>•</span>
                  <span className="text-[#FF8066]">Finger {next.finger}</span>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* WHEN / TIMING */}
      {tempoBpm && (
        <div className="hidden lg:flex flex-col items-end shrink-0 pl-3 border-l border-[#303348]/60">
          <span className="text-[9px] font-mono uppercase text-[#A9A8BA] font-bold">TEMPO</span>
          <span className="text-sm font-mono font-bold text-[#54D6C3]">{tempoBpm} BPM</span>
          {timingNote && <span className="text-[10px] text-[#A9A8BA]">{timingNote}</span>}
        </div>
      )}
    </div>
  );
};
