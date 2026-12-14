/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Synchronized Grand Staff Music Sheet View for Piano Songs
 *
 * Renders enlarged, vertically balanced Treble (RH) and Bass (LH) staves
 * filling the available playing area directly above the piano keyboard.
 */

import React, { useEffect, useMemo, useRef, useState } from 'react';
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

function midiToDiatonicInfo(midi: number): { diatonic: number; sharp: boolean } {
  const pc = ((midi % 12) + 12) % 12;
  const octave = Math.floor(midi / 12) - 1;
  const info = SEMITONE_TO_DIATONIC[pc];
  return {
    diatonic: octave * 7 + info.step,
    sharp: info.sharp,
  };
}

// Enlarged Grand Staff geometry filling full available height cleanly
const STEP_PX = 9.5;
const TREBLE_TOP_Y = 44;                               // F5 (diatonic = 38)
const TREBLE_BOTTOM_Y = TREBLE_TOP_Y + 8 * STEP_PX;    // E4 (diatonic = 30) -> 120
const BASS_TOP_Y = 184;                                // A3 (diatonic = 26)
const BASS_BOTTOM_Y = BASS_TOP_Y + 8 * STEP_PX;        // G2 (diatonic = 18) -> 260
const SVG_HEIGHT = 310;
const LEFT_MARGIN_PX = 108;
const PX_PER_SEC = 92;

