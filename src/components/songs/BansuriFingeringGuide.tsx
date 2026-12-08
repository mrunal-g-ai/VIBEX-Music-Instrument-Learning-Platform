/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Final Bansuri Falling-Tile Song Studio
 *
 * Renders 8 vertical falling-swara lanes (Sa, Re, Ga, Ma, Pa, Dha, Ni, Sa'),
 * a glowing horizontal hit line, a realistic 6-hole bamboo Bansuri with
 * translucent blue/cyan shaded finger-coverage visualization over the exact
 * covered holes, and a compact Current / Next Swara + finger-count indicator.
 */

import React, { useMemo } from 'react';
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

export function formatFingerCoverageLabel(holes: number[]): string {
  const fullCount = holes.filter((v) => v >= 0.9).length;
  const halfCount = holes.filter((v) => v > 0.1 && v < 0.9).length;
  if (halfCount > 0 && fullCount === 0) {
    return '1 finger – half hole covered';
  }
  const total = fullCount + halfCount;
  const fingerWord = total === 1 ? 'finger' : 'fingers';
  const holeWord = total === 1 ? 'hole' : 'holes';
  if (halfCount > 0) {
    return `${total} ${fingerWord} – ${fullCount} full + ${halfCount} half ${holeWord} covered`;
  }
  return `${total} ${fingerWord} – ${total} ${holeWord} covered`;
}

export const BansuriFingeringGuide: React.FC<BansuriFingeringGuideProps> = ({
  notes,
  currentTimeSec,
  feedbackMap,
  activeNoteIndex,
  onTapNote,
}) => {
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

  const { currentNote, nextNote } = useMemo(() => {
    if (notes.length === 0) return { currentNote: null, nextNote: null };
    let curIdx = -1;
    if (activeNoteIndex !== null && notes[activeNoteIndex]) {
      curIdx = activeNoteIndex;
    } else {
      curIdx = notes.findIndex(
        (n) => currentTimeSec >= n.startTimeSec - 0.1 && currentTimeSec <= n.startTimeSec + n.durationSec
      );
      if (curIdx < 0) {
        curIdx = notes.findIndex((n) => n.startTimeSec >= currentTimeSec - 0.1);
      }
      if (curIdx < 0) curIdx = 0;
    }
    return {
      currentNote: notes[curIdx] || null,
      nextNote: notes[curIdx + 1] || null,
    };
  }, [activeNoteIndex, notes, currentTimeSec]);

  const holes = currentNote?.holes && currentNote.holes.length === 6 ? currentNote.holes : DEFAULT_HOLES;
  const coverageLabel = formatFingerCoverageLabel(holes);

  // Compute contiguous covered-hole shaded span(s) aligned to actual hole positions
  const shadedSpans = useMemo(() => {
    const spans: Array<{ leftPct: number; widthPct: number }> = [];
    let startIdx: number | null = null;
    for (let i = 0; i <= holes.length; i++) {
      const covered = i < holes.length && holes[i] > 0.1;
      if (covered && startIdx === null) {
        startIdx = i;
      } else if (!covered && startIdx !== null) {
        const endIdx = i - 1;
        const leftPct = FLUTE_HOLE_X_PCT[startIdx] - 2.9;
        const rightPct = FLUTE_HOLE_X_PCT[endIdx] + 2.9;
        spans.push({ leftPct, widthPct: rightPct - leftPct });
        startIdx = null;
      }
    }
    return spans;
  }, [holes]);

  return (
    <div
      data-testid="bansuri-fingering-stage"
      className="flex-1 min-h-0 w-full flex flex-col select-none"
    >
      <div
        data-testid="bansuri-falling-tiles-view"
        className="flex-1 min-h-[280px] w-full rounded-[26px] bg-gradient-to-b from-[#0E0824] via-[#170E3C] to-[#10092A] border border-[#A48BFF]/45 shadow-[inset_0_1px_24px_rgba(139,92,246,0.22),0_18px_46px_rgba(10,6,34,0.65)] flex flex-col overflow-hidden"
      >
        {/* Compact Current & Next Swara Indicator */}
        {currentNote && (
          <div
            data-testid="bansuri-current-next-bar"
            className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 bg-[#140C33]/85 border-b border-white/10 text-xs font-semibold text-white/90 shrink-0"
          >
            <div className="flex items-center gap-2.5">
              <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 border border-cyan-400/40 text-cyan-200 font-bold">
                Now: {currentNote.swara || currentNote.noteName} ({currentNote.pitch})
              </span>
              {nextNote && (
                <span className="px-2.5 py-0.5 rounded-full bg-purple-500/20 border border-purple-400/35 text-purple-200">
                  Next: {nextNote.swara || nextNote.noteName} ({nextNote.pitch})
                </span>
              )}
            </div>
            <span
              data-testid="bansuri-finger-coverage-label"
              className="px-2.5 py-0.5 rounded-full bg-cyan-400/15 border border-cyan-300/35 text-cyan-100 font-bold"
            >
              {coverageLabel}
            </span>
          </div>
        )}

        {/* Falling Swara Lanes */}
        <div className="relative flex-1 min-h-[180px] w-full overflow-hidden">
          <div className="absolute inset-0 grid grid-cols-8 pointer-events-none">
            {BANSURI_SWARA_LANES.map((lane) => (
              <div
                key={lane.id}
                className="border-r border-white/10 last:border-r-0 flex flex-col justify-end items-center pb-2"
              >
                <span className="text-[11px] font-bold text-white/50 tracking-wide">
                  {lane.label}
                </span>
              </div>
            ))}
          </div>

          {visibleNotes.map(({ note, idx }) => {
            const laneIdx = resolveSwaraLaneIndex(note);
            const lane = BANSURI_SWARA_LANES[laneIdx];
            const timeToHit = note.startTimeSec - currentTimeSec;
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

        {/* Realistic 6-Hole Bamboo Bansuri + Translucent Shaded Finger-Coverage Region */}
        <div className="relative h-24 sm:h-28 w-full flex items-center justify-center px-3 pb-2 bg-[#0B061D]/85 border-t border-white/10 shrink-0">
          <div className="relative w-full max-w-[820px] h-full flex items-center justify-center">
            <img
              src="/assets/instruments/bansuri-3d.png"
              alt="6-Hole Bamboo Bansuri"
              className="w-full h-full object-contain drop-shadow-[0_10px_22px_rgba(0,0,0,0.65)]"
            />

            {/* Translucent Shaded Finger-Coverage Overlay Aligned to Covered Holes */}
            {shadedSpans.map((span, spanIdx) => (
              <div
                key={spanIdx}
                data-testid={`bansuri-shaded-coverage-${spanIdx}`}
                style={{
                  left: `${span.leftPct}%`,
                  width: `${span.widthPct}%`,
                }}
                className="absolute top-1/2 -translate-y-1/2 h-9 sm:h-10 rounded-full bg-cyan-400/25 border border-cyan-300/60 shadow-[0_0_20px_rgba(34,211,238,0.45)] pointer-events-none transition-all duration-200"
              />
            ))}

            {/* 6 Physical Finger Hole Indicators */}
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
                  className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 transition-all duration-200 ${
                    isClosed
                      ? 'bg-cyan-400/90 border-cyan-100 shadow-[0_0_16px_rgba(34,211,238,0.95)]'
                      : isHalf
                      ? 'bg-gradient-to-r from-cyan-400/90 from-50% to-[#0B0818]/90 to-50% border-cyan-200 shadow-[0_0_12px_rgba(34,211,238,0.75)]'
                      : 'bg-[#0B0818]/95 border-white/30'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
