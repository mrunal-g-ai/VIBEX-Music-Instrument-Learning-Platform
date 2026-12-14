/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Shared Interactive Piano Keyboard (C3–E5)
 *
 * Extracted from MinimalPianoPractice so Practice and Lessons share the exact
 * same key proportions, black/white key styling, finger badges, and bright
 * VIBEX highlights.
 */

import React from 'react';
import { PIANO_KEYBOARD_KEYS } from '../../data/pianoMinimalPracticeExercises';

const WHITE_KEYS = PIANO_KEYBOARD_KEYS.filter((k) => !k.isBlack);
const BLACK_KEYS = PIANO_KEYBOARD_KEYS.filter((k) => k.isBlack);
const WHITE_KEY_COUNT = WHITE_KEYS.length; // 17 (C3..E5)

export interface PianoKeyHighlight {
  rhFinger?: number;
  lhFinger?: number;
  isHeld?: boolean;
}

export interface SharedPianoKeyboardProps {
  /** Currently expected / active key(s) — glowing VIBEX cyan/blue */
  activeKeys: Map<string, PianoKeyHighlight>;
  /** All required keys for the current exercise/lesson — bright mint/lavender highlight */
  highlightedKeys?: Map<string, PianoKeyHighlight>;
  /** Optional passive finger badges (used by Practice) */
  exerciseKeyBadges?: Map<string, PianoKeyHighlight>;
  /** Key just tapped by the user */
  tappedKey?: string | null;
  /** Temporarily highlighted green on correct note */
  correctKey?: string | null;
  /** Temporarily highlighted red on confidently incorrect note */
  incorrectKey?: string | null;
  /** Handler when a white or black key is clicked */
  onKeyTap: (note: string) => void;
  containerTestId?: string;
}

