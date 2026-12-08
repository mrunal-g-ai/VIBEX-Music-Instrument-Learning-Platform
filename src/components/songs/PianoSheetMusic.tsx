/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Synchronized Grand Staff Music Sheet View for Piano Songs
 *
 * Renders Treble (RH) and Bass (LH) staves from the exact same ArrangementNote[]
 * timeline used by PianoRoll Tiles mode, with moving playhead and active note
 * highlighting.
 */

import React, { useEffect, useMemo, useRef } from 'react';
import { ArrangementNote, NoteFeedbackState } from '../../types/songs';

interface PianoSheetMusicProps {
  notes: ArrangementNote[];
  currentTimeSec: number;
  durationSec: number;
  tempoBpm: number;
  feedbackMap: Map<number, NoteFeedbackState>;
  activeNoteIndex: number | null;
  onTapNote: (note: ArrangementNote) => void;
}

// Semitone -> { diatonicOffset (0..6 within octave), isSharp }
const SEMITONE_TO_DIATONIC: Array<{ step: number; sharp: boolean }> = [
  { step: 0, sharp: false }, // C
  { step: 0, sharp: true },  // C#
  { step: 1, sharp: false }, // D
  { step: 1, sharp: true },  // D#
  { step: 2, sharp: false }, // E
  { step: 3, sharp: false }, // F
  { step: 3, sharp: true },  // F#
  { step: 4, sharp: false }, // G
  { step: 4, sharp: true },  // G#
  { step: 5, sharp: false }, // A
  { step: 5, sharp: true },  // A#
  { step: 6, sharp: false }, // B
];

/**
 * Returns diatonic step index relative to C4 (Middle C = 28).
 */
function midiToDiatonicInfo(midi: number): { diatonic: number; sharp: boolean } {
  const pc = ((midi % 12) + 12) % 12;
  const octave = Math.floor(midi / 12) - 1;
  const info = SEMITONE_TO_DIATONIC[pc];
  return {
    diatonic: octave * 7 + info.step,
    sharp: info.sharp,
  };
}

const STEP_PX = 5.5;
const TREBLE_TOP_Y = 38;     // F5 (diatonic = 38)
const TREBLE_BOTTOM_Y = TREBLE_TOP_Y + 8 * STEP_PX; // E4 (diatonic = 30)
const BASS_TOP_Y = 122;      // A3 (diatonic = 26)
const BASS_BOTTOM_Y = BASS_TOP_Y + 8 * STEP_PX;     // G2 (diatonic = 18)
const LEFT_MARGIN_PX = 86;
const PX_PER_SEC = 76;

function getNoteY(midi: number, hand?: 'LH' | 'RH'): { y: number; staff: 'treble' | 'bass'; diatonic: number; sharp: boolean } {
  const { diatonic, sharp } = midiToDiatonicInfo(midi);
  const useBass = hand === 'LH' || (hand !== 'RH' && midi < 60);
  if (useBass) {
    // Bass top line is A3 (diatonic 26)
    return {
      y: BASS_TOP_Y + (26 - diatonic) * STEP_PX,
      staff: 'bass',
      diatonic,
      sharp,
    };
  }
  // Treble top line is F5 (diatonic 38)
  return {
    y: TREBLE_TOP_Y + (38 - diatonic) * STEP_PX,
    staff: 'treble',
    diatonic,
    sharp,
  };
}

