/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { InstrumentType, NoteGuide } from '../../types/vibex';
import { CURRICULA } from '../../data/curriculumData';
import { VibexAudioEngine } from '../../services/audioEngine';
import { PianoVisualizer } from '../instruments/PianoVisualizer';
import { BansuriVisualizer } from '../instruments/BansuriVisualizer';
import { ViolinVisualizer } from '../instruments/ViolinVisualizer';
import { MasterGuitarFretboard } from '../instruments/MasterGuitarFretboard';
import { GuitarProgressService } from '../../services/guitarProgressService';
import { useInstrument } from '../../contexts/InstrumentContext';
import {
  Music,
  Play,
  Pause,
  Clock,
  Sparkles,
  Volume2,
  VolumeX,
  Award,
  ChevronRight,
  Disc,
  RotateCcw,
  Repeat,
  Sliders,
  Mic,
  Activity,
  Layers,
  Zap,
  CheckCircle2,
} from 'lucide-react';

interface MultiInstrumentSongStudioProps {
  activeInstrument: InstrumentType;
}

export interface SongSection {
  id: string;
  name: string;
  startNoteIndex: number;
  endNoteIndex: number;
}

export interface SongItem {
  id: string;
  title: string;
  composer: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'Absolute Beginner';
  tempoBpm: number;
  description: string;
  keyOrScale: string;
  sections: SongSection[];
  melodyNotes: Array<{
    name: string;
    freq: number;
    durationMs: number;
    fret?: number;
    stringIndex?: number;
    finger?: number;
    swara?: string;
    holes?: boolean[];
  }>;
}

