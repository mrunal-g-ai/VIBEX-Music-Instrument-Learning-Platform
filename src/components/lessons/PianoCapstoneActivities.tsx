/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Compact Interactive Modules for Acoustic Piano Capstone Stage (Lessons 91–100).
 * Keeps UI uncluttered, authentic to acoustic piano, and persistent via localStorage.
 */

import React, { useEffect, useMemo, useState } from 'react';
import { Check, CheckCircle2, ExternalLink, Play, ShieldAlert, Volume2 } from 'lucide-react';
import { PianoBeginnerLesson, PIANO_NOTE_FREQ } from '../../data/pianoBeginnerLessons';
import { INSTRUMENT_SONGS } from '../songs/MultiInstrumentSongStudio';
import { VibexAudioEngine } from '../../services/audioEngine';
import { UnifiedKingdomProgressService } from '../../services/unifiedKingdomProgressService';
import {
  PianoCapstoneWorkspaceState,
  computeMonthlyBudgetTotals,
  loadCapstoneWorkspaceState,
  saveCapstoneWorkspaceState,
} from '../../services/pianoCapstoneStorage';

const vibexAudio = VibexAudioEngine.getInstance();

export type Lesson100PieceId = 'finale_lyrical' | 'finale_classical' | 'finale_contemporary';

export interface PianoCapstoneActivitiesProps {
  lesson: PianoBeginnerLesson;
  seqIdx: number;
  activeBeat: number;
  practicalDone: boolean;
  recordedTakesCount: number;
  onCompleteWorkspace?: () => void;
  onSelectFinalPiece?: (pieceId: Lesson100PieceId) => void;
  onNavigateToSong?: (songId: string) => void;
  onBackToMap?: () => void;
}

const EXTENDED_TECHNIQUES = [
  {
    id: 'harmonics',
    name: 'Harmonics',
    notation: '◇ Diamond notehead above node',
    purpose: 'Produces pure bell-like overtones by lightly touching a string node while pressing the key.',
    previewNotes: ['C3', 'G4'],
  },
  {
    id: 'pizzicato',
    name: 'String Pizzicato',
    notation: 'pizz. marked inside staff',
    purpose: 'Creates short harp-like plucked attacks when a string is gently plucked inside a grand piano.',
    previewNotes: ['D4', 'A4'],
  },
  {
    id: 'prepared',
    name: 'Prepared Piano',
    notation: 'Preparation table in score front',
    purpose: 'Uses composer-specified mutes between specific strings to shift pitch into percussive gamelan colors.',
    previewNotes: ['E4', 'B4'],
  },
  {
    id: 'clusters',
    name: 'Cluster Chords',
    notation: 'Solid black vertical bracket bar',
    purpose: 'Groups adjacent white or black keys with palm or relaxed forearm for dense color blocks.',
    previewNotes: ['C4', 'D4', 'E4'],
  },
  {
    id: 'inside',
    name: 'Inside Strings',
    notation: 'Arc / mallet pictogram on string',
    purpose: 'Soft felt mallets or muted fingers shape ethereal swells directly at authorized interior points.',
    previewNotes: ['C3', 'D4', 'G4'],
  },
] as const;

const SIGNAL_CHAIN_STAGES = [
  {
    id: 'mic',
    stage: 'Microphone',
    purpose: 'Captures acoustic piano sound cleanly',
    detail: 'Place condenser pair 30–60 cm above strings/hammers to capture natural balance without harsh mechanical noise.',
  },
  {
    id: 'preamp',
    stage: 'Preamp / Interface',
    purpose: 'Amplifies & converts to digital',
    detail: 'Set clean input gain so loudest forte chords peak around -12 to -6 dBFS with zero red digital clipping.',
  },
  {
    id: 'daw',
    stage: 'DAW',
    purpose: 'Records, comps & edits takes',
    detail: 'Record multiple clean passes with consistent tempo/tuning and crossfade smoothly at natural phrase pauses.',
  },
  {
    id: 'plugins',
    stage: 'Plug-ins',
    purpose: 'Shapes tone & natural space',
    detail: 'Use subtle low-mid EQ cleanup and light acoustic hall reverb only to support the natural instrument.',
  },
  {
    id: 'mix',
    stage: 'Mix & Export',
    purpose: 'Balances dynamics & standard files',
    detail: 'Archive lossless 24-bit WAV masters alongside MP3/AAC copies cleanly labeled with date, key, and take.',
  },
] as const;

const PORTFOLIO_ROLES = [
  {
    role: 'Performer',
    examples: 'Solo recitals, ensembles, studio sessions',
    skills: 'Repertoire memorization, stage composure, stylistic breadth',
  },
  {
    role: 'Accompanist',
    examples: 'Singers, choirs, strings & winds',
    skills: 'Sight-reading, following breath/tempo, balanced dynamic support',
  },
  {
    role: 'Teacher',
    examples: 'Private studio, community schools, online',
    skills: 'Clear diagnostics, ergonomic habits, patient pacing & curriculum planning',
  },
  {
    role: 'Composer/Arranger',
    examples: 'Media, theatre, church, original solo works',
    skills: 'Voice leading, form structure, notation clarity, timecode pacing',
  },
  {
    role: 'Producer',
    examples: 'Acoustic piano recording, comps, editing',
    skills: 'Mic placement, clean gain staging, take evaluation & file organization',
  },
] as const;

