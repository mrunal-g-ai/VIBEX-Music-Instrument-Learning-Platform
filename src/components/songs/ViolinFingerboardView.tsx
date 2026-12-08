/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Interactive Violin Fingerboard Learning Visualization
 *
 * Displays a realistic horizontal violin (scroll, pegbox, nut, ebony fingerboard,
 * and body) with 4 color-coded strings (E=Orange, A=Purple, D=Blue, G=Green),
 * glowing circular note markers, dotted vertical guide lines, finger numbers (0-4),
 * and real-time song/mic/camera feedback.
 */

import React, { useMemo, useState } from 'react';
import { ArrangementNote, NoteFeedbackState } from '../../types/songs';

interface ViolinFingerboardViewProps {
  notes: ArrangementNote[];
  currentTimeSec: number;
  feedbackMap: Map<number, NoteFeedbackState>;
  activeNoteIndex: number | null;
  onTapNote: (note: ArrangementNote) => void;
}

export interface ViolinStringSpec {
  id: 'E' | 'A' | 'D' | 'G';
  label: string;
  openNote: string;
  baseMidi: number;
  color: string;
  glow: string;
  yPercent: number;
}

export const VIOLIN_STRING_SPECS: ViolinStringSpec[] = [
  { id: 'E', label: 'E', openNote: 'E5', baseMidi: 76, color: '#F97316', glow: 'rgba(249,115,22,0.75)', yPercent: 28 },
  { id: 'A', label: 'A', openNote: 'A4', baseMidi: 69, color: '#A855F7', glow: 'rgba(168,85,247,0.75)', yPercent: 43 },
  { id: 'D', label: 'D', openNote: 'D4', baseMidi: 62, color: '#3B82F6', glow: 'rgba(59,130,246,0.75)', yPercent: 58 },
  { id: 'G', label: 'G', openNote: 'G3', baseMidi: 55, color: '#22C55E', glow: 'rgba(34,197,94,0.75)', yPercent: 73 },
];

export function resolveViolinStringAndFinger(note: ArrangementNote): {
  spec: ViolinStringSpec;
  semitones: number;
  finger: number;
  xPercent: number;
} {
  const midi = note.midi;
  let spec: ViolinStringSpec | undefined;

  const strIdx = (note as { stringIndex?: number }).stringIndex;
  if (typeof strIdx === 'number') {
    // 1=E, 2=A, 3=D, 4=G
    spec = VIOLIN_STRING_SPECS[Math.max(0, Math.min(3, strIdx - 1))];
  }

  if (!spec) {
    // Pick highest open string <= midi
    spec =
      VIOLIN_STRING_SPECS.find((s) => midi >= s.baseMidi) ||
      VIOLIN_STRING_SPECS[VIOLIN_STRING_SPECS.length - 1];
  }

  const semitones = Math.max(0, Math.min(12, midi - spec.baseMidi));
  let finger = typeof note.finger === 'number' ? note.finger : 0;
  if (typeof note.finger !== 'number') {
    if (semitones === 0) finger = 0;
    else if (semitones <= 2) finger = 1;
    else if (semitones <= 4) finger = 2;
    else if (semitones <= 6) finger = 3;
    else finger = 4;
  }

  // Acoustic string-length ratio (1 - 2^(-n/12)) mapped onto the ebony fingerboard [27% .. 87%]
  const acousticRatio = (1 - Math.pow(2, -semitones / 12)) / (1 - Math.pow(2, -9 / 12));
  const clampedRatio = Math.max(0, Math.min(1, acousticRatio));
  const xPercent = 27 + clampedRatio * 58;

  return { spec, semitones, finger, xPercent };
}