// Repertoire Songs for ALL 4 Instruments
export const INSTRUMENT_SONGS: Record<InstrumentType, SongItem[]> = {
  keyboard: [
    {
      id: 'kb-song-1',
      title: 'Minuet in G Major (BWV Anh. 114)',
      composer: 'J.S. Bach',
      difficulty: 'Beginner',
      tempoBpm: 84,
      description: 'Lyrical 3/4 Baroque dance with stepwise right-hand arpeggiation and balanced counterpoint.',
      keyOrScale: 'G Major',
      sections: [
        { id: 'kb1_s1', name: 'Baroque Theme A', startNoteIndex: 0, endNoteIndex: 3 },
        { id: 'kb1_s2', name: 'Cadence Resolution', startNoteIndex: 4, endNoteIndex: 7 },
      ],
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
      sections: [
        { id: 'kb2_s1', name: 'Ascending Arch', startNoteIndex: 0, endNoteIndex: 3 },
        { id: 'kb2_s2', name: 'Descending Cadence', startNoteIndex: 4, endNoteIndex: 7 },
      ],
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
      sections: [
        { id: 'kb3_s1', name: 'Moonlight Motif', startNoteIndex: 0, endNoteIndex: 2 },
        { id: 'kb3_s2', name: 'Harmonic Fall', startNoteIndex: 3, endNoteIndex: 5 },
      ],
      melodyNotes: [
        { name: 'F5', freq: 698.46, durationMs: 600 },
        { name: 'Eb5', freq: 622.25, durationMs: 400 },
        { name: 'Db5', freq: 554.37, durationMs: 400 },
        { name: 'C5', freq: 523.25, durationMs: 600 },
        { name: 'Bb4', freq: 466.16, durationMs: 400 },
        { name: 'Ab4', freq: 415.30, durationMs: 800 },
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
      sections: [
        { id: 'ban1_s1', name: 'Aroha (Ascent)', startNoteIndex: 0, endNoteIndex: 3 },
        { id: 'ban1_s2', name: 'Uttarang (Upper Octave)', startNoteIndex: 4, endNoteIndex: 7 },
      ],
      melodyNotes: [
        { name: 'Sa', swara: 'Sa', freq: 261.63, durationMs: 600, holes: [true, true, true, false, false, false] },
        { name: 'Re', swara: 'Re', freq: 293.66, durationMs: 600, holes: [true, true, false, false, false, false] },
        { name: 'Ga', swara: 'Ga', freq: 329.63, durationMs: 600, holes: [true, false, false, false, false, false] },
        { name: 'Ma', swara: 'Ma', freq: 349.23, durationMs: 600, holes: [false, false, false, false, false, false] },
        { name: 'Pa', swara: 'Pa', freq: 392.00, durationMs: 700, holes: [true, true, true, true, true, true] },
        { name: 'Dha', swara: 'Dha', freq: 440.00, durationMs: 600, holes: [true, true, true, true, true, false] },
        { name: 'Ni', swara: 'Ni', freq: 493.88, durationMs: 600, holes: [true, true, true, true, false, false] },
        { name: 'Sa (High)', swara: 'Sa', freq: 523.25, durationMs: 900, holes: [true, true, true, false, false, false] },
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
      sections: [
        { id: 'ban2_s1', name: 'Mukhda (Opening)', startNoteIndex: 0, endNoteIndex: 3 },
        { id: 'ban2_s2', name: 'Antara (Peak)', startNoteIndex: 4, endNoteIndex: 7 },
      ],
      melodyNotes: [
        { name: 'Pa', swara: 'Pa', freq: 392.00, durationMs: 500, holes: [true, true, true, true, true, true] },
        { name: 'Pa', swara: 'Pa', freq: 392.00, durationMs: 500, holes: [true, true, true, true, true, true] },
        { name: 'Dha', swara: 'Dha', freq: 440.00, durationMs: 500, holes: [true, true, true, true, true, false] },
        { name: 'Pa', swara: 'Pa', freq: 392.00, durationMs: 500, holes: [true, true, true, true, true, true] },
        { name: 'Sa', swara: 'Sa', freq: 523.25, durationMs: 700, holes: [true, true, true, false, false, false] },
        { name: 'Ni', swara: 'Ni', freq: 493.88, durationMs: 500, holes: [true, true, true, true, false, false] },
        { name: 'Dha', swara: 'Dha', freq: 440.00, durationMs: 500, holes: [true, true, true, true, true, false] },
        { name: 'Pa', swara: 'Pa', freq: 392.00, durationMs: 800, holes: [true, true, true, true, true, true] },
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
      sections: [
        { id: 'ban3_s1', name: 'Mandra Saptak (Low Notes)', startNoteIndex: 0, endNoteIndex: 2 },
        { id: 'ban3_s2', name: 'Madhya Saptak (Ascent)', startNoteIndex: 3, endNoteIndex: 6 },
      ],
      melodyNotes: [
        { name: 'Ni (Low)', swara: 'Ni', freq: 246.94, durationMs: 700, holes: [true, true, true, true, false, false] },
        { name: 'Re', swara: 'Re', freq: 293.66, durationMs: 700, holes: [true, true, false, false, false, false] },
        { name: 'Ga', swara: 'Ga', freq: 329.63, durationMs: 900, holes: [true, false, false, false, false, false] },
        { name: 'Ma (Teevra)', swara: 'Ma#', freq: 369.99, durationMs: 700, holes: [false, false, false, false, false, false] },
        { name: 'Dha', swara: 'Dha', freq: 440.00, durationMs: 700, holes: [true, true, true, true, true, false] },
        { name: 'Ni', swara: 'Ni', freq: 493.88, durationMs: 700, holes: [true, true, true, true, false, false] },
        { name: 'Sa', swara: 'Sa', freq: 523.25, durationMs: 1100, holes: [true, true, true, false, false, false] },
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
      sections: [
        { id: 'vln1_s1', name: 'Open A Root', startNoteIndex: 0, endNoteIndex: 1 },
        { id: 'vln1_s2', name: 'Open E & 1st Finger', startNoteIndex: 2, endNoteIndex: 6 },
      ],
      melodyNotes: [
        { name: 'A4', freq: 440.00, durationMs: 400, stringIndex: 2, finger: 0 },
        { name: 'A4', freq: 440.00, durationMs: 400, stringIndex: 2, finger: 0 },
        { name: 'E5', freq: 659.25, durationMs: 400, stringIndex: 3, finger: 0 },
        { name: 'E5', freq: 659.25, durationMs: 400, stringIndex: 3, finger: 0 },
        { name: 'F#5', freq: 739.99, durationMs: 400, stringIndex: 3, finger: 1 },
        { name: 'F#5', freq: 739.99, durationMs: 400, stringIndex: 3, finger: 1 },
        { name: 'E5', freq: 659.25, durationMs: 800, stringIndex: 3, finger: 0 },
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
      sections: [
        { id: 'vln2_s1', name: 'High Arch', startNoteIndex: 0, endNoteIndex: 3 },
        { id: 'vln2_s2', name: 'Ascending Cadence', startNoteIndex: 4, endNoteIndex: 7 },
      ],
      melodyNotes: [
        { name: 'F#5', freq: 739.99, durationMs: 600, stringIndex: 3, finger: 1 },
        { name: 'E5', freq: 659.25, durationMs: 600, stringIndex: 3, finger: 0 },
        { name: 'D5', freq: 587.33, durationMs: 600, stringIndex: 2, finger: 3 },
        { name: 'C#5', freq: 554.37, durationMs: 600, stringIndex: 2, finger: 2 },
        { name: 'B4', freq: 493.88, durationMs: 600, stringIndex: 2, finger: 1 },
        { name: 'A4', freq: 440.00, durationMs: 600, stringIndex: 2, finger: 0 },
        { name: 'B4', freq: 493.88, durationMs: 600, stringIndex: 2, finger: 1 },
        { name: 'C#5', freq: 554.37, durationMs: 600, stringIndex: 2, finger: 2 },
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
      sections: [
        { id: 'vln3_s1', name: 'Spring Bird Call', startNoteIndex: 0, endNoteIndex: 3 },
        { id: 'vln3_s2', name: 'Fast Triad Descent', startNoteIndex: 4, endNoteIndex: 6 },
      ],
      melodyNotes: [
        { name: 'E5', freq: 659.25, durationMs: 400, stringIndex: 3, finger: 0 },
        { name: 'G#5', freq: 830.61, durationMs: 400, stringIndex: 3, finger: 2 },
        { name: 'G#5', freq: 830.61, durationMs: 400, stringIndex: 3, finger: 2 },
        { name: 'G#5', freq: 830.61, durationMs: 400, stringIndex: 3, finger: 2 },
        { name: 'F#5', freq: 739.99, durationMs: 250, stringIndex: 3, finger: 1 },
        { name: 'E5', freq: 659.25, durationMs: 250, stringIndex: 3, finger: 0 },
        { name: 'B4', freq: 493.88, durationMs: 600, stringIndex: 2, finger: 1 },
      ],
    },
  ],
  guitar: [
    {
      id: 'gtr-song-1',
      title: 'Smoke on the Water (0-3-5 Riff)',
      composer: 'Deep Purple / Ritchie Blackmore',
      difficulty: 'Beginner',
      tempoBpm: 112,
      description: 'The world-famous rock intro riff played cleanly across the G and D strings.',
      keyOrScale: 'G Minor Pentatonic',
      sections: [
        { id: 'gtr1_s1', name: 'Riff Hook (0-3-5)', startNoteIndex: 0, endNoteIndex: 2 },
        { id: 'gtr1_s2', name: 'Syncopated Turn (0-3-6-5)', startNoteIndex: 3, endNoteIndex: 6 },
        { id: 'gtr1_s3', name: 'Resolution Cadence', startNoteIndex: 7, endNoteIndex: 11 },
      ],
      melodyNotes: [
        { name: 'G3 (Open)', freq: 196.00, durationMs: 400, stringIndex: 3, fret: 0 },
        { name: 'Bb3 (3rd fret)', freq: 233.08, durationMs: 400, stringIndex: 3, fret: 3, finger: 3 },
        { name: 'C4 (5th fret)', freq: 261.63, durationMs: 600, stringIndex: 3, fret: 5, finger: 4 },
        { name: 'G3 (Open)', freq: 196.00, durationMs: 400, stringIndex: 3, fret: 0 },
        { name: 'Bb3 (3rd fret)', freq: 233.08, durationMs: 400, stringIndex: 3, fret: 3, finger: 3 },
        { name: 'Db4 (6th fret)', freq: 277.18, durationMs: 300, stringIndex: 3, fret: 6, finger: 4 },
        { name: 'C4 (5th fret)', freq: 261.63, durationMs: 700, stringIndex: 3, fret: 5, finger: 3 },
        { name: 'G3 (Open)', freq: 196.00, durationMs: 400, stringIndex: 3, fret: 0 },
        { name: 'Bb3 (3rd fret)', freq: 233.08, durationMs: 400, stringIndex: 3, fret: 3, finger: 3 },
        { name: 'C4 (5th fret)', freq: 261.63, durationMs: 600, stringIndex: 3, fret: 5, finger: 4 },
        { name: 'Bb3 (3rd fret)', freq: 233.08, durationMs: 400, stringIndex: 3, fret: 3, finger: 3 },
        { name: 'G3 (Open)', freq: 196.00, durationMs: 900, stringIndex: 3, fret: 0 },
      ],
    },
    {
      id: 'gtr-song-2',
      title: 'Nothing Else Matters (Intro Arpeggio)',
      composer: 'Metallica / James Hetfield',
      difficulty: 'Beginner',
      tempoBpm: 70,
      description: 'Lyrical E minor open string fingerpicking arpeggio requiring zero fretting hand pressure.',
      keyOrScale: 'E Minor',
      sections: [
        { id: 'gtr2_s1', name: 'Open Em Ascent', startNoteIndex: 0, endNoteIndex: 3 },
        { id: 'gtr2_s2', name: 'Open Em Descent', startNoteIndex: 4, endNoteIndex: 5 },
      ],
      melodyNotes: [
        { name: 'E2 (Low E)', freq: 82.41, durationMs: 500, stringIndex: 0, fret: 0 },
        { name: 'G3 (Open G)', freq: 196.00, durationMs: 400, stringIndex: 3, fret: 0 },
        { name: 'B3 (Open B)', freq: 246.94, durationMs: 400, stringIndex: 4, fret: 0 },
        { name: 'E4 (High E)', freq: 329.63, durationMs: 600, stringIndex: 5, fret: 0 },
        { name: 'B3 (Open B)', freq: 246.94, durationMs: 400, stringIndex: 4, fret: 0 },
        { name: 'G3 (Open G)', freq: 196.00, durationMs: 600, stringIndex: 3, fret: 0 },
      ],
    },
  ],
};

export const MultiInstrumentSongStudio: React.FC<MultiInstrumentSongStudioProps> = ({
  activeInstrument,
}) => {
  const { theme } = useInstrument();
  const p = theme.palette;
  const songs = INSTRUMENT_SONGS[activeInstrument] || INSTRUMENT_SONGS.keyboard;
  const [selectedSongIndex, setSelectedSongIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [activeNote, setActiveNote] = useState<NoteGuide | null>(null);
  const [activeNoteIndex, setActiveNoteIndex] = useState<number>(-1);

  // Section breakdown & looping
  const [selectedSectionId, setSelectedSectionId] = useState<string>('all');
  const [isSectionLooping, setIsSectionLooping] = useState<boolean>(false);

  // Tempo Scaling
  const [tempoMultiplier, setTempoMultiplier] = useState<number>(1.0);

  // Multi-Track Backing Stems Mixer
  const [tracks, setTracks] = useState({
    lead: true,
    drums: true,
    bass: true,
    tanpura: activeInstrument === 'bansuri',
  });

  // Interactive Play-Along Scoring Mode
  const [isScoringMode, setIsScoringMode] = useState<boolean>(false);
  const [scoreStats, setScoreStats] = useState({ hits: 0, total: 0, streak: 0 });
  const [isFinishedModalOpen, setIsFinishedModalOpen] = useState<boolean>(false);

  const selectedSong = songs[selectedSongIndex] || songs[0];
  const curriculum = CURRICULA[activeInstrument] || CURRICULA.keyboard;
  const audioEngine = VibexAudioEngine.getInstance();
  const progressService = GuitarProgressService.getInstance();
  const playbackTimers = useRef<NodeJS.Timeout[]>([]);

  // Stop all playback safely
  const stopPlayback = () => {
    playbackTimers.current.forEach(clearTimeout);
    playbackTimers.current = [];
    audioEngine.stopMetronome();
    audioEngine.stopTanpuraDrone();
    setIsPlaying(false);
    setActiveNote(null);
    setActiveNoteIndex(-1);
  };

  useEffect(() => {
    return () => {
      stopPlayback();
    };
  }, []);

  // When song changes, reset playback
  useEffect(() => {
    stopPlayback();
    setSelectedSectionId('all');
    setScoreStats({ hits: 0, total: 0, streak: 0 });
  }, [selectedSongIndex, activeInstrument]);

  // Determine note range for current section
  const activeNoteRange = React.useMemo(() => {
    if (selectedSectionId === 'all') {
      return { start: 0, end: selectedSong.melodyNotes.length - 1 };
    }
    const sec = selectedSong.sections.find((s) => s.id === selectedSectionId);
    if (sec) {
      return { start: sec.startNoteIndex, end: sec.endNoteIndex };
    }
    return { start: 0, end: selectedSong.melodyNotes.length - 1 };
  }, [selectedSectionId, selectedSong]);

  const effectiveBpm = Math.round(selectedSong.tempoBpm * tempoMultiplier);

  // Toggle Play / Pause Loop
  const handleTogglePlay = () => {
    if (isPlaying) {
      stopPlayback();
      return;
    }

    if (!selectedSong || selectedSong.melodyNotes.length === 0) return;
    setIsPlaying(true);
    setScoreStats({ hits: 0, total: 0, streak: 0 });

    // Start Accompaniment: Metronome / Drums Track
    if (tracks.drums) {
      audioEngine.startMetronome(effectiveBpm, 'quarter', 'woodblock');
    }

    // Start Accompaniment: Tanpura Drone Track
    if (tracks.tanpura) {
      audioEngine.startTanpuraDrone('C4');
    }

    startMelodySequence(activeNoteRange.start, activeNoteRange.end);
  };

  const startMelodySequence = (startIdx: number, endIdx: number) => {
    let cumulativeDelay = 0;

    for (let idx = startIdx; idx <= endIdx; idx++) {
      const note = selectedSong.melodyNotes[idx];
      const scaledDuration = Math.round(note.durationMs / tempoMultiplier);
      const scaledGap = Math.round(100 / tempoMultiplier);

      const noteTimer = setTimeout(() => {
        setActiveNoteIndex(idx);
        setActiveNote({
          id: `song_note_${idx}`,
          name: note.name,
          frequency: note.freq,
          durationMs: scaledDuration,
          startTimeMs: 0,
          stringIndex: note.stringIndex,
          fret: note.fret,
          finger: note.finger,
          holes: note.holes,
        });

        // 1. Play Lead Guide
        if (tracks.lead) {
          audioEngine.playInstrumentNote(activeInstrument, note.freq, scaledDuration);
        }

        // 2. Play Bass Root on Section Downbeats
        if (tracks.bass && (idx === startIdx || idx % 2 === 0)) {
          const rootBassFreq = selectedSong.melodyNotes[startIdx].freq * 0.5;
          audioEngine.playInstrumentNote(
            'keyboard',
            rootBassFreq > 40 ? rootBassFreq : 110,
            scaledDuration + 200,
            0.5
          );
        }

        // End of sequence check
        if (idx === endIdx) {
          const finishTimer = setTimeout(() => {
            if (isSectionLooping) {
              startMelodySequence(startIdx, endIdx);
            } else {
              stopPlayback();
              if (isScoringMode) {
                setIsFinishedModalOpen(true);
              }
            }
          }, scaledDuration);
          playbackTimers.current.push(finishTimer);
        }
      }, cumulativeDelay);

      playbackTimers.current.push(noteTimer);
      cumulativeDelay += scaledDuration + scaledGap;
    }
  };

  // Interactive Scoring Pitch Listener
  useEffect(() => {
    if (!isPlaying || !isScoringMode || !activeNote) return;

    let active = true;
    const timeBuffer = new Float32Array(2048);

    audioEngine.startPitchTracking();
    const sampleRate = audioEngine.getAudioContext().sampleRate || 44100;

    const intervalId = setInterval(() => {
      if (!active) return;
      audioEngine.getAudioTimeData(timeBuffer);

      let rms = 0;
      for (let i = 0; i < timeBuffer.length; i++) {
        rms += timeBuffer[i] * timeBuffer[i];
      }
      rms = Math.sqrt(rms / timeBuffer.length);

      if (rms > 0.015) {
        const yin = audioEngine.detectPitchYIN(timeBuffer, sampleRate, 0.15);
        if (yin.frequency && activeNote.frequency) {
          const cents = Math.round(1200 * Math.log2(yin.frequency / activeNote.frequency));
          if (Math.abs(cents) <= 45) {
            setScoreStats((prev) => ({
              hits: prev.hits + 1,
              total: prev.total + 1,
              streak: prev.streak + 1,
            }));
          }
        }
      }
    }, 150);

    return () => {
      active = false;
      clearInterval(intervalId);
    };
  }, [isPlaying, isScoringMode, activeNote]);

  const accuracyScore = scoreStats.total > 0 ? Math.round((scoreStats.hits / scoreStats.total) * 100) : 95;

  return (
    <div className="w-full max-w-6xl mx-auto flex flex-col gap-6 pb-24 text-[#F6F4FF] animate-in fade-in duration-300">
      {/* 1. Header & Instrument Badge */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b pb-5" style={{ borderColor: p.borderSubtle }}>
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: p.primary }} />
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest" style={{ color: p.primary }}>
              {theme.name} Multi-Track Studio • {theme.kingdomName}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#F6F4FF] tracking-tight">
            Song Learning & Backing Studio
          </h1>
          <p className="text-xs text-[#A9A8BA] mt-0.5">
            Step-by-step section breakdown, tempo scaling, and multi-track accompaniment for {theme.name}.
          </p>
        </div>

        {/* Scoring Mode Toggle */}
        <button
          onClick={() => setIsScoringMode((p) => !p)}
          className={`px-4 py-2.5 rounded-xl text-xs font-mono font-bold flex items-center gap-2 transition-all border ${
            isScoringMode
              ? 'bg-amber-500/20 border-amber-500 text-amber-300 shadow-lg shadow-amber-500/20'
              : 'text-[#A9A8BA] hover:text-white'
          }`}
          style={{
            backgroundColor: isScoringMode ? undefined : p.bgCard,
            borderColor: isScoringMode ? undefined : p.borderSubtle,
          }}
        >
          <Mic className="w-4 h-4" />
          <span>{isScoringMode ? 'Scoring: ACTIVE' : 'Play-Along Scoring'}</span>
        </button>
      </div>

      {/* 2. Song Repertoire Carousel / Selector */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {songs.map((song, idx) => {
          const isSelected = idx === selectedSongIndex;
          return (
            <div
              key={song.id}
              onClick={() => setSelectedSongIndex(idx)}
              className="p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between"
              style={{
                backgroundColor: isSelected ? p.bgCard : `${p.bgSurface}80`,
                borderColor: isSelected ? p.primary : p.borderSubtle,
                boxShadow: isSelected ? `0 8px 24px -4px ${p.glow}` : undefined,
              }}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-[10px] font-mono font-bold uppercase" style={{ color: p.primary }}>
                    {song.difficulty}
                  </span>
                  <span className="text-[10px] font-mono text-[#A9A8BA]">
                    {song.tempoBpm} BPM
                  </span>
                </div>
                <h3 className="font-bold text-sm text-[#F6F4FF] leading-snug line-clamp-1">{song.title}</h3>
                <p className="text-xs text-[#A9A8BA]">{song.composer}</p>
              </div>

              <div className="mt-3 pt-2 border-t flex items-center justify-between text-[11px] font-mono text-[#A9A8BA]" style={{ borderColor: p.borderSubtle }}>
                <span>{song.keyOrScale}</span>
                <span>{song.melodyNotes.length} notes</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* 3. Main Stage: Transport, Tempo Scaler & Multi-Track Mixer */}
      <div
        className="rounded-3xl border p-5 sm:p-6 shadow-2xl flex flex-col gap-6"
        style={{
          backgroundColor: p.bgCard,
          borderColor: p.borderSubtle,
        }}
      >
        {/* Top Transport & Section Loop Controls */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b pb-5" style={{ borderColor: p.borderSubtle }}>
          <div className="flex items-center gap-3">
            <button
              onClick={handleTogglePlay}
              className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-xl hover:scale-105 active:scale-95 transition-all"
              style={{
                backgroundColor: theme.buttons.primaryBg,
                color: theme.buttons.primaryText,
                boxShadow: theme.buttons.primaryShadow,
              }}
            >
              {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-0.5 fill-current" />}
            </button>
            <div>
              <span className="text-xs font-mono text-[#A9A8BA]">Now Playing</span>
              <h2 className="text-lg font-bold text-white leading-tight">{selectedSong.title}</h2>
            </div>
          </div>

          {/* Section Selector Pills */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-mono text-[#A9A8BA] mr-1">Section:</span>
            <button
              onClick={() => {
                stopPlayback();
                setSelectedSectionId('all');
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all border ${
                selectedSectionId === 'all'
                  ? 'border-white/20 font-bold'
                  : 'text-[#A9A8BA]'
              }`}
              style={{
                backgroundColor: selectedSectionId === 'all' ? p.primary : p.bgSurface,
                color: selectedSectionId === 'all' ? p.textInverse : undefined,
                borderColor: selectedSectionId === 'all' ? p.primary : p.borderSubtle,
              }}
            >
              All Song
            </button>
            {selectedSong.sections.map((sec) => (
              <button
                key={sec.id}
                onClick={() => {
                  stopPlayback();
                  setSelectedSectionId(sec.id);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all border ${
                  selectedSectionId === sec.id
                    ? 'border-white/20 font-bold'
                    : 'text-[#A9A8BA]'
                }`}
                style={{
                  backgroundColor: selectedSectionId === sec.id ? p.primary : p.bgSurface,
                  color: selectedSectionId === sec.id ? p.textInverse : undefined,
                  borderColor: selectedSectionId === sec.id ? p.primary : p.borderSubtle,
                }}
              >
                {sec.name}
              </button>
            ))}

            {/* Loop Toggle */}
            <button
              onClick={() => setIsSectionLooping((p) => !p)}
              className={`p-2 rounded-xl border text-xs transition-all ${
                isSectionLooping
                  ? 'bg-[#8067FF]/20 border-[#8067FF] text-[#8067FF]'
                  : 'bg-[#0D0E17] border-[#303348] text-[#A9A8BA]'
              }`}
              title="Loop Section"
            >
              <Repeat className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Dynamic Controls Bar: Tempo Scaling & Multi-Track Stems */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-[#0D0E17] p-4 rounded-2xl border border-[#303348]">
          {/* Tempo Scaling Presets */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-xs font-mono text-[#A9A8BA]">
              <span>Practice Speed</span>
              <span className="text-white font-bold">{effectiveBpm} BPM ({Math.round(tempoMultiplier * 100)}%)</span>
            </div>
            <div className="flex items-center gap-1.5 bg-[#151725] p-1 rounded-xl border border-[#303348]">
              {[0.5, 0.65, 0.75, 0.85, 1.0].map((mult) => (
                <button
                  key={mult}
                  onClick={() => {
                    stopPlayback();
                    setTempoMultiplier(mult);
                  }}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-mono transition-all ${
                    tempoMultiplier === mult
                      ? 'bg-[#8067FF] text-white font-bold'
                      : 'text-[#A9A8BA] hover:text-white'
                  }`}
                >
                  {Math.round(mult * 100)}%
                </button>
              ))}
            </div>
          </div>

          {/* Multi-Track Backing Stems Mixer */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-xs font-mono text-[#A9A8BA]">
              <span>Backing Stems Mixer</span>
              <span className="text-[#54D6C3]">4-Track Active</span>
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              {[
                { key: 'lead' as const, label: 'Lead', icon: '🎵' },
                { key: 'drums' as const, label: 'Drums', icon: '🥁' },
                { key: 'bass' as const, label: 'Bass', icon: '🎸' },
                { key: 'tanpura' as const, label: 'Drone', icon: '🪕' },
              ].map(({ key, label, icon }) => {
                const isOn = tracks[key];
                return (
                  <button
                    key={key}
                    onClick={() => setTracks((prev) => ({ ...prev, [key]: !prev[key] }))}
                    className={`py-1.5 px-2 rounded-xl text-xs font-mono border flex items-center justify-center gap-1 transition-all ${
                      isOn
                        ? 'bg-[#151725] border-emerald-500/40 text-emerald-300 font-bold'
                        : 'bg-[#151725]/40 border-[#303348] text-[#A9A8BA] opacity-60'
                    }`}
                  >
                    <span>{icon}</span>
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Real-time Scoring Telemetry Pill (When scoring mode is on) */}
        {isScoringMode && (
          <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-2xl flex items-center justify-between text-xs font-mono">
            <div className="flex items-center gap-2 text-amber-300">
              <Activity className="w-4 h-4 animate-pulse" />
              <span>Mic Listening • Intonation & Rhythm Check</span>
            </div>
            <div className="flex items-center gap-4">
              <span>Hits: <strong className="text-white">{scoreStats.hits}</strong></span>
              <span>Streak: <strong className="text-emerald-400">{scoreStats.streak}x</strong></span>
              <span>Accuracy: <strong className="text-amber-300">{accuracyScore}%</strong></span>
            </div>
          </div>
        )}

        {/* 4. Synchronized Instrument Visualizer */}
        <div className="w-full flex justify-center py-6 bg-[#0D0E17] rounded-2xl border border-[#303348] p-4 overflow-x-auto shadow-inner">
          {activeInstrument === 'keyboard' && (
            <PianoVisualizer
              activeNote={activeNote}
              onKeyPlay={(name, freq) => {
                audioEngine.playInstrumentNote('keyboard', freq, 700);
              }}
            />
          )}

          {activeInstrument === 'bansuri' && (
            <BansuriVisualizer
              activeNote={activeNote}
              onSwaraPlay={(swara, freq) => {
                audioEngine.playInstrumentNote('bansuri', freq, 1200);
              }}
            />
          )}

          {activeInstrument === 'violin' && (
            <ViolinVisualizer
              activeNote={activeNote}
              onNotePlay={(strIdx, finger, freq) => {
                audioEngine.playInstrumentNote('violin', freq, 800);
              }}
            />
          )}

          {activeInstrument === 'guitar' && (
            <MasterGuitarFretboard
              highlightedFrets={
                activeNote?.stringIndex !== undefined && activeNote?.fret !== undefined
                  ? [
                      {
                        stringIndex: activeNote.stringIndex,
                        fret: activeNote.fret,
                        finger: activeNote.finger,
                      },
                    ]
                  : []
              }
            />
          )}
        </div>

        {/* 5. Synchronized Note Score Ribbon */}
        <div className="flex flex-col gap-2">
          <span className="text-[11px] font-mono text-[#A9A8BA] uppercase tracking-wider">
            Melody Note Ribbon
          </span>
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            {selectedSong.melodyNotes.map((note, idx) => {
              const isActive = idx === activeNoteIndex;
              return (
                <div
                  key={idx}
                  className={`px-3.5 py-2 rounded-xl border text-xs font-mono transition-all shrink-0 text-center ${
                    isActive
                      ? 'bg-[#8067FF] text-white border-white/40 shadow-lg shadow-[#8067FF]/40 scale-105 font-bold'
                      : 'bg-[#0D0E17] text-[#A9A8BA] border-[#303348]'
                  }`}
                >
                  <span className="block font-bold">{note.swara || note.name}</span>
                  <span className="text-[10px] opacity-70">
                    {note.fret !== undefined ? `F${note.fret}` : `${note.durationMs}ms`}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 6. Performance Take Finished Modal */}
      {isFinishedModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#121320] border border-[#303348] rounded-3xl p-8 max-w-md w-full text-center shadow-2xl relative">
            <div className="w-16 h-16 rounded-2xl bg-amber-400/10 border border-amber-400/30 flex items-center justify-center mx-auto mb-4 text-amber-400">
              <Award className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-extrabold text-white">Performance Complete!</h2>
            <p className="text-sm text-[#A9A8BA] mt-2 mb-6">
              You played {selectedSong.title} in Performance Mode.
            </p>

            <div className="p-4 rounded-2xl bg-[#151725] border border-[#303348] mb-6 flex justify-around">
              <div>
                <span className="text-xs text-[#A9A8BA] font-mono block">Accuracy</span>
                <span className="text-lg font-bold text-emerald-400">{accuracyScore}%</span>
              </div>
              <div className="border-r border-[#303348]" />
              <div>
                <span className="text-xs text-[#A9A8BA] font-mono block">Notes Hit</span>
                <span className="text-lg font-bold text-white">{scoreStats.hits}</span>
              </div>
              <div className="border-r border-[#303348]" />
              <div>
                <span className="text-xs text-[#A9A8BA] font-mono block">XP Earned</span>
                <span className="text-lg font-bold text-[#8067FF]">+120 XP</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setIsFinishedModalOpen(false);
                  handleTogglePlay();
                }}
                className="flex-1 py-3 rounded-xl bg-[#151725] hover:bg-[#202336] border border-[#303348] text-white font-bold text-sm transition-all"
              >
                Replay Take
              </button>
              <button
                onClick={() => {
                  setIsFinishedModalOpen(false);
                  progressService.recordPracticeSession({
                    exerciseName: selectedSong.title,
                    category: 'Songs',
                    durationMinutes: 3,
                    bpm: effectiveBpm,
                    cleanRepetitions: scoreStats.hits,
                  });
                }}
                className="flex-1 py-3 rounded-xl bg-[#8067FF] hover:bg-[#6D53F0] text-white font-bold text-sm shadow-lg shadow-[#8067FF]/30 transition-all hover:scale-105"
              >
                Save & Claim
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
