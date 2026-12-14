/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo, useState } from 'react';
import { ArrangementNote, NoteFeedbackState } from '../../types/songs';
import { ViolinFingerboardView } from './ViolinFingerboardView';

interface ViolinNotationProps {
  notes: ArrangementNote[];
  currentTimeSec: number;
  feedbackMap: Map<number, NoteFeedbackState>;
  activeNoteIndex: number | null;
  onTapNote: (note: ArrangementNote) => void;
}

const VIOLIN_STRINGS: Array<{
  stringName: 'E5' | 'A4' | 'D4' | 'G3';
  label: string;
  color: string;
  baseMidi: number;
}> = [
  { stringName: 'E5', label: 'E String', color: '#F4607B', baseMidi: 76 },
  { stringName: 'A4', label: 'A String', color: '#F6D781', baseMidi: 69 },
  { stringName: 'D4', label: 'D String', color: '#78C681', baseMidi: 62 },
  { stringName: 'G3', label: 'G String', color: '#78C681', baseMidi: 55 },
];

const LETTER_INDEX: Record<string, number> = { C: 0, D: 1, E: 2, F: 3, G: 4, A: 5, B: 6 };

function getTrebleStaffY(noteName: string, octave: number): number {
  const cleanLetter = noteName.charAt(0).toUpperCase();
  const absStep = octave * 7 + (LETTER_INDEX[cleanLetter] ?? 0);
  const e4Step = 4 * 7 + 2;
  const diatonicOffset = absStep - e4Step;
  return Math.max(24, Math.min(132, 108 - diatonicOffset * 7));
}

function getFeedbackStroke(state: NoteFeedbackState | undefined, defaultColor: string): string {
  if (state === 'correct') return '#78C681';
  if (state === 'timing_warn') return '#F6D781';
  if (state === 'missed') return '#F4607B';
  return defaultColor;
}

