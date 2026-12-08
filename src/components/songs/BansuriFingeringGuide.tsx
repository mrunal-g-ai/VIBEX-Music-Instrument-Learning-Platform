/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Bansuri Falling-Swara Tile Interface & 6-Hole Bamboo Flute
 *
 * Renders 8 vertical falling-swara lanes (Sa, Re, Ga, Ma, Pa, Dha, Ni, Sa'),
 * a glowing horizontal hit line, and a realistic 6-hole bamboo Bansuri
 * with blue glowing covered-hole indicators synchronized to playback.
 */

import React, { useMemo, useState } from 'react';
import { ArrangementNote, NoteFeedbackState } from '../../types/songs';

interface BansuriFingeringGuideProps {
  notes: ArrangementNote[];
  currentTimeSec: number;
  feedbackMap: Map<number, NoteFeedbackState>;
  activeNoteIndex: number | null;
  onTapNote: (note: ArrangementNote) => void;
}

const DEFAULT_HOLES = [1, 1, 1, 0, 0, 0];

// Normalized X% centers of the 6 playing holes on `public/assets/instruments/bansuri-3d.png`
const FLUTE_HOLE_X_PCT = [47.47, 54.7, 62.0, 69.3, 76.54, 83.78];

export const BANSURI_SWARA_LANES: Array<{
  id: string;
  label: string;
  isCyan: boolean;
}> = [
  { id: 'Sa', label: 'Sa', isCyan: true },
  { id: 'Re', label: 'Re', isCyan: false },
  { id: 'Ga', label: 'Ga', isCyan: false },
  { id: 'Ma', label: 'Ma', isCyan: false },
  { id: 'Pa', label: 'Pa', isCyan: true },
  { id: 'Dha', label: 'Dha', isCyan: false },
  { id: 'Ni', label: 'Ni', isCyan: false },
  { id: "Sa'", label: "Sa'", isCyan: true },
];

export function resolveSwaraLaneIndex(note: ArrangementNote): number {
  const raw = (note.swara || note.noteName || '').trim();
  if (raw.startsWith("Sa'") || (raw === 'Sa' && note.octave >= 5)) return 7;
  if (raw.startsWith('Sa')) return 0;
  if (raw.startsWith('Re')) return 1;
  if (raw.startsWith('Ga')) return 2;
  if (raw.startsWith('Ma')) return 3;
  if (raw.startsWith('Pa')) return 4;
  if (raw.startsWith('Dha')) return 5;
  if (raw.startsWith('Ni')) return 6;
  // Fallback by MIDI semitone relative to C4 (60)
  const rel = ((note.midi - 60) % 12 + 12) % 12;
  if (note.midi >= 72 && rel === 0) return 7;
  if (rel <= 1) return 0;
  if (rel <= 3) return 1;
  if (rel === 4) return 2;
  if (rel <= 6) return 3;
  if (rel === 7) return 4;
  if (rel <= 9) return 5;
  return 6;
}

export const BansuriFingeringGuide: React.FC<BansuriFingeringGuideProps> = ({
  notes,
  currentTimeSec,
  feedbackMap,
  activeNoteIndex,
  onTapNote,
}) => {
  const [viewMode, setViewMode] = useState<'tiles' | 'sheet'>('tiles');
  const LOOKAHEAD_SEC = 4.0;
  const LOOKBEHIND_SEC = 0.6;

  const visibleNotes = useMemo(() => {
    return notes
      .map((note, idx) => ({ note, idx }))
      .filter(({ note }) => {
        const end = note.startTimeSec + note.durationSec;
        return end >= currentTimeSec - LOOKBEHIND_SEC && note.startTimeSec <= currentTimeSec + LOOKAHEAD_SEC;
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

  const holes = currentNote?.holes && currentNote.holes.length === 6 ? currentNote.holes : DEFAULT_HOLES;

  return (
    <div
      data-testid="bansuri-fingering-stage"
      className="flex-1 min-h-0 w-full flex flex-col gap-2 select-none"
    >
      {/* Top-right Tiles | Music Sheet Switch */}
      <div className="flex items-center justify-end px-1 shrink-0">
        <div className="inline-flex items-center rounded-full bg-[#1C1245]/90 border border-[#A48BFF]/35 p-0.5 text-xs font-bold">
          <button
            type="button"
            data-testid="bansuri-mode-tiles"
            onClick={() => setViewMode('tiles')}
            className={`px-3.5 py-1 rounded-full transition-colors ${
              viewMode === 'tiles'
                ? 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white shadow-sm'
                : 'text-white/70 hover:text-white'
            }`}
          >
            Tiles
          </button>
          <button
            type="button"
            data-testid="bansuri-mode-sheet"
            onClick={() => setViewMode('sheet')}
            className={`px-3.5 py-1 rounded-full transition-colors ${
              viewMode === 'sheet'
                ? 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white shadow-sm'
                : 'text-white/70 hover:text-white'
            }`}
          >
            Music Sheet
          </button>
        </div>
      </div>

      {viewMode === 'tiles' ? (
        <div
          data-testid="bansuri-falling-tiles-view"
          className="flex-1 min-h-[280px] w-full rounded-[26px] bg-gradient-to-b from-[#10092A] via-[#191042] to-[#120A2E] border border-[#A48BFF]/45 shadow-[inset_0_1px_24px_rgba(139,92,246,0.22),0_18px_46px_rgba(10,6,34,0.6)] flex flex-col overflow-hidden"
        >
          {/* Falling Swara Lanes */}
          <div className="relative flex-1 min-h-[180px] w-full overflow-hidden">
            {/* 8 Vertical Translucent Lanes */}
            <div className="absolute inset-0 grid grid-cols-8 pointer-events-none">
              {BANSURI_SWARA_LANES.map((lane) => (
                <div
                  key={lane.id}
                  className="border-r border-white/10 last:border-r-0 flex flex-col justify-end items-center pb-2"
                >
                  <span className="text-[11px] font-bold text-white/45 tracking-wide">
                    {lane.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Falling Swara Tiles */}
            {visibleNotes.map(({ note, idx }) => {
              const laneIdx = resolveSwaraLaneIndex(note);
              const lane = BANSURI_SWARA_LANES[laneIdx];
              const timeToHit = note.startTimeSec - currentTimeSec;
              // Hit line is at bottom (92% of lane height); future notes fall from top
              const bottomPct = Math.max(4, Math.min(96, 8 + (timeToHit / LOOKAHEAD_SEC) * 86));
              const heightPct = Math.max(10, Math.min(34, (note.durationSec / LOOKAHEAD_SEC) * 86));
              const isNow =
                activeNoteIndex === idx ||
                (currentTimeSec >= note.startTimeSec - 0.1 &&
                  currentTimeSec <= note.startTimeSec + note.durationSec);
              const state = feedbackMap.get(idx);

              let tileClass = lane.isCyan
                ? 'bg-gradient-to-b from-cyan-400/90 to-blue-600/90 border-cyan-300 shadow-[0_0_16px_rgba(34,211,238,0.55)]'
                : 'bg-gradient-to-b from-purple-500/90 to-fuchsia-600/90 border-fuchsia-300 shadow-[0_0_16px_rgba(217,70,239,0.55)]';

              if (state === 'correct') {
                tileClass = 'bg-gradient-to-b from-emerald-400 to-green-600 border-emerald-200 shadow-[0_0_18px_rgba(34,197,94,0.8)]';
              } else if (state === 'missed') {
                tileClass = 'bg-gradient-to-b from-rose-500 to-red-700 border-rose-300 shadow-[0_0_18px_rgba(239,68,68,0.8)]';
              } else if (state === 'timing_warn') {
                tileClass = 'bg-gradient-to-b from-slate-400 to-slate-600 border-slate-300 opacity-80';
              } else if (isNow) {
                tileClass = `${tileClass} ring-2 ring-amber-300 shadow-[0_0_22px_rgba(250,204,21,0.9)]`;
              }

              return (
                <button
                  key={`${idx}-${note.startTimeSec}-${note.midi}`}
                  type="button"
                  data-testid={`bansuri-tile-${idx}`}
                  data-active={isNow ? 'true' : 'false'}
                  onClick={() => onTapNote(note)}
                  style={{
                    left: `calc(${(laneIdx / 8) * 100}% + 6px)`,
                    width: `calc(${100 / 8}% - 12px)`,
                    bottom: `${bottomPct}%`,
                    height: `${heightPct}%`,
                  }}
                  className={`absolute rounded-xl border text-white font-extrabold text-xs sm:text-sm flex items-center justify-center transition-shadow cursor-pointer ${tileClass}`}
                >
                  {note.swara || lane.label}
                </button>
              );
            })}

            {/* Bright Horizontal Hit Line */}
            <div
              aria-hidden="true"
              className="absolute left-0 right-0 bottom-[8%] h-[3px] bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-cyan-400 shadow-[0_0_16px_rgba(34,211,238,0.9)] z-20"
            />
          </div>

          {/* Realistic 6-Hole Bamboo Bansuri Directly Below Hit Line */}
          <div className="relative h-24 sm:h-28 w-full flex items-center justify-center px-3 pb-2 bg-[#0D0722]/75 border-t border-white/10 shrink-0">
            <div className="relative w-full max-w-[820px] h-full flex items-center justify-center">
              <img
                src="/assets/instruments/bansuri-3d.png"
                alt="6-Hole Bamboo Bansuri"
                className="w-full h-full object-contain drop-shadow-[0_10px_22px_rgba(0,0,0,0.65)]"
              />
              {FLUTE_HOLE_X_PCT.map((xPct, holeIdx) => {
                const val = holes[holeIdx] ?? 0;
                const isClosed = val >= 0.9;
                const isHalf = val > 0.1 && val < 0.9;
                return (
                  <div
                    key={holeIdx}
                    data-testid={`bansuri-hole-${holeIdx}`}
                    data-state={isClosed ? 'closed' : isHalf ? 'half' : 'open'}
                    style={{ left: `${xPct}%` }}
                    className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 transition-all ${
                      isClosed
                        ? 'bg-cyan-400/90 border-cyan-200 shadow-[0_0_14px_rgba(34,211,238,0.95)]'
                        : isHalf
                        ? 'bg-gradient-to-r from-cyan-400/90 from-50% to-[#0B0818]/90 to-50% border-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.7)]'
                        : 'bg-[#0B0818]/90 border-white/30'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        /* Separate Music Sheet View */
        <div
          data-testid="bansuri-sheet-view"
          className="flex-1 min-h-[260px] w-full rounded-[26px] bg-gradient-to-b from-[#170F38] via-[#20144C] to-[#26185B] border border-[#A48BFF]/40 p-4 flex flex-col justify-center overflow-x-auto"
        >
          <svg viewBox="0 0 820 180" className="w-full h-full max-h-[260px] block">
            {[0, 1, 2, 3, 4].map((line) => {
              const y = 45 + line * 20;
              return (
                <line
                  key={line}
                  x1="30"
                  y1={y}
                  x2="790"
                  y2={y}
                  stroke="rgba(255,255,255,0.35)"
                  strokeWidth="1.5"
                />
              );
            })}
            <text x="38" y="112" fill="#BAE6FD" fontSize="54" fontFamily="serif">
              𝄞
            </text>
            {visibleNotes.map(({ note, idx }) => {
              const x = 140 + (note.startTimeSec - currentTimeSec + 0.6) * 140;
              if (x < 90 || x > 780) return null;
              const laneIdx = resolveSwaraLaneIndex(note);
              const y = 125 - laneIdx * 10;
              const isNow =
                activeNoteIndex === idx ||
                (currentTimeSec >= note.startTimeSec - 0.1 &&
                  currentTimeSec <= note.startTimeSec + note.durationSec);
              return (
                <g key={idx} onClick={() => onTapNote(note)} style={{ cursor: 'pointer' }}>
                  <ellipse
                    cx={x}
                    cy={y}
                    rx="10"
                    ry="7"
                    fill={isNow ? '#FACC15' : '#22D3EE'}
                    stroke="#FFFFFF"
                    strokeWidth={isNow ? 2.5 : 1.5}
                  />
                  <text x={x} y={y + 24} textAnchor="middle" fill="#E9D5FF" fontSize="11" fontWeight="bold">
                    {note.swara || note.pitch}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      )}
    </div>
  );
};
