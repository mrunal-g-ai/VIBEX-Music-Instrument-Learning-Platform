/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * ViolinTeachingBoard — the single, large, realistic violin used as the main
 * teaching surface for every Violin Valley lesson.
 *
 * - Horizontal violin: scroll on the left, body on the right, strings E (top) → G (bottom).
 * - NO frets. Finger markers are placed with real string-length acoustics:
 *     x = nut + L · (1 − 2^(−semitones/12)), where L = nut→bridge distance.
 * - Blue marker = open string (0). Purple marker = stopped finger (1–4).
 *   White diamond = harmonic touch point. Gold band = the string being taught.
 * - Thin guide line connects each marker to its note-name label.
 * - Fingertip drops onto the string for every new note; markers slide when shifting;
 *   vibrato oscillates; optional bow overlay shows down-bow / up-bow travel.
 */

import React, { useEffect, useMemo, useState } from 'react';
import { ViolinNoteEvent } from '../../data/violinCurriculum40';
import { VibexAudioEngine } from '../../services/audioEngine';

const audioEngine = VibexAudioEngine.getInstance();

export type ViolinAnatomyPart =
  | 'scroll'
  | 'pegs'
  | 'fingerboard'
  | 'strings'
  | 'bridge'
  | 'fholes'
  | 'finetuners'
  | 'tailpiece'
  | 'chinrest';

export const VIOLIN_STRINGS = [
  { idx: 0 as const, name: 'G', open: 'G3', midi: 55, y: 270, color: '#22C55E' },
  { idx: 1 as const, name: 'D', open: 'D4', midi: 62, y: 230, color: '#3B82F6' },
  { idx: 2 as const, name: 'A', open: 'A4', midi: 69, y: 190, color: '#A855F7' },
  { idx: 3 as const, name: 'E', open: 'E5', midi: 76, y: 150, color: '#F97316' },
];

const NUT_X = 206;
const BRIDGE_X = 1010;
const STRING_LEN = BRIDGE_X - NUT_X;
const OPEN_MARKER_X = 226;

/** Physically accurate stop position along the string for `semitones` above the open string. */
export function violinPositionX(semitones: number): number {
  if (semitones <= 0) return OPEN_MARKER_X;
  const s = Math.min(22, semitones);
  return NUT_X + STRING_LEN * (1 - Math.pow(2, -s / 12));
}

const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
export function midiToName(midi: number): string {
  return `${NOTE_NAMES[((midi % 12) + 12) % 12]}${Math.floor(midi / 12) - 1}`;
}

interface ResolvedMarker {
  key: string;
  stringIdx: 0 | 1 | 2 | 3;
  x: number;
  finger: number;
  label: string;
  kind: 'open' | 'finger' | 'harmonic';
  badge?: string;
  vibrato?: boolean;
  trillX?: number;
}

/** Turns a curriculum note event into the exact on-string markers a student must use. */
export function resolveViolinMarkers(ev: ViolinNoteEvent | null): ResolvedMarker[] {
  if (!ev || ev.isRest) return [];
  const out: ResolvedMarker[] = [];
  const open = VIOLIN_STRINGS[ev.stringIdx].midi;

  if (ev.articulation === 'artificial_harmonic') {
    // Sounds two octaves above the stopped note: finger 1 stops, finger 4 touches a perfect 4th higher.
    const stoppedSemi = Math.max(0, ev.midi - 24 - open);
    out.push({
      key: 'm0',
      stringIdx: ev.stringIdx,
      x: violinPositionX(stoppedSemi),
      finger: 1,
      label: `${midiToName(open + stoppedSemi)} stop`,
      kind: 'finger',
    });
    out.push({
      key: 'm1',
      stringIdx: ev.stringIdx,
      x: violinPositionX(stoppedSemi + 5),
      finger: 4,
      label: `${ev.pitch} ◇`,
      kind: 'harmonic',
    });
    return out;
  }

  if (ev.articulation === 'harmonic') {
    const sounding = ev.midi - open;
    // Natural harmonic nodes: octave at 1/2, octave+5th at 1/3, two octaves at 1/4 string length.
    const touchSemi = sounding === 19 ? 7 : sounding === 24 ? 5 : 12;
    out.push({
      key: 'm0',
      stringIdx: ev.stringIdx,
      x: violinPositionX(touchSemi),
      finger: ev.finger,
      label: `${ev.pitch} ◇`,
      kind: 'harmonic',
    });
    return out;
  }

  const semi = Math.max(0, ev.midi - open);
  out.push({
    key: 'm0',
    stringIdx: ev.stringIdx,
    x: violinPositionX(semi),
    finger: semi === 0 ? 0 : ev.finger,
    label: ev.pitch,
    kind: semi === 0 ? 'open' : 'finger',
    badge: ev.articulation === 'pizzicato' ? '+' : ev.articulation === 'trill' ? 'tr' : undefined,
    vibrato: ev.articulation === 'vibrato',
    trillX: ev.articulation === 'trill' ? violinPositionX(semi + 2) : undefined,
  });

  if (ev.doubleStop) {
    const dOpen = VIOLIN_STRINGS[ev.doubleStop.stringIdx].midi;
    const dSemi = Math.max(0, ev.doubleStop.midi - dOpen);
    out.push({
      key: 'm1',
      stringIdx: ev.doubleStop.stringIdx,
      x: violinPositionX(dSemi),
      finger: dSemi === 0 ? 0 : ev.doubleStop.finger,
      label: ev.doubleStop.pitch,
      kind: dSemi === 0 ? 'open' : 'finger',
    });
  }
  return out;
}

