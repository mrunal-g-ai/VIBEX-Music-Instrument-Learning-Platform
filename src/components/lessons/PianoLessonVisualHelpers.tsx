/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Minimal Synchronised Musical Staff for Piano Kingdom (Lessons 1–100)
 * Renders a crisp, clean white notation card with Treble, Bass, or Grand clef,
 * accurate noteheads & note names, and active-note highlighting synced with the keyboard.
 */

import React from 'react';
import { PianoBeginnerLesson, PianoKeyNoteStep } from '../../data/pianoBeginnerLessons';

interface PianoLessonVisualHelpersProps {
  lesson: PianoBeginnerLesson;
  activePitch: string | null;
  activeDisplayPitch?: string | null;
  activeSequence?: PianoKeyNoteStep[];
  activeStepIndex?: number;
  activeBeat?: number;
  activeHand: 'RH' | 'LH' | 'BOTH';
  practicalDone?: boolean;
}

const DIATONIC_ORDER: Record<string, number> = {
  C: 0,
  D: 1,
  E: 2,
  F: 3,
  G: 4,
  A: 5,
  B: 6,
};

function parsePitchInfo(pitch: string, displayPitch?: string): {
  letter: string;
  octave: number;
  accidental: '' | '♯' | '♭';
  diatonicIndex: number;
} {
  const source = displayPitch && /^[A-G][#♯b♭]?\d/.test(displayPitch) ? displayPitch : pitch;
  const m = source.match(/^([A-G])([#♯b♭]?)(\d)/);
  if (!m) {
    return { letter: 'C', octave: 4, accidental: '', diatonicIndex: 28 };
  }
  const letter = m[1];
  const rawAcc = m[2];
  const octave = parseInt(m[3], 10);
  const accidental: '' | '♯' | '♭' =
    rawAcc === '#' || rawAcc === '♯' ? '♯' : rawAcc === 'b' || rawAcc === '♭' ? '♭' : '';
  const diatonicIndex = octave * 7 + (DIATONIC_ORDER[letter] ?? 0);
  return { letter, octave, accidental, diatonicIndex };
}

const TREBLE_E4_DIATONIC = 4 * 7 + 2; // 30
const BASS_G2_DIATONIC = 2 * 7 + 4; // 18
const STEP_PX = 6;

function getTrebleY(diatonicIndex: number, baseY: number): number {
  return baseY - (diatonicIndex - TREBLE_E4_DIATONIC) * STEP_PX;
}

function getBassY(diatonicIndex: number, baseY: number): number {
  return baseY - (diatonicIndex - BASS_G2_DIATONIC) * STEP_PX;
}

export const PianoLessonVisualHelpers: React.FC<PianoLessonVisualHelpersProps> = ({
  lesson,
  activePitch,
  activeDisplayPitch,
  activeSequence = [],
  activeStepIndex = 0,
  activeHand,
}) => {
  const clef: 'treble' | 'bass' | 'grand' =
    lesson.staffClef ||
    (lesson.visualFocus === 'grand_staff'
      ? 'grand'
      : lesson.visualFocus === 'staff_bass'
      ? 'bass'
      : lesson.visualFocus === 'staff_treble'
      ? 'treble'
      : activeHand === 'BOTH'
      ? 'grand'
      : activeHand === 'LH'
      ? 'bass'
      : 'treble');

  const isGrand = clef === 'grand';
  const isBassOnly = clef === 'bass';

  const windowSize = 6;
  const startIdx = Math.max(
    0,
    Math.min(
      Math.max(0, activeSequence.length - windowSize),
      Math.floor(activeStepIndex / windowSize) * windowSize
    )
  );
  const visibleSteps = activeSequence.slice(startIdx, startIdx + windowSize);

  const trebleBaseY = 66; // E4 bottom line
  const bassBaseY = isGrand ? 152 : 66; // G2 bottom line
  const viewHeight = isGrand ? 186 : 108;
  const noteCount = Math.max(1, visibleSteps.length);
  const spacing = noteCount <= 4 ? 64 : noteCount === 5 ? 56 : 50;
  const firstNoteX = 96;

  return (
    <div
      data-testid="piano-visual-staff"
      className="w-full max-w-[540px] mx-auto rounded-[24px] bg-white border border-[#E9D8F4] px-5 sm:px-8 py-3.5 shadow-[0_10px_28px_rgba(105,2,7,0.07)] flex items-center justify-center"
    >
      <svg
        viewBox={`0 0 420 ${viewHeight}`}
        className={`w-full ${isGrand ? 'h-[156px] sm:h-[176px]' : 'h-[96px] sm:h-[112px]'}`}
        aria-label={`${clef} musical staff`}
      >
        {/* Grand staff brace line */}
        {isGrand && (
          <line x1="22" y1="18" x2="22" y2={bassBaseY} stroke="#690207" strokeWidth="2.8" />
        )}

        {/* Treble staff 5 lines */}
        {!isBassOnly && (
          <g>
            {[0, 1, 2, 3, 4].map((lineIdx) => {
              const y = trebleBaseY - lineIdx * 12;
              return (
                <line
                  key={`t-${lineIdx}`}
                  x1="24"
                  y1={y}
                  x2="402"
                  y2={y}
                  stroke="#9D7CB8"
                  strokeWidth="1.4"
                />
              );
            })}
            <text x="28" y="61" fill="#690207" fontSize="50" fontWeight="bold">
              𝄞
            </text>
          </g>
        )}

        {/* Bass staff 5 lines */}
        {(isGrand || isBassOnly) && (
          <g>
            {[0, 1, 2, 3, 4].map((lineIdx) => {
              const y = bassBaseY - lineIdx * 12;
              return (
                <line
                  key={`b-${lineIdx}`}
                  x1="24"
                  y1={y}
                  x2="402"
                  y2={y}
                  stroke="#9D7CB8"
                  strokeWidth="1.4"
                />
              );
            })}
            <text x="30" y={bassBaseY - 14} fill="#594EAD" fontSize="36" fontWeight="bold">
              𝄢
            </text>
          </g>
        )}

        {/* Synchronised noteheads & note names */}
        {visibleSteps.map((st, localIdx) => {
          const globalIdx = startIdx + localIdx;
          const isCurrent =
            globalIdx === activeStepIndex ||
            (activePitch !== null && st.pitch === activePitch && globalIdx === activeStepIndex);
          const cx = firstNoteX + localIdx * spacing;
          const pitchesToDraw =
            st.chordNotes && st.chordNotes.length > 0 ? st.chordNotes.slice(0, 3) : [st.pitch];

          return (
            <g key={`st-${globalIdx}`}>
              {pitchesToDraw.map((p, pIdx) => {
                const info = parsePitchInfo(
                  p,
                  pIdx === 0
                    ? isCurrent && activeDisplayPitch
                      ? activeDisplayPitch
                      : st.displayPitch
                    : undefined
                );
                const useBass =
                  isBassOnly ||
                  (isGrand &&
                    (st.chordHands?.[pIdx] === 'LH' ||
                      (st.chordHands === undefined && (st.hand === 'LH' || info.diatonicIndex < 28))));
                const rawY = useBass
                  ? getBassY(info.diatonicIndex, bassBaseY)
                  : getTrebleY(info.diatonicIndex, trebleBaseY);
                const cy = Math.max(12, Math.min(viewHeight - 22, rawY));

                const needsMiddleCLedger = info.diatonicIndex === 28;
                const needsLowLedger = !useBass && info.diatonicIndex <= 28;
                const needsHighLedger = useBass && info.diatonicIndex >= 28;

                return (
                  <g key={`${globalIdx}-${p}-${pIdx}`}>
                    {(needsMiddleCLedger || needsLowLedger || needsHighLedger) && (
                      <line
                        x1={cx - 14}
                        y1={cy}
                        x2={cx + 14}
                        y2={cy}
                        stroke={isCurrent ? '#0EA5E9' : '#690207'}
                        strokeWidth="2"
                      />
                    )}
                    {info.accidental && (
                      <text
                        x={cx - 17}
                        y={cy + 4}
                        fill={isCurrent ? '#0EA5E9' : '#690207'}
                        fontSize="14"
                        fontWeight="900"
                      >
                        {info.accidental}
                      </text>
                    )}
                    <ellipse
                      cx={cx}
                      cy={cy}
                      rx="8.2"
                      ry="6"
                      fill={isCurrent ? '#0EA5E9' : '#580F18'}
                      stroke={isCurrent ? '#BAE6FD' : 'none'}
                      strokeWidth={isCurrent ? '2.2' : '0'}
                    />
                  </g>
                );
              })}
              <text
                x={cx}
                y={viewHeight - 4}
                textAnchor="middle"
                fill={isCurrent ? '#0284C7' : '#24133D'}
                fontSize="13"
                fontWeight="900"
              >
                {(st.displayPitch || st.pitch).replace(/\d/g, '')}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};
