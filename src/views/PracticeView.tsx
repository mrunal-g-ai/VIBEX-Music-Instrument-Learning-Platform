/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useInstrument } from '../contexts/InstrumentContext';
import { InstrumentType } from '../types/vibex';
import { VibexAudioEngine } from '../services/audioEngine';
import { MetronomeTool } from '../components/practice/MetronomeTool';
import { TunerTool } from '../components/practice/TunerTool';
import {
  Play,
  Pause,
  Rewind,
  FastForward,
  Repeat,
  ChevronDown,
  ChevronRight,
  Music,
  Mic,
  Sparkles,
  Volume2,
  BookOpen,
} from 'lucide-react';

interface PracticeViewProps {
  onNavigateToLearn: () => void;
  onNavigateToSongs: () => void;
}

type PracticeMode = 'play_learn' | 'free_play';
type ExerciseKey = 'note_practice' | 'scales_practice';

interface PianoKeyDef {
  name: string;
  freq: number;
  isBlack: boolean;
  whiteIndex: number;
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

const WHITE_KEYS: PianoKeyDef[] = [
  { name: 'C4', freq: 261.63, isBlack: false, whiteIndex: 0 },
  { name: 'D4', freq: 293.66, isBlack: false, whiteIndex: 1 },
  { name: 'E4', freq: 329.63, isBlack: false, whiteIndex: 2 },
  { name: 'F4', freq: 349.23, isBlack: false, whiteIndex: 3 },
  { name: 'G4', freq: 392.0, isBlack: false, whiteIndex: 4 },
  { name: 'A4', freq: 440.0, isBlack: false, whiteIndex: 5 },
  { name: 'B4', freq: 493.88, isBlack: false, whiteIndex: 6 },
  { name: 'C5', freq: 523.25, isBlack: false, whiteIndex: 7 },
  { name: 'D5', freq: 587.33, isBlack: false, whiteIndex: 8 },
  { name: 'E5', freq: 659.25, isBlack: false, whiteIndex: 9 },
  { name: 'F5', freq: 698.46, isBlack: false, whiteIndex: 10 },
  { name: 'G5', freq: 783.99, isBlack: false, whiteIndex: 11 },
  { name: 'A5', freq: 880.0, isBlack: false, whiteIndex: 12 },
  { name: 'B5', freq: 987.77, isBlack: false, whiteIndex: 13 },
];

const BLACK_KEYS: Array<{ name: string; freq: number; leftPercent: number }> = [
  { name: 'C#4', freq: 277.18, leftPercent: 5.0 },
  { name: 'D#4', freq: 311.13, leftPercent: 12.1 },
  { name: 'F#4', freq: 369.99, leftPercent: 26.4 },
  { name: 'G#4', freq: 415.3, leftPercent: 33.5 },
  { name: 'A#4', freq: 466.16, leftPercent: 40.7 },
  { name: 'C#5', freq: 554.37, leftPercent: 55.0 },
  { name: 'D#5', freq: 622.25, leftPercent: 62.1 },
  { name: 'F#5', freq: 739.99, leftPercent: 76.4 },
  { name: 'G#5', freq: 830.61, leftPercent: 83.5 },
  { name: 'A#5', freq: 932.33, leftPercent: 90.7 },
];

const EXERCISE_SEQUENCES: Record<ExerciseKey, number[]> = {
  // Melodic pattern: C4-E4-G4-C5-G4-E4-F4-D4
  note_practice: [0, 2, 4, 7, 4, 2, 3, 1, 0, 4, 5, 4, 2, 0],
  // Full C Major scale up & down
  scales_practice: [0, 1, 2, 3, 4, 5, 6, 7, 6, 5, 4, 3, 2, 1, 0],
};

const INSTRUMENT_TABS: Array<{
  id: InstrumentType;
  label: string;
  emoji: string;
  subtitle: string;
}> = [
  { id: 'keyboard', label: 'Piano', emoji: '🎹', subtitle: 'Grand Keyboard & Falling Tiles' },
  { id: 'guitar', label: 'Guitar', emoji: '🎸', subtitle: 'Acoustic Chords & Fretboard Timing' },
  { id: 'violin', label: 'Violin', emoji: '🎻', subtitle: 'Bow Control & Intonation Lab' },
  { id: 'bansuri', label: 'Bansuri', emoji: '🪈', subtitle: 'Swara Breath & Sargam Flow' },
];

const TEMPO_OPTIONS = [60, 75, 85, 100, 115, 130, 145];

const GLASS_CARD_STYLE: React.CSSProperties = {
  background: 'rgba(255, 255, 255, 0.15)',
  backdropFilter: 'blur(16px)',
  WebkitBackdropFilter: 'blur(16px)',
  borderRadius: '24px',
  border: '1px solid rgba(255, 255, 255, 0.25)',
  boxShadow: '0 10px 30px rgba(34, 24, 86, 0.22)',
};

export const PracticeView: React.FC<PracticeViewProps> = ({
  onNavigateToLearn,
  onNavigateToSongs,
}) => {
  const { activeInstrument, setActiveInstrument } = useInstrument();

  const [practiceMode, setPracticeMode] = useState<PracticeMode>('play_learn');
  const [selectedExercise, setSelectedExercise] = useState<ExerciseKey>('note_practice');
  const [tempo, setTempo] = useState<number>(100);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isLooping, setIsLooping] = useState<boolean>(true);
  const [isMetronomeOn, setIsMetronomeOn] = useState<boolean>(false);
  const [activeNoteName, setActiveNoteName] = useState<string | null>(null);
  const [activeUtility, setActiveUtility] = useState<'none' | 'tuner' | 'metronome'>('none');
  const [notesHitCount, setNotesHitCount] = useState<number>(0);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const tilesRef = useRef<FallingTile[]>([]);
  const nextTileIdRef = useRef<number>(1);
  const stepIndexRef = useRef<number>(0);
  const lastSpawnTimeRef = useRef<number>(0);
  const lastFrameTimeRef = useRef<number>(0);

