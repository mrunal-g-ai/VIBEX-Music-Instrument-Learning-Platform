/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { InstrumentType, NoteGuide } from '../../types/vibex';
import { CURRICULA, RECOMMENDED_SONGS } from '../../data/curriculumData';
import { VibexAudioEngine } from '../../services/audioEngine';
import { PianoVisualizer } from '../instruments/PianoVisualizer';
import { BansuriVisualizer } from '../instruments/BansuriVisualizer';
import { ViolinVisualizer } from '../instruments/ViolinVisualizer';
import {
  Music,
  Play,
  Pause,
  Clock,
  Sparkles,
  Volume2,
  Award,
  ChevronRight,
  Disc,
  RotateCcw,
} from 'lucide-react';

interface MultiInstrumentSongStudioProps {
  activeInstrument: InstrumentType;
}

interface SongItem {
  id: string;
  title: string;
  composer: string;
  difficulty: string;
  tempoBpm: number;
  description: string;
  keyOrScale: string;
  melodyNotes: { name: string; freq: number; durationMs: number }[];
}

// Melodic themes for each instrument's repertoire songs
const INSTRUMENT_SONGS: Record<InstrumentType, SongItem[]> = {
  keyboard: [
    {
      id: 'kb-song-1',
      title: 'Minuet in G Major (BWV Anh. 114)',
      composer: 'J.S. Bach',
      difficulty: 'Beginner',
      tempoBpm: 84,
      description: 'Lyrical 3/4 Baroque dance with stepwise right-hand arpeggiation and balanced counterpoint.',
      keyOrScale: 'G Major',
      melodyNotes: [
        { name: 'D5', freq: 587.33, durationMs: 400 },
        { name: 'G4', freq: 392.00, durationMs: 250 },
        { name: 'A4', freq: 440.00, durationMs: 250 },
        { name: 'B4', freq: 493.88, durationMs: 250 },
        { name: 'C5', freq: 523.25, durationMs: 250 },
        { name: 'D5', freq: 587.33, durationMs: 500 },
        { name: 'G4', freq: 392.00, durationMs: 500 },
        { name: 'G4', freq: 392.00, durationMs: 500 },
      ],
    },
    {
      id: 'kb-song-2',
      title: 'Ode to Joy (Symphony No. 9)',
      composer: 'Ludwig van Beethoven',
      difficulty: 'Absolute Beginner',
      tempoBpm: 92,
      description: 'Classic step-wise melody moving across E4, F#4, and G4 with rhythmic symmetry.',
      keyOrScale: 'D Major',
      melodyNotes: [
        { name: 'E4', freq: 329.63, durationMs: 400 },
        { name: 'E4', freq: 329.63, durationMs: 400 },
        { name: 'F#4', freq: 369.99, durationMs: 400 },
        { name: 'G4', freq: 392.00, durationMs: 400 },
        { name: 'G4', freq: 392.00, durationMs: 400 },
        { name: 'F#4', freq: 369.99, durationMs: 400 },
        { name: 'E4', freq: 329.63, durationMs: 400 },
        { name: 'D4', freq: 293.66, durationMs: 400 },
      ],
    },
    {
      id: 'kb-song-3',
      title: 'Clair de Lune',
      composer: 'Claude Debussy',
      difficulty: 'Intermediate',
      tempoBpm: 66,
      description: 'Impressionistic harmonies, gentle rolling triplets, and rich dynamic expression.',
      keyOrScale: 'Db Major',
      melodyNotes: [
        { name: 'F5', freq: 698.46, durationMs: 600 },
        { name: 'Eb5', freq: 622.25, durationMs: 400 },
        { name: 'Db5', freq: 554.37, durationMs: 400 },
        { name: 'C5', freq: 523.25, durationMs: 800 },
      ],
    },
  ],
  bansuri: [
    {
      id: 'ban-song-1',
      title: 'Saral Sargam Aroha / Avroha',
      composer: 'Traditional Bilawal',
      difficulty: 'Beginner',
      tempoBpm: 60,
      description: 'Foundational 8-swara ascent and descent on C Medium bamboo flute with Tanpura drone.',
      keyOrScale: 'Bilawal Thaat (C Medium)',
      melodyNotes: [
        { name: 'Sa', freq: 261.63, durationMs: 600 },
        { name: 'Re', freq: 293.66, durationMs: 600 },
        { name: 'Ga', freq: 329.63, durationMs: 600 },
        { name: 'Ma', freq: 349.23, durationMs: 600 },
        { name: 'Pa', freq: 392.00, durationMs: 700 },
        { name: 'Dha', freq: 440.00, durationMs: 600 },
        { name: 'Ni', freq: 493.88, durationMs: 600 },
        { name: 'Sa (High)', freq: 523.25, durationMs: 900 },
      ],
    },
    {
      id: 'ban-song-2',
      title: 'Devotional Aarti Melody',
      composer: 'Traditional Bhajan',
      difficulty: 'Beginner',
      tempoBpm: 65,
      description: 'Lyrical devotional phrasing with subtle breath oscillations and smooth finger coverage.',
      keyOrScale: 'Bilawal Thaat',
      melodyNotes: [
        { name: 'Pa', freq: 392.00, durationMs: 500 },
        { name: 'Pa', freq: 392.00, durationMs: 500 },
        { name: 'Dha', freq: 440.00, durationMs: 500 },
        { name: 'Pa', freq: 392.00, durationMs: 500 },
        { name: 'Sa', freq: 523.25, durationMs: 700 },
        { name: 'Ni', freq: 493.88, durationMs: 500 },
        { name: 'Dha', freq: 440.00, durationMs: 500 },
        { name: 'Pa', freq: 392.00, durationMs: 800 },
      ],
    },
    {
      id: 'ban-song-3',
      title: 'Raga Yaman Alaap Phase',
      composer: 'Hindustani Classical',
      difficulty: 'Intermediate',
      tempoBpm: 50,
      description: 'Nocturnal Kalyan thaat raga featuring sharp Teevra Ma (M#) and micro-tonal meend.',
      keyOrScale: 'Kalyan Thaat (Yaman)',
      melodyNotes: [
        { name: 'Ni (Low)', freq: 246.94, durationMs: 700 },
        { name: 'Re', freq: 293.66, durationMs: 700 },
        { name: 'Ga', freq: 329.63, durationMs: 900 },
        { name: 'Ma (Teevra)', freq: 369.99, durationMs: 700 },
        { name: 'Dha', freq: 440.00, durationMs: 700 },
        { name: 'Ni', freq: 493.88, durationMs: 700 },
        { name: 'Sa', freq: 523.25, durationMs: 1100 },
      ],
    },
  ],
  violin: [
    {
      id: 'vln-song-1',
      title: 'Twinkle Variations & Detaché Bowing',
      composer: 'Shinichi Suzuki / Mozart',
      difficulty: 'Beginner',
      tempoBpm: 72,
      description: 'Even down-bow and up-bow detaché strokes on the open A and E strings in first position.',
      keyOrScale: 'A Major',
      melodyNotes: [
        { name: 'A4', freq: 440.00, durationMs: 400 },
        { name: 'A4', freq: 440.00, durationMs: 400 },
        { name: 'E5', freq: 659.25, durationMs: 400 },
        { name: 'E5', freq: 659.25, durationMs: 400 },
        { name: 'F#5', freq: 739.99, durationMs: 400 },
        { name: 'F#5', freq: 739.99, durationMs: 400 },
        { name: 'E5', freq: 659.25, durationMs: 800 },
      ],
    },
    {
      id: 'vln-song-2',
      title: 'Canon in D (Violin Lead Line)',
      composer: 'Johann Pachelbel',
      difficulty: 'Intermediate',
      tempoBpm: 60,
      description: 'Graceful sustained bow strokes, string crossings from D string to A string.',
      keyOrScale: 'D Major',
      melodyNotes: [
        { name: 'F#5', freq: 739.99, durationMs: 600 },
        { name: 'E5', freq: 659.25, durationMs: 600 },
        { name: 'D5', freq: 587.33, durationMs: 600 },
        { name: 'C#5', freq: 554.37, durationMs: 600 },
        { name: 'B4', freq: 493.88, durationMs: 600 },
        { name: 'A4', freq: 440.00, durationMs: 600 },
        { name: 'B4', freq: 493.88, durationMs: 600 },
        { name: 'C#5', freq: 554.37, durationMs: 600 },
      ],
    },
    {
      id: 'vln-song-3',
      title: 'Spring (The Four Seasons)',
      composer: 'Antonio Vivaldi',
      difficulty: 'Intermediate',
      tempoBpm: 88,
      description: 'Bright Baroque allegro with brisk string crossings and dynamic terraced volume.',
      keyOrScale: 'E Major',
      melodyNotes: [
        { name: 'E5', freq: 659.25, durationMs: 400 },
        { name: 'G#5', freq: 830.61, durationMs: 400 },
        { name: 'G#5', freq: 830.61, durationMs: 400 },
        { name: 'G#5', freq: 830.61, durationMs: 400 },
        { name: 'F#5', freq: 739.99, durationMs: 250 },
        { name: 'E5', freq: 659.25, durationMs: 250 },
        { name: 'B4', freq: 493.88, durationMs: 600 },
      ],
    },
  ],
  guitar: [],
};

