/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { VibexAudioEngine } from '../../services/audioEngine';
import { Volume2, CheckCircle2, ArrowRight } from 'lucide-react';

export interface ChordData {
  name: string;
  strings: (number | 'X')[]; // [Str 6, Str 5, Str 4, Str 3, Str 2, Str 1]
  fingers: (number | null)[];
  baseFret?: number;
  rootString?: number;
  strumRangeText?: string;
  fingerSteps?: {
    finger: number;
    stringNum: number;
    fret: number;
    note: string;
  }[];
}

interface ChordDiagramProps {
  chord: ChordData;
  targetChord?: ChordData | null;
  mode?: 'formation' | 'clarity' | 'switching';
  onClarityVerified?: () => void;
}

// Chord voice frequencies for individual string plucking
const STRING_BASE_FREQS = [82.41, 110.0, 146.83, 196.0, 246.94, 329.63]; // 6 down to 1

export const ChordDiagram: React.FC<ChordDiagramProps> = ({
  chord,
  targetChord,
  mode = 'formation',
  onClarityVerified,
}) => {
  const [formationStep, setFormationStep] = useState<number>(1);
  const [testedStrings, setTestedStrings] = useState<Set<number>>(new Set());
  const [activeChordView, setActiveChordView] = useState<'current' | 'target'>('current');
  const audioEngine = VibexAudioEngine.getInstance();

  const activeChord = activeChordView === 'target' && targetChord ? targetChord : chord;

  // Strum the current chord voicing
  const handleStrumChord = (ch: ChordData) => {
    ch.strings.forEach((fret, strIdx) => {
      if (fret === 'X') return;
      const baseFreq = STRING_BASE_FREQS[strIdx];
      const freq = baseFreq * Math.pow(2, fret / 12);
      setTimeout(() => {
        audioEngine.playInstrumentNote('guitar', freq, 900, 0.75);
      }, strIdx * 45);
    });
  };

  // Test individual string clarity
  const handleTestString = (stringNum: number, fretVal: number | 'X') => {
    if (fretVal === 'X') return;
    const strIdx = 6 - stringNum;
    const freq = STRING_BASE_FREQS[strIdx] * Math.pow(2, fretVal / 12);
    audioEngine.playInstrumentNote('guitar', freq, 1100);

    const nextTested = new Set(testedStrings);
    nextTested.add(stringNum);
    setTestedStrings(nextTested);

    const playableStringsCount = chord.strings.filter((s) => s !== 'X').length;
    if (nextTested.size >= playableStringsCount && onClarityVerified) {
      onClarityVerified();
    }
  };

  return (
    <div className="w-full flex-1 flex flex-col justify-center bg-[#151725] border border-[#303348] rounded-2xl p-4 sm:p-6 shadow-xl gap-5">
      {/* 1. Header: Chord Title & Mode Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#303348] pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase font-bold text-[#FF8066]">
            {mode === 'switching' ? 'CHORD TRANSITION DRILL' : 'INTERACTIVE CHORD FORMATION'}
          </span>
          <div className="flex items-center gap-3 mt-0.5">
            <h3 className="text-xl sm:text-2xl font-black text-[#F6F4FF]">
              {chord.name}
            </h3>
            {mode === 'switching' && targetChord && (
              <>
                <ArrowRight className="w-5 h-5 text-[#FF8066]" />
                <h3 className="text-xl sm:text-2xl font-black text-[#54D6C3]">
                  {targetChord.name}
                </h3>
              </>
            )}
          </div>
        </div>

        {/* Action Button: Strum Chord */}
        <div className="flex items-center gap-2">
          {mode === 'switching' && targetChord && (
            <div className="flex items-center bg-[#0D0E17] rounded-xl p-1 border border-[#303348]">
              <button
                onClick={() => setActiveChordView('current')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold font-mono transition-all ${
                  activeChordView === 'current'
                    ? 'bg-[#FF8066] text-[#0D0E17]'
                    : 'text-[#A9A8BA] hover:text-[#F6F4FF]'
                }`}
              >
                {chord.name}
              </button>
              <button
                onClick={() => setActiveChordView('target')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold font-mono transition-all ${
                  activeChordView === 'target'
                    ? 'bg-[#54D6C3] text-[#0D0E17]'
                    : 'text-[#A9A8BA] hover:text-[#F6F4FF]'
                }`}
              >
                {targetChord.name}
              </button>
            </div>
          )}

          <button
            onClick={() => handleStrumChord(activeChord)}
            className="px-4 py-2 rounded-xl bg-[#8067FF] hover:bg-[#6952E6] text-white font-bold text-xs flex items-center gap-1.5 shadow-md transition-all"
          >
            <Volume2 className="w-4 h-4" />
            <span>Strum {activeChord.name}</span>
          </button>
        </div>
      </div>

      {/* 2. Chord Switching Transition Guidance if mode === 'switching' */}
      {mode === 'switching' && targetChord && (
        <div className="bg-[#0D0E17] border border-[#303348] rounded-xl p-3.5 flex flex-col gap-2">
          <span className="text-[10px] font-mono uppercase font-bold text-[#A9A8BA]">
            FINGER TRANSITION PATHWAYS:
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
            <div className="p-2.5 rounded-lg bg-[#151725] border border-[#303348]">
              <span className="text-[#FF8066] font-bold block mb-0.5">Finger 1 (Index):</span>
              <span className="text-[#E2E1EC]">
                Lifts from Str 2 F1 → moves to Str 5 F2
              </span>
            </div>
            <div className="p-2.5 rounded-lg bg-[#151725] border border-[#303348]">
              <span className="text-[#54D6C3] font-bold block mb-0.5">Finger 2 (Middle):</span>
              <span className="text-[#E2E1EC]">
                Reaches to Str 6 Fret 3 (Bass G)
              </span>
            </div>
            <div className="p-2.5 rounded-lg bg-[#151725] border border-[#303348]">
              <span className="text-[#8067FF] font-bold block mb-0.5">Finger 3 (Ring):</span>
              <span className="text-[#E2E1EC]">
                Pivots to Str 1 Fret 3 (High G)
              </span>
            </div>
          </div>
        </div>
      )}

      {/* 3. Interactive String Clarity / Fretboard Box */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between text-xs">
          <span className="font-bold text-[#F6F4FF]">
            Individual String Clarity Test:
          </span>
          <span className="font-mono text-[#54D6C3]">
            {testedStrings.size} of {activeChord.strings.filter((s) => s !== 'X').length} Strings Tested
          </span>
        </div>

        {/* 6 String Badges */}
        <div className="grid grid-cols-6 gap-2">
          {[6, 5, 4, 3, 2, 1].map((stringNum) => {
            const strIdx = 6 - stringNum;
            const fretVal = activeChord.strings[strIdx];
            const fingerVal = activeChord.fingers[strIdx];
            const isMuted = fretVal === 'X';
            const isTested = testedStrings.has(stringNum);

            return (
              <button
                key={stringNum}
                disabled={isMuted}
                onClick={() => handleTestString(stringNum, fretVal)}
                className={`p-3 rounded-2xl border flex flex-col items-center justify-between gap-1.5 transition-all ${
                  isMuted
                    ? 'bg-[#0D0E17]/40 border-[#303348]/40 opacity-50 cursor-not-allowed text-[#A9A8BA]'
                    : isTested
                    ? 'bg-[#12241C] border-[#45D483] text-[#45D483] shadow-[0_0_12px_rgba(69,212,131,0.2)]'
                    : 'bg-[#0D0E17] border-[#303348] text-[#F6F4FF] hover:border-[#8067FF]'
                }`}
              >
                {/* String number */}
                <span className="text-[10px] font-mono text-[#A9A8BA]">
                  Str {stringNum}
                </span>

                {/* State / Fret badge */}
                <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">
                  {isMuted ? (
                    <span className="text-red-400 font-black">X</span>
                  ) : fretVal === 0 ? (
                    <span className="w-7 h-7 rounded-full border-2 border-[#54D6C3] text-[#54D6C3] flex items-center justify-center text-xs">
                      O
                    </span>
                  ) : (
                    <span className="w-7 h-7 rounded-full bg-[#FF8066] text-[#0D0E17] font-black flex items-center justify-center text-xs">
                      {fingerVal || fretVal}
                    </span>
                  )}
                </div>

                {/* Status label */}
                <span className="text-[9px] font-mono font-bold">
                  {isMuted
                    ? 'Mute'
                    : isTested
                    ? '✓ Clean'
                    : fretVal === 0
                    ? 'Open'
                    : `Fret ${fretVal}`}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Bottom Tip */}
      <div className="bg-[#0D0E17] border border-[#303348] rounded-xl p-3 flex items-center justify-between text-xs text-[#A9A8BA]">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-[#54D6C3]" />
          <span>
            {activeChord.strumRangeText || 'Strum downwards smoothly across active strings'}
          </span>
        </div>
        <span className="font-mono text-[#FF8066] text-[11px]">
          Knuckles arched like holding a ball
        </span>
      </div>
    </div>
  );
};
