/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Award, CheckCircle2, Info, RotateCcw, ArrowLeft } from 'lucide-react';
import { EvaluatedPerformanceMetrics } from '../../services/songs/PerformanceEvaluator';
import { InstrumentType } from '../../types/vibex';
import { INSTRUMENT_UI_META } from './songUiHelpers';

interface PerformanceModeModalProps {
  visible: boolean;
  songTitle: string;
  instrument: InstrumentType;
  evaluation: EvaluatedPerformanceMetrics;
  usedMicrophone: boolean;
  savedToServer: boolean;
  onReplay: () => void;
  onExit: () => void;
  onDismiss: () => void;
}

export const PerformanceMode: React.FC<PerformanceModeModalProps> = ({
  visible,
  songTitle,
  instrument,
  evaluation,
  usedMicrophone,
  savedToServer,
  onReplay,
  onExit,
  onDismiss,
}) => {
  if (!visible) return null;

  const meta = INSTRUMENT_UI_META[instrument];

  return (
    <div
      data-testid="performance-summary-modal"
      className="fixed inset-0 z-[70] bg-black/65 backdrop-blur-md flex items-center justify-center p-4"
    >
      <div className="w-full max-w-md rounded-[28px] bg-gradient-to-b from-[#342273] to-[#231552] border border-white/20 p-6 text-white shadow-2xl space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow"
              style={{ background: meta.bgGradient }}
            >
              <Award className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-black leading-tight">Performance Complete</h3>
              <p className="text-xs text-white/75 font-semibold">
                {songTitle} · {meta.label}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onDismiss}
            className="text-xs text-white/65 hover:text-white font-bold px-2 py-1"
          >
            Close
          </button>
        </div>

        {/* Strictly truthful scoring: only display accuracy % when user input actually happened */}
        {evaluation.hasRealInput ? (
          <div className="space-y-4">
            <div className="rounded-2xl bg-white/10 border border-white/15 p-4 text-center">
              <div className="text-xs uppercase tracking-wider font-bold text-[#F6D781]">
                Measured {usedMicrophone ? 'Microphone' : 'Interactive'} Accuracy
              </div>
              <div className="text-4xl font-black mt-1 tabular-nums">
                {Math.round(evaluation.accuracyPct)}%
              </div>
              <div className="text-xs text-white/75 mt-1">
                {evaluation.correctCount + evaluation.timingWarnCount + evaluation.missedCount} notes scored
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5 text-center">
              <div className="rounded-xl bg-[#78C681]/20 border border-[#78C681]/40 p-2.5">
                <div className="text-lg font-black text-[#9FF3A9] tabular-nums">
                  {evaluation.correctCount}
                </div>
                <div className="text-[11px] font-bold text-white/80">On Target</div>
              </div>
              <div className="rounded-xl bg-[#F6D781]/20 border border-[#F6D781]/40 p-2.5">
                <div className="text-lg font-black text-[#F6D781] tabular-nums">
                  {evaluation.timingWarnCount}
                </div>
                <div className="text-[11px] font-bold text-white/80">Timing</div>
              </div>
              <div className="rounded-xl bg-[#F4607B]/20 border border-[#F4607B]/40 p-2.5">
                <div className="text-lg font-black text-[#FF8CA1] tabular-nums">
                  {evaluation.missedCount}
                </div>
                <div className="text-[11px] font-bold text-white/80">Missed</div>
              </div>
            </div>

            {savedToServer && (
              <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-[#9FF3A9]">
                <CheckCircle2 className="w-4 h-4" />
                <span>Saved to your VIBEX performance history</span>
              </div>
            )}
          </div>
        ) : (
          <div className="rounded-2xl bg-[#5A9AD6]/15 border border-[#5A9AD6]/40 p-4 flex items-start gap-3 text-xs text-white/90 leading-relaxed">
            <Info className="w-5 h-5 text-[#5A9AD6] shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-white mb-1">Guided Playback Run Complete</p>
              <p>
                No microphone or interactive note input was captured during this run, so no score
                was fabricated. Enable the microphone or tap notes along with the playhead for live
                pitch and timing evaluation.
              </p>
            </div>
          </div>
        )}

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onReplay}
            className="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#F4607B] to-[#E13E5E] text-white font-black text-xs flex items-center justify-center gap-1.5 shadow-md hover:brightness-105"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Play Again</span>
          </button>
          <button
            type="button"
            onClick={onExit}
            className="flex-1 py-2.5 px-4 rounded-xl bg-white/15 hover:bg-white/25 text-white font-bold text-xs flex items-center justify-center gap-1.5 border border-white/20"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Song Details</span>
          </button>
        </div>
      </div>
    </div>
  );
};
