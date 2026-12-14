/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Compact Lesson-Focused Visual Demonstrations for the 10-Lesson Beginner Piano Course.
 * Zero quizzes, zero clutter — concise visual anchors paired directly with SharedPianoKeyboard.
 */

import React from 'react';
import { PianoBeginnerLesson } from '../../data/pianoBeginnerLessons';

interface PianoLessonVisualHelpersProps {
  lesson: PianoBeginnerLesson;
  activePitch: string | null;
  activeBeat: number;
  activeHand: 'RH' | 'LH' | 'BOTH';
}

const STAFF_NOTES: Array<{ pitch: string; label: string; cy: number; hasLedger?: boolean }> = [
  { pitch: 'C4', label: 'Middle C', cy: 76, hasLedger: true },
  { pitch: 'D4', label: 'D4', cy: 69 },
  { pitch: 'E4', label: 'E4', cy: 62 },
  { pitch: 'F4', label: 'F4', cy: 55 },
  { pitch: 'G4', label: 'G4', cy: 48 },
];

export const PianoLessonVisualHelpers: React.FC<PianoLessonVisualHelpersProps> = ({
  lesson,
  activePitch,
  activeBeat,
  activeHand,
}) => {
  if (lesson.visualFocus === 'black_key_groups') {
    return (
      <div
        data-testid="piano-visual-black-groups"
        className="flex flex-wrap items-center justify-center gap-3 px-2"
      >
        <div className="flex items-center gap-2 rounded-2xl bg-[#1A1044]/85 border border-[#A48BFF]/35 px-3 py-1.5">
          <div className="flex items-end gap-0.5 h-8 bg-[#120A30] px-1.5 pt-1 rounded-lg">
            <span className="w-3.5 h-7 rounded-b bg-[#F6D781] text-[#1E104E] text-[9px] font-black flex items-end justify-center pb-0.5">
              C
            </span>
            <span className="w-2.5 h-4 -mt-3 rounded-b bg-[#0B061D] border border-white/25" />
            <span className="w-3.5 h-7 rounded-b bg-white/90" />
            <span className="w-2.5 h-4 -mt-3 rounded-b bg-[#0B061D] border border-white/25" />
            <span className="w-3.5 h-7 rounded-b bg-white/90" />
          </div>
          <span className="text-[11px] font-extrabold text-[#FEF08A]">
            2 Black Keys → Left White Key = C
          </span>
        </div>

        <div className="flex items-center gap-2 rounded-2xl bg-[#1A1044]/85 border border-[#A48BFF]/35 px-3 py-1.5">
          <div className="flex items-end gap-0.5 h-8 bg-[#120A30] px-1.5 pt-1 rounded-lg">
            <span className="w-3.5 h-7 rounded-b bg-[#38BDF8] text-[#082F49] text-[9px] font-black flex items-end justify-center pb-0.5">
              F
            </span>
            <span className="w-2.5 h-4 -mt-3 rounded-b bg-[#0B061D] border border-white/25" />
            <span className="w-3.5 h-7 rounded-b bg-white/90" />
            <span className="w-2.5 h-4 -mt-3 rounded-b bg-[#0B061D] border border-white/25" />
            <span className="w-3.5 h-7 rounded-b bg-white/90" />
            <span className="w-2.5 h-4 -mt-3 rounded-b bg-[#0B061D] border border-white/25" />
            <span className="w-3.5 h-7 rounded-b bg-white/90" />
          </div>
          <span className="text-[11px] font-extrabold text-[#BAE6FD]">
            3 Black Keys → Left White Key = F
          </span>
        </div>
      </div>
    );
  }

  if (lesson.visualFocus === 'octaves') {
    return (
      <div
        data-testid="piano-visual-octaves"
        className="flex flex-wrap items-center justify-center gap-2 text-xs font-black"
      >
        {[
          { pitch: 'C3', label: 'Low C (C3)' },
          { pitch: 'C4', label: 'Middle C (C4)' },
          { pitch: 'C5', label: 'High C (C5)' },
        ].map((item, idx) => (
          <React.Fragment key={item.pitch}>
            {idx > 0 && <span className="text-purple-300/60">···</span>}
            <span
              className={`px-3 py-1 rounded-full border transition-all ${
                activePitch === item.pitch
                  ? 'bg-[#0EA5E9] text-white border-white shadow-[0_0_14px_rgba(14,165,233,0.7)]'
                  : 'bg-white/10 text-purple-100 border-white/20'
              }`}
            >
              {item.label}
            </span>
          </React.Fragment>
        ))}
      </div>
    );
  }

  if (lesson.visualFocus === 'finger_numbers') {
    return (
      <div
        data-testid="piano-visual-fingers"
        className="flex flex-wrap items-center justify-center gap-1.5 text-[11px] font-extrabold"
      >
        {[
          { num: 1, name: 'Thumb' },
          { num: 2, name: 'Index' },
          { num: 3, name: 'Middle' },
          { num: 4, name: 'Ring' },
          { num: 5, name: 'Pinky' },
        ].map((f) => (
          <span
            key={f.num}
            className="px-2.5 py-1 rounded-full bg-white/12 border border-white/25 text-white"
          >
            <span className="text-[#F6D781]">{f.num}</span> {f.name}
          </span>
        ))}
      </div>
    );
  }

  if (lesson.visualFocus === 'note_values') {
    return (
      <div
        data-testid="piano-visual-rhythm"
        className="flex flex-wrap items-center justify-center gap-2 text-xs font-black"
      >
        <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/20 text-purple-100">
          Whole = 4 beats
        </span>
        <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/20 text-purple-100">
          Half = 2 beats
        </span>
        <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/20 text-purple-100">
          Quarter = 1 beat
        </span>
        <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#1A1044] border border-[#F6D781]/50">
          {[1, 2, 3, 4].map((b) => (
            <span
              key={b}
              className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-black transition-all ${
                activeBeat === b
                  ? 'bg-[#F6D781] text-[#1E104E] scale-110'
                  : 'bg-white/10 text-purple-200'
              }`}
            >
              {b}
            </span>
          ))}
        </div>
      </div>
    );
  }

  if (lesson.visualFocus === 'staff_clef') {
    return (
      <div
        data-testid="piano-visual-staff"
        className="w-full max-w-md mx-auto rounded-2xl bg-[#180E42]/90 border border-[#C4B5FD]/40 px-4 py-2 flex items-center justify-between gap-3"
      >
        <svg viewBox="0 0 260 124" className="w-56 sm:w-64 h-24 shrink-0" aria-label="Treble and Bass mini staff">
          {/* Treble Staff (5 lines) */}
          {[20, 34, 48, 62].map((y) => (
            <line key={y} x1="22" y1={y} x2="248" y2={y} stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" />
          ))}
          <line x1="22" y1="6" x2="248" y2="6" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" />
          <text x="24" y="54" fill="#F6D781" fontSize="34" fontWeight="bold">
            𝄞
          </text>

          {/* Bass Staff hint line */}
          {[94, 108].map((y) => (
            <line key={y} x1="22" y1={y} x2="248" y2={y} stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" />
          ))}
          <text x="26" y="112" fill="#93C5FD" fontSize="22" fontWeight="bold">
            𝄢
          </text>

          {/* C4 – G4 notes on staff */}
          {STAFF_NOTES.map((sn, idx) => {
            const cx = 82 + idx * 36;
            const isCur = activePitch === sn.pitch;
            return (
              <g key={sn.pitch}>
                {sn.hasLedger && (
                  <line
                    x1={cx - 12}
                    y1={sn.cy}
                    x2={cx + 12}
                    y2={sn.cy}
                    stroke={isCur ? '#F6D781' : 'rgba(255,255,255,0.75)'}
                    strokeWidth="2"
                  />
                )}
                <ellipse
                  cx={cx}
                  cy={sn.cy}
                  rx="7"
                  ry="5"
                  fill={isCur ? '#0EA5E9' : '#FFFFFF'}
                  stroke={isCur ? '#FEF08A' : '#A78BFA'}
                  strokeWidth={isCur ? '2.2' : '1.4'}
                />
                <text
                  x={cx}
                  y="90"
                  textAnchor="middle"
                  fill={isCur ? '#FEF08A' : '#DDD6FE'}
                  fontSize="9"
                  fontWeight="800"
                >
                  {sn.pitch.replace('4', '')}
                </text>
              </g>
            );
          })}
        </svg>
        <div className="text-[11px] font-bold text-purple-100 leading-snug">
          <div>
            <span className="text-[#F6D781]">𝄞 Treble:</span> Right Hand
          </div>
          <div className="mt-1">
            <span className="text-[#93C5FD]">𝄢 Bass:</span> Left Hand
          </div>
          <div className="mt-1 text-[10px] text-purple-200">
            Middle C bridges both clefs
          </div>
        </div>
      </div>
    );
  }

  if (lesson.visualFocus === 'c_major_scale') {
    return (
      <div
        data-testid="piano-visual-scale-formula"
        className="flex flex-wrap items-center justify-center gap-1.5 text-[11px] font-black"
      >
        <span className="px-3 py-1 rounded-full bg-[#1A1044]/85 border border-[#C4B5FD]/40 text-[#FEF08A]">
          W – W – H – W – W – W – H
        </span>
        <span className="px-3 py-1 rounded-full bg-white/12 border border-white/25 text-white">
          {activeHand === 'LH'
            ? 'LH: 5–4–3–2–1 · cross 3–2–1'
            : 'RH: 1–2–3 · thumb under 1–2–3–4–5'}
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'first_chords') {
    return (
      <div
        data-testid="piano-visual-chords"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-2.5 py-1 rounded-full bg-[#F6D781]/20 border border-[#F6D781]/60 text-[#FEF08A]">
          C Major: C–E–G
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#38BDF8]/20 border border-[#38BDF8]/60 text-[#BAE6FD]">
          F Major: F–A–C
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#F4607B]/20 border border-[#F4607B]/60 text-[#FECDD3]">
          G Major: G–B–D
        </span>
        <span className="px-2.5 py-1 rounded-full bg-white/12 border border-white/25 text-white">
          {activeHand === 'LH' ? 'LH: 5–3–2' : 'RH: 1–3–5'}
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'both_hands') {
    return (
      <div
        data-testid="piano-visual-both-hands"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-extrabold"
      >
        <span className="px-2.5 py-1 rounded-full bg-[#594EAD]/80 border border-white/25 text-purple-100">
          LH: C G C G C G C G
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#F4607B]/80 border border-white/25 text-white">
          RH: C D E F G F E D
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'sharps_flats_touch') {
    return (
      <div
        data-testid="piano-visual-sharps-touch"
        className="flex flex-wrap items-center justify-center gap-2.5 px-2 text-[11px] font-extrabold"
      >
        <div className="flex items-center gap-2 rounded-2xl bg-[#1A1044]/85 border border-[#A48BFF]/35 px-3 py-1.5">
          <div className="flex items-end gap-0.5 h-8 bg-[#120A30] px-1.5 pt-1 rounded-lg">
            <span className="w-4 h-7 rounded-b bg-white/95 text-[#1E104E] text-[9px] font-black flex items-end justify-center pb-0.5">
              C
            </span>
            <span className="w-5 h-5 -mt-3 -mx-2 z-10 rounded-b bg-[#F4607B] text-white text-[8px] font-black flex items-end justify-center pb-0.5 border border-white/60">
              ♯/♭
            </span>
            <span className="w-4 h-7 rounded-b bg-white/95 text-[#1E104E] text-[9px] font-black flex items-end justify-center pb-0.5">
              D
            </span>
          </div>
          <span className="text-[#FEF08A]">C♯ = right of C · D♭ = same key, left of D</span>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/25 text-purple-100">
          Sharp (♯) raises · Flat (♭) lowers
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'g_major_scale') {
    return (
      <div
        data-testid="piano-visual-g-major"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-3 py-1 rounded-full bg-[#1A1044]/85 border border-[#F6D781]/50 text-[#FEF08A]">
          G – A – B – C – D – E – F♯ – G
        </span>
        <span className="px-3 py-1 rounded-full bg-white/12 border border-white/25 text-white">
          {activeHand === 'LH'
            ? 'LH: 5–4–3–2–1 · cross 3–2–1'
            : 'RH: 1–2–3 · thumb under · 1–2–3–4–5'}
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'auto_accompaniment') {
    return (
      <div
        data-testid="piano-visual-auto-accomp"
        className="flex flex-wrap items-center justify-center gap-1.5 text-[11px] font-black"
      >
        {[
          'C major: C–E–G',
          'F major: F–A–C',
          'G major: G–B–D',
          'A minor: A–C–E',
        ].map((item) => (
          <span
            key={item}
            className="px-2.5 py-1 rounded-full bg-[#1A1044]/85 border border-[#A48BFF]/40 text-purple-100"
          >
            {item}
          </span>
        ))}
      </div>
    );
  }

  if (lesson.visualFocus === 'chord_modes') {
    return (
      <div
        data-testid="piano-visual-chord-modes"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-2.5 py-1 rounded-full bg-[#38BDF8]/20 border border-[#38BDF8]/60 text-[#BAE6FD]">
          Single-Finger: 1 root key = full chord
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#F4607B]/20 border border-[#F4607B]/60 text-[#FECDD3]">
          Fingered: play all triad notes
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'split_and_layering') {
    return (
      <div
        data-testid="piano-visual-split-layer"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-2.5 py-1 rounded-full bg-[#594EAD]/80 border border-[#93C5FD]/50 text-[#BAE6FD]">
          LEFT SIDE (C3–B3): Chords / Bass
        </span>
        <span className="text-purple-200/70">|</span>
        <span className="px-2.5 py-1 rounded-full bg-[#F4607B]/80 border border-white/30 text-white">
          RIGHT SIDE (C4–E5): Melody
        </span>
      </div>
    );
  }

  if (
    lesson.visualFocus === 'choosing_voices' ||
    lesson.visualFocus === 'rhythm_styles_tempo' ||
    lesson.visualFocus === 'syncro_start_count_in' ||
    lesson.visualFocus === 'intros_endings_fills' ||
    lesson.visualFocus === 'full_keyboard_performance'
  ) {
    const labelMap: Record<string, { testId: string; text: string }> = {
      choosing_voices: {
        testId: 'piano-visual-voices',
        text: 'Try the melody across 3 different Web Audio voices above',
      },
      rhythm_styles_tempo: {
        testId: 'piano-visual-rhythm-styles',
        text: 'Select 4/4 Pop or Rock at 70–80 BPM · Beat pulses below',
      },
      syncro_start_count_in: {
        testId: 'piano-visual-syncro',
        text: 'Arm Syncro Start, play first chord on Beat 1 (or use Count-In)',
      },
      intros_endings_fills: {
        testId: 'piano-visual-arranger',
        text: 'Intro (Lead-In) → Play Phrase → Fill-In (Drum Break) → Ending',
      },
      full_keyboard_performance: {
        testId: 'piano-visual-full-performance',
        text: 'Voice + Rhythm + LH Chords + Intro/Fill/Ending + Dynamics',
      },
    };
    const meta = labelMap[lesson.visualFocus];
    return (
      <div
        data-testid={meta.testId}
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-extrabold"
      >
        <span className="px-3 py-1 rounded-full bg-[#1A1044]/85 border border-[#C4B5FD]/40 text-purple-100">
          {meta.text}
        </span>
        {lesson.visualFocus === 'rhythm_styles_tempo' && (
          <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#1A1044] border border-[#F6D781]/50">
            {[1, 2, 3, 4].map((b) => (
              <span
                key={b}
                className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black transition-all ${
                  activeBeat === b
                    ? 'bg-[#F6D781] text-[#1E104E] scale-110'
                    : 'bg-white/10 text-purple-200'
                }`}
              >
                {b}
              </span>
            ))}
          </div>
        )}
      </div>
    );
  }

  return null;
};
