/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {
  Mic,
  MicOff,
  Pause,
  Play,
  Repeat,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { formatSongDuration } from './songUiHelpers';

interface PlaybackControlsProps {
  isPlaying: boolean;
  currentTimeSec: number;
  durationSec: number;
  speedMultiplier: number;
  loopSection: boolean;
  isMuted: boolean;
  micActive: boolean;
  micSupported?: boolean;
  onTogglePlay: () => void;
  onSeek: (timeSec: number) => void;
  onRestart: () => void;
  onSpeedChange: (speed: number) => void;
  onToggleLoop: () => void;
  onToggleMute: () => void;
  onToggleMic: () => void;
  /** Compact variant hides extra labels for mobile landscape single-row bottom bar */
  compact?: boolean;
  /** Hides loop button from the main bar when moved to settings (used exclusively for simplified Guitar UI) */
  hideLoopButton?: boolean;
  /** Hides separate restart button (used for minimal Piano Song bar) */
  hideRestartButton?: boolean;
  /** Hides speed button from bottom bar (used for minimal Piano Song bar) */
  hideSpeedButton?: boolean;
}

const SPEEDS = [0.5, 0.75, 1, 1.25];

export const PlaybackControls: React.FC<PlaybackControlsProps> = ({
  isPlaying,
  currentTimeSec,
  durationSec,
  speedMultiplier,
  loopSection,
  isMuted,
  micActive,
  micSupported = true,
  onTogglePlay,
  onSeek,
  onRestart,
  onSpeedChange,
  onToggleLoop,
  onToggleMute,
  onToggleMic,
  compact = false,
  hideLoopButton = false,
  hideRestartButton = false,
  hideSpeedButton = false,
}) => {
  const safeDuration = Math.max(durationSec, 1);
  const clampedTime = Math.max(0, Math.min(safeDuration, currentTimeSec));
  const pct = (clampedTime / safeDuration) * 100;

  return (
    <div
      data-testid="song-playback-controls"
      className="flex items-center gap-2.5 sm:gap-4 w-full"
    >
      {/* Play / Pause Glowing Circular Button */}
      <button
        type="button"
        data-testid="playback-toggle-btn"
        aria-label={isPlaying ? 'Pause song playback' : 'Start song playback'}
        onClick={onTogglePlay}
        className="w-10 h-10 sm:w-11 sm:h-11 shrink-0 rounded-full bg-gradient-to-br from-[#594EAD] to-[#433392] border border-white/25 text-white flex items-center justify-center shadow-[0_6px_18px_rgba(0,0,0,0.35)] hover:brightness-110 active:scale-95 transition-all"
      >
        {isPlaying ? (
          <Pause className="w-4 h-4 sm:w-5 sm:h-5 fill-white" />
        ) : (
          <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-white ml-0.5" />
        )}
      </button>

      {/* Time Readout */}
      <span className="text-xs sm:text-sm font-bold text-white/90 tabular-nums shrink-0">
        {formatSongDuration(clampedTime)} / {formatSongDuration(safeDuration)}
      </span>

      {/* Interactive Scrubber Slider */}
      <div className="relative flex-1 flex items-center min-w-[80px] h-7 group">
        <div className="w-full h-2.5 rounded-full bg-[#594EAD]/55 overflow-hidden border border-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#F4607B] via-[#F5789A] to-[#F99E85]"
            style={{ width: `${pct}%` }}
          />
        </div>
        <div
          className="pointer-events-none absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-white shadow-[0_0_12px_rgba(244,96,123,0.9)] border-2 border-[#F4607B]"
          style={{ left: `${pct}%` }}
        />
        <input
          type="range"
          min={0}
          max={safeDuration}
          step={0.1}
          value={clampedTime}
          aria-label="Seek song timeline"
          onChange={(e) => onSeek(Number(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
      </div>

      {/* Compact Utility Controls */}
      <div className="flex items-center gap-1.5 shrink-0">
        {!compact && !hideRestartButton && (
          <button
            type="button"
            onClick={onRestart}
            title="Restart from beginning"
            aria-label="Restart song"
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white/85 flex items-center justify-center border border-white/15 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        )}

        {!hideLoopButton && (
          <button
            type="button"
            onClick={onToggleLoop}
            title={loopSection ? 'Section Loop On' : 'Loop Current Section'}
            aria-label="Toggle section loop"
            className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all ${
              loopSection
                ? 'bg-[#F4607B] border-pink-300 text-white shadow'
                : 'bg-white/10 border-white/15 text-white/80 hover:bg-white/20'
            }`}
          >
            <Repeat className="w-3.5 h-3.5" />
          </button>
        )}

        {!compact && !hideSpeedButton && (
          <button
            type="button"
            onClick={() => {
              const idx = SPEEDS.indexOf(speedMultiplier);
              const next = SPEEDS[(idx + 1) % SPEEDS.length];
              onSpeedChange(next);
            }}
            title="Cycle playback tempo"
            className="px-2.5 h-8 rounded-full bg-white/12 hover:bg-white/20 border border-white/15 text-xs font-extrabold text-white tabular-nums transition-colors"
          >
            {speedMultiplier}×
          </button>
        )}

        {micSupported && (
          <button
            type="button"
            data-testid="mic-toggle-btn"
            onClick={onToggleMic}
            title={micActive ? 'Turn off live microphone detection' : 'Enable microphone note detection'}
            aria-label={micActive ? 'Mute microphone detection' : 'Enable microphone detection'}
            className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all ${
              micActive
                ? 'bg-[#78C681] border-emerald-200 text-[#143D1B] shadow-[0_0_12px_rgba(120,198,129,0.55)]'
                : 'bg-white/10 border-white/15 text-white/80 hover:bg-white/20'
            }`}
          >
            {micActive ? <Mic className="w-3.5 h-3.5" /> : <MicOff className="w-3.5 h-3.5" />}
          </button>
        )}

        <button
          type="button"
          onClick={onToggleMute}
          title={isMuted ? 'Unmute audio' : 'Mute audio'}
          aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
          className="hidden sm:flex w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white/85 items-center justify-center transition-colors"
        >
          {isMuted ? <VolumeX className="w-3.5 h-3.5 text-[#F4607B]" /> : <Volume2 className="w-3.5 h-3.5" />}
        </button>
      </div>
    </div>
  );
};