export const SharedPianoKeyboard: React.FC<SharedPianoKeyboardProps> = ({
  activeKeys,
  highlightedKeys,
  exerciseKeyBadges,
  tappedKey = null,
  correctKey = null,
  incorrectKey = null,
  onKeyTap,
  containerTestId = 'piano-keyboard-container',
}) => {
  return (
    <div
      data-testid={containerTestId}
      className="w-full max-w-full min-w-0 overflow-x-auto pb-1"
    >
      <div className="relative min-w-[560px] sm:min-w-[680px] h-52 sm:h-60 rounded-2xl bg-[#110E2D] border border-white/18 p-2.5 shadow-inner">
        <div className="relative w-full h-full flex gap-[3px]">
          {/* White Keys */}
          {WHITE_KEYS.map((keySpec) => {
            const base = exerciseKeyBadges?.get(keySpec.note);
            const lessonHighlight = highlightedKeys?.get(keySpec.note);
            const active = activeKeys.get(keySpec.note);
            const isActive = Boolean(active);
            const isRequired = Boolean(lessonHighlight);
            const isInExercise = Boolean(base) || isRequired;
            const isTapped = tappedKey === keySpec.note;
            const isCorrect = correctKey === keySpec.note;
            const isIncorrect = incorrectKey === keySpec.note;

            const showRh = active?.rhFinger ?? lessonHighlight?.rhFinger ?? base?.rhFinger;
            const showLh = active?.lhFinger ?? lessonHighlight?.lhFinger ?? base?.lhFinger;

            return (
              <button
                key={keySpec.note}
                type="button"
                data-testid={`piano-key-${keySpec.note}`}
                data-active={isActive ? 'true' : 'false'}
                data-held={active?.isHeld ? 'true' : 'false'}
                data-in-exercise={isInExercise ? 'true' : 'false'}
                data-feedback={isCorrect ? 'correct' : isIncorrect ? 'incorrect' : undefined}
                aria-label={`Piano key ${keySpec.note}`}
                onClick={() => onKeyTap(keySpec.note)}
                className={`relative flex-1 h-full rounded-b-xl border flex flex-col items-center justify-end pb-2 transition-all cursor-pointer ${
                  isIncorrect
                    ? 'bg-[#EF4444] text-white border-[#FECACA] shadow-[0_0_22px_rgba(239,68,68,0.9)] z-20'
                    : isCorrect
                    ? 'bg-[#22C55E] text-white border-[#DCFCE7] shadow-[0_0_22px_rgba(34,197,94,0.9)] z-20'
                    : isActive
                    ? 'bg-[#0EA5E9] text-white border-[#BAE6FD] shadow-[0_0_20px_rgba(14,165,233,0.85)] z-10'
                    : isTapped
                    ? 'bg-[#DBEAFE] text-[#1E194D] border-[#93C5FD]'
                    : isRequired
                    ? 'bg-[#D8F5E0] hover:bg-[#C2EECE] text-[#1D4E34] border-[#78C681] shadow-[0_0_14px_rgba(120,198,129,0.5)]'
                    : 'bg-[#FFFDF9] hover:bg-[#F3F0FF] text-[#594EAD] border-[#D8D4EE]'
                }`}
              >
                {/* Finger Badges (RH / LH clearly distinguished) */}
                {(showLh !== undefined || showRh !== undefined) && (
                  <div className="flex flex-col items-center gap-0.5 mb-1.5">
                    {showRh !== undefined && (
                      <span
                        data-testid={`piano-finger-rh-${keySpec.note}`}
                        className={`px-1.5 py-0.5 rounded-full text-[9px] font-black leading-none ${
                          active?.rhFinger !== undefined
                            ? 'bg-white text-[#0369A1]'
                            : 'bg-[#F4607B] text-white'
                        }`}
                      >
                        R{showRh}
                      </span>
                    )}
                    {showLh !== undefined && (
                      <span
                        data-testid={`piano-finger-lh-${keySpec.note}`}
                        className={`px-1.5 py-0.5 rounded-full text-[9px] font-black leading-none ${
                          active?.lhFinger !== undefined
                            ? 'bg-[#F6D781] text-[#594EAD]'
                            : 'bg-[#594EAD] text-white'
                        }`}
                      >
                        L{showLh}
                      </span>
                    )}
                  </div>
                )}

                {/* Held indicator */}
                {active?.isHeld && (
                  <span className="mb-1 px-1 py-0.5 rounded bg-white/25 text-[8px] font-black uppercase tracking-wider text-white">
                    Hold
                  </span>
                )}

                {/* Key Label */}
                <span
                  className={`text-[10px] font-black ${
                    isActive
                      ? 'text-white'
                      : isRequired
                      ? 'text-[#1D4E34]'
                      : keySpec.note === 'C4'
                      ? 'text-[#F4607B]'
                      : 'text-[#594EAD]/80'
                  }`}
                >
                  {keySpec.note}
                </span>
              </button>
            );
          })}

          {/* Black Keys Overlay */}
          {BLACK_KEYS.map((keySpec) => {
            const leftPct = ((keySpec.whiteIndex + 0.68) / WHITE_KEY_COUNT) * 100;
            const widthPct = (0.62 / WHITE_KEY_COUNT) * 100;
            const base = exerciseKeyBadges?.get(keySpec.note);
            const lessonHighlight = highlightedKeys?.get(keySpec.note);
            const active = activeKeys.get(keySpec.note);
            const isActive = Boolean(active);
            const isRequired = Boolean(lessonHighlight);
            const isInExercise = Boolean(base) || isRequired;
            const isTapped = tappedKey === keySpec.note;
            const isCorrect = correctKey === keySpec.note;
            const isIncorrect = incorrectKey === keySpec.note;

            const showRh = active?.rhFinger ?? lessonHighlight?.rhFinger ?? base?.rhFinger;
            const showLh = active?.lhFinger ?? lessonHighlight?.lhFinger ?? base?.lhFinger;

            return (
              <button
                key={keySpec.note}
                type="button"
                data-testid={`piano-key-${keySpec.note}`}
                data-active={isActive ? 'true' : 'false'}
                data-in-exercise={isInExercise ? 'true' : 'false'}
                data-feedback={isCorrect ? 'correct' : isIncorrect ? 'incorrect' : undefined}
                aria-label={`Piano key ${keySpec.note}`}
                onClick={() => onKeyTap(keySpec.note)}
                style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                className={`absolute top-0 h-[58%] rounded-b-lg border border-[#3E376E] z-20 flex flex-col items-center justify-end gap-0.5 pb-1.5 shadow-md transition-colors cursor-pointer ${
                  isIncorrect
                    ? 'bg-[#EF4444] text-white border-[#FECACA]'
                    : isCorrect
                    ? 'bg-[#22C55E] text-white border-[#DCFCE7]'
                    : isActive || isTapped
                    ? 'bg-[#0EA5E9] text-white border-[#BAE6FD]'
                    : isRequired
                    ? 'bg-[#78C681] text-[#110E2D] border-[#D8F5E0]'
                    : 'bg-gradient-to-b from-[#2B2552] to-[#13102B] text-white/60 hover:from-[#3A326E]'
                }`}
              >
                {(showLh !== undefined || showRh !== undefined) && (
                  <div className="flex flex-col items-center gap-0.5 mb-0.5">
                    {showRh !== undefined && (
                      <span
                        data-testid={`piano-finger-rh-${keySpec.note}`}
                        className={`px-1 py-0.5 rounded-full text-[8px] font-black leading-none ${
                          active?.rhFinger !== undefined
                            ? 'bg-white text-[#0369A1]'
                            : 'bg-[#F4607B] text-white'
                        }`}
                      >
                        R{showRh}
                      </span>
                    )}
                    {showLh !== undefined && (
                      <span
                        data-testid={`piano-finger-lh-${keySpec.note}`}
                        className={`px-1 py-0.5 rounded-full text-[8px] font-black leading-none ${
                          active?.lhFinger !== undefined
                            ? 'bg-[#F6D781] text-[#594EAD]'
                            : 'bg-[#594EAD] text-white'
                        }`}
                      >
                        L{showLh}
                      </span>
                    )}
                  </div>
                )}
                <span className="text-[8px] font-bold">{keySpec.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