  const audioEngine = VibexAudioEngine.getInstance();
  const currentTabMeta =
    INSTRUMENT_TABS.find((t) => t.id === activeInstrument) || INSTRUMENT_TABS[0];

  // Clean up metronome on unmount
  useEffect(() => {
    return () => {
      audioEngine.stopMetronome();
    };
  }, [audioEngine]);

  // Keep metronome BPM synced when active
  useEffect(() => {
    if (isMetronomeOn) {
      audioEngine.startMetronome(tempo, 'quarter', 'woodblock');
    } else {
      audioEngine.stopMetronome();
    }
  }, [isMetronomeOn, tempo, audioEngine]);

  // Trigger note audio + keyboard highlight
  const triggerKeyNote = useCallback(
    (name: string, freq: number) => {
      audioEngine.playInstrumentNote(activeInstrument, freq, 520, 0.75);
      setActiveNoteName(name);
      setNotesHitCount((c) => c + 1);
      window.setTimeout(() => {
        setActiveNoteName((prev) => (prev === name ? null : prev));
      }, 240);
    },
    [activeInstrument, audioEngine]
  );

  // Seed initial preview tiles so the waterfall looks vibrant immediately
  useEffect(() => {
    const seq = EXERCISE_SEQUENCES[selectedExercise];
    const initial: FallingTile[] = [0, 1, 2, 3].map((i) => {
      const kIdx = seq[i % seq.length];
      const key = WHITE_KEYS[kIdx];
      return {
        id: nextTileIdRef.current++,
        keyIndex: kIdx,
        noteName: key.name,
        freq: key.freq,
        y: 20 + i * 44,
        height: 36,
        color: i % 2 === 0 ? '#F4607B' : '#F6D781',
        triggered: false,
      };
    });
    tilesRef.current = initial;
    stepIndexRef.current = 4;
  }, [selectedExercise]);

  // Falling tiles canvas animation loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;

    const drawRoundRect = (
      x: number,
      y: number,
      w: number,
      h: number,
      r: number
    ) => {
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

      // Dark translucent lane backdrop
      const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
      bgGrad.addColorStop(0, 'rgba(30, 22, 68, 0.92)');
      bgGrad.addColorStop(1, 'rgba(20, 15, 48, 0.98)');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, W, H);

