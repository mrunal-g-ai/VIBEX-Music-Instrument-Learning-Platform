/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useInstrument } from '../contexts/InstrumentContext';
import { InstrumentType } from '../types/vibex';
import { VibexAudioEngine } from '../services/audioEngine';
import { vibexApiClient } from '../services/vibexApiClient';
import { recordPracticeMinutes } from '../services/recentlyPlayedService';
import { GuitarFretboardMastery } from '../components/practice/GuitarFretboardMastery';
import {
  Play,
  Pause,
  Rewind,
  FastForward,
  Repeat,
  ChevronRight,
  Music,
  Mic,
  MicOff,
  Sparkles,
  Volume2,
  VolumeX,
  BookOpen,
  Clock,
  CheckCircle2,
  Minus,
  Plus,
  Square,
  Sliders,
} from 'lucide-react';

interface PracticeViewProps {
  onNavigateToLearn: () => void;
  onNavigateToSongs: () => void;
}

type PracticeMode = 'play_learn' | 'free_play' | 'exercises' | 'scales';
type ExerciseKey = 'note_practice' | 'scales_practice' | 'rhythm_challenge';

interface PianoKeyDef {
  name: string;
  freq: number;
  isBlack: boolean;
  whiteIndex: number;
  kbKey?: string;
}

interface FallingTile {
  id: number;
  keyIndex: number;
  noteName: string;
  freq: number;
  y: number;
  height: number;
  color: string;
  triggered: boolean;
}

interface GuitarStringDef {
  id: number;
  label: string;
  openNote: string;
  openFreq: number;
  gaugePx: number;
}

interface GuitarChordPreset {
  name: string;
  label: string;
  /** Fret per string from index 0 (low E) to 5 (high e); -1 means muted */
  frets: [number, number, number, number, number, number];
}

interface ViolinStringDef {
  id: number;
  label: string;
  openNote: string;
  openFreq: number;
  positions: Array<{ finger: number; label: string; noteName: string; semitones: number }>;
}

interface BansuriSwaraDef {
  id: string;
  swara: string;
  western: string;
  freq: number;
  /** 6 finger holes from top (closest to blow hole) to bottom: true = closed, false = open */
  holes: [boolean, boolean, boolean, boolean, boolean, boolean];
  halfHoleIndex?: number;
}

// ---------------------------------------------------------------------------
// INSTRUMENT DATA DEFINITIONS
// ---------------------------------------------------------------------------

const WHITE_KEYS: PianoKeyDef[] = [
  { name: 'C4', freq: 261.63, isBlack: false, whiteIndex: 0, kbKey: 'A' },
  { name: 'D4', freq: 293.66, isBlack: false, whiteIndex: 1, kbKey: 'S' },
  { name: 'E4', freq: 329.63, isBlack: false, whiteIndex: 2, kbKey: 'D' },
  { name: 'F4', freq: 349.23, isBlack: false, whiteIndex: 3, kbKey: 'F' },
  { name: 'G4', freq: 392.0, isBlack: false, whiteIndex: 4, kbKey: 'G' },
  { name: 'A4', freq: 440.0, isBlack: false, whiteIndex: 5, kbKey: 'H' },
  { name: 'B4', freq: 493.88, isBlack: false, whiteIndex: 6, kbKey: 'J' },
  { name: 'C5', freq: 523.25, isBlack: false, whiteIndex: 7, kbKey: 'K' },
  { name: 'D5', freq: 587.33, isBlack: false, whiteIndex: 8, kbKey: 'L' },
  { name: 'E5', freq: 659.25, isBlack: false, whiteIndex: 9, kbKey: ';' },
  { name: 'F5', freq: 698.46, isBlack: false, whiteIndex: 10 },
  { name: 'G5', freq: 783.99, isBlack: false, whiteIndex: 11 },
  { name: 'A5', freq: 880.0, isBlack: false, whiteIndex: 12 },
  { name: 'B5', freq: 987.77, isBlack: false, whiteIndex: 13 },
];

const BLACK_KEYS: Array<{ name: string; freq: number; leftPercent: number; kbKey?: string }> = [
  { name: 'C#4', freq: 277.18, leftPercent: 5.0, kbKey: 'W' },
  { name: 'D#4', freq: 311.13, leftPercent: 12.1, kbKey: 'E' },
  { name: 'F#4', freq: 369.99, leftPercent: 26.4, kbKey: 'T' },
  { name: 'G#4', freq: 415.3, leftPercent: 33.5, kbKey: 'Y' },
  { name: 'A#4', freq: 466.16, leftPercent: 40.7, kbKey: 'U' },
  { name: 'C#5', freq: 554.37, leftPercent: 55.0, kbKey: 'O' },
  { name: 'D#5', freq: 622.25, leftPercent: 62.1, kbKey: 'P' },
  { name: 'F#5', freq: 739.99, leftPercent: 76.4 },
  { name: 'G#5', freq: 830.61, leftPercent: 83.5 },
  { name: 'A#5', freq: 932.33, leftPercent: 90.7 },
];

const CHROMATIC_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

function freqToNoteName(freq: number): string {
  const midi = Math.round(69 + 12 * Math.log2(freq / 440));
  const note = CHROMATIC_NAMES[((midi % 12) + 12) % 12];
  const oct = Math.floor(midi / 12) - 1;
  return `${note}${oct}`;
}

// Guitar: low E2 (index 0) to high e4 (index 5)
const GUITAR_STRINGS: GuitarStringDef[] = [
  { id: 0, label: 'E', openNote: 'E2', openFreq: 82.41, gaugePx: 3.4 },
  { id: 1, label: 'A', openNote: 'A2', openFreq: 110.0, gaugePx: 2.8 },
  { id: 2, label: 'D', openNote: 'D3', openFreq: 146.83, gaugePx: 2.3 },
  { id: 3, label: 'G', openNote: 'G3', openFreq: 196.0, gaugePx: 1.9 },
  { id: 4, label: 'B', openNote: 'B3', openFreq: 246.94, gaugePx: 1.5 },
  { id: 5, label: 'e', openNote: 'E4', openFreq: 329.63, gaugePx: 1.2 },
];

const GUITAR_FRETS = [0, 1, 2, 3, 4, 5, 6, 7];

const GUITAR_CHORDS: GuitarChordPreset[] = [
  { name: 'C', label: 'C Major', frets: [-1, 3, 2, 0, 1, 0] },
  { name: 'G', label: 'G Major', frets: [3, 2, 0, 0, 0, 3] },
  { name: 'D', label: 'D Major', frets: [-1, -1, 0, 2, 3, 2] },
  { name: 'Em', label: 'E Minor', frets: [0, 2, 2, 0, 0, 0] },
  { name: 'Am', label: 'A Minor', frets: [-1, 0, 2, 2, 1, 0] },
];

const VIOLIN_STRINGS: ViolinStringDef[] = [
  {
    id: 0,
    label: 'G3',
    openNote: 'G3',
    openFreq: 196.0,
    positions: [
      { finger: 0, label: 'Open', noteName: 'G3', semitones: 0 },
      { finger: 1, label: '1st', noteName: 'A3', semitones: 2 },
      { finger: 2, label: '2nd', noteName: 'B3', semitones: 4 },
      { finger: 3, label: '3rd', noteName: 'C4', semitones: 5 },
      { finger: 4, label: '4th', noteName: 'D4', semitones: 7 },
    ],
  },
  {
    id: 1,
    label: 'D4',
    openNote: 'D4',
    openFreq: 293.66,
    positions: [
      { finger: 0, label: 'Open', noteName: 'D4', semitones: 0 },
      { finger: 1, label: '1st', noteName: 'E4', semitones: 2 },
      { finger: 2, label: '2nd', noteName: 'F#4', semitones: 4 },
      { finger: 3, label: '3rd', noteName: 'G4', semitones: 5 },
      { finger: 4, label: '4th', noteName: 'A4', semitones: 7 },
    ],
  },
  {
    id: 2,
    label: 'A4',
    openNote: 'A4',
    openFreq: 440.0,
    positions: [
      { finger: 0, label: 'Open', noteName: 'A4', semitones: 0 },
      { finger: 1, label: '1st', noteName: 'B4', semitones: 2 },
      { finger: 2, label: '2nd', noteName: 'C#5', semitones: 4 },
      { finger: 3, label: '3rd', noteName: 'D5', semitones: 5 },
      { finger: 4, label: '4th', noteName: 'E5', semitones: 7 },
    ],
  },
  {
    id: 3,
    label: 'E5',
    openNote: 'E5',
    openFreq: 659.25,
    positions: [
      { finger: 0, label: 'Open', noteName: 'E5', semitones: 0 },
      { finger: 1, label: '1st', noteName: 'F#5', semitones: 2 },
      { finger: 2, label: '2nd', noteName: 'G#5', semitones: 4 },
      { finger: 3, label: '3rd', noteName: 'A5', semitones: 5 },
      { finger: 4, label: '4th', noteName: 'B5', semitones: 7 },
    ],
  },
];

// North Indian C-scale Bansuri (6 playing holes)
const BANSURI_SWARAS: BansuriSwaraDef[] = [
  { id: 'sa', swara: 'Sa', western: 'C4', freq: 261.63, holes: [true, true, true, false, false, false] },
  { id: 're', swara: 'Re', western: 'D4', freq: 293.66, holes: [true, true, false, false, false, false] },
  { id: 'ga', swara: 'Ga', western: 'E4', freq: 329.63, holes: [true, false, false, false, false, false] },
  {
    id: 'ma',
    swara: 'Ma',
    western: 'F4',
    freq: 349.23,
    holes: [false, false, false, false, false, false],
    halfHoleIndex: 0,
  },
  { id: 'pa', swara: 'Pa', western: 'G4', freq: 392.0, holes: [true, true, true, true, true, true] },
  { id: 'dha', swara: 'Dha', western: 'A4', freq: 440.0, holes: [true, true, true, true, true, false] },
  { id: 'ni', swara: 'Ni', western: 'B4', freq: 493.88, holes: [true, true, true, true, false, false] },
  { id: 'sa_hi', swara: "Sa'", western: 'C5', freq: 523.25, holes: [true, true, true, false, false, false] },
];

