/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Interactive Advanced Guitar Modules (Lessons 21–30).
 * Supports both Section 1 ('learn') and Section 2 ('practice') with
 * authentic topic-specific controls, real Web Audio synthesis, and honest
 * MediaRecorder recording (never simulated).
 */

import React, { useEffect, useRef, useState } from 'react';
import { Mic, MicOff, Play, Square, Volume2 } from 'lucide-react';
import { NoteGuide } from '../../types/vibex';
import { VibexAudioEngine } from '../../services/audioEngine';

const GUITAR_STRING_BASE = [82.41, 110.0, 146.83, 196.0, 246.94, 329.63]; // E2..E4
const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const OPEN_MIDI = [40, 45, 50, 55, 59, 64];

function makeNote(id: string, stringIndex: number, fret: number, finger: number, startTimeMs = 0): NoteGuide {
  const midi = OPEN_MIDI[stringIndex] + fret;
  return {
    id,
    name: `${NOTE_NAMES[midi % 12]}${Math.floor(midi / 12) - 1}`,
    frequency: Number((GUITAR_STRING_BASE[stringIndex] * Math.pow(2, fret / 12)).toFixed(2)),
    durationMs: 550,
    stringIndex,
    fret,
    finger,
    startTimeMs,
  };
}

interface ModeDef {
  name: string;
  formula: string;
  characteristic: string;
  mood: string;
  bassFreq: number;
  notes: NoteGuide[];
}

const C_MAJOR_MODES: ModeDef[] = [
  {
    name: 'C Ionian',
    formula: '1 2 3 4 5 6 7',
    characteristic: 'Major 7th (B)',
    mood: 'Bright, resolved',
    bassFreq: 130.81,
    notes: [
      makeNote('m-ion-1', 1, 3, 2, 0),
      makeNote('m-ion-2', 1, 5, 4, 400),
      makeNote('m-ion-3', 2, 2, 1, 800),
      makeNote('m-ion-4', 2, 3, 2, 1200),
      makeNote('m-ion-5', 2, 5, 4, 1600),
      makeNote('m-ion-6', 3, 2, 1, 2000),
      makeNote('m-ion-7', 3, 4, 3, 2400),
      makeNote('m-ion-8', 3, 5, 4, 2800),
    ],
  },
  {
    name: 'D Dorian',
    formula: '1 2 ♭3 4 5 6 ♭7',
    characteristic: 'Natural 6th (B)',
    mood: 'Soulful, jazzy minor',
    bassFreq: 146.83,
    notes: [
      makeNote('m-dor-1', 1, 5, 1, 0),
      makeNote('m-dor-2', 1, 7, 3, 400),
      makeNote('m-dor-3', 1, 8, 4, 800),
      makeNote('m-dor-4', 2, 5, 1, 1200),
      makeNote('m-dor-5', 2, 7, 3, 1600),
      makeNote('m-dor-6', 3, 4, 1, 2000),
      makeNote('m-dor-7', 3, 5, 2, 2400),
      makeNote('m-dor-8', 3, 7, 4, 2800),
    ],
  },
  {
    name: 'E Phrygian',
    formula: '1 ♭2 ♭3 4 5 ♭6 ♭7',
    characteristic: 'Flat 2nd (F)',
    mood: 'Spanish, dark tension',
    bassFreq: 164.81,
    notes: [
      makeNote('m-phr-1', 0, 0, 0, 0),
      makeNote('m-phr-2', 0, 1, 1, 400),
      makeNote('m-phr-3', 0, 3, 3, 800),
      makeNote('m-phr-4', 1, 0, 0, 1200),
      makeNote('m-phr-5', 1, 2, 2, 1600),
      makeNote('m-phr-6', 1, 3, 3, 2000),
      makeNote('m-phr-7', 2, 0, 0, 2400),
      makeNote('m-phr-8', 2, 2, 2, 2800),
    ],
  },
  {
    name: 'F Lydian',
    formula: '1 2 3 ♯4 5 6 7',
    characteristic: 'Sharp 4th (B)',
    mood: 'Dreamy, floating',
    bassFreq: 174.61,
    notes: [
      makeNote('m-lyd-1', 2, 3, 1, 0),
      makeNote('m-lyd-2', 2, 5, 3, 400),
      makeNote('m-lyd-3', 3, 2, 1, 800),
      makeNote('m-lyd-4', 3, 4, 3, 1200),
      makeNote('m-lyd-5', 3, 5, 4, 1600),
      makeNote('m-lyd-6', 4, 3, 1, 2000),
      makeNote('m-lyd-7', 4, 5, 3, 2400),
      makeNote('m-lyd-8', 4, 6, 4, 2800),
    ],
  },
  {
    name: 'G Mixolydian',
    formula: '1 2 3 4 5 6 ♭7',
    characteristic: 'Flat 7th (F)',
    mood: 'Bluesy, dominant rock',
    bassFreq: 196.0,
    notes: [
      makeNote('m-mix-1', 0, 3, 1, 0),
      makeNote('m-mix-2', 0, 5, 3, 400),
      makeNote('m-mix-3', 1, 2, 1, 800),
      makeNote('m-mix-4', 1, 3, 2, 1200),
      makeNote('m-mix-5', 1, 5, 4, 1600),
      makeNote('m-mix-6', 2, 2, 1, 2000),
      makeNote('m-mix-7', 2, 3, 2, 2400),
      makeNote('m-mix-8', 2, 5, 4, 2800),
    ],
  },
  {
    name: 'A Aeolian',
    formula: '1 2 ♭3 4 5 ♭6 ♭7',
    characteristic: 'Flat 6th (F)',
    mood: 'Natural minor, expressive',
    bassFreq: 110.0,
    notes: [
      makeNote('m-aeo-1', 0, 5, 1, 0),
      makeNote('m-aeo-2', 0, 7, 3, 400),
      makeNote('m-aeo-3', 0, 8, 4, 800),
      makeNote('m-aeo-4', 1, 5, 1, 1200),
      makeNote('m-aeo-5', 1, 7, 3, 1600),
      makeNote('m-aeo-6', 1, 8, 4, 2000),
      makeNote('m-aeo-7', 2, 5, 1, 2400),
      makeNote('m-aeo-8', 2, 7, 3, 2800),
    ],
  },
  {
    name: 'B Locrian',
    formula: '1 ♭2 ♭3 4 ♭5 ♭6 ♭7',
    characteristic: 'Flat 5th (F)',
    mood: 'Half-diminished, unstable',
    bassFreq: 123.47,
    notes: [
      makeNote('m-loc-1', 1, 2, 1, 0),
      makeNote('m-loc-2', 1, 3, 2, 400),
      makeNote('m-loc-3', 1, 5, 4, 800),
      makeNote('m-loc-4', 2, 2, 1, 1200),
      makeNote('m-loc-5', 2, 3, 2, 1600),
      makeNote('m-loc-6', 2, 5, 4, 2000),
      makeNote('m-loc-7', 3, 2, 1, 2400),
      makeNote('m-loc-8', 3, 4, 3, 2800),
    ],
  },
];

