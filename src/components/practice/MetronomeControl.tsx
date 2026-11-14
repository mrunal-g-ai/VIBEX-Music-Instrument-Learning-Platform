/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { VibexAudioEngine } from '../../services/audioEngine';
import { Music, Play, Pause, Minus, Plus } from 'lucide-react';

interface MetronomeControlProps {
  bpm: number;
  onBpmChange: (newBpm: number) => void;
  isActive: boolean;
  onToggleActive: () => void;
  compact?: boolean;
}

export const MetronomeControl: React.FC<MetronomeControlProps> = ({
  bpm,
  onBpmChange,
  isActive,
  onToggleActive,
  compact = false,
}) => {
  const [currentBeat, setCurrentBeat] = useState<number>(0);
  const audioEngine = VibexAudioEngine.getInstance();

  useEffect(() => {
    if (isActive) {
      audioEngine.startMetronome(bpm, 'quarter', 'woodblock', (b) => {
        setCurrentBeat(b % 4);
      });
    } else {
      audioEngine.stopMetronome();
      setCurrentBeat(0);
    }

    return () => {
      audioEngine.stopMetronome();
    };
  }, [isActive, bpm]);

  return (
    <div className="flex items-center gap-3 bg-[#0D0E17] border border-[#303348] rounded-xl px-3 py-2">
      {/* Play/Pause Button */}
      <button
        onClick={onToggleActive}
        className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold flex items-center gap-1.5 transition-all ${
          isActive
            ? 'bg-[#F06B78] text-white shadow-md shadow-[#F06B78]/25'
            : 'bg-[#151725] border border-[#303348] text-[#54D6C3] hover:border-[#54D6C3]'
        }`}
      >
        {isActive ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
        <span>{isActive ? 'Stop' : 'Metronome'}</span>
      </button>

      {/* BPM Controls */}
      <div className="flex items-center gap-1">
        <button
          onClick={() => onBpmChange(Math.max(30, bpm - 5))}
          className="p-1 rounded-md bg-[#151725] hover:bg-[#1D2032] text-[#A9A8BA] hover:text-[#F6F4FF] transition-colors"
        >
          <Minus className="w-3 h-3" />
        </button>

        <span className="font-mono text-xs font-bold text-[#F6F4FF] min-w-[54px] text-center">
          {bpm} BPM
        </span>

        <button
          onClick={() => onBpmChange(Math.min(160, bpm + 5))}
          className="p-1 rounded-md bg-[#151725] hover:bg-[#1D2032] text-[#A9A8BA] hover:text-[#F6F4FF] transition-colors"
        >
          <Plus className="w-3 h-3" />
        </button>
      </div>

      {/* 4 Beat Visual Dots */}
      <div className="flex items-center gap-1 pl-1">
        {[0, 1, 2, 3].map((b) => (
          <span
            key={b}
            className={`w-2 h-2 rounded-full transition-all ${
              isActive && currentBeat === b
                ? b === 0
                  ? 'bg-[#FF8066] scale-150 shadow-[0_0_8px_#FF8066]'
                  : 'bg-[#54D6C3] scale-125 shadow-[0_0_6px_#54D6C3]'
                : 'bg-[#303348]'
            }`}
          />
        ))}
      </div>
    </div>
  );
};