function getNoteY(
  midi: number,
  hand?: 'LH' | 'RH'
): { y: number; staff: 'treble' | 'bass'; diatonic: number; sharp: boolean } {
  const { diatonic, sharp } = midiToDiatonicInfo(midi);
  const useBass = hand === 'LH' || (hand !== 'RH' && midi < 60);
  if (useBass) {
    return {
      y: BASS_TOP_Y + (26 - diatonic) * STEP_PX,
      staff: 'bass',
      diatonic,
      sharp,
    };
  }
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
  const [containerHeight, setContainerHeight] = useState<number>(SVG_HEIGHT);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const updateHeight = () => {
      if (el.clientHeight > 0) {
        setContainerHeight(el.clientHeight);
      }
    };
    updateHeight();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(updateHeight);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const safeDuration = Math.max(durationSec, 4);
  const svgWidth = Math.max(780, Math.ceil(LEFT_MARGIN_PX + safeDuration * PX_PER_SEC + 90));
  const playheadX = LEFT_MARGIN_PX + currentTimeSec * PX_PER_SEC;
  const heightScale = containerHeight > 0 ? containerHeight / SVG_HEIGHT : 1;
  const renderedSvgWidth = Math.round(svgWidth * heightScale);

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

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const scale = el.clientHeight > 0 ? el.clientHeight / SVG_HEIGHT : 1;
    const scaledPlayheadX = playheadX * scale;
    const targetScroll = Math.max(0, scaledPlayheadX - el.clientWidth * 0.32);
    if (Math.abs(el.scrollLeft - targetScroll) > 36) {
      el.scrollLeft = targetScroll;
    }
  }, [playheadX]);

  return (
    <div
      ref={scrollContainerRef}
      data-testid="piano-sheet-music"
      className="flex-1 min-h-[200px] w-full overflow-x-auto overflow-y-hidden bg-gradient-to-b from-[#0F2642] via-[#132F50] to-[#183B63] px-2 flex items-center select-none"
    >
      <svg
        width={svgWidth}
        height={SVG_HEIGHT}
        viewBox={`0 0 ${svgWidth} ${SVG_HEIGHT}`}
        preserveAspectRatio="xMinYMid meet"
        style={{ width: `${renderedSvgWidth}px`, minWidth: '100%' }}
        className="h-full shrink-0 block"
      >
        {/* Left Grand Staff Brace Line */}
        <line
          x1={26}
          y1={TREBLE_TOP_Y}
          x2={26}
          y2={BASS_BOTTOM_Y}
          stroke="rgba(255,255,255,0.5)"
          strokeWidth={4}
        />

        {/* Enlarged Treble Clef & 4/4 Time Signature */}
        <text
          x={36}
          y={TREBLE_BOTTOM_Y - 4}
          fill="#E9D5FF"
          fontSize="66"
          fontFamily="serif"
        >
          𝄞
        </text>
        <text x={80} y={TREBLE_TOP_Y + 30} fill="#BAE6FD" fontSize="22" fontWeight="bold">
          4
        </text>
        <text x={80} y={TREBLE_TOP_Y + 64} fill="#BAE6FD" fontSize="22" fontWeight="bold">
          4
        </text>

        {/* Enlarged Bass Clef & 4/4 Time Signature */}
        <text
          x={36}
          y={BASS_TOP_Y + 58}
          fill="#BAE6FD"
          fontSize="56"
          fontFamily="serif"
        >
          𝄢
        </text>
        <text x={80} y={BASS_TOP_Y + 30} fill="#BAE6FD" fontSize="22" fontWeight="bold">
          4
        </text>
        <text x={80} y={BASS_TOP_Y + 64} fill="#BAE6FD" fontSize="22" fontWeight="bold">
          4
        </text>

        {/* 5 Treble Staff Lines */}
        {[0, 1, 2, 3, 4].map((lineIdx) => {
          const y = TREBLE_TOP_Y + lineIdx * (STEP_PX * 2);
          return (
            <line
              key={`tr-${lineIdx}`}
              x1={26}
              y1={y}
              x2={svgWidth - 20}
              y2={y}
              stroke="rgba(255,255,255,0.24)"
              strokeWidth={1.3}
            />
          );
        })}

        {/* 5 Bass Staff Lines */}
        {[0, 1, 2, 3, 4].map((lineIdx) => {
          const y = BASS_TOP_Y + lineIdx * (STEP_PX * 2);
          return (
            <line
              key={`ba-${lineIdx}`}
              x1={26}
              y1={y}
              x2={svgWidth - 20}
              y2={y}
              stroke="rgba(255,255,255,0.24)"
              strokeWidth={1.3}
            />
          );
        })}

        {/* Measure Barlines & Readable Numbers */}
        {barlineXs.map(({ x, measureNum }) => (
          <g key={`bar-${measureNum}`}>
            <line
              x1={x}
              y1={TREBLE_TOP_Y}
              x2={x}
              y2={BASS_BOTTOM_Y}
              stroke="rgba(255,255,255,0.2)"
              strokeWidth={1.3}
            />
            <text
              x={x + 6}
              y={TREBLE_TOP_Y - 14}
              fill="rgba(255,255,255,0.65)"
              fontSize="14"
              fontWeight="bold"
            >
              {measureNum}
            </text>
          </g>
        ))}

        {/* Enlarged Notes, Accidentals, Stems & Ledger Lines */}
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
          const stemUp = staff === 'treble' ? diatonic < 34 : diatonic < 22;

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
                  x1={x - 15}
                  y1={staff === 'treble' ? TREBLE_TOP_Y + 10 * STEP_PX : BASS_TOP_Y - 2 * STEP_PX}
                  x2={x + 15}
                  y2={staff === 'treble' ? TREBLE_TOP_Y + 10 * STEP_PX : BASS_TOP_Y - 2 * STEP_PX}
                  stroke="rgba(255,255,255,0.5)"
                  strokeWidth={1.6}
                />
              )}
              {needsHighLedger && (
                <line
                  x1={x - 15}
                  y1={TREBLE_TOP_Y - 2 * STEP_PX}
                  x2={x + 15}
                  y2={TREBLE_TOP_Y - 2 * STEP_PX}
                  stroke="rgba(255,255,255,0.5)"
                  strokeWidth={1.6}
                />
              )}
              {needsLowLedger && (
                <line
                  x1={x - 15}
                  y1={BASS_BOTTOM_Y + 2 * STEP_PX}
                  x2={x + 15}
                  y2={BASS_BOTTOM_Y + 2 * STEP_PX}
                  stroke="rgba(255,255,255,0.5)"
                  strokeWidth={1.6}
                />
              )}

              {sharp && (
                <text x={x - 22} y={y + 6} fill={fill} fontSize="18" fontWeight="bold">
                  #
                </text>
              )}

              {/* Enlarged Notehead */}
              <ellipse
                cx={x}
                cy={y}
                rx={10.5}
                ry={7.2}
                transform={`rotate(-18 ${x} ${y})`}
                fill={isOpenHead ? '#0F2642' : fill}
                stroke={isNow ? '#FFFFFF' : fill}
                strokeWidth={isNow ? 3 : 2.2}
              />

              {/* Proportional Stem */}
              <line
                x1={stemUp ? x + 9 : x - 9}
                y1={y}
                x2={stemUp ? x + 9 : x - 9}
                y2={stemUp ? y - 36 : y + 36}
                stroke={isNow ? '#FFFFFF' : fill}
                strokeWidth={2.2}
              />

              {isNow && (
                <circle
                  cx={x}
                  cy={y}
                  r={16}
                  fill="none"
                  stroke={fill}
                  strokeWidth={2.2}
                  opacity={0.8}
                />
              )}
            </g>
          );
        })}

        {/* Full-Height Moving Playhead */}
        <line
          data-testid="sheet-playhead"
          x1={playheadX}
          y1={16}
          x2={playheadX}
          y2={SVG_HEIGHT - 16}
          stroke="#F26B4F"
          strokeWidth={3}
        />
      </svg>
    </div>
  );
};
