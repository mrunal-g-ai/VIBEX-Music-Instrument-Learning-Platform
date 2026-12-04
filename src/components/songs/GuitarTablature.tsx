/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo } from 'react';
import { ArrangementNote, NoteFeedbackState } from '../../types/songs';

interface GuitarTablatureProps {
  notes: ArrangementNote[];
  currentTimeSec: number;
  feedbackMap: Map<number, NoteFeedbackState>;
  activeNoteIndex: number | null;
  onTapNote: (note: ArrangementNote) => void;
}

const GUITAR_STRINGS = [
  { stringNumber: 1, label: 'E', badgeColor: '#A967FF', glow: 'rgba(169,103,255,0.45)' },
  { stringNumber: 2, label: 'B', badgeColor: '#5A9AD6', glow: 'rgba(90,154,214,0.45)' },
  { stringNumber: 3, label: 'G', badgeColor: '#8B6EFF', glow: 'rgba(139,110,255,0.45)' },
  { stringNumber: 4, label: 'D', badgeColor: '#B57BFF', glow: 'rgba(181,123,255,0.45)' },
  { stringNumber: 5, label: 'A', badgeColor: '#5EE37B', glow: 'rgba(94,227,123,0.45)' },
  { stringNumber: 6, label: 'E', badgeColor: '#69EB64', glow: 'rgba(105,235,100,0.45)' },
];

// Color rules matching the VIBEX horizontal guitar reference:
// White for open strings (fret 0), Green/Yellow/Blue by evaluation or string/duration role
function getNoteVisualStyle(
  note: ArrangementNote,
  state: NoteFeedbackState | undefined
): { ring: string; bar: string; text: string; bg: string } {
  if (state === 'correct') {
    return {
      ring: '#3CE76E',
      bar: 'linear-gradient(90deg, #3CE76E, #78C681)',
      text: '#FFFFFF',
      bg: '#144D29',
    };
  }
  if (state === 'timing_warn') {
    return {
      ring: '#F6D781',
      bar: 'linear-gradient(90deg, #F6D781, #F99E85)',
      text: '#FFFFFF',
      bg: '#553D0B',
    };
  }
  if (state === 'missed') {
    return {
      ring: '#F4607B',
      bar: 'linear-gradient(90deg, #F4607B, #FF8BA7)',
      text: '#FFFFFF',
      bg: '#57152D',
    };
  }

  // Upcoming / default visual coloring inspired closely by reference screenshot:
  if ((note.fret ?? 0) === 0 && (note.stringNumber === 3 || note.stringNumber === 4)) {
    return {
      ring: '#FFFFFF',
      bar: 'linear-gradient(90deg, #FFFFFF, rgba(255,255,255,0.72))',
      text: '#FFFFFF',
      bg: '#1A1344',
    };
  }
  if (note.stringNumber === 2) {
    return note.fret && note.fret >= 3
      ? {
          ring: '#F6D781',
          bar: 'linear-gradient(90deg, #F6B93B, #F6D781)',
          text: '#FFFFFF',
          bg: '#2A1D4E',
        }
      : {
          ring: '#3CE76E',
          bar: 'linear-gradient(90deg, #27DF68, #78C681)',
          text: '#FFFFFF',
          bg: '#1B2D4B',
        };
  }
  if (note.stringNumber === 3 && (note.fret ?? 0) > 0) {
    return {
      ring: '#5A9AD6',
      bar: 'linear-gradient(90deg, #38BDF8, #5A9AD6)',
      text: '#FFFFFF',
      bg: '#1A2D5E',
    };
  }
  return {
    ring: '#3CE76E',
    bar: 'linear-gradient(90deg, #2EE66B, #78C681)',
    text: '#FFFFFF',
    bg: '#1A344D',
  };
}

