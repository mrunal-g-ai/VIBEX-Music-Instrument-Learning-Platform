/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { VibexAudioEngine } from '../../services/audioEngine';
import { PracticeTargetData } from './PracticeTarget';

export interface InteractiveFretboardProps {
  activeTarget: PracticeTargetData | null;
  nextTarget?: PracticeTargetData | null;
  activeStringNum?: number; // 1 to 6 (6 is Low E, 1 is High E)
  pickDirection?: 'down' | 'up' | 'alternate';
  isCountdownActive?: boolean;
  countdownValue?: number | string;
  onPluckTarget?: (stringNum: number, fret: number, finger?: number) => void;
  chordVoicing?: {
    name?: string;
    strings: (number | 'X')[]; // [Str 6, Str 5, Str 4, Str 3, Str 2, Str 1]
    fingers: (number | null)[];
  } | null;
  highlightedFrets?: { stringNum: number; fret: number; finger?: number; label?: string }[];
  maxFrets?: number; // 5 or 12
  isInteractive?: boolean;
}

// 6 Strings: Standard Tuning (Index 0 = String 6 Low E, Index 5 = String 1 High E)
const STRINGS = [
  { stringNum: 6, name: 'E', octave: '2', baseFreq: 82.41, thickness: 4.0 },
  { stringNum: 5, name: 'A', octave: '2', baseFreq: 110.00, thickness: 3.4 },
  { stringNum: 4, name: 'D', octave: '3', baseFreq: 146.83, thickness: 2.8 },
  { stringNum: 3, name: 'G', octave: '3', baseFreq: 196.00, thickness: 2.2 },
  { stringNum: 2, name: 'B', octave: '3', baseFreq: 246.94, thickness: 1.6 },
  { stringNum: 1, name: 'E', octave: '4', baseFreq: 329.63, thickness: 1.2 },
];

const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

function getNoteName(baseFreq: number, fret: number): string {
  const noteIndex = Math.round(12 * Math.log2((baseFreq * Math.pow(2, fret / 12)) / 440) + 69);
  const name = NOTE_NAMES[noteIndex % 12];
  const octave = Math.floor(noteIndex / 12) - 1;
  return `${name}${octave}`;
}

