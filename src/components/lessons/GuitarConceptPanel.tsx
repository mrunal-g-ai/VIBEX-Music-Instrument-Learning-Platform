/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Exact Reference-Matched Guitar Teaching Panel:
 * - Left: Large chord/concept title + small sound button, short explanation, numbered coloured finger instructions, Hear Chord button
 * - Centre: Vertical chord diagram with yellow header banner (chord symbol + open/muted indicators) and glowing coloured finger circles
 * - Right: Rounded glowing guitar hand demonstration frame with numbered finger indicators and video play overlay
 */

import React, { useMemo, useState } from 'react';
import { Volume2, Play, Square, HelpCircle, Music } from 'lucide-react';
import { ChordShapeVoicing } from '../../types/guitarCurriculum';
import { CHORD_VOICINGS_LIBRARY } from '../../data/guitarMasterCurriculum';
import { GuitarDetailedLesson, GuitarExercise } from '../../data/guitarKingdomCurriculum';
import { NoteGuide } from '../../types/vibex';
import { VibexAudioEngine } from '../../services/audioEngine';
import { GuitarAdvancedInteractivePanel } from './GuitarAdvancedInteractivePanel';
import { GuitarArtistInteractivePanel } from './GuitarArtistInteractivePanel';
import { GuitarMasteryInteractivePanel } from './GuitarMasteryInteractivePanel';

export const EXTENDED_GUITAR_CHORDS: Record<string, ChordShapeVoicing> = {
  ...CHORD_VOICINGS_LIBRARY,
  E7: {
    name: 'E7',
    strings: [0, 2, 0, 1, 0, 0],
    fingers: [null, 2, null, 1, null, null],
    notes: ['E2', 'B2', 'D3', 'G#3', 'B3', 'E4'],
    rootStringIndex: 0,
  },
  Em7: {
    name: 'Em7',
    strings: [0, 2, 0, 0, 0, 0],
    fingers: [null, 2, null, null, null, null],
    notes: ['E2', 'B2', 'D3', 'G3', 'B3', 'E4'],
    rootStringIndex: 0,
  },
  Emaj7: {
    name: 'Emaj7',
    strings: [0, 2, 1, 1, 0, 0],
    fingers: [null, 3, 1, 2, null, null],
    notes: ['E2', 'B2', 'D#3', 'G#3', 'B3', 'E4'],
    rootStringIndex: 0,
  },
  Cmaj7: {
    name: 'Cmaj7',
    strings: ['X', 3, 2, 0, 0, 0],
    fingers: [null, 3, 2, null, null, null],
    notes: ['X', 'C3', 'E3', 'G3', 'B3', 'E4'],
    rootStringIndex: 1,
  },
  G7: {
    name: 'G7',
    strings: [3, 2, 0, 0, 0, 1],
    fingers: [3, 2, null, null, null, 1],
    notes: ['G2', 'B2', 'D3', 'G3', 'B3', 'F4'],
    rootStringIndex: 0,
  },
  C7: {
    name: 'C7',
    strings: ['X', 3, 2, 3, 1, 0],
    fingers: [null, 3, 2, 4, 1, null],
    notes: ['X', 'C3', 'E3', 'Bb3', 'C4', 'E4'],
    rootStringIndex: 1,
  },
  B7: {
    name: 'B7',
    strings: ['X', 2, 1, 2, 0, 2],
    fingers: [null, 2, 1, 3, null, 4],
    notes: ['X', 'B2', 'D#3', 'A3', 'B3', 'F#4'],
    rootStringIndex: 1,
  },
  A7: {
    name: 'A7',
    strings: ['X', 0, 2, 0, 2, 0],
    fingers: [null, null, 1, null, 2, null],
    notes: ['X', 'A2', 'E3', 'G3', 'C#4', 'E4'],
    rootStringIndex: 1,
  },
  D7: {
    name: 'D7',
    strings: ['X', 'X', 0, 2, 1, 2],
    fingers: [null, null, null, 2, 1, 3],
    notes: ['X', 'X', 'D3', 'A3', 'C4', 'F#4'],
    rootStringIndex: 2,
  },
  Dsus2: {
    name: 'Dsus2',
    strings: ['X', 'X', 0, 2, 3, 0],
    fingers: [null, null, null, 1, 3, null],
    notes: ['X', 'X', 'D3', 'A3', 'D4', 'E4'],
    rootStringIndex: 2,
  },
  Dsus4: {
    name: 'Dsus4',
    strings: ['X', 'X', 0, 2, 3, 3],
    fingers: [null, null, null, 1, 3, 4],
    notes: ['X', 'X', 'D3', 'A3', 'D4', 'G4'],
    rootStringIndex: 2,
  },
  Cadd9: {
    name: 'Cadd9',
    strings: ['X', 3, 2, 0, 3, 3],
    fingers: [null, 2, 1, null, 3, 4],
    notes: ['X', 'C3', 'E3', 'G3', 'D4', 'G4'],
    rootStringIndex: 1,
  },
  'C/G': {
    name: 'C/G',
    strings: [3, 3, 2, 0, 1, 0],
    fingers: [3, 4, 2, null, 1, null],
    notes: ['G2', 'C3', 'E3', 'G3', 'C4', 'E4'],
    rootStringIndex: 0,
  },
  E5: {
    name: 'E5',
    strings: [0, 2, 2, 'X', 'X', 'X'],
    fingers: [null, 1, 3, null, null, null],
    notes: ['E2', 'B2', 'E3', 'X', 'X', 'X'],
    rootStringIndex: 0,
  },
  G5: {
    name: 'G5',
    strings: [3, 5, 5, 'X', 'X', 'X'],
    fingers: [1, 3, 4, null, null, null],
    notes: ['G2', 'D3', 'G3', 'X', 'X', 'X'],
    rootStringIndex: 0,
  },
  A5: {
    name: 'A5',
    strings: [5, 7, 7, 'X', 'X', 'X'],
    fingers: [1, 3, 4, null, null, null],
    notes: ['A2', 'E3', 'A3', 'X', 'X', 'X'],
    rootStringIndex: 0,
  },
  'G Major (Barre)': {
    name: 'G Major (Barre)',
    strings: [3, 5, 5, 4, 3, 3],
    fingers: [1, 3, 4, 2, 1, 1],
    notes: ['G2', 'D3', 'G3', 'B3', 'D4', 'G4'],
    barreFret: 3,
    barreFinger: 1,
    rootStringIndex: 0,
  },
  'A Major (Barre)': {
    name: 'A Major (Barre)',
    strings: [5, 7, 7, 6, 5, 5],
    fingers: [1, 3, 4, 2, 1, 1],
    notes: ['A2', 'E3', 'A3', 'C#4', 'E4', 'A4'],
    barreFret: 5,
    barreFinger: 1,
    rootStringIndex: 0,
  },
  'C Major (Barre)': {
    name: 'C Major (Barre)',
    strings: ['X', 3, 5, 5, 5, 3],
    fingers: [null, 1, 3, 3, 3, 1],
    notes: ['X', 'C3', 'G3', 'C4', 'E4', 'G4'],
    barreFret: 3,
    barreFinger: 1,
    rootStringIndex: 1,
  },
  'D Major (Barre)': {
    name: 'D Major (Barre)',
    strings: ['X', 5, 7, 7, 7, 5],
    fingers: [null, 1, 3, 3, 3, 1],
    notes: ['X', 'D3', 'A3', 'D4', 'F#4', 'A4'],
    barreFret: 5,
    barreFinger: 1,
    rootStringIndex: 1,
  },
};

