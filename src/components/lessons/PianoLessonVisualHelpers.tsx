/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Compact Acoustic Piano Visual Helpers for Lessons 1–90.
 * Zero formula/finger-pattern reminder strips, zero floating clutter, only useful diagrams & interactive tools.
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
        ].map((item) => (
          <span
            key={item.pitch}
            className={`px-3 py-1 rounded-full border transition-all ${
              activePitch === item.pitch
                ? 'bg-[#0EA5E9] text-white border-white shadow-[0_0_14px_rgba(14,165,233,0.7)]'
                : 'bg-white/10 text-purple-100 border-white/20'
            }`}
          >
            {item.label}
          </span>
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
