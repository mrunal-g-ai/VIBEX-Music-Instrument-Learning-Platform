/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Compact Acoustic Piano Visual Helpers for Lessons 1–20.
 * Zero electronic keyboard presets, zero quizzes, zero decorative clutter.
 */

import React, { useState } from 'react';
import { PianoBeginnerLesson } from '../../data/pianoBeginnerLessons';
import { UnifiedKingdomProgressService } from '../../services/unifiedKingdomProgressService';

interface PianoLessonVisualHelpersProps {
  lesson: PianoBeginnerLesson;
  activePitch: string | null;
  activeBeat: number;
  activeHand: 'RH' | 'LH' | 'BOTH';
  practicalDone?: boolean;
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
  practicalDone,
}) => {
  const [sixMonthGoals, setSixMonthGoals] = useState<string[]>([
    'Sight-Reading',
    'Accompaniment',
  ]);
  const [interpretationFocus, setInterpretationFocus] = useState<'Melody Lead' | 'Inner Voice'>(
    'Melody Lead'
  );
  const [teachingDiagnosis, setTeachingDiagnosis] = useState<string>('Low Wrist Posture');
  const [portfolioBio, setPortfolioBio] = useState('');
  const [portfolioSpecialty, setPortfolioSpecialty] = useState('Collaborative Accompaniment');
  const [portfolioRepertoire, setPortfolioRepertoire] = useState('');
  const [twelveMonthGoals, setTwelveMonthGoals] = useState<string[]>([
    'New Repertoire',
    'Scheduled Rest & Hand Health',
  ]);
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

  if (lesson.visualFocus === 'note_values' || lesson.visualFocus === 'tempo_pulse' || lesson.visualFocus === 'downbeat_counting') {
    const testId =
      lesson.visualFocus === 'note_values'
        ? 'piano-visual-rhythm'
        : lesson.visualFocus === 'tempo_pulse'
        ? 'piano-visual-tempo-pulse'
        : 'piano-visual-downbeat';
    return (
      <div
        data-testid={testId}
        className="flex flex-wrap items-center justify-center gap-2 text-xs font-black"
      >
        {lesson.visualFocus === 'note_values' && (
          <>
            <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/20 text-purple-100">
              Whole = 4 beats
            </span>
            <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/20 text-purple-100">
              Half = 2 beats
            </span>
            <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/20 text-purple-100">
              Quarter = 1 beat
            </span>
          </>
        )}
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
          {[20, 34, 48, 62].map((y) => (
            <line key={y} x1="22" y1={y} x2="248" y2={y} stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" />
          ))}
          <line x1="22" y1="6" x2="248" y2="6" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" />
          <text x="24" y="54" fill="#F6D781" fontSize="34" fontWeight="bold">
            𝄞
          </text>

          {[94, 108].map((y) => (
            <line key={y} x1="22" y1={y} x2="248" y2={y} stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" />
          ))}
          <text x="26" y="112" fill="#93C5FD" fontSize="22" fontWeight="bold">
            𝄢
          </text>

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

  if (lesson.visualFocus === 'first_chords' || lesson.visualFocus === 'lh_chord_progressions') {
    const testId =
      lesson.visualFocus === 'first_chords' ? 'piano-visual-chords' : 'piano-visual-lh-chords';
    return (
      <div
        data-testid={testId}
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-2.5 py-1 rounded-full bg-[#F6D781]/20 border border-[#F6D781]/60 text-[#FEF08A]">
          C: C–E–G
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#38BDF8]/20 border border-[#38BDF8]/60 text-[#BAE6FD]">
          F: F–A–C
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#F4607B]/20 border border-[#F4607B]/60 text-[#FECDD3]">
          G: G–B–D
        </span>
        {lesson.visualFocus === 'lh_chord_progressions' && (
          <span className="px-2.5 py-1 rounded-full bg-white/12 border border-white/25 text-white">
            Am: A–C–E
          </span>
        )}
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
          <span className="text-[#FEF08A]">C♯ = right of C · D♭ = left of D</span>
        </div>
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

  if (lesson.visualFocus === 'chord_inversions') {
    return (
      <div
        data-testid="piano-visual-inversions"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-2.5 py-1 rounded-full bg-[#F6D781]/20 border border-[#F6D781]/60 text-[#FEF08A]">
          Root: C–E–G
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#38BDF8]/20 border border-[#38BDF8]/60 text-[#BAE6FD]">
          1st Inv: E–G–C
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#F4607B]/20 border border-[#F4607B]/60 text-[#FECDD3]">
          2nd Inv: G–C–E
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'voice_leading') {
    return (
      <div
        data-testid="piano-visual-voice-leading"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-3 py-1 rounded-full bg-[#1A1044]/85 border border-[#A48BFF]/45 text-purple-100">
          C (G–C–E) → F (A–C–F) → G (G–B–D) → C
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#78C681]/20 border border-[#78C681]/60 text-[#BBF7D0]">
          Shared tones stay in place
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'c_major_arpeggio') {
    return (
      <div
        data-testid="piano-visual-c-arpeggio"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-3 py-1 rounded-full bg-[#1A1044]/85 border border-[#F6D781]/50 text-[#FEF08A]">
          C – E – G – C
        </span>
        <span className="px-3 py-1 rounded-full bg-white/12 border border-white/25 text-white">
          {activeHand === 'LH' ? 'LH: 5–3–2–1' : activeHand === 'BOTH' ? 'LH 5–3–2–1 · RH 1–2–3–5' : 'RH: 1–2–3–5'}
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'major_scales_sharps_flats') {
    return (
      <div
        data-testid="piano-visual-more-scales"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-2.5 py-1 rounded-full bg-[#F6D781]/20 border border-[#F6D781]/60 text-[#FEF08A]">
          D Major: F♯, C♯
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#38BDF8]/20 border border-[#38BDF8]/60 text-[#BAE6FD]">
          F Major: B♭
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#F4607B]/20 border border-[#F4607B]/60 text-[#FECDD3]">
          B♭ Major: B♭, E♭
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'seventh_chords') {
    return (
      <div
        data-testid="piano-visual-sevenths"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-2.5 py-1 rounded-full bg-[#F6D781]/20 border border-[#F6D781]/60 text-[#FEF08A]">
          C7: C–E–G–B♭
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#38BDF8]/20 border border-[#38BDF8]/60 text-[#BAE6FD]">
          G7: G–B–D–F
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#F4607B]/20 border border-[#F4607B]/60 text-[#FECDD3]">
          Dm7: D–F–A–C
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'ii_v_i_progression') {
    return (
      <div
        data-testid="piano-visual-ii-v-i"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-3 py-1 rounded-full bg-[#1A1044]/85 border border-[#A48BFF]/45 text-[#FEF08A]">
          ii (Dm7) → V (G7) → I (Cmaj7)
        </span>
        <span className="px-2.5 py-1 rounded-full bg-white/12 border border-white/25 text-purple-100">
          Practise in C, F &amp; G Major
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'sustain_pedal') {
    return (
      <div
        data-testid="piano-visual-pedal"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-2.5 py-1 rounded-full bg-[#38BDF8]/20 border border-[#38BDF8]/60 text-[#BAE6FD]">
          1. Play Chord
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#78C681]/20 border border-[#78C681]/60 text-[#BBF7D0]">
          2. Press Sustain Pedal
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#F4607B]/20 border border-[#F4607B]/60 text-[#FECDD3]">
          3. Lift &amp; Re-Press on Next Chord
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'dynamics_expression') {
    return (
      <div
        data-testid="piano-visual-dynamics-arc"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-3 py-1 rounded-full bg-[#1A1044]/85 border border-[#F6D781]/50 text-[#FEF08A]">
          p (Soft) &nbsp;&lt;&nbsp; cresc. &nbsp;f (Loud) &nbsp;&gt;&nbsp; dim. &nbsp;p
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'ear_improvisation') {
    return (
      <div
        data-testid="piano-visual-ear-improv"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-3 py-1 rounded-full bg-[#F6D781]/20 border border-[#F6D781]/60 text-[#FEF08A]">
          Five-Note Scale: C · D · E · G · A
        </span>
        <span className="px-2.5 py-1 rounded-full bg-white/12 border border-white/25 text-purple-100">
          Quarter (♩) &amp; Eighth (♪♪) Phrases
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'intermediate_technique') {
    return (
      <div
        data-testid="piano-visual-intermediate"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-3 py-1 rounded-full bg-[#1A1044]/85 border border-[#C4B5FD]/45 text-purple-100">
          Inversions · Arpeggios · G7 → C · Sustain Pedal · p &lt; f &gt; p
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'diminished_chords') {
    return (
      <div
        data-testid="piano-visual-diminished"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-2.5 py-1 rounded-full bg-[#F6D781]/20 border border-[#F6D781]/60 text-[#FEF08A]">
          Cdim: C–E♭–G♭
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#F4607B]/20 border border-[#F4607B]/60 text-[#FECDD3]">
          Cdim7: C–E♭–G♭–A
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#78C681]/20 border border-[#78C681]/60 text-[#BBF7D0]">
          Resolves → C Major / D Minor
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'augmented_chords') {
    return (
      <div
        data-testid="piano-visual-augmented"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-2.5 py-1 rounded-full bg-[#F6D781]/20 border border-[#F6D781]/60 text-[#FEF08A]">
          Caug: C–E–G♯
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#38BDF8]/20 border border-[#38BDF8]/60 text-[#BAE6FD]">
          G♯ resolves ↑ to A (F Major or A Minor)
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'suspended_chords') {
    return (
      <div
        data-testid="piano-visual-suspended"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-2.5 py-1 rounded-full bg-[#38BDF8]/20 border border-[#38BDF8]/60 text-[#BAE6FD]">
          Csus2: C–D–G
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#F4607B]/20 border border-[#F4607B]/60 text-[#FECDD3]">
          Csus4: C–F–G
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#78C681]/20 border border-[#78C681]/60 text-[#BBF7D0]">
          Resolves → C (C–E–G)
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'sixth_ninth_chords') {
    return (
      <div
        data-testid="piano-visual-extensions"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-2.5 py-1 rounded-full bg-[#F6D781]/20 border border-[#F6D781]/60 text-[#FEF08A]">
          C6: C–E–G–A
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#38BDF8]/20 border border-[#38BDF8]/60 text-[#BAE6FD]">
          Cmaj9: C–E–G–B–D
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#F4607B]/20 border border-[#F4607B]/60 text-[#FECDD3]">
          C9: C–E–G–B♭–D
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'minor_scales') {
    return (
      <div
        data-testid="piano-visual-minor-scales"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-2.5 py-1 rounded-full bg-[#38BDF8]/20 border border-[#38BDF8]/60 text-[#BAE6FD]">
          A Natural: A–B–C–D–E–F–G–A
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#F6D781]/20 border border-[#F6D781]/60 text-[#FEF08A]">
          A Harmonic: Raised 7th G♯
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'major_modes') {
    return (
      <div
        data-testid="piano-visual-modes"
        className="flex flex-wrap items-center justify-center gap-1.5 text-[10px] sm:text-[11px] font-black"
      >
        {[
          'C Ionian (Bright)',
          'D Dorian (Minor+6)',
          'E Phrygian (Dark)',
          'F Lydian (Dreamy+4)',
          'G Mixolydian (Bluesy)',
          'A Aeolian (Minor)',
          'B Locrian (Dim.)',
        ].map((m) => (
          <span
            key={m}
            className="px-2 py-0.5 rounded-full bg-[#1A1044]/85 border border-[#A48BFF]/40 text-purple-100"
          >
            {m}
          </span>
        ))}
      </div>
    );
  }

  if (lesson.visualFocus === 'pentatonic_blues') {
    return (
      <div
        data-testid="piano-visual-blues"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-2.5 py-1 rounded-full bg-[#F6D781]/20 border border-[#F6D781]/60 text-[#FEF08A]">
          C Pentatonic: C–D–E–G–A
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#38BDF8]/20 border border-[#38BDF8]/60 text-[#BAE6FD]">
          C Blues: C–E♭–F–G♭–G–B♭
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'chord_tone_soloing') {
    return (
      <div
        data-testid="piano-visual-chord-tones"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-2.5 py-1 rounded-full bg-[#F6D781]/20 border border-[#F6D781]/60 text-[#FEF08A]">
          Dm7: D–F–A–C
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#F4607B]/20 border border-[#F4607B]/60 text-[#FECDD3]">
          G7: G–B–D–F
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#78C681]/20 border border-[#78C681]/60 text-[#BBF7D0]">
          Cmaj7: C–E–G–B
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'shell_rootless_voicings') {
    return (
      <div
        data-testid="piano-visual-shells"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-2.5 py-1 rounded-full bg-[#38BDF8]/20 border border-[#38BDF8]/60 text-[#BAE6FD]">
          Cmaj7 Shell: C–B · G7 Shell: G–F
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#F6D781]/20 border border-[#F6D781]/60 text-[#FEF08A]">
          Dm7 Rootless: F–A–C–E
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'advanced_technique') {
    return (
      <div
        data-testid="piano-visual-advanced"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-3 py-1 rounded-full bg-[#1A1044]/85 border border-[#C4B5FD]/45 text-purple-100">
          Intro → Development → 8-Bar Improv → Shell Cadence · Pedal &amp; Dynamics
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'tritone_substitution') {
    return (
      <div
        data-testid="piano-visual-tritone"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-2.5 py-1 rounded-full bg-[#38BDF8]/20 border border-[#38BDF8]/60 text-[#BAE6FD]">
          G7 → D♭7 → Cmaj7
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#F6D781]/20 border border-[#F6D781]/60 text-[#FEF08A]">
          Shared Guide Tones: B (C♭) &amp; F
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'modal_interchange') {
    return (
      <div
        data-testid="piano-visual-modal-interchange"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-2.5 py-1 rounded-full bg-[#F6D781]/20 border border-[#F6D781]/60 text-[#FEF08A]">
          C Minor Borrowings: Cm · E♭ · Fm · Gm · A♭ · B♭
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#F4607B]/20 border border-[#F4607B]/60 text-[#FECDD3]">
          C → A♭ (♭VI) → B♭ (♭VII) → C
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'upper_structure_triads') {
    return (
      <div
        data-testid="piano-visual-upper-structure"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-2.5 py-1 rounded-full bg-[#38BDF8]/20 border border-[#38BDF8]/60 text-[#BAE6FD]">
          LH: C7 Shell (C–E–B♭)
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#F4607B]/20 border border-[#F4607B]/60 text-[#FECDD3]">
          RH: D Triad (D–F♯–A) → 9 · ♯11 · 13
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'quartal_quintal_voicings') {
    return (
      <div
        data-testid="piano-visual-quartal"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-2.5 py-1 rounded-full bg-[#F6D781]/20 border border-[#F6D781]/60 text-[#FEF08A]">
          Quartal (4ths): D–G–C–F
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#38BDF8]/20 border border-[#38BDF8]/60 text-[#BAE6FD]">
          Quintal (5ths): C–G–D–A
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'stride_piano') {
    return (
      <div
        data-testid="piano-visual-stride"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-2.5 py-1 rounded-full bg-[#594EAD]/70 border border-[#A48BFF]/60 text-white">
          Beats 1 &amp; 3: Low Bass Note
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#F4607B]/25 border border-[#F4607B]/60 text-[#FECDD3]">
          Beats 2 &amp; 4: Mid-Range Chord
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'gospel_harmony') {
    return (
      <div
        data-testid="piano-visual-gospel"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-2.5 py-1 rounded-full bg-[#F6D781]/20 border border-[#F6D781]/60 text-[#FEF08A]">
          C → C♯dim7 → Dm7 → G7 → C
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#78C681]/20 border border-[#78C681]/60 text-[#BBF7D0]">
          Passing Dim · 9th &amp; 13th Voicings
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'walking_bass') {
    return (
      <div
        data-testid="piano-visual-walking-bass"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-2.5 py-1 rounded-full bg-[#38BDF8]/20 border border-[#38BDF8]/60 text-[#BAE6FD]">
          | Cmaj7 | C–E–G–A | Am7 | A–C–E–G
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#F6D781]/20 border border-[#F6D781]/60 text-[#FEF08A]">
          Steady Quarter Notes + Half-Step Approaches
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'transcription_ear_training') {
    return (
      <div
        data-testid="piano-visual-transcription"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-3 py-1 rounded-full bg-[#1A1044]/85 border border-[#A48BFF]/45 text-purple-100">
          Listen → Sing Back → Anchor Note → Trace Intervals → Recreate → Compare
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'solo_arranging') {
    return (
      <div
        data-testid="piano-visual-arranging"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-3 py-1 rounded-full bg-[#1A1044]/85 border border-[#C4B5FD]/45 text-purple-100">
          Key &amp; Tempo · LH Bass · Voicings · Melody · Fills · Pedal &amp; Dynamics
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'advanced_performance') {
    return (
      <div
        data-testid="piano-visual-performance"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-3 py-1 rounded-full bg-[#1A1044]/85 border border-[#F6D781]/60 text-[#FEF08A]">
          Three-Part Set: Modal Intro · Gospel/Stride/Sub Showcase · Reharmonized Ending
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'guide_tones_linear') {
    return (
      <div
        data-testid="piano-visual-guide-tones"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-2.5 py-1 rounded-full bg-[#38BDF8]/20 border border-[#38BDF8]/60 text-[#BAE6FD]">
          Dm7: F &amp; C → G7: F &amp; B → Cmaj7: E &amp; B
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#F6D781]/20 border border-[#F6D781]/60 text-[#FEF08A]">
          Linear Inner Melody (3rds &amp; 7ths)
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'drop_voicings') {
    return (
      <div
        data-testid="piano-visual-drop-voicings"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-2.5 py-1 rounded-full bg-[#F6D781]/20 border border-[#F6D781]/60 text-[#FEF08A]">
          Close: C–E–G–B
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#38BDF8]/20 border border-[#38BDF8]/60 text-[#BAE6FD]">
          Drop 2: G–C–E–B
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#F4607B]/20 border border-[#F4607B]/60 text-[#FECDD3]">
          Drop 3: E–C–G–B
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'rhythm_changes') {
    return (
      <div
        data-testid="piano-visual-rhythm-changes"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-2.5 py-1 rounded-full bg-[#F6D781]/20 border border-[#F6D781]/60 text-[#FEF08A]">
          A Section: B♭–G7 | Cm7–F7
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#38BDF8]/20 border border-[#38BDF8]/60 text-[#BAE6FD]">
          Bridge (32-Bar AABA): D7 | G7 | C7 | F7
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'piano_comping') {
    return (
      <div
        data-testid="piano-visual-comping"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-2.5 py-1 rounded-full bg-[#594EAD]/70 border border-[#A48BFF]/60 text-white">
          3 Variations: Sustained · Charleston · Short Crisp Off-Beats
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#78C681]/20 border border-[#78C681]/60 text-[#BBF7D0]">
          Leave Room for Melody
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'solo_piano_arranging') {
    return (
      <div
        data-testid="piano-visual-solo-arranging"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-2.5 py-1 rounded-full bg-[#38BDF8]/20 border border-[#38BDF8]/60 text-[#BAE6FD]">
          LEFT: Bass + Chords on 1 &amp; 3
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#F4607B]/20 border border-[#F4607B]/60 text-[#FECDD3]">
          RIGHT: Melody + Phrase Fills
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'jazz_ballad') {
    return (
      <div
        data-testid="piano-visual-jazz-ballad"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-3 py-1 rounded-full bg-[#1A1044]/85 border border-[#C4B5FD]/45 text-purple-100">
          Rubato Freedom · Melodic Fills · Fresh Chorus Voicings · Clean Sustain Pedal
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'odd_meters_polyrhythms') {
    return (
      <div
        data-testid="piano-visual-odd-meters"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-2.5 py-1 rounded-full bg-[#F6D781]/20 border border-[#F6D781]/60 text-[#FEF08A]">
          5/4: 1–2–3 | 1–2 · 7/8: 1–2–3 | 1–2 | 1–2
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#38BDF8]/20 border border-[#38BDF8]/60 text-[#BAE6FD]">
          3-Against-2 Polyrhythm
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'latin_afrocuban') {
    return (
      <div
        data-testid="piano-visual-latin"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-2.5 py-1 rounded-full bg-[#F4607B]/20 border border-[#F4607B]/60 text-[#FECDD3]">
          Clave Foundation · Off-Beat Montuno
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#38BDF8]/20 border border-[#38BDF8]/60 text-[#BAE6FD]">
          Steady LH Bass (Acoustic Piano Only)
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'funk_rb_piano') {
    return (
      <div
        data-testid="piano-visual-funk"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-2.5 py-1 rounded-full bg-[#F6D781]/20 border border-[#F6D781]/60 text-[#FEF08A]">
          Short Staccato Off-Beat Chords · Repeated LH Bass
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#78C681]/20 border border-[#78C681]/60 text-[#BBF7D0]">
          Groove from Space (Acoustic Piano)
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'personal_piano_style') {
    return (
      <div
        data-testid="piano-visual-personal-style"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-3 py-1 rounded-full bg-[#1A1044]/85 border border-[#F6D781]/60 text-[#FEF08A]">
          Capstone: Guide Tones &amp; Drop 2 · Changes &amp; Odd Meters · Latin/Funk Groove · Original Voice
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'reharmonization') {
    return (
      <div
        data-testid="piano-visual-reharmonization"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-2.5 py-1 rounded-full bg-white/12 border border-white/25 text-purple-100">
          Original: C – Am – F – G
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#F6D781]/20 border border-[#F6D781]/60 text-[#FEF08A]">
          Reharmonized: Cmaj7 – A7 – Dm7 – G7
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'backdoor_extended_dominants') {
    return (
      <div
        data-testid="piano-visual-backdoor"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-2.5 py-1 rounded-full bg-[#F4607B]/20 border border-[#F4607B]/60 text-[#FECDD3]">
          Backdoor: B♭7 → Cmaj7
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#38BDF8]/20 border border-[#38BDF8]/60 text-[#BAE6FD]">
          Chain: E7 → A7 → D7 → G7 → C
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'pedal_points') {
    return (
      <div
        data-testid="piano-visual-pedal-point"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-2.5 py-1 rounded-full bg-[#594EAD]/70 border border-[#A48BFF]/60 text-white">
          Held Bass: C3 Pedal
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#F6D781]/20 border border-[#F6D781]/60 text-[#FEF08A]">
          Moving Chords: Cmaj7 – Fmaj7 – Dm7 – G7
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'polychords') {
    return (
      <div
        data-testid="piano-visual-polychords"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-2.5 py-1 rounded-full bg-[#38BDF8]/20 border border-[#38BDF8]/60 text-[#BAE6FD]">
          D/C: LH C–E–G + RH D–F♯–A
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#F4607B]/20 border border-[#F4607B]/60 text-[#FECDD3]">
          G/F: LH F–A–C + RH G–B–D → Cmaj7
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'two_hand_improvisation') {
    return (
      <div
        data-testid="piano-visual-two-hand-improv"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-3 py-1 rounded-full bg-[#1A1044]/85 border border-[#A48BFF]/45 text-purple-100">
          Trade Phrases: RH Call ↔ LH Melodic Answer · Independent Two-Hand Voices
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'solo_architecture') {
    return (
      <div
        data-testid="piano-visual-solo-architecture"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-3 py-1 rounded-full bg-[#1A1044]/85 border border-[#F6D781]/55 text-[#FEF08A]">
          Start Simply (p) → Build Intensity (mp) → Peak (f) → Resolve with Space (p)
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'motif_development') {
    return (
      <div
        data-testid="piano-visual-motif"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-2.5 py-1 rounded-full bg-[#38BDF8]/20 border border-[#38BDF8]/60 text-[#BAE6FD]">
          Motif: C–D–G
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#F6D781]/20 border border-[#F6D781]/60 text-[#FEF08A]">
          Repetition · Transposition · Rhythm · Inversion · Fragmentation
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'composition_form') {
    return (
      <div
        data-testid="piano-visual-composition"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-3 py-1 rounded-full bg-[#1A1044]/85 border border-[#C4B5FD]/45 text-purple-100">
          A–B–A Form: Intro → A (Theme) → B (Contrast) → Return → Ending
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'ensemble_arranging') {
    return (
      <div
        data-testid="piano-visual-ensemble"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-3 py-1 rounded-full bg-[#1A1044]/85 border border-[#78C681]/55 text-[#BBF7D0]">
          Piano Roles: RH Melody · Smooth LH Bass · Inner Hits · Solo Space · Dynamic Contrast
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'performance_mastery') {
    return (
      <div
        data-testid="piano-visual-mastery"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-3 py-1 rounded-full bg-[#1A1044]/85 border border-[#F6D781]/65 text-[#FEF08A]">
          Mastery Showcase: Reharmonization · Pedal Point · Polychords · Two-Hand Motif &amp; Identity
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'advanced_sight_reading') {
    return (
      <div
        data-testid="piano-visual-sight-reading"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-2.5 py-1 rounded-full bg-[#38BDF8]/20 border border-[#38BDF8]/60 text-[#BAE6FD]">
          Key: G Major (1♯ F♯) · Meters: 4/4 &amp; 3/4
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#F6D781]/20 border border-[#F6D781]/60 text-[#FEF08A]">
          Scan Patterns Ahead · Never Stop Pulse
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'score_reduction') {
    return (
      <div
        data-testid="piano-visual-score-reduction"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-2.5 py-1 rounded-full bg-[#594EAD]/70 border border-[#A48BFF]/60 text-white">
          4-Part Score (S · A · T · B)
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#F6D781]/20 border border-[#F6D781]/60 text-[#FEF08A]">
          C – G/B – Am – F – G7 – C → 2-Hand Piano
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'transposition') {
    return (
      <div
        data-testid="piano-visual-transposition"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-2.5 py-1 rounded-full bg-[#F6D781]/20 border border-[#F6D781]/60 text-[#FEF08A]">
          Functions: I → IV → V → I
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#38BDF8]/20 border border-[#38BDF8]/60 text-[#BAE6FD]">
          Keys: C Major · G Major · F Major · D Major
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'memorization_techniques') {
    return (
      <div
        data-testid="piano-visual-memorization"
        className="flex flex-wrap items-center justify-center gap-1.5 text-[10px] sm:text-[11px] font-black"
      >
        {['Aural (Ear)', 'Visual (Score)', 'Kinesthetic (Shapes)', 'Analytical (I–vi–ii–V)'].map(
          (layer) => (
            <span
              key={layer}
              className="px-2.5 py-0.5 rounded-full bg-[#1A1044]/85 border border-[#A48BFF]/45 text-purple-100"
            >
              {layer}
            </span>
          )
        )}
      </div>
    );
  }

  if (lesson.visualFocus === 'collaborative_accompaniment') {
    return (
      <div
        data-testid="piano-visual-accompaniment"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-3 py-1 rounded-full bg-[#1A1044]/85 border border-[#78C681]/55 text-[#BBF7D0]">
          Support Soloist · Follow Breath Phrasing · Keep Volume Below Melody · Catch Timing Smoothly
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'conducting_keyboard') {
    return (
      <div
        data-testid="piano-visual-conducting"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-2.5 py-1 rounded-full bg-[#38BDF8]/20 border border-[#38BDF8]/60 text-[#BAE6FD]">
          Prep Beat → Cue 1 Entry → Cue 2 Cadence → Cue 3 Cutoff
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#F6D781]/20 border border-[#F6D781]/60 text-[#FEF08A]">
          Clear LH Pulse
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'session_rehearsal') {
    return (
      <div
        data-testid="piano-visual-session"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-2.5 py-1 rounded-full bg-[#1A1044]/85 border border-[#A48BFF]/50 text-purple-100">
          Lead Sheet: Key C · 84 BPM · Intro → A (Cmaj7–Am7) → B (Dm7–G7) → Outro
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'performance_preparation') {
    return (
      <div
        data-testid="piano-visual-stage-prep"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-3 py-1 rounded-full bg-[#1A1044]/85 border border-[#C4B5FD]/45 text-purple-100">
          Slow Breath Reset · Uninterrupted Run-Through · Mid-Form Slip Recovery · Audio Self-Review
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'recital_preparation') {
    return (
      <div
        data-testid="piano-visual-recital"
        className="flex flex-wrap items-center justify-center gap-1.5 text-[10px] sm:text-[11px] font-black"
      >
        {[
          '3 Months: Repertoire & Notes',
          '2 Months: Memory & Tempo',
          '1 Month: Full Run-Throughs',
          '2 Weeks: Consolidate',
          'Final Week: Mental Rehearsal & Rest',
        ].map((step) => (
          <span
            key={step}
            className="px-2 py-0.5 rounded-full bg-[#1A1044]/85 border border-[#F6D781]/45 text-[#FEF08A]"
          >
            {step}
          </span>
        ))}
      </div>
    );
  }

  if (lesson.visualFocus === 'working_musician') {
    const pianoStats = UnifiedKingdomProgressService.getInstance().getInstrumentStats('keyboard');
    const goalOptions = [
      'Sight-Reading',
      'Accompaniment',
      'Repertoire & Memory',
      'Improvisation',
      'Original Arranging',
    ];
    const toggleGoal = (goal: string) => {
      setSixMonthGoals((prev) =>
        prev.includes(goal) ? prev.filter((g) => g !== goal) : [...prev, goal]
      );
    };

    return (
      <div
        data-testid="piano-visual-working-musician"
        className="flex flex-col items-center gap-2 text-[11px] font-black"
      >
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          <span
            data-testid="piano-80-progress-summary"
            className="px-3 py-1 rounded-full bg-[#1A1044]/85 border border-[#F6D781]/65 text-[#FEF08A]"
          >
            Journey Progress: {pianoStats.completedCount} / {pianoStats.totalCount} Completed · {pianoStats.totalStars} ★
          </span>
          {practicalDone && (
            <span
              data-testid="piano-80-completion-milestone"
              className="px-3 py-1 rounded-full bg-[#78C681]/25 border border-[#78C681]/70 text-[#BBF7D0]"
            >
              🎉 80-Lesson Acoustic Piano Milestone Reached!
            </span>
          )}
        </div>
        <div className="flex flex-wrap items-center justify-center gap-1">
          <span className="text-[10px] text-purple-200 mr-1">6-Month Focus:</span>
          {goalOptions.map((goal) => {
            const active = sixMonthGoals.includes(goal);
            return (
              <button
                key={goal}
                type="button"
                onClick={() => toggleGoal(goal)}
                className={`px-2 py-0.5 rounded-full text-[10px] font-black border cursor-pointer transition-colors ${
                  active
                    ? 'bg-[#78C681]/30 border-[#78C681] text-[#BBF7D0]'
                    : 'bg-white/10 border-white/20 text-purple-200 hover:bg-white/20'
                }`}
              >
                {active ? `✓ ${goal}` : goal}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  if (lesson.visualFocus === 'score_interpretation') {
    return (
      <div
        data-testid="piano-visual-interpretation"
        className="flex flex-wrap items-center justify-center gap-1.5 text-[11px] font-black"
      >
        <span className="px-2.5 py-1 rounded-full bg-[#1A1044]/85 border border-[#C4B5FD]/45 text-purple-100">
          Markings: p · Slur · Cresc. → f · Sustain Pedal
        </span>
        {(['Melody Lead', 'Inner Voice'] as const).map((choice) => (
          <button
            key={choice}
            type="button"
            onClick={() => setInterpretationFocus(choice)}
            className={`px-2.5 py-1 rounded-full text-[10px] font-black border cursor-pointer ${
              interpretationFocus === choice
                ? 'bg-[#F6D781] text-[#1E104E] border-white'
                : 'bg-white/10 text-purple-200 border-white/20'
            }`}
          >
            Lead Plan: {choice}
          </button>
        ))}
      </div>
    );
  }

  if (lesson.visualFocus === 'voicing_balance') {
    return (
      <div
        data-testid="piano-visual-voicing-balance"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-2.5 py-1 rounded-full bg-[#F4607B]/25 border border-[#F4607B]/65 text-[#FECDD3]">
          1. Melody (Brightest)
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#38BDF8]/20 border border-[#38BDF8]/60 text-[#BAE6FD]">
          2. Bass (Grounded)
        </span>
        <span className="px-2.5 py-1 rounded-full bg-white/12 border border-white/25 text-purple-100">
          3. Inner Voices (Feather Light)
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'phrasing_rubato') {
    return (
      <div
        data-testid="piano-visual-phrasing-rubato"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-3 py-1 rounded-full bg-[#1A1044]/85 border border-[#F6D781]/55 text-[#FEF08A]">
          Phrase Curve: Start Calm → Build Toward Peak → Stretch Gently → Return to Pulse
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'pedaling_refinement') {
    return (
      <div
        data-testid="piano-visual-pedaling"
        className="flex flex-wrap items-center justify-center gap-1.5 text-[10px] sm:text-[11px] font-black"
      >
        {[
          'Syncopated: Change After Attack',
          'Half Pedal: Partial Clarity',
          'Flutter: Rapid Shimmer',
          'Finger Pedal: Hold Keys Directly',
        ].map((tech) => (
          <span
            key={tech}
            className="px-2.5 py-0.5 rounded-full bg-[#1A1044]/85 border border-[#A48BFF]/45 text-purple-100"
          >
            {tech}
          </span>
        ))}
      </div>
    );
  }

  if (lesson.visualFocus === 'historical_performance') {
    return (
      <div
        data-testid="piano-visual-historical"
        className="flex flex-wrap items-center justify-center gap-1.5 text-[10px] sm:text-[11px] font-black"
      >
        {[
          'Baroque: Crisp · Minimal Pedal',
          'Classical: Balanced · Clean',
          'Romantic: Expressive · Rich Pedal',
          'Modern: Precision · Varied Touch',
        ].map((period) => (
          <span
            key={period}
            className="px-2.5 py-0.5 rounded-full bg-[#1A1044]/85 border border-[#F6D781]/45 text-[#FEF08A]"
          >
            {period}
          </span>
        ))}
      </div>
    );
  }

  if (lesson.visualFocus === 'ornamentation') {
    return (
      <div
        data-testid="piano-visual-ornamentation"
        className="flex flex-wrap items-center justify-center gap-1.5 text-[10px] sm:text-[11px] font-black"
      >
        <span className="px-2.5 py-0.5 rounded-full bg-[#38BDF8]/20 border border-[#38BDF8]/60 text-[#BAE6FD]">
          tr · Trill
        </span>
        <span className="px-2.5 py-0.5 rounded-full bg-[#F6D781]/20 border border-[#F6D781]/60 text-[#FEF08A]">
          ∿ · Mordent
        </span>
        <span className="px-2.5 py-0.5 rounded-full bg-[#F4607B]/20 border border-[#F4607B]/60 text-[#FECDD3]">
          ∽ · Turn
        </span>
        <span className="px-2.5 py-0.5 rounded-full bg-[#78C681]/20 border border-[#78C681]/60 text-[#BBF7D0]">
          ♪ · Appoggiatura (Leaning Note)
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'studio_recording') {
    return (
      <div
        data-testid="piano-visual-studio"
        className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black"
      >
        <span className="px-3 py-1 rounded-full bg-[#1A1044]/85 border border-[#A48BFF]/50 text-purple-100">
          Short Takes · Optional Metronome Click · Compare Timing, Balance &amp; Pedal Noise
        </span>
      </div>
    );
  }

  if (lesson.visualFocus === 'teaching_fundamentals') {
    const diagnoses = ['Low Wrist Posture', 'Rushed Tempo Counting', 'Skipping Sight-Reading Scan'];
    return (
      <div
        data-testid="piano-visual-teaching"
        className="flex flex-col items-center gap-1.5 text-[10px] sm:text-[11px] font-black"
      >
        <span className="px-3 py-0.5 rounded-full bg-[#1A1044]/85 border border-[#C4B5FD]/45 text-purple-100">
          Scenario: Beginner plays stiff flat fingers — Choose Root Cause &amp; Supportive Step:
        </span>
        <div className="flex flex-wrap items-center justify-center gap-1">
          {diagnoses.map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setTeachingDiagnosis(d)}
              className={`px-2.5 py-0.5 rounded-full text-[10px] font-black border cursor-pointer ${
                teachingDiagnosis === d
                  ? 'bg-[#78C681]/30 border-[#78C681] text-[#BBF7D0]'
                  : 'bg-white/10 border-white/20 text-purple-200'
              }`}
            >
              {teachingDiagnosis === d ? `✓ ${d}` : d}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (lesson.visualFocus === 'professional_portfolio') {
    const specialties = [
      'Collaborative Accompaniment',
      'Classical Performance',
      'Jazz Performance',
      'Music Teaching',
      'Session Work',
    ];
    return (
      <div
        data-testid="piano-visual-portfolio"
        className="w-full max-w-2xl mx-auto flex flex-col gap-1.5 p-2.5 rounded-2xl bg-[#1A1044]/80 border border-[#A48BFF]/40 text-[11px]"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-black text-[#FEF08A]">
            One-Page Portfolio Draft (Learner-Supplied Only)
          </span>
          <select
            aria-label="Musical Specialty"
            value={portfolioSpecialty}
            onChange={(e) => setPortfolioSpecialty(e.target.value)}
            className="px-2 py-0.5 rounded-xl bg-[#120A30] border border-white/20 text-purple-100 text-[10px] font-bold"
          >
            {specialties.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
          <input
            type="text"
            value={portfolioBio}
            onChange={(e) => setPortfolioBio(e.target.value)}
            placeholder="Write your concise musical bio..."
            aria-label="Musical Biography"
            className="px-2.5 py-1 rounded-xl bg-[#120A30]/90 border border-white/20 text-white placeholder:text-purple-300/60 text-[11px]"
          />
          <input
            type="text"
            value={portfolioRepertoire}
            onChange={(e) => setPortfolioRepertoire(e.target.value)}
            placeholder="List pieces in your current repertoire..."
            aria-label="Repertoire List"
            className="px-2.5 py-1 rounded-xl bg-[#120A30]/90 border border-white/20 text-white placeholder:text-purple-300/60 text-[11px]"
          />
        </div>
      </div>
    );
  }

  if (lesson.visualFocus === 'sustaining_career') {
    const pianoStats = UnifiedKingdomProgressService.getInstance().getInstrumentStats('keyboard');
    const careerPillars = [
      'New Repertoire',
      'Teaching & Accompaniment',
      'Recording & Arranging',
      'Hand & Hearing Care',
      'Scheduled Rest & Hand Health',
    ];
    const toggleCareerPillar = (pillar: string) => {
      setTwelveMonthGoals((prev) =>
        prev.includes(pillar) ? prev.filter((p) => p !== pillar) : [...prev, pillar]
      );
    };

    return (
      <div
        data-testid="piano-visual-career"
        className="flex flex-col items-center gap-2 text-[11px] font-black"
      >
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          <span
            data-testid="piano-90-progress-summary"
            className="px-3 py-1 rounded-full bg-[#1A1044]/85 border border-[#F6D781]/65 text-[#FEF08A]"
          >
            90-Lesson Journey: {pianoStats.completedCount} / 90 Completed · {pianoStats.totalStars} ★
          </span>
          {practicalDone && (
            <span
              data-testid="piano-90-completion-milestone"
              className="px-3 py-1 rounded-full bg-[#78C681]/25 border border-[#78C681]/70 text-[#BBF7D0]"
            >
              🎉 Artistry &amp; Professional Craft Complete!
            </span>
          )}
        </div>
        <div className="flex flex-wrap items-center justify-center gap-1">
          <span className="text-[10px] text-purple-200 mr-1">12-Month Plan:</span>
          {careerPillars.map((pillar) => {
            const active = twelveMonthGoals.includes(pillar);
            return (
              <button
                key={pillar}
                type="button"
                onClick={() => toggleCareerPillar(pillar)}
                className={`px-2 py-0.5 rounded-full text-[10px] font-black border cursor-pointer transition-colors ${
                  active
                    ? 'bg-[#78C681]/30 border-[#78C681] text-[#BBF7D0]'
                    : 'bg-white/10 border-white/20 text-purple-200 hover:bg-white/20'
                }`}
              >
                {active ? `✓ ${pillar}` : pillar}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return null;
};
