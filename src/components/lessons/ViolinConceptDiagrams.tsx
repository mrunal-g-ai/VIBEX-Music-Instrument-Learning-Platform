/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Violin-Specific Interactive Visual Diagrams & Notation Components
 *
 * Covers every lesson type across the 40-lesson Violin Valley curriculum:
 * - Violin Anatomy & Posture Hotspot Explorer (Lesson 1)
 * - Interactive Multi-Position Fingerboard (1st–7th positions, shifts, double stops, pizzicato)
 * - Animated Bow Highway & Articulation Visualizer (Straight, Detache, Slur, Martele, Spiccato, Sautille, Ricochet, Colle, Bariolage, Up-Bow & Flying Staccato, Dynamics)
 * - Synchronized Treble-Clef Sheet Music SVG (whole/half/quarter/eighth, rests, slurs, dots, accents, harmonics, trills, dynamics)
 * - Vibrato Motion & Pitch-Wave Visualizer (Lesson 13)
 * - Natural & Artificial Harmonics Nodal Map + Tone Color Comparator (Lessons 18, 36)
 * - Interactive 4-Beat Rhythm Builder & Clapper (Lessons 4, 9)
 */

import React, { useEffect, useState } from 'react';
import {
  ViolinBowTechnique,
  ViolinCurriculumLesson,
  ViolinNoteEvent,
} from '../../data/violinCurriculum40';
import { VibexAudioEngine } from '../../services/audioEngine';

const audioEngine = VibexAudioEngine.getInstance();

export const VIOLIN_STRING_COLORS: Array<{
  idx: 0 | 1 | 2 | 3;
  name: 'G' | 'D' | 'A' | 'E';
  openPitch: string;
  freq: number;
  midi: number;
  color: string;
  glow: string;
}> = [
  { idx: 0, name: 'G', openPitch: 'G3', freq: 196.0, midi: 55, color: '#22C55E', glow: 'rgba(34,197,94,0.8)' },
  { idx: 1, name: 'D', openPitch: 'D4', freq: 293.66, midi: 62, color: '#3B82F6', glow: 'rgba(59,130,246,0.8)' },
  { idx: 2, name: 'A', openPitch: 'A4', freq: 440.0, midi: 69, color: '#A855F7', glow: 'rgba(168,85,247,0.8)' },
  { idx: 3, name: 'E', openPitch: 'E5', freq: 659.25, midi: 76, color: '#F97316', glow: 'rgba(249,115,22,0.8)' },
];

// Display order top-to-bottom on horizontal fingerboard: E (top), A, D, G (bottom)
const DISPLAY_STRINGS = [
  VIOLIN_STRING_COLORS[3],
  VIOLIN_STRING_COLORS[2],
  VIOLIN_STRING_COLORS[1],
  VIOLIN_STRING_COLORS[0],
];

const LETTER_STEPS: Record<string, number> = { C: 0, D: 1, E: 2, F: 3, G: 4, A: 5, B: 6 };