const ARPEGGIO_DEFS: Record<string, { label: string; tones: string; notes: NoteGuide[] }> = {
  Am: {
    label: 'Am (A–C–E)',
    tones: 'Root (A) · ♭3 (C) · 5th (E)',
    notes: [
      makeNote('arp-am-1', 0, 5, 1, 0),
      makeNote('arp-am-2', 0, 8, 4, 450),
      makeNote('arp-am-3', 1, 7, 3, 900),
      makeNote('arp-am-4', 2, 7, 3, 1350),
      makeNote('arp-am-5', 3, 5, 1, 1800),
      makeNote('arp-am-6', 4, 5, 1, 2250),
    ],
  },
  G: {
    label: 'G (G–B–D)',
    tones: 'Root (G) · 3rd (B) · 5th (D)',
    notes: [
      makeNote('arp-g-1', 0, 3, 2, 0),
      makeNote('arp-g-2', 1, 2, 1, 450),
      makeNote('arp-g-3', 1, 5, 4, 900),
      makeNote('arp-g-4', 2, 5, 4, 1350),
      makeNote('arp-g-5', 3, 4, 3, 1800),
      makeNote('arp-g-6', 4, 3, 2, 2250),
    ],
  },
  F: {
    label: 'F (F–A–C)',
    tones: 'Root (F) · 3rd (A) · 5th (C)',
    notes: [
      makeNote('arp-f-1', 0, 1, 1, 0),
      makeNote('arp-f-2', 0, 5, 4, 450),
      makeNote('arp-f-3', 1, 3, 2, 900),
      makeNote('arp-f-4', 2, 3, 2, 1350),
      makeNote('arp-f-5', 3, 2, 1, 1800),
      makeNote('arp-f-6', 4, 1, 1, 2250),
    ],
  },
  E: {
    label: 'E (E–G♯–B)',
    tones: 'Root (E) · 3rd (G♯) · 5th (B)',
    notes: [
      makeNote('arp-e-1', 0, 0, 0, 0),
      makeNote('arp-e-2', 0, 4, 3, 450),
      makeNote('arp-e-3', 1, 2, 1, 900),
      makeNote('arp-e-4', 2, 2, 1, 1350),
      makeNote('arp-e-5', 3, 1, 1, 1800),
      makeNote('arp-e-6', 4, 0, 0, 2250),
    ],
  },
};

