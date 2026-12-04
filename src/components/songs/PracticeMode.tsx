/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Mic, Repeat, Target } from 'lucide-react';
import { SongSectionData } from '../../types/songs';
import { EvaluatedPerformanceMetrics } from '../../services/songs/PerformanceEvaluator';

interface PracticeModeProps {
  activeSection: SongSectionData | null;
  speedMultiplier: number;
  loopSection: boolean;
  micActive: boolean;
  evaluation: EvaluatedPerformanceMetrics;
  onSpeedChange: (speed: number) => void;
  onToggleLoop: () => void;
  onToggleMic: () => void;
  compact?: boolean;
}

const PRACTICE_SPEEDS = [0.5, 0.75, 1, 1.25];

export const PracticeMode: React.FC<PracticeModeProps> = ({
  activeSection,
  speedMultiplier,
  loopSection,
  micActive,
  evaluation,
  onSpeedChange,
  onToggleLoop,
  onToggleMic,
  compact = false,
}) => {
  return (
    <div
      data-testid="practice-mode-bar"
      className={`flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#30206E]/75 border border-white/15 text-white backdrop-blur-md ${
        compact ? 'px-3 py-1 text-[11px]' : 'px-4 py-2 text-xs'
      }`}
    >
      <div className="flex items-center gap-2">
        <Target className="w-3.5 h-3.5 text-[#F99E85]" />
        <span className="font-bold">
          Practice{activeSection ? `: ${activeSection.name}` : ''}
        </span>
        {evaluation.hasRealInput && (
          <span className="px-2 py-0.5 rounded-full bg-[#78C681]/20 text-[#9CF2A6] font-extrabold tabular-nums">
            {evaluation.correctCount} hit · {evaluation.timingWarnCount} timing · {Math.round(evaluation.accuracyPct)}%
          </span>
        )}
      </div>

      <div className="flex items-center gap-1.5 flex-wrap">
        {PRACTICE_SPEEDS.map((spd) => (
          <button
            key={spd}
            type="button"
            onClick={() => onSpeedChange(spd)}
            className={`px-2 py-0.5 rounded-full font-bold transition-colors ${
              speedMultiplier === spd
                ? 'bg-[#F99E85] text-[#351742]'
                : 'bg-white/12 text-white/85 hover:bg-white/22'
            }`}
          >
            {spd}×
          </button>
        ))}

        <button
          type="button"
          onClick={onToggleLoop}
          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-bold transition-colors ${
            loopSection
              ? 'bg-[#F4607B] text-white'
              : 'bg-white/12 text-white/85 hover:bg-white/22'
          }`}
        >
          <Repeat className="w-3 h-3" />
          <span>{loopSection ? 'Looping' : 'Loop Section'}</span>
        </button>

        <button
          type="button"
          onClick={onToggleMic}
          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-bold transition-colors ${
            micActive
              ? 'bg-[#78C681] text-[#0E2F14]'
              : 'bg-[#5A9AD6]/30 text-white hover:bg-[#5A9AD6]/50'
          }`}
        >
          <Mic className="w-3 h-3" />
          <span>{micActive ? 'Mic Active' : 'Enable Mic'}</span>
        </button>
      </div>
    </div>
  );
};
