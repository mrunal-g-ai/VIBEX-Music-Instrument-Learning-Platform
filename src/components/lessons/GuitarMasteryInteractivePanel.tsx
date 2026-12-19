/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Interactive Guitar Mastery Studio Modules (Lessons 31–40).
 * 100% SSR-safe, responsive across mobile/tablet/desktop, using real Web Audio
 * synthesis/DSP and honest MediaRecorder / AnalyserNode capture (zero fake AI grading).
 */

import React, { useEffect, useRef, useState } from 'react';
import { Download, Mic, MicOff, Play, Radio, Save, Sliders, Square, Volume2 } from 'lucide-react';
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
    durationMs: 520,
    stringIndex,
    fret,
    finger,
    startTimeMs,
  };
}

// ---------- Lesson 31: Modal Interchange ----------
interface ModalProgDef {
  id: 'diatonic' | 'borrowed_iv' | 'borrowed_b6_b7';
  label: string;
  scaleHint: string;
  chords: { symbol: string; borrowed: boolean; tones: number[]; notes: NoteGuide[] }[];
}

const MODAL_PROGRESSIONS: ModalProgDef[] = [
  {
    id: 'diatonic',
    label: 'C–Am–F–G (Diatonic)',
    scaleHint: 'C Major (Ionian) resolves stably through F (IV) → G (V)',
    chords: [
      { symbol: 'C', borrowed: false, tones: [130.81, 164.81, 196.0, 261.63], notes: [makeNote('m31-c1', 1, 3, 2), makeNote('m31-c2', 3, 5, 1), makeNote('m31-c3', 4, 5, 1)] },
      { symbol: 'Am', borrowed: false, tones: [110.0, 130.81, 164.81, 220.0], notes: [makeNote('m31-a1', 1, 0, 0), makeNote('m31-a2', 2, 2, 2), makeNote('m31-a3', 4, 1, 1)] },
      { symbol: 'F', borrowed: false, tones: [87.31, 130.81, 174.61, 220.0], notes: [makeNote('m31-f1', 0, 1, 1), makeNote('m31-f2', 2, 3, 3), makeNote('m31-f3', 3, 2, 2)] },
      { symbol: 'G', borrowed: false, tones: [98.0, 123.47, 146.83, 196.0], notes: [makeNote('m31-g1', 0, 3, 2), makeNote('m31-g2', 3, 0, 0), makeNote('m31-g3', 4, 0, 0)] },
    ],
  },
  {
    id: 'borrowed_iv',
    label: 'C–Am–Fm–G (Borrowed iv)',
    scaleHint: 'Fm borrows Ab (b6) from C Aeolian — target Ab → G voice leading!',
    chords: [
      { symbol: 'C', borrowed: false, tones: [130.81, 164.81, 196.0, 261.63], notes: [makeNote('m31-b-c1', 1, 3, 2), makeNote('m31-b-c2', 3, 5, 1)] },
      { symbol: 'Am', borrowed: false, tones: [110.0, 164.81, 220.0, 261.63], notes: [makeNote('m31-b-a1', 1, 0, 0), makeNote('m31-b-a2', 2, 2, 2)] },
      { symbol: 'Fm', borrowed: true, tones: [87.31, 130.81, 174.61, 207.65], notes: [makeNote('m31-b-fm1', 3, 1, 1), makeNote('m31-b-fm2', 4, 1, 1), makeNote('m31-b-fm3', 5, 1, 1)] },
      { symbol: 'G', borrowed: false, tones: [98.0, 146.83, 196.0, 246.94], notes: [makeNote('m31-b-g1', 3, 0, 0), makeNote('m31-b-g2', 4, 0, 0)] },
    ],
  },
  {
    id: 'borrowed_b6_b7',
    label: 'C–Ab–Bb–C (Borrowed bVI–bVII)',
    scaleHint: 'Improvise with C Minor Pentatonic over Ab–Bb, then resolve to E or C on C!',
    chords: [
      { symbol: 'C', borrowed: false, tones: [130.81, 164.81, 196.0, 261.63], notes: [makeNote('m31-p-c1', 1, 3, 2), makeNote('m31-p-c2', 4, 5, 2)] },
      { symbol: 'Ab', borrowed: true, tones: [103.83, 155.56, 207.65, 261.63], notes: [makeNote('m31-p-ab1', 0, 4, 1), makeNote('m31-p-ab2', 3, 5, 2)] },
      { symbol: 'Bb', borrowed: true, tones: [116.54, 174.61, 233.08, 293.66], notes: [makeNote('m31-p-bb1', 0, 6, 3), makeNote('m31-p-bb2', 3, 7, 4)] },
      { symbol: 'C', borrowed: false, tones: [130.81, 164.81, 196.0, 261.63], notes: [makeNote('m31-p-c3', 3, 5, 1), makeNote('m31-p-c4', 4, 5, 2)] },
    ],
  },
];

// ---------- Lesson 32: Economy Picking ----------
interface EconomySeqDef {
  id: string;
  label: string;
  detail: string;
  notes: NoteGuide[];
  strokes: ('↓' | '↑')[];
}

const ECONOMY_SEQUENCES: EconomySeqDef[] = [
  {
    id: '3nps_eco',
    label: 'C Major 3NPS (Economy)',
    detail: 'Sweep ↓ across string changes instead of resetting upward.',
    notes: [
      makeNote('e32-1', 1, 3, 1),
      makeNote('e32-2', 1, 7, 4),
      makeNote('e32-3', 2, 5, 2),
      makeNote('e32-4', 3, 5, 2),
      makeNote('e32-5', 4, 5, 1),
      makeNote('e32-6', 4, 8, 4),
    ],
    strokes: ['↓', '↑', '↓', '↓', '↓', '↑'],
  },
  {
    id: 'inversions',
    label: 'C Major 3 Inversions',
    detail: 'Root (C–E–G) → 1st Inv (E–G–C) → 2nd Inv (G–C–E).',
    notes: [
      makeNote('i32-1', 1, 3, 1),
      makeNote('i32-2', 2, 2, 1),
      makeNote('i32-3', 3, 0, 0),
      makeNote('i32-4', 2, 2, 1),
      makeNote('i32-5', 3, 5, 3),
      makeNote('i32-6', 4, 5, 3),
    ],
    strokes: ['↓', '↓', '↓', '↓', '↓', '↑'],
  },
  {
    id: 'connected_4',
    label: 'Connected C → Am → F → G',
    detail: 'Connect 4 diatonic triads inside one neck zone at 80 BPM.',
    notes: [
      makeNote('c32-1', 1, 3, 1),
      makeNote('c32-2', 2, 5, 3),
      makeNote('c32-3', 1, 0, 0),
      makeNote('c32-4', 2, 2, 2),
      makeNote('c32-5', 0, 1, 1),
      makeNote('c32-6', 0, 3, 3),
    ],
    strokes: ['↓', '↓', '↑', '↑', '↓', '↑'],
  },
];

// ---------- Lesson 33: Hybrid Picking ----------
interface HybridDrillDef {
  id: string;
  label: string;
  detail: string;
  steps: { actuator: 'Pick' | 'Middle (m)' | 'Ring (a)'; pullOff?: boolean; note: NoteGuide }[];
}

const HYBRID_DRILLS: HybridDrillDef[] = [
  {
    id: 'dg_alt',
    label: 'D Pick + G Middle',
    detail: 'Downstroke D string with Pick, pluck G string cleanly with Middle (m).',
    steps: [
      { actuator: 'Pick', note: makeNote('h33-1', 2, 0, 0) },
      { actuator: 'Middle (m)', note: makeNote('h33-2', 3, 0, 0) },
      { actuator: 'Pick', note: makeNote('h33-3', 2, 2, 2) },
      { actuator: 'Middle (m)', note: makeNote('h33-4', 3, 2, 3) },
    ],
  },
  {
    id: 'cmaj_pma',
    label: 'C Major (Pick + m + a)',
    detail: 'Assign Pick to A string, Middle (m) to G, Ring (a) to B.',
    steps: [
      { actuator: 'Pick', note: makeNote('h33-c1', 1, 3, 3) },
      { actuator: 'Middle (m)', note: makeNote('h33-c2', 3, 0, 0) },
      { actuator: 'Ring (a)', note: makeNote('h33-c3', 4, 1, 1) },
      { actuator: 'Middle (m)', note: makeNote('h33-c4', 3, 0, 0) },
    ],
  },
  {
    id: 'country_pulloff',
    label: 'Country + Pull-Offs',
    detail: 'Pick bass on low E, pluck B with Ring (a), then pull off to open B.',
    steps: [
      { actuator: 'Pick', note: makeNote('h33-p1', 0, 3, 2) },
      { actuator: 'Middle (m)', note: makeNote('h33-p2', 3, 4, 3) },
      { actuator: 'Ring (a)', pullOff: true, note: makeNote('h33-p3', 4, 3, 1) },
      { actuator: 'Pick', note: makeNote('h33-p4', 4, 0, 0) },
    ],
  },
];