export const MultiInstrumentSongStudio: React.FC<MultiInstrumentSongStudioProps> = ({
  activeInstrument,
}) => {
  const songs = INSTRUMENT_SONGS[activeInstrument] || INSTRUMENT_SONGS.keyboard;
  const [selectedSongIndex, setSelectedSongIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [activeNote, setActiveNote] = useState<NoteGuide | null>(null);
  const [isDroneActive, setIsDroneActive] = useState<boolean>(false);

  const selectedSong = songs[selectedSongIndex] || songs[0];
  const curriculum = CURRICULA[activeInstrument] || CURRICULA.keyboard;
  const audioEngine = VibexAudioEngine.getInstance();
  const playbackTimers = useRef<NodeJS.Timeout[]>([]);

  const stopPlayback = () => {
    playbackTimers.current.forEach(clearTimeout);
    playbackTimers.current = [];
    setIsPlaying(false);
    setActiveNote(null);
  };

  useEffect(() => {
    return () => {
      stopPlayback();
      audioEngine.stopTanpuraDrone();
    };
  }, []);

  const handleTogglePlay = () => {
    if (isPlaying) {
      stopPlayback();
      return;
    }

    if (!selectedSong || selectedSong.melodyNotes.length === 0) return;
    setIsPlaying(true);

    let cumulativeDelay = 0;
    selectedSong.melodyNotes.forEach((note, idx) => {
      const timer = setTimeout(() => {
        setActiveNote({
          id: `song_note_${idx}`,
          name: note.name,
          frequency: note.freq,
          durationMs: note.durationMs,
          startTimeMs: 0,
        });

        audioEngine.playInstrumentNote(activeInstrument, note.freq, note.durationMs);

        if (idx === selectedSong.melodyNotes.length - 1) {
          const finalTimer = setTimeout(() => {
            setIsPlaying(false);
            setActiveNote(null);
          }, note.durationMs);
          playbackTimers.current.push(finalTimer);
        }
      }, cumulativeDelay);

      playbackTimers.current.push(timer);
      cumulativeDelay += note.durationMs + 100;
    });
  };

  const toggleDrone = () => {
    if (isDroneActive) {
      audioEngine.stopTanpuraDrone();
      setIsDroneActive(false);
    } else {
      audioEngine.startTanpuraDrone('C4');
      setIsDroneActive(true);
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto flex flex-col gap-8 pb-24 text-[#F6F4FF] animate-in fade-in duration-300">
      {/* 1. Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#303348] pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: curriculum.accentColor }} />
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest" style={{ color: curriculum.accentColor }}>
              {curriculum.displayName} Song Studio
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#F6F4FF] tracking-tight">
            Repertoire Jam & Lead Studio
          </h1>
          <p className="text-xs text-[#A9A8BA] mt-0.5">
            Learn iconic instrumental arrangements with real-time acoustic playback and note guidance.
          </p>
        </div>

        {activeInstrument === 'bansuri' && (
          <button
            onClick={toggleDrone}
            className={`px-3.5 py-2 rounded-xl text-xs font-mono font-bold flex items-center gap-2 transition-all ${
              isDroneActive
                ? 'bg-[#54D6C3] text-[#0D0E17] shadow-lg shadow-[#54D6C3]/20 animate-pulse'
                : 'bg-[#151725] text-[#F6F4FF] border border-[#303348] hover:border-[#54D6C3]'
            }`}
          >
            <Disc className={`w-3.5 h-3.5 ${isDroneActive ? 'animate-spin' : ''}`} />
            <span>Tanpura Drone</span>
          </button>
        )}
      </div>

      {/* 2. Primary Playing Deck */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#151725] border border-[#303348] shadow-2xl flex flex-col gap-6 relative overflow-hidden">
        <div
          className="absolute -right-16 -top-16 w-64 h-64 rounded-full blur-3xl pointer-events-none opacity-15"
          style={{ backgroundColor: curriculum.accentColor }}
        />

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-[#0D0E17] border border-[#303348]" style={{ color: curriculum.accentColor }}>
                {selectedSong.keyOrScale}
              </span>
              <span className="text-[10px] font-mono text-[#54D6C3] font-bold">
                {selectedSong.tempoBpm} BPM
              </span>
            </div>
            <h2 className="text-2xl font-black text-[#F6F4FF]">{selectedSong.title}</h2>
            <p className="text-xs text-[#A9A8BA] mt-1">{selectedSong.composer} • {selectedSong.description}</p>
          </div>

          <button
            onClick={handleTogglePlay}
            className="px-6 py-3.5 rounded-xl font-extrabold text-xs flex items-center gap-2.5 transition-all text-white shadow-lg hover:scale-105"
            style={{ backgroundColor: curriculum.accentColor }}
          >
            {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
            <span>{isPlaying ? 'Pause Studio' : 'Play Arrangement'}</span>
          </button>
        </div>

        {/* Visualizer Display */}
        <div className="w-full flex justify-center py-4 bg-[#0D0E17]/60 rounded-2xl border border-[#303348]/60 p-4 overflow-x-auto">
          {activeInstrument === 'keyboard' && (
            <PianoVisualizer activeNote={activeNote} />
          )}
          {activeInstrument === 'bansuri' && (
            <BansuriVisualizer activeNote={activeNote} />
          )}
          {activeInstrument === 'violin' && (
            <ViolinVisualizer activeNote={activeNote} />
          )}
        </div>
      </div>

      {/* 3. Song Library Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-extrabold text-[#F6F4FF] flex items-center gap-2">
            <Music className="w-4 h-4" style={{ color: curriculum.accentColor }} />
            Available Repertoire Pieces
          </h3>
          <span className="text-xs font-mono text-[#A9A8BA]">
            {songs.length} Arrangements
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {songs.map((song, idx) => {
            const isSelected = idx === selectedSongIndex;
            return (
              <div
                key={song.id}
                onClick={() => {
                  stopPlayback();
                  setSelectedSongIndex(idx);
                }}
                className={`p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between gap-4 ${
                  isSelected
                    ? 'bg-[#151725] shadow-xl'
                    : 'bg-[#11131E] border-[#303348] hover:border-[#4B4F6D]'
                }`}
                style={{ borderColor: isSelected ? curriculum.accentColor : undefined }}
              >
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-mono font-bold uppercase" style={{ color: curriculum.accentColor }}>
                      {song.difficulty}
                    </span>
                    <span className="text-[10px] font-mono text-[#A9A8BA]">{song.tempoBpm} BPM</span>
                  </div>
                  <h4 className="font-bold text-sm text-[#F6F4FF] leading-snug">{song.title}</h4>
                  <p className="text-xs text-[#A9A8BA] mt-1 line-clamp-2">{song.description}</p>
                </div>

                <div className="pt-3 border-t border-[#303348]/60 flex items-center justify-between text-xs">
                  <span className="text-[10px] font-mono text-[#7A7E9F]">{song.composer}</span>
                  <span className="font-bold text-[11px] flex items-center gap-1" style={{ color: curriculum.accentColor }}>
                    Load Song <ChevronRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