export const InteractiveFretboard: React.FC<InteractiveFretboardProps> = ({
  activeTarget,
  nextTarget,
  activeStringNum,
  pickDirection = 'down',
  isCountdownActive = false,
  countdownValue = 3,
  onPluckTarget,
  chordVoicing,
  highlightedFrets = [],
  maxFrets = 7, // Focus on beginner frets 0-7 by default for maximum clarity and screen real-estate
  isInteractive = true,
}) => {
  const [pluckedString, setPluckedString] = useState<number | null>(null);
  const [animatedPickY, setAnimatedPickY] = useState<number>(0);
  const [showPickPulse, setShowPickPulse] = useState<boolean>(false);
  const audioEngine = VibexAudioEngine.getInstance();

  const fretsArray = Array.from({ length: maxFrets + 1 }, (_, i) => i); // [0, 1, 2, ..., maxFrets]
  const fretMarkers = [3, 5, 7, 9, 12];

  // Pluck a specific string and fret
  const handlePluck = (stringNum: number, fret: number, finger?: number) => {
    if (!isInteractive) return;

    const stringObj = STRINGS.find((s) => s.stringNum === stringNum);
    if (!stringObj) return;

    const freq = stringObj.baseFreq * Math.pow(2, fret / 12);
    audioEngine.playInstrumentNote('guitar', freq, 1000);

    setPluckedString(stringNum);
    setShowPickPulse(true);

    // Calculate Y offset for pick indicator
    const strIndex = STRINGS.findIndex((s) => s.stringNum === stringNum);
    setAnimatedPickY(strIndex * 46 + 18);

    setTimeout(() => {
      setPluckedString(null);
      setShowPickPulse(false);
    }, 350);

    if (onPluckTarget) {
      onPluckTarget(stringNum, fret, finger);
    }
  };

  // Sync active string highlight to active target if activeStringNum is not explicitly provided
  const effectiveActiveString = activeStringNum ?? activeTarget?.stringNum;

  return (
    <div className="w-full flex-1 flex flex-col justify-center select-none relative">
      {/* 1. TOP GUIDANCE BAR: PICKING & ACTIVE STRING BANNER */}
      <div className="flex items-center justify-between px-3 py-2 bg-[#121420] border-t border-x border-[#303348] rounded-t-2xl text-xs">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#FF8066] animate-pulse" />
          <span className="font-mono text-[#A9A8BA] font-bold">
            {effectiveActiveString ? (
              <span>
                ACTIVE STRING:{' '}
                <span className="text-[#FF8066]">
                  {effectiveActiveString} ({STRINGS.find((s) => s.stringNum === effectiveActiveString)?.name})
                </span>
              </span>
            ) : (
              <span>INTERACTIVE FRETBOARD</span>
            )}
          </span>
        </div>

        {/* Picking Direction Guidance */}
        {activeTarget?.pickDirection && (
          <div className="flex items-center gap-1.5 font-mono text-[11px] bg-[#0D0E17] px-2.5 py-1 rounded-lg border border-[#FF8066]/40 text-[#FF8066] font-bold animate-in fade-in">
            <span>PICK:</span>
            <span>
              {activeTarget.pickDirection === 'down'
                ? '↓ Downstroke'
                : activeTarget.pickDirection === 'up'
                ? '↑ Upstroke'
                : '↓↑ Alternate'}
            </span>
          </div>
        )}
      </div>

      {/* 2. MAIN FRETBOARD WOOD SLAB */}
      <div className="relative w-full bg-gradient-to-r from-[#18110D] via-[#221611] to-[#18110D] border-2 border-[#3D291F] rounded-b-2xl p-3 sm:p-5 overflow-x-auto shadow-2xl min-h-[290px] flex flex-col justify-between">
        {/* COUNTDOWN OVERLAY (e.g. 3, 2, 1, GO) */}
        {isCountdownActive && (
          <div className="absolute inset-0 bg-[#0D0E17]/85 backdrop-blur-sm z-40 flex flex-col items-center justify-center animate-in fade-in duration-100">
            <span className="text-xs font-mono font-bold text-[#FF8066] uppercase tracking-widest mb-1">
              GET READY
            </span>
            <div className="text-6xl sm:text-7xl font-black text-[#F6F4FF] animate-pulse">
              {countdownValue}
            </div>
            <p className="text-xs font-mono text-[#A9A8BA] mt-2">
              Position your fretting hand and hold the pick
            </p>
          </div>
        )}

        {/* Fretboard Inner Neck */}
        <div className="relative min-w-[620px] h-full flex flex-col justify-between py-2">
          {/* Fret Markers Inlays (Pearloid dots at frets 3, 5, 7, 9, 12) */}
          <div className="absolute inset-0 pointer-events-none flex">
            {fretsArray.map((fret) => {
              const hasMarker = fretMarkers.includes(fret);
              return (
                <div key={`dot-${fret}`} className="flex-1 flex items-center justify-center relative">
                  {hasMarker && (
                    <div className="w-3.5 h-3.5 rounded-full bg-[#E5DFD5]/35 border border-[#FAF6EE]/50 shadow-inner" />
                  )}
                </div>
              );
            })}
          </div>

          {/* Fret Wires (Vertical metal dividers with fret numbers) */}
          <div className="absolute inset-0 pointer-events-none flex">
            {fretsArray.map((fret) => (
              <div
                key={`wire-${fret}`}
                className={`flex-1 flex flex-col justify-between pb-1 ${
                  fret === 0
                    ? 'border-r-8 border-r-[#ECE6D9] shadow-[0_0_12px_rgba(255,255,255,0.45)]' // The Nut
                    : 'border-r-2 border-r-[#9AA1AC]/70 shadow-[1px_0_3px_rgba(0,0,0,0.8)]' // Metal Fretwire
                }`}
              >
                {/* Top Fret Number Header */}
                <div className="text-center font-mono font-bold text-[10px] text-[#A9A8BA]/60 pt-0.5">
                  {fret === 0 ? 'NUT' : `F${fret}`}
                </div>
                {/* Bottom Fret Number Footer */}
                <div className="text-center font-mono text-[9px] text-[#A9A8BA]/40 pb-0.5">
                  {fret === 0 ? '' : fret}
                </div>
              </div>
            ))}
          </div>

          {/* Animated Pick Strum Indicator */}
          {showPickPulse && (
            <div
              className="absolute left-6 z-30 pointer-events-none transition-all duration-75 flex items-center gap-1.5"
              style={{ top: `${animatedPickY}px` }}
            >
              <div className="w-4 h-4 rotate-45 bg-[#FF8066] border border-white rounded-sm shadow-[0_0_15px_#FF8066]" />
              <span className="text-[10px] font-mono font-black text-[#0D0E17] bg-[#FF8066] px-1.5 py-0.5 rounded shadow">
                PICK
              </span>
            </div>
          )}

          {/* 6 Guitar Strings (Horizontal) */}
          <div className="flex flex-col justify-around gap-2 z-10 my-auto">
            {STRINGS.map((str, strIdx) => {
              const isStringPlucked = pluckedString === str.stringNum;
              const isThisStringActive = effectiveActiveString === str.stringNum;

              // Check chord voicing data if provided
              const chordFret = chordVoicing?.strings?.[strIdx];
              const chordFinger = chordVoicing?.fingers?.[strIdx];

              return (
                <div key={str.stringNum} className="relative w-full h-9 flex items-center">
                  {/* Left String Headstock Label */}
                  <div
                    className={`w-14 shrink-0 flex items-center justify-between pr-2 text-xs font-mono font-extrabold transition-colors ${
                      isThisStringActive ? 'text-[#FF8066]' : 'text-[#A9A8BA]'
                    }`}
                  >
                    <span className="text-sm font-black">{str.stringNum}</span>
                    <span
                      className={`text-[11px] px-1 rounded ${
                        isThisStringActive ? 'bg-[#FF8066]/20 text-[#FF8066]' : 'text-[#A9A8BA]'
                      }`}
                    >
                      {str.name}
                    </span>
                  </div>

                  {/* Physical String Wire */}
                  <div className="relative flex-1 h-full flex items-center">
                    <div
                      className={`w-full transition-all duration-75 ${
                        isStringPlucked
                          ? 'bg-[#54D6C3] shadow-[0_0_14px_#54D6C3] scale-y-150'
                          : isThisStringActive
                          ? 'bg-gradient-to-r from-[#FF8066] via-[#ffaa99] to-[#FF8066] shadow-[0_0_10px_rgba(255,128,102,0.45)]'
                          : 'bg-gradient-to-r from-[#C2C6CF] via-[#949BA6] to-[#606773]'
                      }`}
                      style={{ height: `${str.thickness}px` }}
                    />

                    {/* Fret Click Zones (0 to maxFrets) */}
                    <div className="absolute inset-0 flex">
                      {fretsArray.map((fret) => {
                        // Check if this position is the ACTIVE TARGET
                        const isActiveTarget =
                          activeTarget &&
                          activeTarget.stringNum === str.stringNum &&
                          activeTarget.fret === fret;

                        // Check if this position is the UPCOMING NEXT TARGET
                        const isNextTarget =
                          nextTarget &&
                          nextTarget.stringNum === str.stringNum &&
                          nextTarget.fret === fret;

                        // Check if chord shape has note here
                        const isChordFret =
                          chordFret !== undefined &&
                          chordFret !== 'X' &&
                          chordFret === fret;

                        // Check highlightedFrets array
                        const extraHighlight = highlightedFrets.find(
                          (h) => h.stringNum === str.stringNum && h.fret === fret
                        );

                        // Determine finger to display
                        const fingerNum =
                          isActiveTarget && activeTarget?.finger
                            ? activeTarget.finger
                            : isNextTarget && nextTarget?.finger
                            ? nextTarget.finger
                            : isChordFret && chordFinger
                            ? chordFinger
                            : extraHighlight?.finger;

                        // Is muted on nut (fret 0)?
                        const isMuted = fret === 0 && chordFret === 'X';

                        return (
                          <div
                            key={`fret-${str.stringNum}-${fret}`}
                            onClick={() => handlePluck(str.stringNum, fret, fingerNum ?? undefined)}
                            className="flex-1 h-full flex items-center justify-center cursor-pointer group hover:bg-[#8067FF]/15 transition-all relative"
                          >
                            {/* MUTED STRING INDICATOR ON NUT */}
                            {isMuted && (
                              <span className="w-5 h-5 rounded-full bg-[#0D0E17] border border-[#F06B78] text-[#F06B78] font-mono font-bold text-xs flex items-center justify-center shadow">
                                ✕
                              </span>
                            )}

                            {/* ACTIVE TARGET: Prominent Luminous Badge with Finger Number [ 1 ] */}
                            {isActiveTarget && (
                              <div className="relative flex items-center justify-center animate-in zoom-in-75 duration-150">
                                {/* Outer pulsing glow ring */}
                                <div className="absolute w-8 h-8 rounded-full bg-[#FF8066]/30 animate-ping" />
                                
                                <div className="relative z-20 w-8 h-8 rounded-full bg-gradient-to-br from-[#FF8066] to-[#e65333] text-[#0D0E17] font-black text-sm flex items-center justify-center shadow-[0_0_16px_#FF8066] border-2 border-white scale-110">
                                  {fingerNum ? (
                                    <span>{fingerNum}</span>
                                  ) : (
                                    <span className="text-[10px] uppercase font-bold">●</span>
                                  )}
                                </div>

                                {/* Active Label Flag */}
                                <div className="absolute -top-6 bg-[#FF8066] text-[#0D0E17] text-[9px] font-mono font-extrabold px-1.5 py-0.5 rounded shadow pointer-events-none whitespace-nowrap z-30">
                                  {fret === 0 ? 'OPEN' : `F${fret} • [${fingerNum || '●'}]`}
                                </div>
                              </div>
                            )}

                            {/* UPCOMING NEXT TARGET: Subtle Dashed Preview Badge */}
                            {!isActiveTarget && isNextTarget && (
                              <div className="relative flex items-center justify-center">
                                <div className="w-7 h-7 rounded-full bg-[#0D0E17]/80 border-2 border-dashed border-[#54D6C3] text-[#54D6C3] font-bold text-xs flex items-center justify-center shadow-md animate-pulse">
                                  {fingerNum ? <span>{fingerNum}</span> : <span>Next</span>}
                                </div>
                                <div className="absolute -top-5 text-[8px] font-mono font-bold text-[#54D6C3] pointer-events-none">
                                  NEXT
                                </div>
                              </div>
                            )}

                            {/* CHORD VOICING OTHER FINGER MARKER */}
                            {!isActiveTarget && !isNextTarget && isChordFret && (
                              <div className="w-7 h-7 rounded-full bg-[#8067FF] text-white font-bold text-xs flex items-center justify-center shadow-[0_0_8px_#8067FF] border border-white/60">
                                <span>{fingerNum || '●'}</span>
                              </div>
                            )}

                            {/* EXTRA HIGHLIGHT */}
                            {!isActiveTarget && !isNextTarget && !isChordFret && extraHighlight && (
                              <div className="w-6 h-6 rounded-full bg-[#54D6C3] text-[#0D0E17] font-bold text-xs flex items-center justify-center shadow">
                                <span>{extraHighlight.label || fingerNum || '●'}</span>
                              </div>
                            )}

                            {/* Hover tooltip for note name */}
                            <span className="absolute bottom-0 text-[8px] font-mono text-[#A9A8BA] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none bg-[#0D0E17] px-1 rounded">
                              {getNoteName(str.baseFreq, fret)}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
