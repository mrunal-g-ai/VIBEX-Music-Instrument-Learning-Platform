/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Shared Interactive Piano Keyboard (C3–E5)
 *
 * Pastel colourful keyboard design shared across Piano Lessons (1–100),
 * Piano Practice, and any view rendering SharedPianoKeyboard:
 * - C: pastel pink · D: soft peach · E: warm cream/yellow · F: soft mint
 * - G: pastel blue · A: soft lavender · B: light violet
 * - Black keys: deep indigo with crisp white note labels
 * - Active keys: luminous glowing border & brighter pastel surface (labels always readable)
 * - Completed keys: subtle completed indicator without obscuring note labels
 */

import React from 'react';
import { PIANO_KEYBOARD_KEYS } from '../../data/pianoMinimalPracticeExercises';

const WHITE_KEYS = PIANO_KEYBOARD_KEYS.filter((k) => !k.isBlack);
const BLACK_KEYS = PIANO_KEYBOARD_KEYS.filter((k) => k.isBlack);
const WHITE_KEY_COUNT = WHITE_KEYS.length; // 17 (C3..E5)

export interface PastelKeyTheme {
  name: string;
  baseBg: string;
  baseBorder: string;
  activeBg: string;
  activeBorder: string;
  activeGlow: string;
  labelColor: string;
}

export const PIANO_PASTEL_KEY_COLORS: Record<'C' | 'D' | 'E' | 'F' | 'G' | 'A' | 'B', PastelKeyTheme> = {
  C: {
    name: 'pastel-pink',
    baseBg: 'linear-gradient(180deg, #FFF0F5 0%, #FFD6E5 100%)',
    baseBorder: '#F7B7CE',
    activeBg: 'linear-gradient(180deg, #FFD4E6 0%, #FF9DC4 100%)',
    activeBorder: '#F472B6',
    activeGlow: '0 0 20px rgba(244, 114, 182, 0.85), inset 0 0 10px rgba(255, 255, 255, 0.75)',
    labelColor: '#24133D',
  },
  D: {
    name: 'soft-peach',
    baseBg: 'linear-gradient(180deg, #FFF4EC 0%, #FFDEC8 100%)',
    baseBorder: '#F8C19A',
    activeBg: 'linear-gradient(180deg, #FFE0C8 0%, #FFB07C 100%)',
    activeBorder: '#FB923C',
    activeGlow: '0 0 20px rgba(251, 146, 60, 0.82), inset 0 0 10px rgba(255, 255, 255, 0.75)',
    labelColor: '#24133D',
  },
  E: {
    name: 'warm-cream-yellow',
    baseBg: 'linear-gradient(180deg, #FFFBE8 0%, #FFF0B8 100%)',
    baseBorder: '#F3D67B',
    activeBg: 'linear-gradient(180deg, #FFF3BD 0%, #FDE047 100%)',
    activeBorder: '#EAB308',
    activeGlow: '0 0 20px rgba(250, 204, 21, 0.82), inset 0 0 10px rgba(255, 255, 255, 0.75)',
    labelColor: '#24133D',
  },
  F: {
    name: 'soft-mint',
    baseBg: 'linear-gradient(180deg, #EBFFF5 0%, #C6F6E2 100%)',
    baseBorder: '#8BE2BE',
    activeBg: 'linear-gradient(180deg, #C4FCE5 0%, #6EE7B7 100%)',
    activeBorder: '#10B981',
    activeGlow: '0 0 20px rgba(52, 211, 153, 0.88), inset 0 0 10px rgba(255, 255, 255, 0.75)',
    labelColor: '#172E28',
  },
  G: {
    name: 'pastel-blue',
    baseBg: 'linear-gradient(180deg, #EEF7FF 0%, #C8E6FF 100%)',
    baseBorder: '#8EC6FA',
    activeBg: 'linear-gradient(180deg, #C7E8FF 0%, #7CC7FF 100%)',
    activeBorder: '#0EA5E9',
    activeGlow: '0 0 20px rgba(56, 189, 248, 0.88), inset 0 0 10px rgba(255, 255, 255, 0.75)',
    labelColor: '#152442',
  },
  A: {
    name: 'soft-lavender',
    baseBg: 'linear-gradient(180deg, #F4EEFF 0%, #DFD0FF 100%)',
    baseBorder: '#BEA4FA',
    activeBg: 'linear-gradient(180deg, #E2D2FF 0%, #B894FF 100%)',
    activeBorder: '#8B5CF6',
    activeGlow: '0 0 20px rgba(167, 139, 250, 0.88), inset 0 0 10px rgba(255, 255, 255, 0.75)',
    labelColor: '#231645',
  },
  B: {
    name: 'light-violet',
    baseBg: 'linear-gradient(180deg, #F8ECFF 0%, #E7C9FF 100%)',
    baseBorder: '#CF9DF8',
    activeBg: 'linear-gradient(180deg, #EBD0FF 0%, #CC8BFF 100%)',
    activeBorder: '#A855F7',
    activeGlow: '0 0 20px rgba(192, 132, 252, 0.88), inset 0 0 10px rgba(255, 255, 255, 0.75)',
    labelColor: '#2A1445',
  },
};