// ---------- Lesson 34: Odd Meters ----------
interface OddMeterDef {
  id: '5_32' | '5_23' | '7_43' | '7_34' | 'poly_3_2';
  label: string;
  groupingText: string;
  accents: number[]; // indices in bar that get strong accent
  totalSteps: number;
  isPoly?: boolean;
}

const ODD_METERS: OddMeterDef[] = [
  { id: '5_32', label: '5/4 (3+2)', groupingText: 'Count: 1-2-3 · 1-2', accents: [0, 3], totalSteps: 5 },
  { id: '5_23', label: '5/4 (2+3)', groupingText: 'Count: 1-2 · 1-2-3', accents: [0, 2], totalSteps: 5 },
  { id: '7_43', label: '7/8 (4+3)', groupingText: 'Count: 1-2-3-4 · 1-2-3', accents: [0, 4], totalSteps: 7 },
  { id: '7_34', label: '7/8 (3+4)', groupingText: 'Count: 1-2-3 · 1-2-3-4', accents: [0, 3], totalSteps: 7 },
  { id: 'poly_3_2', label: '3 vs 2 Polyrhythm', groupingText: '6-grid: Layer A hits 0,2,4 · Layer B hits 0,3', accents: [0], totalSteps: 6, isPoly: true },
];

// ---------- Lesson 35: Tone Presets ----------
interface TonePreset {
  name: string;
  pickup: 'neck' | 'bridge';
  toneKnob: number; // 0..100
  gain: number; // 0..100
  bass: number; // -12..12
  mid: number; // -12..12
  treble: number; // -12..12
  delayAfterDrive: boolean;
}

const DEFAULT_TONE_PRESETS: TonePreset[] = [
  { name: 'Clean', pickup: 'neck', toneKnob: 78, gain: 12, bass: 3, mid: 1, treble: 4, delayAfterDrive: true },
  { name: 'Crunch', pickup: 'bridge', toneKnob: 72, gain: 52, bass: 2, mid: 4, treble: 3, delayAfterDrive: false },
  { name: 'Lead', pickup: 'neck', toneKnob: 64, gain: 84, bass: 1, mid: 6, treble: 2, delayAfterDrive: true },
];

// ---------- Lesson 38: Transcription Ear Phrases ----------
const SOLO_PHRASES: { id: number; label: string; bpm: number; notes: { freq: number; dur: number }[] }[] = [
  {
    id: 0,
    label: 'Bars 1–3',
    bpm: 84,
    notes: [
      { freq: 220.0, dur: 0.35 },
      { freq: 261.63, dur: 0.35 },
      { freq: 293.66, dur: 0.55 },
      { freq: 329.63, dur: 0.7 },
    ],
  },
  {
    id: 1,
    label: 'Bars 4–6',
    bpm: 84,
    notes: [
      { freq: 329.63, dur: 0.25 },
      { freq: 293.66, dur: 0.25 },
      { freq: 261.63, dur: 0.45 },
      { freq: 220.0, dur: 0.75 },
    ],
  },
  {
    id: 2,
    label: 'Bars 7–9',
    bpm: 84,
    notes: [
      { freq: 392.0, dur: 0.4 },
      { freq: 440.0, dur: 0.6 },
      { freq: 392.0, dur: 0.3 },
      { freq: 329.63, dur: 0.65 },
    ],
  },
  {
    id: 3,
    label: 'Bars 10–12',
    bpm: 84,
    notes: [
      { freq: 293.66, dur: 0.3 },
      { freq: 261.63, dur: 0.3 },
      { freq: 246.94, dur: 0.35 },
      { freq: 220.0, dur: 0.9 },
    ],
  },
];

// ---------- Lesson 39 & 40 Persistent Types ----------
interface EpTrackDraft {
  title: string;
  sectionA: string;
  sectionB: string;
  motif: string;
  revisionNotes: string;
}

const INITIAL_EP_TRACKS: EpTrackDraft[] = [
  { title: 'Track 1 – Midnight Motif', sectionA: 'Am – F – C – G', sectionB: 'Dm7 – G7 – Cmaj7 – E7', motif: 'A4–C5–E5–D5', revisionNotes: '' },
  { title: 'Track 2 – Borrowed Horizon', sectionA: 'C – Am – Fm – G', sectionB: 'Ab – Bb – C – C', motif: 'G4–Ab4–G4–E4', revisionNotes: '' },
  { title: 'Track 3 – Odd Groove', sectionA: 'Em7 – D6 – Cmaj7 – B7', sectionB: 'Am9 – D13 – Gmaj7 – B7', motif: 'E4–G4–B4–F#4', revisionNotes: '' },
];

export interface RecitalPieceSlot {
  role: string;
  title: string;
  minutes: number;
}

const INITIAL_RECITAL_PIECES: RecitalPieceSlot[] = [
  { role: '1. Arrangement', title: '', minutes: 6 },
  { role: '2. Original Composition', title: '', minutes: 6 },
  { role: '3. Improvised Piece', title: '', minutes: 5 },
  { role: '4. Transcribed Solo', title: '', minutes: 5 },
];

function makeDistortionCurve(amount: number): Float32Array<ArrayBuffer> {
  const k = Math.max(0, amount) * 1.4;
  const n = 2048;
  const buffer = new ArrayBuffer(n * 4);
  const curve = new Float32Array(buffer);
  for (let i = 0; i < n; i++) {
    const x = (i * 2) / n - 1;
    curve[i] = k === 0 ? x : ((3 + k) * x * 20 * (Math.PI / 180)) / (Math.PI + k * Math.abs(x));
  }
  return curve;
}

