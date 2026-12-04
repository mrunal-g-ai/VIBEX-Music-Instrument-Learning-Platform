/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo } from 'react';
import { ArrangementNote, NoteFeedbackState } from '../../types/songs';
import { CompactGuitarFretboardBar } from './SongVisualAssets';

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
  { stringNumber: 5, label: 'A', badgeColor: '#78C681', glow: 'rgba(120,198,129,0.45)' },
  { stringNumber: 6, label: 'E', badgeColor: '#69EB64', glow: 'rgba(105,235,100,0.45)' },
];

/**
 * Feedback & Note Color Specification:
 * - Green (#78C681): correct note
 * - Yellow (#F6D781): timing needs improvement
 * - Red (#F4607B): missed / incorrect note
 * - Blue (#5A9AD6) / VIBEX chromatic accents: upcoming notes
 */
function getNoteVisualStyle(
  note: ArrangementNote,
  state: NoteFeedbackState | undefined,
  isPassedWindow: boolean
): { ring: string; bar: string; text: string; bg: string } {
  if (state === 'correct') {
    return {
      ring: '#78C681',
      bar: 'linear-gradient(90deg, #3CE76E, #78C681)',
      text: '#FFFFFF',
      bg: '#144D29',
    };
  }
  if (state === 'timing_warn') {
    return {
      ring: '#F6D781',
      bar: 'linear-gradient(90deg, #F6B93B, #F6D781)',
      text: '#FFFFFF',
      bg: '#553D0B',
    };
  }
  if (state === 'missed') {
    return {
      ring: '#F4607B',
      bar: 'linear-gradient(90deg, #F4607B, #F99E85)',
      text: '#FFFFFF',
      bg: '#57152D',
    };
  }

  // Upcoming / untouched notes follow Blue Lagoon (#5A9AD6), open-string white, and warm accent tones
  if ((note.fret ?? 0) === 0 && (note.stringNumber === 3 || note.stringNumber === 4)) {
    return {
      ring: '#FFFFFF',
      bar: 'linear-gradient(90deg, #FFFFFF, rgba(255,255,255,0.75))',
      text: '#FFFFFF',
      bg: '#1A1344',
    };
  }
  if (!isPassedWindow && note.stringNumber === 2 && (note.fret ?? 0) >= 3) {
    return {
      ring: '#F6D781',
      bar: 'linear-gradient(90deg, #F6B93B, #F6D781)',
      text: '#FFFFFF',
      bg: '#2A1D4E',
    };
  }
  if (!isPassedWindow) {
    return {
      ring: '#5A9AD6',
      bar: 'linear-gradient(90deg, #38BDF8, #5A9AD6)',
      text: '#FFFFFF',
      bg: '#182B59',
    };
  }
  return {
    ring: '#78C681',
    bar: 'linear-gradient(90deg, #3CE76E, #78C681)',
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
  const PLAYHEAD_PCT = 42;
  const PIXEL_WINDOW_PAST = 2.4;
  const PIXEL_WINDOW_FUTURE = 3.8;
  const PX_PER_SEC_PCT = (100 - PLAYHEAD_PCT) / PIXEL_WINDOW_FUTURE;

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

  // Identify simultaneous chord stacks (multiple strings starting within 40ms)
  const simultaneousGroups = useMemo(() => {
    const buckets: Array<{ startTimeSec: number; minStr: number; maxStr: number }> = [];
    for (const { note } of visibleNotes) {
      const s = note.stringNumber ?? 3;
      const existing = buckets.find((b) => Math.abs(b.startTimeSec - note.startTimeSec) <= 0.045);
      if (existing) {
        existing.minStr = Math.min(existing.minStr, s);
        existing.maxStr = Math.max(existing.maxStr, s);
      } else {
        buckets.push({ startTimeSec: note.startTimeSec, minStr: s, maxStr: s });
      }
    }
    return buckets.filter((b) => b.maxStr > b.minStr);
  }, [visibleNotes]);

  const activeNote =
    activeNoteIndex !== null && notes[activeNoteIndex] ? notes[activeNoteIndex] : null;
  const upcomingNote = useMemo(
    () => notes.find((n) => n.startTimeSec >= currentTimeSec) || notes[0] || null,
    [notes, currentTimeSec]
  );

  return (
    <div
      data-testid="guitar-tablature-stage"
      className="relative flex-1 min-h-0 w-full flex flex-col gap-2 select-none"
    >
      <div className="relative flex-1 min-h-0 w-full flex items-stretch gap-1.5 sm:gap-2.5 lg:gap-4">
        {/* Crisp 3D Acoustic Guitar Edge Asset matching VIBEX visual reference (never obscures tablature) */}
        <div className="relative w-12 sm:w-20 md:w-24 lg:w-28 xl:w-32 shrink-0 flex items-center justify-center pointer-events-none">
          <img
            src="/assets/instruments/guitar-3d.png"
            alt="Acoustic Guitar"
            loading="lazy"
            className="h-full max-h-[270px] sm:max-h-[340px] lg:max-h-[420px] w-auto object-contain drop-shadow-[0_14px_30px_rgba(0,0,0,0.65)]"
          />
        </div>

        {/* Main 6-String Horizontal Tablature Container */}
        <div className="relative flex-1 min-h-0 rounded-[22px] sm:rounded-[28px] bg-gradient-to-b from-[#2B1D69]/82 via-[#221656]/88 to-[#1D124B]/92 border border-[#A48BFF]/40 shadow-[inset_0_1px_20px_rgba(167,139,250,0.22),0_18px_46px_rgba(10,6,34,0.52)] overflow-hidden backdrop-blur-md flex flex-col justify-between py-1.5 sm:py-3 lg:py-4 px-2.5 sm:px-5 lg:px-6">
          {/* Chord Context Tag */}
          {(activeNote?.chord || upcomingNote?.chord) && (
            <div className="pointer-events-none absolute top-2 right-3.5 z-20 px-2.5 py-0.5 rounded-full bg-white/12 border border-white/22 text-[11px] font-black text-[#F6D781] backdrop-blur-sm">
              Chord: {activeNote?.chord || upcomingNote?.chord}
            </div>
          )}

          {/* Simultaneous Chord Vertical Connector Lines */}
          {simultaneousGroups.map((grp, gIdx) => {
            const leftPct = PLAYHEAD_PCT + (grp.startTimeSec - currentTimeSec) * PX_PER_SEC_PCT;
            const topPct = ((grp.minStr - 0.5) / 6) * 100;
            const bottomPct = ((6 - grp.maxStr + 0.5) / 6) * 100;
            return (
              <div
                key={`chord-grp-${gIdx}`}
                aria-hidden="true"
                className="pointer-events-none absolute w-[2px] bg-gradient-to-b from-[#5A9AD6]/60 via-[#FFFFFF]/55 to-[#78C681]/60 z-0"
                style={{
                  left: `calc(${leftPct}% + 22px)`,
                  top: `${topPct}%`,
                  bottom: `${bottomPct}%`,
                }}
              />
            );
          })}

          {/* Glowing Vertical Pink/White Playhead Line + Triangle Marker */}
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
                  className="relative flex items-center flex-1 min-h-[24px] max-h-14"
                >
                  {/* Crisp Left String Label Pill */}
                  <button
                    type="button"
                    onClick={() => {
                      const fallbackNote = notesOnString[0]?.note;
                      if (fallbackNote) onTapNote(fallbackNote);
                    }}
                    title={`String ${str.stringNumber} (${str.label})`}
                    className="relative z-20 w-7 sm:w-9 lg:w-11 h-5 sm:h-6 lg:h-7 rounded-full flex items-center justify-center text-[10px] sm:text-xs lg:text-sm font-black text-white bg-[#2C1E63] border-2 shrink-0 hover:scale-105 transition-transform motion-reduce:transition-none cursor-pointer"
                    style={{
                      borderColor: str.badgeColor,
                      boxShadow: `0 0 12px ${str.glow}`,
                    }}
                  >
                    {str.label}
                  </button>

                  {/* Horizontal String Track + Moving Fret Notes */}
                  <div className="relative flex-1 h-full flex items-center ml-2.5 overflow-hidden">
                    <div
                      className="w-full rounded-full"
                      style={{
                        height: `${1.1 + (str.stringNumber - 1) * 0.24}px`,
                        background:
                          'linear-gradient(90deg, rgba(167,139,250,0.68), rgba(167,139,250,0.38), rgba(167,139,250,0.68))',
                      }}
                    />

                    {notesOnString.map(({ idx, note }) => {
                      const deltaSec = note.startTimeSec - currentTimeSec;
                      const leftPct = PLAYHEAD_PCT + deltaSec * PX_PER_SEC_PCT;
                      const barWidthPct = Math.max(4, note.durationSec * PX_PER_SEC_PCT - 2);
                      const state = feedbackMap.get(idx);
                      const isPassedWindow = deltaSec < -0.1;
                      const style = getNoteVisualStyle(note, state, isPassedWindow);
                      const isNearPlayhead = Math.abs(deltaSec) <= 0.18 || activeNoteIndex === idx;

                      return (
                        <div
                          key={`${idx}-${note.startTimeSec}`}
                          style={{ left: `${leftPct}%`, width: `${barWidthPct}%` }}
                          className="absolute top-1/2 -translate-y-1/2 flex items-center z-10"
                        >
                          {/* Note Duration Tail Bar */}
                          <div
                            className="h-1.5 sm:h-2 rounded-full w-full ml-3 opacity-92"
                            style={{
                              background: style.bar,
                              boxShadow: isNearPlayhead ? `0 0 12px ${style.ring}` : undefined,
                            }}
                          />

                          {/* Circular Fret Number Indicator */}
                          <button
                            type="button"
                            onClick={() => onTapNote(note)}
                            title={`${note.pitch} · Fret ${note.fret ?? 0} on ${str.label}`}
                            className={`absolute left-0 -translate-x-1/2 w-5 h-5 sm:w-7 sm:h-7 md:w-8 md:h-8 rounded-full flex items-center justify-center text-[10px] sm:text-xs md:text-sm font-black border-2 transition-transform hover:scale-110 motion-reduce:transition-none cursor-pointer ${
                              isNearPlayhead ? 'scale-115 ring-4 ring-white/30' : ''
                            }`}
                            style={{
                              borderColor: style.ring,
                              backgroundColor: style.bg,
                              color: style.text,
                              boxShadow: `0 0 ${isNearPlayhead ? 18 : 9}px ${style.ring}`,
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

      {/* Laptop/Desktop Compact Fretboard Guide (never shown on mobile/tablet) */}
      <CompactGuitarFretboardBar activeNote={activeNote} upcomingNote={upcomingNote} />
    </div>
  );
};