const PART_SPOTS: Record<ViolinAnatomyPart, { label: string; circles?: Array<[number, number, number]>; rect?: [number, number, number, number] }> = {
  scroll: { label: 'Scroll', circles: [[62, 210, 46]] },
  pegs: { label: 'Pegs', circles: [[152, 210, 62]] },
  fingerboard: { label: 'Fingerboard', rect: [200, 112, 590, 196] },
  strings: { label: 'Strings G · D · A · E', rect: [200, 136, 885, 148] },
  bridge: { label: 'Bridge', circles: [[1010, 210, 52]] },
  fholes: { label: 'F-holes', circles: [[1010, 100, 34], [1010, 320, 34]] },
  finetuners: { label: 'Fine tuners', circles: [[1084, 210, 36]] },
  tailpiece: { label: 'Tailpiece', circles: [[1122, 210, 58]] },
  chinrest: { label: 'Chinrest', circles: [[1150, 338, 44]] },
};

function useIsNarrow(): boolean {
  const [narrow, setNarrow] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 640px)').matches : false
  );
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(max-width: 640px)');
    const onChange = () => setNarrow(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return narrow;
}

export interface ViolinTeachingBoardProps {
  /** The note the student must play right now (null = no finger marker). */
  activeNote: ViolinNoteEvent | null;
  /** Other notes in the exercise, shown as faint dots so patterns (scales, shifts) are visible. */
  sequence?: ViolinNoteEvent[];
  /** Strings to highlight in gold. Defaults to the strings of the active note. */
  highlightStrings?: number[];
  highlightPart?: ViolinAnatomyPart | null;
  bow?: { dir: 'down' | 'up'; label?: string } | null;
  /** Changes on every new step so the fingertip animation replays. */
  animKey: string | number;
  /** Which area to frame on phones: fingerboard, bowing area, or whole violin. */
  focus?: 'finger' | 'bow' | 'full';
  onPlayOpenString?: (stringIdx: number) => void;
}

const BOARD_CSS = `
@keyframes vvFingerDrop { 0% { transform: translateY(-70px); opacity: 0 } 55% { transform: translateY(-16px); opacity: 0.95 } 100% { transform: translateY(-16px); opacity: 0.5 } }
@keyframes vvMarkerPop { 0% { transform: scale(0.4); opacity: 0 } 100% { transform: scale(1); opacity: 1 } }
@keyframes vvVibrato { 0%, 100% { transform: translateX(-6px) } 50% { transform: translateX(6px) } }
@keyframes vvBowDown { 0% { transform: translateY(-42px) } 100% { transform: translateY(42px) } }
@keyframes vvBowUp { 0% { transform: translateY(42px) } 100% { transform: translateY(-42px) } }
@keyframes vvTrill { 0%, 49% { opacity: 0.95 } 50%, 100% { opacity: 0.1 } }
@keyframes vvSpot { 0%, 100% { opacity: 0.55 } 50% { opacity: 1 } }
.vv-finger-drop { animation: vvFingerDrop 750ms ease-out forwards; }
.vv-marker-pop { animation: vvMarkerPop 380ms ease-out both; transform-box: fill-box; transform-origin: center; }
.vv-vibrato { animation: vvVibrato 260ms ease-in-out infinite; }
.vv-bow-down { animation: vvBowDown 1500ms ease-in-out infinite; }
.vv-bow-up { animation: vvBowUp 1500ms ease-in-out infinite; }
.vv-trill { animation: vvTrill 220ms steps(1) infinite; }
.vv-spot { animation: vvSpot 1600ms ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) {
  .vv-finger-drop, .vv-marker-pop, .vv-vibrato, .vv-bow-down, .vv-bow-up, .vv-trill, .vv-spot { animation: none; }
}
`;

