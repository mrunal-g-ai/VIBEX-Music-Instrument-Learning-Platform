/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ChordShapeVoicing, FingerPlacement } from '../../types/guitarCurriculum';
import { VibexAudioEngine } from '../../services/audioEngine';
import { Volume2, Sparkles, Grid } from 'lucide-react';

interface MasterGuitarFretboardProps {
  chordVoicing?: ChordShapeVoicing | null;
  activeFingerPlacement?: (Omit<FingerPlacement, 'finger'> & { finger: 0 | 1 | 2 | 3 | 4 }) | null;
  highlightedFrets?: { stringIndex: number; fret: number; label?: string; finger?: number }[];
  onStringPluck?: (stringIndex: number, fret: number, freq: number) => void;
  interactive?: boolean;
  viewMode?: 'chord' | 'fretboard';
  onViewModeChange?: (mode: 'chord' | 'fretboard') => void;
  badgeLabel?: string;
}

const FINGER_PILL_COLORS: Record<number, { bg: string; text: string; glow: string }> = {
  0: { bg: '#45D483', text: '#0D0E17', glow: 'rgba(69,212,131,0.75)' },
  1: { bg: '#FACC15', text: '#1A103D', glow: 'rgba(250,204,21,0.8)' },
  2: { bg: '#38BDF8', text: '#0B162C', glow: 'rgba(56,189,248,0.8)' },
  3: { bg: '#C084FC', text: '#FFFFFF', glow: 'rgba(192,132,252,0.85)' },
  4: { bg: '#EC4899', text: '#FFFFFF', glow: 'rgba(236,72,153,0.8)' },
};

// 6 Strings: Standard Tuning (0=Low E, 1=A, 2=D, 3=G, 4=B, 5=High E)
const STRINGS_INFO = [
  { name: 'E2', num: 6, baseFreq: 82.41, thickness: 3.8 },
  { name: 'A2', num: 5, baseFreq: 110.00, thickness: 3.2 },
  { name: 'D3', num: 4, baseFreq: 146.83, thickness: 2.6 },
  { name: 'G3', num: 3, baseFreq: 196.00, thickness: 2.1 },
  { name: 'B3', num: 2, baseFreq: 246.94, thickness: 1.6 },
  { name: 'E4', num: 1, baseFreq: 329.63, thickness: 1.2 },
];

const FRETS_ARRAY = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
const FRET_MARKERS = [3, 5, 7, 9, 12];
const OPEN_MIDI = [40, 45, 50, 55, 59, 64]; // E2, A2, D3, G3, B3, E4
const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

function getNoteLabel(stringIndex: number, fret: number): string {
  const midi = OPEN_MIDI[stringIndex] + fret;
  return `${NOTE_NAMES[midi % 12]}${Math.floor(midi / 12) - 1}`;
}

