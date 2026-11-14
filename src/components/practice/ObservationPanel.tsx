/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sparkles, CheckCircle2, RotateCcw, ArrowRight, ShieldAlert, Mic, Camera } from 'lucide-react';

interface ObservationPanelProps {
  exerciseTitle: string;
  exerciseCategory: string;
  actionableCorrection: string;
  isRealDetectionActive?: boolean;
  detectedMetrics?: {
    pitchAccuracy?: number;
    timingAccuracy?: number;
    clarityScore?: number;
    rawNote?: string;
  } | null;
  onRetry: () => void;
  onProceed: () => void;
  proceedLabel?: string;
}

export const ObservationPanel: React.FC<ObservationPanelProps> = ({
  exerciseTitle,
  exerciseCategory,
  actionableCorrection,
  isRealDetectionActive = false,
  detectedMetrics,
  onRetry,
  onProceed,
  proceedLabel = 'Enter Challenge Stage →',
}) => {
  const [selfCheckConfirmed, setSelfCheckConfirmed] = useState<boolean>(false);

  return (
    <div className="w-full flex-1 flex flex-col justify-center bg-[#151725] border border-[#FF8066]/40 rounded-2xl p-5 sm:p-7 shadow-2xl gap-5 animate-in fade-in duration-200">
      {/* 1. Status Tag & Mode Label */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#303348] pb-3">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#FF8066]" />
          <span className="text-xs font-mono font-bold text-[#FF8066] uppercase tracking-wider">
            STAGE 4: OBSERVATION & FEEDBACK
          </span>
        </div>

        {/* Real Detection vs Guided Mode Tag */}
        <div className="flex items-center gap-1.5 text-[11px] font-mono">
          {isRealDetectionActive ? (
            <span className="bg-[#12241C] text-[#45D483] border border-[#45D483]/40 px-2.5 py-0.5 rounded-full flex items-center gap-1">
              <Mic className="w-3 h-3" />
              <span>Machine-Verified Audio</span>
            </span>
          ) : (
            <span className="bg-[#0D0E17] text-[#A9A8BA] border border-[#303348] px-2.5 py-0.5 rounded-full flex items-center gap-1">
              <span>Guided Self-Assessment Mode</span>
            </span>
          )}
        </div>
      </div>

      {/* 2. Single Actionable Correction (Section 14: ONE actionable tip at a time) */}
      <div className="p-4 sm:p-5 rounded-2xl bg-[#0D0E17] border border-[#303348] flex flex-col gap-2 shadow-inner">
        <span className="text-[10px] font-mono uppercase font-bold text-[#54D6C3] tracking-widest">
          PRIMARY ACTIONABLE CORRECTION
        </span>
        <h4 className="text-base sm:text-lg font-bold text-[#F6F4FF] leading-snug">
          {actionableCorrection}
        </h4>
        <p className="text-xs text-[#A9A8BA] mt-1 leading-relaxed">
          Focus exclusively on this single mechanical detail during your next repetition. Quality finger ergonomics unlock speed naturally.
        </p>
      </div>

      {/* 3. Honest Performance Observation Details */}
      {isRealDetectionActive && detectedMetrics ? (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-3 rounded-xl bg-[#0D0E17] border border-[#303348] flex flex-col">
            <span className="text-[10px] font-mono text-[#A9A8BA]">PITCH ACCURACY</span>
            <span className="text-base font-bold text-[#45D483]">
              {detectedMetrics.pitchAccuracy || 0}%
            </span>
          </div>
          <div className="p-3 rounded-xl bg-[#0D0E17] border border-[#303348] flex flex-col">
            <span className="text-[10px] font-mono text-[#A9A8BA]">TIMING DRIFT</span>
            <span className="text-base font-bold text-[#54D6C3]">
              {detectedMetrics.timingAccuracy || 0} ms
            </span>
          </div>
          <div className="p-3 rounded-xl bg-[#0D0E17] border border-[#303348] flex flex-col">
            <span className="text-[10px] font-mono text-[#A9A8BA]">CLARITY</span>
            <span className="text-base font-bold text-[#FF8066]">
              {detectedMetrics.clarityScore || 0}%
            </span>
          </div>
        </div>
      ) : (
        <div className="p-3.5 rounded-xl bg-[#0D0E17] border border-[#303348] flex items-center justify-between gap-3 text-xs">
          <label className="flex items-center gap-2.5 cursor-pointer text-[#E2E1EC]">
            <input
              type="checkbox"
              checked={selfCheckConfirmed}
              onChange={(e) => setSelfCheckConfirmed(e.target.checked)}
              className="w-4 h-4 rounded text-[#FF8066] border-[#303348] bg-[#151725] focus:ring-0 cursor-pointer"
            />
            <span>I checked my finger arch and position behind the frets</span>
          </label>
          <span className="text-[10px] font-mono text-[#A9A8BA] shrink-0">
            Self-Reported
          </span>
        </div>
      )}

      {/* 4. Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
        <button
          onClick={onRetry}
          className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-[#0D0E17] border border-[#303348] text-xs font-bold text-[#A9A8BA] hover:text-[#F6F4FF] hover:border-[#A9A8BA] flex items-center justify-center gap-1.5 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Retry Your Turn</span>
        </button>

        <button
          onClick={onProceed}
          className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#8067FF] hover:bg-[#6952E6] text-white font-extrabold text-xs flex items-center justify-center gap-2 shadow-lg shadow-[#8067FF]/20 transition-all hover:scale-[1.01]"
        >
          <span>{proceedLabel}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