export const REF_FINGER_STYLES: Record<number, { bg: string; glow: string; text: string; name: string }> = {
  1: { bg: '#FACC15', glow: 'rgba(250,204,21,0.75)', text: '#1A103D', name: 'Index' },
  2: { bg: '#38BDF8', glow: 'rgba(56,189,248,0.75)', text: '#0B162C', name: 'Middle' },
  3: { bg: '#C084FC', glow: 'rgba(192,132,252,0.8)', text: '#FFFFFF', name: 'Ring' },
  4: { bg: '#EC4899', glow: 'rgba(236,72,153,0.75)', text: '#FFFFFF', name: 'Pinky' },
};

const STRING_FULL_NAMES = ['6th string (E)', '5th string (A)', '4th string (D)', '3rd string (G)', '2nd string (B)', '1st string (E)'];

function ordinalFret(fret: number): string {
  if (fret === 1) return '1st fret';
  if (fret === 2) return '2nd fret';
  if (fret === 3) return '3rd fret';
  return `${fret}th fret`;
}

export function shortChordSymbol(name: string): string {
  if (name === 'G Major') return 'G';
  if (name === 'C Major') return 'C';
  if (name === 'D Major') return 'D';
  if (name === 'E Major') return 'E';
  if (name === 'A Major') return 'A';
  if (name === 'E Minor') return 'Em';
  if (name === 'A Minor') return 'Am';
  if (name.includes('(Barre)')) return name.replace(' Major (Barre)', '').replace(' Minor (Barre)', 'm');
  return name;
}

const CHORD_EXPLANATIONS: Record<string, string> = {
  'G Major': 'A bright, full-sounding open chord spanning all six strings.',
  'C Major': 'A warm, classic open chord strummed from the 5th string down.',
  'D Major': 'A crisp, bright triad strummed from the open 4th string down.',
  'E Minor': 'A rich, resonant minor chord using all six strings with just two fingers.',
  'A Minor': 'A gentle, expressive minor chord strummed from the 5th string down.',
  'E Major': 'A bold, full open major chord using all six strings.',
  'A Major': 'A tight, punchy three-finger chord strummed from the 5th string down.',
  Emaj7: 'A dreamy, smooth major seventh chord adding D♯ above E major.',
  Em7: 'A softer minor seventh chord opening the 4th string to D3.',
  E7: 'A bluesy dominant seventh chord built by lifting finger 3 from E major.',
  A7: 'An open dominant seventh chord with a bright, bluesy pull toward D.',
  D7: 'A tense dominant seventh chord strummed from the 4th string down.',
  Dsus2: 'An open suspended chord replacing F♯ with the open 1st string (E4).',
  Dsus4: 'An open suspended chord adding the 4th (G4) before resolving back to D.',
  Cadd9: 'A shimmering C voicing with an added D4 on the 2nd string.',
  'C/G': 'A C major slash chord with a deep G2 bass note on the 6th string.',
  E5: 'A punchy root-and-fifth power chord on the 6th and 5th strings.',
  G5: 'A movable power chord rooted on the 3rd fret of the 6th string.',
  A5: 'A movable power chord rooted on the 5th fret of the 6th string.',
  'F Major (Barre)': 'An E-shape 1st-fret barre chord using the index finger across all strings.',
  'G Major (Barre)': 'An E-shape movable major barre chord rooted at the 3rd fret.',
  'A Major (Barre)': 'An E-shape movable major barre chord rooted at the 5th fret.',
  'C Major (Barre)': 'An A-shape movable major barre chord rooted on the 3rd fret A string.',
  'D Major (Barre)': 'An A-shape movable major barre chord rooted on the 5th fret A string.',
  'B Minor (Barre)': 'An A-shape minor barre chord rooted on the 2nd fret A string.',
};