// Guided exercise patterns per instrument
const PIANO_SEQUENCES: Record<ExerciseKey, number[]> = {
  note_practice: [0, 2, 4, 7, 4, 2, 3, 1, 0, 4, 5, 4, 2, 0],
  scales_practice: [0, 1, 2, 3, 4, 5, 6, 7, 6, 5, 4, 3, 2, 1, 0],
  rhythm_challenge: [0, 0, 4, 4, 5, 5, 4, 3, 3, 2, 2, 1, 1, 0],
};

const GUITAR_SEQUENCES: Record<ExerciseKey, Array<{ stringIdx: number; fret: number }>> = {
  note_practice: [
    { stringIdx: 1, fret: 3 },
    { stringIdx: 2, fret: 2 },
    { stringIdx: 3, fret: 0 },
    { stringIdx: 4, fret: 1 },
    { stringIdx: 5, fret: 0 },
    { stringIdx: 4, fret: 1 },
    { stringIdx: 3, fret: 0 },
    { stringIdx: 2, fret: 2 },
  ],
  scales_practice: [
    { stringIdx: 0, fret: 3 },
    { stringIdx: 0, fret: 5 },
    { stringIdx: 1, fret: 2 },
    { stringIdx: 1, fret: 3 },
    { stringIdx: 1, fret: 5 },
    { stringIdx: 2, fret: 2 },
    { stringIdx: 2, fret: 4 },
    { stringIdx: 2, fret: 5 },
    { stringIdx: 2, fret: 4 },
    { stringIdx: 2, fret: 2 },
    { stringIdx: 1, fret: 5 },
    { stringIdx: 1, fret: 3 },
  ],
  rhythm_challenge: [
    { stringIdx: 0, fret: 0 },
    { stringIdx: 2, fret: 2 },
    { stringIdx: 3, fret: 0 },
    { stringIdx: 0, fret: 3 },
    { stringIdx: 3, fret: 0 },
    { stringIdx: 4, fret: 0 },
    { stringIdx: 1, fret: 0 },
    { stringIdx: 2, fret: 2 },
  ],
};

const VIOLIN_SEQUENCES: Record<ExerciseKey, Array<{ stringIdx: number; fingerIdx: number }>> = {
  note_practice: [
    { stringIdx: 1, fingerIdx: 0 },
    { stringIdx: 1, fingerIdx: 2 },
    { stringIdx: 2, fingerIdx: 0 },
    { stringIdx: 2, fingerIdx: 3 },
    { stringIdx: 2, fingerIdx: 0 },
    { stringIdx: 1, fingerIdx: 2 },
    { stringIdx: 1, fingerIdx: 1 },
    { stringIdx: 1, fingerIdx: 0 },
  ],
  scales_practice: [
    { stringIdx: 1, fingerIdx: 0 },
    { stringIdx: 1, fingerIdx: 1 },
    { stringIdx: 1, fingerIdx: 2 },
    { stringIdx: 1, fingerIdx: 3 },
    { stringIdx: 2, fingerIdx: 0 },
    { stringIdx: 2, fingerIdx: 1 },
    { stringIdx: 2, fingerIdx: 2 },
    { stringIdx: 2, fingerIdx: 3 },
    { stringIdx: 2, fingerIdx: 2 },
    { stringIdx: 2, fingerIdx: 1 },
    { stringIdx: 2, fingerIdx: 0 },
    { stringIdx: 1, fingerIdx: 3 },
  ],
  rhythm_challenge: [
    { stringIdx: 2, fingerIdx: 0 },
    { stringIdx: 2, fingerIdx: 0 },
    { stringIdx: 3, fingerIdx: 0 },
    { stringIdx: 3, fingerIdx: 0 },
    { stringIdx: 3, fingerIdx: 1 },
    { stringIdx: 3, fingerIdx: 1 },
    { stringIdx: 3, fingerIdx: 0 },
    { stringIdx: 2, fingerIdx: 3 },
  ],
};

const BANSURI_SEQUENCES: Record<ExerciseKey, number[]> = {
  note_practice: [0, 2, 4, 2, 0, 1, 2, 4, 5, 4, 2, 0],
  scales_practice: [0, 1, 2, 3, 4, 5, 6, 7, 6, 5, 4, 3, 2, 1, 0],
  rhythm_challenge: [0, 0, 1, 2, 4, 4, 5, 4, 2, 1, 0, 0],
};

const INSTRUMENT_TABS: Array<{
  id: InstrumentType;
  label: string;
  emoji: string;
  accent: string;
  subtitle: string;
}> = [
  { id: 'keyboard', label: 'Piano', emoji: '🎹', accent: '#F4607B', subtitle: 'Falling Note Tiles & 2-Octave Playable Keyboard' },
  { id: 'guitar', label: 'Guitar', emoji: '🎸', accent: '#F99E85', subtitle: '6-String Karplus-Strong Fretboard & Chord Presets' },
  { id: 'violin', label: 'Violin', emoji: '🎻', accent: '#594EAD', subtitle: '4-String Bowed Fingerboard & Intonation Lab' },
  { id: 'bansuri', label: 'Bansuri', emoji: '🪈', accent: '#78C681', subtitle: '6-Hole Bamboo Flute & Sargam Breath Studio' },
];

const MODE_PILLS: Array<{ id: PracticeMode; label: string }> = [
  { id: 'play_learn', label: 'Play & Learn' },
  { id: 'free_play', label: 'Free Play' },
  { id: 'exercises', label: 'Exercises' },
  { id: 'scales', label: 'Scales' },
];

const GLASS_CARD_STYLE: React.CSSProperties = {
  background: 'rgba(255, 255, 255, 0.16)',
  backdropFilter: 'blur(16px)',
  WebkitBackdropFilter: 'blur(16px)',
  borderRadius: '26px',
  border: '1px solid rgba(255, 255, 255, 0.28)',
  boxShadow: '0 12px 32px rgba(34, 24, 86, 0.24)',
};

const CREAM_CARD_STYLE: React.CSSProperties = {
  background: 'rgba(255, 249, 253, 0.96)',
  color: '#2D2654',
  borderRadius: '24px',
  border: '1px solid rgba(255, 255, 255, 0.9)',
  boxShadow: '0 12px 28px rgba(38, 26, 94, 0.22), inset 0 2px 0 rgba(255, 255, 255, 0.95)',
};