export const PianoCapstoneActivities: React.FC<PianoCapstoneActivitiesProps> = ({
  lesson,
  seqIdx,
  activeBeat,
  practicalDone,
  recordedTakesCount,
  onCompleteWorkspace,
  onSelectFinalPiece,
  onNavigateToSong,
  onBackToMap,
}) => {
  const [workspace, setWorkspace] = useState<PianoCapstoneWorkspaceState>(() =>
    loadCapstoneWorkspaceState()
  );

  // L91 state
  const [extIdx, setExtIdx] = useState(0);
  const [extQuizAnswer, setExtQuizAnswer] = useState<'harmonics' | 'pizzicato' | 'prepared' | null>(null);
  // L93 state
  const [cueMatchAnswer, setCueMatchAnswer] = useState<'entrance' | 'pause' | 'transition' | null>(null);
  // L94 state
  const [stemView, setStemView] = useState<'solo' | 'dialogue'>('solo');
  // L95 state
  const [chainIdx, setChainIdx] = useState(0);
  const [mixFixAnswer, setMixFixAnswer] = useState<'lower_gain' | 'more_reverb' | 'boost_bass' | null>(null);
  // L96 state
  const [clauseAnswer, setClauseAnswer] = useState<'rights' | 'exclusivity' | 'tempo' | null>(null);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  // L98 state
  const [inspectedRoleIdx, setInspectedRoleIdx] = useState(0);

  useEffect(() => {
    setSavedNotice(null);
  }, [lesson.lessonNumber]);

  const updateWorkspace = (updater: (prev: PianoCapstoneWorkspaceState) => PianoCapstoneWorkspaceState) => {
    setWorkspace((prev) => {
      const next = updater(prev);
      saveCapstoneWorkspaceState(next);
      return next;
    });
  };

  const playNoteList = (pitches: readonly string[]) => {
    pitches.forEach((p, idx) => {
      const info = PIANO_NOTE_FREQ[p];
      if (!info) return;
      window.setTimeout(() => {
        vibexAudio.playInstrumentNote('keyboard', info.freq, 520, 0.72);
      }, idx * 140);
    });
  };

  const keyboardStats = useMemo(() => {
    try {
      return UnifiedKingdomProgressService.getInstance().getInstrumentStats('keyboard');
    } catch {
      return { completedCount: 0, totalCount: 100 };
    }
  }, [practicalDone]);

  // ── LESSON 91: EXTENDED PIANO TECHNIQUES ──
  if (lesson.visualFocus === 'extended_techniques') {
    const activeTech = EXTENDED_TECHNIQUES[extIdx];
    return (
      <div
        data-testid="piano-visual-extended-techniques"
        className="w-full max-w-2xl mx-auto rounded-2xl bg-[#180E42]/75 border border-[#C4B5FD]/30 p-3 flex flex-col gap-2.5"
      >
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {EXTENDED_TECHNIQUES.map((t, idx) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setExtIdx(idx)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-black border cursor-pointer ${
                extIdx === idx
                  ? 'bg-[#F6D781] text-[#1E104E] border-white'
                  : 'bg-white/10 text-purple-100 border-white/20'
              }`}
            >
              {t.name}
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 px-2">
          <svg viewBox="0 0 120 56" className="w-28 h-14 shrink-0 rounded-lg bg-[#110A2B] border border-white/15" aria-label={activeTech.name}>
            {[16, 24, 32, 40].map((y) => (
              <line key={y} x1="12" y1={y} x2="108" y2={y} stroke="rgba(255,255,255,0.38)" strokeWidth="1.2" />
            ))}
            {activeTech.id === 'harmonics' && (
              <>
                <polygon points="56,16 64,24 56,32 48,24" fill="none" stroke="#38BDF8" strokeWidth="2.2" />
                <text x="72" y="28" fill="#FEF08A" fontSize="9" fontWeight="bold">node ◇</text>
              </>
            )}
            {activeTech.id === 'pizzicato' && (
              <>
                <circle cx="48" cy="32" r="5" fill="#F4607B" />
                <text x="58" y="22" fill="#FEF08A" fontSize="10" fontWeight="bold">pizz.</text>
              </>
            )}
            {activeTech.id === 'prepared' && (
              <>
                <rect x="44" y="14" width="12" height="28" rx="2" fill="none" stroke="#F6D781" strokeWidth="2" />
                <text x="64" y="32" fill="#BAE6FD" fontSize="9" fontWeight="bold">prep.</text>
              </>
            )}
            {activeTech.id === 'clusters' && (
              <>
                <rect x="44" y="16" width="14" height="24" rx="3" fill="#0EA5E9" opacity="0.85" />
                <text x="64" y="32" fill="#FEF08A" fontSize="9" fontWeight="bold">cluster</text>
              </>
            )}
            {activeTech.id === 'inside' && (
              <>
                <path d="M36,40 Q56,12 78,36" fill="none" stroke="#78C681" strokeWidth="2.2" />
                <text x="76" y="24" fill="#DDD6FE" fontSize="8" fontWeight="bold">mute</text>
              </>
            )}
          </svg>

          <div className="flex-1 text-left text-xs space-y-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-black text-[#F6D781]">{activeTech.notation}</span>
              <button
                type="button"
                onClick={() => playNoteList(activeTech.previewNotes)}
                className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#38BDF8]/25 border border-[#38BDF8]/50 text-[#BAE6FD] text-[10px] font-black cursor-pointer"
              >
                <Volume2 className="w-3 h-3" /> Preview Sound
              </button>
            </div>
            <p className="text-purple-100 leading-snug">{activeTech.purpose}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-white/15 text-[11px]">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-bold text-purple-200">Which marking asks to lightly touch a string node?</span>
            {(['harmonics', 'pizzicato', 'prepared'] as const).map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setExtQuizAnswer(opt)}
                className={`px-2 py-0.5 rounded-full font-black border cursor-pointer capitalize ${
                  extQuizAnswer === opt
                    ? opt === 'harmonics'
                      ? 'bg-[#78C681] text-[#0E2411] border-white'
                      : 'bg-[#F4607B] text-white border-white'
                    : 'bg-white/10 text-purple-100 border-white/20'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        <div
          data-testid="piano-l91-safety-note"
          className="flex items-start gap-2 rounded-xl bg-[#2A153E]/85 border border-[#F4607B]/40 px-2.5 py-1.5 text-[11px] text-rose-100"
        >
          <ShieldAlert className="w-4 h-4 text-[#F4607B] shrink-0 mt-0.5" />
          <span>
            Instrument safety: never insert objects or contact strings without owner authorization,
            qualified technician/teacher supervision, and explicit composer score guidance.
          </span>
        </div>
      </div>
    );
  }

  // ── LESSON 92: COMPLEX RHYTHM & CONTEMPORARY NOTATION ──
  if (lesson.visualFocus === 'complex_rhythm_notation') {
    const stepLabels = ['1', '2', '3', '1', '2', '3', '1', '2', 't1', 't2', 't3', '1'];
    return (
      <div
        data-testid="piano-visual-complex-rhythm"
        className="w-full max-w-2xl mx-auto rounded-2xl bg-[#180E42]/75 border border-[#C4B5FD]/30 px-3 py-2.5 flex flex-col gap-2"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-black">
          <span className="text-[#F6D781]">Meters: 3/4 → 5/8 (3+2) → 4/4 (3-Triplet)</span>
          <span className="text-purple-200">Pulse {activeBeat}/4</span>
        </div>

        <div className="grid grid-cols-12 gap-1 items-center text-center">
          {stepLabels.map((lbl, idx) => {
            const isCur = !practicalDone && seqIdx === idx;
            const meterTag = idx === 0 ? '3/4' : idx === 3 ? '5/8' : idx === 8 ? '4/4 ³' : '';
            return (
              <div key={idx} className="flex flex-col items-center gap-0.5">
                <span className="h-3.5 text-[9px] font-black text-[#BAE6FD]">{meterTag}</span>
                <span
                  className={`w-full py-1 rounded-lg text-[10px] font-black border ${
                    isCur
                      ? 'bg-[#0EA5E9] text-white border-[#BAE6FD] shadow-[0_0_8px_rgba(14,165,233,0.7)]'
                      : idx < seqIdx || practicalDone
                      ? 'bg-[#78C681]/35 text-emerald-100 border-[#78C681]/50'
                      : 'bg-white/10 text-purple-100 border-white/15'
                  }`}
                >
                  {lbl}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // ── LESSON 93: CROSS-ARTS COLLABORATION ──
  if (lesson.visualFocus === 'cross_arts_collaboration') {
    const cues = [
      { id: 'c1', time: '0:00', visual: 'Dancer Enters Downstage', music: 'Entrance · Cmaj7' },
      { id: 'c2', time: '0:08', visual: 'Actor Spoken Monologue', music: 'Breath Pause · Space' },
      { id: 'c3', time: '0:16', visual: 'Amber Stage Lighting Shift', music: 'Transition · Fmaj' },
      { id: 'c4', time: '0:24', visual: 'Curtain Tableau Fade', music: 'Curtain Close · Cmaj9' },
    ];
    return (
      <div
        data-testid="piano-visual-cross-arts"
        className="w-full max-w-2xl mx-auto rounded-2xl bg-[#180E42]/75 border border-[#C4B5FD]/30 p-3 flex flex-col gap-2"
      >
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {cues.map((cue, idx) => {
            const isCur = !practicalDone && seqIdx === idx;
            return (
              <div
                key={cue.id}
                className={`rounded-xl border px-2.5 py-2 text-left transition-all ${
                  isCur
                    ? 'bg-[#0EA5E9]/25 border-[#38BDF8] shadow-md'
                    : idx < seqIdx || practicalDone
                    ? 'bg-[#78C681]/20 border-[#78C681]/50'
                    : 'bg-white/5 border-white/15'
                }`}
              >
                <div className="text-[10px] font-black text-[#F6D781]">{cue.time}</div>
                <div className="text-[11px] font-bold text-white leading-tight">{cue.visual}</div>
                <div className="text-[10px] text-[#BAE6FD] mt-0.5">{cue.music}</div>
              </div>
            );
          })}
        </div>
        <div className="flex flex-wrap items-center gap-2 text-[11px] pt-1 border-t border-white/15">
          <span className="font-bold text-purple-200">Stage cue at 0:08 monologue calls for:</span>
          {(['entrance', 'pause', 'transition'] as const).map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => setCueMatchAnswer(opt)}
              className={`px-2.5 py-0.5 rounded-full font-black border cursor-pointer capitalize ${
                cueMatchAnswer === opt
                  ? opt === 'pause'
                    ? 'bg-[#78C681] text-[#0E2411] border-white'
                    : 'bg-[#F4607B] text-white border-white'
                  : 'bg-white/10 text-purple-100 border-white/20'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>
    );
  }

  // ── LESSON 94: ARRANGING FOR MEDIA ──
  if (lesson.visualFocus === 'media_arranging') {
    const moods = ['Mystery', 'Hopeful', 'Urgent'] as const;
    return (
      <div
        data-testid="piano-visual-media-arranging"
        className="w-full max-w-2xl mx-auto rounded-2xl bg-[#180E42]/75 border border-[#C4B5FD]/30 p-3 flex flex-col gap-2 text-xs"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-black text-[#F6D781]">Scene (60s): Harbour Lantern · Mood:</span>
          <div className="flex flex-wrap items-center gap-1.5">
            {moods.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => updateWorkspace((w) => ({ ...w, mediaSceneMood: m }))}
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-black border cursor-pointer ${
                  workspace.mediaSceneMood === m
                    ? 'bg-[#F6D781] text-[#1E104E] border-white'
                    : 'bg-white/10 text-purple-100 border-white/20'
                }`}
              >
                {m}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setStemView((s) => (s === 'solo' ? 'dialogue' : 'solo'))}
              className="px-2.5 py-0.5 rounded-full text-[11px] font-black bg-white/10 border border-white/25 text-[#BAE6FD] cursor-pointer"
            >
              Stem: {stemView === 'solo' ? 'Full Piano' : 'Under-Dialogue Sparse'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <label className="flex flex-col gap-1 bg-white/5 rounded-xl p-2 border border-white/15">
            <span className="text-[10px] font-black text-[#BAE6FD]">0:00–0:20 Beginning</span>
            <input
              type="text"
              value={workspace.mediaCueIntroNote}
              onChange={(e) =>
                updateWorkspace((w) => ({ ...w, mediaCueIntroNote: e.target.value }))
              }
              className="bg-[#120A30] border border-white/20 rounded-lg px-2 py-1 text-[11px] text-white"
            />
          </label>
          <label className="flex flex-col gap-1 bg-white/5 rounded-xl p-2 border border-white/15">
            <span className="text-[10px] font-black text-[#F6D781]">0:20–0:42 Build</span>
            <input
              type="text"
              value={workspace.mediaCueBuildNote}
              onChange={(e) =>
                updateWorkspace((w) => ({ ...w, mediaCueBuildNote: e.target.value }))
              }
              className="bg-[#120A30] border border-white/20 rounded-lg px-2 py-1 text-[11px] text-white"
            />
          </label>
          <label className="flex flex-col gap-1 bg-white/5 rounded-xl p-2 border border-white/15">
            <span className="text-[10px] font-black text-[#78C681]">0:42–1:00 Ending</span>
            <input
              type="text"
              value={workspace.mediaCueEndingNote}
              onChange={(e) =>
                updateWorkspace((w) => ({ ...w, mediaCueEndingNote: e.target.value }))
              }
              className="bg-[#120A30] border border-white/20 rounded-lg px-2 py-1 text-[11px] text-white"
            />
          </label>
        </div>
      </div>
    );
  }

  // ── LESSON 95: MUSIC PRODUCTION BASICS ──
  if (lesson.visualFocus === 'music_production') {
    const activeStage = SIGNAL_CHAIN_STAGES[chainIdx];
    return (
      <div
        data-testid="piano-visual-music-production"
        className="w-full max-w-2xl mx-auto rounded-2xl bg-[#180E42]/75 border border-[#C4B5FD]/30 p-3 flex flex-col gap-2 text-xs"
      >
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {SIGNAL_CHAIN_STAGES.map((st, idx) => (
            <button
              key={st.id}
              type="button"
              onClick={() => setChainIdx(idx)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-black border cursor-pointer ${
                chainIdx === idx
                  ? 'bg-[#F6D781] text-[#1E104E] border-white'
                  : 'bg-white/10 text-purple-100 border-white/20'
              }`}
            >
              {idx + 1}. {st.stage}
            </button>
          ))}
        </div>
        <div className="rounded-xl bg-[#120A30]/80 border border-white/15 px-3 py-2 text-left">
          <div className="font-black text-[#BAE6FD]">{activeStage.stage} — {activeStage.purpose}</div>
          <div className="text-[11px] text-purple-100 mt-0.5">{activeStage.detail}</div>
        </div>
        <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px]">
          <span className="font-bold text-purple-200">Recording meters flash red clipping on forte chords:</span>
          {[
            { id: 'lower_gain', label: 'Lower Preamp Gain' },
            { id: 'more_reverb', label: 'Add Reverb' },
            { id: 'boost_bass', label: 'Boost Bass EQ' },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setMixFixAnswer(opt.id as typeof mixFixAnswer)}
              className={`px-2.5 py-0.5 rounded-full font-black border cursor-pointer ${
                mixFixAnswer === opt.id
                  ? opt.id === 'lower_gain'
                    ? 'bg-[#78C681] text-[#0E2411] border-white'
                    : 'bg-[#F4607B] text-white border-white'
                  : 'bg-white/10 text-purple-100 border-white/20'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    );
  }

  // ── LESSON 96: THE MUSIC BUSINESS ──
  if (lesson.visualFocus === 'music_business') {
    const totals = computeMonthlyBudgetTotals(workspace.budget);
    const updateBudgetField = (field: keyof PianoCapstoneWorkspaceState['budget'], rawVal: string) => {
      const val = Math.max(0, Number(rawVal) || 0);
      updateWorkspace((w) => ({
        ...w,
        budget: { ...w.budget, [field]: val },
      }));
    };

    return (
      <div
        data-testid="piano-visual-music-business"
        className="w-full max-w-2xl mx-auto rounded-2xl bg-[#180E42]/75 border border-[#C4B5FD]/30 p-3.5 flex flex-col gap-3 text-xs"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div className="rounded-xl bg-[#120A30]/80 border border-white/15 p-2.5 space-y-1.5">
            <div className="font-black text-[#F6D781]">Rights & Contract Check</div>
            <p className="text-[11px] text-purple-100 leading-snug">
              Scenario: A sample session contract prevents you from recording for anyone else for 3 years.
              Which clause needs careful review?
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {[
                { id: 'rights', label: 'Sheet Margins' },
                { id: 'exclusivity', label: 'Exclusivity & Term' },
                { id: 'tempo', label: 'Key Signature' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setClauseAnswer(opt.id as typeof clauseAnswer)}
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-black border cursor-pointer ${
                    clauseAnswer === opt.id
                      ? opt.id === 'exclusivity'
                        ? 'bg-[#78C681] text-[#0E2411] border-white'
                        : 'bg-[#F4607B] text-white border-white'
                      : 'bg-white/10 text-purple-100 border-white/20'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <div className="text-[10px] text-purple-300 pt-1">
              Composition copyright covers sheet notes & lyrics; master rights cover the recorded audio.
            </div>
          </div>

          <div className="rounded-xl bg-[#120A30]/80 border border-white/15 p-2.5 space-y-1.5">
            <div className="flex items-center justify-between font-black">
              <span className="text-[#BAE6FD]">Monthly Budget</span>
              <span className={totals.netBalance >= 0 ? 'text-[#78C681]' : 'text-[#F4607B]'}>
                Net: ${totals.netBalance}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-1.5 text-[11px]">
              <label className="flex flex-col">
                <span className="text-purple-200 text-[10px]">Teaching ($)</span>
                <input
                  type="number"
                  min={0}
                  value={workspace.budget.teachingIncome}
                  onChange={(e) => updateBudgetField('teachingIncome', e.target.value)}
                  className="bg-white/10 border border-white/20 rounded px-2 py-0.5 text-white"
                />
              </label>
              <label className="flex flex-col">
                <span className="text-purple-200 text-[10px]">Gigs / Accomp ($)</span>
                <input
                  type="number"
                  min={0}
                  value={workspace.budget.performanceIncome}
                  onChange={(e) => updateBudgetField('performanceIncome', e.target.value)}
                  className="bg-white/10 border border-white/20 rounded px-2 py-0.5 text-white"
                />
              </label>
              <label className="flex flex-col">
                <span className="text-purple-200 text-[10px]">Tuning / Gear ($)</span>
                <input
                  type="number"
                  min={0}
                  value={workspace.budget.maintenanceExpense}
                  onChange={(e) => updateBudgetField('maintenanceExpense', e.target.value)}
                  className="bg-white/10 border border-white/20 rounded px-2 py-0.5 text-white"
                />
              </label>
              <label className="flex flex-col">
                <span className="text-purple-200 text-[10px]">Travel ($)</span>
                <input
                  type="number"
                  min={0}
                  value={workspace.budget.travelExpense}
                  onChange={(e) => updateBudgetField('travelExpense', e.target.value)}
                  className="bg-white/10 border border-white/20 rounded px-2 py-0.5 text-white"
                />
              </label>
            </div>
          </div>
        </div>

        <label className="flex flex-col gap-1">
          <span className="text-[11px] font-black text-purple-200">
            One-Page Business Plan (Income, Expenses & Booking/Marketing Calendar)
          </span>
          <textarea
            rows={2}
            placeholder="Outline your teaching, performance streams, expenses, and monthly booking routine..."
            value={workspace.businessPlanNotes}
            onChange={(e) =>
              updateWorkspace((w) => ({ ...w, businessPlanNotes: e.target.value }))
            }
            className="w-full rounded-xl bg-[#120A30] border border-white/20 px-2.5 py-1.5 text-xs text-white"
          />
        </label>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[10px] text-purple-300">
            Educational planning overview only — not legal or financial advice.
          </span>
          <button
            type="button"
            data-testid="piano-workspace-complete-btn"
            onClick={() => {
              saveCapstoneWorkspaceState(workspace);
              setSavedNotice('Business plan saved.');
              onCompleteWorkspace?.();
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-2xl bg-[#78C681] text-[#0E2411] font-black text-xs cursor-pointer shadow-md"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{savedNotice || 'Save Plan & Complete Lesson'}</span>
          </button>
        </div>
      </div>
    );
  }

  // ── LESSON 97: BUILDING AN AUDIENCE ──
  if (lesson.visualFocus === 'building_audience') {
    const focusTypes = [
      'Performance Clip',
      'Rehearsal Process',
      'Original Arrangement',
      'Small Local Show',
    ] as const;

    return (
      <div
        data-testid="piano-visual-building-audience"
        className="w-full max-w-2xl mx-auto rounded-2xl bg-[#180E42]/75 border border-[#C4B5FD]/30 p-3.5 flex flex-col gap-3 text-xs"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <label className="flex flex-col gap-1">
            <span className="text-[10px] font-black text-[#F6D781]">Musical Identity</span>
            <input
              type="text"
              placeholder="e.g. Lyrical acoustic & original arrangements"
              value={workspace.musicalIdentity}
              onChange={(e) =>
                updateWorkspace((w) => ({ ...w, musicalIdentity: e.target.value }))
              }
              className="rounded-lg bg-[#120A30] border border-white/20 px-2.5 py-1 text-white"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-[10px] font-black text-[#BAE6FD]">Preferred Listeners & Direct Contact</span>
            <input
              type="text"
              placeholder="e.g. Chamber listeners + monthly email list"
              value={workspace.preferredAudience}
              onChange={(e) =>
                updateWorkspace((w) => ({ ...w, preferredAudience: e.target.value }))
              }
              className="rounded-lg bg-[#120A30] border border-white/20 px-2.5 py-1 text-white"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {workspace.releaseCalendar.map((item, idx) => (
            <div key={item.month} className="rounded-xl bg-[#120A30]/80 border border-white/15 p-2 space-y-1.5">
              <div className="text-[10px] font-black text-[#F6D781]">Month {item.month}</div>
              <select
                value={item.focusType}
                onChange={(e) => {
                  const val = e.target.value as (typeof focusTypes)[number];
                  updateWorkspace((w) => ({
                    ...w,
                    releaseCalendar: w.releaseCalendar.map((r, rIdx) =>
                      rIdx === idx ? { ...r, focusType: val } : r
                    ),
                  }));
                }}
                className="w-full rounded bg-[#1D124B] border border-white/20 px-2 py-1 text-[11px] text-white"
              >
                {focusTypes.map((ft) => (
                  <option key={ft} value={ft}>{ft}</option>
                ))}
              </select>
              <input
                type="text"
                placeholder="Release / show idea..."
                value={item.releaseTitle}
                onChange={(e) => {
                  const val = e.target.value;
                  updateWorkspace((w) => ({
                    ...w,
                    releaseCalendar: w.releaseCalendar.map((r, rIdx) =>
                      rIdx === idx ? { ...r, releaseTitle: val } : r
                    ),
                  }));
                }}
                className="w-full rounded bg-white/10 border border-white/15 px-2 py-1 text-[11px] text-white"
              />
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[10px] text-purple-300">
            Personal release & email-list calendar only (no external posting).
          </span>
          <button
            type="button"
            data-testid="piano-workspace-complete-btn"
            onClick={() => {
              saveCapstoneWorkspaceState(workspace);
              setSavedNotice('3-month release plan saved.');
              onCompleteWorkspace?.();
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-2xl bg-[#78C681] text-[#0E2411] font-black text-xs cursor-pointer shadow-md"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{savedNotice || 'Save Plan & Complete Lesson'}</span>
          </button>
        </div>
      </div>
    );
  }

  // ── LESSON 98: SPECIALIZATION & PORTFOLIO CAREER ──
  if (lesson.visualFocus === 'specialization_portfolio') {
    const activeRoleInfo = PORTFOLIO_ROLES[inspectedRoleIdx];
    const toggleSupporting = (role: string) => {
      if (role === workspace.primaryRole) return;
      updateWorkspace((w) => {
        const exists = w.supportingRoles.includes(role);
        const nextSupporting = exists
          ? w.supportingRoles.filter((r) => r !== role)
          : [...w.supportingRoles, role].slice(-2);
        return { ...w, supportingRoles: nextSupporting };
      });
    };

    return (
      <div
        data-testid="piano-visual-specialization-portfolio"
        className="w-full max-w-2xl mx-auto rounded-2xl bg-[#180E42]/75 border border-[#C4B5FD]/30 p-3.5 flex flex-col gap-3 text-xs"
      >
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {PORTFOLIO_ROLES.map((r, idx) => (
            <button
              key={r.role}
              type="button"
              onClick={() => setInspectedRoleIdx(idx)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-black border cursor-pointer ${
                inspectedRoleIdx === idx
                  ? 'bg-[#F6D781] text-[#1E104E] border-white'
                  : 'bg-white/10 text-purple-100 border-white/20'
              }`}
            >
              {r.role}
            </button>
          ))}
        </div>

        <div className="rounded-xl bg-[#120A30]/80 border border-white/15 px-3 py-2 text-left">
          <div className="font-black text-[#BAE6FD]">{activeRoleInfo.role}: {activeRoleInfo.examples}</div>
          <div className="text-[11px] text-purple-100 mt-0.5">Core Skills: {activeRoleInfo.skills}</div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div className="rounded-xl bg-white/5 border border-white/15 p-2 space-y-1.5">
            <div className="text-[10px] font-black text-[#F6D781]">1. Primary Specialization</div>
            <div className="flex flex-wrap gap-1">
              {PORTFOLIO_ROLES.map((r) => (
                <button
                  key={r.role}
                  type="button"
                  onClick={() =>
                    updateWorkspace((w) => ({
                      ...w,
                      primaryRole: r.role,
                      supportingRoles: w.supportingRoles.filter((sr) => sr !== r.role),
                    }))
                  }
                  className={`px-2 py-0.5 rounded-full text-[11px] font-black border cursor-pointer ${
                    workspace.primaryRole === r.role
                      ? 'bg-[#F4607B] text-white border-white'
                      : 'bg-white/10 text-purple-100 border-white/20'
                  }`}
                >
                  {r.role}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-white/5 border border-white/15 p-2 space-y-1.5">
            <div className="text-[10px] font-black text-[#78C681]">2. Two Supporting Income Streams</div>
            <div className="flex flex-wrap gap-1">
              {PORTFOLIO_ROLES.map((r) => {
                const selected = workspace.supportingRoles.includes(r.role);
                const disabled = workspace.primaryRole === r.role;
                return (
                  <button
                    key={r.role}
                    type="button"
                    disabled={disabled}
                    onClick={() => toggleSupporting(r.role)}
                    className={`px-2 py-0.5 rounded-full text-[11px] font-black border ${
                      disabled
                        ? 'bg-white/5 text-white/30 border-white/10 cursor-not-allowed'
                        : selected
                        ? 'bg-[#78C681] text-[#0E2411] border-white cursor-pointer'
                        : 'bg-white/10 text-purple-100 border-white/20 cursor-pointer'
                    }`}
                  >
                    {r.role}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] text-purple-200">
            Selected: {workspace.primaryRole || 'Choose primary'} ·{' '}
            {workspace.supportingRoles.length > 0 ? workspace.supportingRoles.join(' + ') : 'Choose 2 supporting'}
          </span>
          <button
            type="button"
            data-testid="piano-workspace-complete-btn"
            onClick={() => {
              saveCapstoneWorkspaceState(workspace);
              setSavedNotice('Portfolio career profile saved.');
              onCompleteWorkspace?.();
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-2xl bg-[#78C681] text-[#0E2411] font-black text-xs cursor-pointer shadow-md"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{savedNotice || 'Save Profile & Complete Lesson'}</span>
          </button>
        </div>
      </div>
    );
  }

  // ── LESSON 99: THE CAPSTONE PROJECT ──
  if (lesson.visualFocus === 'capstone_project') {
    const pianoSongs = INSTRUMENT_SONGS.keyboard;
    const toggleSong = (id: string) => {
      updateWorkspace((w) => ({
        ...w,
        selectedSongIds: w.selectedSongIds.includes(id)
          ? w.selectedSongIds.filter((s) => s !== id)
          : [...w.selectedSongIds, id],
      }));
    };

    const checklistItems: Array<{ key: keyof PianoCapstoneWorkspaceState['capstoneChecklist']; label: string }> = [
      { key: 'threePeriods', label: '3+ Periods / Genres' },
      { key: 'originalWork', label: '1 Original Composition' },
      { key: 'collaborativePerf', label: 'Collaborative Performance' },
      { key: 'recordingReviewed', label: 'Recorded Take Reviewed' },
      { key: 'programmeNotesWritten', label: 'Programme Notes' },
    ];

    return (
      <div
        data-testid="piano-visual-capstone-project"
        className="w-full max-w-2xl mx-auto rounded-2xl bg-[#180E42]/75 border border-[#C4B5FD]/30 p-3 flex flex-col gap-2.5 text-xs"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-black text-[#F6D781]">20–30 Min Capstone Repertoire (From Songs)</span>
          <span className="text-[10px] text-purple-200">
            Takes recorded here: {recordedTakesCount}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {pianoSongs.map((song) => {
            const active = workspace.selectedSongIds.includes(song.id);
            return (
              <div key={song.id} className="inline-flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => toggleSong(song.id)}
                  className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-black border cursor-pointer ${
                    active
                      ? 'bg-[#78C681] text-[#0E2411] border-white'
                      : 'bg-white/10 text-purple-100 border-white/20'
                  }`}
                >
                  {active && <Check className="w-3 h-3" />}
                  <span>{song.title.split(' (')[0]}</span>
                </button>
                {onNavigateToSong && (
                  <button
                    type="button"
                    title={`Open ${song.title} in Songs`}
                    onClick={() => onNavigateToSong(song.id)}
                    className="p-1 rounded-full bg-white/10 text-[#BAE6FD] hover:bg-white/20 cursor-pointer"
                  >
                    <ExternalLink className="w-3 h-3" />
                  </button>
                )}
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <input
            type="text"
            placeholder="Original composition / arrangement title..."
            value={workspace.originalCompositionTitle}
            onChange={(e) =>
              updateWorkspace((w) => ({ ...w, originalCompositionTitle: e.target.value }))
            }
            className="rounded-lg bg-[#120A30] border border-white/20 px-2.5 py-1 text-white"
          />
          <input
            type="text"
            placeholder="Collaborative partner & instrumentation..."
            value={workspace.collaborativeDetails}
            onChange={(e) =>
              updateWorkspace((w) => ({ ...w, collaborativeDetails: e.target.value }))
            }
            className="rounded-lg bg-[#120A30] border border-white/20 px-2.5 py-1 text-white"
          />
        </div>

        <textarea
          rows={2}
          placeholder="Programme notes: explain your interpretive and stylistic choices..."
          value={workspace.programmeNotes}
          onChange={(e) =>
            updateWorkspace((w) => ({ ...w, programmeNotes: e.target.value }))
          }
          className="w-full rounded-lg bg-[#120A30] border border-white/20 px-2.5 py-1 text-white"
        />

        <div className="flex flex-wrap items-center gap-2 pt-0.5">
          {checklistItems.map((item) => {
            const checked =
              item.key === 'recordingReviewed'
                ? workspace.capstoneChecklist.recordingReviewed || recordedTakesCount > 0
                : item.key === 'collaborativePerf'
                ? workspace.collaborativeConfirmed
                : workspace.capstoneChecklist[item.key];
            return (
              <button
                key={item.key}
                type="button"
                onClick={() =>
                  updateWorkspace((w) =>
                    item.key === 'collaborativePerf'
                      ? {
                          ...w,
                          collaborativeConfirmed: !w.collaborativeConfirmed,
                          capstoneChecklist: {
                            ...w.capstoneChecklist,
                            collaborativePerf: !w.collaborativeConfirmed,
                          },
                        }
                      : {
                          ...w,
                          capstoneChecklist: {
                            ...w.capstoneChecklist,
                            [item.key]: !w.capstoneChecklist[item.key],
                          },
                        }
                  )
                }
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black border cursor-pointer ${
                  checked
                    ? 'bg-[#78C681] text-[#0E2411] border-white'
                    : 'bg-white/10 text-purple-200 border-white/20'
                }`}
              >
                {checked && <Check className="w-2.5 h-2.5" />}
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // ── LESSON 100: ARTISTIC MASTERY & LIFELONG GROWTH ──
  if (lesson.visualFocus === 'artistic_mastery') {
    const finaleOptions: Array<{ id: Lesson100PieceId; label: string }> = [
      { id: 'finale_lyrical', label: 'Lyrical Cmaj9 Expression' },
      { id: 'finale_classical', label: 'Classical Balance Etude' },
      { id: 'finale_contemporary', label: 'Contemporary Polychord' },
    ];

    if (practicalDone) {
      return (
        <div
          data-testid="piano-mastery-completion-screen"
          className="w-full max-w-2xl mx-auto rounded-2xl bg-gradient-to-br from-[#2B1761]/90 via-[#1D124B]/90 to-[#391B5A]/90 border border-[#F6D781]/60 p-4 text-center flex flex-col items-center gap-2 shadow-xl"
        >
          <div className="text-sm sm:text-base font-black text-[#F6D781]">
            Piano Artistic Mastery Complete — Lesson 100 of 100
          </div>
          <p className="text-xs text-purple-100 max-w-lg leading-relaxed">
            {keyboardStats.completedCount >= keyboardStats.totalCount
              ? `You completed all ${keyboardStats.totalCount} acoustic piano lessons (${keyboardStats.completedCount} / ${keyboardStats.totalCount} completed).`
              : `Lesson 100 complete (${keyboardStats.completedCount} / ${keyboardStats.totalCount} lessons logged across Piano Kingdom).`}{' '}
            Keep curious about scores, protect your hands and hearing, mentor others, and enjoy a lifelong conversation with the piano.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
            {onBackToMap && (
              <button
                type="button"
                onClick={onBackToMap}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-2xl bg-gradient-to-r from-[#F6D781] to-[#F4607B] text-[#1E104E] font-black text-xs cursor-pointer shadow-md"
              >
                <Play className="w-3.5 h-3.5" /> Return to Piano Kingdom
              </button>
            )}
          </div>
        </div>
      );
    }

    return (
      <div
        data-testid="piano-visual-artistic-mastery"
        className="w-full max-w-2xl mx-auto rounded-2xl bg-[#180E42]/75 border border-[#C4B5FD]/30 p-3 flex flex-col gap-2.5 text-xs"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-black text-[#F6D781]">
            Final Performance ({keyboardStats.completedCount}/{keyboardStats.totalCount} completed)
          </span>
          <div className="flex flex-wrap gap-1">
            {finaleOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  updateWorkspace((w) => ({ ...w, selectedFinalPieceId: opt.id }));
                  onSelectFinalPiece?.(opt.id);
                }}
                className={`px-2 py-0.5 rounded-full text-[10px] font-black border cursor-pointer ${
                  workspace.selectedFinalPieceId === opt.id
                    ? 'bg-[#0EA5E9] text-white border-[#BAE6FD]'
                    : 'bg-white/10 text-purple-100 border-white/20'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <input
            type="text"
            placeholder="Artistic strengths (e.g. lyrical voicing, rhythm)..."
            value={workspace.artisticStrengths}
            onChange={(e) =>
              updateWorkspace((w) => ({ ...w, artisticStrengths: e.target.value }))
            }
            className="rounded-lg bg-[#120A30] border border-white/20 px-2.5 py-1 text-white"
          />
          <input
            type="text"
            placeholder="Areas for growth & hand/hearing care..."
            value={workspace.growthAreas}
            onChange={(e) =>
              updateWorkspace((w) => ({ ...w, growthAreas: e.target.value }))
            }
            className="rounded-lg bg-[#120A30] border border-white/20 px-2.5 py-1 text-white"
          />
          <input
            type="text"
            placeholder="1-Year Development Plan..."
            value={workspace.oneYearPlan}
            onChange={(e) =>
              updateWorkspace((w) => ({ ...w, oneYearPlan: e.target.value }))
            }
            className="rounded-lg bg-[#120A30] border border-white/20 px-2.5 py-1 text-white"
          />
          <input
            type="text"
            placeholder="5-Year Musical Vision..."
            value={workspace.fiveYearVision}
            onChange={(e) =>
              updateWorkspace((w) => ({ ...w, fiveYearVision: e.target.value }))
            }
            className="rounded-lg bg-[#120A30] border border-white/20 px-2.5 py-1 text-white"
          />
        </div>

        <div className="text-[10px] text-purple-200 flex flex-wrap items-center justify-between gap-2">
          <span>Capstone daily mix: 15m Maintenance · 30m Repertoire · 15m Collab · 15m Recording · 10m Study</span>
        </div>
      </div>
    );
  }

  return null;
};
