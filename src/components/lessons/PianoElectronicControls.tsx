/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Compact Interactive Electronic Keyboard Controls (Software Web Audio Simulation)
 * Used selectively by Lessons 11 and 13–20 inside PianoInteractiveLessonView.
 * Honest software audio synthesis — never claims external hardware control.
 */

import React from 'react';
import { KeyboardVoiceId, RhythmStyleId } from '../../services/audioEngine';
import { PianoElectronicFeature } from '../../data/pianoBeginnerLessons';

export type TouchDynamicLevel = 'soft' | 'firm';
export type ChordPlayMode = 'single_finger' | 'fingered';
export type KeyboardZoneMode = 'normal' | 'split' | 'layer';

interface PianoElectronicControlsProps {
  feature: PianoElectronicFeature;
  touchLevel: TouchDynamicLevel;
  onChangeTouchLevel: (level: TouchDynamicLevel) => void;
  selectedVoice: KeyboardVoiceId;
  onSelectVoice: (voice: KeyboardVoiceId) => void;
  voicesTriedCount: number;
  rhythmStyle: RhythmStyleId;
  onSelectRhythmStyle: (style: RhythmStyleId) => void;
  bpm: number;
  onChangeBpm: (nextBpm: number) => void;
  rhythmRunning: boolean;
  onToggleRhythm: () => void;
  chordMode: ChordPlayMode;
  onChangeChordMode: (mode: ChordPlayMode) => void;
  syncroArmed: boolean;
  onToggleSyncro: () => void;
  onTriggerCountIn: () => void;
  zoneMode: KeyboardZoneMode;
  onChangeZoneMode: (mode: KeyboardZoneMode) => void;
  onTriggerIntro: () => void;
  onTriggerFill: () => void;
  onTriggerEnding: () => void;
  arrangerPhase: 'idle' | 'intro' | 'playing' | 'fill' | 'ending';
}

const VOICE_OPTIONS: Array<{ id: KeyboardVoiceId; label: string }> = [
  { id: 'grand_piano', label: 'Grand Piano' },
  { id: 'strings', label: 'Strings' },
  { id: 'flute', label: 'Flute' },
  { id: 'organ', label: 'Organ' },
  { id: 'piano_strings', label: 'Piano + Strings' },
];

const RHYTHM_OPTIONS: Array<{ id: RhythmStyleId; label: string }> = [
  { id: 'pop_4_4', label: 'Pop 4/4' },
  { id: 'rock_4_4', label: 'Rock 4/4' },
  { id: 'waltz_3_4', label: 'Waltz 3/4' },
  { id: 'march_4_4', label: 'March 4/4' },
  { id: 'ballad_4_4', label: 'Ballad 4/4' },
];

