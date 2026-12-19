/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Professional Artist & Guitar Mastery Studio Modules (Lessons 41–50).
 * 100% SSR-safe, responsive across mobile/tablet/desktop, using real Web Audio
 * synthesis and honest browser MediaRecorder / AnalyserNode capture.
 */

import React, { useEffect, useRef, useState } from 'react';
import { BookOpen, Clock, Download, Layers, Mic, MicOff, Play, Plus, Square, Trash2, Users } from 'lucide-react';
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

// Shared honest recorder + AnalyserNode RMS/peak meter
function useArtistRecorder() {
  const [isRecording, setIsRecording] = useState(false);
  const [recordingUrl, setRecordingUrl] = useState<string | null>(null);
  const [recorderError, setRecorderError] = useState<string | null>(null);
  const [inputDb, setInputDb] = useState(-60);
  const [peakConsistency, setPeakConsistency] = useState<number[]>([]);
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

  useEffect(() => {
    return () => {
      stopMeter();
      if (recorderRef.current && recorderRef.current.state !== 'inactive') {
        try {
          recorderRef.current.stop();
        } catch {
          // Ignore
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
  }, []);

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
      setPeakConsistency([]);

      try {
        const ctx = VibexAudioEngine.getInstance().getAudioContext();
        const src = ctx.createMediaStreamSource(stream);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 512;
        src.connect(analyser);
        const buf = new Float32Array(analyser.fftSize);
        let frame = 0;
        const tick = () => {
          analyser.getFloatTimeDomainData(buf);
          let peak = 0;
          for (let i = 0; i < buf.length; i++) {
            const v = Math.abs(buf[i]);
            if (v > peak) peak = v;
          }
          const db = peak > 0.0001 ? Math.round(20 * Math.log10(peak)) : -60;
          setInputDb(Math.max(-60, Math.min(0, db)));
          frame++;
          if (frame % 6 === 0 && peak > 0.02) {
            setPeakConsistency((prev) => [...prev.slice(-11), Math.min(100, Math.round(peak * 110))]);
          }
          rafRef.current = requestAnimationFrame(tick);
        };
        rafRef.current = requestAnimationFrame(tick);
      } catch {
        // Optional meter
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
      setRecorderError('Microphone permission denied or no audio input available.');
    }
  };

  return { isRecording, recordingUrl, recorderError, inputDb, peakConsistency, toggleRecording };
}

// ---------- Lesson 41 Data: 3-Layer ii–V–I Chord Melody ----------
const L41_II_V_I: {
  chord: string;
  bass: NoteGuide;
  harmony: NoteGuide[];
  melody: NoteGuide;
}[] = [
  {
    chord: 'Dm7 (ii)',
    bass: makeNote('s41-b1', 1, 5, 1),
    harmony: [makeNote('s41-h1a', 2, 3, 1), makeNote('s41-h1b', 3, 5, 2)],
    melody: makeNote('s41-m1', 4, 6, 3),
  },
  {
    chord: 'G7 (V)',
    bass: makeNote('s41-b2', 0, 3, 1),
    harmony: [makeNote('s41-h2a', 2, 3, 1), makeNote('s41-h2b', 3, 4, 2)],
    melody: makeNote('s41-m2', 5, 7, 4),
  },
  {
    chord: 'Cmaj7 (I)',
    bass: makeNote('s41-b3', 1, 3, 1),
    harmony: [makeNote('s41-h3a', 2, 5, 3), makeNote('s41-h3b', 3, 4, 2)],
    melody: makeNote('s41-m3', 5, 8, 4),
  },
];

// ---------- Lesson 42 Data: String Skipping ----------
const SKIP_PATTERNS = [
  {
    id: 'db_skip',
    label: 'D → B (Skip G)',
    targetStrings: ['4 (D)', '2 (B)'],
    skippedStrings: ['3 (G)'],
    strokes: ['↓', '↑', '↓', '↑'] as const,
    notes: [
      makeNote('sk42-1', 2, 5, 1),
      makeNote('sk42-2', 4, 5, 1),
      makeNote('sk42-3', 2, 7, 3),
      makeNote('sk42-4', 4, 8, 4),
    ],
  },
  {
    id: 'bd_rev',
    label: 'B → D Reverse',
    targetStrings: ['2 (B)', '4 (D)'],
    skippedStrings: ['3 (G)'],
    strokes: ['↑', '↓', '↑', '↓'] as const,
    notes: [
      makeNote('sk42-r1', 4, 8, 4),
      makeNote('sk42-r2', 2, 7, 3),
      makeNote('sk42-r3', 4, 5, 1),
      makeNote('sk42-r4', 2, 5, 1),
    ],
  },
  {
    id: '642_skip',
    label: '6–4–2 Wide Skip',
    targetStrings: ['6 (E)', '4 (D)', '2 (B)'],
    skippedStrings: ['5 (A)', '3 (G)'],
    strokes: ['↓', '↑', '↓', '↑'] as const,
    notes: [
      makeNote('sk42-w1', 0, 5, 1),
      makeNote('sk42-w2', 2, 7, 3),
      makeNote('sk42-w3', 4, 8, 4),
      makeNote('sk42-w4', 2, 5, 1),
    ],
  },
  {
    id: 'pent_skip',
    label: 'Pentatonic Wide Phrase',
    targetStrings: ['6 (E)', '4 (D)', '1 (e)'],
    skippedStrings: ['5 (A)', '3 (G)', '2 (B)'],
    strokes: ['↓', '↑', '↓', '↑'] as const,
    notes: [
      makeNote('sk42-p1', 0, 5, 1),
      makeNote('sk42-p2', 2, 5, 1),
      makeNote('sk42-p3', 5, 5, 1),
      makeNote('sk42-p4', 5, 8, 4),
    ],
  },
];

// ---------- Lesson 44 Data: Multi-Inversion Sweeps ----------
const SWEEP_INVERSIONS = [
  {
    id: 'root',
    label: 'Root Position (A–C–E)',
    mutingNote: 'Mute lower strings lightly with right palm; roll index finger.',
    strokes: ['↓', '↓', '↓', '↑'] as const,
    notes: [makeNote('sw44-r1', 3, 2, 1), makeNote('sw44-r2', 4, 1, 1), makeNote('sw44-r3', 5, 0, 0), makeNote('sw44-r4', 5, 5, 4)],
  },
  {
    id: 'first',
    label: '1st Inversion (C–E–A)',
    mutingNote: 'Roll left-hand ring finger cleanly across fret 5 without bleeding.',
    strokes: ['↓', '↓', '↓', '↑'] as const,
    notes: [makeNote('sw44-1a', 3, 5, 1), makeNote('sw44-1b', 4, 5, 1), makeNote('sw44-1c', 5, 5, 1), makeNote('sw44-1d', 5, 8, 4)],
  },
  {
    id: 'second',
    label: '2nd Inversion (E–A–C)',
    mutingNote: 'Keep light LH finger lift on ascending turnaround at fret 12.',
    strokes: ['↓', '↓', '↓', '↑'] as const,
    notes: [makeNote('sw44-2a', 3, 9, 1), makeNote('sw44-2b', 4, 10, 2), makeNote('sw44-2c', 5, 8, 1), makeNote('sw44-2d', 5, 12, 4)],
  },
];

// ---------- Lesson 45 Data: Jazz Comping ----------
const JAZZ_VOICING_MODES = [
  {
    id: 'guide',
    label: 'Guide Tones (3rd & 7th)',
    voiceLeading: 'Dm7 (F–C) → G7 (F–B) → Cmaj7 (E–B): 1 semitone smooth drop!',
    chords: [
      { sym: 'Dm7', notes: [makeNote('j45-g1', 2, 3, 1), makeNote('j45-g2', 3, 5, 3)] },
      { sym: 'G7', notes: [makeNote('j45-g3', 2, 3, 1), makeNote('j45-g4', 3, 4, 2)] },
      { sym: 'Cmaj7', notes: [makeNote('j45-g5', 2, 2, 1), makeNote('j45-g6', 3, 4, 3)] },
    ],
  },
  {
    id: 'rootless',
    label: 'Rootless + Extensions',
    voiceLeading: 'Leave bass range empty for upright bass; add 9th & 13th colour.',
    chords: [
      { sym: 'Dm9', notes: [makeNote('j45-r1', 2, 3, 1), makeNote('j45-r2', 3, 5, 3), makeNote('j45-r3', 4, 5, 4)] },
      { sym: 'G13', notes: [makeNote('j45-r4', 2, 3, 1), makeNote('j45-r5', 3, 4, 2), makeNote('j45-r6', 4, 5, 3)] },
      { sym: 'Cmaj9', notes: [makeNote('j45-r7', 2, 2, 1), makeNote('j45-r8', 3, 4, 3), makeNote('j45-r9', 4, 3, 2)] },
    ],
  },
  {
    id: 'drop2',
    label: 'Drop 2 Four-Note',
    voiceLeading: 'Spread 4-note voicings across strings 4–3–2–1 with punchy Charleston rhythm.',
    chords: [
      { sym: 'Dm7 Drop 2', notes: [makeNote('j45-d1', 2, 7, 3), makeNote('j45-d2', 3, 5, 1), makeNote('j45-d3', 4, 6, 2), makeNote('j45-d4', 5, 5, 1)] },
      { sym: 'G7 Drop 2', notes: [makeNote('j45-d5', 2, 5, 1), makeNote('j45-d6', 3, 7, 3), makeNote('j45-d7', 4, 6, 2), makeNote('j45-d8', 5, 7, 4)] },
      { sym: 'Cmaj7 Drop 2', notes: [makeNote('j45-d9', 2, 5, 1), makeNote('j45-d10', 3, 5, 1), makeNote('j45-d11', 4, 5, 1), makeNote('j45-d12', 5, 7, 4)] },
    ],
  },
];

// ---------- Persistent Interfaces (L49 & L50) ----------
interface TeachingPlanDraft {
  topic: string;
  objective: string;
  hook: string;
  demoCloseUp: string;
  mistakes: [string, string, string];
  learnerCheck: string;
}

const DEFAULT_TEACHING_PLAN: TeachingPlanDraft = {
  topic: 'Beginner E Minor Chord & Smooth Am Switch (5 Min)',
  objective: 'Form Em cleanly with zero buzz and complete 8 changes to Am at 60 BPM.',
  hook: 'Play two atmospheric Em strums so the learner hears why open minor chords shine.',
  demoCloseUp: 'Overhead + fretting-hand side view showing arched fingers 2 & 3 on frets 2 (A & D).',
  mistakes: ['Finger 2 muting open D string', 'Collapsing thumb high over the neck', 'Pressing directly on fret wire'],
  learnerCheck: 'Student plays all 6 open strings ringing clearly without assistance.',
};

export interface PortfolioPieceItem {
  title: string;
  category: 'Arrangement' | 'Original' | 'Improvisation' | 'Transcription' | 'Clinic';
  minutes: number;
  programmeNotes: string;
  recordingRef: string;
}

const DEFAULT_PORTFOLIO_PIECES: PortfolioPieceItem[] = [
  { title: '', category: 'Arrangement', minutes: 6, programmeNotes: '', recordingRef: '' },
  { title: '', category: 'Original', minutes: 6, programmeNotes: '', recordingRef: '' },
  { title: '', category: 'Improvisation', minutes: 5, programmeNotes: '', recordingRef: '' },
  { title: '', category: 'Transcription', minutes: 5, programmeNotes: '', recordingRef: '' },
];

export interface GuitarArtistInteractivePanelProps {
  lessonNumber: number;
  mode: 'learn' | 'practice';
  onFretboardOverride?: (notes: NoteGuide[]) => void;
  onSelectNoteSpot?: (stringIndex: number, fret: number) => void;
  onCapstoneReadinessChange?: (ready: boolean) => void;
}

export const GuitarArtistInteractivePanel: React.FC<GuitarArtistInteractivePanelProps> = ({
  lessonNumber,
  mode,
  onFretboardOverride,
  onSelectNoteSpot,
  onCapstoneReadinessChange,
}) => {
  const audio = VibexAudioEngine.getInstance();
  const timerRef = useRef<number | null>(null);
  const recorder = useArtistRecorder();

  // L41 Solo Guitar
  const [soloLayer, setSoloLayer] = useState<'bass' | 'harmony' | 'melody' | 'combined'>('combined');
  const [soloBarIdx, setSoloBarIdx] = useState(0);

  // L42 String Skipping
  const [skipIdx, setSkipIdx] = useState(0);
  const [skipBpm, setSkipBpm] = useState<60 | 70 | 80>(80);
  const [skipStep, setSkipStep] = useState(-1);

  // L43 Legato & Tapping
  const [tapMode, setTapMode] = useState<'3nps' | 'tap_pull_hammer' | 'arpeggio'>('tap_pull_hammer');
  const [tapStep, setTapStep] = useState(-1);

  // L44 Sweep Sequences
  const [sweepIdx, setSweepIdx] = useState(0);
  const [sweepBpm, setSweepBpm] = useState<60 | 70 | 80>(70);
  const [sweepStep, setSweepStep] = useState(-1);

  // L45 Jazz Comping
  const [jazzIdx, setJazzIdx] = useState(0);
  const [jazzRhythm, setJazzRhythm] = useState<'charleston' | 'stab' | 'sparse'>('charleston');
  const [jazzChordIdx, setJazzChordIdx] = useState(0);

  // L46 Outside Playing
  const [outsideMode, setOutsideMode] = useState<'inside' | 'sideslip' | 'g7alt'>('sideslip');
  const [outsideNoteIdx, setOutsideNoteIdx] = useState(-1);

  // L47 Metric Modulation
  const [modFeel, setModFeel] = useState<'straight44' | 'halftime' | 'threeOverFour' | 'shuffle'>('straight44');
  const [modBeat, setModBeat] = useState(-1);

  // L48 Studio Session
  const [sessionLayer, setSessionLayer] = useState<'rhythm' | 'pad' | 'lead' | 'alt'>('rhythm');
  const [sessionTracks, setSessionTracks] = useState<Record<string, string>>({});
  const [sessionFileName, setSessionFileName] = useState('vibex_session_take_120bpm');
  const [sessionSecondsLeft, setSessionSecondsLeft] = useState(600);
  const [sessionClockOn, setSessionClockOn] = useState(false);

  // L49 Teaching Studio
  const [teachingPlan, setTeachingPlan] = useState<TeachingPlanDraft>(DEFAULT_TEACHING_PLAN);

  // L50 Portfolio Studio
  const [projectFormat, setProjectFormat] = useState<'EP' | 'Recital' | 'Video Series' | 'Portfolio'>('Recital');
  const [portfolioPieces, setPortfolioPieces] = useState<PortfolioPieceItem[]>(DEFAULT_PORTFOLIO_PIECES);
  const [capstoneChecks, setCapstoneChecks] = useState({ rehearsed: false, recorded: false, mixed: false });

  const [isPlayingLoop, setIsPlayingLoop] = useState(false);

  const stopLoops = () => {
    if (timerRef.current !== null && typeof window !== 'undefined') {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setIsPlayingLoop(false);
    setSkipStep(-1);
    setTapStep(-1);
    setSweepStep(-1);
    setOutsideNoteIdx(-1);
    setModBeat(-1);
    setSessionClockOn(false);
    audio.stopTanpuraDrone();
  };

  useEffect(() => stopLoops, [lessonNumber]);

  // Hydrate L49 & L50 from localStorage
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const rawT = window.localStorage.getItem('vibex_guitar_l49_teaching_plan');
      if (rawT) {
        const p = JSON.parse(rawT) as Partial<TeachingPlanDraft>;
        if (p.topic) setTeachingPlan({ ...DEFAULT_TEACHING_PLAN, ...p });
      }
      const rawP = window.localStorage.getItem('vibex_guitar_l50_portfolio');
      if (rawP) {
        const p = JSON.parse(rawP) as {
          format?: typeof projectFormat;
          pieces?: PortfolioPieceItem[];
          checks?: typeof capstoneChecks;
        };
        if (p.format) setProjectFormat(p.format);
        if (Array.isArray(p.pieces) && p.pieces.length >= 4 && p.pieces.length <= 6) {
          setPortfolioPieces(p.pieces);
        }
        if (p.checks) setCapstoneChecks(p.checks);
      }
    } catch {
      // Ignore parse failures
    }
  }, [lessonNumber]);

  useEffect(() => {
    if (typeof window === 'undefined' || lessonNumber !== 49) return;
    try {
      window.localStorage.setItem('vibex_guitar_l49_teaching_plan', JSON.stringify(teachingPlan));
    } catch {
      // Ignore
    }
  }, [lessonNumber, teachingPlan]);

  useEffect(() => {
    if (typeof window !== 'undefined' && lessonNumber === 50) {
      try {
        window.localStorage.setItem(
          'vibex_guitar_l50_portfolio',
          JSON.stringify({ format: projectFormat, pieces: portfolioPieces, checks: capstoneChecks }),
        );
      } catch {
        // Ignore
      }
    }
    if (lessonNumber === 50 && onCapstoneReadinessChange) {
      const allPiecesFilled =
        portfolioPieces.length >= 4 &&
        portfolioPieces.length <= 6 &&
        portfolioPieces.every((p) => p.title.trim().length > 0 && p.programmeNotes.trim().length > 0);
      const hasProduction = capstoneChecks.rehearsed && capstoneChecks.recorded && (capstoneChecks.mixed || Boolean(recorder.recordingUrl));
      onCapstoneReadinessChange(allPiecesFilled && hasProduction);
    }
  }, [lessonNumber, projectFormat, portfolioPieces, capstoneChecks, recorder.recordingUrl, onCapstoneReadinessChange]);

  // Dynamic fretboard sync for L41–46
  useEffect(() => {
    if (!onFretboardOverride) return;
    if (lessonNumber === 41) {
      const bar = L41_II_V_I[soloBarIdx] || L41_II_V_I[0];
      const next =
        soloLayer === 'bass'
          ? [bar.bass]
          : soloLayer === 'harmony'
          ? bar.harmony
          : soloLayer === 'melody'
          ? [bar.melody]
          : [bar.bass, ...bar.harmony, bar.melody];
      onFretboardOverride(next);
    } else if (lessonNumber === 42) {
      onFretboardOverride(SKIP_PATTERNS[skipIdx]?.notes || []);
    } else if (lessonNumber === 43) {
      onFretboardOverride([
        makeNote('tap43-a', 5, 12, 4),
        makeNote('tap43-b', 5, 5, 1),
        makeNote('tap43-c', 5, 8, 4),
      ]);
    } else if (lessonNumber === 44) {
      onFretboardOverride(SWEEP_INVERSIONS[sweepIdx]?.notes || []);
    } else if (lessonNumber === 45) {
      const modeDef = JAZZ_VOICING_MODES[jazzIdx] || JAZZ_VOICING_MODES[0];
      onFretboardOverride(modeDef.chords[jazzChordIdx]?.notes || []);
    } else if (lessonNumber === 46) {
      const inside = [makeNote('out-i1', 4, 5, 1), makeNote('out-i2', 4, 8, 4), makeNote('out-res', 5, 8, 4)];
      const side = [makeNote('out-s1', 4, 6, 2), makeNote('out-s2', 4, 9, 4), makeNote('out-res2', 5, 8, 4)];
      const alt = [makeNote('out-a1', 3, 7, 3), makeNote('out-a2', 4, 6, 2), makeNote('out-res3', 5, 7, 3)];
      onFretboardOverride(outsideMode === 'inside' ? inside : outsideMode === 'sideslip' ? side : alt);
    }
  }, [lessonNumber, soloLayer, soloBarIdx, skipIdx, sweepIdx, jazzIdx, jazzChordIdx, outsideMode, onFretboardOverride]);

  // -------- LESSON 41: Solo Arrangement Studio --------
  if (lessonNumber === 41) {
    const activeBar = L41_II_V_I[soloBarIdx];
    const playSoloLayers = () => {
      if (soloLayer === 'bass' || soloLayer === 'combined') {
        audio.playInstrumentNote('guitar', activeBar.bass.frequency, 750, 0.55);
      }
      if (soloLayer === 'harmony' || soloLayer === 'combined') {
        activeBar.harmony.forEach((n, idx) =>
          setTimeout(() => audio.playInstrumentNote('guitar', n.frequency, 650, 0.45), (idx + 1) * 45),
        );
      }
      if (soloLayer === 'melody' || soloLayer === 'combined') {
        setTimeout(() => audio.playInstrumentNote('guitar', activeBar.melody.frequency, 800, 0.95), 140);
      }
    };

    return (
      <div data-testid="artist-l41-solo-guitar" className="w-full rounded-2xl bg-[#160E35] border border-[#3C2B73] p-3.5 space-y-2.5 text-white">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-black text-[#FDE047] uppercase tracking-wider flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5" /> Solo Arrangement Studio (3-Layer ii–V–I)
          </span>
          <button type="button" onClick={playSoloLayers} className="min-h-[34px] px-3 py-1 rounded-full bg-[#FDE047] text-[#1A103D] text-xs font-black cursor-pointer inline-flex items-center gap-1">
            <Play className="w-3 h-3" /> Hear {soloLayer} Layer
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {L41_II_V_I.map((b, i) => (
            <button key={b.chord} type="button" onClick={() => setSoloBarIdx(i)} className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${soloBarIdx === i ? 'bg-[#38BDF8] text-[#0D0E17]' : 'bg-white/10 text-purple-100'}`}>
              {b.chord}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
          {(['melody', 'harmony', 'bass', 'combined'] as const).map((layer) => (
            <button
              key={layer}
              type="button"
              onClick={() => setSoloLayer(layer)}
              className={`min-h-[34px] px-2.5 py-1 rounded-lg text-[11px] font-bold capitalize cursor-pointer ${
                soloLayer === layer ? 'bg-[#F472B6] text-[#1A103D]' : 'bg-white/5 border border-white/15 text-purple-100'
              }`}
            >
              {layer === 'combined' ? 'Combined 3-Layer' : layer}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
          <div className="rounded-xl bg-[#F472B6]/15 border border-[#F472B6]/50 p-2">
            <div className="font-black text-[#F472B6]">Melody (Loud)</div>
            <div className="font-mono">{activeBar.melody.name}</div>
          </div>
          <div className="rounded-xl bg-[#FDE047]/10 border border-[#FDE047]/40 p-2">
            <div className="font-black text-[#FDE047]">Drop 2 Harmony</div>
            <div className="font-mono">{activeBar.harmony.map((n) => n.name).join(' · ')}</div>
          </div>
          <div className="rounded-xl bg-[#38BDF8]/15 border border-[#38BDF8]/50 p-2">
            <div className="font-black text-[#38BDF8]">Bass (Beat 1)</div>
            <div className="font-mono">{activeBar.bass.name}</div>
          </div>
        </div>
      </div>
    );
  }

  // -------- LESSON 42: String Skipping --------
  if (lessonNumber === 42) {
    const pat = SKIP_PATTERNS[skipIdx];
    const toggleSkipPlay = () => {
      if (isPlayingLoop) {
        stopLoops();
        return;
      }
      setIsPlayingLoop(true);
      let s = 0;
      const run = (idx: number) => {
        setSkipStep(idx);
        const n = pat.notes[idx];
        audio.playInstrumentNote('guitar', n.frequency, 420);
        onSelectNoteSpot?.(n.stringIndex ?? 0, n.fret ?? 0);
      };
      run(0);
      timerRef.current = window.setInterval(() => {
        s = (s + 1) % pat.notes.length;
        run(s);
      }, Math.round(60000 / skipBpm));
    };

    return (
      <div data-testid="artist-l42-string-skipping" className="w-full rounded-2xl bg-[#160E35] border border-[#3C2B73] p-3.5 space-y-2.5 text-white">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-black text-[#FDE047] uppercase tracking-wider">String Skipping Studio</span>
          <div className="flex items-center gap-1.5">
            {([60, 70, 80] as const).map((b) => (
              <button key={b} type="button" onClick={() => setSkipBpm(b)} className={`px-2 py-0.5 rounded-full text-[11px] font-bold cursor-pointer ${skipBpm === b ? 'bg-[#38BDF8] text-[#0D0E17]' : 'bg-white/10 text-purple-100'}`}>
                {b} BPM
              </button>
            ))}
            <button type="button" onClick={toggleSkipPlay} className="min-h-[34px] px-3 py-1 rounded-full bg-[#FDE047] text-[#1A103D] text-xs font-black cursor-pointer inline-flex items-center gap-1">
              {isPlayingLoop ? <Square className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              <span>{isPlayingLoop ? 'Stop' : 'Animate Skip'}</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {SKIP_PATTERNS.map((p, i) => (
            <button key={p.id} type="button" onClick={() => { stopLoops(); setSkipIdx(i); }} className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${skipIdx === i ? 'bg-[#F472B6] text-[#1A103D]' : 'bg-white/10 text-purple-100'}`}>
              {p.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 text-[11px]">
          <span className="px-2 py-0.5 rounded bg-[#45D483]/20 text-[#86EFAC] font-bold">Target: {pat.targetStrings.join(', ')}</span>
          <span className="px-2 py-0.5 rounded bg-red-500/20 text-red-200 font-bold">SKIP (No Hit): {pat.skippedStrings.join(', ')}</span>
        </div>

        <div className="grid grid-cols-4 gap-2">
          {pat.notes.map((n, i) => (
            <button key={n.id} type="button" onClick={() => audio.playInstrumentNote('guitar', n.frequency, 450)} className={`py-2 rounded-xl border text-center cursor-pointer ${skipStep === i ? 'bg-[#FDE047] text-[#1A103D] border-white font-black' : 'bg-white/5 border-white/15'}`}>
              <div className="text-sm font-black">{pat.strokes[i]}</div>
              <div className="text-[11px] font-mono">S{6 - (n.stringIndex ?? 0)} · F{n.fret}</div>
              <div className="text-[10px] opacity-85">{n.name}</div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // -------- LESSON 43: Advanced Legato & Two-Hand Tapping --------
  if (lessonNumber === 43) {
    const seq =
      tapMode === '3nps'
        ? [
            { hand: 'LH Fret', action: 'Pick F5', note: makeNote('t43-1', 4, 5, 1) },
            { hand: 'LH Hammer', action: 'H → F7', note: makeNote('t43-2', 4, 7, 2) },
            { hand: 'LH Hammer', action: 'H → F8', note: makeNote('t43-3', 4, 8, 4) },
          ]
        : tapMode === 'tap_pull_hammer'
        ? [
            { hand: 'RH Tap', action: 'Tap F12', note: makeNote('t43-t1', 5, 12, 4) },
            { hand: 'RH → LH Pull', action: 'Pull F5', note: makeNote('t43-t2', 5, 5, 1) },
            { hand: 'LH Hammer', action: 'H → F8', note: makeNote('t43-t3', 5, 8, 4) },
          ]
        : [
            { hand: 'RH Tap S1', action: 'Tap F12', note: makeNote('t43-a1', 5, 12, 4) },
            { hand: 'LH Pull S1', action: 'Pull F8', note: makeNote('t43-a2', 5, 8, 1) },
            { hand: 'RH Tap S2', action: 'Tap F13', note: makeNote('t43-a3', 4, 13, 4) },
          ];

    const toggleTapAnim = () => {
      if (isPlayingLoop) {
        stopLoops();
        return;
      }
      setIsPlayingLoop(true);
      let s = 0;
      const hit = (i: number) => {
        setTapStep(i);
        audio.playInstrumentNote('guitar', seq[i].note.frequency, 360);
      };
      hit(0);
      timerRef.current = window.setInterval(() => {
        s = (s + 1) % seq.length;
        hit(s);
      }, 420);
    };

    return (
      <div data-testid="artist-l43-legato-tapping" className="w-full rounded-2xl bg-[#160E35] border border-[#3C2B73] p-3.5 space-y-2.5 text-white">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-black text-[#FDE047] uppercase tracking-wider">Legato &amp; Two-Hand Tapping</span>
          <button type="button" onClick={toggleTapAnim} className="min-h-[34px] px-3 py-1 rounded-full bg-[#FDE047] text-[#1A103D] text-xs font-black cursor-pointer inline-flex items-center gap-1">
            {isPlayingLoop ? <Square className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            <span>{isPlayingLoop ? 'Stop' : 'Animate Hands'}</span>
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { id: '3nps', label: '3NPS Legato' },
            { id: 'tap_pull_hammer', label: 'Tap → Pull → LH Hammer' },
            { id: 'arpeggio', label: '3-String Tapped Arpeggio' },
          ].map((m) => (
            <button key={m.id} type="button" onClick={() => { stopLoops(); setTapMode(m.id as typeof tapMode); }} className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${tapMode === m.id ? 'bg-[#F472B6] text-[#1A103D]' : 'bg-white/10 text-purple-100'}`}>
              {m.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-2">
          {seq.map((item, i) => (
            <div key={item.note.id} className={`p-2 rounded-xl border text-center ${tapStep === i ? 'bg-[#FDE047] text-[#1A103D] border-white font-black' : item.hand.startsWith('RH') ? 'bg-[#38BDF8]/15 border-[#38BDF8]/50' : 'bg-[#F472B6]/15 border-[#F472B6]/50'}`}>
              <div className="text-[11px] font-black">{item.hand}</div>
              <div className="text-xs font-mono">{item.action} ({item.note.name})</div>
            </div>
          ))}
        </div>

        {mode === 'practice' && (
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <button type="button" onClick={() => recorder.toggleRecording()} className={`min-h-[34px] px-3 py-1 rounded-full text-xs font-bold cursor-pointer inline-flex items-center gap-1 ${recorder.isRecording ? 'bg-[#F4607B] text-white' : 'bg-white/15 text-white'}`}>
                {recorder.isRecording ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                <span>{recorder.isRecording ? 'Stop Volume Check' : 'Record Volume Consistency'}</span>
              </button>
              {recorder.recordingUrl && <audio controls src={recorder.recordingUrl} className="h-8 max-w-full" />}
            </div>
            {recorder.peakConsistency.length > 0 && (
              <div className="flex items-end gap-1 h-7 bg-[#0E0824] rounded px-2 py-1">
                {recorder.peakConsistency.map((val, idx) => (
                  <div key={idx} className="flex-1 bg-[#45D483] rounded-t" style={{ height: `${Math.max(15, val)}%` }} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  // -------- LESSON 44: Sweep Sequences --------
  if (lessonNumber === 44) {
    const inv = SWEEP_INVERSIONS[sweepIdx];
    const toggleSweep = () => {
      if (isPlayingLoop) {
        stopLoops();
        return;
      }
      setIsPlayingLoop(true);
      let s = 0;
      const run = (i: number) => {
        setSweepStep(i);
        audio.playInstrumentNote('guitar', inv.notes[i].frequency, 360);
      };
      run(0);
      timerRef.current = window.setInterval(() => {
        s = (s + 1) % inv.notes.length;
        run(s);
      }, Math.round(60000 / sweepBpm / 2));
    };

    return (
      <div data-testid="artist-l44-sweep-sequences" className="w-full rounded-2xl bg-[#160E35] border border-[#3C2B73] p-3.5 space-y-2.5 text-white">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-black text-[#FDE047] uppercase tracking-wider">Sweep Inversions (ii–V–I Across Neck)</span>
          <div className="flex items-center gap-1.5">
            {([60, 70, 80] as const).map((b) => (
              <button key={b} type="button" onClick={() => setSweepBpm(b)} className={`px-2 py-0.5 rounded-full text-[11px] font-bold cursor-pointer ${sweepBpm === b ? 'bg-[#38BDF8] text-[#0D0E17]' : 'bg-white/10 text-purple-100'}`}>
                {b} BPM
              </button>
            ))}
            <button type="button" onClick={toggleSweep} className="min-h-[34px] px-3 py-1 rounded-full bg-[#FDE047] text-[#1A103D] text-xs font-black cursor-pointer">
              {isPlayingLoop ? 'Stop Sweep' : 'Animate Sweep'}
            </button>
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {SWEEP_INVERSIONS.map((item, i) => (
            <button key={item.id} type="button" onClick={() => { stopLoops(); setSweepIdx(i); }} className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${sweepIdx === i ? 'bg-[#F472B6] text-[#1A103D]' : 'bg-white/10 text-purple-100'}`}>
              {item.label}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-4 gap-2">
          {inv.notes.map((n, i) => (
            <div key={n.id} className={`py-2 rounded-xl border text-center ${sweepStep === i ? 'bg-[#FDE047] text-[#1A103D] border-white font-black' : 'bg-white/5 border-white/15'}`}>
              <div className="text-sm font-black">{inv.strokes[i]}</div>
              <div className="text-[11px] font-mono">S{6 - (n.stringIndex ?? 0)} · F{n.fret}</div>
            </div>
          ))}
        </div>
        <p className="text-xs text-purple-200">{inv.mutingNote}</p>
      </div>
    );
  }

  // -------- LESSON 45: Jazz Comping --------
  if (lessonNumber === 45) {
    const modeDef = JAZZ_VOICING_MODES[jazzIdx];
    const toggleJazzPlay = () => {
      if (isPlayingLoop) {
        stopLoops();
        return;
      }
      setIsPlayingLoop(true);
      let c = 0;
      const playChord = (idx: number) => {
        setJazzChordIdx(idx);
        modeDef.chords[idx].notes.forEach((n, ni) =>
          setTimeout(() => audio.playInstrumentNote('guitar', n.frequency, jazzRhythm === 'charleston' ? 380 : 620), ni * 25),
        );
      };
      playChord(0);
      timerRef.current = window.setInterval(() => {
        c = (c + 1) % modeDef.chords.length;
        playChord(c);
      }, 1350);
    };

    return (
      <div data-testid="artist-l45-jazz-comping" className="w-full rounded-2xl bg-[#160E35] border border-[#3C2B73] p-3.5 space-y-2.5 text-white">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-black text-[#FDE047] uppercase tracking-wider">Jazz Practice Studio</span>
          <button type="button" onClick={toggleJazzPlay} className="min-h-[34px] px-3 py-1 rounded-full bg-[#FDE047] text-[#1A103D] text-xs font-black cursor-pointer">
            {isPlayingLoop ? 'Stop Comping' : 'Play Jazz Track'}
          </button>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {JAZZ_VOICING_MODES.map((m, i) => (
            <button key={m.id} type="button" onClick={() => { stopLoops(); setJazzIdx(i); }} className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${jazzIdx === i ? 'bg-[#F472B6] text-[#1A103D]' : 'bg-white/10 text-purple-100'}`}>
              {m.label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-1.5 text-[11px]">
          {(['charleston', 'stab', 'sparse'] as const).map((r) => (
            <button key={r} type="button" onClick={() => setJazzRhythm(r)} className={`px-2 py-0.5 rounded font-bold capitalize cursor-pointer ${jazzRhythm === r ? 'bg-[#38BDF8] text-[#0D0E17]' : 'bg-white/10 text-purple-100'}`}>
              Rhythm: {r === 'sparse' ? 'Leave Space for Soloist' : r}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-2">
          {modeDef.chords.map((ch, idx) => (
            <button key={ch.sym} type="button" onClick={() => { setJazzChordIdx(idx); ch.notes.forEach((n) => audio.playInstrumentNote('guitar', n.frequency, 550)); }} className={`py-2 rounded-xl border text-center cursor-pointer ${jazzChordIdx === idx ? 'bg-[#FDE047] text-[#1A103D] border-white font-black' : 'bg-white/5 border-white/15'}`}>
              <div className="text-xs font-black">{ch.sym}</div>
              <div className="text-[10px] font-mono">{ch.notes.map((n) => n.name).join(' · ')}</div>
            </button>
          ))}
        </div>
        <p className="text-xs text-purple-200">{modeDef.voiceLeading}</p>
      </div>
    );
  }

  // -------- LESSON 46: Outside Playing & Altered Harmony --------
  if (lessonNumber === 46) {
    const line =
      outsideMode === 'inside'
        ? [
            { tag: 'INSIDE', freq: 261.63, label: 'C4' },
            { tag: 'INSIDE', freq: 329.63, label: 'E4' },
            { tag: 'RESOLVE', freq: 392.0, label: 'G4' },
          ]
        : outsideMode === 'sideslip'
        ? [
            { tag: 'INSIDE', freq: 261.63, label: 'C4' },
            { tag: 'OUTSIDE (+1st)', freq: 277.18, label: 'C#4' },
            { tag: 'OUTSIDE (+1st)', freq: 349.23, label: 'F4' },
            { tag: 'RESOLVE', freq: 329.63, label: 'E4 (3rd)' },
          ]
        : [
            { tag: 'G7alt (#9)', freq: 466.16, label: 'A#4' },
            { tag: 'G7alt (b9)', freq: 415.3, label: 'Ab4' },
            { tag: 'G7alt (b13)', freq: 311.13, label: 'Eb4' },
            { tag: 'RESOLVE', freq: 329.63, label: 'E4 (Cmaj7)' },
          ];

    const playOutsideLine = () => {
      audio.playInstrumentNote('guitar', 98.0, 1200, 0.55); // G2 pedal
      line.forEach((step, idx) => {
        setTimeout(() => {
          setOutsideNoteIdx(idx);
          audio.playInstrumentNote('guitar', step.freq, 420, 0.9);
        }, idx * 450);
      });
    };

    return (
      <div data-testid="artist-l46-outside-playing" className="w-full rounded-2xl bg-[#160E35] border border-[#3C2B73] p-3.5 space-y-2.5 text-white">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-black text-[#FDE047] uppercase tracking-wider">Inside vs Outside Resolution</span>
          <button type="button" onClick={playOutsideLine} className="min-h-[34px] px-3 py-1 rounded-full bg-[#FDE047] text-[#1A103D] text-xs font-black cursor-pointer">
            Hear Tension → Resolution
          </button>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'inside', label: 'Inside C Major' },
            { id: 'sideslip', label: 'Side-Slip (+1 Semitone)' },
            { id: 'g7alt', label: 'G7 Altered → Cmaj7' },
          ].map((m) => (
            <button key={m.id} type="button" onClick={() => setOutsideMode(m.id as typeof outsideMode)} className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${outsideMode === m.id ? 'bg-[#F472B6] text-[#1A103D]' : 'bg-white/10 text-purple-100'}`}>
              {m.label}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {line.map((item, idx) => (
            <div key={idx} className={`p-2 rounded-xl border text-center ${outsideNoteIdx === idx ? 'ring-2 ring-white ' : ''}${item.tag.startsWith('OUTSIDE') || item.tag.startsWith('G7alt') ? 'bg-amber-500/20 border-amber-400 text-amber-100' : item.tag === 'RESOLVE' ? 'bg-[#45D483]/20 border-[#45D483] text-emerald-100' : 'bg-[#38BDF8]/20 border-[#38BDF8] text-sky-100'}`}>
              <div className="text-[10px] font-black">{item.tag}</div>
              <div className="text-xs font-mono font-bold">{item.label}</div>
            </div>
          ))}
        </div>
        {mode === 'practice' && (
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={() => recorder.toggleRecording()} className={`min-h-[34px] px-3 py-1 rounded-full text-xs font-bold cursor-pointer inline-flex items-center gap-1 ${recorder.isRecording ? 'bg-[#F4607B] text-white' : 'bg-white/15 text-white'}`}>
              {recorder.isRecording ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
              <span>{recorder.isRecording ? 'Stop Phrase Take' : 'Record Outside Phrase'}</span>
            </button>
            {recorder.recordingUrl && <audio controls src={recorder.recordingUrl} className="h-8 max-w-full" />}
          </div>
        )}
      </div>
    );
  }

  // -------- LESSON 47: Metric Modulation --------
  if (lessonNumber === 47) {
    const stepMs = modFeel === 'halftime' ? 680 : modFeel === 'threeOverFour' ? 320 : 400;
    const totalCols = modFeel === 'threeOverFour' ? 3 : 4;
    const toggleMod = () => {
      if (isPlayingLoop) {
        stopLoops();
        return;
      }
      setIsPlayingLoop(true);
      let b = 0;
      const tick = (idx: number) => {
        setModBeat(idx);
        audio.playInstrumentNote('guitar', idx === 0 ? 329.63 : 196.0, 180);
      };
      tick(0);
      timerRef.current = window.setInterval(() => {
        b = (b + 1) % totalCols;
        tick(b);
      }, stepMs);
    };

    return (
      <div data-testid="artist-l47-metric-modulation" className="w-full rounded-2xl bg-[#160E35] border border-[#3C2B73] p-3.5 space-y-2.5 text-white">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-black text-[#FDE047] uppercase tracking-wider">Rhythm Studio (Metric Modulation)</span>
          <button type="button" onClick={toggleMod} className="min-h-[34px] px-3 py-1 rounded-full bg-[#FDE047] text-[#1A103D] text-xs font-black cursor-pointer">
            {isPlayingLoop ? 'Stop Pulse' : 'Start Feel Grid'}
          </button>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'straight44', label: '4/4 Straight (1:1)' },
            { id: 'halftime', label: 'Half-Time (1:2)' },
            { id: 'threeOverFour', label: '3-Over-4 Grouping' },
            { id: 'shuffle', label: 'Swing / Shuffle' },
          ].map((f) => (
            <button key={f.id} type="button" onClick={() => { stopLoops(); setModFeel(f.id as typeof modFeel); }} className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${modFeel === f.id ? 'bg-[#F472B6] text-[#1A103D]' : 'bg-white/10 text-purple-100'}`}>
              {f.label}
            </button>
          ))}
        </div>
        <div className={`grid gap-2 ${totalCols === 3 ? 'grid-cols-3' : 'grid-cols-4'}`}>
          {Array.from({ length: totalCols }, (_, i) => (
            <div key={i} className={`py-2.5 rounded-xl border text-center font-mono text-xs font-black ${modBeat === i ? 'bg-[#FDE047] text-[#1A103D] border-white' : 'bg-white/5 border-white/15'}`}>
              {modFeel === 'shuffle' ? `${i + 1}-trip-let` : `Beat ${i + 1}`}
            </div>
          ))}
        </div>
        {mode === 'practice' && (
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={() => recorder.toggleRecording()} className={`min-h-[34px] px-3 py-1 rounded-full text-xs font-bold cursor-pointer inline-flex items-center gap-1 ${recorder.isRecording ? 'bg-[#F4607B] text-white' : 'bg-white/15 text-white'}`}>
              {recorder.isRecording ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
              <span>{recorder.isRecording ? 'Stop Timing Take' : 'Record Feel Transition'}</span>
            </button>
            {recorder.recordingUrl && <audio controls src={recorder.recordingUrl} className="h-8 max-w-full" />}
          </div>
        )}
      </div>
    );
  }

  // -------- LESSON 48: Session & Studio Musicianship --------
  if (lessonNumber === 48) {
    const startClock = () => {
      if (sessionClockOn) {
        stopLoops();
        return;
      }
      setSessionClockOn(true);
      timerRef.current = window.setInterval(() => {
        setSessionSecondsLeft((s) => (s > 0 ? s - 1 : 0));
      }, 1000);
    };
    const mins = Math.floor(sessionSecondsLeft / 60);
    const secs = String(sessionSecondsLeft % 60).padStart(2, '0');
    const activeUrl = sessionTracks[sessionLayer];

    return (
      <div data-testid="artist-l48-session-studio" className="w-full rounded-2xl bg-[#160E35] border border-[#3C2B73] p-3.5 space-y-2.5 text-white">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-black text-[#FDE047] uppercase tracking-wider flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" /> Recording Studio · 10-Min Read ({mins}:{secs})
          </span>
          <button type="button" onClick={startClock} className="px-2.5 py-1 rounded-full bg-white/15 text-xs font-bold cursor-pointer">
            {sessionClockOn ? 'Pause Clock' : 'Start 10m Timer'}
          </button>
        </div>

        <div className="rounded-xl bg-[#0E0824] border border-white/15 p-2.5 text-xs font-mono flex flex-wrap justify-between gap-2">
          <span>Nashville: | 1 | 6m | 4 | 5 |</span>
          <span className="text-[#38BDF8]">Key of C: | C | Am | F | G | (Click 120 BPM)</span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {([
            { id: 'rhythm', label: 'Layer 1: Rhythm' },
            { id: 'pad', label: 'Layer 2: Pad/Swirl' },
            { id: 'lead', label: 'Layer 3: Lead' },
            { id: 'alt', label: 'Alt Chorus Part' },
          ] as const).map((t) => (
            <button key={t.id} type="button" onClick={() => setSessionLayer(t.id)} className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${sessionLayer === t.id ? 'bg-[#F472B6] text-[#1A103D]' : 'bg-white/10 text-purple-100'}`}>
              {t.label} {sessionTracks[t.id] ? '✓' : ''}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={() => recorder.toggleRecording((u) => setSessionTracks((prev) => ({ ...prev, [sessionLayer]: u })))} className={`min-h-[34px] px-3 py-1 rounded-full text-xs font-black cursor-pointer inline-flex items-center gap-1 ${recorder.isRecording ? 'bg-[#F4607B] text-white' : 'bg-[#FDE047] text-[#1A103D]'}`}>
            {recorder.isRecording ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
            <span>{recorder.isRecording ? 'Stop / Punch-Out' : `Track / Punch-In (${sessionLayer})`}</span>
          </button>
          <span className="text-[11px] font-mono text-emerald-300">Input: {recorder.inputDb} dB</span>
          {activeUrl && (
            <a href={activeUrl} download={`${sessionFileName || 'stem'}_${sessionLayer}.webm`} className="px-2.5 py-1 rounded-full bg-white/15 text-xs font-bold inline-flex items-center gap-1">
              <Download className="w-3.5 h-3.5" /> Export Stem
            </a>
          )}
        </div>
        <input type="text" value={sessionFileName} onChange={(e) => setSessionFileName(e.target.value)} placeholder="Organized stem prefix..." className="w-full rounded-lg bg-[#0E0824] border border-white/15 px-2.5 py-1 text-xs text-white font-mono" />
        {activeUrl && <audio controls src={activeUrl} className="w-full h-8" />}
      </div>
    );
  }

  // -------- LESSON 49: Teaching, Clinics & Content Creation --------
  if (lessonNumber === 49) {
    return (
      <div data-testid="artist-l49-teaching-studio" className="w-full rounded-2xl bg-[#160E35] border border-[#3C2B73] p-3.5 space-y-2.5 text-white">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-black text-[#FDE047] uppercase tracking-wider flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5" /> Teaching &amp; Clinic Studio
          </span>
          <span className="text-[11px] text-emerald-300 font-bold">Auto-Saved Lesson Plan</span>
        </div>

        <input type="text" value={teachingPlan.topic} onChange={(e) => setTeachingPlan((t) => ({ ...t, topic: e.target.value }))} placeholder="Clinic / Lesson Title..." className="w-full rounded-lg bg-[#0E0824] border border-white/15 px-2.5 py-1.5 text-xs text-white font-bold" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <textarea rows={2} value={teachingPlan.objective} onChange={(e) => setTeachingPlan((t) => ({ ...t, objective: e.target.value }))} placeholder="Measurable learner objective..." className="rounded-lg bg-[#0E0824] border border-white/15 p-2 text-xs text-white" />
          <textarea rows={2} value={teachingPlan.demoCloseUp} onChange={(e) => setTeachingPlan((t) => ({ ...t, demoCloseUp: e.target.value }))} placeholder="Close-up demonstration angle..." className="rounded-lg bg-[#0E0824] border border-white/15 p-2 text-xs text-white" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5">
          {teachingPlan.mistakes.map((m, idx) => (
            <input
              key={idx}
              type="text"
              value={m}
              onChange={(e) => {
                const next = [...teachingPlan.mistakes] as [string, string, string];
                next[idx] = e.target.value;
                setTeachingPlan((t) => ({ ...t, mistakes: next }));
              }}
              placeholder={`Diagnose mistake ${idx + 1}`}
              className="rounded-lg bg-[#0E0824] border border-white/15 px-2 py-1 text-[11px] text-white"
            />
          ))}
        </div>
        <input type="text" value={teachingPlan.learnerCheck} onChange={(e) => setTeachingPlan((t) => ({ ...t, learnerCheck: e.target.value }))} placeholder="Independent skill verification check..." className="w-full rounded-lg bg-[#0E0824] border border-white/15 px-2.5 py-1.5 text-xs text-white" />

        {mode === 'practice' && (
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={() => recorder.toggleRecording()} className={`min-h-[34px] px-3 py-1 rounded-full text-xs font-black cursor-pointer inline-flex items-center gap-1 ${recorder.isRecording ? 'bg-[#F4607B] text-white' : 'bg-[#FDE047] text-[#1A103D]'}`}>
              {recorder.isRecording ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
              <span>{recorder.isRecording ? 'Stop Clinic Demo' : 'Record 3-Min Explanation'}</span>
            </button>
            {recorder.recordingUrl && <audio controls src={recorder.recordingUrl} className="h-8 max-w-full" />}
          </div>
        )}
      </div>
    );
  }

  // -------- LESSON 50: Capstone — Guitar Portfolio Studio --------
  const totalMinutes = portfolioPieces.reduce((sum, p) => sum + (Number(p.minutes) || 0), 0);
  const capstoneReady =
    portfolioPieces.length >= 4 &&
    portfolioPieces.every((p) => p.title.trim().length > 0 && p.programmeNotes.trim().length > 0) &&
    capstoneChecks.rehearsed &&
    capstoneChecks.recorded &&
    (capstoneChecks.mixed || Boolean(recorder.recordingUrl));

  return (
    <div data-testid="artist-l50-portfolio-studio" className="w-full rounded-2xl bg-[#160E35] border border-[#38BDF8]/50 p-3.5 space-y-2.5 text-white">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-black text-[#38BDF8] uppercase tracking-wider flex items-center gap-1.5">
          <BookOpen className="w-3.5 h-3.5" /> Guitar Portfolio Studio ({totalMinutes} / 20–30 min)
        </span>
        <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-black ${capstoneReady ? 'bg-[#45D483] text-[#0D0E17]' : 'bg-white/10 text-purple-200'}`}>
          {capstoneReady ? 'Capstone Ready' : '4–6 Pieces + Programme Notes + Recording'}
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {(['EP', 'Recital', 'Video Series', 'Portfolio'] as const).map((fmt) => (
            <button key={fmt} type="button" onClick={() => setProjectFormat(fmt)} className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${projectFormat === fmt ? 'bg-[#FDE047] text-[#1A103D]' : 'bg-white/10 text-purple-100'}`}>
              {fmt}
            </button>
          ))}
        </div>
        {portfolioPieces.length < 6 && (
          <button type="button" onClick={() => setPortfolioPieces((prev) => [...prev, { title: '', category: 'Original', minutes: 5, programmeNotes: '', recordingRef: '' }])} className="px-2.5 py-1 rounded-full bg-white/15 hover:bg-white/25 text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer">
            <Plus className="w-3 h-3" /> Add Piece ({portfolioPieces.length}/6)
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {portfolioPieces.map((piece, idx) => (
          <div key={idx} className="rounded-xl bg-white/5 border border-white/15 p-2 space-y-1.5">
            <div className="flex items-center justify-between gap-1 text-[11px] font-bold text-[#FDE047]">
              <span>Piece {idx + 1} · {piece.category}</span>
              <div className="flex items-center gap-1">
                <span>{piece.minutes}m</span>
                {portfolioPieces.length > 4 && (
                  <button type="button" onClick={() => setPortfolioPieces((prev) => prev.filter((_, i) => i !== idx))} className="text-red-300 hover:text-red-200 cursor-pointer" aria-label={`Remove piece ${idx + 1}`}>
                    <Trash2 className="w-3 h-3" />
                  </button>
                )}
              </div>
            </div>
            <div className="flex gap-1.5">
              <input type="text" value={piece.title} onChange={(e) => { const title = e.target.value; setPortfolioPieces((prev) => prev.map((p, i) => (i === idx ? { ...p, title } : p))); }} placeholder="Piece title..." className="flex-1 rounded bg-[#0E0824] border border-white/15 px-2 py-1 text-xs text-white" />
              <input type="number" min={2} max={15} value={piece.minutes} onChange={(e) => { const minutes = Math.max(1, Math.min(20, Number(e.target.value) || 5)); setPortfolioPieces((prev) => prev.map((p, i) => (i === idx ? { ...p, minutes } : p))); }} className="w-12 rounded bg-[#0E0824] border border-white/15 px-1 py-1 text-xs text-white text-center" />
            </div>
            <input type="text" value={piece.programmeNotes} onChange={(e) => { const programmeNotes = e.target.value; setPortfolioPieces((prev) => prev.map((p, i) => (i === idx ? { ...p, programmeNotes } : p))); }} placeholder="Programme notes & tone/arrangement choices..." className="w-full rounded bg-[#0E0824] border border-white/15 px-2 py-1 text-[11px] text-white" />
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-3 text-xs">
        <label className="inline-flex items-center gap-1.5 cursor-pointer">
          <input type="checkbox" checked={capstoneChecks.rehearsed} onChange={(e) => setCapstoneChecks((c) => ({ ...c, rehearsed: e.target.checked }))} className="accent-[#FDE047]" />
          <span>All pieces rehearsed</span>
        </label>
        <label className="inline-flex items-center gap-1.5 cursor-pointer">
          <input type="checkbox" checked={capstoneChecks.recorded} onChange={(e) => setCapstoneChecks((c) => ({ ...c, recorded: e.target.checked }))} className="accent-[#38BDF8]" />
          <span>Recorded / Filmed</span>
        </label>
        <label className="inline-flex items-center gap-1.5 cursor-pointer">
          <input type="checkbox" checked={capstoneChecks.mixed} onChange={(e) => setCapstoneChecks((c) => ({ ...c, mixed: e.target.checked }))} className="accent-[#45D483]" />
          <span>Mixed / Edited final sequence</span>
        </label>
      </div>

      {mode === 'practice' && (
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={() => recorder.toggleRecording()} className={`min-h-[36px] px-3 py-1 rounded-full text-xs font-black cursor-pointer inline-flex items-center gap-1.5 ${recorder.isRecording ? 'bg-[#F4607B] text-white' : 'bg-[#38BDF8] text-[#0D0E17]'}`}>
            {recorder.isRecording ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
            <span>{recorder.isRecording ? 'Stop Capstone Capture' : 'Record Portfolio Performance'}</span>
          </button>
          {recorder.recordingUrl && <audio controls src={recorder.recordingUrl} className="h-8 max-w-full" />}
          {recorder.recorderError && <span className="text-[11px] text-amber-300">{recorder.recorderError}</span>}
        </div>
      )}
    </div>
  );
};