export function getWhiteKeyPastelTheme(note: string): PastelKeyTheme {
  const letter = note.charAt(0).toUpperCase() as keyof typeof PIANO_PASTEL_KEY_COLORS;
  return PIANO_PASTEL_KEY_COLORS[letter] || PIANO_PASTEL_KEY_COLORS.C;
}

export interface PianoKeyHighlight {
  rhFinger?: number;
  lhFinger?: number;
  isHeld?: boolean;
}

export interface SharedPianoKeyboardProps {
  /** Currently expected / active key(s) — luminous glowing border & brighter pastel surface */
  activeKeys: Map<string, PianoKeyHighlight>;
  /** All required keys for the current exercise/lesson */
  highlightedKeys?: Map<string, PianoKeyHighlight>;
  /** Optional completed note pitches for subtle completed indicator */
  completedKeys?: Set<string>;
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
  completedKeys,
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
      <div className="relative min-w-[560px] sm:min-w-[680px] h-52 sm:h-60 rounded-2xl bg-[#161036] border-2 border-[#2D215E] p-2.5 shadow-[0_12px_28px_rgba(22,16,54,0.32)]">
        <div className="relative w-full h-full flex gap-[3px]">
          {/* White Keys — Pastel Rainbow Palette consistent across every octave */}
          {WHITE_KEYS.map((keySpec) => {
            const theme = getWhiteKeyPastelTheme(keySpec.note);
            const base = exerciseKeyBadges?.get(keySpec.note);
            const lessonHighlight = highlightedKeys?.get(keySpec.note);
            const active = activeKeys.get(keySpec.note);
            const isActive = Boolean(active);
            const isRequired = Boolean(lessonHighlight);
            const isCompleted = Boolean(completedKeys?.has(keySpec.note)) && !isActive;
            const isInExercise = Boolean(base) || isRequired;
            const isTapped = tappedKey === keySpec.note;
            const isCorrect = correctKey === keySpec.note;
            const isIncorrect = incorrectKey === keySpec.note;

            const showRh = active?.rhFinger ?? lessonHighlight?.rhFinger ?? base?.rhFinger;
            const showLh = active?.lhFinger ?? lessonHighlight?.lhFinger ?? base?.lhFinger;

            let background = theme.baseBg;
            let borderColor = theme.baseBorder;
            let boxShadow: string | undefined = isRequired
              ? 'inset 0 -3px 0 rgba(89, 78, 173, 0.18)'
              : 'inset 0 -2px 0 rgba(22, 16, 54, 0.08)';
            let labelColor = theme.labelColor;

            if (isIncorrect) {
              background = 'linear-gradient(180deg, #FECACA 0%, #F87171 100%)';
              borderColor = '#EF4444';
              boxShadow = '0 0 22px rgba(239, 68, 68, 0.85)';
              labelColor = '#450A0A';
            } else if (isCorrect) {
              background = 'linear-gradient(180deg, #BBF7D0 0%, #4ADE80 100%)';
              borderColor = '#16A34A';
              boxShadow = '0 0 22px rgba(34, 197, 94, 0.85)';
              labelColor = '#052E16';
            } else if (isActive) {
              background = theme.activeBg;
              borderColor = theme.activeBorder;
              boxShadow = theme.activeGlow;
              labelColor = '#150B2E';
            } else if (isTapped) {
              background = theme.activeBg;
              borderColor = theme.activeBorder;
              boxShadow = '0 0 14px rgba(163, 130, 249, 0.55)';
            } else if (isCompleted) {
              boxShadow = 'inset 0 0 0 2px rgba(34, 197, 94, 0.45)';
            }

            return (
              <button
                key={keySpec.note}
                type="button"
                data-testid={`piano-key-${keySpec.note}`}
                data-key-color={theme.name}
                data-active={isActive ? 'true' : 'false'}
                data-completed={isCompleted ? 'true' : 'false'}
                data-held={active?.isHeld ? 'true' : 'false'}
                data-in-exercise={isInExercise ? 'true' : 'false'}
                data-feedback={isCorrect ? 'correct' : isIncorrect ? 'incorrect' : undefined}
                aria-label={`Piano key ${keySpec.note}`}
                onClick={() => onKeyTap(keySpec.note)}
                style={{
                  background,
                  borderColor,
                  boxShadow,
                  color: labelColor,
                }}
                className={`relative flex-1 h-full rounded-t-[6px] rounded-b-xl border-2 flex flex-col items-center justify-end pb-2 transition-all cursor-pointer ${
                  isIncorrect || isCorrect
                    ? 'z-20'
                    : isActive
                    ? 'z-10 -translate-y-[1px] ring-2 ring-white/85'
                    : 'hover:brightness-[1.03]'
                }`}
              >
                {/* Subtle Completed Indicator */}
                {isCompleted && (
                  <span
                    data-testid={`piano-completed-${keySpec.note}`}
                    aria-hidden="true"
                    className="mb-1 w-2 h-2 rounded-full bg-[#22C55E] ring-2 ring-white/90"
                  />
                )}

                {/* Finger Badges (RH / LH clearly distinguished) */}
                {(showLh !== undefined || showRh !== undefined) && (
                  <div className="flex flex-col items-center gap-0.5 mb-1.5">
                    {showRh !== undefined && (
                      <span
                        data-testid={`piano-finger-rh-${keySpec.note}`}
                        className={`px-1.5 py-0.5 rounded-full text-[9px] font-black leading-none shadow-sm ${
                          active?.rhFinger !== undefined
                            ? 'bg-[#1E104E] text-white ring-1 ring-white/80'
                            : 'bg-[#E11D48] text-white'
                        }`}
                      >
                        R{showRh}
                      </span>
                    )}
                    {showLh !== undefined && (
                      <span
                        data-testid={`piano-finger-lh-${keySpec.note}`}
                        className={`px-1.5 py-0.5 rounded-full text-[9px] font-black leading-none shadow-sm ${
                          active?.lhFinger !== undefined
                            ? 'bg-[#594EAD] text-white ring-1 ring-white/80'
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
                  <span className="mb-1 px-1 py-0.5 rounded bg-[#1E104E]/80 text-[8px] font-black uppercase tracking-wider text-white">
                    Hold
                  </span>
                )}

                {/* Key Label — Always Crisp & Readable */}
                <span
                  style={{ color: labelColor }}
                  className="text-[10px] sm:text-[11px] font-black tracking-tight"
                >
                  {keySpec.note}
                </span>
              </button>
            );
          })}

          {/* Black Keys Overlay — Deep Indigo with Crisp White Labels */}
          {BLACK_KEYS.map((keySpec) => {
            const leftPct = ((keySpec.whiteIndex + 0.68) / WHITE_KEY_COUNT) * 100;
            const widthPct = (0.62 / WHITE_KEY_COUNT) * 100;
            const base = exerciseKeyBadges?.get(keySpec.note);
            const lessonHighlight = highlightedKeys?.get(keySpec.note);
            const active = activeKeys.get(keySpec.note);
            const isActive = Boolean(active);
            const isRequired = Boolean(lessonHighlight);
            const isCompleted = Boolean(completedKeys?.has(keySpec.note)) && !isActive;
            const isInExercise = Boolean(base) || isRequired;
            const isTapped = tappedKey === keySpec.note;
            const isCorrect = correctKey === keySpec.note;
            const isIncorrect = incorrectKey === keySpec.note;

            const showRh = active?.rhFinger ?? lessonHighlight?.rhFinger ?? base?.rhFinger;
            const showLh = active?.lhFinger ?? lessonHighlight?.lhFinger ?? base?.lhFinger;

            let background = 'linear-gradient(180deg, #2C215C 0%, #1B1342 62%, #110B2B 100%)';
            let borderColor = '#3E317A';
            let boxShadow = '0 6px 12px rgba(11, 7, 30, 0.55)';

            if (isIncorrect) {
              background = 'linear-gradient(180deg, #F87171 0%, #DC2626 100%)';
              borderColor = '#FECACA';
              boxShadow = '0 0 18px rgba(239, 68, 68, 0.9)';
            } else if (isCorrect) {
              background = 'linear-gradient(180deg, #4ADE80 0%, #16A34A 100%)';
              borderColor = '#DCFCE7';
              boxShadow = '0 0 18px rgba(34, 197, 94, 0.9)';
            } else if (isActive || isTapped) {
              background = 'linear-gradient(180deg, #6366F1 0%, #3730A3 100%)';
              borderColor = '#E0E7FF';
              boxShadow = '0 0 18px rgba(129, 140, 248, 0.95)';
            } else if (isCompleted) {
              borderColor = '#4ADE80';
              boxShadow = '0 0 10px rgba(74, 222, 128, 0.45)';
            } else if (isRequired) {
              borderColor = '#A382F9';
            }

            return (
              <button
                key={keySpec.note}
                type="button"
                data-testid={`piano-key-${keySpec.note}`}
                data-key-color="deep-indigo"
                data-active={isActive ? 'true' : 'false'}
                data-completed={isCompleted ? 'true' : 'false'}
                data-in-exercise={isInExercise ? 'true' : 'false'}
                data-feedback={isCorrect ? 'correct' : isIncorrect ? 'incorrect' : undefined}
                aria-label={`Piano key ${keySpec.note}`}
                onClick={() => onKeyTap(keySpec.note)}
                style={{
                  left: `${leftPct}%`,
                  width: `${widthPct}%`,
                  background,
                  borderColor,
                  boxShadow,
                }}
                className="absolute top-0 h-[58%] rounded-b-lg border z-20 flex flex-col items-center justify-end gap-0.5 pb-1.5 text-white transition-all cursor-pointer hover:brightness-110"
              >
                {(showLh !== undefined || showRh !== undefined) && (
                  <div className="flex flex-col items-center gap-0.5 mb-0.5">
                    {showRh !== undefined && (
                      <span
                        data-testid={`piano-finger-rh-${keySpec.note}`}
                        className={`px-1 py-0.5 rounded-full text-[8px] font-black leading-none ${
                          active?.rhFinger !== undefined
                            ? 'bg-white text-[#1E104E]'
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
                            ? 'bg-[#F6D781] text-[#1E104E]'
                            : 'bg-[#A382F9] text-white'
                        }`}
                      >
                        L{showLh}
                      </span>
                    )}
                  </div>
                )}
                <span className="text-[8px] sm:text-[9px] font-extrabold text-white tracking-tight">
                  {keySpec.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
