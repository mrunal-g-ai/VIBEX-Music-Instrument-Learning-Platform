/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo, useState } from 'react';
import { ArrangementNote, NoteFeedbackState } from '../../types/songs';
import { PianoSheetMusic } from './PianoSheetMusic';

interface PianoRollProps {
  notes: ArrangementNote[];
  currentTimeSec: number;
  durationSec?: number;
  tempoBpm?: number;
  feedbackMap: Map<number, NoteFeedbackState>;
  activeNoteIndex: number | null;
  onTapNote: (note: ArrangementNote) => void;
}

const NOTE_NAMES_SHARP = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

function isBlackMidi(midi: number): boolean {
  return [1, 3, 6, 8, 10].includes(((midi % 12) + 12) % 12);
}

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

function midiToLabel(midi: number): string {
  const name = NOTE_NAMES_SHARP[((midi % 12) + 12) % 12];
  const octave = Math.floor(midi / 12) - 1;
  return `${name}${octave}`;
}

export const PianoRoll: React.FC<PianoRollProps> = ({
  notes,
  currentTimeSec,
  durationSec = 30,
  tempoBpm = 90,
  feedbackMap,
  activeNoteIndex,
  onTapNote,
}) => {
  const [viewMode, setViewMode] = useState<'tiles' | 'sheet'>('tiles');

  const { minMidi, maxMidi, whiteKeys, blackKeys } = useMemo(() => {
    const midis = notes.map((n) => n.midi).filter((m) => m >= 36 && m <= 96);
    const minNote = midis.length ? Math.min(...midis) : 60;
    const startOctave = minNote < 55 ? 3 : 4;
    const low = (startOctave + 1) * 12;
    const high = low + 24;

    const whites: Array<{ midi: number; label: string; whiteIdx: number }> = [];
    const blacks: Array<{ midi: number; label: string; leftPct: number }> = [];

    for (let m = low; m <= high; m++) {
      if (!isBlackMidi(m)) {
        whites.push({ midi: m, label: midiToLabel(m), whiteIdx: whites.length });
      }
    }

    const totalWhite = whites.length;
    let wCount = 0;
    for (let m = low; m <= high; m++) {
      if (!isBlackMidi(m)) {
        wCount++;
      } else {
        blacks.push({ midi: m, label: midiToLabel(m), leftPct: (wCount / totalWhite) * 100 });
      }
    }

    return { minMidi: low, maxMidi: high, whiteKeys: whites, blackKeys: blacks };
  }, [notes]);

  const totalWhite = whiteKeys.length;

  const getKeyPositionPct = (midi: number): { leftPct: number; widthPct: number } => {
    const clamped = Math.max(minMidi, Math.min(maxMidi, midi));
    const bk = blackKeys.find((b) => b.midi === clamped);
    if (bk) {
      const w = (100 / totalWhite) * 0.62;
      return { leftPct: bk.leftPct - w / 2, widthPct: w };
    }
    const wk = whiteKeys.find((w) => w.midi === clamped);
    const w = 100 / totalWhite;
    return { leftPct: (wk ? wk.whiteIdx : 0) * w, widthPct: w };
  };

  const WINDOW_SEC = 3.0;
  const upcomingNotes = useMemo(() => {
    return notes
      .map((note, idx) => ({ note, idx }))
      .filter(({ note }) => {
        const end = note.startTimeSec + note.durationSec;
        return end >= currentTimeSec - 0.15 && note.startTimeSec <= currentTimeSec + WINDOW_SEC;
      });
  }, [notes, currentTimeSec]);

  const activeLeftMidis = new Set<number>();
  const activeRightMidis = new Set<number>();
  upcomingNotes.forEach(({ note }) => {
    if (
      currentTimeSec >= note.startTimeSec - 0.08 &&
      currentTimeSec <= note.startTimeSec + note.durationSec
    ) {
      if (note.hand === 'LH' || (note.hand !== 'RH' && note.midi < 60)) {
        activeLeftMidis.add(note.midi);
      } else {
        activeRightMidis.add(note.midi);
      }
    }
  });

  const nextNote =
    upcomingNotes.find(({ note }) => note.startTimeSec + note.durationSec >= currentTimeSec)?.note ||
    null;

  return (
    <div
      data-testid="piano-roll-stage"
      className="flex-1 min-h-0 w-full flex flex-col rounded-[26px] bg-gradient-to-b from-[#23165B]/88 to-[#190E42]/92 border border-[#A48BFF]/40 overflow-hidden shadow-[inset_0_1px_20px_rgba(167,139,250,0.22),0_18px_46px_rgba(10,6,34,0.52)] backdrop-blur-md select-none"
    >
      {/* Top Info Ribbon + Tiles / Music Sheet Segmented Switch */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 sm:px-5 py-2 bg-white/8 border-b border-white/12 text-[11px] sm:text-xs font-bold text-white/90">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#22D3EE] shadow-[0_0_8px_#22D3EE]" />
            Left Hand
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#D946EF] shadow-[0_0_8px_#D946EF]" />
            Right Hand
          </span>
        </div>

        {/* Segmented Mode Switch: Tiles | Music Sheet */}
        <div
          role="tablist"
          aria-label="Piano notation view"
          className="inline-flex items-center p-0.5 rounded-full bg-[#140C36]/90 border border-[#A48BFF]/35"
        >
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'tiles'}
            data-testid="piano-song-mode-tiles"
            onClick={() => setViewMode('tiles')}
            className={`px-3.5 py-1 rounded-full text-[11px] font-black transition-all cursor-pointer ${
              viewMode === 'tiles'
                ? 'bg-gradient-to-r from-[#7C3AED] to-[#EC4899] text-white shadow-sm'
                : 'text-white/75 hover:text-white'
            }`}
          >
            Tiles
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'sheet'}
            data-testid="piano-song-mode-sheet"
            onClick={() => setViewMode('sheet')}
            className={`px-3.5 py-1 rounded-full text-[11px] font-black transition-all cursor-pointer ${
              viewMode === 'sheet'
                ? 'bg-gradient-to-r from-[#7C3AED] to-[#EC4899] text-white shadow-sm'
                : 'text-white/75 hover:text-white'
            }`}
          >
            Music Sheet
          </button>
        </div>

        {nextNote ? (
          <span className="hidden md:inline-flex px-2.5 py-0.5 rounded-full bg-[#594EAD]/75 border border-white/15 text-[#F6D781] tabular-nums">
            Next: {nextNote.pitch} {nextNote.finger ? `· Finger ${nextNote.finger}` : ''}
          </span>
        ) : (
          <span className="hidden md:inline-block w-12" />
        )}
      </div>

      {/* Synchronized Scrollable Area on Mobile (Tiles + Keybed align 1:1) */}
      <div className="flex-1 min-h-0 w-full overflow-x-auto flex flex-col">
        <div className="flex-1 min-h-0 min-w-[640px] sm:min-w-0 w-full flex flex-col">
          {viewMode === 'sheet' ? (
            <PianoSheetMusic
              notes={notes}
              currentTimeSec={currentTimeSec}
              durationSec={durationSec}
              tempoBpm={tempoBpm}
              feedbackMap={feedbackMap}
              activeNoteIndex={activeNoteIndex}
              onTapNote={onTapNote}
            />
          ) : (
            /* Falling Note Waterfall Highway */
            <div
              data-testid="piano-falling-tiles"
              className="relative flex-1 min-h-[120px] bg-gradient-to-b from-[#170F38] via-[#211550] to-[#2B1B66] overflow-hidden"
            >
              {/* Vertical lane guides */}
              <div className="absolute inset-0 flex pointer-events-none">
                {whiteKeys.map((wk) => (
                  <div key={wk.midi} className="flex-1 border-r border-white/7" />
                ))}
              </div>

              {/* Horizontal beat grid */}
              <div className="pointer-events-none absolute inset-x-0 top-1/4 border-t border-white/6" />
              <div className="pointer-events-none absolute inset-x-0 top-2/4 border-t border-white/6" />
              <div className="pointer-events-none absolute inset-x-0 top-3/4 border-t border-white/6" />

              {/* Glowing Falling Note Pills (Cyan LH / Purple-Pink RH) */}
              {upcomingNotes.map(({ note, idx }) => {
                const { leftPct, widthPct } = getKeyPositionPct(note.midi);
                const timeToHit = note.startTimeSec - currentTimeSec;
                const bottomPct = (timeToHit / WINDOW_SEC) * 100;
                const heightPct = Math.max(9, (note.durationSec / WINDOW_SEC) * 100);
                const state = feedbackMap.get(idx);
                const isLeftHand =
                  note.hand === 'LH' || (note.hand !== 'RH' && note.midi < 60);

                let barGradient = isLeftHand
                  ? 'linear-gradient(180deg, #67E8F9 0%, #0EA5E9 100%)'
                  : 'linear-gradient(180deg, #D8B4FE 0%, #EC4899 100%)';
                let glowColor = isLeftHand
                  ? 'rgba(34,211,238,0.65)'
                  : 'rgba(217,70,239,0.65)';
                if (state === 'correct') {
                  barGradient = 'linear-gradient(180deg, #86EFAC 0%, #22C55E 100%)';
                  glowColor = 'rgba(34,197,94,0.75)';
                } else if (state === 'timing_warn') {
                  barGradient = 'linear-gradient(180deg, #FDE68A 0%, #F59E0B 100%)';
                  glowColor = 'rgba(245,158,11,0.7)';
                } else if (state === 'missed') {
                  barGradient = 'linear-gradient(180deg, #FDA4AF 0%, #EF4444 100%)';
                  glowColor = 'rgba(239,68,68,0.75)';
                }

                const isActive =
                  activeNoteIndex === idx ||
                  (timeToHit <= 0.08 && timeToHit + note.durationSec >= 0);

                return (
                  <button
                    key={`${idx}-${note.startTimeSec}`}
                    type="button"
                    data-testid={`falling-tile-${idx}`}
                    data-hand={isLeftHand ? 'LH' : 'RH'}
                    onClick={() => onTapNote(note)}
                    style={{
                      left: `calc(${leftPct}% + 2px)`,
                      width: `calc(${widthPct}% - 4px)`,
                      bottom: `${bottomPct}%`,
                      height: `${heightPct}%`,
                      background: barGradient,
                      boxShadow: `0 6px 18px ${glowColor}, inset 0 2px 0 rgba(255,255,255,0.48)`,
                    }}
                    className={`absolute rounded-xl px-0.5 flex flex-col items-center justify-end pb-1.5 text-[10px] sm:text-xs font-black text-white transition-shadow motion-reduce:transition-none cursor-pointer ${
                      isActive ? 'ring-2 ring-white brightness-110' : 'opacity-95'
                    }`}
                  >
                    <span className="truncate leading-none drop-shadow">{note.pitch}</span>
                  </button>
                );
              })}

              {/* Glowing Horizontal Hit Line */}
              <div className="pointer-events-none absolute bottom-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#22D3EE] via-[#D946EF] to-[#F4607B] shadow-[0_0_16px_3px_#D946EF]" />
            </div>
          )}

          {/* Interactive 3D Grand Piano Keybed */}
          <div className="relative h-28 sm:h-36 md:h-40 w-full bg-gradient-to-b from-[#1A0F3B] to-[#0D0722] px-2 pb-2 pt-1.5 shadow-[inset_0_4px_12px_rgba(0,0,0,0.65)] shrink-0">
            <div className="relative flex w-full h-full rounded-b-xl overflow-hidden">
              {whiteKeys.map((wk) => {
                const litLeft = activeLeftMidis.has(wk.midi);
                const litRight = activeRightMidis.has(wk.midi);
                return (
                  <button
                    key={wk.midi}
                    type="button"
                    data-testid={`song-piano-key-${wk.label}`}
                    data-active={litLeft || litRight ? 'true' : 'false'}
                    onClick={() =>
                      onTapNote({
                        pitch: wk.label,
                        noteName: wk.label.replace(/\d+$/, ''),
                        octave: Math.floor(wk.midi / 12) - 1,
                        midi: wk.midi,
                        freq: midiToFreq(wk.midi),
                        startTimeSec: currentTimeSec,
                        durationSec: 0.45,
                        section: 'Free Tap',
                        hand: wk.midi < 60 ? 'LH' : 'RH',
                      })
                    }
                    className={`flex-1 h-full mx-[1.5px] rounded-b-xl border transition-all motion-reduce:transition-none flex flex-col items-center justify-end pb-2 text-[10px] sm:text-xs font-black cursor-pointer ${
                      litLeft
                        ? 'bg-gradient-to-b from-[#A5F3FC] via-[#22D3EE] to-[#0284C7] text-white border-white shadow-[0_0_24px_rgba(34,211,238,0.9),inset_0_-4px_0_rgba(3,105,161,0.45)] translate-y-[1px]'
                        : litRight
                        ? 'bg-gradient-to-b from-[#F5D0FE] via-[#D946EF] to-[#9333EA] text-white border-white shadow-[0_0_24px_rgba(217,70,239,0.9),inset_0_-4px_0_rgba(107,33,168,0.45)] translate-y-[1px]'
                        : 'bg-gradient-to-b from-[#FFFFFF] via-[#F7F4FF] to-[#DFD5F8] hover:from-[#FFF8FC] text-[#352668] border-[#B9ACEA] shadow-[inset_0_-6px_0_rgba(130,110,195,0.28),0_3px_6px_rgba(0,0,0,0.28)]'
                    }`}
                  >
                    <span className="tracking-tight">{wk.label}</span>
                  </button>
                );
              })}

              {/* Ebony Black Keys Overlay */}
              {blackKeys.map((bk) => {
                const litLeft = activeLeftMidis.has(bk.midi);
                const litRight = activeRightMidis.has(bk.midi);
                const widthPct = (100 / totalWhite) * 0.6;
                return (
                  <button
                    key={bk.midi}
                    type="button"
                    data-testid={`song-piano-key-${bk.label}`}
                    data-active={litLeft || litRight ? 'true' : 'false'}
                    onClick={() =>
                      onTapNote({
                        pitch: bk.label,
                        noteName: bk.label.replace(/\d+$/, ''),
                        octave: Math.floor(bk.midi / 12) - 1,
                        midi: bk.midi,
                        freq: midiToFreq(bk.midi),
                        startTimeSec: currentTimeSec,
                        durationSec: 0.45,
                        section: 'Free Tap',
                        hand: bk.midi < 60 ? 'LH' : 'RH',
                      })
                    }
                    style={{
                      left: `${bk.leftPct - widthPct / 2}%`,
                      width: `${widthPct}%`,
                    }}
                    className={`absolute top-0 h-[58%] rounded-b-lg border z-20 flex items-end justify-center pb-1.5 text-[8px] sm:text-[9px] font-extrabold transition-all motion-reduce:transition-none cursor-pointer ${
                      litLeft
                        ? 'bg-gradient-to-b from-[#67E8F9] to-[#0284C7] text-white border-white shadow-[0_0_16px_#22D3EE]'
                        : litRight
                        ? 'bg-gradient-to-b from-[#F0ABFC] to-[#9333EA] text-white border-white shadow-[0_0_16px_#D946EF]'
                        : 'bg-gradient-to-b from-[#3B2E68] via-[#1C133B] to-[#0D0820] text-white/80 border-[#5B4B94] shadow-[0_4px_10px_rgba(0,0,0,0.6),inset_0_-3px_0_rgba(255,255,255,0.12)] hover:brightness-125'
                    }`}
                  >
                    {bk.label.replace(/\d+$/, '')}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
