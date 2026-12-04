/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AlertTriangle, Check, Mic, Music2, Sparkles } from 'lucide-react';
import { EvaluatedPerformanceMetrics } from '../../services/songs/PerformanceEvaluator';
import { SongLearningMode } from '../../types/songs';

interface PerformanceFeedbackProps {
  evaluation: EvaluatedPerformanceMetrics;
  mode: SongLearningMode;
  isListeningMic: boolean;
  isPlaying: boolean;
  lastDetectedNote?: string | null;
  /** Suppresses redundant mic instruction copy once mic is already enabled (Guitar UI refinement) */
  conciseMicStatus?: boolean;
}

export const PerformanceFeedback: React.FC<PerformanceFeedbackProps> = ({
  evaluation,
  mode,
  isListeningMic,
  isPlaying,
  lastDetectedNote,
  conciseMicStatus = false,
}) => {
  const { latestFeedbackColor, latestFeedbackLabel, accuracyPct, hasRealInput } = evaluation;

  // Determine truthful status badge matching the 4-state palette:
  // Green (#78C681) = Correct pitch & timing
  // Yellow (#F6D781) = Slightly early or late
  // Red (#F4607B) = Wrong pitch or missed note
  // Blue (#5A9AD6) = Ready / awaiting real input (never faked!)
  let borderColor = 'border-[#5A9AD6]/60 bg-[#271C5A]/88';
  let iconBg = 'bg-[#5A9AD6] text-white';
  let label = latestFeedbackLabel;
  let icon = <Music2 className="w-3.5 h-3.5" />;

  if (!hasRealInput) {
    if (isListeningMic) {
      borderColor = 'border-[#5A9AD6]/70 bg-[#231954]/92';
      iconBg = 'bg-[#5A9AD6] text-white';
      if (conciseMicStatus) {
        label = lastDetectedNote ? `Heard ${lastDetectedNote}` : 'Mic active';
      } else {
        label = lastDetectedNote
          ? `Heard ${lastDetectedNote} · Match upcoming note`
          : 'Listening via mic...';
      }
      icon = <Mic className="w-3.5 h-3.5 animate-pulse" />;
    } else if (mode === 'learn') {
      borderColor = 'border-[#78C681]/65 bg-[#231954]/92';
      iconBg = 'bg-[#78C681] text-[#0E2F14]';
      label = isPlaying ? 'Follow the highlighted note' : 'Ready to learn';
      icon = <Sparkles className="w-3.5 h-3.5" />;
    } else {
      borderColor = 'border-[#5A9AD6]/65 bg-[#231954]/92';
      iconBg = 'bg-[#5A9AD6] text-white';
      label = 'Tap notes or enable mic';
      icon = <Music2 className="w-3.5 h-3.5" />;
    }
  } else if (latestFeedbackColor === 'green') {
    borderColor = 'border-[#78C681] bg-[#1F2E48]/92 shadow-[0_0_20px_rgba(120,198,129,0.28)]';
    iconBg = 'bg-[#22C55E] text-white';
    label = latestFeedbackLabel || 'Great timing!';
    icon = <Check className="w-3.5 h-3.5 stroke-[3]" />;
  } else if (latestFeedbackColor === 'yellow') {
    borderColor = 'border-[#F6D781] bg-[#2D2359]/92 shadow-[0_0_18px_rgba(246,215,129,0.25)]';
    iconBg = 'bg-[#F6D781] text-[#3B2600]';
    label = latestFeedbackLabel || 'Slightly early/late';
    icon = <AlertTriangle className="w-3.5 h-3.5" />;
  } else if (latestFeedbackColor === 'red') {
    borderColor = 'border-[#F4607B] bg-[#361B4D]/92 shadow-[0_0_18px_rgba(244,96,123,0.3)]';
    iconBg = 'bg-[#F4607B] text-white';
    label = latestFeedbackLabel || 'Check pitch/string';
    icon = <AlertTriangle className="w-3.5 h-3.5" />;
  }

  return (
    <div
      data-testid="performance-feedback-pill"
      className={`inline-flex items-center gap-2.5 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full border text-white transition-all backdrop-blur-md shrink-0 ${borderColor}`}
    >
      <span
        className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 shadow-sm ${iconBg}`}
      >
        {icon}
      </span>
      <span className="text-xs sm:text-sm font-extrabold whitespace-nowrap">
        {label}
      </span>
      {hasRealInput && (
        <span className="text-[11px] font-black px-2 py-0.5 rounded-full bg-white/15 text-[#F6D781] tabular-nums">
          {Math.round(accuracyPct)}%
        </span>
      )}
    </div>
  );
};
