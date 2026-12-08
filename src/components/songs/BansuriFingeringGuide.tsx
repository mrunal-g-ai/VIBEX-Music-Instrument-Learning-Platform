/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Bansuri Falling-Tile Song Studio (Hole-Aligned Reference Implementation)
 *
 * Aligns 6 vertical falling-note lanes directly above the 6 physical finger holes
 * of the horizontal bamboo Bansuri (`FLUTE_HOLE_X_PCT`), with a translucent blue
 * shaded coverage beam rising from the exact covered holes across the hit line
 * into the falling-note area.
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

const STANDARD_BANSURI_SWARA_HOLES: Record<string, number[]> = {
  Sa: [1, 1, 1, 0, 0, 0],
  "Sa'": [1, 1, 1, 0, 0, 0],
  Re: [1, 1, 0, 0, 0, 0],
  Re_komal: [1, 1, 0.5, 0, 0, 0],
  Ga: [1, 0, 0, 0, 0, 0],
  Ga_komal: [1, 0.5, 0, 0, 0, 0],
  Ma: [0.5, 0, 0, 0, 0, 0],
  'म': [0.5, 0, 0, 0, 0, 0],
  'Ma#': [0, 0, 0, 0, 0, 0],
  Pa: [1, 1, 1, 1, 1, 1],
  Dha: [1, 1, 1, 1, 1, 0],
  Dha_komal: [1, 1, 1, 1, 0.5, 0],
  Ni: [1, 1, 1, 1, 0, 0],
  Ni_komal: [1, 1, 1, 0.5, 0, 0],
};

export function resolveValidatedBansuriHoles(note: ArrangementNote | null | undefined): number[] {
  if (!note) return DEFAULT_HOLES;
  if (Array.isArray(note.holes) && note.holes.length === 6) return note.holes;
  const raw = (note.swara || note.noteName || '').trim();
  return STANDARD_BANSURI_SWARA_HOLES[raw] || DEFAULT_HOLES;
}

// Normalized X% centers of the 6 playing holes on `public/assets/instruments/bansuri-3d.png`
export const FLUTE_HOLE_X_PCT = [47.47, 54.7, 62.0, 69.3, 76.54, 83.78];

/**
 * Resolves which of the 6 hole-aligned lanes (0..5) a swara pill falls in,
 * based on the last covered hole in its validated 6-hole fingering.
 */
export function resolveHoleLaneIndex(holes: number[]): number {
  for (let i = holes.length - 1; i >= 0; i--) {
    if ((holes[i] ?? 0) > 0.1) return i;
  }
  return 0;
}

export function getSwaraPillColors(swaraRaw: string): {
  body: string;
  cap: string;
  glow: string;
} {
  const s = swaraRaw.trim();
  if (s.startsWith('Ga')) {
    return {
      body: 'from-purple-500/95 to-fuchsia-600/95 border-purple-300',
      cap: 'bg-purple-500 border-purple-200',
      glow: 'shadow-[0_0_16px_rgba(168,85,247,0.65)]',
    };
  }
  if (s.startsWith('Re')) {
    return {
      body: 'from-emerald-400/95 to-green-600/95 border-emerald-200',
      cap: 'bg-emerald-500 border-emerald-200',
      glow: 'shadow-[0_0_16px_rgba(34,197,94,0.65)]',
    };
  }
  if (s.startsWith('Ma')) {
    return {
      body: 'from-amber-400/95 to-orange-500/95 border-amber-200',
      cap: 'bg-amber-500 border-amber-100',
      glow: 'shadow-[0_0_16px_rgba(245,158,11,0.65)]',
    };
  }
  if (s.startsWith('Dha')) {
    return {
      body: 'from-purple-500/95 to-violet-600/95 border-purple-300',
      cap: 'bg-purple-500 border-purple-200',
      glow: 'shadow-[0_0_16px_rgba(168,85,247,0.65)]',
    };
  }
  if (s.startsWith('Ni')) {
    return {
      body: 'from-indigo-400/95 to-blue-600/95 border-indigo-200',
      cap: 'bg-indigo-500 border-indigo-200',
      glow: 'shadow-[0_0_16px_rgba(99,102,241,0.65)]',
    };
  }
  // Sa, Pa, Sa' -> Cyan / Blue
  return {
    body: 'from-sky-400/95 to-blue-600/95 border-sky-200',
    cap: 'bg-sky-500 border-sky-100',
    glow: 'shadow-[0_0_18px_rgba(56,189,248,0.75)]',
  };
}