export interface GuitarAdvancedInteractivePanelProps {
  lessonNumber: number;
  mode: 'learn' | 'practice';
  onFretboardOverride?: (notes: NoteGuide[]) => void;
  onSelectNoteSpot?: (stringIndex: number, fret: number) => void;
}

export const GuitarAdvancedInteractivePanel: React.FC<GuitarAdvancedInteractivePanelProps> = ({
  lessonNumber,
  mode,
  onFretboardOverride,
  onSelectNoteSpot,
}) => {
  // Lesson 21: Modes
  const [selectedModeIdx, setSelectedModeIdx] = useState(1); // D Dorian default highlight
  // Lesson 22: Arpeggios
  const [selectedArp, setSelectedArp] = useState<'Am' | 'G' | 'F' | 'E'>('Am');
  // Lesson 24: Sweep Picking animation
  const [sweepActiveStep, setSweepActiveStep] = useState<number | null>(null);
  const [sweepDir, setSweepDir] = useState<'down' | 'up'>('down');
  // Lesson 25: Tapping string
  const [tapStringIdx, setTapStringIdx] = useState(5); // High e
  // Lesson 26: Chord melody layer
  const [cmLayer, setCmLayer] = useState<'melody' | 'harmony' | 'combined'>('combined');
  // Lesson 27: Reharmonisation A/B
  const [reharmVersion, setReharmVersion] = useState<'original' | 'reharmonised'>('original');
  // Lesson 28: Arrangement 8 bars
  const [bars, setBars] = useState<Array<{ section: string; texture: string }>>(() =>
    Array.from({ length: 8 }, (_, idx) => ({
      section: idx < 2 ? 'Intro' : idx < 4 ? 'Verse (Soft)' : idx < 6 ? 'Chorus (Full)' : 'Outro',
      texture: idx < 2 ? 'Melody' : idx < 4 ? 'Chords' : 'Combined',
    }))
  );
  // Lesson 29: Transcription looper
  const [transSpeed, setTransSpeed] = useState<0.5 | 0.75 | 1>(0.75);
  const [transNotes, setTransNotes] = useState('');
  const [isLoopingPhrase, setIsLoopingPhrase] = useState(false);
  // Lesson 30: Performance recorder & self-assessment
  const [isRecording, setIsRecording] = useState(false);
  const [recordedUrl, setRecordedUrl] = useState<string | null>(null);
  const [recordError, setRecordError] = useState<string | null>(null);
  const [setlistChecks, setSetlistChecks] = useState<boolean[]>([false, false, false]);
  const [strengths, setStrengths] = useState('');
  const [improvements, setImprovements] = useState('');

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => {
      clearTimers();
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        mediaRecorderRef.current.stop();
      }
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
      }
    };
  }, []);

  // Load saved workspace state for Lessons 28–30 safely in browser
  useEffect(() => {
    try {
      if (lessonNumber === 28) {
        const raw = localStorage.getItem('vibex_guitar_l28_arrangement');
        if (raw) setBars(JSON.parse(raw));
      } else if (lessonNumber === 29) {
        const raw = localStorage.getItem('vibex_guitar_l29_transcription');
        if (raw) setTransNotes(raw);
      } else if (lessonNumber === 30) {
        const raw = localStorage.getItem('vibex_guitar_l30_assessment');
        if (raw) {
          const parsed = JSON.parse(raw) as {
            setlist?: boolean[];
            strengths?: string;
            improvements?: string;
          };
          if (Array.isArray(parsed.setlist)) setSetlistChecks(parsed.setlist);
          if (typeof parsed.strengths === 'string') setStrengths(parsed.strengths);
          if (typeof parsed.improvements === 'string') setImprovements(parsed.improvements);
        }
      }
    } catch {
      // ignore storage errors
    }
  }, [lessonNumber]);

  // Sync dynamic fretboard override when active in Lessons 21, 22, 24, 25
  useEffect(() => {
    if (!onFretboardOverride) return;
    if (lessonNumber === 21) {
      onFretboardOverride(C_MAJOR_MODES[selectedModeIdx].notes);
    } else if (lessonNumber === 22) {
      onFretboardOverride(ARPEGGIO_DEFS[selectedArp].notes);
    } else if (lessonNumber === 24) {
      onFretboardOverride([
        makeNote('sw-1', 3, 5, 1, 0),
        makeNote('sw-2', 4, 5, 1, 450),
        makeNote('sw-3', 5, 5, 1, 900),
        makeNote('sw-4', 5, 8, 4, 1350),
      ]);
    } else if (lessonNumber === 25) {
      onFretboardOverride([
        makeNote('tap-lh5', tapStringIdx, 5, 1, 0),
        makeNote('tap-lh7', tapStringIdx, 7, 3, 400),
        makeNote('tap-rh12', tapStringIdx, 12, 4, 800),
      ]);
    }
  }, [lessonNumber, selectedModeIdx, selectedArp, tapStringIdx, onFretboardOverride]);

  const playNoteSequence = (notes: NoteGuide[], stepMs = 420) => {
    clearTimers();
    const audio = VibexAudioEngine.getInstance();
    notes.forEach((n, idx) => {
      const id = window.setTimeout(() => {
        audio.playInstrumentNote('guitar', n.frequency, stepMs + 150);
      }, idx * stepMs);
      timersRef.current.push(id);
    });
  };

  if (lessonNumber === 21) {
    const activeMode = C_MAJOR_MODES[selectedModeIdx];
    return (
      <div data-testid="adv-l21-modes" className="w-full rounded-2xl bg-[#160E35] border border-[#3C2B73] p-3.5 space-y-2.5 text-white">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-black text-[#FDE047] uppercase tracking-wider">
            Parent Scale: C Major — Seven Modes
          </span>
          <button
            type="button"
            onClick={() => {
              VibexAudioEngine.getInstance().playInstrumentNote('guitar', activeMode.bassFreq, 2400);
              playNoteSequence(activeMode.notes, 380);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FDE047] text-[#1A103D] text-xs font-black cursor-pointer"
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>Hear {activeMode.name}</span>
          </button>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {C_MAJOR_MODES.map((m, idx) => (
            <button
              key={m.name}
              type="button"
              onClick={() => setSelectedModeIdx(idx)}
              className={`px-2.5 py-1 rounded-full text-xs font-extrabold cursor-pointer transition ${
                selectedModeIdx === idx
                  ? 'bg-[#FDE047] text-[#1A103D]'
                  : 'bg-white/10 text-purple-100 hover:bg-white/20'
              }`}
            >
              {m.name}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs bg-white/5 rounded-xl p-2.5">
          <div><span className="text-purple-300 font-bold">Formula:</span> {activeMode.formula}</div>
          <div><span className="text-[#54D6C3] font-bold">Characteristic:</span> {activeMode.characteristic}</div>
          <div><span className="text-[#F472B6] font-bold">Mood:</span> {activeMode.mood}</div>
        </div>
      </div>
    );
  }

  if (lessonNumber === 22) {
    const arp = ARPEGGIO_DEFS[selectedArp];
    return (
      <div data-testid="adv-l22-arpeggios" className="w-full rounded-2xl bg-[#160E35] border border-[#3C2B73] p-3.5 space-y-2.5 text-white">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-black text-[#FDE047] uppercase">
            Chord-Tone Soloing (Am – G – F – E)
          </span>
          <button
            type="button"
            onClick={() => playNoteSequence(arp.notes, 420)}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FDE047] text-[#1A103D] text-xs font-black cursor-pointer"
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>Hear {arp.label}</span>
          </button>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(['Am', 'G', 'F', 'E'] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setSelectedArp(k)}
              className={`px-3 py-1 rounded-full text-xs font-black cursor-pointer ${
                selectedArp === k ? 'bg-[#FDE047] text-[#1A103D]' : 'bg-white/10 text-purple-100'
              }`}
            >
              {ARPEGGIO_DEFS[k].label}
            </button>
          ))}
        </div>
        <div className="text-xs text-[#54D6C3] font-semibold bg-white/5 rounded-xl px-3 py-2">
          Target Chord Tones: {arp.tones}
        </div>
      </div>
    );
  }

  if (lessonNumber === 23) {
    return (
      <div data-testid="adv-l23-bends" className="w-full rounded-2xl bg-[#160E35] border border-[#3C2B73] p-3.5 space-y-2.5 text-white">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-black text-[#FDE047] uppercase">
            Whole-Step Bend Target & Legato
          </span>
          <button
            type="button"
            onClick={() => {
              const audio = VibexAudioEngine.getInstance();
              audio.playInstrumentNote('guitar', 293.66, 650); // D4 (G str fret 7)
              const t = window.setTimeout(() => audio.playInstrumentNote('guitar', 329.63, 950), 650); // E4 (fret 9 target)
              timersRef.current.push(t);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FDE047] text-[#1A103D] text-xs font-black cursor-pointer"
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>Hear Bend Target (D4 → E4)</span>
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
          <div className="rounded-xl bg-white/5 p-2.5">
            <div className="font-bold text-[#54D6C3]">Bend + Wrist Vibrato</div>
            <div>G string Fret 7 (D4) → Bend up 1 whole step to Fret 9 pitch (E4 · 329.63 Hz).</div>
          </div>
          <div className="rounded-xl bg-white/5 p-2.5">
            <div className="font-bold text-[#F472B6]">Legato Phrasing</div>
            <div>Hammer-on 5h7 · Pull-off 7p5 · 3-note legato without extra pick attacks.</div>
          </div>
        </div>
      </div>
    );
  }

  if (lessonNumber === 24) {
    const sweepSteps = [
      { label: 'Str 3 (G) F5 · C4', s: 3, f: 5 },
      { label: 'Str 2 (B) F5 · E4', s: 4, f: 5 },
      { label: 'Str 1 (e) F5 · A4', s: 5, f: 5 },
      { label: 'Str 1 (e) F8 · C5', s: 5, f: 8 },
    ];
    const runSweep = () => {
      clearTimers();
      const audio = VibexAudioEngine.getInstance();
      const order = [...sweepSteps, sweepSteps[1], sweepSteps[0]];
      order.forEach((st, idx) => {
        const id = window.setTimeout(() => {
          setSweepDir(idx < 3 ? 'down' : 'up');
          setSweepActiveStep(idx);
          const freq = GUITAR_STRING_BASE[st.s] * Math.pow(2, st.f / 12);
          audio.playInstrumentNote('guitar', freq, 450);
          if (idx === order.length - 1) {
            const clr = window.setTimeout(() => setSweepActiveStep(null), 500);
            timersRef.current.push(clr);
          }
        }, idx * 500);
        timersRef.current.push(id);
      });
    };
    return (
      <div data-testid="adv-l24-sweep" className="w-full rounded-2xl bg-[#160E35] border border-[#3C2B73] p-3.5 space-y-2.5 text-white">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-black text-[#FDE047] uppercase">
            3-String Am Sweep (60 BPM · {sweepDir === 'down' ? '↓ Down Sweep' : '↑ Up Sweep'})
          </span>
          <button
            type="button"
            onClick={runSweep}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FDE047] text-[#1A103D] text-xs font-black cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Animate Sweep</span>
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-xs font-mono">
          {sweepSteps.map((st, idx) => (
            <button
              key={st.label}
              type="button"
              onClick={() => onSelectNoteSpot?.(st.s, st.f)}
              className={`p-2 rounded-xl border text-center cursor-pointer transition ${
                sweepActiveStep === idx
                  ? 'bg-[#FDE047] text-[#1A103D] border-white font-black'
                  : 'bg-white/10 text-purple-100 border-white/15'
              }`}
            >
              {st.label}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (lessonNumber === 25) {
    return (
      <div data-testid="adv-l25-tapping" className="w-full rounded-2xl bg-[#160E35] border border-[#3C2B73] p-3.5 space-y-2.5 text-white">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-black text-[#FDE047] uppercase">
            Two-Hand Tapping (Tap 12 – Pull 5 – Hammer 7)
          </span>
          <div className="flex gap-1">
            {[
              { lbl: '1 (e)', idx: 5 },
              { lbl: '2 (B)', idx: 4 },
              { lbl: '3 (G)', idx: 3 },
            ].map((s) => (
              <button
                key={s.lbl}
                type="button"
                onClick={() => setTapStringIdx(s.idx)}
                className={`px-2.5 py-1 rounded-full text-xs font-black cursor-pointer ${
                  tapStringIdx === s.idx ? 'bg-[#FDE047] text-[#1A103D]' : 'bg-white/10 text-purple-100'
                }`}
              >
                Str {s.lbl}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
          <div className="rounded-xl bg-[#38BDF8]/15 border border-[#38BDF8]/40 p-2.5">
            <div className="font-black text-[#38BDF8]">Fretting Hand (LH)</div>
            <div>Fret 5 (Index 1) · Hammer to Fret 7 (Ring 3)</div>
          </div>
          <div className="rounded-xl bg-[#F472B6]/15 border border-[#F472B6]/40 p-2.5">
            <div className="font-black text-[#F472B6]">Tapping Hand (RH)</div>
            <div>Tap Fret 12 cleanly with Right Index · Pull off to Fret 5</div>
          </div>
        </div>
      </div>
    );
  }

  if (lessonNumber === 26) {
    return (
      <div data-testid="adv-l26-chord-melody" className="w-full rounded-2xl bg-[#160E35] border border-[#3C2B73] p-3.5 space-y-2.5 text-white">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-black text-[#FDE047] uppercase">
            Chord Melody Voice Leading
          </span>
          <button
            type="button"
            onClick={() => {
              const audio = VibexAudioEngine.getInstance();
              audio.playChord(
                cmLayer === 'melody'
                  ? [329.63, 392.0]
                  : cmLayer === 'harmony'
                  ? [196.0, 246.94, 293.66]
                  : [130.81, 196.0, 246.94, 329.63],
                1200
              );
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FDE047] text-[#1A103D] text-xs font-black cursor-pointer"
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>Hear {cmLayer === 'combined' ? 'Combined Voicing' : cmLayer}</span>
          </button>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {([
            { id: 'melody', lbl: 'Melody (Strings 1–2)' },
            { id: 'harmony', lbl: 'Open Triad Harmony' },
            { id: 'combined', lbl: 'Combined + Beat-1 Bass' },
          ] as const).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setCmLayer(item.id)}
              className={`px-3 py-1 rounded-full text-xs font-extrabold cursor-pointer ${
                cmLayer === item.id ? 'bg-[#FDE047] text-[#1A103D]' : 'bg-white/10 text-purple-100'
              }`}
            >
              {item.lbl}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (lessonNumber === 27) {
    const origChords = [
      { name: 'C', freqs: [130.81, 164.81, 196.0] },
      { name: 'Am', freqs: [110.0, 164.81, 220.0, 261.63] },
      { name: 'F', freqs: [174.61, 220.0, 261.63] },
      { name: 'G', freqs: [196.0, 246.94, 293.66] },
    ];
    const reharmChords = [
      { name: 'Cmaj7', freqs: [130.81, 164.81, 196.0, 246.94] },
      { name: 'A7 (Sec. Dom)', freqs: [110.0, 164.81, 196.0, 277.18] },
      { name: 'Dm7', freqs: [146.83, 220.0, 261.63, 349.23] },
      { name: 'D♭7 (Tritone Sub)', freqs: [138.59, 174.61, 246.94, 277.18] },
    ];
    const playProg = (list: typeof origChords) => {
      clearTimers();
      const audio = VibexAudioEngine.getInstance();
      list.forEach((c, idx) => {
        const id = window.setTimeout(() => audio.playChord(c.freqs, 950), idx * 900);
        timersRef.current.push(id);
      });
    };
    const activeList = reharmVersion === 'original' ? origChords : reharmChords;
    return (
      <div data-testid="adv-l27-reharm" className="w-full rounded-2xl bg-[#160E35] border border-[#3C2B73] p-3.5 space-y-2.5 text-white">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => setReharmVersion('original')}
              className={`px-3 py-1 rounded-full text-xs font-black cursor-pointer ${
                reharmVersion === 'original' ? 'bg-[#FDE047] text-[#1A103D]' : 'bg-white/10 text-purple-100'
              }`}
            >
              Original (I–vi–IV–V)
            </button>
            <button
              type="button"
              onClick={() => setReharmVersion('reharmonised')}
              className={`px-3 py-1 rounded-full text-xs font-black cursor-pointer ${
                reharmVersion === 'reharmonised' ? 'bg-[#FDE047] text-[#1A103D]' : 'bg-white/10 text-purple-100'
              }`}
            >
              Reharmonised
            </button>
          </div>
          <button
            type="button"
            onClick={() => playProg(activeList)}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#54D6C3] text-[#0D0E17] text-xs font-black cursor-pointer"
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>Play {reharmVersion === 'original' ? 'Original' : 'Reharmonised'}</span>
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-xs font-mono text-center">
          {activeList.map((c) => (
            <button
              key={c.name}
              type="button"
              onClick={() => VibexAudioEngine.getInstance().playChord(c.freqs, 950)}
              className="py-2 px-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 font-bold cursor-pointer"
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (lessonNumber === 28) {
    const updateBar = (idx: number, field: 'section' | 'texture', val: string) => {
      const next = bars.map((b, i) => (i === idx ? { ...b, [field]: val } : b));
      setBars(next);
      try {
        localStorage.setItem('vibex_guitar_l28_arrangement', JSON.stringify(next));
      } catch {
        // ignore
      }
    };
    return (
      <div data-testid="adv-l28-arrangement" className="w-full rounded-2xl bg-[#160E35] border border-[#3C2B73] p-3.5 space-y-2.5 text-white">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-black text-[#FDE047] uppercase">
            8-Bar Arrangement & Composition Workspace
          </span>
          <button
            type="button"
            onClick={() =>
              playNoteSequence(
                [
                  makeNote('mot-1', 1, 3, 1, 0),
                  makeNote('mot-2', 2, 5, 3, 450),
                  makeNote('mot-3', 3, 4, 2, 900),
                  makeNote('mot-4', 4, 5, 4, 1350),
                ],
                420
              )
            }
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FDE047] text-[#1A103D] text-xs font-black cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Preview Motif</span>
          </button>
        </div>
        <div className={`grid ${mode === 'practice' ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-2 sm:grid-cols-4'} gap-1.5 text-[11px]`}>
          {bars.map((b, idx) => (
            <div key={idx} className="rounded-xl bg-white/8 border border-white/15 p-2 space-y-1">
              <div className="font-mono font-bold text-[#54D6C3]">Bar {idx + 1}</div>
              <select
                aria-label={`Bar ${idx + 1} section`}
                value={b.section}
                onChange={(e) => updateBar(idx, 'section', e.target.value)}
                className="w-full rounded bg-[#1E104E] border border-white/20 px-1 py-0.5 text-[11px] text-white"
              >
                {['Intro', 'Verse (Soft)', 'Chorus (Full)', 'Bridge', 'Solo', 'Outro'].map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <select
                aria-label={`Bar ${idx + 1} texture`}
                value={b.texture}
                onChange={(e) => updateBar(idx, 'texture', e.target.value)}
                className="w-full rounded bg-[#1E104E] border border-white/20 px-1 py-0.5 text-[11px] text-purple-100"
              >
                {['Chords', 'Melody', 'Combined'].map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (lessonNumber === 29) {
    const phrase = [
      makeNote('tr-1', 4, 5, 1, 0),
      makeNote('tr-2', 4, 7, 3, 450),
      makeNote('tr-3', 4, 8, 4, 900),
      makeNote('tr-4', 4, 5, 1, 1350),
    ];
    const togglePhrase = () => {
      if (isLoopingPhrase) {
        clearTimers();
        setIsLoopingPhrase(false);
        return;
      }
      setIsLoopingPhrase(true);
      playNoteSequence(phrase, Math.round(450 / transSpeed));
      const doneId = window.setTimeout(() => setIsLoopingPhrase(false), Math.round(2000 / transSpeed));
      timersRef.current.push(doneId);
    };
    return (
      <div data-testid="adv-l29-transcription" className="w-full rounded-2xl bg-[#160E35] border border-[#3C2B73] p-3.5 space-y-2.5 text-white">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-black text-[#FDE047]">Speed:</span>
            {([0.5, 0.75, 1] as const).map((sp) => (
              <button
                key={sp}
                type="button"
                onClick={() => setTransSpeed(sp)}
                className={`px-2.5 py-0.5 rounded-full text-xs font-black cursor-pointer ${
                  transSpeed === sp ? 'bg-[#FDE047] text-[#1A103D]' : 'bg-white/10 text-purple-100'
                }`}
              >
                {sp}x
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={togglePhrase}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#54D6C3] text-[#0D0E17] text-xs font-black cursor-pointer"
          >
            {isLoopingPhrase ? <Square className="w-3 h-3" /> : <Play className="w-3.5 h-3.5 fill-current" />}
            <span>{isLoopingPhrase ? 'Stop Phrase' : 'Play 4-Bar Phrase'}</span>
          </button>
        </div>
        <textarea
          rows={2}
          value={transNotes}
          onChange={(e) => {
            setTransNotes(e.target.value);
            try {
              localStorage.setItem('vibex_guitar_l29_transcription', e.target.value);
            } catch {
              // ignore
            }
          }}
          placeholder="Write rhythm counts (e.g. 1 & 2 & 3 4), ear-mapped notes, and 3 stylistic traits..."
          className="w-full rounded-xl bg-black/35 border border-white/20 px-3 py-2 text-xs text-white placeholder:text-purple-200/50"
        />
      </div>
    );
  }

  // Lesson 30: Performance, Recording & Final Assessment
  const saveL30State = (nextSetlist: boolean[], nextStr: string, nextImp: string) => {
    try {
      localStorage.setItem(
        'vibex_guitar_l30_assessment',
        JSON.stringify({ setlist: nextSetlist, strengths: nextStr, improvements: nextImp })
      );
    } catch {
      // ignore
    }
  };

  const handleToggleRecord = async () => {
    if (isRecording && mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      return;
    }
    setRecordError(null);
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      setRecordError('Audio recording is unavailable in this browser environment.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const chunks: BlobPart[] = [];
      const recorder = new MediaRecorder(stream);
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunks.push(e.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'audio/webm' });
        setRecordedUrl(URL.createObjectURL(blob));
        stream.getTracks().forEach((t) => t.stop());
      };
      mediaRecorderRef.current = recorder;
      recorder.start();
      setIsRecording(true);
    } catch {
      setRecordError('Microphone permission denied — allow mic access to record your take.');
    }
  };

  return (
    <div data-testid="adv-l30-performance" className="w-full rounded-2xl bg-[#160E35] border border-[#3C2B73] p-3.5 space-y-2.5 text-white">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-black text-[#FDE047] uppercase">
          Setlist & Unedited Performance Recorder
        </span>
        <button
          type="button"
          onClick={handleToggleRecord}
          className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-black cursor-pointer ${
            isRecording ? 'bg-[#F4607B] text-white' : 'bg-[#FDE047] text-[#1A103D]'
          }`}
        >
          {isRecording ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
          <span>{isRecording ? 'Stop Recording' : 'Record Performance Take'}</span>
        </button>
      </div>

      {recordError && <div className="text-[11px] text-amber-200">{recordError}</div>}
      {recordedUrl && <audio controls src={recordedUrl} className="w-full h-8" />}

      <div className="flex flex-wrap gap-2 text-[11px]">
        {['Piece 1 (Arrangement)', 'Piece 2 (Improvised Solo)', 'Piece 3 (Repertoire)'].map((lbl, i) => (
          <label key={lbl} className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/10 cursor-pointer">
            <input
              type="checkbox"
              checked={setlistChecks[i] || false}
              onChange={(e) => {
                const next = [...setlistChecks];
                next[i] = e.target.checked;
                setSetlistChecks(next);
                saveL30State(next, strengths, improvements);
              }}
            />
            <span>{lbl}</span>
          </label>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <input
          type="text"
          value={strengths}
          onChange={(e) => {
            setStrengths(e.target.value);
            saveL30State(setlistChecks, e.target.value, improvements);
          }}
          placeholder="3 Strengths (timing, tone, dynamics)..."
          className="rounded-xl bg-black/35 border border-white/20 px-2.5 py-1.5 text-xs text-white placeholder:text-purple-200/50"
        />
        <input
          type="text"
          value={improvements}
          onChange={(e) => {
            setImprovements(e.target.value);
            saveL30State(setlistChecks, strengths, e.target.value);
          }}
          placeholder="3 Improvements for final take..."
          className="rounded-xl bg-black/35 border border-white/20 px-2.5 py-1.5 text-xs text-white placeholder:text-purple-200/50"
        />
      </div>
    </div>
  );
};