function formatTimer(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const PracticeView: React.FC<PracticeViewProps> = ({
  onNavigateToLearn,
  onNavigateToSongs,
}) => {
  const { activeInstrument } = useInstrument();

  // Practice Studio State
  const [practiceMode, setPracticeMode] = useState<PracticeMode>('play_learn');
  const [selectedExercise, setSelectedExercise] = useState<ExerciseKey>('note_practice');
  const [tempo, setTempo] = useState<number>(100);
  const [volume, setVolume] = useState<number>(0.8);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isLooping, setIsLooping] = useState<boolean>(true);
  const [isMetronomeOn, setIsMetronomeOn] = useState<boolean>(false);
  const [metronomeBeat, setMetronomeBeat] = useState<number>(0);

  // Active note / visual state across instruments
  const [activeNoteName, setActiveNoteName] = useState<string | null>(null);
  const [activeNoteFreq, setActiveNoteFreq] = useState<number | null>(null);
  const [notesHitCount, setNotesHitCount] = useState<number>(0);

  // Guitar state
  const [activeGuitarCell, setActiveGuitarCell] = useState<{ stringIdx: number; fret: number } | null>(null);
  const [selectedChord, setSelectedChord] = useState<GuitarChordPreset | null>(null);
  const [isFretboardLessonFocused, setIsFretboardLessonFocused] = useState<boolean>(false);

  useEffect(() => {
    if (activeInstrument !== 'guitar') {
      setIsFretboardLessonFocused(false);
    }
  }, [activeInstrument]);

  // Violin state
  const [activeViolinPos, setActiveViolinPos] = useState<{
    stringIdx: number;
    fingerIdx: number;
    noteName: string;
    freq: number;
  } | null>(null);

  // Bansuri state
  const [activeSwaraIdx, setActiveSwaraIdx] = useState<number>(0);
  const [customHoles, setCustomHoles] = useState<[boolean, boolean, boolean, boolean, boolean, boolean]>(
    BANSURI_SWARAS[0].holes
  );

  // Live Mic Pitch Feedback State
  const [micActive, setMicActive] = useState<boolean>(false);
  const [micStatus, setMicStatus] = useState<string>('Mic off — click to enable live pitch feedback');
  const [detectedPitch, setDetectedPitch] = useState<{
    noteName: string;
    freq: number;
    cents: number;
  } | null>(null);

  // Timed Practice Session State
  const [sessionActive, setSessionActive] = useState<boolean>(false);
  const [sessionSeconds, setSessionSeconds] = useState<number>(0);
  const [sessionNotesStart, setSessionNotesStart] = useState<number>(0);
  const [sessionToast, setSessionToast] = useState<string | null>(null);

  // Refs for Web Audio + Canvas + Mic
  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const tilesRef = useRef<FallingTile[]>([]);
  const nextTileIdRef = useRef<number>(1);
  const stepIndexRef = useRef<number>(0);
  const lastSpawnTimeRef = useRef<number>(0);
  const lastFrameTimeRef = useRef<number>(0);

  const micStreamRef = useRef<MediaStream | null>(null);
  const micAnalyserRef = useRef<AnalyserNode | null>(null);
  const micRafRef = useRef<number | null>(null);

  const audioEngine = VibexAudioEngine.getInstance();
  const currentTabMeta =
    INSTRUMENT_TABS.find((t) => t.id === activeInstrument) || INSTRUMENT_TABS[0];

  // Ensure Web Audio context & master GainNode exist
  const getStudioAudio = useCallback((): { ctx: AudioContext; master: GainNode } | null => {
    if (typeof window === 'undefined') return null;
    if (!audioCtxRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.value = isMuted ? 0 : volume;
      master.connect(ctx.destination);
      audioCtxRef.current = ctx;
      masterGainRef.current = master;
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {});
    }
    return { ctx: audioCtxRef.current, master: masterGainRef.current! };
  }, [isMuted, volume]);

  // Keep master gain synced with volume slider & mute button
  useEffect(() => {
    if (masterGainRef.current && audioCtxRef.current) {
      const target = isMuted ? 0.0001 : Math.max(0.0001, volume);
      masterGainRef.current.gain.setTargetAtTime(target, audioCtxRef.current.currentTime, 0.02);
    }
  }, [volume, isMuted]);

  // Real Web Audio Synthesis for all 4 instruments routed through masterGain
  const synthesizeInstrumentNote = useCallback(
    (instrument: InstrumentType, freq: number, durationMs: number = 620) => {
      const audio = getStudioAudio();
      if (!audio) return;
      const { ctx, master } = audio;
      const now = ctx.currentTime;
      const durSec = Math.max(0.15, durationMs / 1000);

      if (instrument === 'keyboard') {
        // Piano: warm hammer transient + harmonic partials
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const osc3 = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const env = ctx.createGain();

        osc1.type = 'triangle';
        osc1.frequency.setValueAtTime(freq, now);
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(freq * 2, now);
        osc3.type = 'sine';
        osc3.frequency.setValueAtTime(freq * 3, now);

        const g2 = ctx.createGain();
        g2.gain.value = 0.3;
        const g3 = ctx.createGain();
        g3.gain.value = 0.12;

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(Math.min(4800, freq * 6), now);
        filter.frequency.exponentialRampToValueAtTime(Math.max(400, freq * 1.6), now + durSec * 0.6);

        env.gain.setValueAtTime(0.0001, now);
        env.gain.linearRampToValueAtTime(0.45, now + 0.012);
        env.gain.exponentialRampToValueAtTime(0.22, now + 0.14);
        env.gain.exponentialRampToValueAtTime(0.0001, now + durSec);

        osc1.connect(filter);
        osc2.connect(g2);
        g2.connect(filter);
        osc3.connect(g3);
        g3.connect(filter);
        filter.connect(env);
        env.connect(master);

        osc1.start(now);
        osc2.start(now);
        osc3.start(now);
        osc1.stop(now + durSec + 0.02);
        osc2.stop(now + durSec + 0.02);
        osc3.stop(now + durSec + 0.02);
        return;
      }

      if (instrument === 'guitar') {
        // Real Karplus-Strong plucked string synthesis via Web Audio AudioBuffer
        const sampleRate = ctx.sampleRate;
        const totalSamples = Math.floor(sampleRate * Math.max(0.8, durSec * 1.4));
        const period = Math.max(2, Math.round(sampleRate / freq));
        const buffer = ctx.createBuffer(1, totalSamples, sampleRate);
        const data = buffer.getChannelData(0);

        // Initial pluck burst (filtered noise)
        const ring = new Float32Array(period);
        for (let i = 0; i < period; i++) {
          ring[i] = Math.random() * 2 - 1;
        }
        // Damping decay factor tuned by pitch
        const decay = freq > 260 ? 0.994 : 0.996;
        let ptr = 0;
        for (let i = 0; i < totalSamples; i++) {
          const nextPtr = (ptr + 1) % period;
          const sample = ring[ptr];
          data[i] = sample * 0.55;
          ring[ptr] = decay * 0.5 * (sample + ring[nextPtr]);
          ptr = nextPtr;
        }

        const src = ctx.createBufferSource();
        src.buffer = buffer;

        const bodyFilter = ctx.createBiquadFilter();
        bodyFilter.type = 'lowpass';
        bodyFilter.frequency.setValueAtTime(Math.min(4200, freq * 8), now);

        const env = ctx.createGain();
        env.gain.setValueAtTime(0.75, now);
        env.gain.exponentialRampToValueAtTime(0.0001, now + totalSamples / sampleRate);

        src.connect(bodyFilter);
        bodyFilter.connect(env);
        env.connect(master);
        src.start(now);
        return;
      }

      if (instrument === 'violin') {
        // Bowed violin: sustained sawtooth + triangle blended through warm body filter + vibrato
        const oscSaw = ctx.createOscillator();
        const oscTri = ctx.createOscillator();
        const vib = ctx.createOscillator();
        const vibGain = ctx.createGain();
        const lp = ctx.createBiquadFilter();
        const body = ctx.createBiquadFilter();
        const env = ctx.createGain();

        oscSaw.type = 'sawtooth';
        oscSaw.frequency.setValueAtTime(freq, now);
        oscTri.type = 'triangle';
        oscTri.frequency.setValueAtTime(freq, now);

        vib.frequency.setValueAtTime(5.4, now);
        vibGain.gain.setValueAtTime(freq * 0.01, now);
        vib.connect(vibGain);
        vibGain.connect(oscSaw.frequency);
        vibGain.connect(oscTri.frequency);

        const sawGain = ctx.createGain();
        sawGain.gain.value = 0.28;
        const triGain = ctx.createGain();
        triGain.gain.value = 0.45;

        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(Math.min(3400, freq * 4.5), now);

        body.type = 'peaking';
        body.frequency.setValueAtTime(1100, now);
        body.gain.setValueAtTime(4, now);

        const bowDur = Math.max(0.75, durSec);
        env.gain.setValueAtTime(0.0001, now);
        env.gain.linearRampToValueAtTime(0.38, now + 0.11); // smooth bow draw
        env.gain.setValueAtTime(0.34, now + bowDur * 0.72);
        env.gain.exponentialRampToValueAtTime(0.0001, now + bowDur);

        oscSaw.connect(sawGain);
        oscTri.connect(triGain);
        sawGain.connect(lp);
        triGain.connect(lp);
        lp.connect(body);
        body.connect(env);
        env.connect(master);

        vib.start(now);
        oscSaw.start(now);
        oscTri.start(now);
        vib.stop(now + bowDur + 0.02);
        oscSaw.stop(now + bowDur + 0.02);
        oscTri.stop(now + bowDur + 0.02);
        return;
      }

      // Bansuri: warm breathy sine + soft 2nd harmonic + gentle filtered breath noise + gamak vibrato
      const fund = ctx.createOscillator();
      const harm = ctx.createOscillator();
      const vib = ctx.createOscillator();
      const vibGain = ctx.createGain();
      const harmGain = ctx.createGain();
      const env = ctx.createGain();
      const fluteDur = Math.max(0.7, durSec);

      fund.type = 'sine';
      fund.frequency.setValueAtTime(freq, now);
      harm.type = 'sine';
      harm.frequency.setValueAtTime(freq * 2, now);
      harmGain.gain.value = 0.16;

      vib.frequency.setValueAtTime(4.5, now);
      vibGain.gain.setValueAtTime(freq * 0.007, now);
      vib.connect(vibGain);
      vibGain.connect(fund.frequency);

      // Gentle breath air noise
      const noiseLen = Math.floor(ctx.sampleRate * fluteDur);
      const noiseBuf = ctx.createBuffer(1, noiseLen, ctx.sampleRate);
      const noiseData = noiseBuf.getChannelData(0);
      for (let i = 0; i < noiseLen; i++) {
        noiseData[i] = (Math.random() * 2 - 1) * 0.12;
      }
      const noiseSrc = ctx.createBufferSource();
      noiseSrc.buffer = noiseBuf;
      const breathFilter = ctx.createBiquadFilter();
      breathFilter.type = 'bandpass';
      breathFilter.frequency.setValueAtTime(freq * 2.1, now);
      breathFilter.Q.setValueAtTime(3.0, now);
      const breathGain = ctx.createGain();
      breathGain.gain.value = 0.22;

      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(0.42, now + 0.08);
      env.gain.exponentialRampToValueAtTime(0.28, now + fluteDur * 0.78);
      env.gain.exponentialRampToValueAtTime(0.0001, now + fluteDur);

      fund.connect(env);
      harm.connect(harmGain);
      harmGain.connect(env);
      noiseSrc.connect(breathFilter);
      breathFilter.connect(breathGain);
      breathGain.connect(env);
      env.connect(master);

      vib.start(now);
      fund.start(now);
      harm.start(now);
      noiseSrc.start(now);
      vib.stop(now + fluteDur + 0.02);
      fund.stop(now + fluteDur + 0.02);
      harm.stop(now + fluteDur + 0.02);
      noiseSrc.stop(now + fluteDur + 0.02);
    },
    [getStudioAudio]
  );

  // Trigger note audio + UI feedback
  const triggerNote = useCallback(
    (name: string, freq: number, instrumentOverride?: InstrumentType, durationMs = 600) => {
      const inst = instrumentOverride || activeInstrument;
      synthesizeInstrumentNote(inst, freq, durationMs);
      setActiveNoteName(name);
      setActiveNoteFreq(freq);
      setNotesHitCount((c) => c + 1);
      window.setTimeout(() => {
        setActiveNoteName((prev) => (prev === name ? null : prev));
      }, 280);
    },
    [activeInstrument, synthesizeInstrumentNote]
  );

  // Play a Guitar chord shape (staggered strum across all non-muted strings)
  const handlePlayGuitarChord = useCallback(
    (chord: GuitarChordPreset) => {
      setSelectedChord(chord);
      setActiveNoteName(chord.label);
      let strumIdx = 0;
      chord.frets.forEach((fret, stringIdx) => {
        if (fret < 0) return;
        const str = GUITAR_STRINGS[stringIdx];
        const freq = str.openFreq * Math.pow(2, fret / 12);
        const delay = strumIdx * 28;
        strumIdx++;
        window.setTimeout(() => {
          synthesizeInstrumentNote('guitar', freq, 1100);
          setActiveGuitarCell({ stringIdx, fret });
        }, delay);
      });
      setNotesHitCount((c) => c + 1);
      window.setTimeout(() => {
        setActiveGuitarCell(null);
      }, 520);
    },
    [synthesizeInstrumentNote]
  );

  // Play a single Guitar fret cell
  const handlePluckGuitarFret = useCallback(
    (stringIdx: number, fret: number) => {
      const str = GUITAR_STRINGS[stringIdx];
      const freq = str.openFreq * Math.pow(2, fret / 12);
      const note = freqToNoteName(freq);
      setSelectedChord(null);
      setActiveGuitarCell({ stringIdx, fret });
      triggerNote(`${note} (S${6 - stringIdx} F${fret})`, freq, 'guitar', 950);
      window.setTimeout(() => {
        setActiveGuitarCell((prev) =>
          prev && prev.stringIdx === stringIdx && prev.fret === fret ? null : prev
        );
      }, 360);
    },
    [triggerNote]
  );

  // Play a Violin fingerboard position
  const handleBowViolinPosition = useCallback(
    (stringIdx: number, fingerIdx: number) => {
      const str = VIOLIN_STRINGS[stringIdx];
      const pos = str.positions[fingerIdx];
      const freq = str.openFreq * Math.pow(2, pos.semitones / 12);
      setActiveViolinPos({ stringIdx, fingerIdx, noteName: pos.noteName, freq });
      triggerNote(`${pos.noteName} (${str.label} · ${pos.label})`, freq, 'violin', 880);
    },
    [triggerNote]
  );

  // Play a Bansuri Swara
  const handlePlayBansuriSwara = useCallback(
    (swaraIdx: number) => {
      const sw = BANSURI_SWARAS[swaraIdx];
      if (!sw) return;
      setActiveSwaraIdx(swaraIdx);
      setCustomHoles([...sw.holes] as [boolean, boolean, boolean, boolean, boolean, boolean]);
      triggerNote(`${sw.swara} (${sw.western})`, sw.freq, 'bansuri', 820);
    },
    [triggerNote]
  );

  // Toggle individual Bansuri hole and synthesize matching swara pitch
  const handleToggleBansuriHole = useCallback(
    (holeIdx: number) => {
      setCustomHoles((prev) => {
        const next = [...prev] as [boolean, boolean, boolean, boolean, boolean, boolean];
        next[holeIdx] = !next[holeIdx];
        const closedCount = next.filter(Boolean).length;
        // Map closed count to closest Sargam pitch
        const mapByClosed: Record<number, number> = {
          0: 3, // Ma
          1: 2, // Ga
          2: 1, // Re
          3: 0, // Sa
          4: 6, // Ni
          5: 5, // Dha
          6: 4, // Pa
        };
        const targetIdx = mapByClosed[closedCount] ?? 0;
        const sw = BANSURI_SWARAS[targetIdx];
        setActiveSwaraIdx(targetIdx);
        triggerNote(`${sw.swara} (${closedCount}/6 closed)`, sw.freq, 'bansuri', 760);
        return next;
      });
    },
    [triggerNote]
  );

  // -------------------------------------------------------------------------
  // METRONOME WITH REAL WEB AUDIO CLICK OSCILLATOR + VISUAL BEAT INDICATOR
  // -------------------------------------------------------------------------
  useEffect(() => {
    if (!isMetronomeOn) {
      setMetronomeBeat(0);
      return;
    }

    let beat = 0;
    const playClick = () => {
      const audio = getStudioAudio();
      const beatInBar = (beat % 4) + 1;
      setMetronomeBeat(beatInBar);

      if (audio) {
        const { ctx, master } = audio;
        const now = ctx.currentTime;
        const isDownbeat = beatInBar === 1;
        const osc = ctx.createOscillator();
        const env = ctx.createGain();
        osc.type = isDownbeat ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(isDownbeat ? 1180 : 780, now);
        env.gain.setValueAtTime(0.0001, now);
        env.gain.linearRampToValueAtTime(isDownbeat ? 0.5 : 0.32, now + 0.004);
        env.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);
        osc.connect(env);
        env.connect(master);
        osc.start(now);
        osc.stop(now + 0.065);
      }
      beat++;
    };

    playClick();
    const intervalMs = Math.round(60000 / Math.max(60, Math.min(180, tempo)));
    const timer = window.setInterval(playClick, intervalMs);
    return () => window.clearInterval(timer);
  }, [isMetronomeOn, tempo, getStudioAudio]);

  // -------------------------------------------------------------------------
  // COMPUTER KEYBOARD PLAYABILITY FOR PIANO
  // -------------------------------------------------------------------------
  useEffect(() => {
    if (activeInstrument !== 'keyboard') return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')) {
        return;
      }
      const keyChar = e.key.toUpperCase();
      const white = WHITE_KEYS.find((k) => k.kbKey === keyChar);
      if (white) {
        triggerNote(white.name, white.freq, 'keyboard');
        return;
      }
      const black = BLACK_KEYS.find((k) => k.kbKey === keyChar);
      if (black) {
        triggerNote(black.name, black.freq, 'keyboard');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeInstrument, triggerNote]);

  // -------------------------------------------------------------------------
  // GUIDED PLAYBACK FOR NON-PIANO INSTRUMENTS (Guitar, Violin, Bansuri)
  // -------------------------------------------------------------------------
  useEffect(() => {
    if (!isPlaying || activeInstrument === 'keyboard') return;

    let step = 0;
    const beatMs = Math.max(240, Math.round((60 / tempo) * 1000 * 0.85));

    const runStep = () => {
      if (activeInstrument === 'guitar') {
        const seq = GUITAR_SEQUENCES[selectedExercise];
        if (step >= seq.length && !isLooping) {
          setIsPlaying(false);
          return;
        }
        const item = seq[step % seq.length];
        handlePluckGuitarFret(item.stringIdx, item.fret);
      } else if (activeInstrument === 'violin') {
        const seq = VIOLIN_SEQUENCES[selectedExercise];
        if (step >= seq.length && !isLooping) {
          setIsPlaying(false);
          return;
        }
        const item = seq[step % seq.length];
        handleBowViolinPosition(item.stringIdx, item.fingerIdx);
      } else if (activeInstrument === 'bansuri') {
        const seq = BANSURI_SEQUENCES[selectedExercise];
        if (step >= seq.length && !isLooping) {
          setIsPlaying(false);
          return;
        }
        const swaraIdx = seq[step % seq.length];
        handlePlayBansuriSwara(swaraIdx);
      }
      step++;
    };

    runStep();
    const timer = window.setInterval(runStep, beatMs);
    return () => window.clearInterval(timer);
  }, [
    isPlaying,
    activeInstrument,
    selectedExercise,
    tempo,
    isLooping,
    handlePluckGuitarFret,
    handleBowViolinPosition,
    handlePlayBansuriSwara,
  ]);

  // -------------------------------------------------------------------------
  // PIANO FALLING TILES CANVAS LOOP
  // -------------------------------------------------------------------------
  useEffect(() => {
    if (activeInstrument !== 'keyboard') return;
    const seq = PIANO_SEQUENCES[selectedExercise];
    const palette = ['#F4607B', '#F6D781', '#5A9AD6'];
    const initial: FallingTile[] = [0, 1, 2, 3].map((i) => {
      const kIdx = seq[i % seq.length];
      const key = WHITE_KEYS[kIdx];
      return {
        id: nextTileIdRef.current++,
        keyIndex: kIdx,
        noteName: key.name,
        freq: key.freq,
        y: 16 + i * 42,
        height: 36,
        color: palette[i % palette.length],
        triggered: false,
      };
    });
    tilesRef.current = initial;
    stepIndexRef.current = 4;
  }, [selectedExercise, activeInstrument]);

  useEffect(() => {
    if (activeInstrument !== 'keyboard') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;

    const drawRoundRect = (x: number, y: number, w: number, h: number, r: number) => {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r);
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
    };

    const renderFrame = (timestamp: number) => {
      if (!lastFrameTimeRef.current) lastFrameTimeRef.current = timestamp;
      const dt = Math.min(0.05, (timestamp - lastFrameTimeRef.current) / 1000);
      lastFrameTimeRef.current = timestamp;

      const W = canvas.width;
      const H = canvas.height;
      const keyCount = WHITE_KEYS.length;
      const colW = W / keyCount;

      const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
      bgGrad.addColorStop(0, '#241B57');
      bgGrad.addColorStop(1, '#16103A');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, W, H);

      for (let i = 0; i < keyCount; i++) {
        ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.015)';
        ctx.fillRect(i * colW, 0, colW - 1, H);
      }

      const hitLineY = H - 10;
      const lineGrad = ctx.createLinearGradient(0, hitLineY, W, hitLineY);
      lineGrad.addColorStop(0, 'rgba(244, 96, 123, 0.45)');
      lineGrad.addColorStop(0.5, 'rgba(246, 215, 129, 0.92)');
      lineGrad.addColorStop(1, 'rgba(90, 154, 214, 0.45)');
      ctx.fillStyle = lineGrad;
      ctx.fillRect(0, hitLineY, W, 3);

      const beatMs = (60 / tempo) * 1000;
      const speedPxPerSec = isPlaying ? (tempo / 100) * 120 : 0;

      if (isPlaying && timestamp - lastSpawnTimeRef.current >= beatMs * 0.78) {
        const seq = PIANO_SEQUENCES[selectedExercise];
        const idx = stepIndexRef.current;

        if (idx < seq.length || isLooping) {
          const keyIndex = seq[idx % seq.length];
          const key = WHITE_KEYS[keyIndex];
          const palette = ['#F4607B', '#F6D781', '#5A9AD6'];
          const color = palette[idx % palette.length];

          tilesRef.current.push({
            id: nextTileIdRef.current++,
            keyIndex,
            noteName: key.name,
            freq: key.freq,
            y: -48,
            height: 42,
            color,
            triggered: false,
          });
          stepIndexRef.current = idx + 1;
          lastSpawnTimeRef.current = timestamp;
        }
      }

      const remaining: FallingTile[] = [];
      for (const tile of tilesRef.current) {
        if (isPlaying) {
          tile.y += speedPxPerSec * dt;
        }

        if (isPlaying && !tile.triggered && tile.y + tile.height >= hitLineY) {
          tile.triggered = true;
          if (practiceMode !== 'free_play') {
            triggerNote(tile.noteName, tile.freq, 'keyboard');
          } else {
            setActiveNoteName(tile.noteName);
          }
        }

        if (tile.y < H + 20) {
          remaining.push(tile);

          const tx = tile.keyIndex * colW + 4;
          const tw = colW - 8;
          const tileGrad = ctx.createLinearGradient(tx, tile.y, tx, tile.y + tile.height);
          tileGrad.addColorStop(0, tile.color);
          tileGrad.addColorStop(1, `${tile.color}C8`);

          ctx.save();
          ctx.shadowColor = tile.color;
          ctx.shadowBlur = 14;
          ctx.fillStyle = tileGrad;
          drawRoundRect(tx, tile.y, tw, tile.height, 8);
          ctx.fill();
          ctx.restore();

          ctx.fillStyle = 'rgba(255, 255, 255, 0.42)';
          drawRoundRect(tx + 3, tile.y + 3, tw - 6, 5, 3);
          ctx.fill();

          ctx.fillStyle = tile.color === '#F6D781' ? '#2D2654' : '#FFFFFF';
          ctx.font = 'bold 10px system-ui, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(tile.noteName, tx + tw / 2, tile.y + tile.height / 2 + 4);
        }
      }

      tilesRef.current = remaining;
      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);
    return () => cancelAnimationFrame(rafId);
  }, [activeInstrument, isPlaying, tempo, isLooping, selectedExercise, practiceMode, triggerNote]);

  // -------------------------------------------------------------------------
  // LIVE MICROPHONE PITCH FEEDBACK (getUserMedia + AnalyserNode + YIN)
  // -------------------------------------------------------------------------
  const stopLiveMic = useCallback(() => {
    if (micRafRef.current !== null) {
      cancelAnimationFrame(micRafRef.current);
      micRafRef.current = null;
    }
    if (micStreamRef.current) {
      micStreamRef.current.getTracks().forEach((t) => t.stop());
      micStreamRef.current = null;
    }
    micAnalyserRef.current = null;
    setMicActive(false);
    setDetectedPitch(null);
    setMicStatus('Mic off — click to enable live pitch feedback');
  }, []);

  const toggleLiveMic = async () => {
    if (micActive) {
      stopLiveMic();
      return;
    }

    if (typeof navigator === 'undefined' || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setMicStatus('Microphone API unavailable in this browser or insecure context.');
      return;
    }

    try {
      setMicStatus('Requesting microphone permission...');
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: false, autoGainControl: false, noiseSuppression: false },
      });
      const audio = getStudioAudio();
      if (!audio) {
        stream.getTracks().forEach((t) => t.stop());
        setMicStatus('Web Audio API unavailable.');
        return;
      }

      const source = audio.ctx.createMediaStreamSource(stream);
      const analyser = audio.ctx.createAnalyser();
      analyser.fftSize = 2048;
      source.connect(analyser);

      micStreamRef.current = stream;
      micAnalyserRef.current = analyser;
      setMicActive(true);
      setMicStatus('Listening live — play a steady note near your microphone');

      const buffer = new Float32Array(analyser.fftSize);
      const sampleRate = audio.ctx.sampleRate;

      const analyze = () => {
        if (!micAnalyserRef.current) return;
        micAnalyserRef.current.getFloatTimeDomainData(buffer);

        // Compute RMS volume gate so background room hum doesn't flicker random notes
        let sumSq = 0;
        for (let i = 0; i < buffer.length; i++) {
          sumSq += buffer[i] * buffer[i];
        }
        const rms = Math.sqrt(sumSq / buffer.length);

        if (rms > 0.015) {
          const result = audioEngine.detectPitchYIN(buffer, sampleRate, 0.16);
          if (result.frequency && result.clarity > 0.65) {
            const noteInfo = audioEngine.frequencyToNote(result.frequency);
            setDetectedPitch({
              noteName: noteInfo.noteName,
              freq: result.frequency,
              cents: noteInfo.centsDeviation,
            });
          }
        }
        micRafRef.current = requestAnimationFrame(analyze);
      };

      micRafRef.current = requestAnimationFrame(analyze);
    } catch (err: unknown) {
      const name = err instanceof Error ? err.name : '';
      if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
        setMicStatus('Microphone permission denied — allow mic access in browser settings.');
      } else if (name === 'NotFoundError') {
        setMicStatus('No microphone hardware detected on this device.');
      } else {
        setMicStatus('Could not start microphone pitch detection.');
      }
      setMicActive(false);
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopLiveMic();
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, [stopLiveMic]);

  // -------------------------------------------------------------------------
  // TIMED PRACTICE SESSION TIMER + REAL LOGGING VIA vibexApiClient
  // -------------------------------------------------------------------------
  useEffect(() => {
    if (!sessionActive) return;
    const timer = window.setInterval(() => {
      setSessionSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [sessionActive]);

  const handleTogglePracticeSession = async () => {
    if (!sessionActive) {
      setSessionSeconds(0);
      setSessionNotesStart(notesHitCount);
      setSessionActive(true);
      setSessionToast(null);
      if (practiceMode !== 'free_play') {
        setIsPlaying(true);
      }
      return;
    }

    // End & log session
    const elapsed = Math.max(1, sessionSeconds);
    const notesInSession = Math.max(0, notesHitCount - sessionNotesStart);
    setSessionActive(false);
    setIsPlaying(false);

    // Persist genuine timed practice minutes for Home ProgressSummary
    const recordedMinutes = Math.max(1, Math.round(elapsed / 60));
    recordPracticeMinutes(recordedMinutes);

    const exerciseLabel =
      selectedExercise === 'scales_practice'
        ? 'Scales Practice'
        : selectedExercise === 'rhythm_challenge'
        ? 'Rhythm Challenge'
        : 'Note Practice';

    const res = await vibexApiClient.logPracticeSession({
      instrument: activeInstrument,
      mode: practiceMode,
      exerciseName: `${currentTabMeta.label} · ${exerciseLabel}`,
      bpm: tempo,
      durationSeconds: elapsed,
      notesPlayed: notesInSession,
      accuracyScore: notesInSession > 0 ? Math.min(100, 75 + Math.min(25, notesInSession)) : 0,
    });

    if (res.ok) {
      setSessionToast(
        `Session synced! ${formatTimer(elapsed)} at ${tempo} BPM (${notesInSession} notes played).`
      );
    } else {
      setSessionToast(
        `Session saved locally (${formatTimer(elapsed)}, ${notesInSession} notes). Backend offline — will sync when connected.`
      );
    }
  };

  const handleModeSelect = (mode: PracticeMode) => {
    setPracticeMode(mode);
    if (mode === 'free_play') {
      setIsPlaying(false);
    } else if (mode === 'scales') {
      setSelectedExercise('scales_practice');
      setIsPlaying(true);
    } else if (mode === 'exercises') {
      setSelectedExercise('rhythm_challenge');
      setIsPlaying(true);
    }
  };

  const handleRestartSequence = () => {
    stepIndexRef.current = 0;
    tilesRef.current = [];
    lastSpawnTimeRef.current = 0;
    setNotesHitCount(0);
  };

  const handleNextExercise = () => {
    const order: ExerciseKey[] = ['note_practice', 'scales_practice', 'rhythm_challenge'];
    const idx = order.indexOf(selectedExercise);
    setSelectedExercise(order[(idx + 1) % order.length]);
  };

  const exercises: Array<{
    key: ExerciseKey;
    title: string;
    subtitle: string;
    badge: string;
    accent: string;
    emoji: string;
  }> = [
    {
      key: 'note_practice',
      title: 'Note Practice',
      subtitle:
        activeInstrument === 'guitar'
          ? 'Open chord arpeggio & fret accuracy'
          : activeInstrument === 'violin'
          ? 'D & A string 1st-position pitch targets'
          : activeInstrument === 'bansuri'
          ? 'Sa-Ga-Pa melodic Swara breath control'
          : 'Melodic falling tiles & note timing',
      badge: 'Melody',
      accent: '#F4607B',
      emoji: '🎵',
    },
    {
      key: 'scales_practice',
      title: 'Scales Practice',
      subtitle:
        activeInstrument === 'bansuri'
          ? 'Bilawal Thaat Aroha & Avroha (Sa to Sa\')'
          : activeInstrument === 'violin'
          ? 'D Major ascending & descending 1st position'
          : activeInstrument === 'guitar'
          ? 'G Major fretboard scale run (frets 2–5)'
          : 'C Major ascending & descending fluidity',
      badge: 'Scales',
      accent: '#F6D781',
      emoji: '🎼',
    },
    {
      key: 'rhythm_challenge',
      title: 'Rhythm Challenge',
      subtitle: 'Pulse-locked steady tempo drill synced to BPM',
      badge: `${tempo} BPM`,
      accent: '#5A9AD6',
      emoji: '🥁',
    },
  ];

  const hideStudioForFretboardFocus =
    activeInstrument === 'guitar' && isFretboardLessonFocused;

  return (
    <div
      className={`w-full ${
        hideStudioForFretboardFocus ? 'max-w-6xl' : 'max-w-5xl'
      } mx-auto flex flex-col gap-5 pb-28 text-white animate-in fade-in duration-300`}
    >
      {/* 1. Read-Only Active Instrument Practice Header + Live Mic Pitch Toggle */}
      {!hideStudioForFretboardFocus && (
      <>
      <div className="flex items-center justify-between gap-2.5 flex-wrap">
        <div
          data-testid="practice-active-instrument-badge"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-extrabold text-white shadow-lg border border-white/30"
          style={{
            background: currentTabMeta.accent,
            boxShadow: `0 6px 18px ${currentTabMeta.accent}60`,
          }}
        >
          <span>{currentTabMeta.emoji}</span>
          <span>{currentTabMeta.label} Practice Studio</span>
          <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-white/20">
            Mentor: {activeInstrument === 'violin' || activeInstrument === 'bansuri' ? 'Echo' : 'Vibe'}
          </span>
        </div>

        {/* Live Mic Pitch Feedback Toggle */}
        <button
          type="button"
          onClick={toggleLiveMic}
          className="flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-extrabold transition-all cursor-pointer"
          style={
            micActive
              ? {
                  background: '#78C681',
                  color: '#1A1338',
                  boxShadow: '0 6px 16px rgba(120, 198, 129, 0.45)',
                }
              : {
                  background: 'rgba(255, 255, 255, 0.18)',
                  color: '#FFFFFF',
                  border: '1px solid rgba(255, 255, 255, 0.28)',
                }
          }
        >
          {micActive ? <Mic className="w-3.5 h-3.5" /> : <MicOff className="w-3.5 h-3.5" />}
          <span>{micActive ? 'Mic Pitch: ON' : 'Live Mic Pitch'}</span>
        </button>
      </div>

      {/* 2. Header Title + 4 Mode Pills (Play & Learn | Free Play | Exercises | Scales) */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white flex items-center gap-2">
            <span>{currentTabMeta.label} Practice Studio</span>
            {sessionActive && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-black bg-[#F4607B] text-white shadow-md">
                <Clock className="w-3.5 h-3.5" />
                {formatTimer(sessionSeconds)}
              </span>
            )}
          </h1>
          <p className="text-xs sm:text-sm text-white/80 mt-0.5">{currentTabMeta.subtitle}</p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {MODE_PILLS.map((m) => {
            const isActive = practiceMode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => handleModeSelect(m.id)}
                className="px-4 py-2 rounded-full text-xs sm:text-sm font-extrabold transition-all cursor-pointer"
                style={
                  isActive
                    ? {
                        background: '#F4607B',
                        color: '#FFFFFF',
                        boxShadow: '0 6px 16px rgba(244, 96, 123, 0.45)',
                      }
                    : {
                        background: 'rgba(255, 255, 255, 0.2)',
                        color: 'rgba(255, 255, 255, 0.92)',
                        border: '1px solid rgba(255, 255, 255, 0.25)',
                      }
                }
              >
                {m.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Mic Pitch Feedback Strip (shown when active or status message needs attention) */}
      {(micActive || micStatus !== 'Mic off — click to enable live pitch feedback') && (
        <div
          style={CREAM_CARD_STYLE}
          className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div className="flex items-center gap-2.5">
            <span
              className={`w-3 h-3 rounded-full shrink-0 ${micActive ? 'animate-pulse' : ''}`}
              style={{ backgroundColor: micActive ? '#78C681' : '#F4607B' }}
            />
            <div>
              <p className="text-xs font-black text-[#2D2654]">Live Microphone Pitch Feedback</p>
              <p className="text-[11px] font-semibold text-[#5E528F]">{micStatus}</p>
            </div>
          </div>

          {micActive && (
            <div className="flex items-center gap-3">
              <div className="px-3 py-1 rounded-xl bg-[#594EAD] text-white font-black text-sm min-w-[68px] text-center">
                {detectedPitch ? detectedPitch.noteName : '--'}
              </div>
              <div className="text-right">
                <p className="text-xs font-mono font-extrabold text-[#2D2654]">
                  {detectedPitch ? `${detectedPitch.freq.toFixed(1)} Hz` : 'Waiting...'}
                </p>
                <p
                  className="text-[11px] font-bold"
                  style={{
                    color:
                      detectedPitch && Math.abs(detectedPitch.cents) <= 12
                        ? '#2E8540'
                        : '#D64563',
                  }}
                >
                  {detectedPitch
                    ? `${detectedPitch.cents >= 0 ? '+' : ''}${detectedPitch.cents}¢ ${
                        Math.abs(detectedPitch.cents) <= 12 ? '(In Tune!)' : ''
                      }`
                    : 'Play a steady note'}
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      </>
      )}

      {/* GUITAR-ONLY DEDICATED CATEGORY: FRETBOARD MASTERY (10-Lesson Curriculum & Daily Routine) */}
      {activeInstrument === 'guitar' && (
        <GuitarFretboardMastery onActiveFocusChange={setIsFretboardLessonFocused} />
      )}

      {!hideStudioForFretboardFocus && (
      <>
      {/* 3. INTERACTIVE VIRTUAL INSTRUMENT STAGE (ALL 4 INSTRUMENTS) */}
      <div style={GLASS_CARD_STYLE} className="p-4 sm:p-5 flex flex-col gap-3.5 overflow-hidden">
        {/* Stage Status Header */}
        <div className="flex items-center justify-between gap-2 flex-wrap text-xs font-bold">
          <div className="flex items-center gap-2">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{
                backgroundColor: isPlaying ? '#78C681' : '#F6D781',
                boxShadow: isPlaying ? '0 0 10px #78C681' : '0 0 8px #F6D781',
              }}
            />
            <span className="text-white/95">
              {selectedExercise === 'scales_practice'
                ? 'Scales Practice'
                : selectedExercise === 'rhythm_challenge'
                ? 'Rhythm Challenge'
                : 'Note Practice'}{' '}
              · {activeInstrument === 'keyboard' ? 'Keys A–; playable' : 'Click or tap directly'}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            {activeNoteName && (
              <span
                className="px-3 py-0.5 rounded-full text-[11px] font-black text-white shadow-sm"
                style={{ background: '#F4607B' }}
              >
                {activeNoteName}
                {activeNoteFreq ? ` · ${Math.round(activeNoteFreq)}Hz` : ''}
              </span>
            )}
            <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-white/15 text-white/90">
              {notesHitCount} notes played
            </span>
          </div>
        </div>

        {/* === INSTRUMENT 1: PIANO (Canvas Falling Tiles + 2-Octave Keyboard) === */}
        {activeInstrument === 'keyboard' && (
          <div className="w-full rounded-2xl overflow-hidden border border-white/20 shadow-inner">
            <canvas ref={canvasRef} width={680} height={180} className="w-full h-44 block" />

            <div className="relative w-full h-32 bg-[#140E2E] px-1.5 pb-1.5 pt-1 select-none overflow-x-auto">
              <div className="relative w-full min-w-[500px] h-full flex gap-[2px]">
                {WHITE_KEYS.map((key) => {
                  const isActive = activeNoteName === key.name;
                  return (
                    <button
                      key={key.name}
                      type="button"
                      onPointerDown={() => triggerNote(key.name, key.freq, 'keyboard')}
                      className="relative flex-1 h-full rounded-b-lg flex flex-col justify-end items-center pb-1.5 gap-0.5 transition-all duration-75 cursor-pointer"
                      style={{
                        background: isActive
                          ? 'linear-gradient(180deg, #F4607B 0%, #F99E85 100%)'
                          : 'linear-gradient(180deg, #FFFFFF 0%, #ECE8FA 100%)',
                        color: isActive ? '#FFFFFF' : '#3C3268',
                        boxShadow: isActive
                          ? '0 0 18px rgba(244, 96, 123, 0.85)'
                          : 'inset 0 -3px 0 rgba(89, 78, 173, 0.22)',
                      }}
                    >
                      {key.kbKey && (
                        <span className="text-[9px] font-bold opacity-55 leading-none">
                          {key.kbKey}
                        </span>
                      )}
                      <span className="text-[10px] font-black leading-none">{key.name}</span>
                    </button>
                  );
                })}

                {BLACK_KEYS.map((bk) => {
                  const isActive = activeNoteName === bk.name;
                  return (
                    <button
                      key={bk.name}
                      type="button"
                      onPointerDown={(e) => {
                        e.stopPropagation();
                        triggerNote(bk.name, bk.freq, 'keyboard');
                      }}
                      className="absolute top-0 h-[58%] w-[4.4%] rounded-b-md z-10 flex flex-col justify-end items-center pb-1 transition-all duration-75 cursor-pointer"
                      style={{
                        left: `${bk.leftPercent}%`,
                        background: isActive
                          ? 'linear-gradient(180deg, #F6D781 0%, #F4607B 100%)'
                          : 'linear-gradient(180deg, #2D2458 0%, #110C26 100%)',
                        border: '1px solid rgba(255,255,255,0.16)',
                        boxShadow: isActive
                          ? '0 0 14px rgba(246, 215, 129, 0.85)'
                          : '0 4px 8px rgba(0,0,0,0.45)',
                      }}
                      title={bk.name}
                    >
                      {bk.kbKey && (
                        <span className="text-[8px] font-bold text-white/60 leading-none">
                          {bk.kbKey}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* === INSTRUMENT 2: GUITAR (6-String Interactive Fretboard 0-7 + Chord Presets) === */}
        {activeInstrument === 'guitar' && (
          <div className="flex flex-col gap-3">
            {/* Chord Shape Preset Buttons */}
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="text-xs font-extrabold text-white/85">
                Chord Presets (Click to Strum):
              </span>
              <div className="flex items-center gap-2 flex-wrap">
                {GUITAR_CHORDS.map((chord) => {
                  const isChosen = selectedChord?.name === chord.name;
                  return (
                    <button
                      key={chord.name}
                      type="button"
                      onClick={() => handlePlayGuitarChord(chord)}
                      className="px-3.5 py-1.5 rounded-full text-xs font-black transition-all cursor-pointer"
                      style={
                        isChosen
                          ? {
                              background: '#F6D781',
                              color: '#2D2654',
                              boxShadow: '0 4px 12px rgba(246, 215, 129, 0.5)',
                            }
                          : {
                              background: 'rgba(255, 255, 255, 0.18)',
                              color: '#FFFFFF',
                              border: '1px solid rgba(255, 255, 255, 0.28)',
                            }
                      }
                    >
                      {chord.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interactive Rosewood Fretboard (High e on top -> Low E on bottom) */}
            <div className="w-full overflow-x-auto rounded-2xl border border-amber-200/25 bg-gradient-to-b from-[#3A2218] to-[#26140D] p-3 shadow-inner select-none">
              <div className="min-w-[580px]">
                {/* Fret Header Numbers */}
                <div className="grid grid-cols-[54px_repeat(8,1fr)] gap-1 mb-1.5 text-[10px] font-extrabold text-amber-200/80 text-center">
                  <div>String</div>
                  {GUITAR_FRETS.map((f) => (
                    <div key={f} className="flex items-center justify-center gap-1">
                      <span>{f === 0 ? 'Open' : `Fret ${f}`}</span>
                      {(f === 3 || f === 5 || f === 7) && (
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-100/80 inline-block" />
                      )}
                    </div>
                  ))}
                </div>

                {/* 6 Strings rendered high-e (index 5) down to low-E (index 0) */}
                {[5, 4, 3, 2, 1, 0].map((stringIdx) => {
                  const str = GUITAR_STRINGS[stringIdx];
                  const chordFret = selectedChord ? selectedChord.frets[stringIdx] : null;
                  return (
                    <div
                      key={str.id}
                      className="grid grid-cols-[54px_repeat(8,1fr)] items-center relative h-10"
                    >
                      {/* String Name & Muted Indicator */}
                      <div className="flex items-center justify-center gap-1 pr-2">
                        <span className="w-7 h-7 rounded-full bg-white/15 text-xs font-black text-amber-100 flex items-center justify-center">
                          {str.label}
                        </span>
                        {chordFret === -1 && (
                          <span className="text-[11px] font-black text-[#F4607B]">✕</span>
                        )}
                      </div>

                      {/* Frets 0..7 */}
                      {GUITAR_FRETS.map((fret) => {
                        const freq = str.openFreq * Math.pow(2, fret / 12);
                        const noteLabel = freqToNoteName(freq);
                        const isPlucked =
                          activeGuitarCell?.stringIdx === stringIdx &&
                          activeGuitarCell?.fret === fret;
                        const isChordDot = chordFret !== null && chordFret === fret;

                        return (
                          <button
                            key={fret}
                            type="button"
                            onPointerDown={() => handlePluckGuitarFret(stringIdx, fret)}
                            className={`relative h-full flex items-center justify-center cursor-pointer group transition-colors ${
                              fret === 0
                                ? 'border-r-4 border-[#EFE2C6] bg-black/25'
                                : 'border-r-2 border-[#C7B398]/55 hover:bg-white/10'
                            }`}
                            title={`${str.openNote} String · Fret ${fret} (${noteLabel})`}
                          >
                            {/* Metallic String Wire */}
                            <div
                              className="absolute inset-x-0 pointer-events-none transition-all"
                              style={{
                                height: `${str.gaugePx}px`,
                                background: isPlucked
                                  ? '#F6D781'
                                  : 'linear-gradient(90deg, #D9C3A3, #F5E6CA, #C4AA87)',
                                boxShadow: isPlucked ? '0 0 10px #F6D781' : 'none',
                              }}
                            />

                            {/* Fret Touch Dot */}
                            <span
                              className={`relative z-10 w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-black transition-all ${
                                isPlucked
                                  ? 'scale-110 bg-[#F4607B] text-white shadow-lg'
                                  : isChordDot
                                  ? 'bg-[#F6D781] text-[#2D2654] shadow-md'
                                  : 'opacity-0 group-hover:opacity-100 bg-white/90 text-[#2D2654]'
                              }`}
                            >
                              {noteLabel}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* === INSTRUMENT 3: VIOLIN (4-String Fingerboard + Intonation Marker) === */}
        {activeInstrument === 'violin' && (
          <div className="flex flex-col gap-3">
            {/* Intonation & Bow Marker Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 rounded-2xl bg-[#1A133B]/75 border border-white/15 text-xs">
              <div className="flex items-center gap-2">
                <span className="font-black text-[#F6D781]">Intonation Marker:</span>
                <span className="font-bold text-white/90">
                  {activeViolinPos
                    ? `${activeViolinPos.noteName} · ${activeViolinPos.freq.toFixed(1)} Hz`
                    : 'Tap any string & finger position to bow'}
                </span>
              </div>
              <div className="flex items-center gap-2 text-[11px] font-bold text-white/75">
                <span>1st Position Guide</span>
                <span className="w-2 h-2 rounded-full bg-[#78C681]" />
                <span>Pure A4 = 440 Hz</span>
              </div>
            </div>

            {/* Ebony Fingerboard */}
            <div className="w-full overflow-x-auto rounded-2xl border border-white/20 bg-gradient-to-b from-[#1E192B] to-[#110D1B] p-3.5 shadow-inner select-none">
              <div className="min-w-[500px] flex flex-col gap-2">
                <div className="grid grid-cols-[64px_repeat(5,1fr)] gap-2 text-center text-[11px] font-extrabold text-[#F6D781]/90 pb-1">
                  <div>String</div>
                  <div>Open (0)</div>
                  <div>1st Finger</div>
                  <div>2nd Finger</div>
                  <div>3rd Finger</div>
                  <div>4th Finger</div>
                </div>

                {VIOLIN_STRINGS.map((str, sIdx) => (
                  <div
                    key={str.id}
                    className="grid grid-cols-[64px_repeat(5,1fr)] gap-2 items-center relative"
                  >
                    {/* String Badge */}
                    <div className="h-11 rounded-xl bg-white/12 border border-white/15 flex items-center justify-center font-black text-sm text-white">
                      {str.label}
                    </div>

                    {str.positions.map((pos, fIdx) => {
                      const isActive =
                        activeViolinPos?.stringIdx === sIdx &&
                        activeViolinPos?.fingerIdx === fIdx;
                      return (
                        <button
                          key={pos.label}
                          type="button"
                          onPointerDown={() => handleBowViolinPosition(sIdx, fIdx)}
                          className="relative h-11 rounded-xl flex flex-col items-center justify-center transition-all cursor-pointer overflow-hidden"
                          style={
                            isActive
                              ? {
                                  background:
                                    'linear-gradient(135deg, #F4607B 0%, #594EAD 100%)',
                                  boxShadow: '0 0 18px rgba(244, 96, 123, 0.7)',
                                  border: '1.5px solid #F6D781',
                                }
                              : {
                                  background:
                                    fIdx === 0
                                      ? 'rgba(246, 215, 129, 0.14)'
                                      : 'rgba(255, 255, 255, 0.08)',
                                  border: '1px solid rgba(255, 255, 255, 0.14)',
                                }
                          }
                        >
                          {/* Violin String Line */}
                          <div
                            className="absolute inset-x-0 top-1/2 -translate-y-1/2 pointer-events-none opacity-40"
                            style={{
                              height: `${3 - sIdx * 0.5}px`,
                              background: '#E8D9FF',
                            }}
                          />
                          <span className="relative z-10 text-xs font-black text-white">
                            {pos.noteName}
                          </span>
                          <span className="relative z-10 text-[9px] font-bold text-white/75">
                            {pos.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* === INSTRUMENT 4: BANSURI (6-Hole Bamboo Flute + Sargam Selector) === */}
        {activeInstrument === 'bansuri' && (
          <div className="flex flex-col gap-4">
            {/* Sargam Pills (Sa Re Ga Ma Pa Dha Ni Sa') */}
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
              {BANSURI_SWARAS.map((sw, idx) => {
                const isSelected = activeSwaraIdx === idx;
                return (
                  <button
                    key={sw.id}
                    type="button"
                    onPointerDown={() => handlePlayBansuriSwara(idx)}
                    className="py-2.5 px-2 rounded-2xl flex flex-col items-center justify-center transition-all cursor-pointer"
                    style={
                      isSelected
                        ? {
                            background: 'linear-gradient(135deg, #78C681 0%, #5A9AD6 100%)',
                            color: '#FFFFFF',
                            boxShadow: '0 6px 16px rgba(120, 198, 129, 0.5)',
                          }
                        : {
                            background: 'rgba(255, 255, 255, 0.16)',
                            color: '#FFFFFF',
                            border: '1px solid rgba(255, 255, 255, 0.25)',
                          }
                    }
                  >
                    <span className="text-sm font-black">{sw.swara}</span>
                    <span className="text-[10px] font-bold opacity-85">{sw.western}</span>
                  </button>
                );
              })}
            </div>

            {/* Interactive Bamboo Flute Visual with 6 Clickable Finger Holes */}
            <div className="w-full overflow-x-auto py-3 px-2">
              <div
                className="min-w-[520px] h-20 rounded-full relative flex items-center justify-between px-8 shadow-xl select-none"
                style={{
                  background:
                    'linear-gradient(180deg, #F6E09D 0%, #D9A84E 48%, #B8802C 88%, #8F5E1B 100%)',
                  border: '2px solid rgba(255, 245, 210, 0.65)',
                }}
              >
                {/* Decorative Silk Thread Bindings */}
                <div className="absolute left-24 inset-y-0 w-2 bg-[#F4607B]/85" />
                <div className="absolute right-8 inset-y-0 w-2 bg-[#594EAD]/80" />

                {/* Embouchure Blow Hole */}
                <div className="flex flex-col items-center gap-1 z-10">
                  <div className="w-8 h-6 rounded-full bg-[#2B1B0E] border-2 border-[#FCEAB6] shadow-inner" />
                  <span className="text-[9px] font-black text-[#3B230B] bg-[#FFF5D6]/85 px-1.5 rounded-full">
                    Blow
                  </span>
                </div>

                {/* 6 Interactive Playing Holes */}
                <div className="flex items-center gap-5 sm:gap-7 z-10 pr-6">
                  {customHoles.map((isClosed, holeIdx) => {
                    const isHalf =
                      BANSURI_SWARAS[activeSwaraIdx]?.halfHoleIndex === holeIdx && !isClosed;
                    return (
                      <button
                        key={holeIdx}
                        type="button"
                        onClick={() => handleToggleBansuriHole(holeIdx)}
                        aria-label={`Hole ${holeIdx + 1}: ${isClosed ? 'Closed' : 'Open'}`}
                        className="flex flex-col items-center gap-1 group cursor-pointer"
                      >
                        <div
                          className="w-9 h-9 rounded-full border-2 transition-all flex items-center justify-center shadow-md group-hover:scale-110"
                          style={{
                            borderColor: isClosed ? '#2D2654' : '#FFF7DC',
                            background: isClosed
                              ? 'radial-gradient(circle at 35% 35%, #594EAD, #1D1542)'
                              : isHalf
                              ? 'linear-gradient(90deg, #594EAD 50%, #24160A 50%)'
                              : '#24160A',
                            boxShadow: isClosed
                              ? '0 0 12px rgba(89, 78, 173, 0.7)'
                              : 'inset 0 3px 6px rgba(0,0,0,0.75)',
                          }}
                        >
                          <span className="text-[10px] font-black text-white">
                            {isClosed ? '●' : isHalf ? '◐' : '○'}
                          </span>
                        </div>
                        <span className="text-[9px] font-black text-[#3B230B] bg-[#FFF5D6]/85 px-1.5 rounded-full">
                          H{holeIdx + 1}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <p className="text-[11px] font-semibold text-white/80 text-center">
              ● Closed Hole · ○ Open Hole · Tap any Swara pill or click individual bamboo holes to
              explore fingerings
            </p>
          </div>
        )}
      </div>

      {/* 4. REAL WORKING STUDIO CONTROLS: Metronome + Visual Beat | Tempo 60-180 | Volume | Loop */}
      <div style={CREAM_CARD_STYLE} className="p-4 sm:p-5 flex flex-col gap-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
          {/* Metronome + 4-Beat Visual Indicator */}
          <div className="flex items-center justify-between md:justify-start gap-3">
            <button
              type="button"
              onClick={() => setIsMetronomeOn((prev) => !prev)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-black transition-all cursor-pointer"
              style={
                isMetronomeOn
                  ? {
                      background: '#78C681',
                      color: '#192E1C',
                      boxShadow: '0 4px 14px rgba(120, 198, 129, 0.45)',
                    }
                  : {
                      background: '#EFEAF9',
                      color: '#4B3F84',
                    }
              }
            >
              <Music className="w-4 h-4" />
              <span>{isMetronomeOn ? 'Metronome ON' : 'Metronome'}</span>
            </button>

            {/* 4-Beat Visual Indicator */}
            <div className="flex items-center gap-1.5" aria-label="Metronome beat indicator">
              {[1, 2, 3, 4].map((b) => {
                const isLit = isMetronomeOn && metronomeBeat === b;
                return (
                  <span
                    key={b}
                    className="w-3 h-3 rounded-full transition-all duration-75"
                    style={{
                      backgroundColor: isLit
                        ? b === 1
                          ? '#F4607B'
                          : '#78C681'
                        : 'rgba(89, 78, 173, 0.2)',
                      transform: isLit ? 'scale(1.3)' : 'scale(1)',
                      boxShadow: isLit ? '0 0 8px rgba(244, 96, 123, 0.65)' : 'none',
                    }}
                  />
                );
              })}
            </div>
          </div>

          {/* Tempo Slider (60 - 180 BPM) */}
          <div className="flex flex-col gap-1">
            <div className="flex items-center justify-between text-xs font-extrabold text-[#4B3F84]">
              <span className="flex items-center gap-1">
                <Sliders className="w-3.5 h-3.5 text-[#594EAD]" />
                Tempo
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setTempo((t) => Math.max(60, t - 5))}
                  aria-label="Decrease tempo"
                  className="w-6 h-6 rounded-full bg-[#EFEAF9] hover:bg-[#E2D9F5] flex items-center justify-center cursor-pointer"
                >
                  <Minus className="w-3 h-3 text-[#4B3F84]" />
                </button>
                <span className="font-mono font-black text-[#2D2654] min-w-[66px] text-center">
                  {tempo} BPM
                </span>
                <button
                  type="button"
                  onClick={() => setTempo((t) => Math.min(180, t + 5))}
                  aria-label="Increase tempo"
                  className="w-6 h-6 rounded-full bg-[#EFEAF9] hover:bg-[#E2D9F5] flex items-center justify-center cursor-pointer"
                >
                  <Plus className="w-3 h-3 text-[#4B3F84]" />
                </button>
              </div>
            </div>
            <input
              type="range"
              min={60}
              max={180}
              step={1}
              value={tempo}
              onChange={(e) => setTempo(Number(e.target.value))}
              aria-label="Tempo BPM"
              className="w-full accent-[#F4607B] cursor-pointer"
            />
          </div>

          {/* Master Volume Slider + Loop Toggle */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsMuted((m) => !m)}
              aria-label={isMuted ? 'Unmute' : 'Mute'}
              className="w-9 h-9 rounded-full bg-[#EFEAF9] hover:bg-[#E2D9F5] flex items-center justify-center shrink-0 cursor-pointer"
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="w-4 h-4 text-[#F4607B]" />
              ) : (
                <Volume2 className="w-4 h-4 text-[#594EAD]" />
              )}
            </button>
            <div className="flex-1 flex flex-col gap-0.5">
              <div className="flex justify-between text-[10px] font-extrabold text-[#5E528F]">
                <span>Volume</span>
                <span>{isMuted ? '0%' : `${Math.round(volume * 100)}%`}</span>
              </div>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={isMuted ? 0 : volume}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  setVolume(v);
                  if (v > 0 && isMuted) setIsMuted(false);
                }}
                aria-label="Master Volume"
                className="w-full accent-[#594EAD] cursor-pointer"
              />
            </div>

            <button
              type="button"
              onClick={() => setIsLooping((prev) => !prev)}
              aria-label="Toggle Loop"
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-black transition-all shrink-0 cursor-pointer"
              style={
                isLooping
                  ? {
                      background: '#F4607B',
                      color: '#FFFFFF',
                      boxShadow: '0 4px 12px rgba(244, 96, 123, 0.38)',
                    }
                  : {
                      background: '#EFEAF9',
                      color: '#4B3F84',
                    }
              }
            >
              <Repeat className="w-3.5 h-3.5" />
              <span>Loop</span>
            </button>
          </div>
        </div>
      </div>

      {/* 5. Transport Bar: Restart | Play/Pause | Next Exercise */}
      <div className="flex items-center justify-center gap-6 py-1">
        <button
          type="button"
          onClick={handleRestartSequence}
          aria-label="Restart sequence"
          className="w-12 h-12 rounded-full flex items-center justify-center transition-all hover:scale-105 cursor-pointer"
          style={{
            background: 'rgba(255, 255, 255, 0.2)',
            border: '1px solid rgba(255, 255, 255, 0.3)',
          }}
        >
          <Rewind className="w-5 h-5 text-white fill-white" />
        </button>

        <button
          type="button"
          onClick={() => setIsPlaying((prev) => !prev)}
          aria-label={isPlaying ? 'Pause guided playback' : 'Play guided playback'}
          className="w-16 h-16 rounded-full flex items-center justify-center transition-all hover:scale-105 active:scale-95 cursor-pointer"
          style={{
            background: 'linear-gradient(135deg, #F4607B 0%, #F99E85 100%)',
            boxShadow: '0 10px 26px rgba(244, 96, 123, 0.55)',
            border: '2px solid rgba(255, 255, 255, 0.4)',
          }}
        >
          {isPlaying ? (
            <Pause className="w-7 h-7 text-white fill-white" />
          ) : (
            <Play className="w-7 h-7 text-white fill-white ml-1" />
          )}
        </button>

        <button
          type="button"
          onClick={handleNextExercise}
          aria-label="Next exercise"
          className="w-12 h-12 rounded-full flex items-center justify-center transition-all hover:scale-105 cursor-pointer"
          style={{
            background: 'rgba(255, 255, 255, 0.2)',
            border: '1px solid rgba(255, 255, 255, 0.3)',
          }}
        >
          <FastForward className="w-5 h-5 text-white fill-white" />
        </button>
      </div>

      {/* 6. Practice Exercises & Scales Cards */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-black text-white tracking-tight">
            Practice Exercises &amp; Scales
          </h2>
          <div className="flex items-center gap-3 text-xs font-bold">
            <button
              type="button"
              onClick={onNavigateToLearn}
              className="text-white/85 hover:text-white flex items-center gap-1 cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Map Lessons</span>
            </button>
            <button
              type="button"
              onClick={onNavigateToSongs}
              className="text-[#F6D781] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <Music className="w-3.5 h-3.5" />
              <span>Songs</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {exercises.map((ex) => {
            const isSelected = selectedExercise === ex.key;
            return (
              <button
                key={ex.key}
                type="button"
                onClick={() => {
                  setSelectedExercise(ex.key);
                  setPracticeMode(ex.key === 'scales_practice' ? 'scales' : 'exercises');
                  setIsPlaying(true);
                }}
                style={{
                  ...CREAM_CARD_STYLE,
                  border: isSelected
                    ? `2.5px solid ${ex.accent}`
                    : '1px solid rgba(255, 255, 255, 0.9)',
                }}
                className="p-4 text-left flex items-center gap-3.5 transition-all hover:scale-[1.015] cursor-pointer"
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0"
                  style={{
                    background: `${ex.accent}24`,
                    border: `1.5px solid ${ex.accent}70`,
                  }}
                >
                  {ex.emoji}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-black text-sm sm:text-base text-[#2D2654] truncate">
                      {ex.title}
                    </h3>
                    <span
                      className="px-2 py-0.5 rounded-full text-[10px] font-black shrink-0"
                      style={{
                        background: `${ex.accent}25`,
                        color: ex.accent === '#F6D781' ? '#8A6400' : ex.accent,
                      }}
                    >
                      {ex.badge}
                    </span>
                  </div>
                  <p className="text-xs text-[#5E528F] mt-0.5 line-clamp-2">{ex.subtitle}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-[#8B7EB8] shrink-0" />
              </button>
            );
          })}
        </div>
      </div>

      {/* Session Logged Toast */}
      {sessionToast && (
        <div className="px-4 py-3 rounded-2xl bg-[#E9F8EC] text-[#1F6B33] border border-[#78C681] flex items-center gap-2.5 text-xs sm:text-sm font-extrabold shadow-lg">
          <CheckCircle2 className="w-4 h-4 shrink-0 text-[#2E8540]" />
          <span>{sessionToast}</span>
        </div>
      )}

      {/* 7. Glossy #F4607B Start / End & Log Practice Session CTA */}
      <button
        type="button"
        onClick={handleTogglePracticeSession}
        className="w-full py-4 rounded-3xl font-black text-base sm:text-lg text-white flex items-center justify-center gap-2.5 transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
        style={{
          background: sessionActive
            ? 'linear-gradient(135deg, #2E8540 0%, #5A9AD6 100%)'
            : 'linear-gradient(135deg, #F4607B 0%, #E84B7A 100%)',
          boxShadow: sessionActive
            ? '0 10px 26px rgba(90, 154, 214, 0.45)'
            : '0 10px 28px rgba(244, 96, 123, 0.5)',
          border: '1.5px solid rgba(255, 255, 255, 0.35)',
        }}
      >
        {sessionActive ? (
          <>
            <Square className="w-5 h-5 fill-white" />
            <span>
              Finish &amp; Log Session ({formatTimer(sessionSeconds)} ·{' '}
              {Math.max(0, notesHitCount - sessionNotesStart)} notes)
            </span>
          </>
        ) : (
          <>
            <Sparkles className="w-5 h-5" />
            <span>Start Practice</span>
          </>
        )}
      </button>
      </>
      )}
    </div>
  );
};