export function resolveChordsForLesson(lessonNum: number, exerciseId: string): string[] {
  if (lessonNum === 3) return ['E Minor', 'A Minor'];
  if (lessonNum === 4) return exerciseId === 'l4_ex1' ? ['E Major', 'A Major', 'D Major'] : ['E Minor', 'A Major', 'D Major'];
  if (lessonNum === 6) return ['G Major', 'C Major', 'D Major', 'E Minor'];
  if (lessonNum === 8 && exerciseId === 'l8_ex2') return ['E5', 'G5', 'A5'];
  if (lessonNum === 9) return exerciseId === 'l9_ex1' ? ['A Major (Barre)', 'G Major (Barre)', 'F Major (Barre)'] : ['G Major (Barre)', 'C Major (Barre)', 'D Major (Barre)'];
  if (lessonNum === 12) return exerciseId === 'l12_ex1' ? ['Emaj7', 'Em7', 'E7', 'A7', 'D7'] : ['E Minor', 'Em7', 'E Major', 'E7', 'A7', 'D7'];
  if (lessonNum === 13) return ['A7', 'D7', 'E7'];
  if (lessonNum === 16) return exerciseId === 'l16_ex1' ? ['C Major', 'C Major (Barre)', 'G Major'] : ['G Major (Barre)', 'A Major (Barre)', 'B Minor (Barre)'];
  if (lessonNum === 17) return exerciseId === 'l17_ex1' ? ['D Major', 'Dsus2', 'Dsus4', 'C Major', 'Cadd9', 'C/G'] : ['G Major', 'Dsus4', 'E Minor', 'Cadd9'];
  return [];
}

interface GuitarConceptPanelProps {
  lesson: GuitarDetailedLesson;
  exercise: GuitarExercise;
  activeStep: NoteGuide | undefined;
  activeChordName: string | null;
  viewedChords?: string[];
  allChordsReadyToPractice?: boolean;
  onSelectChord: (chordName: string) => void;
  onPrevChord?: () => void;
  onNextChord?: () => void;
  onProceedToPractice?: () => void;
  onSelectNoteSpot: (stringIndex: number, fret: number) => void;
  onFretboardOverride?: (notes: NoteGuide[]) => void;
  onPlayChord: (voicing: ChordShapeVoicing) => void;
  onPlayExerciseDemo: () => void;
  isPlayingDemo: boolean;
}

