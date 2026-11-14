/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface PracticeSessionHeaderProps {
  exerciseTitle: string;
  category: string;
  stageIndex: number; // 1-based (1 to 6)
  totalStages: number;
  stageName: string;
  onExit: () => void;
  exerciseIndex?: number;
  totalExercises?: number;
}

export const PracticeSessionHeader: React.FC<PracticeSessionHeaderProps> = ({
  exerciseTitle,
  category,
  stageIndex,
  totalStages = 6,
  stageName,
  onExit,
  exerciseIndex = 0,
  totalExercises = 1,
}) => {
  return (
    <header className="w-full bg-[#151725] border-b border-[#303348] px-4 sm:px-6 py-3 flex items-center justify-between sticky top-0 z-30 shadow-md">
      {/* Left: Exit button */}
      <button
        onClick={onExit}
        className="px-3 py-1.5 rounded-xl bg-[#0D0E17] border border-[#303348] hover:border-[#FF8066] text-[#A9A8BA] hover:text-[#F6F4FF] text-xs font-semibold flex items-center gap-1.5 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span className="hidden sm:inline">Exit Practice</span>
      </button>

      {/* Middle: Exercise Title & Stage */}
      <div className="flex flex-col items-center text-center">
        <h1 className="text-sm sm:text-base font-extrabold text-[#F6F4FF] tracking-tight uppercase">
          {exerciseTitle}
        </h1>
        <div className="flex items-center gap-2 text-[11px] font-mono mt-0.5">
          <span className="text-[#FF8066] font-bold">
            Stage {stageIndex} of {totalStages}
          </span>
          <span className="text-[#303348]">•</span>
          <span className="text-[#54D6C3] font-bold uppercase">{stageName}</span>
        </div>
      </div>

      {/* Right: Exercise dots / sequence indicator */}
      <div className="flex items-center gap-2">
        {totalExercises > 1 && (
          <span className="text-[10px] font-mono text-[#A9A8BA] hidden sm:inline">
            Ex {exerciseIndex + 1}/{totalExercises}
          </span>
        )}
        <div className="flex items-center gap-1">
          {Array.from({ length: totalStages }).map((_, i) => (
            <span
              key={i}
              className={`w-2 h-2 rounded-full transition-all ${
                i + 1 === stageIndex
                  ? 'bg-[#FF8066] scale-125 shadow-[0_0_6px_#FF8066]'
                  : i + 1 < stageIndex
                  ? 'bg-[#54D6C3]'
                  : 'bg-[#303348]'
              }`}
            />
          ))}
        </div>
      </div>
    </header>
  );
};