      // Subtle vertical lane dividers
      for (let i = 0; i < keyCount; i++) {
        ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.035)' : 'rgba(255,255,255,0.015)';
        ctx.fillRect(i * colW, 0, colW - 1, H);
      }

      // Glowing hit-line near the bottom
      const hitLineY = H - 10;
      const lineGrad = ctx.createLinearGradient(0, hitLineY, W, hitLineY);
      lineGrad.addColorStop(0, 'rgba(244, 96, 123, 0.35)');
      lineGrad.addColorStop(0.5, 'rgba(246, 215, 129, 0.85)');
      lineGrad.addColorStop(1, 'rgba(90, 154, 214, 0.35)');
      ctx.fillStyle = lineGrad;
      ctx.fillRect(0, hitLineY, W, 3);

      // Spawn tiles when playing
      const beatMs = (60 / tempo) * 1000;
      const speedPxPerSec = isPlaying ? (tempo / 100) * 115 : 0;

      if (isPlaying && timestamp - lastSpawnTimeRef.current >= beatMs * 0.78) {
        const seq = EXERCISE_SEQUENCES[selectedExercise];
        const idx = stepIndexRef.current;

        if (idx < seq.length || isLooping) {
          const keyIndex = seq[idx % seq.length];
          const key = WHITE_KEYS[keyIndex];
          const palette = ['#F4607B', '#F6D781', '#F99E85', '#5A9AD6'];
          const color = palette[idx % palette.length];

          tilesRef.current.push({
            id: nextTileIdRef.current++,
            keyIndex,
            noteName: key.name,
            freq: key.freq,
            y: -48,
            height: 44,
            color,
            triggered: false,
          });
          stepIndexRef.current = idx + 1;
          lastSpawnTimeRef.current = timestamp;
        }
      }

      // Update & draw falling tiles
      const remaining: FallingTile[] = [];
      for (const tile of tilesRef.current) {
        if (isPlaying) {
          tile.y += speedPxPerSec * dt;
        }

        // Trigger sound & key glow as tile reaches bottom hit-line
        if (isPlaying && !tile.triggered && tile.y + tile.height >= hitLineY) {
          tile.triggered = true;
          if (practiceMode === 'play_learn') {
            triggerKeyNote(tile.noteName, tile.freq);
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
          tileGrad.addColorStop(1, `${tile.color}B8`);

          ctx.save();
          ctx.shadowColor = tile.color;
          ctx.shadowBlur = 14;
          ctx.fillStyle = tileGrad;
          drawRoundRect(tx, tile.y, tw, tile.height, 8);
          ctx.fill();
          ctx.restore();

          // Glossy highlight strip on tile
          ctx.fillStyle = 'rgba(255, 255, 255, 0.38)';
          drawRoundRect(tx + 3, tile.y + 3, tw - 6, 5, 3);
          ctx.fill();

          // Note label inside tile
          ctx.fillStyle = '#FFFFFF';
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
  }, [isPlaying, tempo, isLooping, selectedExercise, practiceMode, triggerKeyNote]);

  const handleRestartSequence = () => {
    stepIndexRef.current = 0;
    tilesRef.current = [];
    lastSpawnTimeRef.current = 0;
    setNotesHitCount(0);
  };

  const handleSkipNextExercise = () => {
    setSelectedExercise((prev) =>
      prev === 'note_practice' ? 'scales_practice' : 'note_practice'
    );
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
      subtitle: 'Melodic accuracy & note timing',
      badge: '14 Notes',
      accent: '#F4607B',
      emoji: '🎵',
    },
    {
      key: 'scales_practice',
      title: 'Scales Practice',
      subtitle: 'Ascending & descending fluidity',
      badge: 'C Major',
      accent: '#F6D781',
      emoji: '🎼',
    },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col gap-5 pb-28 text-white animate-in fade-in duration-300">
      {/* 1. Instrument Filter Pill Tabs */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {INSTRUMENT_TABS.map((tab) => {
            const isActive = activeInstrument === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveInstrument(tab.id)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-bold transition-all shrink-0 cursor-pointer"
                style={
                  isActive
                    ? {
                        background: '#F4607B',
                        color: '#FFFFFF',
                        boxShadow: '0 6px 18px rgba(244, 96, 123, 0.45)',
                      }
                    : {
                        background: 'rgba(255, 255, 255, 0.16)',
                        color: 'rgba(255, 255, 255, 0.88)',
                        border: '1px solid rgba(255, 255, 255, 0.22)',
                      }
                }
              >
                <span>{tab.label}</span>
                <span>{tab.emoji}</span>
              </button>
            );
          })}
        </div>

        {/* Quick Tuner Utility Toggle */}
        <button
          onClick={() => setActiveUtility(activeUtility === 'tuner' ? 'none' : 'tuner')}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer"
          style={{
            background: activeUtility === 'tuner' ? '#5A9AD6' : 'rgba(255, 255, 255, 0.16)',
            color: '#FFFFFF',
            border: '1px solid rgba(255, 255, 255, 0.24)',
          }}
        >
          <Mic className="w-3.5 h-3.5" />
          <span>Tuner</span>
        </button>
      </div>

      {/* Optional Tuner / Advanced Metronome Drawers */}
      {activeUtility === 'tuner' && (
        <div className="animate-in fade-in duration-150">
          <TunerTool onClose={() => setActiveUtility('none')} />
        </div>
      )}
      {activeUtility === 'metronome' && (
        <div className="animate-in fade-in duration-150">
          <MetronomeTool onClose={() => setActiveUtility('none')} />
        </div>
      )}

      {/* 2. Section Title + Two Mode Pill Buttons */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
            {currentTabMeta.label} Practice
          </h1>
          <p className="text-xs sm:text-sm text-white/75 mt-0.5">
            {currentTabMeta.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setPracticeMode('play_learn')}
            className="px-5 py-2.5 rounded-full text-sm font-bold transition-all cursor-pointer"
            style={
              practiceMode === 'play_learn'
                ? {
                    background: '#F4607B',
                    color: '#FFFFFF',
                    boxShadow: '0 6px 18px rgba(244, 96, 123, 0.42)',
                  }
                : {
                    background: 'rgba(255, 255, 255, 0.2)',
                    color: 'rgba(255, 255, 255, 0.9)',
                    border: '1px solid rgba(255, 255, 255, 0.25)',
                  }
            }
          >
            Play &amp; Learn
          </button>
          <button
            onClick={() => setPracticeMode('free_play')}
            className="px-5 py-2.5 rounded-full text-sm font-bold transition-all cursor-pointer"
            style={
              practiceMode === 'free_play'
                ? {
                    background: '#F4607B',
                    color: '#FFFFFF',
                    boxShadow: '0 6px 18px rgba(244, 96, 123, 0.42)',
                  }
                : {
                    background: 'rgba(255, 255, 255, 0.2)',
                    color: 'rgba(255, 255, 255, 0.9)',
                    border: '1px solid rgba(255, 255, 255, 0.25)',
                  }
            }
          >
            Free Play
          </button>
        </div>
      </div>

      {/* 3. Falling Piano Tiles + Interactive Keyboard Card */}
      <div style={GLASS_CARD_STYLE} className="p-4 sm:p-5 flex flex-col gap-3 overflow-hidden">
        <div className="flex items-center justify-between text-xs font-bold">
          <div className="flex items-center gap-2">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{
                backgroundColor: isPlaying ? '#78C681' : '#F6D781',
                boxShadow: isPlaying ? '0 0 10px #78C681' : '0 0 8px #F6D781',
              }}
            />
            <span className="text-white/90">
              {selectedExercise === 'note_practice' ? 'Note Practice Stream' : 'C Major Scale Stream'}
            </span>
          </div>
          <div className="flex items-center gap-3 text-white/80">
            {activeNoteName && (
              <span
                className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold text-white"
                style={{ background: '#F4607B' }}
              >
                {activeNoteName}
              </span>
            )}
            <span className="font-mono text-[11px] text-white/75">
              {notesHitCount} notes played
            </span>
          </div>
        </div>

        {/* Falling Tiles Canvas */}
        <div className="w-full rounded-2xl overflow-hidden border border-white/15">
          <canvas
            ref={canvasRef}
            width={640}
            height={176}
            className="w-full h-44 block"
          />

          {/* Interactive Dark Piano Keybed below falling tiles */}
          <div className="relative w-full h-28 bg-[#120E28] px-1.5 pb-1.5 pt-1 select-none overflow-x-auto">
            <div className="relative w-full min-w-[440px] h-full flex gap-[2px]">
              {WHITE_KEYS.map((key) => {
                const isActive = activeNoteName === key.name;
                return (
                  <button
                    key={key.name}
                    type="button"
                    onClick={() => triggerKeyNote(key.name, key.freq)}
                    className="relative flex-1 h-full rounded-b-lg flex flex-col justify-end items-center pb-1.5 transition-all duration-75 cursor-pointer"
                    style={{
                      background: isActive
                        ? 'linear-gradient(180deg, #F4607B 0%, #F99E85 100%)'
                        : 'linear-gradient(180deg, #FFFFFF 0%, #EAE6F8 100%)',
                      color: isActive ? '#FFFFFF' : '#3C3268',
                      boxShadow: isActive
                        ? '0 0 16px rgba(244, 96, 123, 0.75)'
                        : 'inset 0 -3px 0 rgba(89, 78, 173, 0.2)',
                    }}
                  >
                    <span className="text-[10px] font-extrabold leading-none">
                      {key.name}
                    </span>
                  </button>
                );
              })}

              {/* Black Keys Overlay */}
              {BLACK_KEYS.map((bk) => {
                const isActive = activeNoteName === bk.name;
                return (
                  <button
                    key={bk.name}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      triggerKeyNote(bk.name, bk.freq);
                    }}
                    className="absolute top-0 h-[58%] w-[4.4%] rounded-b-md z-10 transition-all duration-75 cursor-pointer"
                    style={{
                      left: `${bk.leftPercent}%`,
                      background: isActive
                        ? 'linear-gradient(180deg, #F6D781 0%, #F4607B 100%)'
                        : 'linear-gradient(180deg, #27204A 0%, #110C24 100%)',
                      border: '1px solid rgba(255,255,255,0.14)',
                      boxShadow: isActive
                        ? '0 0 12px rgba(246, 215, 129, 0.8)'
                        : '0 4px 8px rgba(0,0,0,0.45)',
                    }}
                    title={bk.name}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* 4. Controls Row: Metronome | Tempo Dropdown | Loop */}
      <div
        style={GLASS_CARD_STYLE}
        className="px-4 py-3.5 flex items-center justify-between gap-3 flex-wrap"
      >
        {/* Metronome Button */}
        <button
          type="button"
          onClick={() => setIsMetronomeOn((prev) => !prev)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-bold transition-all cursor-pointer"
          style={
            isMetronomeOn
              ? {
                  background: '#78C681',
                  color: '#1A1338',
                  boxShadow: '0 4px 14px rgba(120, 198, 129, 0.45)',
                }
              : {
                  background: 'rgba(255, 255, 255, 0.2)',
                  color: '#FFFFFF',
                }
          }
        >
          <Music className="w-4 h-4" />
          <span>Metronome</span>
        </button>

        {/* Tempo: 100 BPM Dropdown */}
        <div className="relative flex items-center">
          <label htmlFor="practice-tempo-select" className="sr-only">
            Tempo BPM
          </label>
          <select
            id="practice-tempo-select"
            value={tempo}
            onChange={(e) => setTempo(Number(e.target.value))}
            className="appearance-none pl-4 pr-9 py-2.5 rounded-full text-sm font-bold text-white cursor-pointer focus:outline-none"
            style={{
              background: 'rgba(255, 255, 255, 0.2)',
              border: '1px solid rgba(255, 255, 255, 0.25)',
            }}
          >
            {TEMPO_OPTIONS.map((bpm) => (
              <option key={bpm} value={bpm} className="bg-[#594EAD] text-white">
                Tempo: {bpm} BPM
              </option>
            ))}
          </select>
          <ChevronDown className="w-4 h-4 text-white/90 pointer-events-none absolute right-3" />
        </div>

        {/* Loop Button (Circular Arrows) */}
        <button
          type="button"
          onClick={() => setIsLooping((prev) => !prev)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-bold transition-all cursor-pointer"
          style={
            isLooping
              ? {
                  background: '#F4607B',
                  color: '#FFFFFF',
                  boxShadow: '0 4px 14px rgba(244, 96, 123, 0.42)',
                }
              : {
                  background: 'rgba(255, 255, 255, 0.2)',
                  color: '#FFFFFF',
                }
          }
          title="Toggle Loop"
        >
          <Repeat className="w-4 h-4" />
          <span>Loop</span>
        </button>
      </div>

      {/* 5. Play / Pause Controls: ◀◀ | ▶ | ▶▶ */}
      <div className="flex items-center justify-center gap-6 py-1">
        <button
          type="button"
          onClick={handleRestartSequence}
          aria-label="Restart sequence"
          className="w-12 h-12 rounded-full flex items-center justify-center transition-all hover:scale-105 cursor-pointer"
          style={{
            background: 'rgba(255, 255, 255, 0.2)',
            border: '1px solid rgba(255, 255, 255, 0.28)',
          }}
        >
          <Rewind className="w-5 h-5 text-white fill-white" />
        </button>

        <button
          type="button"
          onClick={() => setIsPlaying((prev) => !prev)}
          aria-label={isPlaying ? 'Pause practice' : 'Play practice'}
          className="w-16 h-16 rounded-full flex items-center justify-center transition-all hover:scale-105 active:scale-95 cursor-pointer"
          style={{
            background: 'linear-gradient(135deg, #F4607B 0%, #F99E85 100%)',
            boxShadow: '0 10px 26px rgba(244, 96, 123, 0.55)',
            border: '2px solid rgba(255, 255, 255, 0.35)',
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
          onClick={handleSkipNextExercise}
          aria-label="Next exercise"
          className="w-12 h-12 rounded-full flex items-center justify-center transition-all hover:scale-105 cursor-pointer"
          style={{
            background: 'rgba(255, 255, 255, 0.2)',
            border: '1px solid rgba(255, 255, 255, 0.28)',
          }}
        >
          <FastForward className="w-5 h-5 text-white fill-white" />
        </button>
      </div>

      {/* 6. Practice Exercises Section */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-white tracking-tight">
            Practice Exercises
          </h2>
          <div className="flex items-center gap-3 text-xs font-bold">
            <button
              type="button"
              onClick={onNavigateToLearn}
              className="text-white/80 hover:text-white flex items-center gap-1 cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Map Lessons</span>
            </button>
            <button
              type="button"
              onClick={onNavigateToSongs}
              className="text-[#F6D781] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>Songs</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {exercises.map((ex) => {
            const isSelected = selectedExercise === ex.key;
            return (
              <button
                key={ex.key}
                type="button"
                onClick={() => {
                  setSelectedExercise(ex.key);
                  setIsPlaying(true);
                }}
                style={{
                  ...GLASS_CARD_STYLE,
                  border: isSelected
                    ? `2px solid ${ex.accent}`
                    : '1px solid rgba(255, 255, 255, 0.25)',
                }}
                className="p-4 sm:p-5 text-left flex items-center gap-4 transition-all hover:scale-[1.015] cursor-pointer"
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0"
                  style={{
                    background: `${ex.accent}33`,
                    border: `1px solid ${ex.accent}88`,
                  }}
                >
                  {ex.emoji}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-extrabold text-base text-white truncate">
                      {ex.title}
                    </h3>
                    <span
                      className="px-2 py-0.5 rounded-full text-[10px] font-extrabold shrink-0"
                      style={{
                        background: 'rgba(255, 255, 255, 0.2)',
                        color: ex.accent,
                      }}
                    >
                      {ex.badge}
                    </span>
                  </div>
                  <p className="text-xs text-white/75 mt-0.5 truncate">
                    {ex.subtitle}
                  </p>
                </div>
                <ChevronRight className="w-5 h-5 text-white/70 shrink-0" />
              </button>
            );
          })}
        </div>
      </div>

      {/* 7. Start Practice Large Coral-Pink Button at Bottom */}
      <button
        type="button"
        onClick={() => {
          if (!isPlaying) {
            setIsPlaying(true);
          } else {
            setIsPlaying(false);
          }
        }}
        className="w-full py-4 rounded-3xl font-black text-lg text-white flex items-center justify-center gap-2.5 transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
        style={{
          background: 'linear-gradient(135deg, #F4607B 0%, #E84B7A 100%)',
          boxShadow: '0 10px 28px rgba(244, 96, 123, 0.5)',
          border: '1px solid rgba(255, 255, 255, 0.3)',
        }}
      >
        <Sparkles className="w-5 h-5" />
        <span>{isPlaying ? 'Pause Practice' : 'Start Practice'}</span>
      </button>
    </div>
  );
};