export const GuitarTablature: React.FC<GuitarTablatureProps> = ({
  notes,
  currentTimeSec,
  feedbackMap,
  activeNoteIndex,
  onTapNote,
}) => {
  // Playhead rests at 42% horizontally; visible time window spans -2.4s to +3.8s around playhead
  const PLAYHEAD_PCT = 42;
  const PIXEL_WINDOW_PAST = 2.4;
  const PIXEL_WINDOW_FUTURE = 3.8;
  const PX_PER_SEC_PCT = (100 - PLAYHEAD_PCT) / PIXEL_WINDOW_FUTURE; // % width per second

  const visibleNotes = useMemo(() => {
    const minT = currentTimeSec - PIXEL_WINDOW_PAST - 1.5;
    const maxT = currentTimeSec + PIXEL_WINDOW_FUTURE + 0.8;
    const out: Array<{ idx: number; note: ArrangementNote }> = [];
    for (let i = 0; i < notes.length; i++) {
      const n = notes[i];
      if (n.startTimeSec + n.durationSec >= minT && n.startTimeSec <= maxT) {
        out.push({ idx: i, note: n });
      }
    }
    return out;
  }, [notes, currentTimeSec]);

  const activeNote =
    activeNoteIndex !== null && notes[activeNoteIndex] ? notes[activeNoteIndex] : null;

  return (
    <div
      data-testid="guitar-tablature-stage"
      className="relative flex-1 min-h-0 w-full flex items-stretch gap-1 sm:gap-2 select-none"
    >
      {/* Left Acoustic Guitar Neck & Body Illustration matching uploaded reference */}
      <div className="relative w-12 sm:w-20 md:w-24 lg:w-28 shrink-0 flex items-center justify-center pointer-events-none">
        <svg
          viewBox="0 0 140 340"
          className="h-full max-h-[280px] sm:max-h-[340px] w-full drop-shadow-[0_12px_28px_rgba(0,0,0,0.55)]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="guitarBodyGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F5A663" />
              <stop offset="55%" stopColor="#DC7E3E" />
              <stop offset="100%" stopColor="#9A4524" />
            </linearGradient>
            <linearGradient id="guitarNeckGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#5D2D1E" />
              <stop offset="100%" stopColor="#3B1A12" />
            </linearGradient>
          </defs>
          {/* Headstock */}
          <path d="M52 14 L88 14 L92 58 L48 58 Z" rx="6" fill="#6F3722" stroke="#D78E56" strokeWidth="1.5" />
          {/* Tuning pegs */}
          <circle cx="43" cy="24" r="4" fill="#E6D5F7" />
          <circle cx="43" cy="36" r="4" fill="#E6D5F7" />
          <circle cx="43" cy="48" r="4" fill="#E6D5F7" />
          <circle cx="97" cy="24" r="4" fill="#E6D5F7" />
          <circle cx="97" cy="36" r="4" fill="#E6D5F7" />
          <circle cx="97" cy="48" r="4" fill="#E6D5F7" />
          {/* Neck */}
          <rect x="57" y="58" width="26" height="128" fill="url(#guitarNeckGrad)" />
          {/* Fret wires */}
          {[76, 94, 112, 130, 148, 166].map((y) => (
            <line key={y} x1="57" y1={y} x2="83" y2={y} stroke="#DFCFF6" strokeWidth="1.2" opacity="0.65" />
          ))}
          {/* Upper & Lower Body */}
          <path
            d="M35 182 C16 190 16 226 36 240 C16 262 12 312 45 326 L95 326 C128 312 124 262 104 240 C124 226 124 190 105 182 Z"
            fill="url(#guitarBodyGrad)"
            stroke="#FFC996"
            strokeWidth="2"
          />
          {/* Soundhole */}
          <circle cx="70" cy="218" r="22" fill="#230E0E" stroke="#F8CE9B" strokeWidth="3" />
          {/* Strings along neck */}
          {[61, 64.5, 68, 72, 75.5, 79].map((x, idx) => (
            <line key={idx} x1={x} y1="18" x2={x} y2="275" stroke="#FBE9D7" strokeWidth="0.9" opacity="0.7" />
          ))}
          {/* Bridge */}
          <rect x="51" y="275" width="38" height="8" rx="3" fill="#2A120E" />
        </svg>
      </div>

      {/* Main 6-String Horizontal Tablature Container */}
      <div className="relative flex-1 min-h-0 rounded-[20px] sm:rounded-[26px] bg-gradient-to-b from-[#2A1C67]/80 via-[#221656]/85 to-[#1D124B]/90 border border-[#9E88FF]/35 shadow-[inset_0_1px_18px_rgba(167,139,250,0.22),0_16px_42px_rgba(10,6,34,0.45)] overflow-hidden backdrop-blur-md flex flex-col justify-between py-1.5 sm:py-2.5 lg:py-4 px-2.5 sm:px-5">
        {/* Subtle chord overlay pill top-right inside fretboard stage */}
        {activeNote?.chord && (
          <div className="pointer-events-none absolute top-2 right-3 z-20 px-2.5 py-0.5 rounded-full bg-white/12 border border-white/20 text-[11px] font-black text-[#F6D781] backdrop-blur-sm">
            Chord: {activeNote.chord}
          </div>
        )}

        {/* Glowing Vertical Pink/White Playhead Line + Top Triangle Marker */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1.5 bottom-1.5 z-30 flex flex-col items-center"
          style={{ left: `${PLAYHEAD_PCT}%`, transform: 'translateX(-50%)' }}
        >
          <div className="w-0 h-0 border-l-[8px] border-r-[8px] border-t-[11px] border-l-transparent border-r-transparent border-t-white drop-shadow-[0_0_8px_#F4607B]" />
          <div className="w-[3px] flex-1 bg-gradient-to-b from-[#FF84A6] via-[#FFFFFF] to-[#F4607B] shadow-[0_0_16px_4px_rgba(244,96,123,0.85)] rounded-full" />
          <div className="w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_12px_4px_#F4607B]" />
        </div>

        {/* 6 Horizontal String Rows (Top High E -> Bottom Low E) */}
        <div className="relative flex-1 min-h-0 flex flex-col justify-between">
          {GUITAR_STRINGS.map((str) => {
            const notesOnString = visibleNotes.filter(
              ({ note }) => (note.stringNumber ?? 3) === str.stringNumber
            );

            return (
              <div
                key={str.stringNumber}
                data-testid={`guitar-string-row-${str.stringNumber}`}
                className="relative flex items-center flex-1 min-h-[24px] max-h-11"
              >
                {/* Left String Label Pill */}
                <button
                  type="button"
                  onClick={() => {
                    const fallbackNote = notesOnString[0]?.note;
                    if (fallbackNote) onTapNote(fallbackNote);
                  }}
                  title={`String ${str.stringNumber} (${str.label})`}
                  className="relative z-20 w-7 sm:w-9 lg:w-10 h-5 sm:h-6 lg:h-7 rounded-full flex items-center justify-center text-[10px] sm:text-xs font-black text-white bg-[#2C1E63] border-2 shrink-0 hover:scale-105 transition-transform"
                  style={{
                    borderColor: str.badgeColor,
                    boxShadow: `0 0 12px ${str.glow}`,
                  }}
                >
                  {str.label}
                </button>

                {/* Horizontal String Track + Notes */}
                <div className="relative flex-1 h-full flex items-center ml-2 overflow-hidden">
                  {/* String Line */}
                  <div
                    className="w-full rounded-full"
                    style={{
                      height: `${1 + (str.stringNumber - 1) * 0.22}px`,
                      background:
                        'linear-gradient(90deg, rgba(167,139,250,0.65), rgba(167,139,250,0.35), rgba(167,139,250,0.65))',
                    }}
                  />

                  {/* Sliding Notes on this String */}
                  {notesOnString.map(({ idx, note }) => {
                    const deltaSec = note.startTimeSec - currentTimeSec;
                    const leftPct = PLAYHEAD_PCT + deltaSec * PX_PER_SEC_PCT;
                    const barWidthPct = Math.max(4, note.durationSec * PX_PER_SEC_PCT - 2);
                    const state = feedbackMap.get(idx);
                    const style = getNoteVisualStyle(note, state);
                    const isNearPlayhead = Math.abs(deltaSec) <= 0.18 || activeNoteIndex === idx;

                    return (
                      <div
                        key={`${idx}-${note.startTimeSec}`}
                        style={{ left: `${leftPct}%`, width: `${barWidthPct}%` }}
                        className="absolute top-1/2 -translate-y-1/2 flex items-center z-10"
                      >
                        {/* Duration tail bar extending right from the fret circle */}
                        <div
                          className="h-1.5 sm:h-2 rounded-full w-full ml-3 opacity-90"
                          style={{
                            background: style.bar,
                            boxShadow: isNearPlayhead ? `0 0 12px ${style.ring}` : undefined,
                          }}
                        />

                        {/* Fret Badge Circle */}
                        <button
                          type="button"
                          onClick={() => onTapNote(note)}
                          title={`${note.pitch} · Fret ${note.fret ?? 0} on ${str.label}`}
                          className={`absolute left-0 -translate-x-1/2 w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 rounded-full flex items-center justify-center text-[10px] sm:text-xs lg:text-sm font-black border-2 transition-transform hover:scale-110 ${
                            isNearPlayhead ? 'scale-115 ring-4 ring-white/30' : ''
                          }`}
                          style={{
                            borderColor: style.ring,
                            backgroundColor: style.bg,
                            color: style.text,
                            boxShadow: `0 0 ${isNearPlayhead ? 16 : 8}px ${style.ring}`,
                          }}
                        >
                          {note.fret ?? 0}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