// Reusable safe recorder hook inside module
function useAudioRecorder() {
  const [isRecording, setIsRecording] = useState(false);
  const [recordingUrl, setRecordingUrl] = useState<string | null>(null);
  const [recorderError, setRecorderError] = useState<string | null>(null);
  const [inputDb, setInputDb] = useState(-60);
  const [clipped, setClipped] = useState(false);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const rafRef = useRef<number | null>(null);
  const urlRef = useRef<string | null>(null);

  const stopMeter = () => {
    if (rafRef.current !== null && typeof cancelAnimationFrame !== 'undefined') {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  };

  const cleanup = () => {
    stopMeter();
    if (recorderRef.current && recorderRef.current.state !== 'inactive') {
      try {
        recorderRef.current.stop();
      } catch {
        // Ignore stop errors
      }
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (urlRef.current && typeof URL !== 'undefined') {
      URL.revokeObjectURL(urlRef.current);
      urlRef.current = null;
    }
  };

  useEffect(() => cleanup, []);

  const toggleRecording = async (onRecorded?: (url: string) => void) => {
    setRecorderError(null);
    if (isRecording && recorderRef.current) {
      recorderRef.current.stop();
      setIsRecording(false);
      stopMeter();
      return;
    }
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      setRecorderError('Microphone recording is unavailable in this browser.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      chunksRef.current = [];
      setClipped(false);

      // Attach live AnalyserNode input meter
      try {
        const ctx = VibexAudioEngine.getInstance().getAudioContext();
        const source = ctx.createMediaStreamSource(stream);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 512;
        source.connect(analyser);
        const buf = new Float32Array(analyser.fftSize);
        const tickMeter = () => {
          analyser.getFloatTimeDomainData(buf);
          let peak = 0;
          for (let i = 0; i < buf.length; i++) {
            const abs = Math.abs(buf[i]);
            if (abs > peak) peak = abs;
          }
          const db = peak > 0.0001 ? Math.round(20 * Math.log10(peak)) : -60;
          setInputDb(Math.max(-60, Math.min(0, db)));
          if (peak >= 0.98) setClipped(true);
          rafRef.current = requestAnimationFrame(tickMeter);
        };
        rafRef.current = requestAnimationFrame(tickMeter);
      } catch {
        // Metering optional if AudioContext blocked
      }

      const mr = new MediaRecorder(stream);
      recorderRef.current = mr;
      mr.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };
      mr.onstop = () => {
        stopMeter();
        stream.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
        if (chunksRef.current.length > 0 && typeof URL !== 'undefined') {
          if (urlRef.current) URL.revokeObjectURL(urlRef.current);
          const blob = new Blob(chunksRef.current, { type: mr.mimeType || 'audio/webm' });
          const nextUrl = URL.createObjectURL(blob);
          urlRef.current = nextUrl;
          setRecordingUrl(nextUrl);
          onRecorded?.(nextUrl);
        }
      };
      mr.start();
      setIsRecording(true);
    } catch {
      setRecorderError('Microphone permission denied or no input device detected.');
    }
  };

  return { isRecording, recordingUrl, recorderError, inputDb, clipped, toggleRecording };
}

export interface GuitarMasteryInteractivePanelProps {
  lessonNumber: number;
  mode: 'learn' | 'practice';
  onFretboardOverride?: (notes: NoteGuide[]) => void;
  onSelectNoteSpot?: (stringIndex: number, fret: number) => void;
  onRecitalReadinessChange?: (ready: boolean) => void;
}

export const GuitarMasteryInteractivePanel: React.FC<GuitarMasteryInteractivePanelProps> = ({
  lessonNumber,
  mode,
  onFretboardOverride,
  onSelectNoteSpot,
  onRecitalReadinessChange,
}) => {
  const audio = VibexAudioEngine.getInstance();
  const loopTimerRef = useRef<number | null>(null);

  // L31 state
  const [modalProgIdx, setModalProgIdx] = useState(1);
  const [modalChordIdx, setModalChordIdx] = useState(0);
  const [isPlayingLoop, setIsPlayingLoop] = useState(false);

  // L32 state
  const [ecoSeqIdx, setEcoSeqIdx] = useState(0);
  const [ecoTempo, setEcoTempo] = useState<60 | 70 | 80>(80);
  const [ecoStep, setEcoStep] = useState(-1);

  // L33 state
  const [hybridIdx, setHybridIdx] = useState(0);
  const [hybridBpm, setHybridBpm] = useState<55 | 70 | 90>(70);
  const [hybridStep, setHybridStep] = useState(-1);

  // L34 state
  const [meterIdx, setMeterIdx] = useState(0);
  const [meterBeat, setMeterBeat] = useState(-1);
  const [droneOn, setDroneOn] = useState(false);

  // L35 state
  const [tonePreset, setTonePreset] = useState<TonePreset>(DEFAULT_TONE_PRESETS[0]);
  const [savedTonePresets, setSavedTonePresets] = useState<TonePreset[]>(DEFAULT_TONE_PRESETS);
  const [customToneName, setCustomToneName] = useState('');

  // L36 state
  const [take1Url, setTake1Url] = useState<string | null>(null);
  const [take2Url, setTake2Url] = useState<string | null>(null);
  const [activeTakeSlot, setActiveTakeSlot] = useState<1 | 2>(1);
  const [drumBassOn, setDrumBassOn] = useState(false);
  const [doubleTrackMsg, setDoubleTrackMsg] = useState<string | null>(null);

  // L37 state
  const [bandMode, setBandMode] = useState<'blues12' | 'rhythm' | 'trade4' | 'cues'>('trade4');
  const [bandCue, setBandCue] = useState<string>('Ready · Press Start Band Session');

  // L38 state
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [transSpeed, setTransSpeed] = useState<0.5 | 0.75 | 1>(0.75);
  const [transLoop, setTransLoop] = useState(true);
  const [transRhythm, setTransRhythm] = useState('');
  const [transNotes, setTransNotes] = useState('');
  const [transObs, setTransObs] = useState('');

  // L39 state
  const [epTracks, setEpTracks] = useState<EpTrackDraft[]>(INITIAL_EP_TRACKS);
  const [activeEpIdx, setActiveEpIdx] = useState(0);

  // L40 state
  const [recitalPieces, setRecitalPieces] = useState<RecitalPieceSlot[]>(INITIAL_RECITAL_PIECES);
  const [warmupDone, setWarmupDone] = useState(false);
  const [runThroughDone, setRunThroughDone] = useState(false);
  const [recitalReflection, setRecitalReflection] = useState('');

  const recorder = useAudioRecorder();

  const clearTimers = () => {
    if (loopTimerRef.current !== null && typeof window !== 'undefined') {
      window.clearInterval(loopTimerRef.current);
      window.clearTimeout(loopTimerRef.current);
      loopTimerRef.current = null;
    }
    setIsPlayingLoop(false);
    setEcoStep(-1);
    setHybridStep(-1);
    setMeterBeat(-1);
    setDrumBassOn(false);
    setDroneOn(false);
    audio.stopTanpuraDrone();
  };

  useEffect(() => clearTimers, [lessonNumber]);

  // Hydrate persisted state cleanly on mount / lesson switch
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const rawTones = window.localStorage.getItem('vibex_guitar_l35_tone_presets');
      if (rawTones) {
        const parsed = JSON.parse(rawTones) as TonePreset[];
        if (Array.isArray(parsed) && parsed.length > 0) setSavedTonePresets(parsed);
      }
      const rawTrans = window.localStorage.getItem('vibex_guitar_l38_transcription');
      if (rawTrans) {
        const p = JSON.parse(rawTrans) as { rhythm?: string; notes?: string; obs?: string };
        setTransRhythm(p.rhythm || '');
        setTransNotes(p.notes || '');
        setTransObs(p.obs || '');
      }
      const rawEp = window.localStorage.getItem('vibex_guitar_l39_ep');
      if (rawEp) {
        const p = JSON.parse(rawEp) as EpTrackDraft[];
        if (Array.isArray(p) && p.length === 3) setEpTracks(p);
      }
      const rawRecital = window.localStorage.getItem('vibex_guitar_l40_recital');
      if (rawRecital) {
        const p = JSON.parse(rawRecital) as {
          pieces?: RecitalPieceSlot[];
          warmup?: boolean;
          runThrough?: boolean;
          reflection?: string;
        };
        if (Array.isArray(p.pieces) && p.pieces.length === 4) setRecitalPieces(p.pieces);
        setWarmupDone(Boolean(p.warmup));
        setRunThroughDone(Boolean(p.runThrough));
        setRecitalReflection(p.reflection || '');
      }
    } catch {
      // Ignore storage parse failures
    }
  }, [lessonNumber]);

  // Persist L38, L39, L40 & notify parent on L40 readiness
  useEffect(() => {
    if (typeof window === 'undefined' || lessonNumber !== 38) return;
    try {
      window.localStorage.setItem(
        'vibex_guitar_l38_transcription',
        JSON.stringify({ rhythm: transRhythm, notes: transNotes, obs: transObs }),
      );
    } catch {
      // Ignore
    }
  }, [lessonNumber, transRhythm, transNotes, transObs]);

  useEffect(() => {
    if (typeof window === 'undefined' || lessonNumber !== 39) return;
    try {
      window.localStorage.setItem('vibex_guitar_l39_ep', JSON.stringify(epTracks));
    } catch {
      // Ignore
    }
  }, [lessonNumber, epTracks]);

  useEffect(() => {
    if (typeof window !== 'undefined' && lessonNumber === 40) {
      try {
        window.localStorage.setItem(
          'vibex_guitar_l40_recital',
          JSON.stringify({
            pieces: recitalPieces,
            warmup: warmupDone,
            runThrough: runThroughDone,
            reflection: recitalReflection,
          }),
        );
      } catch {
        // Ignore
      }
    }
    if (lessonNumber === 40 && onRecitalReadinessChange) {
      const allPiecesNamed = recitalPieces.every((p) => p.title.trim().length > 0);
      const hasEvaluation = recitalReflection.trim().length >= 10 || Boolean(recorder.recordingUrl);
      onRecitalReadinessChange(allPiecesNamed && runThroughDone && hasEvaluation);
    }
  }, [lessonNumber, recitalPieces, warmupDone, runThroughDone, recitalReflection, recorder.recordingUrl, onRecitalReadinessChange]);

  // Push dynamic fretboard guides for L31–33
  useEffect(() => {
    if (!onFretboardOverride) return;
    if (lessonNumber === 31) {
      const prog = MODAL_PROGRESSIONS[modalProgIdx] || MODAL_PROGRESSIONS[0];
      onFretboardOverride(prog.chords[modalChordIdx]?.notes || []);
    } else if (lessonNumber === 32) {
      onFretboardOverride(ECONOMY_SEQUENCES[ecoSeqIdx]?.notes || []);
    } else if (lessonNumber === 33) {
      onFretboardOverride(HYBRID_DRILLS[hybridIdx]?.steps.map((s) => s.note) || []);
    }
  }, [lessonNumber, modalProgIdx, modalChordIdx, ecoSeqIdx, hybridIdx, onFretboardOverride]);

  // -------- LESSON 31 --------
  if (lessonNumber === 31) {
    const prog = MODAL_PROGRESSIONS[modalProgIdx];
    const toggleModalPlay = () => {
      if (isPlayingLoop) {
        clearTimers();
        return;
      }
      setIsPlayingLoop(true);
      let idx = 0;
      const hitChord = (cIdx: number) => {
        setModalChordIdx(cIdx);
        prog.chords[cIdx].tones.forEach((f, n) => {
          setTimeout(() => audio.playInstrumentNote('guitar', f, 750), n * 35);
        });
      };
      hitChord(0);
      loopTimerRef.current = window.setInterval(() => {
        idx = (idx + 1) % prog.chords.length;
        hitChord(idx);
      }, 1500);
    };

    return (
      <div data-testid="mastery-l31-modal" className="w-full rounded-2xl bg-[#160E35] border border-[#3C2B73] p-3.5 space-y-2.5 text-white">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-black text-[#FDE047] uppercase tracking-wider">Modal Interchange Studio</span>
          <button
            type="button"
            onClick={toggleModalPlay}
            className="min-h-[34px] px-3 py-1 rounded-full bg-[#FDE047] text-[#1A103D] text-xs font-black cursor-pointer inline-flex items-center gap-1"
          >
            {isPlayingLoop ? <Square className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            <span>{isPlayingLoop ? 'Stop Loop' : 'Play Progression'}</span>
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {MODAL_PROGRESSIONS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                clearTimers();
                setModalProgIdx(i);
                setModalChordIdx(0);
              }}
              className={`min-h-[34px] px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                modalProgIdx === i ? 'bg-[#F472B6] text-[#1A103D]' : 'bg-white/10 text-purple-100 hover:bg-white/20'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-4 gap-2">
          {prog.chords.map((c, idx) => (
            <button
              key={`${c.symbol}-${idx}`}
              type="button"
              onClick={() => {
                setModalChordIdx(idx);
                c.tones.forEach((f, n) => setTimeout(() => audio.playInstrumentNote('guitar', f, 700), n * 35));
              }}
              className={`py-2 rounded-xl border text-center cursor-pointer transition ${
                modalChordIdx === idx
                  ? 'bg-[#FDE047] text-[#1A103D] border-white font-black'
                  : c.borrowed
                  ? 'bg-[#F472B6]/20 border-[#F472B6]/60 text-pink-100'
                  : 'bg-white/5 border-white/15 text-purple-100'
              }`}
            >
              <div className="text-sm font-black">{c.symbol}</div>
              <div className="text-[10px] opacity-85">{c.borrowed ? 'Borrowed' : 'Diatonic'}</div>
            </button>
          ))}
        </div>

        <p className="text-xs text-purple-200">{prog.scaleHint}</p>

        {mode === 'practice' && (
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => recorder.toggleRecording()}
              className={`min-h-[36px] px-3 py-1 rounded-full text-xs font-extrabold cursor-pointer inline-flex items-center gap-1.5 ${
                recorder.isRecording ? 'bg-[#F4607B] text-white' : 'bg-white/15 text-white hover:bg-white/25'
              }`}
            >
              {recorder.isRecording ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
              <span>{recorder.isRecording ? 'Stop Improv Take' : 'Record Improvisation'}</span>
            </button>
            {recorder.recordingUrl && <audio controls src={recorder.recordingUrl} className="h-8 max-w-full" />}
            {recorder.recorderError && <span className="text-[11px] text-amber-300">{recorder.recorderError}</span>}
          </div>
        )}
      </div>
    );
  }

  // -------- LESSON 32 --------
  if (lessonNumber === 32) {
    const seq = ECONOMY_SEQUENCES[ecoSeqIdx];
    const togglePlayEco = () => {
      if (isPlayingLoop) {
        clearTimers();
        return;
      }
      setIsPlayingLoop(true);
      let s = 0;
      const ms = Math.round(60000 / ecoTempo / 2);
      const stepHit = (idx: number) => {
        setEcoStep(idx);
        const n = seq.notes[idx];
        audio.playInstrumentNote('guitar', n.frequency, 420);
        onSelectNoteSpot?.(n.stringIndex ?? 0, n.fret ?? 0);
      };
      stepHit(0);
      loopTimerRef.current = window.setInterval(() => {
        s = (s + 1) % seq.notes.length;
        stepHit(s);
      }, ms);
    };

    return (
      <div data-testid="mastery-l32-economy" className="w-full rounded-2xl bg-[#160E35] border border-[#3C2B73] p-3.5 space-y-2.5 text-white">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-black text-[#FDE047] uppercase tracking-wider">Economy Picking &amp; Inversions</span>
          <div className="flex items-center gap-1.5">
            {([60, 70, 80] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setEcoTempo(t)}
                className={`px-2 py-0.5 rounded-full text-[11px] font-bold cursor-pointer ${
                  ecoTempo === t ? 'bg-[#38BDF8] text-[#0D0E17]' : 'bg-white/10 text-purple-100'
                }`}
              >
                {t} BPM
              </button>
            ))}
            <button
              type="button"
              onClick={togglePlayEco}
              className="min-h-[34px] px-3 py-1 rounded-full bg-[#FDE047] text-[#1A103D] text-xs font-black cursor-pointer inline-flex items-center gap-1"
            >
              {isPlayingLoop ? <Square className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              <span>{isPlayingLoop ? 'Stop' : 'Animate Path'}</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {ECONOMY_SEQUENCES.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                clearTimers();
                setEcoSeqIdx(idx);
              }}
              className={`min-h-[34px] px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                ecoSeqIdx === idx ? 'bg-[#F472B6] text-[#1A103D]' : 'bg-white/10 text-purple-100'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-6 gap-1.5">
          {seq.notes.map((n, i) => (
            <button
              key={n.id}
              type="button"
              onClick={() => {
                audio.playInstrumentNote('guitar', n.frequency, 500);
                onSelectNoteSpot?.(n.stringIndex ?? 0, n.fret ?? 0);
              }}
              className={`py-2 rounded-xl border text-center cursor-pointer ${
                ecoStep === i ? 'bg-[#FDE047] text-[#1A103D] border-white font-black' : 'bg-white/5 border-white/15'
              }`}
            >
              <div className="text-sm font-black">{seq.strokes[i]}</div>
              <div className="text-[11px] font-mono">S{6 - (n.stringIndex ?? 0)}:F{n.fret}</div>
              <div className="text-[10px] opacity-80">{n.name}</div>
            </button>
          ))}
        </div>
        <p className="text-xs text-purple-200">{seq.detail}</p>
      </div>
    );
  }

  // -------- LESSON 33 --------
  if (lessonNumber === 33) {
    const drill = HYBRID_DRILLS[hybridIdx];
    const toggleHybrid = () => {
      if (isPlayingLoop) {
        clearTimers();
        return;
      }
      setIsPlayingLoop(true);
      let i = 0;
      const hit = (idx: number) => {
        setHybridStep(idx);
        const n = drill.steps[idx].note;
        audio.playInstrumentNote('guitar', n.frequency, 450);
        onSelectNoteSpot?.(n.stringIndex ?? 0, n.fret ?? 0);
      };
      hit(0);
      loopTimerRef.current = window.setInterval(() => {
        i = (i + 1) % drill.steps.length;
        hit(i);
      }, Math.round(60000 / hybridBpm));
    };

    return (
      <div data-testid="mastery-l33-hybrid" className="w-full rounded-2xl bg-[#160E35] border border-[#3C2B73] p-3.5 space-y-2.5 text-white">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-black text-[#FDE047] uppercase tracking-wider">Hybrid Picking Hand Assignment</span>
          <div className="flex items-center gap-1.5">
            {([55, 70, 90] as const).map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setHybridBpm(b)}
                className={`px-2 py-0.5 rounded-full text-[11px] font-bold cursor-pointer ${
                  hybridBpm === b ? 'bg-[#38BDF8] text-[#0D0E17]' : 'bg-white/10 text-purple-100'
                }`}
              >
                {b} BPM
              </button>
            ))}
            <button
              type="button"
              onClick={toggleHybrid}
              className="min-h-[34px] px-3 py-1 rounded-full bg-[#FDE047] text-[#1A103D] text-xs font-black cursor-pointer inline-flex items-center gap-1"
            >
              {isPlayingLoop ? <Square className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              <span>{isPlayingLoop ? 'Stop' : 'Run Drill'}</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {HYBRID_DRILLS.map((d, idx) => (
            <button
              key={d.id}
              type="button"
              onClick={() => {
                clearTimers();
                setHybridIdx(idx);
              }}
              className={`min-h-[34px] px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                hybridIdx === idx ? 'bg-[#F472B6] text-[#1A103D]' : 'bg-white/10 text-purple-100'
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {drill.steps.map((st, idx) => (
            <button
              key={`${st.note.id}-${idx}`}
              type="button"
              onClick={() => audio.playInstrumentNote('guitar', st.note.frequency, 500)}
              className={`p-2 rounded-xl border text-left cursor-pointer ${
                hybridStep === idx ? 'bg-[#FDE047] text-[#1A103D] border-white font-black' : 'bg-white/5 border-white/15'
              }`}
            >
              <div className="text-xs font-black">{st.actuator}{st.pullOff ? ' + p.o.' : ''}</div>
              <div className="text-[11px] font-mono">
                String {6 - (st.note.stringIndex ?? 0)} · {st.note.name}
              </div>
            </button>
          ))}
        </div>
        <p className="text-xs text-purple-200">{drill.detail}</p>
      </div>
    );
  }

  // -------- LESSON 34 --------
  if (lessonNumber === 34) {
    const meter = ODD_METERS[meterIdx];
    const toggleOddMeter = () => {
      if (isPlayingLoop) {
        clearTimers();
        return;
      }
      setIsPlayingLoop(true);
      let b = 0;
      const playBeat = (idx: number) => {
        setMeterBeat(idx);
        if (meter.isPoly) {
          const hitA = idx % 2 === 0;
          const hitB = idx % 3 === 0;
          if (hitA) audio.playInstrumentNote('guitar', 329.63, 180);
          if (hitB) audio.playInstrumentNote('guitar', 164.81, 220);
        } else {
          const isAccent = meter.accents.includes(idx);
          audio.playInstrumentNote('guitar', isAccent ? 329.63 : 196.0, 220);
        }
      };
      playBeat(0);
      loopTimerRef.current = window.setInterval(() => {
        b = (b + 1) % meter.totalSteps;
        playBeat(b);
      }, meter.id.startsWith('7_') ? 280 : 420);
    };

    return (
      <div data-testid="mastery-l34-odd-meters" className="w-full rounded-2xl bg-[#160E35] border border-[#3C2B73] p-3.5 space-y-2.5 text-white">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-black text-[#FDE047] uppercase tracking-wider">Odd Meters &amp; Polyrhythm Grid</span>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => {
                if (droneOn) {
                  audio.stopTanpuraDrone();
                  setDroneOn(false);
                } else {
                  audio.startTanpuraDrone('E2');
                  setDroneOn(true);
                }
              }}
              className={`min-h-[34px] px-2.5 py-1 rounded-full text-[11px] font-bold cursor-pointer ${
                droneOn ? 'bg-[#38BDF8] text-[#0D0E17]' : 'bg-white/10 text-purple-100'
              }`}
            >
              {droneOn ? 'Stop E2 Drone' : 'E2 Riff Drone'}
            </button>
            <button
              type="button"
              onClick={toggleOddMeter}
              className="min-h-[34px] px-3 py-1 rounded-full bg-[#FDE047] text-[#1A103D] text-xs font-black cursor-pointer inline-flex items-center gap-1"
            >
              {isPlayingLoop ? <Square className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              <span>{isPlayingLoop ? 'Stop Grid' : 'Start Pulse'}</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {ODD_METERS.map((m, i) => (
            <button
              key={m.id}
              type="button"
              onClick={() => {
                clearTimers();
                setMeterIdx(i);
              }}
              className={`min-h-[34px] px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                meterIdx === i ? 'bg-[#F472B6] text-[#1A103D]' : 'bg-white/10 text-purple-100'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        {meter.isPoly ? (
          <div className="space-y-1.5">
            <div className="grid grid-cols-6 gap-1.5 text-center text-[11px] font-bold">
              {Array.from({ length: 6 }, (_, i) => (
                <div
                  key={`pa-${i}`}
                  className={`py-2 rounded-lg border ${
                    meterBeat === i && i % 2 === 0
                      ? 'bg-[#FDE047] text-[#1A103D] border-white'
                      : i % 2 === 0
                      ? 'bg-[#F472B6]/30 border-[#F472B6]'
                      : 'bg-white/5 border-white/10 opacity-40'
                  }`}
                >
                  3-Layer ({i % 2 === 0 ? 'CLAP' : '·'})
                </div>
              ))}
            </div>
            <div className="grid grid-cols-6 gap-1.5 text-center text-[11px] font-bold">
              {Array.from({ length: 6 }, (_, i) => (
                <div
                  key={`pb-${i}`}
                  className={`py-2 rounded-lg border ${
                    meterBeat === i && i % 3 === 0
                      ? 'bg-[#38BDF8] text-[#0D0E17] border-white'
                      : i % 3 === 0
                      ? 'bg-[#38BDF8]/30 border-[#38BDF8]'
                      : 'bg-white/5 border-white/10 opacity-40'
                  }`}
                >
                  2-Layer ({i % 3 === 0 ? 'TAP' : '·'})
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className={`grid gap-1.5 ${meter.totalSteps === 5 ? 'grid-cols-5' : 'grid-cols-7'}`}>
            {Array.from({ length: meter.totalSteps }, (_, i) => {
              const accent = meter.accents.includes(i);
              return (
                <div
                  key={i}
                  className={`py-2.5 rounded-xl border text-center font-mono text-xs font-black ${
                    meterBeat === i
                      ? 'bg-[#FDE047] text-[#1A103D] border-white'
                      : accent
                      ? 'bg-[#F472B6]/25 border-[#F472B6] text-pink-100'
                      : 'bg-white/5 border-white/15 text-purple-100'
                  }`}
                >
                  {i + 1}
                </div>
              );
            })}
          </div>
        )}
        <p className="text-xs text-purple-200">{meter.groupingText}</p>
        {mode === 'practice' && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => recorder.toggleRecording()}
              className={`min-h-[34px] px-3 py-1 rounded-full text-xs font-bold cursor-pointer inline-flex items-center gap-1 ${
                recorder.isRecording ? 'bg-[#F4607B] text-white' : 'bg-white/15 text-white'
              }`}
            >
              {recorder.isRecording ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
              <span>{recorder.isRecording ? 'Stop Rhythm Take' : 'Record Rhythm Take'}</span>
            </button>
            {recorder.recordingUrl && <audio controls src={recorder.recordingUrl} className="h-8 max-w-full" />}
          </div>
        )}
      </div>
    );
  }

  // -------- LESSON 35 --------
  if (lessonNumber === 35) {
    const playToneRiff = () => {
      const ctx = audio.getAudioContext();
      const riffFreqs = [110, 130.81, 146.83, 164.81, 220];
      riffFreqs.forEach((f, idx) => {
        const start = ctx.currentTime + idx * 0.24;
        const osc = ctx.createOscillator();
        osc.type = tonePreset.pickup === 'bridge' ? 'sawtooth' : 'triangle';
        osc.frequency.setValueAtTime(f, start);

        const toneFilter = ctx.createBiquadFilter();
        toneFilter.type = 'lowpass';
        const pickupBright = tonePreset.pickup === 'bridge' ? 3800 : 2100;
        toneFilter.frequency.setValueAtTime(450 + (tonePreset.toneKnob / 100) * pickupBright, start);

        const shaper = ctx.createWaveShaper();
        shaper.curve = makeDistortionCurve(tonePreset.gain);

        const bassEq = ctx.createBiquadFilter();
        bassEq.type = 'lowshelf';
        bassEq.frequency.setValueAtTime(200, start);
        bassEq.gain.setValueAtTime(tonePreset.bass, start);

        const midEq = ctx.createBiquadFilter();
        midEq.type = 'peaking';
        midEq.frequency.setValueAtTime(900, start);
        midEq.gain.setValueAtTime(tonePreset.mid, start);

        const trebleEq = ctx.createBiquadFilter();
        trebleEq.type = 'highshelf';
        trebleEq.frequency.setValueAtTime(2800, start);
        trebleEq.gain.setValueAtTime(tonePreset.treble, start);

        const env = ctx.createGain();
        env.gain.setValueAtTime(0.001, start);
        env.gain.linearRampToValueAtTime(0.2, start + 0.02);
        env.gain.exponentialRampToValueAtTime(0.001, start + 0.35);

        osc.connect(toneFilter);
        if (tonePreset.delayAfterDrive) {
          toneFilter.connect(shaper);
          shaper.connect(bassEq);
        } else {
          toneFilter.connect(bassEq);
          bassEq.connect(shaper);
        }
        const eqOut = tonePreset.delayAfterDrive ? bassEq : shaper;
        eqOut.connect(midEq);
        midEq.connect(trebleEq);
        trebleEq.connect(env);
        env.connect(ctx.destination);

        if (tonePreset.delayAfterDrive) {
          const delay = ctx.createDelay(1.0);
          delay.delayTime.setValueAtTime(0.28, start);
          const delayGain = ctx.createGain();
          delayGain.gain.setValueAtTime(0.28, start);
          env.connect(delay);
          delay.connect(delayGain);
          delayGain.connect(ctx.destination);
        }

        osc.start(start);
        osc.stop(start + 0.45);
      });
    };

    const saveNamedPreset = () => {
      const cleanName = customToneName.trim() || `${tonePreset.name} Mix`;
      const next = [...savedTonePresets.filter((p) => p.name !== cleanName), { ...tonePreset, name: cleanName }];
      setSavedTonePresets(next);
      setCustomToneName('');
      if (typeof window !== 'undefined') {
        try {
          window.localStorage.setItem('vibex_guitar_l35_tone_presets', JSON.stringify(next));
        } catch {
          // Ignore
        }
      }
    };

    return (
      <div data-testid="mastery-l35-tone" className="w-full rounded-2xl bg-[#160E35] border border-[#3C2B73] p-3.5 space-y-2.5 text-white">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-black text-[#FDE047] uppercase tracking-wider flex items-center gap-1.5">
            <Sliders className="w-3.5 h-3.5" /> Signal Chain: Guitar → Effects → Amplifier → Speaker
          </span>
          <button
            type="button"
            onClick={playToneRiff}
            className="min-h-[34px] px-3 py-1 rounded-full bg-[#FDE047] text-[#1A103D] text-xs font-black cursor-pointer inline-flex items-center gap-1"
          >
            <Volume2 className="w-3.5 h-3.5" /> Audition Riff Tone
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {savedTonePresets.map((p) => (
            <button
              key={p.name}
              type="button"
              onClick={() => setTonePreset(p)}
              className={`min-h-[32px] px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                tonePreset.name === p.name ? 'bg-[#F472B6] text-[#1A103D]' : 'bg-white/10 text-purple-100'
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
          <div className="rounded-lg bg-white/5 p-2 space-y-1">
            <div className="font-bold text-purple-200">Pickup</div>
            <button
              type="button"
              onClick={() => setTonePreset((t) => ({ ...t, pickup: t.pickup === 'neck' ? 'bridge' : 'neck' }))}
              className="w-full py-1 rounded bg-[#38BDF8]/25 text-sky-200 font-bold cursor-pointer capitalize"
            >
              {tonePreset.pickup} Pickup
            </button>
          </div>
          <label className="rounded-lg bg-white/5 p-2 space-y-1 block">
            <div className="font-bold text-purple-200">Tone ({tonePreset.toneKnob}%)</div>
            <input type="range" min={0} max={100} value={tonePreset.toneKnob} onChange={(e) => setTonePreset((t) => ({ ...t, toneKnob: Number(e.target.value) }))} className="w-full accent-[#FDE047]" />
          </label>
          <label className="rounded-lg bg-white/5 p-2 space-y-1 block">
            <div className="font-bold text-purple-200">Gain ({tonePreset.gain}%)</div>
            <input type="range" min={0} max={100} value={tonePreset.gain} onChange={(e) => setTonePreset((t) => ({ ...t, gain: Number(e.target.value) }))} className="w-full accent-[#F472B6]" />
          </label>
          <div className="rounded-lg bg-white/5 p-2 space-y-1">
            <div className="font-bold text-purple-200">Effects Order</div>
            <button
              type="button"
              onClick={() => setTonePreset((t) => ({ ...t, delayAfterDrive: !t.delayAfterDrive }))}
              className="w-full py-1 rounded bg-white/15 font-bold cursor-pointer text-[10px]"
            >
              {tonePreset.delayAfterDrive ? 'Delay After Drive' : 'Clean Path'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 text-[11px]">
          {(['bass', 'mid', 'treble'] as const).map((band) => (
            <label key={band} className="rounded-lg bg-white/5 p-2 block">
              <div className="font-bold capitalize text-purple-200">
                {band}: {tonePreset[band] > 0 ? `+${tonePreset[band]}` : tonePreset[band]} dB
              </div>
              <input
                type="range"
                min={-12}
                max={12}
                value={tonePreset[band]}
                onChange={(e) => setTonePreset((t) => ({ ...t, [band]: Number(e.target.value) }))}
                className="w-full accent-[#38BDF8]"
              />
            </label>
          ))}
        </div>

        {mode === 'practice' && (
          <div className="flex flex-wrap gap-2">
            <input
              type="text"
              value={customToneName}
              onChange={(e) => setCustomToneName(e.target.value)}
              placeholder="Name custom tone preset..."
              className="flex-1 min-w-[160px] rounded-lg bg-[#0E0824] border border-white/20 px-2.5 py-1.5 text-xs text-white"
            />
            <button
              type="button"
              onClick={saveNamedPreset}
              className="min-h-[34px] px-3 py-1 rounded-lg bg-[#45D483] text-[#0D0E17] text-xs font-black cursor-pointer inline-flex items-center gap-1"
            >
              <Save className="w-3.5 h-3.5" /> Save Preset
            </button>
          </div>
        )}
      </div>
    );
  }

  // -------- LESSON 36 --------
  if (lessonNumber === 36) {
    const playDrumAndBass = () => {
      if (drumBassOn) {
        clearTimers();
        return;
      }
      setDrumBassOn(true);
      let step = 0;
      const bassNotes = [82.41, 82.41, 98.0, 110.0];
      const tick = () => {
        audio.playInstrumentNote('guitar', bassNotes[step % 4], 260, step % 2 === 0 ? 0.9 : 0.65);
        step++;
      };
      tick();
      loopTimerRef.current = window.setInterval(tick, 420);
    };

    return (
      <div data-testid="mastery-l36-recording" className="w-full rounded-2xl bg-[#160E35] border border-[#3C2B73] p-3.5 space-y-2.5 text-white">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-black text-[#FDE047] uppercase tracking-wider">Home Recording &amp; Stereo Mix</span>
          <button
            type="button"
            onClick={playDrumAndBass}
            className={`min-h-[34px] px-3 py-1 rounded-full text-xs font-black cursor-pointer ${
              drumBassOn ? 'bg-[#38BDF8] text-[#0D0E17]' : 'bg-white/15 text-white'
            }`}
          >
            {drumBassOn ? 'Stop Bass & Click' : 'Play Bass & Click Loop'}
          </button>
        </div>

        {/* Honest dB headroom bar */}
        <div className="rounded-xl bg-[#0E0824] p-2.5 space-y-1">
          <div className="flex justify-between text-[11px] font-mono">
            <span>Input Level (target ≤ −6 dB)</span>
            <span className={recorder.clipped ? 'text-red-400 font-black' : 'text-emerald-300'}>
              {recorder.inputDb} dB {recorder.clipped ? '· CLIP!' : '· Safe Headroom'}
            </span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-white/10 overflow-hidden">
            <div
              className={`h-full transition-all ${recorder.clipped ? 'bg-red-500' : recorder.inputDb > -6 ? 'bg-amber-400' : 'bg-[#45D483]'}`}
              style={{ width: `${Math.max(4, ((recorder.inputDb + 60) / 60) * 100)}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {([1, 2] as const).map((slot) => {
            const url = slot === 1 ? take1Url : take2Url;
            const pan = slot === 1 ? 'Pan L (-75%)' : 'Pan R (+75%)';
            return (
              <div key={slot} className="rounded-xl bg-white/5 border border-white/15 p-2.5 space-y-1.5">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span>Take {slot} ({pan})</span>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTakeSlot(slot);
                      recorder.toggleRecording((nextUrl) => {
                        if (slot === 1) setTake1Url(nextUrl);
                        else setTake2Url(nextUrl);
                      });
                    }}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-black cursor-pointer ${
                      recorder.isRecording && activeTakeSlot === slot
                        ? 'bg-[#F4607B] text-white'
                        : 'bg-[#FDE047] text-[#1A103D]'
                    }`}
                  >
                    {recorder.isRecording && activeTakeSlot === slot ? 'Stop' : `Record Take ${slot}`}
                  </button>
                </div>
                {url && <audio controls src={url} className="w-full h-8" />}
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {take1Url && take2Url && (
            <button
              type="button"
              onClick={async () => {
                try {
                  const ctx = audio.getAudioContext();
                  const [buf1, buf2] = await Promise.all([
                    fetch(take1Url).then((r) => r.arrayBuffer()).then((ab) => ctx.decodeAudioData(ab)),
                    fetch(take2Url).then((r) => r.arrayBuffer()).then((ab) => ctx.decodeAudioData(ab)),
                  ]);
                  const src1 = ctx.createBufferSource();
                  const src2 = ctx.createBufferSource();
                  const pan1 = ctx.createStereoPanner();
                  const pan2 = ctx.createStereoPanner();
                  pan1.pan.value = -0.75;
                  pan2.pan.value = 0.75;
                  src1.buffer = buf1;
                  src2.buffer = buf2;
                  src1.connect(pan1).connect(ctx.destination);
                  src2.connect(pan2).connect(ctx.destination);
                  src1.start();
                  src2.start();
                  setDoubleTrackMsg('Playing Take 1 (Left -75%) + Take 2 (Right +75%) stereo mix.');
                } catch {
                  setDoubleTrackMsg('Stereo decode unavailable for this codec; use individual players above.');
                }
              }}
              className="min-h-[34px] px-3 py-1 rounded-full bg-[#45D483] text-[#0D0E17] text-xs font-black cursor-pointer"
            >
              Audition L/R Double Track
            </button>
          )}
          {(take1Url || take2Url) && (
            <a
              href={take2Url || take1Url || undefined}
              download="vibex-guitar-mix.webm"
              className="min-h-[34px] px-3 py-1 rounded-full bg-white/15 text-white text-xs font-bold inline-flex items-center gap-1"
            >
              <Download className="w-3.5 h-3.5" /> Export Track
            </a>
          )}
          {doubleTrackMsg && <span className="text-[11px] text-emerald-300">{doubleTrackMsg}</span>}
          {recorder.recorderError && <span className="text-[11px] text-amber-300">{recorder.recorderError}</span>}
        </div>
      </div>
    );
  }

  // -------- LESSON 37 --------
  if (lessonNumber === 37) {
    const startBand = () => {
      if (isPlayingLoop) {
        clearTimers();
        setBandCue('Session Stopped');
        return;
      }
      setIsPlayingLoop(true);
      let beat = -4;
      const runTick = () => {
        if (beat < 0) {
          const num = 5 + beat;
          setBandCue(`COUNT-IN: ${num}`);
          audio.playInstrumentNote('guitar', num === 4 ? 440 : 330, 140);
        } else {
          const bar = Math.floor(beat / 4) + 1;
          if (bandMode === 'trade4') {
            setBandCue(Math.floor((bar - 1) / 4) % 2 === 0 ? `Bar ${bar}: YOU PLAY 4-BAR SOLO!` : `Bar ${bar}: BAND PLAYS 4 BARS`);
          } else if (bandMode === 'cues') {
            setBandCue(bar % 4 === 0 && beat % 4 >= 2 ? `Bar ${bar}: BAND STOP! (Hold Rest)` : `Bar ${bar}: RESTART TOGETHER`);
          } else {
            setBandCue(`Bar ${bar} · Beat ${(beat % 4) + 1}: Lock with Bass & Kick`);
          }
          if (!(bandMode === 'cues' && bar % 4 === 0 && beat % 4 >= 2)) {
            audio.playInstrumentNote('guitar', beat % 4 === 0 ? 110 : 146.83, 240, 0.75);
          }
        }
        beat++;
      };
      runTick();
      loopTimerRef.current = window.setInterval(runTick, 620);
    };

    return (
      <div data-testid="mastery-l37-band" className="w-full rounded-2xl bg-[#160E35] border border-[#3C2B73] p-3.5 space-y-2.5 text-white">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-black text-[#FDE047] uppercase tracking-wider flex items-center gap-1.5">
            <Radio className="w-3.5 h-3.5" /> Band Collaboration Session
          </span>
          <button
            type="button"
            onClick={startBand}
            className="min-h-[34px] px-3 py-1 rounded-full bg-[#FDE047] text-[#1A103D] text-xs font-black cursor-pointer"
          >
            {isPlayingLoop ? 'Stop Session' : '4-Beat Count-In & Start'}
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'blues12', label: '12-Bar Blues' },
            { id: 'rhythm', label: 'Rhythm Under Lead' },
            { id: 'trade4', label: 'Trade 4-Bar Solos' },
            { id: 'cues', label: 'Stop & Restart Cues' },
          ].map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setBandMode(m.id as typeof bandMode)}
              className={`min-h-[32px] px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                bandMode === m.id ? 'bg-[#F472B6] text-[#1A103D]' : 'bg-white/10 text-purple-100'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="rounded-xl bg-[#0E0824] border border-[#FDE047]/40 p-3 text-center text-sm font-black text-[#FDE047]">
          {bandCue}
        </div>

        {mode === 'practice' && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => recorder.toggleRecording()}
              className={`min-h-[34px] px-3 py-1 rounded-full text-xs font-bold cursor-pointer inline-flex items-center gap-1 ${
                recorder.isRecording ? 'bg-[#F4607B] text-white' : 'bg-white/15 text-white'
              }`}
            >
              {recorder.isRecording ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
              <span>{recorder.isRecording ? 'Stop Band Recording' : 'Record Band Take'}</span>
            </button>
            {recorder.recordingUrl && <audio controls src={recorder.recordingUrl} className="h-8 max-w-full" />}
          </div>
        )}
      </div>
    );
  }

  // -------- LESSON 38 --------
  if (lessonNumber === 38) {
    const phrase = SOLO_PHRASES[phraseIdx];
    const toggleEarPlayback = () => {
      if (isPlayingLoop) {
        clearTimers();
        return;
      }
      setIsPlayingLoop(true);
      let idx = 0;
      const runOnce = () => {
        const n = phrase.notes[idx];
        audio.playInstrumentNote('guitar', n.freq, Math.round((n.dur * 1000) / transSpeed));
        idx++;
        if (idx >= phrase.notes.length) {
          if (transLoop) idx = 0;
          else {
            clearTimers();
            return;
          }
        }
        loopTimerRef.current = window.setTimeout(runOnce, Math.round((n.dur * 1000) / transSpeed));
      };
      runOnce();
    };

    return (
      <div data-testid="mastery-l38-transcription" className="w-full rounded-2xl bg-[#160E35] border border-[#3C2B73] p-3.5 space-y-2.5 text-white">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-black text-[#FDE047] uppercase tracking-wider">Ear-Only Solo Transcription (No Auto-Tab)</span>
          <div className="flex flex-wrap items-center gap-1.5">
            {([0.5, 0.75, 1] as const).map((sp) => (
              <button
                key={sp}
                type="button"
                onClick={() => setTransSpeed(sp)}
                className={`px-2 py-0.5 rounded-full text-[11px] font-bold cursor-pointer ${
                  transSpeed === sp ? 'bg-[#38BDF8] text-[#0D0E17]' : 'bg-white/10 text-purple-100'
                }`}
              >
                {sp}x
              </button>
            ))}
            <button
              type="button"
              onClick={() => setTransLoop((l) => !l)}
              className={`px-2 py-0.5 rounded-full text-[11px] font-bold cursor-pointer ${
                transLoop ? 'bg-[#45D483] text-[#0D0E17]' : 'bg-white/10 text-purple-100'
              }`}
            >
              {transLoop ? 'Loop On' : 'Loop Off'}
            </button>
            <button
              type="button"
              onClick={toggleEarPlayback}
              className="min-h-[34px] px-3 py-1 rounded-full bg-[#FDE047] text-[#1A103D] text-xs font-black cursor-pointer"
            >
              {isPlayingLoop ? 'Stop Phrase' : 'Listen by Ear'}
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {SOLO_PHRASES.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                clearTimers();
                setPhraseIdx(i);
              }}
              className={`min-h-[32px] px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                phraseIdx === i ? 'bg-[#F472B6] text-[#1A103D]' : 'bg-white/10 text-purple-100'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <textarea rows={2} value={transRhythm} onChange={(e) => setTransRhythm(e.target.value)} placeholder="1) Transcribe rhythm counts..." className="rounded-lg bg-[#0E0824] border border-white/15 p-2 text-xs text-white" />
          <textarea rows={2} value={transNotes} onChange={(e) => setTransNotes(e.target.value)} placeholder="2) Notes & bends/vibrato heard by ear..." className="rounded-lg bg-[#0E0824] border border-white/15 p-2 text-xs text-white" />
          <textarea rows={2} value={transObs} onChange={(e) => setTransObs(e.target.value)} placeholder="3) Write 3 style observations..." className="rounded-lg bg-[#0E0824] border border-white/15 p-2 text-xs text-white" />
        </div>

        {mode === 'practice' && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => recorder.toggleRecording()}
              className={`min-h-[34px] px-3 py-1 rounded-full text-xs font-bold cursor-pointer inline-flex items-center gap-1 ${
                recorder.isRecording ? 'bg-[#F4607B] text-white' : 'bg-white/15 text-white'
              }`}
            >
              {recorder.isRecording ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
              <span>{recorder.isRecording ? 'Stop Play-Along' : 'Record Play-Along Comparison'}</span>
            </button>
            {recorder.recordingUrl && <audio controls src={recorder.recordingUrl} className="h-8 max-w-full" />}
          </div>
        )}
      </div>
    );
  }

  // -------- LESSON 39 --------
  if (lessonNumber === 39) {
    const activeTrack = epTracks[activeEpIdx] || epTracks[0];
    const updateTrack = (patch: Partial<EpTrackDraft>) => {
      setEpTracks((prev) => prev.map((t, i) => (i === activeEpIdx ? { ...t, ...patch } : t)));
    };
    const playEpDemo = () => {
      const chordsFreqs = [130.81, 164.81, 196.0, 220.0, 174.61, 196.0];
      chordsFreqs.forEach((f, idx) => {
        setTimeout(() => {
          audio.playInstrumentNote('guitar', f, 450);
          audio.playInstrumentNote('guitar', f * 2, 320);
        }, idx * 420);
      });
    };

    return (
      <div data-testid="mastery-l39-composition" className="w-full rounded-2xl bg-[#160E35] border border-[#3C2B73] p-3.5 space-y-2.5 text-white">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-black text-[#FDE047] uppercase tracking-wider">3-Piece EP Composition Studio</span>
          <button
            type="button"
            onClick={playEpDemo}
            className="min-h-[34px] px-3 py-1 rounded-full bg-[#FDE047] text-[#1A103D] text-xs font-black cursor-pointer inline-flex items-center gap-1"
          >
            <Play className="w-3 h-3" /> Play Band Demo
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {epTracks.map((t, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActiveEpIdx(i)}
              className={`min-h-[32px] px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                activeEpIdx === i ? 'bg-[#F472B6] text-[#1A103D]' : 'bg-white/10 text-purple-100'
              }`}
            >
              EP {i + 1}: {t.title || `Untitled ${i + 1}`}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <input type="text" value={activeTrack.title} onChange={(e) => updateTrack({ title: e.target.value })} placeholder="Track title..." className="rounded-lg bg-[#0E0824] border border-white/15 px-2.5 py-1.5 text-xs text-white" />
          <input type="text" value={activeTrack.motif} onChange={(e) => updateTrack({ motif: e.target.value })} placeholder="Chord-tone melody motif..." className="rounded-lg bg-[#0E0824] border border-white/15 px-2.5 py-1.5 text-xs text-white" />
          <input type="text" value={activeTrack.sectionA} onChange={(e) => updateTrack({ sectionA: e.target.value })} placeholder="Section A (4 bars)..." className="rounded-lg bg-[#0E0824] border border-white/15 px-2.5 py-1.5 text-xs text-white" />
          <input type="text" value={activeTrack.sectionB} onChange={(e) => updateTrack({ sectionB: e.target.value })} placeholder="Contrasting Section B..." className="rounded-lg bg-[#0E0824] border border-white/15 px-2.5 py-1.5 text-xs text-white" />
        </div>
        <textarea rows={2} value={activeTrack.revisionNotes} onChange={(e) => updateTrack({ revisionNotes: e.target.value })} placeholder="Listening & arrangement notes (guitar, bass, drums)..." className="w-full rounded-lg bg-[#0E0824] border border-white/15 p-2 text-xs text-white" />

        {mode === 'practice' && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => recorder.toggleRecording()}
              className={`min-h-[34px] px-3 py-1 rounded-full text-xs font-bold cursor-pointer inline-flex items-center gap-1 ${
                recorder.isRecording ? 'bg-[#F4607B] text-white' : 'bg-white/15 text-white'
              }`}
            >
              {recorder.isRecording ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
              <span>{recorder.isRecording ? 'Stop Demo Recording' : 'Record Track Demo'}</span>
            </button>
            {recorder.recordingUrl && <audio controls src={recorder.recordingUrl} className="h-8 max-w-full" />}
          </div>
        )}
      </div>
    );
  }

  // -------- LESSON 40: Final Recital & Master Assessment --------
  const totalMinutes = recitalPieces.reduce((sum, p) => sum + (Number(p.minutes) || 0), 0);
  const ready =
    recitalPieces.every((p) => p.title.trim().length > 0) &&
    runThroughDone &&
    (recitalReflection.trim().length >= 10 || Boolean(recorder.recordingUrl));

  return (
    <div data-testid="mastery-l40-recital" className="w-full rounded-2xl bg-[#160E35] border border-[#FDE047]/40 p-3.5 space-y-2.5 text-white">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-black text-[#FDE047] uppercase tracking-wider">
          Final Recital Setlist ({totalMinutes} / 20–30 min)
        </span>
        <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-black ${ready ? 'bg-[#45D483] text-[#0D0E17]' : 'bg-white/10 text-purple-200'}`}>
          {ready ? 'Ready for Master Assessment' : 'Complete Setlist + Run-Through + Review'}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {recitalPieces.map((piece, idx) => (
          <div key={piece.role} className="rounded-xl bg-white/5 border border-white/15 p-2 space-y-1">
            <div className="flex items-center justify-between text-[11px] font-bold text-[#FDE047]">
              <span>{piece.role}</span>
              <span>{piece.minutes} min</span>
            </div>
            <div className="flex gap-1.5">
              <input
                type="text"
                value={piece.title}
                onChange={(e) => {
                  const title = e.target.value;
                  setRecitalPieces((prev) => prev.map((p, i) => (i === idx ? { ...p, title } : p)));
                }}
                placeholder={`Enter ${piece.role.split('. ')[1]} title...`}
                className="flex-1 rounded bg-[#0E0824] border border-white/15 px-2 py-1 text-xs text-white"
              />
              <input
                type="number"
                min={2}
                max={15}
                value={piece.minutes}
                onChange={(e) => {
                  const minutes = Math.max(1, Math.min(20, Number(e.target.value) || 5));
                  setRecitalPieces((prev) => prev.map((p, i) => (i === idx ? { ...p, minutes } : p)));
                }}
                className="w-14 rounded bg-[#0E0824] border border-white/15 px-1.5 py-1 text-xs text-white text-center"
              />
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-3 text-xs">
        <label className="inline-flex items-center gap-1.5 cursor-pointer">
          <input type="checkbox" checked={warmupDone} onChange={(e) => setWarmupDone(e.target.checked)} className="accent-[#FDE047]" />
          <span>Warm-up &amp; pacing prepared</span>
        </label>
        <label className="inline-flex items-center gap-1.5 cursor-pointer">
          <input type="checkbox" checked={runThroughDone} onChange={(e) => setRunThroughDone(e.target.checked)} className="accent-[#45D483]" />
          <span>Unedited 4-piece run-through completed</span>
        </label>
      </div>

      <textarea
        rows={2}
        value={recitalReflection}
        onChange={(e) => setRecitalReflection(e.target.value)}
        placeholder="Self-evaluation: strengths, weakest transition fixed, and musical choices..."
        className="w-full rounded-lg bg-[#0E0824] border border-white/15 p-2 text-xs text-white"
      />

      {mode === 'practice' && (
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => recorder.toggleRecording()}
            className={`min-h-[36px] px-3 py-1 rounded-full text-xs font-black cursor-pointer inline-flex items-center gap-1.5 ${
              recorder.isRecording ? 'bg-[#F4607B] text-white' : 'bg-[#FDE047] text-[#1A103D]'
            }`}
          >
            {recorder.isRecording ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
            <span>{recorder.isRecording ? 'Stop Recital Recording' : 'Record Final Recital'}</span>
          </button>
          {recorder.recordingUrl && <audio controls src={recorder.recordingUrl} className="h-8 max-w-full" />}
          {recorder.recorderError && <span className="text-[11px] text-amber-300">{recorder.recorderError}</span>}
        </div>
      )}
    </div>
  );
};