export const ViolinFingerboardView: React.FC<ViolinFingerboardViewProps> = ({
  notes,
  currentTimeSec,
  feedbackMap,
  activeNoteIndex,
  onTapNote,
}) => {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  // Show active note + upcoming phrase (up to 6 notes) so the fingerboard stays clean & readable
  const displayedNotes = useMemo(() => {
    if (notes.length === 0) return [];
    let startIdx = 0;
    if (activeNoteIndex !== null && activeNoteIndex >= 0) {
      startIdx = activeNoteIndex;
    } else {
      const idx = notes.findIndex((n) => n.startTimeSec + n.durationSec >= currentTimeSec - 0.15);
      startIdx = idx >= 0 ? idx : Math.max(0, notes.length - 5);
    }
    return notes.slice(startIdx, startIdx + 5).map((note, offset) => ({
      note,
      idx: startIdx + offset,
      isCurrent: startIdx + offset === activeNoteIndex || (offset === 0 && activeNoteIndex === null),
      isNext: offset === 1,
    }));
  }, [notes, currentTimeSec, activeNoteIndex]);

  const inspectedItem = useMemo(() => {
    if (selectedIdx !== null && notes[selectedIdx]) {
      return { note: notes[selectedIdx], idx: selectedIdx };
    }
    const cur = displayedNotes.find((d) => d.isCurrent) || displayedNotes[0];
    return cur ? { note: cur.note, idx: cur.idx } : null;
  }, [selectedIdx, notes, displayedNotes]);

  const inspectedMeta = useMemo(
    () => (inspectedItem ? resolveViolinStringAndFinger(inspectedItem.note) : null),
    [inspectedItem]
  );

  return (
    <div
      data-testid="violin-fingerboard-view"
      className="relative flex-1 min-h-[260px] w-full rounded-[26px] bg-gradient-to-b from-[#170F38] via-[#1C1245] to-[#120A2E] border border-[#A48BFF]/35 overflow-hidden flex flex-col justify-between p-3 sm:p-4 select-none shadow-[inset_0_1px_24px_rgba(167,139,250,0.18),0_18px_46px_rgba(10,6,34,0.55)]"
    >
      {/* Realistic Horizontal Violin + Fingerboard Canvas */}
      <div className="relative flex-1 min-h-0 w-full flex items-center justify-center">
        <svg
          viewBox="0 0 1000 320"
          preserveAspectRatio="xMidYMid meet"
          className="w-full h-full max-h-[360px] block"
        >
          <defs>
            <linearGradient id="violinWood" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#D97724" />
              <stop offset="45%" stopColor="#B45309" />
              <stop offset="100%" stopColor="#7C2D12" />
            </linearGradient>
            <linearGradient id="ebonyBoard" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1E1B24" />
              <stop offset="50%" stopColor="#0F0D14" />
              <stop offset="100%" stopColor="#1B1722" />
            </linearGradient>
            <filter id="markerGlow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Violin Body (Right Side) */}
          <path
            d="M 800 95 C 835 35, 920 15, 1000 20 L 1000 300 C 920 305, 835 285, 800 225 Z"
            fill="url(#violinWood)"
            stroke="#F59E0B"
            strokeOpacity="0.35"
            strokeWidth="2"
          />

          {/* Scroll & Pegbox (Left Side) */}
          <rect x="65" y="108" width="145" height="104" rx="18" fill="url(#violinWood)" />
          <circle cx="52" cy="160" r="36" fill="url(#violinWood)" stroke="#7C2D12" strokeWidth="3" />
          <circle cx="52" cy="160" r="18" fill="#9A3412" />
          {/* Tuning Pegs */}
          <rect x="108" y="54" width="18" height="58" rx="7" fill="#7C2D12" />
          <ellipse cx="117" cy="52" rx="16" ry="11" fill="#9A3412" />
          <rect x="155" y="50" width="18" height="62" rx="7" fill="#7C2D12" />
          <ellipse cx="164" cy="48" rx="16" ry="11" fill="#9A3412" />
          <rect x="108" y="208" width="18" height="58" rx="7" fill="#7C2D12" />
          <ellipse cx="117" cy="268" rx="16" ry="11" fill="#9A3412" />
          <rect x="155" y="208" width="18" height="62" rx="7" fill="#7C2D12" />
          <ellipse cx="164" cy="272" rx="16" ry="11" fill="#9A3412" />

          {/* Ebony Fingerboard */}
          <polygon
            points="210,104 920,88 920,232 210,216"
            fill="url(#ebonyBoard)"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="1.5"
          />
          {/* Nut */}
          <rect x="206" y="103" width="8" height="114" rx="2" fill="#E5E7EB" opacity="0.85" />

          {/* 4 Horizontal Strings (E=Orange, A=Purple, D=Blue, G=Green) */}
          {VIOLIN_STRING_SPECS.map((s) => {
            const y = (s.yPercent / 100) * 320;
            return (
              <g key={s.id}>
                <line
                  x1="212"
                  y1={y}
                  x2="920"
                  y2={y}
                  stroke={s.color}
                  strokeWidth="2.4"
                  strokeOpacity="0.85"
                />
                {/* Left String Badge */}
                <rect
                  x="176"
                  y={y - 13}
                  width="34"
                  height="26"
                  rx="13"
                  fill={s.color}
                  fillOpacity="0.22"
                  stroke={s.color}
                  strokeWidth="1.8"
                />
                <text
                  x="193"
                  y={y + 5}
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="14"
                  fontWeight="bold"
                >
                  {s.label}
                </text>
              </g>
            );
          })}

          {/* Glowing Note Markers + Dotted Guide Lines + Finger Numbers */}
          {displayedNotes.map(({ note, idx, isCurrent, isNext }) => {
            const { spec, finger, xPercent } = resolveViolinStringAndFinger(note);
            const cx = (xPercent / 100) * 1000;
            const cy = (spec.yPercent / 100) * 320;
            const state = feedbackMap.get(idx);

            let markerColor = spec.color;
            if (state === 'correct') markerColor = '#22C55E';
            else if (state === 'missed') markerColor = '#EF4444';
            else if (state === 'timing_warn') markerColor = '#94A3B8';

            const ringColor = isNext ? '#FACC15' : isCurrent ? '#FFFFFF' : markerColor;

            return (
              <g
                key={`${idx}-${note.startTimeSec}-${note.midi}`}
                data-testid={`violin-fb-note-${idx}`}
                data-active={isCurrent ? 'true' : 'false'}
                onClick={() => {
                  setSelectedIdx(idx);
                  onTapNote(note);
                }}
                style={{ cursor: 'pointer' }}
              >
                {/* Dotted Vertical Guide Line */}
                <line
                  x1={cx}
                  y1={42}
                  x2={cx}
                  y2={252}
                  stroke={isNext ? '#FACC15' : markerColor}
                  strokeOpacity="0.55"
                  strokeWidth="1.6"
                  strokeDasharray="4 4"
                />

                {/* Finger Number Badge Above Fingerboard */}
                <circle
                  cx={cx}
                  cy={32}
                  r="14"
                  fill={isNext ? '#F59E0B' : markerColor}
                  fillOpacity="0.28"
                  stroke={isNext ? '#FACC15' : markerColor}
                  strokeWidth="2"
                />
                <text
                  x={cx}
                  y={37}
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="13"
                  fontWeight="bold"
                >
                  {finger}
                </text>

                {/* Stronger Golden Glow for Next Expected Note */}
                {(isNext || isCurrent) && (
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isNext ? 26 : 23}
                    fill="none"
                    stroke={isNext ? '#FACC15' : '#FFFFFF'}
                    strokeWidth={isNext ? 3 : 2}
                    strokeOpacity="0.85"
                    filter="url(#markerGlow)"
                  />
                )}

                {/* Glowing Note Marker */}
                <circle
                  cx={cx}
                  cy={cy}
                  r="18"
                  fill={markerColor}
                  fillOpacity="0.32"
                  stroke={ringColor}
                  strokeWidth="2.8"
                  filter="url(#markerGlow)"
                />
                <text
                  x={cx}
                  y={cy + 5}
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="13"
                  fontWeight="bold"
                >
                  {note.pitch}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Compact Selected/Active Note Readout */}
      {inspectedItem && inspectedMeta && (
        <div
          data-testid="violin-note-readout"
          className="flex flex-wrap items-center justify-center gap-3 pt-1 text-xs font-semibold text-white/90"
        >
          <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15">
            Note: <strong className="text-amber-300">{inspectedItem.note.pitch}</strong>
          </span>
          <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15">
            String: <strong style={{ color: inspectedMeta.spec.color }}>{inspectedMeta.spec.label}</strong>
          </span>
          <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15">
            Finger: <strong className="text-purple-200">{inspectedMeta.finger === 0 ? '0 (Open)' : inspectedMeta.finger}</strong>
          </span>
          <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15">
            Position: <strong className="text-cyan-200">{inspectedMeta.semitones} st</strong>
          </span>
        </div>
      )}
    </div>
  );
};
