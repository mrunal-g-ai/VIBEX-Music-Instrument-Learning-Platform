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
  { stringNumber: 1, label: 'E', openPitch: 'E4', badgeColor: '#A967FF', glow: 'rgba(169,103,255,0.4)' },
  { stringNumber: 2, label: 'B', openPitch: 'B3', badgeColor: '#5A9AD6', glow: 'rgba(90,154,214,0.4)' },
  { stringNumber: 3, label: 'G', openPitch: 'G3', badgeColor: '#8B6EFF', glow: 'rgba(139,110,255,0.4)' },
  { stringNumber: 4, label: 'D', openPitch: 'D3', badgeColor: '#B57BFF', glow: 'rgba(181,123,255,0.4)' },
  { stringNumber: 5, label: 'A', openPitch: 'A2', badgeColor: '#78C681', glow: 'rgba(120,198,129,0.4)' },
  { stringNumber: 6, label: 'E', openPitch: 'E2', badgeColor: '#69EB64', glow: 'rgba(105,235,100,0.4)' },
];

/**
 * Feedback & Note Color Specification (controlled glow):
 * - Green (#78C681): correct note
 * - Yellow (#F6D781): timing warning
 * - Red (#F4607B): missed / incorrect note
 * - Blue (#5A9AD6): upcoming note
 * - White (#FFFFFF): neutral open-string indication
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

  // Neutral white indicator for middle open strings
  if ((note.fret ?? 0) === 0 && (note.stringNumber === 3 || note.stringNumber === 4)) {
    return {
      ring: '#FFFFFF',
      bar: 'linear-gradient(90deg, #FFFFFF, rgba(255,255,255,0.72))',
      text: '#FFFFFF',
      bg: '#1A1344',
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
  const PLAYHEAD_PCT = 38;
  const PIXEL_WINDOW_PAST = 2.2;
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

  // Moving vertical beat grid lines inside track coordinates synced to playback clock
  const beatMarkers = useMemo(() => {
    const startSec = Math.max(0, Math.floor(currentTimeSec - PIXEL_WINDOW_PAST));
    const endSec = Math.ceil(currentTimeSec + PIXEL_WINDOW_FUTURE);
    const lines: Array<{ sec: number; leftPct: number; major: boolean }> = [];
    for (let t = startSec; t <= endSec; t += 1) {
      const leftPct = PLAYHEAD_PCT + (t - currentTimeSec) * PX_PER_SEC_PCT;
      if (leftPct >= 0 && leftPct <= 100) {
        lines.push({ sec: t, leftPct, major: t % 2 === 0 });
      }
    }
    return lines;
  }, [currentTimeSec, PX_PER_SEC_PCT]);

  // Simultaneous chord stacks inside track coordinates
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
    () => notes.find((n) => n.startTimeSec >= currentTimeSec - 0.05) || notes[0] || null,
    [notes, currentTimeSec]
  );
  const currentChord = activeNote?.chord || upcomingNote?.chord || null;

  return (
    <div
      data-testid="guitar-tablature-stage"
      className="relative flex-1 min-h-0 w-full flex items-stretch gap-1.5 sm:gap-3 lg:gap-4 select-none"
    >
      {/* Prominent, Proportioned Vertical Acoustic Guitar Illustration on Left Edge */}
      <div className="relative w-[70px] sm:w-[104px] md:w-[138px] lg:w-[168px] xl:w-[192px] -ml-2 sm:-ml-3 lg:-ml-4 shrink-0 flex items-center justify-center pointer-events-none">
        <img
          src="/assets/instruments/guitar-3d.png"
          alt="Acoustic Guitar"
          loading="eager"
          className="h-[92%] max-h-[250px] sm:max-h-[360px] md:max-h-[500px] lg:max-h-[560px] xl:max-h-[600px] w-auto object-contain drop-shadow-[0_14px_26px_rgba(8,4,26,0.65)]"
        />
      </div>

      {/* Main 6-String Horizontal Tablature Surface (uses full vertical height without section/fretboard clutter) */}
      <div className="relative flex-1 min-h-0 rounded-[22px] sm:rounded-[28px] bg-gradient-to-b from-[#2A1C66]/84 via-[#211554]/90 to-[#1B1046]/94 border border-[#A48BFF]/35 shadow-[inset_0_1px_16px_rgba(167,139,250,0.16),0_16px_42px_rgba(10,6,34,0.5)] overflow-hidden backdrop-blur-md flex flex-col pt-1.5 pb-2 sm:py-3.5 lg:py-4 px-2.5 sm:px-5 lg:px-6">
        {/* Clean Chord Context Badge above strings when present */}
        {currentChord && (
          <div className="pointer-events-none shrink-0 pb-0.5 sm:pb-1 flex items-center justify-end z-30">
            <span className="px-2.5 py-0.5 rounded-full bg-white/10 border border-white/18 text-[10px] sm:text-[11px] font-black text-[#F6D781] backdrop-blur-sm">
              Chord: {currentChord}
            </span>
          </div>
        )}

        {/* Equal-Spaced 6-String Coordinate Grid */}
        <div className="relative flex-1 min-h-0 flex">
          {/* Track-Aligned Overlays (Beat Grid + Chord Connectors + Synchronized Playhead behind note digits) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex z-10"
          >
            {/* Spacer matching left string label column width + margin */}
            <div className="w-8 sm:w-10 lg:w-11 shrink-0 mr-2.5 sm:mr-3.5" />

            {/* Exact Play-Track Coordinate Area */}
            <div className="relative flex-1 h-full overflow-hidden">
              {/* Subtle Vertical Beat Grid Lines */}
              {beatMarkers.map((bm) => (
                <div
                  key={bm.sec}
                  style={{ left: `${bm.leftPct}%` }}
                  className={`absolute top-0 bottom-0 w-px ${
                    bm.major ? 'bg-white/[0.065]' : 'bg-white/[0.03]'
                  }`}
                />
              ))}

              {/* Simultaneous Chord Vertical Connectors */}
              {simultaneousGroups.map((grp, gIdx) => {
                const leftPct = PLAYHEAD_PCT + (grp.startTimeSec - currentTimeSec) * PX_PER_SEC_PCT;
                const topPct = ((grp.minStr - 0.5) / 6) * 100;
                const bottomPct = ((6 - grp.maxStr + 0.5) / 6) * 100;
                return (
                  <div
                    key={`chord-grp-${gIdx}`}
                    style={{
                      left: `${leftPct}%`,
                      top: `${topPct}%`,
                      bottom: `${bottomPct}%`,
                    }}
                    className="absolute -translate-x-1/2 w-[2px] bg-gradient-to-b from-[#5A9AD6]/60 via-white/50 to-[#78C681]/60"
                  />
                );
              })}

              {/* Synchronized Playhead Line + Marker */}
              <div
                data-testid="guitar-playhead"
                style={{ left: `${PLAYHEAD_PCT}%`, transform: 'translateX(-50%)' }}
                className="absolute top-0 bottom-0 flex flex-col items-center z-30"
              >
                <div className="w-0 h-0 border-l-[7px] border-r-[7px] border-t-[9px] border-l-transparent border-r-transparent border-t-white drop-shadow-[0_0_5px_#F4607B]" />
                <div className="w-[2.5px] flex-1 bg-gradient-to-b from-[#FF84A6] via-white to-[#F4607B] shadow-[0_0_10px_2px_rgba(244,96,123,0.65)] rounded-full" />
                <div className="w-2 h-2 rounded-full bg-white shadow-[0_0_8px_2px_#F4607B]" />
              </div>
            </div>
          </div>

          {/* 6 Equal Rows (`grid-rows-6` guarantees balanced spacing on all screen heights) */}
          <div className="relative z-20 flex-1 min-h-0 grid grid-rows-6">
            {GUITAR_STRINGS.map((str) => {
              const notesOnString = visibleNotes.filter(
                ({ note }) => (note.stringNumber ?? 3) === str.stringNumber
              );

              return (
                <div
                  key={str.stringNumber}
                  data-testid={`guitar-string-row-${str.stringNumber}`}
                  className="relative flex items-center min-h-0"
                >
                  {/* String Label Pill */}
                  <button
                    type="button"
                    onClick={() => {
                      const fallbackNote = notesOnString[0]?.note;
                      if (fallbackNote) onTapNote(fallbackNote);
                    }}
                    title={`String ${str.stringNumber} (${str.label} · ${str.openPitch})`}
                    className="relative z-20 w-8 sm:w-10 lg:w-11 h-5 sm:h-6 lg:h-7 rounded-full flex items-center justify-center text-[10px] sm:text-xs lg:text-sm font-black text-white bg-[#2C1E63] border-2 shrink-0 hover:scale-105 transition-transform motion-reduce:transition-none cursor-pointer"
                    style={{
                      borderColor: str.badgeColor,
                      boxShadow: `0 0 8px ${str.glow}`,
                    }}
                  >
                    {str.label}
                  </button>

                  {/* String Line + Scrolling Fret Notes */}
                  <div className="relative flex-1 h-full flex items-center ml-2.5 sm:ml-3.5 overflow-hidden">
                    <div
                      className="w-full rounded-full"
                      style={{
                        height: `${1.15 + (str.stringNumber - 1) * 0.22}px`,
                        background:
                          'linear-gradient(90deg, rgba(167,139,250,0.65), rgba(167,139,250,0.34), rgba(167,139,250,0.65))',
                      }}
                    />

                    {notesOnString.map(({ idx, note }) => {
                      const deltaSec = note.startTimeSec - currentTimeSec;
                      const leftPct = PLAYHEAD_PCT + deltaSec * PX_PER_SEC_PCT;
                      const barWidthPct = Math.max(4, note.durationSec * PX_PER_SEC_PCT - 1.5);
                      const state = feedbackMap.get(idx);
                      const isPassedWindow = deltaSec < -0.1;
                      const style = getNoteVisualStyle(note, state, isPassedWindow);
                      const isNearPlayhead = Math.abs(deltaSec) <= 0.16 || activeNoteIndex === idx;

                      return (
                        <div
                          key={`${idx}-${note.startTimeSec}`}
                          style={{ left: `${leftPct}%`, width: `${barWidthPct}%` }}
                          className="absolute top-1/2 -translate-y-1/2 flex items-center z-10"
                        >
                          {/* Duration Tail */}
                          <div
                            className="h-1.5 sm:h-2 rounded-full w-full ml-2.5 opacity-90"
                            style={{
                              background: style.bar,
                              boxShadow: isNearPlayhead ? `0 0 8px ${style.ring}` : undefined,
                            }}
                          />

                          {/* Fret Number Circle */}
                          <button
                            type="button"
                            onClick={() => onTapNote(note)}
                            title={`${note.pitch} · Fret ${note.fret ?? 0} on ${str.label}`}
                            className={`absolute left-0 -translate-x-1/2 w-5 h-5 sm:w-7 sm:h-7 lg:w-8 lg:h-8 rounded-full flex items-center justify-center text-[10px] sm:text-xs lg:text-sm font-black border-2 transition-transform hover:scale-110 motion-reduce:transition-none cursor-pointer ${
                              isNearPlayhead ? 'scale-110 ring-2 ring-white/45' : ''
                            }`}
                            style={{
                              borderColor: style.ring,
                              backgroundColor: style.bg,
                              color: style.text,
                              boxShadow: `0 0 ${isNearPlayhead ? 12 : 6}px ${style.ring}`,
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
    </div>
  );
};
