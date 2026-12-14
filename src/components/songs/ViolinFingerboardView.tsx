/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Interactive Violin Fingerboard Learning Visualization
 *
 * Full-bleed horizontal violin (carved scroll, pegbox, tuning pegs, nut,
 * beveled ebony fingerboard, and purfled violin body) with 4 color-coded strings
 * (E=Orange, A=Purple, D=Blue, G=Green), large glowing circular note markers,
 * thin vertical dotted guide lines, finger numbers (0-4), and real-time feedback.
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
  y: number;
}

// ViewBox: 0 0 1100 380 — strings span y=132..264 inside the large ebony fingerboard
export const VIOLIN_STRING_SPECS: ViolinStringSpec[] = [
  { id: 'E', label: 'E', openNote: 'E5', baseMidi: 76, color: '#F97316', glow: 'rgba(249,115,22,0.85)', y: 132 },
  { id: 'A', label: 'A', openNote: 'A4', baseMidi: 69, color: '#A855F7', glow: 'rgba(168,85,247,0.85)', y: 176 },
  { id: 'D', label: 'D', openNote: 'D4', baseMidi: 62, color: '#3B82F6', glow: 'rgba(59,130,246,0.85)', y: 220 },
  { id: 'G', label: 'G', openNote: 'G3', baseMidi: 55, color: '#22C55E', glow: 'rgba(34,197,94,0.85)', y: 264 },
];