export const MasterGuitarFretboard: React.FC<MasterGuitarFretboardProps> = ({
  chordVoicing,
  activeFingerPlacement,
  highlightedFrets = [],
  onStringPluck,
  interactive = true,
  viewMode,
  onViewModeChange,
  badgeLabel,
}) => {
  const [pluckedStringIndex, setPluckedStringIndex] = useState<number | null>(null);
  const [selectedSpot, setSelectedSpot] = useState<{
    stringIndex: number;
    fret: number;
    noteLabel: string;
  } | null>(null);
  const [testedStrings, setTestedStrings] = useState<Set<number>>(new Set());
  const [isStrummingAnim, setIsStrummingAnim] = useState<boolean>(false);
  const [strumPickY, setStrumPickY] = useState<number>(0);
  const audioEngine = VibexAudioEngine.getInstance();

  const handlePluck = (stringIndex: number, fret: number) => {
    if (!interactive) return;
    const baseFreq = STRINGS_INFO[stringIndex].baseFreq;
    const freq = baseFreq * Math.pow(2, fret / 12);
    const noteLabel = getNoteLabel(stringIndex, fret);

    setPluckedStringIndex(stringIndex);
    setSelectedSpot({ stringIndex, fret, noteLabel });
    setTestedStrings((prev) => new Set(prev).add(stringIndex));

    audioEngine.playInstrumentNote('guitar', freq, 1200);

    setTimeout(() => {
      setPluckedStringIndex(null);
    }, 350);

    if (onStringPluck) {
      onStringPluck(stringIndex, fret, freq);
    }
  };

  const strumAllStrings = () => {
    setIsStrummingAnim(true);
    STRINGS_INFO.forEach((str, idx) => {
      let targetFret = 0;
      if (chordVoicing) {
        const val = chordVoicing.strings[idx];
        if (val === 'X') return; // muted
        targetFret = typeof val === 'number' ? val : 0;
      }
      setTimeout(() => {
        setStrumPickY(((5 - idx) + 0.5) * (100 / 6));
        handlePluck(idx, targetFret);
      }, idx * 70);
    });

    setTimeout(() => {
      setIsStrummingAnim(false);
    }, STRINGS_INFO.length * 70 + 300);
  };

  return (
    <div className="w-full flex-1 flex flex-col justify-between rounded-[24px] bg-gradient-to-br from-[#FFFDFE] via-[#F8F1F8] to-[#F3E6F6] border border-[#A382F9]/55 p-3 sm:p-5 lg:p-6 gap-3 sm:gap-4 shadow-[0_14px_34px_rgba(196,132,195,0.24)] relative">
      {/* Header Controls — Cherry Blossom Palette */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 sm:gap-2.5 flex-wrap">
          <Grid className="w-4 h-4 text-[#A382F9]" />
          <h4 className="text-sm sm:text-base font-extrabold text-[#690207] tracking-tight">
            Interactive Fretboard
          </h4>
          {(badgeLabel || chordVoicing) && (
            <span className="px-3 py-0.5 rounded-full bg-[#C484C3]/22 border border-[#C068BA]/45 text-[#690207] text-xs font-black shadow-sm">
              {badgeLabel || chordVoicing?.name}
            </span>
          )}
          {selectedSpot && (
            <span
              data-testid="fretboard-selected-note"
              className="px-2.5 py-0.5 rounded-full bg-[#A382F9]/14 border border-[#A382F9]/45 text-[#690207] text-xs font-bold font-mono"
            >
              Str {STRINGS_INFO[selectedSpot.stringIndex].num} · Fret {selectedSpot.fret} → {selectedSpot.noteLabel}
            </span>
          )}
          <span className="md:hidden text-[11px] font-semibold text-[#7D3B62]">
            Swipe fretboard ↔
          </span>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={strumAllStrings}
            disabled={isStrummingAnim}
            className="min-h-[38px] px-3.5 py-1 rounded-full bg-[#F8F1F8] hover:bg-white border border-[#A382F9]/60 disabled:opacity-50 text-[#A382F9] font-extrabold text-xs sm:text-sm transition-colors flex items-center gap-1.5 shadow-sm cursor-pointer"
          >
            <Volume2 className="w-3.5 h-3.5 text-[#A382F9]" />
            <span>{isStrummingAnim ? 'Strumming...' : 'Strum'}</span>
          </button>
          {viewMode && onViewModeChange && (
            <div className="inline-flex items-center gap-1 rounded-full bg-[#F8F1F8] p-1 border border-[#C484C3]/65 shadow-sm">
              <button
                type="button"
                data-testid="guitar-view-chord"
                onClick={() => onViewModeChange('chord')}
                className={`px-3 py-1 rounded-full text-xs font-black transition cursor-pointer ${
                  viewMode === 'chord'
                    ? 'bg-[#A382F9] text-white shadow-[0_4px_12px_rgba(163,130,249,0.36)]'
                    : 'text-[#690207] hover:bg-white/80'
                }`}
              >
                Chord View
              </button>
              <button
                type="button"
                data-testid="guitar-view-fretboard"
                onClick={() => onViewModeChange('fretboard')}
                className={`px-3 py-1 rounded-full text-xs font-black transition cursor-pointer ${
                  viewMode === 'fretboard'
                    ? 'bg-[#A382F9] text-white shadow-[0_4px_12px_rgba(163,130,249,0.36)]'
                    : 'text-[#690207] hover:bg-white/80'
                }`}
              >
                Fretboard View
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Fretboard Canvas Container with Wooden Headstock on the Left (internal scroll only on mobile) */}
      <div className="relative w-full max-w-full bg-gradient-to-r from-[#2D1812] via-[#3A2117] to-[#26140F] rounded-2xl border border-[#5B3B2E] p-2.5 sm:p-3 overflow-x-auto select-none shadow-inner flex items-stretch gap-0">
        {/* Left Guitar Headstock */}
        <div className="w-10 sm:w-14 shrink-0 rounded-l-xl bg-gradient-to-r from-[#D99B52] via-[#C8843F] to-[#A6672B] border-r-4 border-[#FAF6EE] flex flex-col justify-around py-2 px-1 shadow-md">
          {[1, 2, 3].map((p) => (
            <div key={`peg-l-${p}`} className="flex items-center justify-between">
              <span className="w-2.5 h-2.5 rounded-full bg-[#E5E7EB] border border-[#6B7280] shadow" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#E5E7EB] border border-[#6B7280] shadow" />
            </div>
          ))}
        </div>

        <div className="relative flex-1 min-w-[560px] md:min-w-0 w-full min-h-[250px] sm:min-h-[290px] lg:min-h-[340px] xl:min-h-[380px] flex flex-col justify-between py-2">
          {/* Fret Position Markers Inlaid in Rosewood (aligned with fret click zones) */}
          <div className="absolute inset-0 pl-11 sm:pl-12 pointer-events-none flex">
            {FRETS_ARRAY.map((fret) => {
              const hasMarker = FRET_MARKERS.includes(fret);
              const isDoubleDot = fret === 12;
              return (
                <div
                  key={`marker-${fret}`}
                  className="flex-1 flex flex-col items-center justify-center relative"
                >
                  {hasMarker && !isDoubleDot && (
                    <span className="w-3 h-3 rounded-full bg-[#E5DFD5]/40 border border-[#FAF6EE]/50 shadow-sm" />
                  )}
                  {isDoubleDot && (
                    <div className="flex flex-col gap-6">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#E5DFD5]/40 border border-[#FAF6EE]/50" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#E5DFD5]/40 border border-[#FAF6EE]/50" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Fret Wires (Vertical metal dividers aligned with fret click zones) */}
          <div className="absolute inset-0 pl-11 sm:pl-12 pointer-events-none flex">
            {FRETS_ARRAY.map((fret) => (
              <div
                key={`wire-${fret}`}
                className={`flex-1 border-r flex flex-col justify-end pb-0.5 pr-1 ${
                  fret === 0
                    ? 'border-r-4 border-r-[#E5DFD5]/90 shadow-[0_0_10px_rgba(255,255,255,0.4)]' // The Nut
                    : 'border-r-2 border-r-[#8B939C]/60 shadow-[1px_0_2px_rgba(0,0,0,0.6)]'
                }`}
              >
                <span className="text-[11px] sm:text-xs font-mono text-[#A9A8BA]/85 self-center">
                  {fret === 0 ? '0' : fret}
                </span>
              </div>
            ))}
          </div>

          {/* Animated Strum Pick Indicator */}
          {isStrummingAnim && (
            <div
              className="absolute left-11 sm:left-12 z-30 pointer-events-none transition-all duration-75 -translate-y-1/2 flex items-center gap-1.5"
              style={{ top: `${strumPickY}%` }}
            >
              <div className="w-3.5 h-3.5 rotate-45 bg-[#FF8066] border border-[#FAF6EE] rounded-sm shadow-[0_0_12px_#FF8066]" />
              <span className="text-[9px] font-mono font-bold text-[#FF8066] bg-[#0D0E17]/90 px-1.5 py-0.5 rounded border border-[#FF8066]/40 shadow-sm">
                Pick
              </span>
            </div>
          )}

          {/* 6 Guitar Strings (Horizontal, High e at top to Low E at bottom) */}
          {[5, 4, 3, 2, 1, 0].map((stringIdx) => {
            const str = STRINGS_INFO[stringIdx];
            const isPlucked = pluckedStringIndex === stringIdx;

            // Determine if chord voicing has this string muted or fretted
            let chordFret: number | 'X' | null = null;
            let chordFinger: number | null = null;
            if (chordVoicing) {
              chordFret = chordVoicing.strings[stringIdx];
              chordFinger = chordVoicing.fingers[stringIdx];
            }

            // Determine if active single finger placement targets this string
            const isTargetedBySingleFinger =
              activeFingerPlacement && activeFingerPlacement.stringIndex === stringIdx;

            return (
              <div
                key={str.name}
                className="relative w-full flex-1 min-h-[38px] sm:min-h-[44px] lg:min-h-[52px] flex items-center z-10"
              >
                {/* String Label Tag */}
                <div className="w-11 sm:w-12 flex-shrink-0 flex items-center justify-between pr-2 text-xs font-mono font-bold text-[#A9A8BA]">
                  <span>{str.num}</span>
                  <span className="text-[11px] text-[#FF8066]">{str.name}</span>
                </div>

                {/* String Line */}
                <div className="relative flex-1 h-full flex items-center">
                  <div
                    className={`w-full transition-all duration-75 ${
                      isPlucked
                        ? 'bg-[#54D6C3] shadow-[0_0_12px_#54D6C3] scale-y-125'
                        : 'bg-gradient-to-r from-[#D1D5DB] via-[#9CA3AF] to-[#6B7280]'
                    }`}
                    style={{ height: `${str.thickness}px` }}
                  />

                  {/* Fret Click Zones (0 to 12) */}
                  <div className="absolute inset-0 flex">
                    {FRETS_ARRAY.map((fret) => {
                      const isChordNote =
                        chordFret === fret && typeof chordFret === 'number';
                      const isSingleFinger =
                        isTargetedBySingleFinger &&
                        activeFingerPlacement?.fret === fret;
                      const highlightMatch = highlightedFrets.find(
                        (h) => h.stringIndex === stringIdx && h.fret === fret
                      );
                      const isHighlighted = Boolean(highlightMatch);
                      const isSelected =
                        selectedSpot?.stringIndex === stringIdx && selectedSpot?.fret === fret;

                      const shouldRenderDot =
                        isChordNote || isSingleFinger || isHighlighted;

                      let displayBadge: string | number = chordFinger ?? '●';
                      if (isSingleFinger && activeFingerPlacement) {
                        displayBadge =
                          activeFingerPlacement.fret === 0
                            ? getNoteLabel(stringIdx, 0)
                            : activeFingerPlacement.finger || getNoteLabel(stringIdx, fret);
                      } else if (highlightMatch) {
                        displayBadge =
                          highlightMatch.finger && highlightMatch.finger > 0
                            ? `F${highlightMatch.finger}`
                            : highlightMatch.label || getNoteLabel(stringIdx, fret);
                      }

                      return (
                        <button
                          type="button"
                          key={`click-${stringIdx}-${fret}`}
                          data-testid={`fret-${stringIdx}-${fret}`}
                          aria-label={`String ${str.num} ${str.name} Fret ${fret} ${getNoteLabel(stringIdx, fret)}`}
                          onClick={() => handlePluck(stringIdx, fret)}
                          className={`flex-1 h-full flex items-center justify-center cursor-pointer group hover:bg-[#8067FF]/15 transition-colors relative ${
                            isSelected ? 'bg-[#54D6C3]/15' : ''
                          }`}
                        >
                          {/* Muted String Indicator on Nut (X) */}
                          {fret === 0 && chordFret === 'X' && (
                            <span className="w-5 h-5 rounded-full bg-[#EF4444]/20 border border-[#EF4444] text-[#EF4444] text-xs font-bold flex items-center justify-center shadow-md">
                              ✕
                            </span>
                          )}

                          {/* Open String Ringing Indicator (O) for chord voicings */}
                          {fret === 0 && chordFret === 0 && !shouldRenderDot && (
                            <span className="w-5 h-5 rounded-full bg-[#45D483]/20 border border-[#45D483] text-[#45D483] text-xs font-bold flex items-center justify-center shadow-md">
                              ○
                            </span>
                          )}

                          {/* Active Target Marker (Open String OR Fretted Note) */}
                          {shouldRenderDot && (() => {
                            const fNum =
                              isSingleFinger && activeFingerPlacement
                                ? activeFingerPlacement.finger
                                : highlightMatch?.finger ?? chordFinger ?? 1;
                            const pillStyle = FINGER_PILL_COLORS[fNum] ?? FINGER_PILL_COLORS[1];
                            return (
                              <div className="relative flex items-center justify-center animate-in zoom-in-50 duration-200">
                                <span
                                  className="absolute -inset-1 rounded-full blur-sm animate-pulse"
                                  style={{ backgroundColor: pillStyle.glow }}
                                />
                                <span
                                  style={{
                                    backgroundColor: pillStyle.bg,
                                    color: pillStyle.text,
                                    boxShadow: `0 0 12px ${pillStyle.glow}`,
                                  }}
                                  className="relative min-w-7 h-7 sm:min-w-8 sm:h-8 lg:min-w-9 lg:h-9 px-1 rounded-full border-2 border-white font-black text-xs sm:text-sm font-mono flex items-center justify-center shadow-lg"
                                >
                                  {displayBadge}
                                </span>
                              </div>
                            );
                          })()}

                          {/* Clicked Spot Marker (when not already highlighted) */}
                          {!shouldRenderDot && isSelected && (
                            <span className="relative min-w-7 h-7 sm:min-w-8 sm:h-8 px-1 rounded-full bg-[#54D6C3]/85 border border-white text-[#0D0E17] font-extrabold text-[11px] font-mono flex items-center justify-center shadow">
                              {getNoteLabel(stringIdx, fret)}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Individual String Testing Matrix (hidden in clean reference viewMode) */}
      {chordVoicing && !viewMode && (
        <div className="p-3 bg-[#FFFDFE] rounded-xl border border-[#C484C3]/55 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#A382F9]" />
            <span className="text-[#690207] font-bold">Individual String Clarity Test:</span>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            {STRINGS_INFO.map((str, idx) => {
              const isTested = testedStrings.has(idx);
              const isMuted = chordVoicing.strings[idx] === 'X';
              return (
                <button
                  key={`test-${idx}`}
                  onClick={() => {
                    const f = chordVoicing.strings[idx];
                    handlePluck(idx, typeof f === 'number' ? f : 0);
                  }}
                  className={`px-2.5 py-1 rounded-md font-mono text-[11px] font-bold border transition-all cursor-pointer ${
                    isMuted
                      ? 'bg-[#AB0F14]/10 border-[#AB0F14]/40 text-[#AB0F14]'
                      : isTested
                      ? 'bg-[#2E8B57]/15 border-[#2E8B57] text-[#1F6A40]'
                      : 'bg-[#F8F1F8] border-[#C484C3]/50 text-[#690207] hover:bg-white'
                  }`}
                >
                  Str {str.num}: {isMuted ? '✕' : typeof chordVoicing.strings[idx] === 'number' ? `F${chordVoicing.strings[idx]}` : '0'}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