export const ViolinTeachingBoard: React.FC<ViolinTeachingBoardProps> = ({
  activeNote,
  sequence = [],
  highlightStrings,
  highlightPart = null,
  bow = null,
  animKey,
  focus = 'finger',
  onPlayOpenString,
}) => {
  const narrow = useIsNarrow();
  const markers = useMemo(() => resolveViolinMarkers(activeNote), [activeNote]);
  const goldStrings = highlightStrings ?? Array.from(new Set(markers.map((m) => m.stringIdx)));

  const ghostDots = useMemo(() => {
    const seen = new Set<string>();
    const dots: Array<{ x: number; y: number }> = [];
    sequence.forEach((ev) => {
      resolveViolinMarkers(ev).forEach((m) => {
        const k = `${m.stringIdx}-${Math.round(m.x)}`;
        if (!seen.has(k)) {
          seen.add(k);
          dots.push({ x: m.x, y: VIOLIN_STRINGS[m.stringIdx].y });
        }
      });
    });
    return dots;
  }, [sequence]);

  const viewBox = !narrow
    ? '0 0 1200 400'
    : focus === 'bow'
    ? '640 16 560 384'
    : focus === 'full'
    ? '0 0 1200 400'
    : '140 24 660 376';

  const playOpen = (idx: number) => {
    const str = VIOLIN_STRINGS[idx];
    audioEngine.playInstrumentNote('violin', 440 * Math.pow(2, (str.midi - 69) / 12), 1200);
    onPlayOpenString?.(idx);
  };

  const spot = highlightPart ? PART_SPOTS[highlightPart] : null;

  return (
    <div
      data-testid="violin-teaching-board"
      className="w-full rounded-2xl bg-[#140C34] border border-white/10 overflow-hidden"
    >
      <style>{BOARD_CSS}</style>
      <svg
        viewBox={viewBox}
        className="w-full h-auto block select-none"
        style={{ maxHeight: '62vh' }}
        role="img"
        aria-label={
          markers.length
            ? `Violin fingerboard: ${markers
                .map((m) => `${m.label} on ${VIOLIN_STRINGS[m.stringIdx].name} string, finger ${m.finger}`)
                .join(' and ')}`
            : 'Violin fingerboard'
        }
      >
        <defs>
          <linearGradient id="vtbWood" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#C2410C" />
            <stop offset="55%" stopColor="#9A3412" />
            <stop offset="100%" stopColor="#7C2D12" />
          </linearGradient>
          <linearGradient id="vtbEbony" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#26232E" />
            <stop offset="50%" stopColor="#111016" />
            <stop offset="100%" stopColor="#1E1B25" />
          </linearGradient>
        </defs>

        {/* ---------- Violin body (right) ---------- */}
        <path
          d="M700 210 C700 120 740 60 820 62 C870 64 880 100 905 100 C935 100 950 48 1050 48 C1160 46 1195 120 1195 210 C1195 300 1160 374 1050 372 C950 370 935 320 905 320 C880 320 870 356 820 358 C740 360 700 300 700 210 Z"
          fill="url(#vtbWood)"
          stroke="#FDBA74"
          strokeOpacity="0.55"
          strokeWidth="3"
        />
        {/* F-holes */}
        <path d="M985 86 C1000 78 1016 96 1034 88" fill="none" stroke="#1C1917" strokeWidth="5" strokeLinecap="round" />
        <path d="M985 334 C1000 342 1016 324 1034 332" fill="none" stroke="#1C1917" strokeWidth="5" strokeLinecap="round" />
        {/* Chinrest */}
        <ellipse cx="1150" cy="338" rx="40" ry="24" fill="#1F1A24" stroke="#57534E" strokeWidth="2" />
        {/* Tailpiece + fine tuners */}
        <polygon points="1068,166 1172,182 1172,238 1068,254" fill="#18181B" stroke="#52525B" strokeWidth="2" />
        {VIOLIN_STRINGS.map((s) => (
          <circle key={`ft-${s.name}`} cx="1084" cy={s.y * 0.55 + 94} r="5" fill="#D6D3D1" />
        ))}
        {/* Bridge */}
        <rect x="1004" y="136" width="12" height="148" rx="3" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.5" />

        {/* ---------- Neck, scroll & pegbox (left) ---------- */}
        <rect x="186" y="142" width="530" height="136" rx="10" fill="#9A3412" />
        <rect x="104" y="174" width="96" height="72" rx="12" fill="#7C2D12" stroke="#FDBA74" strokeOpacity="0.45" strokeWidth="2" />
        <circle cx="62" cy="210" r="34" fill="url(#vtbWood)" stroke="#FDBA74" strokeOpacity="0.55" strokeWidth="2.5" />
        <circle cx="62" cy="210" r="15" fill="#7C2D12" stroke="#FDBA74" strokeOpacity="0.45" strokeWidth="2" />
        {[126, 176].map((px) => (
          <g key={`peg-up-${px}`}>
            <rect x={px - 6} y="138" width="12" height="38" rx="5" fill="#292524" />
            <ellipse cx={px} cy="132" rx="15" ry="10" fill="#3F3A36" />
          </g>
        ))}
        {[146, 196].map((px) => (
          <g key={`peg-dn-${px}`}>
            <rect x={px - 6} y="244" width="12" height="38" rx="5" fill="#292524" />
            <ellipse cx={px} cy="288" rx="15" ry="10" fill="#3F3A36" />
          </g>
        ))}

        {/* Ebony fingerboard — smooth, NO frets */}
        <polygon points="206,130 790,118 790,302 206,290" fill="url(#vtbEbony)" stroke="#000" strokeWidth="1.5" />
        {/* Nut */}
        <rect x="198" y="128" width="9" height="164" rx="2" fill="#F5F5F4" />

        {/* Bowing sound-point band */}
        {bow && (
          <g>
            <rect x="852" y="128" width="104" height="164" rx="10" fill="#78C681" opacity="0.18" />
            <text x="904" y="314" textAnchor="middle" fontSize="15" fontWeight="800" fill="#BBF7D0">
              bow here
            </text>
          </g>
        )}

        {/* Gold highlight under the string(s) being taught */}
        {goldStrings.map((idx) => {
          const s = VIOLIN_STRINGS[idx];
          if (!s) return null;
          return (
            <line
              key={`gold-${idx}`}
              x1={NUT_X}
              y1={s.y}
              x2={BRIDGE_X}
              y2={s.y}
              stroke="#FACC15"
              strokeWidth="13"
              strokeLinecap="round"
              opacity="0.4"
            />
          );
        })}

        {/* Strings */}
        {VIOLIN_STRINGS.map((s) => {
          const isGold = goldStrings.includes(s.idx);
          return (
            <line
              key={`str-${s.name}`}
              x1={NUT_X - 4}
              y1={s.y}
              x2="1078"
              y2={s.y}
              stroke={isGold ? '#FDE68A' : '#D4D4D8'}
              strokeWidth={1.6 + (3 - s.idx) * -0.25 + 1.2 + (s.idx === 0 ? 0.8 : 0)}
              opacity={isGold ? 1 : 0.75}
            />
          );
        })}

        {/* String name pills (tap = hear open string) */}
        {VIOLIN_STRINGS.map((s) => {
          const isGold = goldStrings.includes(s.idx);
          return (
            <g
              key={`pill-${s.name}`}
              onClick={() => playOpen(s.idx)}
              className="cursor-pointer"
              role="button"
              aria-label={`Hear open ${s.name} string`}
            >
              <rect
                x="150"
                y={s.y - 15}
                width="40"
                height="30"
                rx="15"
                fill={s.color}
                stroke={isGold ? '#FACC15' : '#FFFFFF'}
                strokeWidth={isGold ? 4 : 1.5}
              />
              <text x="170" y={s.y + 7} textAnchor="middle" fontSize="18" fontWeight="900" fill="#FFFFFF">
                {s.name}
              </text>
            </g>
          );
        })}

        {/* Faint pattern dots for the rest of the exercise */}
        {ghostDots.map((d, i) => (
          <circle key={`ghost-${i}`} cx={d.x} cy={d.y} r="7" fill="#FFFFFF" opacity="0.28" />
        ))}

        {/* Bow overlay */}
        {bow && (
          <g transform="translate(904 0)">
            <g className={bow.dir === 'down' ? 'vv-bow-down' : 'vv-bow-up'}>
              <line x1="0" y1="52" x2="0" y2="360" stroke="#B45309" strokeWidth="7" strokeLinecap="round" />
              <line x1="-8" y1="64" x2="-8" y2="342" stroke="#FFFBEB" strokeWidth="4" />
              <rect x="-14" y="334" width="22" height="30" rx="4" fill="#18181B" stroke="#FACC15" strokeWidth="1.5" />
              <polygon points="-10,48 6,48 0,38" fill="#FEF3C7" />
            </g>
            <g transform="translate(0 26)">
              <rect x="-92" y="-20" width="184" height="32" rx="16" fill="#FACC15" />
              <text x="0" y="2" textAnchor="middle" fontSize="16" fontWeight="900" fill="#1E104E">
                {bow.dir === 'down' ? '⨅ Down-bow ↓' : 'V Up-bow ↑'}
              </text>
            </g>
            {bow.label && (
              <text x="0" y="392" textAnchor="middle" fontSize="15" fontWeight="800" fill="#FDE68A">
                {bow.label}
              </text>
            )}
          </g>
        )}

        {/* Finger markers with guide lines and note labels */}
        {markers.map((m, i) => {
          const y = VIOLIN_STRINGS[m.stringIdx].y;
          const labelY = i === 0 ? 338 : 376;
          const color = m.kind === 'open' ? '#38BDF8' : m.kind === 'harmonic' ? '#FFFFFF' : '#8B5CF6';
          return (
            <g
              key={m.key}
              style={{
                transform: `translate(${m.x}px, ${y}px)`,
                transition: 'transform 650ms cubic-bezier(0.3, 0.7, 0.3, 1)',
              }}
            >
              <g key={`${animKey}-${m.key}`}>
                {/* Thin guide line to note label */}
                <line x1="0" y1="18" x2="0" y2={labelY - y - 16} stroke="#E9D5FF" strokeWidth="1.5" opacity="0.8" />
                <g transform={`translate(0 ${labelY - y})`}>
                  <rect x="-40" y="-17" width="80" height="32" rx="10" fill="#FFFFFF" />
                  <text x="0" y="6" textAnchor="middle" fontSize="19" fontWeight="900" fill="#1E104E">
                    {m.label}
                  </text>
                </g>

                {/* Fingertip dropping onto the string */}
                {m.kind !== 'open' && (
                  <ellipse className="vv-finger-drop" cx="0" cy="0" rx="15" ry="22" fill="#F5C6A5" stroke="#C2410C" strokeOpacity="0.4" />
                )}

                {m.trillX !== undefined && (
                  <circle className="vv-trill" cx={m.trillX - m.x} cy="0" r="14" fill="#8B5CF6" opacity="0.6" />
                )}

                <g className={m.vibrato ? 'vv-vibrato' : undefined}>
                  <g className="vv-marker-pop">
                    {(i === 0 || markers.length > 1) && (
                      <circle className="vv-spot" cx="0" cy="0" r="27" fill="#FACC15" opacity="0.35" />
                    )}
                    {m.kind === 'harmonic' ? (
                      <polygon points="0,-19 19,0 0,19 -19,0" fill={color} stroke="#FACC15" strokeWidth="4" />
                    ) : (
                      <circle cx="0" cy="0" r="18" fill={color} stroke="#FFFFFF" strokeWidth="3" />
                    )}
                    <text
                      x="0"
                      y="7"
                      textAnchor="middle"
                      fontSize="20"
                      fontWeight="900"
                      fill={m.kind === 'harmonic' ? '#1E104E' : '#FFFFFF'}
                    >
                      {m.finger}
                    </text>
                    {m.badge && (
                      <g transform="translate(20 -20)">
                        <circle r="12" fill="#F4607B" stroke="#FFFFFF" strokeWidth="2" />
                        <text y="5" textAnchor="middle" fontSize="13" fontWeight="900" fill="#FFFFFF">
                          {m.badge}
                        </text>
                      </g>
                    )}
                  </g>
                </g>
              </g>
            </g>
          );
        })}

        {/* Anatomy spotlight */}
        {spot && (
          <g key={`spot-${highlightPart}`} className="vv-spot">
            {spot.circles?.map(([cx, cy, r], i) => (
              <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke="#FACC15" strokeWidth="5" strokeDasharray="10 7" />
            ))}
            {spot.rect && (
              <rect
                x={spot.rect[0]}
                y={spot.rect[1]}
                width={spot.rect[2]}
                height={spot.rect[3]}
                rx="14"
                fill="none"
                stroke="#FACC15"
                strokeWidth="5"
                strokeDasharray="10 7"
              />
            )}
            {(() => {
              const [lx, ly] = spot.circles
                ? [spot.circles[0][0], Math.max(30, spot.circles[0][1] - spot.circles[0][2] - 18)]
                : [spot.rect![0] + spot.rect![2] / 2, spot.rect![1] - 18];
              const clampedX = Math.min(1110, Math.max(90, lx));
              return (
                <g transform={`translate(${clampedX} ${ly})`}>
                  <rect x="-84" y="-20" width="168" height="34" rx="17" fill="#FACC15" />
                  <text x="0" y="4" textAnchor="middle" fontSize="18" fontWeight="900" fill="#1E104E">
                    {spot.label}
                  </text>
                </g>
              );
            })()}
          </g>
        )}
      </svg>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Mini staff — one note on the treble staff, linked to the string shown above.
// ---------------------------------------------------------------------------
const LETTER_STEPS: Record<string, number> = { C: 0, D: 1, E: 2, F: 3, G: 4, A: 5, B: 6 };
function staffY(pitch: string): number {
  const m = /^([A-G])([#b]?)(\d)$/.exec(pitch.trim());
  if (!m) return 64;
  const step = parseInt(m[3], 10) * 7 + (LETTER_STEPS[m[1]] ?? 0);
  return 88 - (step - (4 * 7 + 2)) * 6;
}

export const ViolinMiniStaff: React.FC<{ note: ViolinNoteEvent | null }> = ({ note }) => {
  const pitches = note && !note.isRest ? [note.pitch, ...(note.doubleStop ? [note.doubleStop.pitch] : [])] : [];
  const hollow = (note?.durationBeats ?? 1) >= 2;
  return (
    <svg data-testid="violin-mini-staff" viewBox="0 0 200 124" className="h-24 sm:h-28 w-auto bg-white rounded-xl shrink-0">
      {[40, 52, 64, 76, 88].map((y) => (
        <line key={y} x1="8" y1={y} x2="192" y2={y} stroke="#4C3F8C" strokeWidth="1.3" />
      ))}
      <text x="12" y="90" fontSize="56" fill="#1E104E" fontFamily="serif">
        𝄞
      </text>
      {note?.isRest && (
        <text x="120" y="76" textAnchor="middle" fontSize="30" fill="#1E104E">
          𝄽
        </text>
      )}
      {pitches.map((p) => {
        const y = Math.max(10, Math.min(118, staffY(p)));
        const ledgers: number[] = [];
        for (let ly = 100; ly <= y; ly += 12) ledgers.push(ly);
        for (let ly = 28; ly >= y; ly -= 12) ledgers.push(ly);
        return (
          <g key={p}>
            {ledgers.map((ly) => (
              <line key={ly} x1="104" y1={ly} x2="136" y2={ly} stroke="#4C3F8C" strokeWidth="1.3" />
            ))}
            {p.includes('#') && (
              <text x="92" y={y + 6} fontSize="18" fontWeight="900" fill="#1E104E">
                ♯
              </text>
            )}
            <ellipse
              cx="120"
              cy={y}
              rx="9"
              ry="6.5"
              transform={`rotate(-18 120 ${y})`}
              fill={hollow ? '#FFFFFF' : '#1E104E'}
              stroke="#1E104E"
              strokeWidth="2.4"
            />
          </g>
        );
      })}
      {note && !note.isRest && (
        <text x="120" y="20" textAnchor="middle" fontSize="15" fontWeight="900" fill="#7C3AED">
          {note.bowDir === 'down' ? '⨅' : 'V'}
        </text>
      )}
      <text x="170" y="118" textAnchor="middle" fontSize="14" fontWeight="900" fill="#1E104E">
        {note?.isRest ? 'Rest' : pitches.join('+')}
      </text>
    </svg>
  );
};