export const PianoElectronicControls: React.FC<PianoElectronicControlsProps> = ({
  feature,
  touchLevel,
  onChangeTouchLevel,
  selectedVoice,
  onSelectVoice,
  voicesTriedCount,
  rhythmStyle,
  onSelectRhythmStyle,
  bpm,
  onChangeBpm,
  rhythmRunning,
  onToggleRhythm,
  chordMode,
  onChangeChordMode,
  syncroArmed,
  onToggleSyncro,
  onTriggerCountIn,
  zoneMode,
  onChangeZoneMode,
  onTriggerIntro,
  onTriggerFill,
  onTriggerEnding,
  arrangerPhase,
}) => {
  const showTouch = feature === 'touch_dynamics' || feature === 'full_performance';
  const showVoice = feature === 'voice_selector' || feature === 'full_performance';
  const showRhythm =
    feature === 'rhythm_tempo' ||
    feature === 'auto_accomp' ||
    feature === 'syncro_count_in' ||
    feature === 'intros_endings_fills' ||
    feature === 'full_performance';
  const showChordMode = feature === 'chord_modes';
  const showSyncro = feature === 'syncro_count_in' || feature === 'full_performance';
  const showSplitLayer = feature === 'split_layer';
  const showArranger = feature === 'intros_endings_fills' || feature === 'full_performance';

  const voicesToShow =
    feature === 'voice_selector' ? VOICE_OPTIONS.slice(0, 4) : VOICE_OPTIONS;

  return (
    <div
      data-testid="piano-electronic-controls"
      className="w-full max-w-full flex flex-wrap items-center justify-center gap-2 px-3 py-2 rounded-2xl bg-[#190F42]/90 border border-[#A48BFF]/40 text-xs"
    >
      <span className="px-2 py-0.5 rounded-full bg-white/10 text-[10px] font-bold text-purple-200 border border-white/15">
        Software Synth
      </span>

      {showTouch && (
        <div className="inline-flex items-center gap-1 rounded-full bg-[#120A30] p-0.5 border border-white/15">
          <button
            type="button"
            data-testid="piano-touch-soft-btn"
            onClick={() => onChangeTouchLevel('soft')}
            className={`px-2.5 py-1 rounded-full text-[11px] font-black cursor-pointer transition-colors ${
              touchLevel === 'soft'
                ? 'bg-[#38BDF8] text-[#082F49]'
                : 'text-purple-200 hover:text-white'
            }`}
          >
            Soft Touch (p)
          </button>
          <button
            type="button"
            data-testid="piano-touch-loud-btn"
            onClick={() => onChangeTouchLevel('firm')}
            className={`px-2.5 py-1 rounded-full text-[11px] font-black cursor-pointer transition-colors ${
              touchLevel === 'firm'
                ? 'bg-[#F4607B] text-white'
                : 'text-purple-200 hover:text-white'
            }`}
          >
            Firm Touch (f)
          </button>
        </div>
      )}

      {showVoice && (
        <div className="inline-flex flex-wrap items-center justify-center gap-1">
          {voicesToShow.map((v) => (
            <button
              key={v.id}
              type="button"
              data-testid={`piano-voice-${v.id}-btn`}
              onClick={() => onSelectVoice(v.id)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold border cursor-pointer transition-colors ${
                selectedVoice === v.id
                  ? 'bg-[#F6D781] text-[#1E104E] border-white'
                  : 'bg-white/10 text-purple-100 border-white/20 hover:bg-white/20'
              }`}
            >
              {v.label}
            </button>
          ))}
          {feature === 'voice_selector' && (
            <span
              data-testid="piano-voices-tried-badge"
              className="px-2 py-0.5 rounded-full bg-[#78C681]/25 border border-[#78C681]/60 text-[#BBF7D0] text-[10px] font-black"
            >
              Tried: {voicesTriedCount}/3
            </span>
          )}
        </div>
      )}

      {showRhythm && (
        <div className="inline-flex flex-wrap items-center justify-center gap-1.5">
          <select
            aria-label="Rhythm style"
            data-testid="piano-rhythm-select"
            value={rhythmStyle}
            onChange={(e) => onSelectRhythmStyle(e.target.value as RhythmStyleId)}
            className="px-2.5 py-1 rounded-full bg-[#120A30] text-purple-100 border border-[#A48BFF]/40 text-[11px] font-extrabold outline-none cursor-pointer"
          >
            {RHYTHM_OPTIONS.map((r) => (
              <option key={r.id} value={r.id}>
                {r.label}
              </option>
            ))}
          </select>

          <div className="inline-flex items-center gap-1 rounded-full bg-[#120A30] px-2 py-0.5 border border-white/15">
            <button
              type="button"
              aria-label="Decrease BPM"
              onClick={() => onChangeBpm(Math.max(60, bpm - 5))}
              className="w-5 h-5 rounded-full bg-white/10 hover:bg-white/20 text-white font-black cursor-pointer"
            >
              -
            </button>
            <span data-testid="piano-rhythm-bpm" className="text-[11px] font-black text-[#F6D781] px-1">
              {bpm} BPM
            </span>
            <button
              type="button"
              aria-label="Increase BPM"
              onClick={() => onChangeBpm(Math.min(110, bpm + 5))}
              className="w-5 h-5 rounded-full bg-white/10 hover:bg-white/20 text-white font-black cursor-pointer"
            >
              +
            </button>
          </div>

          <button
            type="button"
            data-testid="piano-rhythm-toggle-btn"
            onClick={onToggleRhythm}
            className={`px-3 py-1 rounded-full text-[11px] font-black border cursor-pointer transition-colors ${
              rhythmRunning
                ? 'bg-[#78C681] text-[#112A15] border-white'
                : 'bg-[#594EAD] text-white border-[#A48BFF]/60 hover:bg-[#6A5EC4]'
            }`}
          >
            {rhythmRunning ? 'Stop Rhythm' : 'Start Rhythm'}
          </button>
        </div>
      )}

      {showChordMode && (
        <div className="inline-flex items-center gap-1 rounded-full bg-[#120A30] p-0.5 border border-white/15">
          <button
            type="button"
            data-testid="piano-chord-single-btn"
            onClick={() => onChangeChordMode('single_finger')}
            className={`px-2.5 py-1 rounded-full text-[11px] font-black cursor-pointer ${
              chordMode === 'single_finger'
                ? 'bg-[#38BDF8] text-[#082F49]'
                : 'text-purple-200 hover:text-white'
            }`}
          >
            Single-Finger
          </button>
          <button
            type="button"
            data-testid="piano-chord-fingered-btn"
            onClick={() => onChangeChordMode('fingered')}
            className={`px-2.5 py-1 rounded-full text-[11px] font-black cursor-pointer ${
              chordMode === 'fingered'
                ? 'bg-[#F4607B] text-white'
                : 'text-purple-200 hover:text-white'
            }`}
          >
            Fingered Chord
          </button>
        </div>
      )}

      {showSyncro && (
        <div className="inline-flex items-center gap-1.5">
          <button
            type="button"
            data-testid="piano-syncro-btn"
            onClick={onToggleSyncro}
            className={`px-2.5 py-1 rounded-full text-[11px] font-black border cursor-pointer ${
              syncroArmed
                ? 'bg-[#F6D781] text-[#1E104E] border-white animate-pulse'
                : 'bg-white/10 text-purple-100 border-white/25 hover:bg-white/20'
            }`}
          >
            {syncroArmed ? 'Syncro Armed (Play Beat 1!)' : 'Syncro Start'}
          </button>
          <button
            type="button"
            data-testid="piano-countin-btn"
            onClick={onTriggerCountIn}
            className="px-2.5 py-1 rounded-full text-[11px] font-black bg-[#38BDF8]/25 border border-[#38BDF8]/60 text-[#BAE6FD] hover:bg-[#38BDF8]/40 cursor-pointer"
          >
            Count-In (1 Bar)
          </button>
        </div>
      )}

      {showSplitLayer && (
        <div className="inline-flex items-center gap-1 rounded-full bg-[#120A30] p-0.5 border border-white/15">
          <button
            type="button"
            data-testid="piano-split-btn"
            onClick={() => onChangeZoneMode('split')}
            className={`px-2.5 py-1 rounded-full text-[11px] font-black cursor-pointer ${
              zoneMode === 'split'
                ? 'bg-[#38BDF8] text-[#082F49]'
                : 'text-purple-200 hover:text-white'
            }`}
          >
            Split Mode (LH | RH)
          </button>
          <button
            type="button"
            data-testid="piano-layer-btn"
            onClick={() => onChangeZoneMode('layer')}
            className={`px-2.5 py-1 rounded-full text-[11px] font-black cursor-pointer ${
              zoneMode === 'layer'
                ? 'bg-[#F4607B] text-white'
                : 'text-purple-200 hover:text-white'
            }`}
          >
            Layer: Piano + Strings
          </button>
        </div>
      )}

      {showArranger && (
        <div className="inline-flex items-center gap-1">
          <button
            type="button"
            data-testid="piano-intro-btn"
            onClick={onTriggerIntro}
            className={`px-2.5 py-1 rounded-full text-[11px] font-black border cursor-pointer ${
              arrangerPhase === 'intro'
                ? 'bg-[#38BDF8] text-[#082F49] border-white'
                : 'bg-white/10 text-purple-100 border-white/25 hover:bg-white/20'
            }`}
          >
            Intro
          </button>
          <button
            type="button"
            data-testid="piano-fill-btn"
            onClick={onTriggerFill}
            className={`px-2.5 py-1 rounded-full text-[11px] font-black border cursor-pointer ${
              arrangerPhase === 'fill'
                ? 'bg-[#F6D781] text-[#1E104E] border-white'
                : 'bg-white/10 text-purple-100 border-white/25 hover:bg-white/20'
            }`}
          >
            Fill-In
          </button>
          <button
            type="button"
            data-testid="piano-ending-btn"
            onClick={onTriggerEnding}
            className={`px-2.5 py-1 rounded-full text-[11px] font-black border cursor-pointer ${
              arrangerPhase === 'ending'
                ? 'bg-[#F4607B] text-white border-white'
                : 'bg-white/10 text-purple-100 border-white/25 hover:bg-white/20'
            }`}
          >
            Ending
          </button>
        </div>
      )}
    </div>
  );
};