function trebleStaffY(pitch: string): number {
  const m = /^([A-G])([#b]?)(\d)$/.exec(pitch.trim());
  if (!m) return 76;
  const letter = m[1];
  const octave = parseInt(m[3], 10);
  const absStep = octave * 7 + (LETTER_STEPS[letter] ?? 0);
  const e4Step = 4 * 7 + 2; // bottom line E4 = y 96
  const offset = absStep - e4Step;
  // Each staff step = 6px (lines at 96, 84, 72, 60, 48)
  return Math.max(12, Math.min(132, 96 - offset * 6));
}

// ============================================================================
// 1. VIOLIN ANATOMY & POSTURE EXPLORER (Lesson 1)
// ============================================================================
const ANATOMY_PARTS: Array<{
  id: string;
  label: string;
  x: number;
  y: number;
  tip: string;
}> = [
  { id: 'scroll', label: 'Scroll', x: 56, y: 118, tip: 'Carved spiral at the top of the neck — balance landmark.' },
  { id: 'pegs', label: 'Pegs', x: 112, y: 74, tip: 'Wooden tuning pegs inside the pegbox for coarse pitch tuning.' },
  { id: 'fingerboard', label: 'Fingerboard', x: 265, y: 118, tip: 'Smooth ebony surface where left-hand fingers stop the strings.' },
  { id: 'fholes', label: 'F-Holes', x: 472, y: 80, tip: 'Resonant sound holes carved in the spruce top plate.' },
  { id: 'bridge', label: 'Bridge', x: 472, y: 122, tip: 'Carved maple bridge transferring string vibrations into the body.' },
  { id: 'finetuners', label: 'Fine Tuners', x: 546, y: 122, tip: 'Small screws on the tailpiece for precise micro-tuning.' },
  { id: 'tailpiece', label: 'Tailpiece', x: 582, y: 148, tip: 'Anchors the bottom ends of all four strings.' },
  { id: 'chinrest', label: 'Chinrest', x: 616, y: 186, tip: 'Rest your jaw lightly here so the violin balances without left-hand squeezing.' },
];

export const ViolinAnatomyDiagram: React.FC = () => {
  const [selectedPart, setSelectedPart] = useState(ANATOMY_PARTS[0]);
  const [visitedIds, setVisitedIds] = useState<string[]>(['scroll']);

  const selectPart = (part: (typeof ANATOMY_PARTS)[number]) => {
    setSelectedPart(part);
    setVisitedIds((prev) => (prev.includes(part.id) ? prev : [...prev, part.id]));
  };

  return (
    <div
      data-testid="violin-anatomy-diagram"
      className="rounded-2xl border border-white/15 bg-[#19113D]/85 p-3 sm:p-4 flex flex-col gap-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-extrabold uppercase tracking-wider text-[#FDCFEA]">
          Interactive Violin Parts ({visitedIds.length}/{ANATOMY_PARTS.length} explored)
        </span>
        <span className="text-[11px] text-purple-200/90">
          Tap any glowing pin to inspect
        </span>
      </div>

      <div className="w-full overflow-x-auto">
        <svg viewBox="0 0 700 235" className="w-full min-w-[320px] max-h-[210px] select-none">
          <defs>
            <linearGradient id="vvBodyWood" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#D97706" />
              <stop offset="50%" stopColor="#B45309" />
              <stop offset="100%" stopColor="#78350F" />
            </linearGradient>
            <linearGradient id="vvEbony" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#27272A" />
              <stop offset="100%" stopColor="#09090B" />
            </linearGradient>
          </defs>

          {/* Scroll & Pegbox */}
          <circle cx="56" cy="118" r="22" fill="#92400E" stroke="#FDE68A" strokeWidth="2" />
          <circle cx="56" cy="118" r="10" fill="#78350F" stroke="#FDE68A" strokeWidth="1.5" />
          <rect x="74" y="106" width="76" height="24" rx="6" fill="#78350F" stroke="#F59E0B" strokeWidth="1.5" />
          {/* 4 Tuning Pegs */}
          <line x1="94" y1="106" x2="94" y2="82" stroke="#18181B" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="94" cy="78" rx="8" ry="5" fill="#27272A" />
          <line x1="126" y1="106" x2="126" y2="82" stroke="#18181B" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="126" cy="78" rx="8" ry="5" fill="#27272A" />
          <line x1="108" y1="130" x2="108" y2="154" stroke="#18181B" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="108" cy="158" rx="8" ry="5" fill="#27272A" />
          <line x1="138" y1="130" x2="138" y2="154" stroke="#18181B" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="138" cy="158" rx="8" ry="5" fill="#27272A" />

          {/* Violin Body (Upper Bout, C-Bout, Lower Bout) */}
          <path
            d="M350,118 C350,62 405,36 444,58 C462,70 464,84 480,84 C498,84 504,54 556,44 C615,34 654,74 654,118 C654,162 615,202 556,192 C504,182 498,152 480,152 C464,152 462,166 444,178 C405,200 350,174 350,118 Z"
            fill="url(#vvBodyWood)"
            stroke="#FDE68A"
            strokeWidth="2.5"
          />
          {/* F-Holes */}
          <path d="M454,84 C466,76 480,82 490,74" fill="none" stroke="#1C1917" strokeWidth="4" strokeLinecap="round" />
          <path d="M454,152 C466,160 480,154 490,162" fill="none" stroke="#1C1917" strokeWidth="4" strokeLinecap="round" />

          {/* Ebony Fingerboard */}
          <polygon points="150,109 422,102 422,134 150,127" fill="url(#vvEbony)" stroke="#52525B" strokeWidth="1.5" />
          {/* Bridge */}
          <rect x="468" y="96" width="8" height="44" rx="2" fill="#FEF3C7" stroke="#92400E" strokeWidth="1.2" />
          {/* Tailpiece */}
          <polygon points="532,108 634,112 634,124 532,128" fill="#18181B" stroke="#71717A" strokeWidth="1.2" />
          {/* Fine Tuners */}
          {[112, 116, 120, 124].map((fy, i) => (
            <circle key={i} cx="546" cy={fy} r="2.5" fill="#F6D781" />
          ))}
          {/* Chinrest */}
          <ellipse cx="614" cy="176" rx="36" ry="22" fill="#1F1A24" stroke="#A855F7" strokeWidth="2" />

          {/* 4 Strings */}
          {[112, 116, 120, 124].map((sy, idx) => (
            <line
              key={idx}
              x1="150"
              y1={sy}
              x2="536"
              y2={sy}
              stroke={DISPLAY_STRINGS[idx].color}
              strokeWidth={1.2 + idx * 0.35}
            />
          ))}

          {/* Interactive Anatomy Hotspots */}
          {ANATOMY_PARTS.map((part) => {
            const active = selectedPart.id === part.id;
            const visited = visitedIds.includes(part.id);
            return (
              <g
                key={part.id}
                transform={`translate(${part.x}, ${part.y})`}
                onClick={() => selectPart(part)}
                className="cursor-pointer"
                role="button"
                aria-label={`Inspect ${part.label}`}
              >
                {active && <circle cx="0" cy="0" r="15" fill="#F6D781" opacity="0.35" />}
                <circle
                  cx="0"
                  cy="0"
                  r={active ? 10 : 8}
                  fill={active ? '#F6D781' : visited ? '#78C681' : '#F4607B'}
                  stroke="#FFFFFF"
                  strokeWidth="2"
                />
                <text
                  x="0"
                  y={part.y < 110 ? -15 : 22}
                  textAnchor="middle"
                  fill={active ? '#FEF08A' : '#F3E8FF'}
                  fontSize="11"
                  fontWeight="800"
                >
                  {part.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Selected part explanation + Posture/Bow-hold quick pillars */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
        <div className="rounded-xl bg-white/10 border border-[#F6D781]/45 px-3 py-2">
          <div className="font-black text-[#FEF08A]">{selectedPart.label}</div>
          <p className="text-purple-100/95 mt-0.5 leading-snug">{selectedPart.tip}</p>
        </div>
        <div className="rounded-xl bg-white/10 border border-white/15 px-3 py-2">
          <div className="font-black text-[#78C681]">Stance &amp; Hold</div>
          <p className="text-purple-100/95 mt-0.5 leading-snug">
            Balanced feet, relaxed shoulders, violin on left collarbone, jaw light on chinrest.
          </p>
        </div>
        <div className="rounded-xl bg-white/10 border border-white/15 px-3 py-2">
          <div className="font-black text-[#FDCFEA]">Bow Hold</div>
          <p className="text-purple-100/95 mt-0.5 leading-snug">
            Bent thumb, curved middle fingers, relaxed pinky balanced on top — never squeeze.
          </p>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 2. MULTI-POSITION INTERACTIVE VIOLIN FINGERBOARD (Positions 1–7)
// ============================================================================
export const InteractiveViolinFingerboard: React.FC<{
  lesson: ViolinCurriculumLesson;
  activeNote?: ViolinNoteEvent | null;
  onPlayNote?: (note: { pitch: string; freq: number; stringIdx: 0 | 1 | 2 | 3; finger: number }) => void;
}> = ({ lesson, activeNote, onPlayNote }) => {
  const [selectedPosition, setSelectedPosition] = useState<number>(lesson.position);
  const [lastPlucked, setLastPlucked] = useState<string | null>(null);

  useEffect(() => {
    setSelectedPosition(lesson.position);
  }, [lesson.id, lesson.position]);

  // Base semitone offset for finger 1 in each violin position (1st=+2, 2nd=+3, 3rd=+5, 4th=+7, 5th=+9, 6th=+10, 7th=+12)
  const posBaseSemitones: Record<number, number> = {
    1: 2,
    2: 3,
    3: 5,
    4: 7,
    5: 9,
    6: 10,
    7: 12,
  };
  const baseSemi = posBaseSemitones[selectedPosition] ?? 2;

  const fingerColumns = [
    { finger: 0, label: 'Open (0)', semitones: 0, x: 175 },
    { finger: 1, label: '1', semitones: baseSemi, x: 315 },
    { finger: 2, label: '2', semitones: baseSemi + 2, x: 455 },
    { finger: 3, label: '3', semitones: baseSemi + 3, x: 595 },
    { finger: 4, label: '4', semitones: baseSemi + 5, x: 735 },
  ];

  const midiToPitchName = (midi: number): string => {
    const names = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
    const oct = Math.floor(midi / 12) - 1;
    return `${names[midi % 12]}${oct}`;
  };

  const triggerTouch = (strSpec: (typeof VIOLIN_STRING_COLORS)[number], finger: number, semitones: number) => {
    const midi = strSpec.midi + semitones;
    const freq = Number((440 * Math.pow(2, (midi - 69) / 12)).toFixed(2));
    const pitch = midiToPitchName(midi);
    const isPizz = lesson.bowTechnique === 'left_hand_pizzicato';
    audioEngine.playInstrumentNote('violin', freq, isPizz ? 420 : 1200);
    setLastPlucked(`${pitch} (${strSpec.name} str · Finger ${finger})`);
    onPlayNote?.({ pitch, freq, stringIdx: strSpec.idx, finger });
  };

  // Highlight targets from activeNote or lesson.staffNotes
  const targetMarkers = activeNote
    ? [
        {
          stringIdx: activeNote.stringIdx,
          finger: activeNote.finger,
          pitch: activeNote.pitch,
          isPrimary: true,
          shiftFrom: activeNote.shiftFromPosition,
          articulation: activeNote.articulation,
        },
        ...(activeNote.doubleStop
          ? [
              {
                stringIdx: activeNote.doubleStop.stringIdx,
                finger: activeNote.doubleStop.finger,
                pitch: activeNote.doubleStop.pitch,
                isPrimary: true,
                shiftFrom: undefined,
                articulation: 'double_stop' as const,
              },
            ]
          : []),
      ]
    : lesson.staffNotes.slice(0, 4).map((ev, idx) => ({
        stringIdx: ev.stringIdx,
        finger: ev.finger,
        pitch: ev.pitch,
        isPrimary: idx === 0,
        shiftFrom: ev.shiftFromPosition,
        articulation: ev.articulation,
      }));

  return (
    <div
      data-testid="violin-interactive-fingerboard"
      className="rounded-2xl border border-[#A48BFF]/35 bg-[#150E36]/92 p-3 sm:p-4 flex flex-col gap-2.5 shadow-lg"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#FDCFEA]">
            Violin Fingerboard · Position {selectedPosition}
          </span>
          {lastPlucked && (
            <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#78C681]/20 text-[#BDF5C4] border border-[#78C681]/40">
              {lastPlucked}
            </span>
          )}
        </div>
        {/* Position selector 1–7 */}
        <div className="flex items-center gap-1 flex-wrap">
          <span className="text-[10px] font-bold text-purple-200/80 mr-1">Position:</span>
          {[1, 2, 3, 4, 5, 6, 7].map((pos) => (
            <button
              key={pos}
              type="button"
              data-testid={`violin-pos-${pos}`}
              onClick={() => setSelectedPosition(pos)}
              className={`w-6 h-6 rounded-lg text-[11px] font-black transition cursor-pointer ${
                selectedPosition === pos
                  ? 'bg-[#F6D781] text-[#2B2058] shadow'
                  : 'bg-white/10 text-purple-100 hover:bg-white/20'
              }`}
            >
              {pos}
            </button>
          ))}
        </div>
      </div>

      {/* Horizontal Ebony Fingerboard SVG */}
      <div className="w-full overflow-x-auto">
        <svg viewBox="0 0 860 220" className="w-full min-w-[340px] max-h-[210px] select-none">
          <defs>
            <linearGradient id="fbWood" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#92400E" />
              <stop offset="100%" stopColor="#B45309" />
            </linearGradient>
            <linearGradient id="fbEbony" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1F1F27" />
              <stop offset="50%" stopColor="#0D0D12" />
              <stop offset="100%" stopColor="#181820" />
            </linearGradient>
          </defs>

          {/* Left Scroll & Pegbox */}
          <circle cx="38" cy="118" r="24" fill="url(#fbWood)" stroke="#F6D781" strokeWidth="2" />
          <circle cx="38" cy="118" r="10" fill="#78350F" />
          <rect x="60" y="96" width="76" height="44" rx="8" fill="#78350F" stroke="#D97706" strokeWidth="1.5" />

          {/* Ebony Fingerboard */}
          <rect x="136" y="48" width="664" height="142" rx="10" fill="url(#fbEbony)" stroke="#6D5BD0" strokeWidth="2" />
          {/* Nut */}
          <rect x="148" y="48" width="10" height="142" fill="#FDE68A" opacity="0.85" />
          {/* Right Violin Body Shoulder */}
          <path d="M800,32 C845,42 860,84 860,118 C860,152 845,194 800,204 Z" fill="url(#fbWood)" stroke="#F6D781" strokeWidth="2" />

          {/* Finger Guide Columns & Finger Numbers at Top */}
          {fingerColumns.map((col) => (
            <g key={col.finger}>
              <line
                x1={col.x}
                y1="48"
                x2={col.x}
                y2="190"
                stroke="#C4B5FD"
                strokeWidth="1.2"
                strokeDasharray="4 5"
                opacity="0.38"
              />
              <circle
                cx={col.x}
                cy="24"
                r="13"
                fill={col.finger === 0 ? '#3A3472' : '#594EAD'}
                stroke="#F6D781"
                strokeWidth="1.5"
              />
              <text
                x={col.x}
                y="28"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="11"
                fontWeight="900"
              >
                {col.finger === 0 ? '0' : col.label}
              </text>
            </g>
          ))}

          {/* 4 Color-Coded Violin Strings: E (top), A, D, G (bottom) */}
          {DISPLAY_STRINGS.map((str, rowIdx) => {
            const y = 72 + rowIdx * 32;
            return (
              <g key={str.name}>
                {/* String Pill Label on Left */}
                <g
                  onClick={() => triggerTouch(str, 0, 0)}
                  className="cursor-pointer"
                  role="button"
                  aria-label={`Play open ${str.name} string`}
                >
                  <rect
                    x="86"
                    y={y - 12}
                    width="44"
                    height="24"
                    rx="12"
                    fill={str.color}
                    stroke="#FFFFFF"
                    strokeWidth="1.5"
                  />
                  <text
                    x="108"
                    y={y + 4}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="12"
                    fontWeight="900"
                  >
                    {str.openPitch}
                  </text>
                </g>

                {/* String Wire */}
                <line
                  x1="148"
                  y1={y}
                  x2="800"
                  y2={y}
                  stroke={str.color}
                  strokeWidth={1.8 + rowIdx * 0.6}
                  opacity="0.92"
                />

                {/* Interactive Finger Touch Points along each string */}
                {fingerColumns.map((col) => {
                  const target = targetMarkers.find(
                    (tm) => tm.stringIdx === str.idx && tm.finger === col.finger
                  );
                  const noteLabel = target
                    ? target.pitch
                    : midiToPitchName(str.midi + col.semitones);
                  const isActiveTarget = Boolean(target?.isPrimary);
                  const isLessonTarget = Boolean(target);

                  return (
                    <g
                      key={`${str.name}-${col.finger}`}
                      transform={`translate(${col.x}, ${y})`}
                      onClick={() => triggerTouch(str, col.finger, col.semitones)}
                      className="cursor-pointer"
                      role="button"
                      aria-label={`Play ${noteLabel} on ${str.name} string finger ${col.finger}`}
                    >
                      {isActiveTarget && (
                        <circle cx="0" cy="0" r="20" fill="#F6D781" opacity="0.32" />
                      )}
                      {target?.shiftFrom && (
                        <text
                          x="-38"
                          y="-14"
                          fill="#FEF08A"
                          fontSize="10"
                          fontWeight="900"
                        >
                          Shift P{target.shiftFrom}→P{selectedPosition} ➔
                        </text>
                      )}
                      <circle
                        cx="0"
                        cy="0"
                        r={isActiveTarget ? 14 : isLessonTarget ? 12 : 9}
                        fill={
                          isActiveTarget
                            ? '#F6D781'
                            : isLessonTarget
                            ? str.color
                            : 'rgba(255,255,255,0.12)'
                        }
                        stroke={isActiveTarget ? '#FFFFFF' : isLessonTarget ? '#FFFFFF' : 'rgba(255,255,255,0.28)'}
                        strokeWidth={isActiveTarget ? 2.5 : 1.5}
                      />
                      <text
                        x="0"
                        y="4"
                        textAnchor="middle"
                        fill={isActiveTarget ? '#1E104E' : '#FFFFFF'}
                        fontSize={isLessonTarget ? '10' : '8.5'}
                        fontWeight="900"
                      >
                        {target?.articulation === 'pizzicato' ? `+${noteLabel}` : noteLabel}
                      </text>
                    </g>
                  );
                })}
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
};

// ============================================================================
// 3. ANIMATED BOW HIGHWAY & ARTICULATION VISUALIZER
// ============================================================================
const BOW_TECHNIQUE_GUIDE: Record<
  ViolinBowTechnique,
  { badge: string; motionHint: string; bounce: boolean; fast: boolean; accents: boolean }
> = {
  posture: { badge: 'Balanced Hold', motionHint: 'Keep bent thumb & curved pinky resting lightly.', bounce: false, fast: false, accents: false },
  open: { badge: 'Open Strings', motionHint: 'Draw smoothly halfway between bridge and fingerboard.', bounce: false, fast: false, accents: false },
  straight: { badge: 'Straight Bowing', motionHint: 'Keep the bow stick parallel to the bridge from frog to tip.', bounce: false, fast: false, accents: false },
  rhythm: { badge: '4/4 Rhythm Bowing', motionHint: 'Subdivide bow length evenly for whole, half, and quarter beats.', bounce: false, fast: false, accents: false },
  detache: { badge: 'Detache', motionHint: 'Separate smooth down-up strokes with early elbow preparation.', bounce: false, fast: false, accents: false },
  slur: { badge: 'Slurs & Legato', motionHint: 'Divide one smooth bow evenly across 2+ connected notes.', bounce: false, fast: false, accents: false },
  staccato: { badge: 'Staccato', motionHint: 'Crisp short stops on the string in mid-bow.', bounce: false, fast: false, accents: true },
  martele: { badge: 'Martele (>)', motionHint: 'Firm bite at the start, fast release, clean silence between notes.', bounce: false, fast: true, accents: true },
  spiccato: { badge: 'Spiccato', motionHint: 'Light off-the-string bounce in the lower-middle third.', bounce: true, fast: false, accents: false },
  sautille: { badge: 'Sautille', motionHint: 'Rapid natural rebound near the middle — bounce comes from speed.', bounce: true, fast: true, accents: false },
  ricochet: { badge: 'Ricochet', motionHint: 'Drop once in upper third and let the stick bounce 3–4 times in one bow.', bounce: true, fast: true, accents: false },
  colle: { badge: 'Colle', motionHint: 'Start resting on string, pinch & release with flexible bow fingers.', bounce: true, fast: false, accents: true },
  bariolage: { badge: 'Bariolage', motionHint: 'Rapid small-angle string crossings ringing against an open string.', bounce: false, fast: true, accents: false },
  up_bow_staccato: { badge: 'Up-Bow Staccato', motionHint: 'Series of crisp short pushes on the string in one up-bow.', bounce: false, fast: true, accents: true },
  flying_staccato: { badge: 'Flying Staccato', motionHint: 'Rapid airy up-bow staccato lifting lightly off the string.', bounce: true, fast: true, accents: false },
  left_hand_pizzicato: { badge: 'Left-Hand Pizzicato (+)', motionHint: 'Keep bow moving smoothly while left finger plucks clearly.', bounce: false, fast: false, accents: true },
  vibrato: { badge: 'Steady Legato Bow', motionHint: 'Maintain uninterrupted bow speed while left wrist/arm vibrates.', bounce: false, fast: false, accents: false },
  double_stop: { badge: 'Dual-String Plane', motionHint: 'Balance the hair evenly across two adjacent strings without crushing.', bounce: false, fast: false, accents: false },
  harmonic: { badge: 'Flautando / Bridge Lane', motionHint: 'Bow faster and slightly closer to the bridge so harmonics ring bell-clear.', bounce: false, fast: true, accents: false },
  dynamics: { badge: 'Dynamic Contact Lanes', motionHint: 'Sul tasto for pp · Sound Highway for mf · Near bridge for ff.', bounce: false, fast: false, accents: false },
  shifting: { badge: 'Lighten Bow on Shift', motionHint: 'Ease bow weight slightly during the left-hand glide for seamless shifts.', bounce: false, fast: false, accents: false },
  trill: { badge: 'Independent Bow', motionHint: 'Keep the right bow stroke calm and steady while left fingers trill.', bounce: false, fast: false, accents: false },
  repertoire: { badge: 'Musical Bowing', motionHint: 'Combine marked bowings, dynamics, and phrase shaping.', bounce: false, fast: false, accents: false },
};

export const AnimatedBowHighway: React.FC<{
  technique: ViolinBowTechnique;
  activeBowDir?: 'down' | 'up';
  isPlaying?: boolean;
  defaultContactPoint?: 'sul_tasto' | 'normale' | 'sul_ponticello' | 'variable';
}> = ({
  technique,
  activeBowDir = 'down',
  isPlaying = false,
  defaultContactPoint = 'normale',
}) => {
  const [contactLane, setContactLane] = useState<'sul_tasto' | 'normale' | 'sul_ponticello'>(
    defaultContactPoint === 'variable' ? 'normale' : defaultContactPoint
  );
  const [phase, setPhase] = useState(0);
  const [animating, setAnimating] = useState(true);

  const info = BOW_TECHNIQUE_GUIDE[technique] || BOW_TECHNIQUE_GUIDE.straight;

  useEffect(() => {
    if (!animating && !isPlaying) return;
    const stepMs = info.fast ? 45 : 70;
    const timer = window.setInterval(() => {
      setPhase((p) => (p + 1) % 40);
    }, stepMs);
    return () => window.clearInterval(timer);
  }, [animating, isPlaying, info.fast]);

  // Compute bow X travel (down-bow moves right ->, up-bow moves left <-)
  const norm = phase < 20 ? phase / 20 : (40 - phase) / 20;
  const isDownNow = isPlaying ? activeBowDir === 'down' : phase < 20;
  const bowX = 110 + norm * 240;
  const bounceLift = info.bounce ? Math.abs(Math.sin(phase * 0.75)) * 18 : 0;

  const laneY =
    contactLane === 'sul_tasto' ? 66 : contactLane === 'normale' ? 98 : 130;

  return (
    <div
      data-testid="violin-bow-highway"
      className="rounded-2xl border border-[#FDCFEA]/30 bg-[#1B1242]/90 p-3 sm:p-4 flex flex-col gap-2.5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full bg-[#F4607B]/25 border border-[#F4607B]/60 text-[11px] font-black text-[#FDCFEA]">
            {info.badge}
          </span>
          <span className="text-xs font-extrabold text-[#FEF08A]">
            {isDownNow ? 'Down-Bow ⨅ (Frog → Tip)' : 'Up-Bow V (Tip → Frog)'}
          </span>
        </div>

        <div className="flex items-center gap-1">
          {(
            [
              { id: 'sul_tasto', label: 'Sul Tasto (Soft)' },
              { id: 'normale', label: 'Sound Highway' },
              { id: 'sul_ponticello', label: 'Near Bridge (Bright)' },
            ] as const
          ).map((lane) => (
            <button
              key={lane.id}
              type="button"
              onClick={() => setContactLane(lane.id)}
              className={`px-2 py-0.5 rounded-lg text-[10px] font-bold transition cursor-pointer ${
                contactLane === lane.id
                  ? 'bg-[#F6D781] text-[#2B2058]'
                  : 'bg-white/10 text-purple-100 hover:bg-white/20'
              }`}
            >
              {lane.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setAnimating((v) => !v)}
            className="px-2 py-0.5 rounded-lg text-[10px] font-bold bg-white/10 text-white hover:bg-white/20 cursor-pointer ml-1"
          >
            {animating ? 'Pause' : 'Animate'}
          </button>
        </div>
      </div>

      <svg viewBox="0 0 640 165" className="w-full max-h-[150px] select-none">
        {/* Fingerboard top edge */}
        <rect x="200" y="18" width="240" height="36" rx="6" fill="#111118" stroke="#6D5BD0" strokeWidth="1.5" />
        <text x="320" y="40" textAnchor="middle" fill="#C4B5FD" fontSize="11" fontWeight="800">
          EBONY FINGERBOARD END
        </text>

        {/* 3 Contact-Point Lanes */}
        <rect x="200" y="58" width="240" height="22" fill="#5A9AD6" opacity={contactLane === 'sul_tasto' ? 0.35 : 0.12} rx="4" />
        <rect x="200" y="86" width="240" height="24" fill="#78C681" opacity={contactLane === 'normale' ? 0.38 : 0.14} rx="4" />
        <rect x="200" y="116" width="240" height="22" fill="#F4607B" opacity={contactLane === 'sul_ponticello' ? 0.35 : 0.12} rx="4" />

        {/* Bridge */}
        <rect x="200" y="142" width="240" height="14" rx="4" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.5" />
        <text x="320" y="153" textAnchor="middle" fill="#78350F" fontSize="10" fontWeight="900">
          MAPLE BRIDGE (Keep Bow Parallel)
        </text>

        {/* 4 Vertical Strings crossing the lanes */}
        {[245, 295, 345, 395].map((sx, idx) => (
          <g key={sx}>
            <line
              x1={sx}
              y1="18"
              x2={sx}
              y2="144"
              stroke={VIOLIN_STRING_COLORS[idx].color}
              strokeWidth={3.2 - idx * 0.5}
            />
            <text x={sx} y="14" textAnchor="middle" fill={VIOLIN_STRING_COLORS[idx].color} fontSize="10" fontWeight="900">
              {VIOLIN_STRING_COLORS[idx].name}
            </text>
          </g>
        ))}

        {/* Animated Violin Bow Stick & Horsehair */}
        <g transform={`translate(${bowX - 180}, ${laneY - bounceLift})`}>
          {/* Stick */}
          <line x1="60" y1="-6" x2="420" y2="-6" stroke="#D97706" strokeWidth="6" strokeLinecap="round" />
          {/* Horsehair */}
          <line x1="72" y1="2" x2="412" y2="2" stroke="#FFFBEB" strokeWidth="3" />
          {/* Frog */}
          <rect x="60" y="-8" width="24" height="14" rx="3" fill="#18181B" stroke="#F6D781" strokeWidth="1.2" />
          {/* Tip */}
          <polygon points="414,-9 426,-4 414,4" fill="#FEF3C7" />
          {/* Direction Arrow */}
          <text x="240" y="-14" textAnchor="middle" fill="#FEF08A" fontSize="12" fontWeight="900">
            {isDownNow ? '⨅ ─────────▶' : '◀───────── V'}
          </text>
        </g>
      </svg>

      <p className="text-xs text-purple-100/95 leading-snug">{info.motionHint}</p>
    </div>
  );
};

// ============================================================================
// 4. SYNCHRONIZED TREBLE CLEF SHEET MUSIC SVG
// ============================================================================
export const ViolinSheetMusicStrip: React.FC<{
  notes: ViolinNoteEvent[];
  activeNoteIdx: number | null;
  onSelectNote?: (note: ViolinNoteEvent, idx: number) => void;
}> = ({ notes, activeNoteIdx, onSelectNote }) => {
  const safeNotes = notes.length > 0 ? notes : [];
  const spacing = 74;
  const startX = 95;
  const svgWidth = Math.max(580, startX + safeNotes.length * spacing + 40);

  return (
    <div
      data-testid="violin-sheet-music-strip"
      className="rounded-2xl border border-white/20 bg-[#FFFDF8] text-[#2B2058] p-2.5 sm:p-3 overflow-x-auto shadow-md"
    >
      <div className="flex items-center justify-between mb-1 px-1">
        <span className="text-[11px] font-black uppercase tracking-wider text-[#594EAD]">
          Treble Staff Notation · Tap any note to hear
        </span>
        <span className="text-[10px] font-bold text-[#594EAD]/80">
          ⨅ Down-Bow · V Up-Bow · ◇ Harmonic · + LH Pizz
        </span>
      </div>

      <svg
        viewBox={`0 0 ${svgWidth} 152`}
        className="w-full min-w-[420px] max-h-[140px] select-none"
      >
        {/* 5 Staff Lines (F5=48, D5=60, B4=72, G4=84, E4=96) */}
        {[48, 60, 72, 84, 96].map((y) => (
          <line key={y} x1="16" y1={y} x2={svgWidth - 16} y2={y} stroke="#4C3F8C" strokeWidth="1.2" opacity="0.6" />
        ))}

        {/* Treble Clef & 4/4 Time Signature */}
        <text x="24" y="96" fontSize="58" fill="#2B2058" fontFamily="serif">
          𝄞
        </text>
        <text x="64" y="70" fontSize="18" fontWeight="900" fill="#594EAD">
          4
        </text>
        <text x="64" y="92" fontSize="18" fontWeight="900" fill="#594EAD">
          4
        </text>

        {/* Measure Barlines every 4 notes */}
        {safeNotes.map((_, idx) =>
          idx > 0 && idx % 4 === 0 ? (
            <line
              key={`bar-${idx}`}
              x1={startX + idx * spacing - spacing / 2}
              y1="48"
              x2={startX + idx * spacing - spacing / 2}
              y2="96"
              stroke="#4C3F8C"
              strokeWidth="1.4"
              opacity="0.65"
            />
          ) : null
        )}

        {/* Notes */}
        {safeNotes.map((ev, idx) => {
          const x = startX + idx * spacing;
          const y = trebleStaffY(ev.pitch);
          const isActive = activeNoteIdx === idx;
          const isSharp = ev.pitch.includes('#');
          const isHollow = ev.durationBeats >= 2;
          const isHarmonic =
            ev.articulation === 'harmonic' || ev.articulation === 'artificial_harmonic';
          const fill = isActive ? '#F4607B' : '#2B2058';

          // Slur arc to next note
          const nextEv = safeNotes[idx + 1];
          const drawSlur = ev.articulation === 'slur_start' && nextEv;

          return (
            <g
              key={ev.id}
              onClick={() => {
                if (!ev.isRest) {
                  audioEngine.playInstrumentNote('violin', ev.freq, 900);
                  if (ev.doubleStop) {
                    audioEngine.playInstrumentNote('violin', ev.doubleStop.freq, 900);
                  }
                }
                onSelectNote?.(ev, idx);
              }}
              className="cursor-pointer"
            >
              {/* Active highlight halo */}
              {isActive && (
                <rect
                  x={x - 24}
                  y="14"
                  width="48"
                  height="126"
                  rx="10"
                  fill="#F6D781"
                  opacity="0.35"
                />
              )}

              {/* Bowing Symbol above staff */}
              {!ev.isRest && (
                <text
                  x={x}
                  y="24"
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="900"
                  fill={isActive ? '#E11D48' : '#594EAD'}
                >
                  {ev.bowDir === 'down' ? '⨅' : 'V'}
                </text>
              )}

              {/* Finger number & Pos */}
              {!ev.isRest && (
                <text x={x} y="37" textAnchor="middle" fontSize="10" fontWeight="800" fill="#7C3AED">
                  {ev.articulation === 'pizzicato' ? `+` : `f${ev.finger}`}
                </text>
              )}

              {ev.isRest ? (
                <text x={x} y="82" textAnchor="middle" fontSize="24" fontWeight="900" fill="#594EAD">
                  𝄽
                </text>
              ) : (
                <>
                  {/* Ledger lines if above/below staff */}
                  {y >= 108 && <line x1={x - 14} y1="108" x2={x + 14} y2="108" stroke="#4C3F8C" strokeWidth="1.2" />}
                  {y >= 120 && <line x1={x - 14} y1="120" x2={x + 14} y2="120" stroke="#4C3F8C" strokeWidth="1.2" />}
                  {y <= 36 && <line x1={x - 14} y1="36" x2={x + 14} y2="36" stroke="#4C3F8C" strokeWidth="1.2" />}
                  {y <= 24 && <line x1={x - 14} y1="24" x2={x + 14} y2="24" stroke="#4C3F8C" strokeWidth="1.2" />}

                  {/* Accidental */}
                  {isSharp && (
                    <text x={x - 18} y={y + 4} fontSize="14" fontWeight="900" fill={fill}>
                      ♯
                    </text>
                  )}

                  {/* Notehead (Diamond for Harmonic, Ellipse for Standard) */}
                  {isHarmonic ? (
                    <polygon
                      points={`${x},${y - 7} ${x + 9},${y} ${x},${y + 7} ${x - 9},${y}`}
                      fill={isActive ? '#F4607B' : '#FFFFFF'}
                      stroke={fill}
                      strokeWidth="2"
                    />
                  ) : (
                    <ellipse
                      cx={x}
                      cy={y}
                      rx="8.5"
                      ry="6"
                      transform={`rotate(-18 ${x} ${y})`}
                      fill={isHollow ? '#FFFFFF' : fill}
                      stroke={fill}
                      strokeWidth="2.2"
                    />
                  )}

                  {/* Double-stop stacked note */}
                  {ev.doubleStop && (() => {
                    const dy = trebleStaffY(ev.doubleStop.pitch);
                    return (
                      <ellipse
                        cx={x}
                        cy={dy}
                        rx="8.5"
                        ry="6"
                        transform={`rotate(-18 ${x} ${dy})`}
                        fill={isHollow ? '#FFFFFF' : '#5A9AD6'}
                        stroke="#2B2058"
                        strokeWidth="2"
                      />
                    );
                  })()}

                  {/* Stem (except whole notes) */}
                  {ev.durationBeats < 4 && (
                    <line
                      x1={y > 72 ? x + 7.5 : x - 7.5}
                      y1={y}
                      x2={y > 72 ? x + 7.5 : x - 7.5}
                      y2={y > 72 ? y - 30 : y + 30}
                      stroke={fill}
                      strokeWidth="1.8"
                    />
                  )}

                  {/* Eighth note flag */}
                  {ev.durationBeats <= 0.5 && (
                    <path
                      d={
                        y > 72
                          ? `M${x + 7.5},${y - 30} Q${x + 18},${y - 22} ${x + 14},${y - 12}`
                          : `M${x - 7.5},${y + 30} Q${x + 4},${y + 22} ${x + 1},${y + 12}`
                      }
                      fill="none"
                      stroke={fill}
                      strokeWidth="2"
                    />
                  )}

                  {/* Articulation Marks */}
                  {(ev.articulation === 'staccato' || ev.articulation === 'spiccato') && (
                    <circle cx={x} cy={y + 13} r="2.6" fill={fill} />
                  )}
                  {ev.articulation === 'accent' && (
                    <text x={x} y={y + 18} textAnchor="middle" fontSize="14" fontWeight="900" fill="#E11D48">
                      &gt;
                    </text>
                  )}
                  {ev.articulation === 'trill' && (
                    <text x={x} y={Math.max(42, y - 16)} textAnchor="middle" fontSize="12" fontStyle="italic" fontWeight="900" fill="#594EAD">
                      tr
                    </text>
                  )}
                  {ev.articulation === 'harmonic' && (
                    <circle cx={x} cy={y - 13} r="3" fill="none" stroke={fill} strokeWidth="1.5" />
                  )}
                </>
              )}

              {/* Slur curve */}
              {drawSlur && (
                <path
                  d={`M${x},${Math.min(y, trebleStaffY(nextEv.pitch)) - 14} Q${x + spacing / 2},${Math.min(y, trebleStaffY(nextEv.pitch)) - 28} ${x + spacing},${Math.min(y, trebleStaffY(nextEv.pitch)) - 14}`}
                  fill="none"
                  stroke="#594EAD"
                  strokeWidth="2"
                />
              )}

              {/* Dynamic marking or Pitch label below */}
              <text
                x={x}
                y="138"
                textAnchor="middle"
                fontSize="10"
                fontWeight="800"
                fill={isActive ? '#E11D48' : '#4C3F8C'}
              >
                {ev.isRest ? 'Rest' : ev.dynamic ? `${ev.pitch} (${ev.dynamic})` : ev.pitch}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

// ============================================================================
// 5. VIBRATO WAVE & PULSE VISUALIZER (Lesson 13)
// ============================================================================
export const VibratoWaveDiagram: React.FC = () => {
  const [mode, setMode] = useState<'wrist' | 'arm'>('wrist');
  const [pulsesPerBeat, setPulsesPerBeat] = useState<2 | 4 | 6>(4);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setTick((t) => (t + 1) % 60), 65);
    return () => window.clearInterval(id);
  }, []);

  const points = Array.from({ length: 48 }, (_, i) => {
    const x = 20 + i * 11;
    const wave = Math.sin((i / 48) * Math.PI * 2 * pulsesPerBeat + tick * 0.25);
    // Violin vibrato rolls slightly flat from pitch center and back up to center
    const y = 52 + (1 - wave) * 14;
    return `${x},${y.toFixed(1)}`;
  }).join(' ');

  return (
    <div
      data-testid="violin-vibrato-diagram"
      className="rounded-2xl border border-[#FDCFEA]/30 bg-[#1B1242]/90 p-3 sm:p-4 flex flex-col gap-2.5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          {(['wrist', 'arm'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`px-2.5 py-1 rounded-xl text-xs font-bold cursor-pointer ${
                mode === m ? 'bg-[#F4607B] text-white' : 'bg-white/10 text-purple-100'
              }`}
            >
              {m === 'wrist' ? 'Wrist Vibrato' : 'Arm Vibrato'}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1 text-xs">
          <span className="text-purple-200/80">Pulses/beat:</span>
          {([2, 4, 6] as const).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPulsesPerBeat(p)}
              className={`px-2 py-0.5 rounded-lg font-bold cursor-pointer ${
                pulsesPerBeat === p ? 'bg-[#F6D781] text-[#2B2058]' : 'bg-white/10 text-white'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <svg viewBox="0 0 560 110" className="w-full max-h-[105px]">
        <line x1="20" y1="52" x2="540" y2="52" stroke="#78C681" strokeDasharray="5 5" strokeWidth="1.5" />
        <text x="24" y="44" fill="#BDF5C4" fontSize="10" fontWeight="800">
          Pitch Center (Roll gently below &amp; return — warm wave, never a wobble)
        </text>
        <polyline fill="none" stroke="#F6D781" strokeWidth="3.5" points={points} />
      </svg>

      <p className="text-xs text-purple-100/95">
        {mode === 'wrist'
          ? 'Wrist Vibrato: Anchor the hand lightly against the rib in 3rd position; rock the wrist smoothly backward and forward with finger in place.'
          : 'Arm Vibrato: Initiate a relaxed pendulum motion from the forearm (not the shoulder) while keeping the bow speed steady.'}
      </p>
    </div>
  );
};

// ============================================================================
// 6. HARMONICS NODAL POINTS & TONE COLOR DIAGRAM (Lessons 18, 36)
// ============================================================================
export const HarmonicsNodalDiagram: React.FC<{ isArtificial?: boolean }> = ({
  isArtificial = false,
}) => {
  const [activeNode, setActiveNode] = useState<'half' | 'third' | 'fourth' | 'artificial'>(
    isArtificial ? 'artificial' : 'half'
  );

  const playHarmonic = (kind: typeof activeNode) => {
    setActiveNode(kind);
    const freqMap = {
      half: 880.0, // A5 (octave harmonic on A4)
      third: 1318.51, // E6 (twelfth harmonic)
      fourth: 1760.0, // A6 (double octave harmonic)
      artificial: 1975.53, // B6 (finger 1 on B4 + finger 4 touching E5)
    };
    audioEngine.playInstrumentNote('violin', freqMap[kind], 1400);
  };

  return (
    <div
      data-testid="violin-harmonics-diagram"
      className="rounded-2xl border border-[#93C5FD]/35 bg-[#16103B]/90 p-3 sm:p-4 flex flex-col gap-2.5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-extrabold uppercase tracking-wider text-[#93C5FD]">
          {isArtificial
            ? 'Artificial & Natural Harmonic Nodes (◇ Diamond Notehead)'
            : 'Natural Harmonic Nodal Points & Sound Color'}
        </span>
        <div className="flex flex-wrap gap-1">
          {(
            [
              { id: 'half', label: '1/2 Octave' },
              { id: 'third', label: '1/3 Fifth+Oct' },
              { id: 'fourth', label: '1/4 Two Oct' },
              ...(isArtificial ? [{ id: 'artificial', label: 'Artificial (f1+f4◇)' }] : []),
            ] as Array<{ id: typeof activeNode; label: string }>
          ).map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => playHarmonic(btn.id)}
              className={`px-2 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                activeNode === btn.id
                  ? 'bg-[#F6D781] text-[#2B2058]'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      <svg viewBox="0 0 600 105" className="w-full max-h-[100px]">
        <line x1="40" y1="54" x2="560" y2="54" stroke="#A855F7" strokeWidth="3" />
        <rect x="34" y="34" width="8" height="40" fill="#FDE68A" rx="2" />
        <rect x="558" y="34" width="8" height="40" fill="#FEF3C7" rx="2" />
        <text x="38" y="92" textAnchor="middle" fill="#E9D5FF" fontSize="10" fontWeight="800">Nut</text>
        <text x="562" y="92" textAnchor="middle" fill="#E9D5FF" fontSize="10" fontWeight="800">Bridge</text>

        {/* Standing wave curves */}
        {activeNode === 'half' && (
          <path d="M40,54 Q170,18 300,54 Q430,90 560,54" fill="none" stroke="#38BDF8" strokeWidth="2.5" />
        )}
        {activeNode === 'third' && (
          <path d="M40,54 Q126,22 213,54 Q300,86 386,54 Q473,22 560,54" fill="none" stroke="#38BDF8" strokeWidth="2.5" />
        )}
        {activeNode === 'fourth' && (
          <path d="M40,54 Q105,24 170,54 Q235,84 300,54 Q365,24 430,54 Q495,84 560,54" fill="none" stroke="#38BDF8" strokeWidth="2.5" />
        )}
        {activeNode === 'artificial' && (
          <>
            <circle cx="115" cy="54" r="9" fill="#F4607B" stroke="#FFFFFF" strokeWidth="2" />
            <text x="115" y="32" textAnchor="middle" fill="#FDCFEA" fontSize="10" fontWeight="900">
              f1 Stopped
            </text>
            <polygon points="225,44 235,54 225,64 215,54" fill="#F6D781" stroke="#FFFFFF" strokeWidth="2" />
            <text x="225" y="32" textAnchor="middle" fill="#FEF08A" fontSize="10" fontWeight="900">
              f4 Light Touch ◇
            </text>
            <path d="M115,54 Q170,28 225,54 Q280,80 335,54 Q390,28 445,54 Q502,80 560,54" fill="none" stroke="#38BDF8" strokeWidth="2.5" />
          </>
        )}

        {/* Natural Node Diamond Marker */}
        {activeNode !== 'artificial' && (
          <g
            transform={`translate(${
              activeNode === 'half' ? 300 : activeNode === 'third' ? 213 : 170
            }, 54)`}
          >
            <polygon points="0,-10 10,0 0,10 -10,0" fill="#F6D781" stroke="#FFFFFF" strokeWidth="2" />
            <text x="0" y="-16" textAnchor="middle" fill="#FEF08A" fontSize="10" fontWeight="900">
              Touch Lightly ◇
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};

// ============================================================================
// 7. INTERACTIVE 4-BEAT RHYTHM BUILDER & CLAPPER (Lessons 4, 9)
// ============================================================================
export const InteractiveRhythmBuilder: React.FC<{ bpm?: number }> = ({ bpm = 60 }) => {
  const [beats, setBeats] = useState<Array<'quarter' | 'eighth_pair' | 'rest'>>([
    'quarter',
    'quarter',
    'eighth_pair',
    'quarter',
  ]);
  const [playingBeat, setPlayingBeat] = useState<number | null>(null);

  const cycleBeat = (idx: number) => {
    setBeats((prev) =>
      prev.map((val, i) =>
        i !== idx
          ? val
          : val === 'quarter'
          ? 'eighth_pair'
          : val === 'eighth_pair'
          ? 'rest'
          : 'quarter'
      )
    );
  };

  const playPattern = () => {
    const beatMs = Math.round((60 / bpm) * 1000);
    beats.forEach((b, idx) => {
      window.setTimeout(() => {
        setPlayingBeat(idx);
        if (b === 'quarter') {
          audioEngine.playInstrumentNote('violin', 440, beatMs * 0.75);
        } else if (b === 'eighth_pair') {
          audioEngine.playInstrumentNote('violin', 440, beatMs * 0.35);
          window.setTimeout(
            () => audioEngine.playInstrumentNote('violin', 440, beatMs * 0.35),
            beatMs / 2
          );
        }
        if (idx === beats.length - 1) {
          window.setTimeout(() => setPlayingBeat(null), beatMs);
        }
      }, idx * beatMs);
    });
  };

  return (
    <div
      data-testid="violin-rhythm-builder"
      className="rounded-2xl border border-[#F6D781]/35 bg-[#1B1242]/90 p-3 sm:p-4 flex flex-col gap-2.5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-extrabold uppercase tracking-wider text-[#FEF08A]">
          Write &amp; Clap Your 4/4 Rhythm (Tap beats to switch value)
        </span>
        <button
          type="button"
          onClick={playPattern}
          className="px-3 py-1 rounded-xl bg-[#78C681] hover:bg-[#66B66F] text-white text-xs font-extrabold cursor-pointer"
        >
          Play &amp; Count ({bpm} BPM)
        </button>
      </div>
      <div className="grid grid-cols-4 gap-2">
        {beats.map((val, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => cycleBeat(idx)}
            className={`rounded-xl py-2.5 px-2 border text-center transition cursor-pointer ${
              playingBeat === idx
                ? 'bg-[#F6D781] text-[#1E104E] border-white scale-[1.03]'
                : 'bg-white/10 text-white border-white/20 hover:bg-white/20'
            }`}
          >
            <div className="text-[10px] font-bold opacity-80">Beat {idx + 1}</div>
            <div className="text-lg font-black mt-0.5">
              {val === 'quarter' ? '♩' : val === 'eighth_pair' ? '♫' : '𝄽'}
            </div>
            <div className="text-[10px] font-bold">
              {val === 'quarter' ? 'Quarter (1)' : val === 'eighth_pair' ? 'Eighths (½+½)' : 'Rest'}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