export function resolveViolinStringAndFinger(note: ArrangementNote): {
  spec: ViolinStringSpec;
  semitones: number;
  finger: number;
  x: number;
} {
  const midi = note.midi;
  let spec: ViolinStringSpec | undefined;

  const strIdx = (note as { stringIndex?: number }).stringIndex;
  if (typeof strIdx === 'number') {
    spec = VIOLIN_STRING_SPECS[Math.max(0, Math.min(3, strIdx - 1))];
  }

  if (!spec) {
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

  // Acoustic string-length ratio mapped onto the ebony fingerboard [310 .. 920]
  const acousticRatio = (1 - Math.pow(2, -semitones / 12)) / (1 - Math.pow(2, -9 / 12));
  const clampedRatio = Math.max(0, Math.min(1, acousticRatio));
  const x = 310 + clampedRatio * 610;

  return { spec, semitones, finger, x };
}

export const ViolinFingerboardView: React.FC<ViolinFingerboardViewProps> = ({
  notes,
  currentTimeSec,
  feedbackMap,
  activeNoteIndex,
  onTapNote,
}) => {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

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
      className="relative flex-1 min-h-[280px] w-full rounded-[26px] bg-gradient-to-b from-[#594EAD] via-[#1C1245] to-[#120A2E] border border-[#A48BFF]/35 overflow-hidden flex flex-col justify-center select-none shadow-[inset_0_1px_24px_rgba(167,139,250,0.18),0_18px_46px_rgba(10,6,34,0.55)]"
    >
      {/* Full-bleed Horizontal Violin + Fingerboard */}
      <svg
        viewBox="0 0 1100 380"
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-full block"
      >
        <defs>
          <linearGradient id="violinSpruce" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#EA8C2D" />
            <stop offset="42%" stopColor="#C25912" />
            <stop offset="82%" stopColor="#8F340B" />
            <stop offset="100%" stopColor="#6B2306" />
          </linearGradient>
          <linearGradient id="pegWood" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#9A411A" />
            <stop offset="50%" stopColor="#6D280D" />
            <stop offset="100%" stopColor="#4A1906" />
          </linearGradient>
          <linearGradient id="ebonyBoard" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#262230" />
            <stop offset="12%" stopColor="#121018" />
            <stop offset="50%" stopColor="#09080D" />
            <stop offset="88%" stopColor="#15121C" />
            <stop offset="100%" stopColor="#262230" />
          </linearGradient>
          <filter id="markerGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#050212" floodOpacity="0.65" />
          </filter>
        </defs>

        {/* Realistic Violin Body (Right Side, Upper & C-Bout) */}
        <g filter="url(#softShadow)">
          <path
            d="M 830 112 C 870 42, 965 8, 1100 6 L 1100 374 C 965 372, 870 338, 830 268 C 848 220, 848 160, 830 112 Z"
            fill="url(#violinSpruce)"
            stroke="#FDBA74"
            strokeOpacity="0.4"
            strokeWidth="2.5"
          />
          {/* Purfling inlay */}
          <path
            d="M 844 114 C 882 52, 970 20, 1094 18 L 1094 362 C 970 360, 882 328, 844 266"
            fill="none"
            stroke="#3B1404"
            strokeOpacity="0.65"
            strokeWidth="2"
          />
        </g>

        {/* Scroll & Pegbox (Left Side) */}
        <g filter="url(#softShadow)">
          {/* Tuning Pegs (Top: G & D, Bottom: A & E) */}
          <rect x="118" y="54" width="16" height="78" rx="6" fill="url(#pegWood)" />
          <ellipse cx="126" cy="50" rx="22" ry="15" fill="url(#pegWood)" stroke="#FDBA74" strokeOpacity="0.22" />
          <rect x="176" y="46" width="16" height="84" rx="6" fill="url(#pegWood)" />
          <ellipse cx="184" cy="42" rx="22" ry="15" fill="url(#pegWood)" stroke="#FDBA74" strokeOpacity="0.22" />

          <rect x="118" y="254" width="16" height="78" rx="6" fill="url(#pegWood)" />
          <ellipse cx="126" cy="336" rx="22" ry="15" fill="url(#pegWood)" stroke="#FDBA74" strokeOpacity="0.22" />
          <rect x="176" y="256" width="16" height="84" rx="6" fill="url(#pegWood)" />
          <ellipse cx="184" cy="342" rx="22" ry="15" fill="url(#pegWood)" stroke="#FDBA74" strokeOpacity="0.22" />

          {/* Pegbox & Neck */}
          <rect x="74" y="130" width="168" height="120" rx="22" fill="url(#violinSpruce)" stroke="#FDBA74" strokeOpacity="0.3" strokeWidth="1.5" />
          <rect x="104" y="148" width="114" height="84" rx="12" fill="#1C0C06" opacity="0.88" />

          {/* Carved Scroll Spiral */}
          <circle cx="54" cy="190" r="46" fill="url(#violinSpruce)" stroke="#5A1E05" strokeWidth="3.5" />
          <circle cx="54" cy="190" r="31" fill="none" stroke="#FDBA74" strokeOpacity="0.35" strokeWidth="2.5" />
          <circle cx="54" cy="190" r="16" fill="#9A3412" stroke="#5A1E05" strokeWidth="2.5" />
        </g>

        {/* Ebony Fingerboard */}
        <polygon
          points="236,112 975,92 975,288 236,268"
          fill="url(#ebonyBoard)"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1.8"
          filter="url(#softShadow)"
        />
        {/* Bone Nut */}
        <rect x="232" y="111" width="9" height="158" rx="2.5" fill="#F3F4F6" opacity="0.92" />

        {/* 4 Horizontal Glowing Strings (E=Orange, A=Purple, D=Blue, G=Green) */}
        {VIOLIN_STRING_SPECS.map((s) => (
          <g key={s.id}>
            <line
              x1="241"
              y1={s.y}
              x2="975"
              y2={s.y}
              stroke={s.color}
              strokeWidth="3.2"
              strokeOpacity="0.9"
            />
            <line
              x1="241"
              y1={s.y}
              x2="975"
              y2={s.y}
              stroke="#FFFFFF"
              strokeWidth="0.9"
              strokeOpacity="0.45"
            />
            {/* Left String Badge */}
            <rect
              x="188"
              y={s.y - 16}
              width="42"
              height="32"
              rx="16"
              fill={s.color}
              fillOpacity="0.28"
              stroke={s.color}
              strokeWidth="2.2"
            />
            <text
              x="209"
              y={s.y + 6}
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="16"
              fontWeight="bold"
            >
              {s.label}
            </text>
          </g>
        ))}

        {/* Large Glowing Note Markers + Thin Vertical Dotted Guide Lines + Finger Numbers */}
        {displayedNotes.map(({ note, idx, isCurrent, isNext }) => {
          const { spec, finger, x } = resolveViolinStringAndFinger(note);
          const cy = spec.y;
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
              {/* Thin Vertical Dotted Guide Line */}
              <line
                x1={x}
                y1={56}
                x2={x}
                y2={292}
                stroke={isNext ? '#FACC15' : markerColor}
                strokeOpacity="0.6"
                strokeWidth="1.5"
                strokeDasharray="3 4"
              />

              {/* Finger Number Badge Above Fingerboard */}
              <circle
                cx={x}
                cy={40}
                r="17"
                fill={isNext ? '#F59E0B' : markerColor}
                fillOpacity="0.34"
                stroke={isNext ? '#FACC15' : markerColor}
                strokeWidth="2.2"
              />
              <text
                x={x}
                y={46}
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="15"
                fontWeight="bold"
              >
                {finger}
              </text>

              {/* Golden Halo for Next Expected Note */}
              {(isNext || isCurrent) && (
                <circle
                  cx={x}
                  cy={cy}
                  r={isNext ? 31 : 28}
                  fill="none"
                  stroke={isNext ? '#FACC15' : '#FFFFFF'}
                  strokeWidth={isNext ? 3.2 : 2.2}
                  strokeOpacity="0.9"
                  filter="url(#markerGlow)"
                />
              )}

              {/* Large Glowing Note Marker */}
              <circle
                cx={x}
                cy={cy}
                r="23"
                fill={markerColor}
                fillOpacity="0.36"
                stroke={ringColor}
                strokeWidth="3"
                filter="url(#markerGlow)"
              />
              <text
                x={x}
                y={cy + 6}
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="15"
                fontWeight="bold"
              >
                {note.pitch}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Compact Floating Note Readout at Bottom Center */}
      {inspectedItem && inspectedMeta && (
        <div
          data-testid="violin-note-readout"
          className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-2.5 px-3 py-1 rounded-full bg-[#120A2E]/85 border border-white/15 backdrop-blur-md text-xs font-semibold text-white/90 whitespace-nowrap"
        >
          <span>
            Note: <strong className="text-amber-300">{inspectedItem.note.pitch}</strong>
          </span>
          <span className="text-white/30">·</span>
          <span>
            String: <strong style={{ color: inspectedMeta.spec.color }}>{inspectedMeta.spec.label}</strong>
          </span>
          <span className="text-white/30">·</span>
          <span>
            Finger: <strong className="text-purple-200">{inspectedMeta.finger === 0 ? '0 (Open)' : inspectedMeta.finger}</strong>
          </span>
          <span className="text-white/30">·</span>
          <span>
            Pos: <strong className="text-cyan-200">{inspectedMeta.semitones} st</strong>
          </span>
        </div>
      )}
    </div>
  );
};