export function computeShadedCoverageSpans(
  holes: number[]
): Array<{ leftPct: number; widthPct: number; isHalfEnd: boolean }> {
  const spans: Array<{ leftPct: number; widthPct: number; isHalfEnd: boolean }> = [];
  let startIdx: number | null = null;
  for (let i = 0; i <= holes.length; i++) {
    const covered = i < holes.length && holes[i] > 0.1;
    if (covered && startIdx === null) {
      startIdx = i;
    } else if (!covered && startIdx !== null) {
      const endIdx = i - 1;
      const endVal = holes[endIdx] ?? 0;
      const isHalfEnd = endVal > 0.1 && endVal < 0.9;
      const leftPct = FLUTE_HOLE_X_PCT[startIdx] - 2.9;
      // For half-covered Ma hole, terminate the blue shaded beam at the center dividing line (left half only)
      const rightPct = isHalfEnd ? FLUTE_HOLE_X_PCT[endIdx] : FLUTE_HOLE_X_PCT[endIdx] + 2.9;
      spans.push({ leftPct, widthPct: Math.max(2.2, rightPct - leftPct), isHalfEnd });
      startIdx = null;
    }
  }
  return spans;
}

export function isHalfMaTile(note: ArrangementNote): boolean {
  const swara = (note.swara || note.noteName || '').trim();
  if (swara === 'Ma' || swara === 'म' || swara.startsWith('Ma ')) return true;
  const holes = resolveValidatedBansuriHoles(note);
  return holes.some((v) => v > 0.1 && v < 0.9);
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
  const LOOKAHEAD_SEC = 4.2;
  const LOOKBEHIND_SEC = 0.5;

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

  const holes = resolveValidatedBansuriHoles(currentNote);
  const coverageLabel = formatFingerCoverageLabel(holes);

  // Contiguous shaded blue region(s) aligned directly to covered hole X% positions (half-width for Ma)
  const shadedSpans = useMemo(() => computeShadedCoverageSpans(holes), [holes]);

  return (
    <div
      data-testid="bansuri-fingering-stage"
      className="flex-1 min-h-0 w-full flex flex-col select-none"
    >
      <div
        data-testid="bansuri-falling-tiles-view"
        className="flex-1 min-h-[280px] w-full rounded-[26px] bg-gradient-to-b from-[#070510] via-[#0F0924] to-[#080512] border border-[#A48BFF]/40 shadow-[inset_0_1px_24px_rgba(139,92,246,0.18),0_18px_46px_rgba(10,6,34,0.7)] flex flex-col overflow-hidden"
      >
        {/* Compact Current & Next Swara Indicator */}
        {currentNote && (
          <div
            data-testid="bansuri-current-next-bar"
            className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 bg-[#120B2B]/85 border-b border-white/10 text-xs font-semibold text-white/90 shrink-0"
          >
            <div className="flex items-center gap-2.5">
              <span className="px-2.5 py-0.5 rounded-full bg-sky-500/20 border border-sky-400/40 text-sky-200 font-bold">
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
              className="px-2.5 py-0.5 rounded-full bg-sky-400/15 border border-sky-300/35 text-sky-100 font-bold"
            >
              {coverageLabel}
            </span>
          </div>
        )}

        {/* Shared Coordinate Stage: 6 Hole-Aligned Vertical Lanes + Blue Coverage Beams + Bamboo Bansuri */}
        <div className="relative flex-1 min-h-[220px] w-full flex flex-col items-center justify-end overflow-hidden px-3 pb-2">
          <div className="relative w-full max-w-[860px] flex-1 min-h-0 flex flex-col">
            {/* Falling-Note Area (aligned to FLUTE_HOLE_X_PCT) */}
            <div className="relative flex-1 min-h-[150px] w-full overflow-hidden">
              {/* Subtle Horizontal Beat Guide Lines */}
              {[25, 50, 75].map((pct) => (
                <div
                  key={pct}
                  aria-hidden="true"
                  style={{ top: `${pct}%` }}
                  className="absolute left-0 right-0 h-px bg-white/10 pointer-events-none"
                />
              ))}

              {/* 6 Vertical Translucent Note Lanes Aligned Directly Above the 6 Physical Flute Holes */}
              {FLUTE_HOLE_X_PCT.map((xPct, holeIdx) => (
                <div
                  key={holeIdx}
                  data-testid={`bansuri-lane-${holeIdx}`}
                  style={{ left: `${xPct}%` }}
                  className="absolute top-0 bottom-0 -translate-x-1/2 w-[4.4%] bg-white/[0.06] border-x border-white/[0.08] pointer-events-none"
                />
              ))}

              {/* Translucent Blue Shaded Finger-Coverage Beams Rising from Covered Holes */}
              {shadedSpans.map((span, spanIdx) => (
                <div
                  key={spanIdx}
                  data-testid={`bansuri-shaded-coverage-${spanIdx}`}
                  style={{
                    left: `${span.leftPct}%`,
                    width: `${span.widthPct}%`,
                  }}
                  className="absolute bottom-0 h-[44%] rounded-t-xl bg-gradient-to-t from-sky-500/75 via-blue-500/45 to-sky-400/0 border-x border-sky-300/40 shadow-[0_0_24px_rgba(56,189,248,0.4)] pointer-events-none transition-all duration-200 z-10"
                />
              ))}

              {/* Falling Swara Tiles in Their Hole-Aligned Lanes */}
              {visibleNotes.map(({ note, idx }) => {
                const noteHoles = resolveValidatedBansuriHoles(note);
                const laneIdx = resolveHoleLaneIndex(noteHoles);
                const xPct = FLUTE_HOLE_X_PCT[laneIdx];
                const timeToHit = note.startTimeSec - currentTimeSec;
                const bottomPct = Math.max(2, Math.min(96, 4 + (timeToHit / LOOKAHEAD_SEC) * 90));
                const heightPct = Math.max(10, Math.min(34, (note.durationSec / LOOKAHEAD_SEC) * 90));
                const isNow =
                  activeNoteIndex === idx ||
                  (currentTimeSec >= note.startTimeSec - 0.1 &&
                    currentTimeSec <= note.startTimeSec + note.durationSec);
                const state = feedbackMap.get(idx);
                const swaraLabel = note.swara || note.noteName || '';
                const colors = getSwaraPillColors(swaraLabel);
                const isMaHalf = isHalfMaTile(note);

                let bodyStyle = `bg-gradient-to-b ${colors.body} ${colors.glow}`;
                let capStyle = colors.cap;
                if (state === 'correct') {
                  bodyStyle = 'bg-gradient-to-b from-emerald-400 to-green-600 border-emerald-200 shadow-[0_0_18px_rgba(34,197,94,0.85)]';
                  capStyle = 'bg-emerald-500 border-emerald-100';
                } else if (state === 'missed') {
                  bodyStyle = 'bg-gradient-to-b from-rose-500 to-red-700 border-rose-300 shadow-[0_0_18px_rgba(239,68,68,0.85)]';
                  capStyle = 'bg-rose-600 border-rose-200';
                } else if (state === 'timing_warn') {
                  bodyStyle = 'bg-gradient-to-b from-slate-400 to-slate-600 border-slate-300 opacity-80';
                  capStyle = 'bg-slate-500 border-slate-200';
                } else if (isNow && !isMaHalf) {
                  bodyStyle = `${bodyStyle} ring-2 ring-amber-300`;
                }

                if (isMaHalf) {
                  return (
                    <button
                      key={`${idx}-${note.startTimeSec}-${note.midi}`}
                      type="button"
                      data-testid={`bansuri-tile-${idx}`}
                      data-active={isNow ? 'true' : 'false'}
                      data-half-tile="true"
                      onClick={() => onTapNote(note)}
                      style={{
                        left: `${xPct}%`,
                        bottom: `${bottomPct}%`,
                        height: `${heightPct}%`,
                      }}
                      className={`absolute -translate-x-full w-[2.2%] min-w-[16px] rounded-l-full rounded-r-none border-l border-t border-b border-r-0 flex flex-col justify-end items-center pb-1.5 cursor-pointer z-20 transition-shadow overflow-hidden ${bodyStyle}`}
                    >
                      <span className="text-white font-extrabold text-[10px] sm:text-[11px] leading-none tracking-tight drop-shadow-sm">
                        {swaraLabel}
                      </span>
                    </button>
                  );
                }

                return (
                  <button
                    key={`${idx}-${note.startTimeSec}-${note.midi}`}
                    type="button"
                    data-testid={`bansuri-tile-${idx}`}
                    data-active={isNow ? 'true' : 'false'}
                    onClick={() => onTapNote(note)}
                    style={{
                      left: `${xPct}%`,
                      bottom: `${bottomPct}%`,
                      height: `${heightPct}%`,
                    }}
                    className={`absolute -translate-x-1/2 w-[4.2%] min-w-[28px] rounded-full border flex flex-col justify-end items-center pb-0.5 cursor-pointer z-20 transition-shadow ${bodyStyle}`}
                  >
                    <span
                      className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full border text-white font-extrabold text-[10px] sm:text-xs flex items-center justify-center shadow-sm ${capStyle}`}
                    >
                      {swaraLabel}
                    </span>
                  </button>
                );
              })}

              {/* Thin Bright Horizontal Hit Line */}
              <div
                aria-hidden="true"
                className="absolute left-0 right-0 bottom-0 h-[2.5px] bg-white/90 shadow-[0_0_14px_rgba(56,189,248,0.9)] z-30"
              />
            </div>

            {/* Realistic Horizontal 6-Hole Bamboo Bansuri Directly Below the Hit Line */}
            <div className="relative h-20 sm:h-24 w-full shrink-0 flex items-center justify-center">
              <img
                src="/assets/instruments/bansuri-3d.png"
                alt="6-Hole Bamboo Bansuri"
                className="w-full h-full object-contain drop-shadow-[0_10px_22px_rgba(0,0,0,0.75)]"
              />
              {FLUTE_HOLE_X_PCT.map((xPct, holeIdx) => {
                const val = holes[holeIdx] ?? 0;
                const isClosed = val >= 0.9;
                const isHalf = val > 0.1 && val < 0.9;
                if (isHalf) {
                  return (
                    <div
                      key={holeIdx}
                      data-testid={`bansuri-hole-${holeIdx}`}
                      data-state="half"
                      style={{ left: `${xPct}%` }}
                      className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 border-sky-200/80 overflow-hidden flex items-stretch transition-all duration-200"
                    >
                      <span
                        data-testid={`bansuri-hole-${holeIdx}-left-half`}
                        className="w-1/2 h-full bg-sky-400/95 shadow-[inset_0_0_8px_rgba(34,211,238,0.95),0_0_10px_rgba(34,211,238,0.8)]"
                      />
                      <span
                        data-testid={`bansuri-hole-${holeIdx}-divider`}
                        className="w-[1.5px] h-full bg-white/95 shrink-0"
                      />
                      <span
                        data-testid={`bansuri-hole-${holeIdx}-right-half`}
                        className="flex-1 h-full bg-[#1C0F08]/95"
                      />
                    </div>
                  );
                }
                return (
                  <div
                    key={holeIdx}
                    data-testid={`bansuri-hole-${holeIdx}`}
                    data-state={isClosed ? 'closed' : 'open'}
                    style={{ left: `${xPct}%` }}
                    className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 transition-all duration-200 ${
                      isClosed
                        ? 'bg-sky-400/95 border-sky-100 shadow-[0_0_16px_rgba(56,189,248,0.95)]'
                        : 'bg-[#2A170D]/95 border-[#5C341E]/80'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
