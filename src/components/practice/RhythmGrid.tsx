/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { VibexAudioEngine } from '../../services/audioEngine';
import { Play, Pause, RotateCcw } from 'lucide-react';

export interface RhythmStep {
  beatName: string; // '1', '&', '2', '&', '3', '&', '4', '&'
  action: 'DOWN' | 'UP' | 'REST';
  label?: string;
}

interface RhythmGridProps {
  patternName?: string;
  steps?: RhythmStep[];
  tempoBpm?: number;
  isPlaying?: boolean;
  onBeatChange?: (stepIndex: number) => void;
  interactive?: boolean;
}

// Default Folk Strumming Pattern: D - D - U - U - D
const DEFAULT_FOLK_STEPS: RhythmStep[] = [
  { beatName: '1', action: 'DOWN', label: 'Down' },
  { beatName: '&', action: 'REST', label: 'Air' },
  { beatName: '2', action: 'DOWN', label: 'Down' },
  { beatName: '&', action: 'UP', label: 'Up' },
  { beatName: '3', action: 'REST', label: 'Air' },
  { beatName: '&', action: 'UP', label: 'Up' },
  { beatName: '4', action: 'DOWN', label: 'Down' },
  { beatName: '&', action: 'REST', label: 'Air' },
];

export const RhythmGrid: React.FC<RhythmGridProps> = ({
  patternName = 'Folk Strumming (D - D - U - U - D)',
  steps = DEFAULT_FOLK_STEPS,
  tempoBpm = 65,
  isPlaying: externalIsPlaying,
  onBeatChange,
  interactive = true,
}) => {
  const [internalPlaying, setInternalPlaying] = useState<boolean>(false);
  const [currentStepIdx, setCurrentStepIdx] = useState<number>(0);
  const audioEngine = VibexAudioEngine.getInstance();

  const isPlaying = externalIsPlaying !== undefined ? externalIsPlaying : internalPlaying;

  // Strumming sound generator
  const triggerStrumSound = (action: 'DOWN' | 'UP' | 'REST') => {
    if (action === 'REST') return;
    const chords = [130.81, 164.81, 196.0, 261.63, 329.63]; // C chord acoustic sweep
    const order = action === 'DOWN' ? chords : [...chords].reverse();
    order.forEach((freq, idx) => {
      setTimeout(() => {
        audioEngine.playInstrumentNote('guitar', freq, 500, action === 'DOWN' ? 0.8 : 0.6);
      }, idx * 18);
    });
  };

  // Timer loop for rhythm pulse
  useEffect(() => {
    if (!isPlaying) return;

    // In 4/4 with 8th-note subdivisions: interval = (60 / tempoBpm / 2) * 1000
    const stepIntervalMs = (60 / tempoBpm / 2) * 1000;

    const timer = setInterval(() => {
      setCurrentStepIdx((prev) => {
        const next = (prev + 1) % steps.length;
        const currentStep = steps[next];
        if (currentStep.action !== 'REST') {
          triggerStrumSound(currentStep.action);
        }
        if (onBeatChange) {
          onBeatChange(next);
        }
        return next;
      });
    }, stepIntervalMs);

    return () => clearInterval(timer);
  }, [isPlaying, tempoBpm, steps]);

  const activeStep = steps[currentStepIdx];

  return (
    <div className="w-full flex-1 flex flex-col justify-center bg-[#151725] border border-[#303348] rounded-2xl p-4 sm:p-6 shadow-xl gap-5">
      {/* 1. Header: Pattern info & Pendulum status */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#303348] pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase font-bold text-[#FF8066]">
            STRUMMING RHYTHM TIMELINE
          </span>
          <h3 className="text-base sm:text-lg font-bold text-[#F6F4FF] mt-0.5">
            {patternName}
          </h3>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-xs font-mono text-[#54D6C3] font-bold bg-[#0D0E17] px-3 py-1.5 rounded-xl border border-[#303348]">
            Tempo: {tempoBpm} BPM
          </div>

          {interactive && (
            <button
              onClick={() => setInternalPlaying(!internalPlaying)}
              className={`px-4 py-1.5 rounded-xl text-xs font-bold font-mono flex items-center gap-1.5 transition-all ${
                isPlaying
                  ? 'bg-[#F06B78] text-white shadow-md'
                  : 'bg-[#FF8066] text-[#0D0E17] shadow-md shadow-[#FF8066]/20'
              }`}
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
              <span>{isPlaying ? 'Pause' : 'Start Pulse'}</span>
            </button>
          )}
        </div>
      </div>

      {/* 2. Dynamic 8th-note Grid */}
      <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 sm:gap-3 py-2">
        {steps.map((st, idx) => {
          const isCurrent = currentStepIdx === idx && isPlaying;
          const isDown = st.action === 'DOWN';
          const isUp = st.action === 'UP';
          const isRest = st.action === 'REST';

          return (
            <div
              key={idx}
              className={`p-3 rounded-2xl border flex flex-col items-center justify-between gap-2 text-center transition-all ${
                isCurrent
                  ? isDown
                    ? 'bg-[#FF8066] border-white text-[#0D0E17] shadow-[0_0_18px_#FF8066] scale-105 z-10'
                    : isUp
                    ? 'bg-[#54D6C3] border-white text-[#0D0E17] shadow-[0_0_18px_#54D6C3] scale-105 z-10'
                    : 'bg-[#1D2032] border-[#8067FF] text-[#F6F4FF] scale-100'
                  : 'bg-[#0D0E17] border-[#303348] text-[#A9A8BA]'
              }`}
            >
              {/* Beat Subdivision Number (1, &, 2, &, etc.) */}
              <span
                className={`text-xs font-mono font-black ${
                  isCurrent ? 'text-inherit' : 'text-[#A9A8BA]'
                }`}
              >
                {st.beatName}
              </span>

              {/* Arrow Direction Icon */}
              <div className="h-10 flex items-center justify-center">
                {isDown ? (
                  <span className={`text-3xl font-black font-mono leading-none ${isCurrent ? 'text-inherit' : 'text-[#FF8066]'}`}>
                    ↓
                  </span>
                ) : isUp ? (
                  <span className={`text-3xl font-black font-mono leading-none ${isCurrent ? 'text-inherit' : 'text-[#54D6C3]'}`}>
                    ↑
                  </span>
                ) : (
                  <span className="text-xl font-bold font-mono text-[#303348] select-none">
                    •
                  </span>
                )}
              </div>

              {/* Action Label */}
              <span
                className={`text-[9px] font-mono uppercase font-bold tracking-tight ${
                  isCurrent ? 'text-inherit' : 'text-[#A9A8BA]'
                }`}
              >
                {st.action === 'DOWN' ? 'Down' : st.action === 'UP' ? 'Up' : 'Ghost / Air'}
              </span>
            </div>
          );
        })}
      </div>

      {/* 3. Bottom Guide: Real-time action prompt */}
      <div className="bg-[#0D0E17] border border-[#303348] rounded-xl p-3 flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <span className="text-[#A9A8BA]">CURRENT MOTION:</span>
          {activeStep && activeStep.action !== 'REST' ? (
            <span className="font-extrabold text-[#FF8066] font-mono flex items-center gap-1">
              <span>{activeStep.action === 'DOWN' ? '↓ DOWNSTROKE' : '↑ UPSTROKE'}</span>
              <span>on Beat {activeStep.beatName}</span>
            </span>
          ) : (
            <span className="font-bold text-[#A9A8BA] font-mono">
              Keep hand swinging (Air stroke on &)
            </span>
          )}
        </div>

        <div className="text-[11px] font-mono text-[#A9A8BA] hidden sm:block">
          Continuous wrist pendulum motion
        </div>
      </div>
    </div>
  );
};