export const ViolinNotation: React.FC<ViolinNotationProps> = ({
  notes,
  currentTimeSec,
  feedbackMap,
  activeNoteIndex,
  onTapNote,
}) => {
  const [viewMode, setViewMode] = useState<'fingerboard' | 'sheet'>('fingerboard');
  const WINDOW_PAST = 2.0;
  const WINDOW_FUTURE = 3.8;
  const PLAYHEAD_X = 240;
  const PX_PER_SEC = 105;

  const visibleNotes = useMemo(() => {
    return notes
      .map((note, idx) => ({ note, idx }))
      .filter(({ note }) => {
        const end = note.startTimeSec + note.durationSec;
        return end >= currentTimeSec - WINDOW_PAST && note.startTimeSec <= currentTimeSec + WINDOW_FUTURE;
      });
  }, [notes, currentTimeSec]);

  const currentNote = useMemo(() => {
    if (activeNoteIndex !== null && notes[activeNoteIndex]) return notes[activeNoteIndex];
    return (
      visibleNotes.find(
        ({ note }) =>
          currentTimeSec >= note.startTimeSec - 0.1 &&
          currentTimeSec <= note.startTimeSec + note.durationSec
      )?.note || visibleNotes[0]?.note || null
    );
  }, [activeNoteIndex, notes, visibleNotes, currentTimeSec]);

  return (
    <div
      data-testid="violin-notation-stage"
      className="flex-1 min-h-0 w-full flex flex-col gap-2 select-none"
    >
      {/* View Switch: Fingerboard (Default) | Music Sheet */}
      <div className="flex items-center justify-end px-1 shrink-0">
        <div className="inline-flex items-center rounded-full bg-[#1C1245]/90 border border-[#A48BFF]/35 p-0.5 text-xs font-bold">
          <button
            type="button"
            data-testid="violin-mode-fingerboard"
            onClick={() => setViewMode('fingerboard')}
            className={`px-3.5 py-1 rounded-full transition-colors ${
              viewMode === 'fingerboard'
                ? 'bg-gradient-to-r from-purple-500 to-fuchsia-500 text-white shadow-sm'
                : 'text-white/70 hover:text-white'
            }`}
          >
            Fingerboard
          </button>
          <button
            type="button"
            data-testid="violin-mode-sheet"
            onClick={() => setViewMode('sheet')}
            className={`px-3.5 py-1 rounded-full transition-colors ${
              viewMode === 'sheet'
                ? 'bg-gradient-to-r from-purple-500 to-fuchsia-500 text-white shadow-sm'
                : 'text-white/70 hover:text-white'
            }`}
          >
            Music Sheet
          </button>
        </div>
      </div>

      {viewMode === 'fingerboard' ? (
        <ViolinFingerboardView
          notes={notes}
          currentTimeSec={currentTimeSec}
          feedbackMap={feedbackMap}
          activeNoteIndex={activeNoteIndex}
          onTapNote={onTapNote}
        />
      ) : (
        <div className="flex-1 min-h-0 w-full flex flex-col lg:flex-row items-stretch gap-3">
      {/* Left 3D Classical Violin Edge Asset on Tablet & Laptop */}
      <div className="hidden md:flex w-20 lg:w-28 shrink-0 items-center justify-center pointer-events-none">
        <img
          src="/assets/instruments/violin-3d.png"
          alt="Classical Violin and Bow"
          loading="lazy"
          className="h-full max-h-[380px] w-auto object-contain drop-shadow-[0_14px_30px_rgba(0,0,0,0.6)]"
        />
      </div>

      {/* Center: Full-Height Balanced Treble Staff + Bow Direction */}
      <div className="flex-1 min-h-0 rounded-[26px] bg-gradient-to-b from-[#594EAD]/85 to-[#594EAD]/90 border border-[#A48BFF]/40 p-3.5 sm:p-5 flex flex-col justify-between shadow-[inset_0_1px_20px_rgba(167,139,250,0.22),0_18px_46px_rgba(10,6,34,0.52)] backdrop-blur-md">
        <div className="flex items-center justify-between gap-2 text-xs font-bold text-white/90">
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="px-3 py-1 rounded-full bg-[#594EAD] border border-white/20 text-white font-black">
              Treble Staff · Violin
            </span>
            {currentNote && (
              <span className="text-[#F6D781] font-extrabold tabular-nums">
                {currentNote.pitch} · {currentNote.stringName || 'A4'} String · Finger {currentNote.finger ?? 0}
              </span>
            )}
          </div>

          {currentNote && (
            <div
              className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-black border ${
                currentNote.bowDirection === 'up'
                  ? 'bg-[#78C681]/25 text-[#9FD5FF] border-[#78C681]/60'
                  : 'bg-[#F4607B]/25 text-[#FFA7B8] border-[#F4607B]/60'
              }`}
            >
              <span>{currentNote.bowDirection === 'up' ? 'V' : '⨅'}</span>
              <span>{currentNote.bowDirection === 'up' ? 'Up-Bow' : 'Down-Bow'}</span>
            </div>
          )}
        </div>

        {/* Centered Full-Height SVG Musical Staff */}
        <div className="flex-1 min-h-0 flex items-center justify-center py-2">
          <svg viewBox="0 0 700 160" className="w-full h-full max-h-[300px]">
            {[50, 65, 80, 95, 110].map((y) => (
              <line key={y} x1="48" y1={y} x2="688" y2={y} stroke="rgba(229,218,255,0.45)" strokeWidth="1.6" />
            ))}

            <text x="14" y="104" fontSize="56" fill="#F6D781" opacity="0.95">
              𝄞
            </text>

            {/* Glowing Pink Playhead Cursor */}
            <line x1={PLAYHEAD_X} y1="14" x2={PLAYHEAD_X} y2="146" stroke="#F4607B" strokeWidth="3" />
            <polygon points={`${PLAYHEAD_X - 7},10 ${PLAYHEAD_X + 7},10 ${PLAYHEAD_X},21`} fill="#FFFFFF" />

            {visibleNotes.map(({ note, idx }) => {
              const x = PLAYHEAD_X + (note.startTimeSec - currentTimeSec) * PX_PER_SEC;
              const y = getTrebleStaffY(note.noteName, note.octave);
              const isNow =
                activeNoteIndex === idx ||
                (currentTimeSec >= note.startTimeSec - 0.1 &&
                  currentTimeSec <= note.startTimeSec + note.durationSec);
              const state = feedbackMap.get(idx);
              const fill = getFeedbackStroke(state, isNow ? '#F4607B' : '#78C681');
              const tailW = Math.max(12, note.durationSec * PX_PER_SEC - 10);

              return (
                <g key={`${idx}-${note.startTimeSec}`} onClick={() => onTapNote(note)} className="cursor-pointer">
                  <rect x={x + 8} y={y - 3.5} width={tailW} height={7} rx={3.5} fill={fill} opacity="0.78" />
                  {y >= 120 && (
                    <line x1={x - 13} y1={124} x2={x + 13} y2={124} stroke="#E5DAFF" strokeWidth="1.5" />
                  )}
                  <ellipse
                    cx={x}
                    cy={y}
                    rx={10.5}
                    ry={8}
                    fill={isNow ? '#FFFFFF' : fill}
                    stroke={isNow ? '#F4607B' : '#FFFFFF'}
                    strokeWidth={isNow ? 3 : 1.6}
                  />
                  <line x1={x + 9.5} y1={y} x2={x + 9.5} y2={y - 32} stroke={isNow ? '#FFFFFF' : fill} strokeWidth="2.1" />
                  <text x={x - 5} y={24} fontSize="11.5" fontWeight="bold" fill="#F6D781">
                    {note.bowDirection === 'up' ? 'V' : '⨅'}
                  </text>
                  <text x={x} y={148} fontSize="10.5" fontWeight="bold" fill="#E9DFFF" textAnchor="middle">
                    {note.pitch} · F{note.finger ?? 0}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* String Legend Bottom Strip inside Staff Card */}
        <div className="flex items-center justify-between text-[11px] text-white/70 border-t border-white/10 pt-2">
          <span>Tap any note head or fingerboard button to preview pitch</span>
          <span className="font-bold text-[#78C681]">⨅ Down-Bow · V Up-Bow</span>
        </div>
      </div>

      {/* Right/Bottom: Violin 4-String Fingerboard Position Guide */}
      <div className="lg:w-76 shrink-0 rounded-[26px] bg-gradient-to-b from-[#2A1D69]/85 to-[#594EAD]/90 border border-[#A48BFF]/40 p-4 flex flex-col justify-center gap-3 shadow-[inset_0_1px_20px_rgba(167,139,250,0.22),0_18px_46px_rgba(10,6,34,0.52)] backdrop-blur-md">
        <div className="flex items-center justify-between text-xs font-black text-white">
          <span>Fingerboard Position</span>
          <span className="text-[11px] font-bold text-[#78C681]">0=Open · 1–4</span>
        </div>

        <div className="space-y-2.5">
          {VIOLIN_STRINGS.map((str) => {
            const isTargetStr = currentNote?.stringName === str.stringName;
            const targetFinger = isTargetStr ? (currentNote?.finger ?? 0) : null;

            return (
              <div key={str.stringName} className="flex items-center gap-2">
                <span
                  className="w-11 text-center py-1.5 rounded-full text-[11px] font-black text-white border shadow-sm"
                  style={{
                    borderColor: str.color,
                    backgroundColor: isTargetStr ? str.color : 'rgba(255,255,255,0.08)',
                    color: isTargetStr && str.stringName === 'A4' ? '#231B4D' : '#FFFFFF',
                  }}
                >
                  {str.stringName}
                </span>

                <div className="flex-1 grid grid-cols-5 gap-1.5">
                  {[0, 1, 2, 3, 4].map((finger) => {
                    const active = isTargetStr && targetFinger === finger;
                    const tapMidi = str.baseMidi + (finger === 0 ? 0 : finger === 1 ? 2 : finger === 2 ? 4 : finger === 3 ? 5 : 7);
                    const freq = 440 * Math.pow(2, (tapMidi - 69) / 12);

                    return (
                      <button
                        key={finger}
                        type="button"
                        onClick={() =>
                          onTapNote({
                            pitch: `${str.stringName}`,
                            noteName: str.stringName.replace(/\d+$/, ''),
                            octave: Number(str.stringName.slice(-1)),
                            midi: tapMidi,
                            freq,
                            startTimeSec: currentTimeSec,
                            durationSec: 0.6,
                            section: 'Fingerboard',
                            stringName: str.stringName,
                            finger,
                          })
                        }
                        className={`h-8 rounded-xl text-xs font-black border transition-all motion-reduce:transition-none cursor-pointer ${
                          active
                            ? 'bg-white text-[#231B4D] border-[#F4607B] ring-2 ring-[#F4607B] scale-105 shadow-[0_0_12px_rgba(244,96,123,0.75)]'
                            : 'bg-white/10 text-white/80 border-white/12 hover:bg-white/22'
                        }`}
                      >
                        {finger === 0 ? 'O' : finger}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
        </div>
      )}
    </div>
  );
};