const ReferenceChordDiagram: React.FC<{
  voicing: ChordShapeVoicing;
  onPluckString: (stringIdx: number, fret: number) => void;
}> = ({ voicing, onPluckString }) => {
  const numericFrets = voicing.strings.filter((s): s is number => typeof s === 'number' && s > 0);
  const maxFret = numericFrets.length ? Math.max(...numericFrets) : 3;
  const minFret = numericFrets.length ? Math.min(...numericFrets) : 1;
  const startFret = maxFret > 4 ? minFret : 1;

  return (
    <div
      data-testid={`chord-diagram-${voicing.name}`}
      className="w-48 sm:w-56 lg:w-64 rounded-2xl bg-[#FFFDFE] border-2 border-[#C484C3]/65 overflow-hidden shadow-[0_10px_24px_rgba(163,130,249,0.18)] select-none"
    >
      {/* Clematis -> Purple Urn Orchid Header with Chord Symbol + Open/Muted Circles */}
      <div
        className="text-white pt-2 pb-1.5 px-2.5 flex flex-col items-center"
        style={{ background: 'linear-gradient(135deg, #A382F9 0%, #C068BA 100%)' }}
      >
        <span className="text-xl sm:text-2xl font-black leading-none">{shortChordSymbol(voicing.name)}</span>
        <div className="grid grid-cols-6 w-full mt-1 px-1 text-center text-[11px] font-black leading-none">
          {voicing.strings.map((val, sIdx) => (
            <button
              key={`hdr-${sIdx}`}
              type="button"
              onClick={() => onPluckString(sIdx, typeof val === 'number' ? val : 0)}
              className="flex items-center justify-center h-3.5 cursor-pointer"
            >
              {val === 'X' ? '✕' : val === 0 ? '○' : ''}
            </button>
          ))}
        </div>
      </div>

      {/* Fretboard Grid */}
      <svg viewBox="0 0 160 126" className="w-full h-36 sm:h-44 lg:h-48 block bg-[#F8F1F8]">
        {startFret > 1 && (
          <text x={8} y={24} fill="#690207" fontSize="9" fontWeight="bold" fontFamily="monospace">
            {startFret}f
          </text>
        )}

        {/* Horizontal frets */}
        {[0, 1, 2, 3, 4].map((f) => (
          <line
            key={`f-${f}`}
            x1={22}
            y1={10 + f * 26}
            x2={138}
            y2={10 + f * 26}
            stroke={f === 0 && startFret === 1 ? '#690207' : 'rgba(196,132,195,0.55)'}
            strokeWidth={f === 0 && startFret === 1 ? 3 : 1.5}
          />
        ))}

        {/* 6 vertical strings */}
        {voicing.strings.map((_, sIdx) => {
          const x = 22 + sIdx * 23.2;
          return (
            <line
              key={`s-${sIdx}`}
              x1={x}
              y1={10}
              x2={x}
              y2={114}
              stroke="rgba(105,2,7,0.45)"
              strokeWidth={Math.max(1, 2.3 - sIdx * 0.24)}
            />
          );
        })}

        {/* Barre bar if applicable */}
        {voicing.barreFret && voicing.barreFret >= startFret && (
          <rect
            x={16}
            y={10 + (voicing.barreFret - startFret) * 26 + 6}
            width={128}
            height={14}
            rx={7}
            fill="#A382F9"
            opacity={0.35}
          />
        )}

        {/* Numbered Glowing Finger Circles */}
        {voicing.strings.map((val, sIdx) => {
          if (typeof val !== 'number' || val === 0) return null;
          const relFret = val - startFret + 1;
          if (relFret < 1 || relFret > 4) return null;
          const cx = 22 + sIdx * 23.2;
          const cy = 10 + (relFret - 0.5) * 26;
          const finger = voicing.fingers[sIdx] ?? 1;
          const style = REF_FINGER_STYLES[finger] ?? REF_FINGER_STYLES[1];
          return (
            <g key={`dot-${sIdx}`} className="cursor-pointer" onClick={() => onPluckString(sIdx, val)}>
              <circle cx={cx} cy={cy} r={10} fill={style.bg} stroke="#FFFFFF" strokeWidth={1.6} />
              <text
                x={cx}
                y={cy + 3.5}
                textAnchor="middle"
                fill={style.text}
                fontSize="10.5"
                fontWeight="900"
                fontFamily="monospace"
              >
                {finger}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

export const GuitarConceptPanel: React.FC<GuitarConceptPanelProps> = ({
  lesson,
  exercise,
  activeStep,
  activeChordName,
  viewedChords = [],
  allChordsReadyToPractice = false,
  onSelectChord,
  onPrevChord,
  onNextChord,
  onProceedToPractice,
  onSelectNoteSpot,
  onFretboardOverride,
  onPlayChord,
  onPlayExerciseDemo,
  isPlayingDemo,
}) => {
  const lessonNum = lesson.lessonNumber;
  const availableChords = useMemo(() => resolveChordsForLesson(lessonNum, exercise.id), [lessonNum, exercise.id]);
  const activeChordIdx = activeChordName ? Math.max(0, availableChords.indexOf(activeChordName)) : 0;
  const prevChordName = activeChordIdx > 0 ? availableChords[activeChordIdx - 1] : null;
  const nextChordName = activeChordIdx < availableChords.length - 1 ? availableChords[activeChordIdx + 1] : null;
  const isLastChord = availableChords.length > 1 && activeChordIdx === availableChords.length - 1;
  const countWord = (n: number) => (n === 2 ? 'two' : n === 3 ? 'three' : n === 4 ? 'four' : String(n));
  const countWordCap = (n: number) => (n === 2 ? 'Two' : n === 3 ? 'Three' : n === 4 ? 'Four' : String(n));
  const activeVoicing = activeChordName ? EXTENDED_GUITAR_CHORDS[activeChordName] : undefined;

  const [showDemoVideo, setShowDemoVideo] = useState(false);
  const [rhythmPlaying, setRhythmPlaying] = useState(false);
  const [beatIdx, setBeatIdx] = useState(0);
  const [earIntervalTarget, setEarIntervalTarget] = useState<{ name: string; semitones: number }>({
    name: 'Perfect 5th',
    semitones: 7,
  });
  const [earFeedback, setEarFeedback] = useState<string | null>(null);

  React.useEffect(() => {
    return () => {
      VibexAudioEngine.getInstance().stopMetronome();
    };
  }, []);

  React.useEffect(() => {
    setRhythmPlaying(false);
    setShowDemoVideo(false);
    VibexAudioEngine.getInstance().stopMetronome();
    setEarFeedback(null);
  }, [lessonNum, exercise.id]);

  const toggleRhythmPulse = () => {
    const audio = VibexAudioEngine.getInstance();
    if (rhythmPlaying) {
      audio.stopMetronome();
      setRhythmPlaying(false);
      return;
    }
    const bpm = exercise.tempoBpm || 65;
    setRhythmPlaying(true);
    setBeatIdx(0);
    audio.startMetronome(bpm, lessonNum === 11 ? 'sixteenth' : 'eighth', 'woodblock', (tick: number) => {
      setBeatIdx(tick % 8);
    });
  };

  const playEarPrompt = () => {
    const intervals = [
      { name: 'Major 3rd', semitones: 4 },
      { name: 'Perfect 4th', semitones: 5 },
      { name: 'Perfect 5th', semitones: 7 },
      { name: 'Octave', semitones: 12 },
    ];
    const picked = intervals[Math.floor(Math.random() * intervals.length)];
    setEarIntervalTarget(picked);
    setEarFeedback(null);
    const audio = VibexAudioEngine.getInstance();
    audio.playInstrumentNote('guitar', 196.0, 600);
    window.setTimeout(() => {
      audio.playInstrumentNote('guitar', 196.0 * Math.pow(2, picked.semitones / 12), 700);
    }, 550);
  };

  const fingerInstructions = useMemo(() => {
    if (activeVoicing) {
      const items: Array<{ finger: number; stringIndex: number; fret: number; label: string }> = [];
      activeVoicing.strings.forEach((fret, sIdx) => {
        if (typeof fret !== 'number' || fret === 0) return;
        const finger = activeVoicing.fingers[sIdx] ?? 1;
        const style = REF_FINGER_STYLES[finger] ?? REF_FINGER_STYLES[1];
        items.push({
          finger,
          stringIndex: sIdx,
          fret,
          label: `${style.name}: ${ordinalFret(fret)}, ${STRING_FULL_NAMES[sIdx]}`,
        });
      });
      return items.sort((a, b) => a.finger - b.finger).slice(0, 4);
    }
    if (lessonNum === 5) {
      return [
        { finger: 1, stringIndex: 0, fret: 0, label: 'Quarter Note: 1 downstroke per beat (1 – 2 – 3 – 4)' },
        { finger: 2, stringIndex: 0, fret: 0, label: 'Eighth Note: 2 strokes per beat (1 & 2 & 3 & 4 &)' },
        { finger: 3, stringIndex: 0, fret: 0, label: 'Relaxed Wrist: Keep down-up hand motion steady' },
      ];
    }
    if (lessonNum === 11) {
      return [
        { finger: 1, stringIndex: 0, fret: 0, label: 'Sixteenth Count: 1 e & a, 2 e & a (4 strokes/beat)' },
        { finger: 2, stringIndex: 0, fret: 0, label: 'Continuous Motion: Never stop the strumming hand' },
        { finger: 3, stringIndex: 0, fret: 0, label: 'Syncopation: Accent the “&” or off-beat strokes' },
      ];
    }
    if (lessonNum === 7 || lessonNum === 18) {
      return [
        { finger: 1, stringIndex: 1, fret: 0, label: 'p (Thumb): Pluck bass strings 6, 5, or 4 (alternating bass)' },
        { finger: 2, stringIndex: 3, fret: 0, label: 'i (Index): Pluck 3rd string (G)' },
        { finger: 3, stringIndex: 4, fret: 0, label: 'm (Middle): Pluck 2nd string (B)' },
        { finger: 4, stringIndex: 5, fret: 0, label: 'a (Ring): Pluck 1st string (high E) — Sequence: p → i → m → a' },
      ];
    }
    if (activeStep) {
      const f = activeStep.finger && activeStep.finger > 0 ? activeStep.finger : 1;
      const sIdx = activeStep.stringIndex ?? 0;
      const fret = activeStep.fret ?? 0;
      return [
        {
          finger: f,
          stringIndex: sIdx,
          fret,
          label:
            fret === 0
              ? `Open: ${STRING_FULL_NAMES[sIdx]} (${activeStep.name})`
              : `${(REF_FINGER_STYLES[f] ?? REF_FINGER_STYLES[1]).name}: ${ordinalFret(fret)}, ${STRING_FULL_NAMES[sIdx]}`,
        },
      ];
    }
    return [];
  }, [activeVoicing, activeStep]);

  const handMarkers = fingerInstructions.slice(0, 3);

  return (
    <div
      data-testid="guitar-concept-panel"
      className="w-full flex-1 flex flex-col justify-between rounded-[24px] bg-gradient-to-br from-[#FFFDFE] via-[#F8F1F8] to-[#F3E6F6] border border-[#C484C3]/55 px-3.5 py-4 sm:px-6 sm:py-5 lg:px-8 lg:py-6 shadow-[0_14px_34px_rgba(163,130,249,0.14)]"
    >
      {/* Guided Horizontal Chord Progress Navigator (G -> C -> D -> Em) */}
      {availableChords.length > 1 && (
        <div
          data-testid="guitar-chord-progress-nav"
          className="mb-4 pb-3 border-b border-[#C484C3]/35 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
        >
          <span className="text-xs sm:text-sm font-extrabold text-[#C068BA] shrink-0">
            Learn the Chords: {activeChordIdx + 1} of {availableChords.length}
          </span>
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 max-w-full">
            {availableChords.map((cName, idx) => {
              const active = activeChordName === cName;
              const isViewed = viewedChords.includes(cName) && !active;
              return (
                <React.Fragment key={cName}>
                  {idx > 0 && <span className="text-[#C484C3] text-xs shrink-0">→</span>}
                  <button
                    type="button"
                    data-testid={`chord-selector-${cName}`}
                    onClick={() => onSelectChord(cName)}
                    className={`min-h-[36px] px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-extrabold transition shrink-0 cursor-pointer inline-flex items-center gap-1 ${
                      active
                        ? 'bg-[#A382F9] text-white shadow-[0_6px_16px_rgba(163,130,249,0.36)]'
                        : isViewed
                        ? 'bg-[#2E8B57]/15 border border-[#2E8B57]/50 text-[#1F6A40]'
                        : 'bg-[#F8F1F8] border border-[#C484C3]/55 text-[#690207] hover:bg-white'
                    }`}
                  >
                    {isViewed && <span>✓</span>}
                    <span>{shortChordSymbol(cName)}</span>
                  </button>
                </React.Fragment>
              );
            })}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 lg:gap-7 xl:gap-8 items-center my-auto">
        {/* LEFT COLUMN (Full width on tablet portrait, 4 cols on laptop) */}
        <div className="md:col-span-2 lg:col-span-4 space-y-3">
          <div className="flex items-center gap-2.5">
            <h3 className="text-[clamp(1.35rem,2.3vw,2.2rem)] font-black text-[#690207] tracking-tight leading-tight">
              {activeVoicing ? activeVoicing.name : exercise.title}
            </h3>
            <button
              type="button"
              aria-label="Play sound"
              onClick={() => (activeVoicing ? onPlayChord(activeVoicing) : onPlayExerciseDemo())}
              className="w-9 h-9 rounded-full bg-[#F8F1F8] hover:bg-white border border-[#A382F9]/60 flex items-center justify-center text-[#A382F9] shadow-sm cursor-pointer shrink-0"
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>

          <p className="text-sm sm:text-[15px] lg:text-base text-[#7D3B62] font-medium leading-snug">
            {activeVoicing
              ? CHORD_EXPLANATIONS[activeVoicing.name] || lesson.objective
              : exercise.instruction}
          </p>

          <div className="space-y-2 pt-0.5">
            {fingerInstructions.map((item, idx) => {
              const style = REF_FINGER_STYLES[item.finger] ?? REF_FINGER_STYLES[1];
              return (
                <button
                  key={`${item.finger}-${item.stringIndex}-${idx}`}
                  type="button"
                  onClick={() => onSelectNoteSpot(item.stringIndex, item.fret)}
                  className="flex items-center gap-2.5 text-left text-xs sm:text-sm lg:text-[15px] text-[#690207] font-semibold hover:text-[#C068BA] cursor-pointer group"
                >
                  <span
                    className="w-6 h-6 sm:w-7 sm:h-7 rounded-full font-mono font-black text-xs flex items-center justify-center shrink-0 shadow"
                    style={{
                      backgroundColor: style.bg,
                      color: style.text,
                      boxShadow: `0 0 10px ${style.glow}`,
                    }}
                  >
                    {item.finger}
                  </span>
                  <span className="group-hover:underline">{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="pt-1.5">
            <button
              type="button"
              onClick={() => (activeVoicing ? onPlayChord(activeVoicing) : onPlayExerciseDemo())}
              className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2 rounded-full text-white text-xs sm:text-sm font-extrabold shadow-[0_8px_18px_rgba(163,130,249,0.34)] hover:brightness-105 cursor-pointer transition"
              style={{ background: 'linear-gradient(135deg, #A382F9 0%, #C068BA 100%)' }}
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>
                {activeVoicing
                  ? 'Hear Chord'
                  : isPlayingDemo
                  ? 'Playing...'
                  : 'Hear Exercise'}
              </span>
            </button>
          </div>
        </div>

        {/* CENTRE COLUMN (1 col on tablet portrait, 4 cols on laptop) */}
        <div className="md:col-span-1 lg:col-span-4 flex items-center justify-center">
          {lessonNum >= 41 ? (
            <GuitarArtistInteractivePanel
              lessonNumber={lessonNum}
              mode="learn"
              onFretboardOverride={onFretboardOverride}
              onSelectNoteSpot={onSelectNoteSpot}
            />
          ) : lessonNum >= 31 ? (
            <GuitarMasteryInteractivePanel
              lessonNumber={lessonNum}
              mode="learn"
              onFretboardOverride={onFretboardOverride}
              onSelectNoteSpot={onSelectNoteSpot}
            />
          ) : lessonNum >= 21 ? (
            <GuitarAdvancedInteractivePanel
              lessonNumber={lessonNum}
              mode="learn"
              onFretboardOverride={onFretboardOverride}
              onSelectNoteSpot={onSelectNoteSpot}
            />
          ) : activeVoicing ? (
            <ReferenceChordDiagram voicing={activeVoicing} onPluckString={onSelectNoteSpot} />
          ) : lessonNum === 1 ? (
            <div className="w-full rounded-2xl bg-[#FFFDFE] border border-[#C484C3]/55 p-3.5 space-y-2.5 text-center shadow-sm">
              <div className="text-xs font-black text-[#C068BA] uppercase tracking-wider">
                Standard Tuning (6 → 1)
              </div>
              <div className="grid grid-cols-6 gap-1.5">
                {['E2', 'A2', 'D3', 'G3', 'B3', 'E4'].map((note, idx) => (
                  <button
                    key={note}
                    type="button"
                    onClick={() => onSelectNoteSpot(idx, 0)}
                    className="py-2 rounded-xl bg-[#F8F1F8] hover:bg-[#A382F9]/15 border border-[#C484C3]/50 text-[#690207] font-mono text-xs font-bold cursor-pointer transition"
                  >
                    <div className="text-[10px] text-[#7D3B62]">{6 - idx}</div>
                    <div className="text-[#A382F9] font-black">{note}</div>
                  </button>
                ))}
              </div>
            </div>
          ) : lessonNum === 5 || lessonNum === 11 ? (
            <div className="w-full rounded-2xl bg-[#FFFDFE] border border-[#C484C3]/55 p-3.5 space-y-2 text-center shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-[#C068BA]">
                  {lessonNum === 11 ? '1 e & a Rhythm' : '4/4 Strumming'}
                </span>
                <button
                  type="button"
                  onClick={toggleRhythmPulse}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-white text-[11px] font-black cursor-pointer shadow-sm"
                  style={{ background: 'linear-gradient(135deg, #A382F9 0%, #C068BA 100%)' }}
                >
                  {rhythmPlaying ? <Square className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                  <span>{rhythmPlaying ? 'Stop' : `${exercise.tempoBpm || 65} BPM`}</span>
                </button>
              </div>
              <div className="grid grid-cols-8 gap-1">
                {(lessonNum === 11
                  ? ['1', 'e', '&', 'a', '2', 'e', '&', 'a']
                  : ['1↓', '&↑', '2↓', '&↑', '3↓', '&↑', '4↓', '&↑']
                ).map((lbl, idx) => (
                  <div
                    key={idx}
                    className={`py-2 rounded-lg font-mono text-[11px] font-bold border ${
                      rhythmPlaying && beatIdx === idx
                        ? 'bg-[#A382F9] text-white border-[#A382F9]'
                        : 'bg-[#F8F1F8] text-[#690207] border-[#C484C3]/45'
                    }`}
                  >
                    {lbl}
                  </div>
                ))}
              </div>
            </div>
          ) : lessonNum === 13 ? (
            <div className="w-full rounded-2xl bg-[#FFFDFE] border border-[#C484C3]/55 p-3.5 space-y-1.5 shadow-sm">
              <div className="text-xs font-black text-[#C068BA] text-center">12-Bar Blues in A</div>
              <div className="grid grid-cols-4 gap-1 text-center font-mono text-[11px]">
                {['A7', 'A7', 'A7', 'A7', 'D7', 'D7', 'A7', 'A7', 'E7', 'D7', 'A7', 'E7'].map((c, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => onSelectChord(c)}
                    className="py-1 rounded-lg bg-[#F8F1F8] hover:bg-[#A382F9] hover:text-white text-[#690207] border border-[#C484C3]/40 font-bold cursor-pointer transition"
                  >
                    {i + 1}.{c}
                  </button>
                ))}
              </div>
            </div>
          ) : lessonNum === 7 || lessonNum === 18 ? (
            <div className="w-full rounded-2xl bg-[#FFFDFE] border border-[#C484C3]/55 p-3.5 space-y-2 text-center shadow-sm">
              <div className="text-xs font-black text-[#C068BA]">PIMA Fingerpicking</div>
              <div className="grid grid-cols-4 gap-1.5">
                {[
                  { f: 'p', s: 'Bass', idx: 1 },
                  { f: 'i', s: 'G', idx: 3 },
                  { f: 'm', s: 'B', idx: 4 },
                  { f: 'a', s: 'e', idx: 5 },
                ].map((it) => (
                  <button
                    key={it.f}
                    type="button"
                    onClick={() => onSelectNoteSpot(it.idx, 0)}
                    className="py-2 rounded-xl bg-[#F8F1F8] hover:bg-[#A382F9]/15 border border-[#C484C3]/50 text-[#690207] cursor-pointer transition"
                  >
                    <div className="text-sm font-black text-[#A382F9]">{it.f}</div>
                    <div className="text-[10px] text-[#7D3B62] font-bold">{it.s}</div>
                  </button>
                ))}
              </div>
            </div>
          ) : lessonNum === 19 ? (
            <div className="w-full rounded-2xl bg-[#FFFDFE] border border-[#C484C3]/55 p-3.5 space-y-2 text-center shadow-sm">
              <button
                type="button"
                onClick={playEarPrompt}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-white text-xs font-black cursor-pointer shadow-sm"
                style={{ background: 'linear-gradient(135deg, #A382F9 0%, #C068BA 100%)' }}
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <span>Play Interval</span>
              </button>
              <div className="grid grid-cols-2 gap-1.5">
                {['Major 3rd', 'Perfect 4th', 'Perfect 5th', 'Octave'].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() =>
                      setEarFeedback(opt === earIntervalTarget.name ? `Correct: ${opt}` : `Try again`)
                    }
                    className="py-1 rounded-lg bg-[#F8F1F8] hover:bg-[#A382F9]/15 border border-[#C484C3]/45 text-[11px] font-bold text-[#690207] cursor-pointer"
                  >
                    {opt}
                  </button>
                ))}
              </div>
              {earFeedback && <div className="text-[11px] font-bold text-[#C068BA]">{earFeedback}</div>}
            </div>
          ) : (
            <div className="w-full rounded-2xl bg-[#FFFDFE] border border-[#C484C3]/55 p-3.5 space-y-2 text-center shadow-sm">
              <div className="flex items-center justify-center gap-1 text-xs font-black text-[#C068BA]">
                <Music className="w-3.5 h-3.5" />
                <span>{exercise.tabLines ? 'Tablature' : 'Notes & Frets'}</span>
              </div>
              {exercise.tabLines ? (
                <pre className="rounded-lg bg-[#F8F1F8] border border-[#C484C3]/40 px-2.5 py-1.5 text-xs font-mono text-[#690207] text-left overflow-x-auto">
                  {exercise.tabLines.join('\n')}
                </pre>
              ) : (
                <div className="flex flex-wrap justify-center gap-1.5">
                  {exercise.notes.slice(0, 6).map((n) => (
                    <button
                      key={n.id}
                      type="button"
                      onClick={() => onSelectNoteSpot(n.stringIndex ?? 0, n.fret ?? 0)}
                      className="px-2.5 py-1 rounded-lg bg-[#F8F1F8] hover:bg-[#A382F9]/15 border border-[#C484C3]/50 text-xs font-mono font-bold text-[#690207] cursor-pointer"
                    >
                      {n.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: Rounded Pastel Cherry Blossom Hand Placement Demonstration */}
        <div className="md:col-span-1 lg:col-span-4 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[360px] lg:max-w-[440px] aspect-video rounded-2xl overflow-hidden border-2 border-[#C484C3]/75 shadow-[0_12px_28px_rgba(192,104,186,0.22)] bg-gradient-to-br from-[#FFFDFE] via-[#F8F1F8] to-[#EFE2FA]">
            {showDemoVideo ? (
              <video
                src={
                  lessonNum === 1
                    ? '/assets/videos/guitar/lessons/lesson_1_1_02_guitar_anatomy.mp4'
                    : [5, 8, 11, 13].includes(lessonNum)
                    ? '/assets/videos/guitar/lessons/lesson_1_1_06_play_with_the_pick.mp4'
                    : '/assets/videos/guitar/lessons/lesson_1_1_08_left_hand_position.mp4'
                }
                autoPlay
                controls
                className="w-full h-full object-cover"
              />
            ) : (
              <>
                <img
                  src="/assets/instruments/guitar-3d.png"
                  alt="Guitar finger placement demonstration"
                  className="w-full h-full object-contain p-2"
                />
                {/* Numbered glowing finger markers */}
                {handMarkers.map((m, idx) => {
                  const style = REF_FINGER_STYLES[m.finger] ?? REF_FINGER_STYLES[1];
                  const positions = [
                    { top: '24%', left: '46%' },
                    { top: '62%', left: '34%' },
                    { top: '54%', left: '72%' },
                  ];
                  const pos = positions[idx % positions.length];
                  return (
                    <span
                      key={`${m.finger}-${idx}`}
                      style={{
                        top: pos.top,
                        left: pos.left,
                        backgroundColor: style.bg,
                        color: style.text,
                        boxShadow: `0 0 14px ${style.glow}`,
                      }}
                      className="absolute w-7 h-7 rounded-full border-2 border-white font-mono font-black text-xs flex items-center justify-center"
                    >
                      {m.finger}
                    </span>
                  );
                })}
                {/* Small top-left play button overlay */}
                <button
                  type="button"
                  aria-label="Play hand demonstration video"
                  onClick={() => setShowDemoVideo(true)}
                  className="absolute top-2.5 left-2.5 w-8 h-8 rounded-full border border-white/80 text-white flex items-center justify-center cursor-pointer shadow-md"
                  style={{ background: 'linear-gradient(135deg, #A382F9 0%, #C068BA 100%)' }}
                >
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Step-by-step Previous / Next Chord Navigation & Ready-to-Practice Banner */}
      {availableChords.length > 1 && (onPrevChord || onNextChord) && (
        <div className="mt-4 pt-3 border-t border-[#C484C3]/35 space-y-3">
          {allChordsReadyToPractice && (
            <div
              data-testid="guitar-all-chords-learned-banner"
              className="rounded-2xl bg-[#ECF9F1] border border-[#2E8B57]/45 px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-3"
            >
              <span className="text-xs sm:text-sm font-extrabold text-[#1F6A40]">
                Great! You&apos;ve learned all {countWord(availableChords.length)} chords. Now let&apos;s practise them together.
              </span>
              {onProceedToPractice && (
                <button
                  type="button"
                  data-testid="guitar-banner-practice-btn"
                  onClick={onProceedToPractice}
                  className="w-full sm:w-auto px-5 py-2 rounded-full text-white font-black text-xs shadow-[0_6px_16px_rgba(163,130,249,0.34)] cursor-pointer shrink-0"
                  style={{ background: 'linear-gradient(135deg, #A382F9 0%, #C068BA 100%)' }}
                >
                  Next: Practice on Fretboard →
                </button>
              )}
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
            <div>
              {prevChordName && onPrevChord && (
                <button
                  type="button"
                  data-testid="guitar-prev-chord-btn"
                  onClick={onPrevChord}
                  className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-full bg-[#F8F1F8] hover:bg-white border border-[#A382F9]/60 text-[#690207] text-xs sm:text-sm font-extrabold cursor-pointer shadow-sm"
                >
                  ← Previous – {prevChordName}
                </button>
              )}
            </div>
            <div>
              {onNextChord && (
                <button
                  type="button"
                  data-testid="guitar-next-chord-btn"
                  onClick={onNextChord}
                  className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-full text-white text-xs sm:text-sm font-black shadow-[0_8px_18px_rgba(163,130,249,0.34)] hover:brightness-105 cursor-pointer"
                  style={{ background: 'linear-gradient(135deg, #A382F9 0%, #C068BA 100%)' }}
                >
                  {isLastChord
                    ? `Next – Practise All ${countWordCap(availableChords.length)} Chords →`
                    : `Next – Learn ${nextChordName} →`}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