export const PianoSheetMusic: React.FC<PianoSheetMusicProps> = ({
  notes,
  currentTimeSec,
  durationSec,
  tempoBpm,
  feedbackMap,
  activeNoteIndex,
  onTapNote,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const safeDuration = Math.max(durationSec, 4);
  const svgWidth = Math.max(680, Math.ceil(LEFT_MARGIN_PX + safeDuration * PX_PER_SEC + 80));
  const svgHeight = 204;
  const playheadX = LEFT_MARGIN_PX + currentTimeSec * PX_PER_SEC;

  // Measure barlines (4/4 time signature)
  const barlineXs = useMemo(() => {
    const safeBpm = Math.max(40, Math.min(200, tempoBpm || 90));
    const measureSec = (60 / safeBpm) * 4;
    const xs: Array<{ x: number; measureNum: number }> = [];
    let m = 1;
    for (let t = 0; t <= safeDuration; t += measureSec) {
      xs.push({ x: LEFT_MARGIN_PX + t * PX_PER_SEC, measureNum: m++ });
    }
    return xs;
  }, [safeDuration, tempoBpm]);

  // Keep playhead smoothly visible in the scrollable sheet viewport
  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const targetScroll = Math.max(0, playheadX - el.clientWidth * 0.32);
    if (Math.abs(el.scrollLeft - targetScroll) > 36) {
      el.scrollLeft = targetScroll;
    }
  }, [playheadX]);

  return (
    <div
      ref={scrollContainerRef}
      data-testid="piano-sheet-music"
      className="flex-1 min-h-[170px] w-full overflow-x-auto overflow-y-hidden bg-gradient-to-b from-[#170F38] via-[#20144C] to-[#26185B] px-2 py-2 select-none"
    >
      <svg
        width={svgWidth}
        height={svgHeight}
        viewBox={`0 0 ${svgWidth} ${svgHeight}`}
        className="block"
      >
        {/* Left Grand Staff Brace Line */}
        <line
          x1={22}
          y1={TREBLE_TOP_Y}
          x2={22}
          y2={BASS_BOTTOM_Y}
          stroke="rgba(255,255,255,0.45)"
          strokeWidth={3}
        />

        {/* Treble Clef & 4/4 Time Signature */}
        <text
          x={30}
          y={TREBLE_BOTTOM_Y - 4}
          fill="#E9D5FF"
          fontSize="38"
          fontFamily="serif"
        >
          𝄞
        </text>
        <text x={62} y={TREBLE_TOP_Y + 18} fill="#BAE6FD" fontSize="14" fontWeight="bold">
          4
        </text>
        <text x={62} y={TREBLE_TOP_Y + 38} fill="#BAE6FD" fontSize="14" fontWeight="bold">
          4
        </text>

        {/* Bass Clef & 4/4 Time Signature */}
        <text
          x={30}
          y={BASS_TOP_Y + 34}
          fill="#BAE6FD"
          fontSize="32"
          fontFamily="serif"
        >
          𝄢
        </text>
        <text x={62} y={BASS_TOP_Y + 18} fill="#BAE6FD" fontSize="14" fontWeight="bold">
          4
        </text>
        <text x={62} y={BASS_TOP_Y + 38} fill="#BAE6FD" fontSize="14" fontWeight="bold">
          4
        </text>

        {/* 5 Treble Staff Lines */}
        {[0, 1, 2, 3, 4].map((lineIdx) => {
          const y = TREBLE_TOP_Y + lineIdx * (STEP_PX * 2);
          return (
            <line
              key={`tr-${lineIdx}`}
              x1={22}
              y1={y}
              x2={svgWidth - 20}
              y2={y}
              stroke="rgba(255,255,255,0.2)"
              strokeWidth={1}
            />
          );
        })}

        {/* 5 Bass Staff Lines */}
        {[0, 1, 2, 3, 4].map((lineIdx) => {
          const y = BASS_TOP_Y + lineIdx * (STEP_PX * 2);
          return (
            <line
              key={`ba-${lineIdx}`}
              x1={22}
              y1={y}
              x2={svgWidth - 20}
              y2={y}
              stroke="rgba(255,255,255,0.2)"
              strokeWidth={1}
            />
          );
        })}

        {/* Measure Barlines & Numbers */}
        {barlineXs.map(({ x, measureNum }) => (
          <g key={`bar-${measureNum}`}>
            <line
              x1={x}
              y1={TREBLE_TOP_Y}
              x2={x}
              y2={BASS_BOTTOM_Y}
              stroke="rgba(255,255,255,0.16)"
              strokeWidth={1}
            />
            <text
              x={x + 4}
              y={TREBLE_TOP_Y - 10}
              fill="rgba(255,255,255,0.5)"
              fontSize="10"
              fontWeight="bold"
            >
              {measureNum}
            </text>
          </g>
        ))}

        {/* Notes & Ledger Lines */}
        {notes.map((note, idx) => {
          const x = LEFT_MARGIN_PX + note.startTimeSec * PX_PER_SEC;
          const { y, staff, diatonic, sharp } = getNoteY(note.midi, note.hand);
          const isNow =
            activeNoteIndex === idx ||
            (currentTimeSec >= note.startTimeSec - 0.08 &&
              currentTimeSec <= note.startTimeSec + note.durationSec);
          const state = feedbackMap.get(idx);

          let fill = note.hand === 'LH' ? '#22D3EE' : '#D946EF';
          if (state === 'correct') fill = '#22C55E';
          else if (state === 'timing_warn') fill = '#F59E0B';
          else if (state === 'missed') fill = '#EF4444';

          const isOpenHead = note.durationSec >= 1.1;
          const stemUp =
            staff === 'treble' ? diatonic < 34 : diatonic < 22;

          // Ledger line checks (Middle C4 = 28, A5 = 40, E2 = 16)
          const needsMiddleCLedger =
            (staff === 'treble' && diatonic <= 28) ||
            (staff === 'bass' && diatonic >= 28);
          const needsHighLedger = staff === 'treble' && diatonic >= 40;
          const needsLowLedger = staff === 'bass' && diatonic <= 16;

          return (
            <g
              key={`${idx}-${note.startTimeSec}-${note.midi}`}
              data-testid={`sheet-note-${idx}`}
              data-active={isNow ? 'true' : 'false'}
              onClick={() => onTapNote(note)}
              style={{ cursor: 'pointer' }}
            >
              {needsMiddleCLedger && (
                <line
                  x1={x - 10}
                  y1={staff === 'treble' ? TREBLE_TOP_Y + 10 * STEP_PX : BASS_TOP_Y - 2 * STEP_PX}
                  x2={x + 10}
                  y2={staff === 'treble' ? TREBLE_TOP_Y + 10 * STEP_PX : BASS_TOP_Y - 2 * STEP_PX}
                  stroke="rgba(255,255,255,0.45)"
                  strokeWidth={1.2}
                />
              )}
              {needsHighLedger && (
                <line
                  x1={x - 10}
                  y1={TREBLE_TOP_Y - 2 * STEP_PX}
                  x2={x + 10}
                  y2={TREBLE_TOP_Y - 2 * STEP_PX}
                  stroke="rgba(255,255,255,0.45)"
                  strokeWidth={1.2}
                />
              )}
              {needsLowLedger && (
                <line
                  x1={x - 10}
                  y1={BASS_BOTTOM_Y + 2 * STEP_PX}
                  x2={x + 10}
                  y2={BASS_BOTTOM_Y + 2 * STEP_PX}
                  stroke="rgba(255,255,255,0.45)"
                  strokeWidth={1.2}
                />
              )}

              {sharp && (
                <text x={x - 14} y={y + 4} fill={fill} fontSize="12" fontWeight="bold">
                  #
                </text>
              )}

              {/* Notehead */}
              <ellipse
                cx={x}
                cy={y}
                rx={6.5}
                ry={4.6}
                transform={`rotate(-18 ${x} ${y})`}
                fill={isOpenHead ? '#170F38' : fill}
                stroke={isNow ? '#FFFFFF' : fill}
                strokeWidth={isNow ? 2.4 : 1.8}
              />

              {/* Stem */}
              <line
                x1={stemUp ? x + 5.5 : x - 5.5}
                y1={y}
                x2={stemUp ? x + 5.5 : x - 5.5}
                y2={stemUp ? y - 24 : y + 24}
                stroke={isNow ? '#FFFFFF' : fill}
                strokeWidth={1.6}
              />

              {isNow && (
                <circle
                  cx={x}
                  cy={y}
                  r={11}
                  fill="none"
                  stroke={fill}
                  strokeWidth={1.8}
                  opacity={0.75}
                />
              )}
            </g>
          );
        })}

        {/* Moving Playhead */}
        <line
          data-testid="sheet-playhead"
          x1={playheadX}
          y1={16}
          x2={playheadX}
          y2={svgHeight - 10}
          stroke="#F4607B"
          strokeWidth={2.5}
        />
      </svg>
    </div>
  );
};
