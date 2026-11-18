/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { GUITAR_SONG_LIBRARY } from '../data/guitarStructuredCurriculum';
import { INSTRUMENT_SONGS } from '../components/songs/MultiInstrumentSongStudio';
import { InstrumentType } from '../types/vibex';
import { vibexApiClient, SongCatalogDto } from '../services/vibexApiClient';
import { recordSongPlayed } from '../services/recentlyPlayedService';
import {
  Search,
  Heart,
  Play,
  Pause,
  SkipForward,
  SkipBack,
  Star,
  X,
  Volume2,
  VolumeX,
  Repeat,
  Clock,
  Info,
  Sparkles,
  Disc3,
} from 'lucide-react';

type SongInstrumentFilter = 'all' | InstrumentType;
type SongDifficultyFilter = 'All' | 'Easy' | 'Medium' | 'Advanced';
type SongCategoryFilter = 'All' | 'Classical' | 'Popular' | 'Kids' | 'Practice' | 'Folk';

export interface UnifiedSongEntry {
  id: string;
  title: string;
  artist: string;
  instrument: InstrumentType;
  instrumentLabel: string;
  emoji: string;
  difficultyLabel: 'Easy' | 'Medium' | 'Advanced';
  category: Exclude<SongCategoryFilter, 'All'>;
  stars: number; // 1..3
  tempoBpm: number;
  durationSeconds: number;
  gradient: string;
  artworkUrl?: string | null;
  audioUrl?: string | null;
  melodyNotes: Array<{ name: string; freq: number; durationMs: number }>;
}

const ARTWORK_GRADIENTS = [
  'linear-gradient(135deg, #F4607B 0%, #F99E85 100%)',
  'linear-gradient(135deg, #5A9AD6 0%, #594EAD 100%)',
  'linear-gradient(135deg, #F6D781 0%, #F4607B 100%)',
  'linear-gradient(135deg, #78C681 0%, #5A9AD6 100%)',
  'linear-gradient(135deg, #F99E85 0%, #594EAD 100%)',
];

const INSTRUMENT_META: Record<InstrumentType, { label: string; emoji: string }> = {
  keyboard: { label: 'Piano', emoji: '🎹' },
  guitar: { label: 'Guitar', emoji: '🎸' },
  violin: { label: 'Violin', emoji: '🎻' },
  bansuri: { label: 'Bansuri', emoji: '🪈' },
};

const CREAM_CARD_STYLE: React.CSSProperties = {
  background: 'rgba(255, 249, 253, 0.96)',
  color: '#2D2654',
  borderRadius: '24px',
  border: '1px solid rgba(255, 255, 255, 0.92)',
  boxShadow: '0 10px 26px rgba(36, 24, 92, 0.2), inset 0 2px 0 rgba(255, 255, 255, 0.95)',
};

const FEATURED_SONGS: UnifiedSongEntry[] = [
  {
    id: 'featured-twinkle',
    title: 'Twinkle Twinkle Little Star',
    artist: 'Traditional Lullaby',
    instrument: 'keyboard',
    instrumentLabel: 'Piano',
    emoji: '🎹',
    difficultyLabel: 'Easy',
    category: 'Kids',
    stars: 3,
    tempoBpm: 92,
    durationSeconds: 78,
    gradient: ARTWORK_GRADIENTS[0],
    audioUrl: null,
    melodyNotes: [
      { name: 'C4', freq: 261.63, durationMs: 420 },
      { name: 'C4', freq: 261.63, durationMs: 420 },
      { name: 'G4', freq: 392.0, durationMs: 420 },
      { name: 'G4', freq: 392.0, durationMs: 420 },
      { name: 'A4', freq: 440.0, durationMs: 420 },
      { name: 'A4', freq: 440.0, durationMs: 420 },
      { name: 'G4', freq: 392.0, durationMs: 700 },
      { name: 'F4', freq: 349.23, durationMs: 420 },
      { name: 'F4', freq: 349.23, durationMs: 420 },
      { name: 'E4', freq: 329.63, durationMs: 420 },
      { name: 'E4', freq: 329.63, durationMs: 420 },
      { name: 'D4', freq: 293.66, durationMs: 420 },
      { name: 'D4', freq: 293.66, durationMs: 420 },
      { name: 'C4', freq: 261.63, durationMs: 760 },
    ],
  },
  {
    id: 'featured-happy-birthday',
    title: 'Happy Birthday',
    artist: 'Classic Celebration',
    instrument: 'keyboard',
    instrumentLabel: 'Piano',
    emoji: '🎂',
    difficultyLabel: 'Easy',
    category: 'Kids',
    stars: 2,
    tempoBpm: 96,
    durationSeconds: 65,
    gradient: ARTWORK_GRADIENTS[2],
    audioUrl: null,
    melodyNotes: [
      { name: 'C4', freq: 261.63, durationMs: 300 },
      { name: 'C4', freq: 261.63, durationMs: 300 },
      { name: 'D4', freq: 293.66, durationMs: 450 },
      { name: 'C4', freq: 261.63, durationMs: 450 },
      { name: 'F4', freq: 349.23, durationMs: 450 },
      { name: 'E4', freq: 329.63, durationMs: 700 },
      { name: 'C4', freq: 261.63, durationMs: 300 },
      { name: 'C4', freq: 261.63, durationMs: 300 },
      { name: 'D4', freq: 293.66, durationMs: 450 },
      { name: 'C4', freq: 261.63, durationMs: 450 },
      { name: 'G4', freq: 392.0, durationMs: 450 },
      { name: 'F4', freq: 349.23, durationMs: 720 },
    ],
  },
  {
    id: 'featured-fur-elise',
    title: 'Fur Elise (Simplified)',
    artist: 'Ludwig van Beethoven',
    instrument: 'keyboard',
    instrumentLabel: 'Piano',
    emoji: '🎼',
    difficultyLabel: 'Medium',
    category: 'Classical',
    stars: 3,
    tempoBpm: 84,
    durationSeconds: 112,
    gradient: ARTWORK_GRADIENTS[1],
    audioUrl: null,
    melodyNotes: [
      { name: 'E5', freq: 659.25, durationMs: 280 },
      { name: 'D#5', freq: 622.25, durationMs: 280 },
      { name: 'E5', freq: 659.25, durationMs: 280 },
      { name: 'D#5', freq: 622.25, durationMs: 280 },
      { name: 'E5', freq: 659.25, durationMs: 280 },
      { name: 'B4', freq: 493.88, durationMs: 280 },
      { name: 'D5', freq: 587.33, durationMs: 280 },
      { name: 'C5', freq: 523.25, durationMs: 280 },
      { name: 'A4', freq: 440.0, durationMs: 560 },
    ],
  },
  {
    id: 'featured-morning-sunrise',
    title: 'Morning Sunrise (Raga Bhupali)',
    artist: 'Bansuri Raga Dawn',
    instrument: 'bansuri',
    instrumentLabel: 'Bansuri',
    emoji: '🪈',
    difficultyLabel: 'Easy',
    category: 'Folk',
    stars: 3,
    tempoBpm: 72,
    durationSeconds: 105,
    gradient: ARTWORK_GRADIENTS[3],
    audioUrl: null,
    melodyNotes: [
      { name: 'Sa', freq: 261.63, durationMs: 500 },
      { name: 'Re', freq: 293.66, durationMs: 500 },
      { name: 'Ga', freq: 329.63, durationMs: 540 },
      { name: 'Pa', freq: 392.0, durationMs: 540 },
      { name: 'Dha', freq: 440.0, durationMs: 500 },
      { name: "Sa'", freq: 523.25, durationMs: 740 },
      { name: 'Dha', freq: 440.0, durationMs: 500 },
      { name: 'Pa', freq: 392.0, durationMs: 520 },
      { name: 'Ga', freq: 329.63, durationMs: 520 },
      { name: 'Re', freq: 293.66, durationMs: 500 },
      { name: 'Sa', freq: 261.63, durationMs: 760 },
    ],
  },
  {
    id: 'featured-river-flows',
    title: 'River Flows in You (Easy)',
    artist: 'Yiruma Arrangement',
    instrument: 'violin',
    instrumentLabel: 'Violin',
    emoji: '🎻',
    difficultyLabel: 'Medium',
    category: 'Popular',
    stars: 3,
    tempoBpm: 76,
    durationSeconds: 134,
    gradient: ARTWORK_GRADIENTS[4],
    audioUrl: null,
    melodyNotes: [
      { name: 'A4', freq: 440.0, durationMs: 380 },
      { name: 'G#4', freq: 415.3, durationMs: 380 },
      { name: 'A4', freq: 440.0, durationMs: 380 },
      { name: 'G#4', freq: 415.3, durationMs: 380 },
      { name: 'A4', freq: 440.0, durationMs: 380 },
      { name: 'E4', freq: 329.63, durationMs: 380 },
      { name: 'A4', freq: 440.0, durationMs: 380 },
      { name: 'D4', freq: 293.66, durationMs: 640 },
    ],
  },
];

function mapDifficulty(diff: string): { label: 'Easy' | 'Medium' | 'Advanced'; stars: number } {
  const lower = (diff || '').toLowerCase();
  if (lower.includes('adv')) return { label: 'Advanced', stars: 3 };
  if (lower.includes('inter') || lower.includes('med')) return { label: 'Medium', stars: 3 };
  return { label: 'Easy', stars: 2 };
}

function inferCategory(rawCategory?: string, title?: string, artist?: string): Exclude<SongCategoryFilter, 'All'> {
  const blob = `${rawCategory || ''} ${title || ''} ${artist || ''}`.toLowerCase();
  if (blob.includes('kid') || blob.includes('twinkle') || blob.includes('birthday') || blob.includes('lullaby')) {
    return 'Kids';
  }
  if (
    blob.includes('classical') ||
    blob.includes('bach') ||
    blob.includes('beethoven') ||
    blob.includes('debussy') ||
    blob.includes('pachelbel') ||
    blob.includes('mozart') ||
    blob.includes('suzuki') ||
    blob.includes('baroque')
  ) {
    return 'Classical';
  }
  if (
    blob.includes('folk') ||
    blob.includes('raga') ||
    blob.includes('bhajan') ||
    blob.includes('traditional') ||
    blob.includes('dylan')
  ) {
    return 'Folk';
  }
  if (
    blob.includes('pop') ||
    blob.includes('rock') ||
    blob.includes('oasis') ||
    blob.includes('king') ||
    blob.includes('yiruma') ||
    blob.includes('america')
  ) {
    return 'Popular';
  }
  return 'Practice';
}

function formatDuration(seconds: number): string {
  const safe = Math.max(0, Math.round(seconds));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

export const SongsView: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedInstrument, setSelectedInstrument] = useState<SongInstrumentFilter>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<SongDifficultyFilter>('All');
  const [selectedCategory, setSelectedCategory] = useState<SongCategoryFilter>('All');
  const [favoritesOnly, setFavoritesOnly] = useState<boolean>(false);

  const [favoriteIds, setFavoriteIds] = useState<string[]>(() =>
    vibexApiClient.getLocalFavoriteSongIds()
  );
  const [backendSongs, setBackendSongs] = useState<SongCatalogDto[]>([]);
  const [backendStatus, setBackendStatus] = useState<'loading' | 'online' | 'offline'>('loading');

  // Persistent Player State
  const [currentSong, setCurrentSong] = useState<UnifiedSongEntry | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isLooping, setIsLooping] = useState<boolean>(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<0.75 | 1 | 1.25>(1);
  const [volume, setVolume] = useState<number>(0.8);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [currentSec, setCurrentSec] = useState<number>(0);
  const [totalSec, setTotalSec] = useState<number>(0);
  const [audioErrorNote, setAudioErrorNote] = useState<string | null>(null);

  // Refs for HTML5 <audio> and Web Audio Synth Preview
  const htmlAudioRef = useRef<HTMLAudioElement | null>(null);
  const synthCtxRef = useRef<AudioContext | null>(null);
  const synthGainRef = useRef<GainNode | null>(null);
  const noteIdxRef = useRef<number>(0);

  // Sync favorites if changed from ProfileView or another component
  useEffect(() => {
    const onFavUpdate = () => {
      setFavoriteIds(vibexApiClient.getLocalFavoriteSongIds());
    };
    window.addEventListener('vibex:favorites-updated', onFavUpdate);
    return () => window.removeEventListener('vibex:favorites-updated', onFavUpdate);
  }, []);

  // Load songs from FastAPI backend (graceful fallback to genuine local catalog)
  useEffect(() => {
    let active = true;
    (async () => {
      const res = await vibexApiClient.fetchSongs();
      if (!active) return;
      if (res.ok && res.data) {
        setBackendSongs(res.data);
        setBackendStatus('online');
        // Merge any server-flagged favorites
        const serverFavs = res.data.filter((s) => s.isFavorite).map((s) => s.id);
        if (serverFavs.length > 0) {
          const merged = Array.from(new Set([...vibexApiClient.getLocalFavoriteSongIds(), ...serverFavs]));
          vibexApiClient.setLocalFavoriteSongIds(merged);
          setFavoriteIds(merged);
        }
      } else {
        setBackendStatus('offline');
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  // Build unified song catalog: backend songs + genuine local catalog (ZERO fake MP3 URLs)
  const allSongs = useMemo<UnifiedSongEntry[]>(() => {
    const byId = new Map<string, UnifiedSongEntry>();

    // 1. Genuine Featured Melodies (Web Audio Synth Previews)
    FEATURED_SONGS.forEach((song) => byId.set(song.id, song));

    // 2. Genuine Guitar Song Library (chord-based acoustic preview notes)
    GUITAR_SONG_LIBRARY.forEach((song, idx) => {
      const diff = mapDifficulty(song.difficulty);
      const melodyNotes = [
        { name: 'G3', freq: 196.0, durationMs: 420 },
        { name: 'B3', freq: 246.94, durationMs: 420 },
        { name: 'D4', freq: 293.66, durationMs: 420 },
        { name: 'C4', freq: 261.63, durationMs: 500 },
        { name: 'A3', freq: 220.0, durationMs: 460 },
        { name: 'E4', freq: 329.63, durationMs: 540 },
      ];
      byId.set(song.id, {
        id: song.id,
        title: song.title,
        artist: song.artist,
        instrument: 'guitar',
        instrumentLabel: 'Guitar',
        emoji: '🎸',
        difficultyLabel: diff.label,
        category: inferCategory(undefined, song.title, song.artist),
        stars: diff.stars,
        tempoBpm: song.tempoBpm,
        durationSeconds: 95 + (idx % 4) * 18,
        gradient: ARTWORK_GRADIENTS[(idx + 1) % ARTWORK_GRADIENTS.length],
        audioUrl: null,
        melodyNotes,
      });
    });

    // 3. Genuine Multi-Instrument Repertoire Songs
    (['keyboard', 'guitar', 'violin', 'bansuri'] as InstrumentType[]).forEach((inst) => {
      const list = INSTRUMENT_SONGS[inst] || [];
      list.forEach((song, idx) => {
        const diff = mapDifficulty(song.difficulty);
        const notes = song.melodyNotes.map((n) => ({
          name: n.name,
          freq: n.freq,
          durationMs: n.durationMs,
        }));
        byId.set(song.id, {
          id: song.id,
          title: song.title,
          artist: song.composer,
          instrument: inst,
          instrumentLabel: INSTRUMENT_META[inst].label,
          emoji: INSTRUMENT_META[inst].emoji,
          difficultyLabel: diff.label,
          category: inferCategory(song.description, song.title, song.composer),
          stars: diff.stars,
          tempoBpm: song.tempoBpm,
          durationSeconds: Math.max(45, Math.round((notes.length * 4.5))),
          gradient: ARTWORK_GRADIENTS[(idx + 2) % ARTWORK_GRADIENTS.length],
          audioUrl: null,
          melodyNotes: notes,
        });
      });
    });

    // 4. Merge Backend / Admin-Created Songs (preserves real audioUrl & artworkUrl if uploaded!)
    backendSongs.forEach((s, idx) => {
      const inst: InstrumentType =
        s.instrument === 'guitar' ||
        s.instrument === 'violin' ||
        s.instrument === 'bansuri' ||
        s.instrument === 'keyboard'
          ? s.instrument
          : 'keyboard';
      const existing = byId.get(s.id);
      const diff = mapDifficulty(s.difficulty);
      byId.set(s.id, {
        id: s.id,
        title: s.title,
        artist: s.artist,
        instrument: inst,
        instrumentLabel: INSTRUMENT_META[inst].label,
        emoji: INSTRUMENT_META[inst].emoji,
        difficultyLabel: diff.label,
        category: inferCategory(s.category, s.title, s.artist),
        stars: s.stars ?? existing?.stars ?? diff.stars,
        tempoBpm: s.tempoBpm ?? existing?.tempoBpm ?? 90,
        durationSeconds: s.durationSeconds ?? existing?.durationSeconds ?? 105,
        gradient: existing?.gradient ?? ARTWORK_GRADIENTS[idx % ARTWORK_GRADIENTS.length],
        artworkUrl: s.artworkUrl ?? existing?.artworkUrl ?? null,
        audioUrl: s.audioUrl ?? existing?.audioUrl ?? null,
        melodyNotes:
          s.melodyNotes && s.melodyNotes.length > 0
            ? s.melodyNotes
            : existing?.melodyNotes ?? [],
      });
    });

    return Array.from(byId.values());
  }, [backendSongs]);

  const filteredSongs = useMemo(() => {
    const favSet = new Set(favoriteIds);
    return allSongs.filter((song) => {
      if (selectedInstrument !== 'all' && song.instrument !== selectedInstrument) return false;
      if (selectedDifficulty !== 'All' && song.difficultyLabel !== selectedDifficulty) return false;
      if (selectedCategory !== 'All' && song.category !== selectedCategory) return false;
      if (favoritesOnly && !favSet.has(song.id)) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          song.title.toLowerCase().includes(q) ||
          song.artist.toLowerCase().includes(q) ||
          song.instrumentLabel.toLowerCase().includes(q) ||
          song.category.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [
    allSongs,
    selectedInstrument,
    selectedDifficulty,
    selectedCategory,
    favoritesOnly,
    favoriteIds,
    searchQuery,
  ]);

  // Web Audio Synth Helper for Honest Synth Melody Previews (respects master Volume slider!)
  const playSynthPreviewNote = useCallback(
    (instrument: InstrumentType, freq: number, durationMs: number) => {
      if (typeof window === 'undefined') return;
      if (!synthCtxRef.current) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        const master = ctx.createGain();
        master.gain.value = isMuted ? 0.0001 : volume;
        master.connect(ctx.destination);
        synthCtxRef.current = ctx;
        synthGainRef.current = master;
      }
      const ctx = synthCtxRef.current;
      const master = synthGainRef.current!;
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }

      const now = ctx.currentTime;
      const dur = Math.max(0.18, durationMs / 1000);
      const osc = ctx.createOscillator();
      const overtone = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const env = ctx.createGain();

      osc.type =
        instrument === 'bansuri'
          ? 'sine'
          : instrument === 'violin'
          ? 'sawtooth'
          : instrument === 'guitar'
          ? 'triangle'
          : 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      overtone.type = 'sine';
      overtone.frequency.setValueAtTime(freq * 2, now);
      const overGain = ctx.createGain();
      overGain.gain.value = instrument === 'bansuri' ? 0.14 : 0.24;

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(instrument === 'violin' ? 2200 : 3200, now);

      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(0.36, now + (instrument === 'violin' ? 0.08 : 0.015));
      env.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      osc.connect(filter);
      overtone.connect(overGain);
      overGain.connect(filter);
      filter.connect(env);
      env.connect(master);

      osc.start(now);
      overtone.start(now);
      osc.stop(now + dur + 0.02);
      overtone.stop(now + dur + 0.02);
    },
    [isMuted, volume]
  );

  // Sync volume & speed to both HTML5 <audio> and Web Audio synth gain
  useEffect(() => {
    const effectiveVol = isMuted ? 0 : volume;
    if (htmlAudioRef.current) {
      htmlAudioRef.current.volume = effectiveVol;
      htmlAudioRef.current.playbackRate = playbackSpeed;
      htmlAudioRef.current.loop = isLooping;
    }
    if (synthGainRef.current && synthCtxRef.current) {
      synthGainRef.current.gain.setTargetAtTime(
        Math.max(0.0001, effectiveVol),
        synthCtxRef.current.currentTime,
        0.02
      );
    }
  }, [volume, isMuted, playbackSpeed, isLooping]);

  // Mode detection for the currently loaded song (HONEST AUDIO POLICY)
  const currentAudioMode: 'studio' | 'synth_preview' | 'none' = useMemo(() => {
    if (!currentSong) return 'none';
    if (currentSong.audioUrl && !audioErrorNote) return 'studio';
    if (currentSong.melodyNotes.length > 0) return 'synth_preview';
    return 'none';
  }, [currentSong, audioErrorNote]);

  // HTML5 <audio> playback controller when studio audioUrl exists
  useEffect(() => {
    const audioEl = htmlAudioRef.current;
    if (!audioEl || !currentSong || !currentSong.audioUrl) return;

    audioEl.playbackRate = playbackSpeed;
    audioEl.volume = isMuted ? 0 : volume;
    audioEl.loop = isLooping;

    if (isPlaying) {
      audioEl.play().catch(() => {
        setAudioErrorNote('Studio audio file could not be loaded.');
        setIsPlaying(false);
      });
    } else {
      audioEl.pause();
    }
  }, [currentSong, isPlaying, playbackSpeed, volume, isMuted, isLooping]);

  // Real Web Audio Synth Melody Preview playback loop when no studio audioUrl exists
  useEffect(() => {
    if (!currentSong || !isPlaying || currentAudioMode !== 'synth_preview') return;

    const notes = currentSong.melodyNotes;
    if (!notes.length) return;

    const baseIntervalMs = Math.max(240, Math.round((60 / currentSong.tempoBpm) * 1000 * 0.75));
    const scaledIntervalMs = Math.max(160, Math.round(baseIntervalMs / playbackSpeed));
    const synthTotalSec = Math.max(1, (notes.length * baseIntervalMs) / 1000);
    setTotalSec(synthTotalSec);

    const playStep = () => {
      if (noteIdxRef.current >= notes.length) {
        if (isLooping) {
          noteIdxRef.current = 0;
        } else {
          setIsPlaying(false);
          setCurrentSec(synthTotalSec);
          return;
        }
      }
      const idx = noteIdxRef.current;
      const note = notes[idx];
      playSynthPreviewNote(
        currentSong.instrument,
        note.freq,
        Math.round(note.durationMs / playbackSpeed)
      );
      noteIdxRef.current = idx + 1;
      setCurrentSec(((idx + 1) / notes.length) * synthTotalSec);
    };

    playStep();
    const timer = window.setInterval(playStep, scaledIntervalMs);
    return () => window.clearInterval(timer);
  }, [currentSong, isPlaying, currentAudioMode, playbackSpeed, isLooping, playSynthPreviewNote]);

  // Cleanup synth audio context on unmount
  useEffect(() => {
    return () => {
      if (synthCtxRef.current && synthCtxRef.current.state !== 'closed') {
        synthCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const handleSelectSong = (song: UnifiedSongEntry) => {
    const canPlay = Boolean(song.audioUrl || song.melodyNotes.length > 0);
    if (currentSong?.id === song.id) {
      if (canPlay) {
        setIsPlaying((prev) => {
          const next = !prev;
          if (next) {
            recordSongPlayed({
              id: song.id,
              title: song.title,
              artist: song.artist,
              instrument: song.instrument,
              difficulty: song.difficultyLabel,
              artworkGradient: song.gradient,
              artworkEmoji: song.emoji,
            });
          }
          return next;
        });
      }
      return;
    }

    setAudioErrorNote(null);
    noteIdxRef.current = 0;
    setCurrentSec(0);
    setTotalSec(song.audioUrl ? song.durationSeconds : Math.max(1, song.melodyNotes.length * 0.5));
    setCurrentSong(song);
    setIsPlaying(canPlay);

    if (canPlay) {
      recordSongPlayed({
        id: song.id,
        title: song.title,
        artist: song.artist,
        instrument: song.instrument,
        difficulty: song.difficultyLabel,
        artworkGradient: song.gradient,
        artworkEmoji: song.emoji,
      });
    }
  };

  const handleSeek = (newSeconds: number) => {
    setCurrentSec(newSeconds);
    if (currentAudioMode === 'studio' && htmlAudioRef.current) {
      htmlAudioRef.current.currentTime = newSeconds;
    } else if (currentAudioMode === 'synth_preview' && currentSong && totalSec > 0) {
      const ratio = Math.max(0, Math.min(0.99, newSeconds / totalSec));
      noteIdxRef.current = Math.floor(ratio * currentSong.melodyNotes.length);
    }
  };

  const handleStepTrack = (delta: 1 | -1) => {
    if (!filteredSongs.length) return;
    if (!currentSong) {
      handleSelectSong(filteredSongs[0]);
      return;
    }
    const idx = filteredSongs.findIndex((s) => s.id === currentSong.id);
    const nextIdx = (idx + delta + filteredSongs.length) % filteredSongs.length;
    handleSelectSong(filteredSongs[nextIdx]);
  };

  const handleToggleFavorite = async (e: React.MouseEvent, songId: string) => {
    e.stopPropagation();
    const res = await vibexApiClient.toggleSongFavorite(songId);
    if (res.data) {
      setFavoriteIds(vibexApiClient.getLocalFavoriteSongIds());
    }
  };

  const instrumentPills: Array<{ id: SongInstrumentFilter; label: string; emoji?: string }> = [
    { id: 'all', label: 'All' },
    { id: 'keyboard', label: 'Piano', emoji: '🎹' },
    { id: 'guitar', label: 'Guitar', emoji: '🎸' },
    { id: 'violin', label: 'Violin', emoji: '🎻' },
    { id: 'bansuri', label: 'Bansuri', emoji: '🪈' },
  ];

  const difficultyPills: SongDifficultyFilter[] = ['All', 'Easy', 'Medium', 'Advanced'];
  const categoryPills: SongCategoryFilter[] = [
    'All',
    'Classical',
    'Popular',
    'Kids',
    'Practice',
    'Folk',
  ];

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col gap-4 pb-44 text-white animate-in fade-in duration-300">
      {/* Hidden Real HTML5 Audio Element for Songs with Real Studio Recordings */}
      {currentSong?.audioUrl && (
        <audio
          ref={htmlAudioRef}
          src={currentSong.audioUrl}
          onLoadedMetadata={(e) => {
            const dur = e.currentTarget.duration;
            if (Number.isFinite(dur) && dur > 0) setTotalSec(dur);
          }}
          onTimeUpdate={(e) => {
            setCurrentSec(e.currentTarget.currentTime);
          }}
          onEnded={() => {
            if (!isLooping) setIsPlaying(false);
          }}
          onError={() => {
            setAudioErrorNote('Studio recording URL failed to load.');
            setIsPlaying(false);
          }}
        />
      )}

      {/* 1. Header: "Songs" + Favourites Heart Toggle */}
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight flex items-center gap-2.5">
            <span>🎵</span>
            <span>Songs</span>
            <span className="text-xs font-extrabold px-2.5 py-1 rounded-full bg-white/20 text-white">
              {filteredSongs.length}
            </span>
          </h1>
          <p className="text-xs sm:text-sm text-white/80 mt-0.5">
            Honest interactive song library ·{' '}
            {backendStatus === 'online'
              ? 'Synced with VIBEX catalog'
              : 'Local repertoire loaded'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setFavoritesOnly((prev) => !prev)}
          aria-label="Toggle favorite songs filter"
          className="flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-extrabold transition-all cursor-pointer"
          style={
            favoritesOnly
              ? {
                  background: '#F4607B',
                  color: '#FFFFFF',
                  boxShadow: '0 6px 18px rgba(244, 96, 123, 0.48)',
                }
              : {
                  background: 'rgba(255, 255, 255, 0.2)',
                  color: '#FFFFFF',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                }
          }
        >
          <Heart className={`w-4 h-4 ${favoritesOnly ? 'fill-white' : ''}`} />
          <span>Favourites ({favoriteIds.length})</span>
        </button>
      </div>

      {/* 2. Rounded Creamy-White Search Input */}
      <div
        className="relative flex items-center px-4 py-3 rounded-full shadow-lg"
        style={{
          background: 'rgba(255, 249, 253, 0.96)',
          border: '1px solid rgba(255, 255, 255, 0.9)',
        }}
      >
        <Search className="w-4 h-4 text-[#594EAD] mr-3 shrink-0" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search songs, composers, or genres..."
          className="w-full bg-transparent text-sm font-semibold text-[#2D2654] placeholder-[#7B6FA8] focus:outline-none"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="text-[#7B6FA8] hover:text-[#2D2654] ml-2 cursor-pointer"
            aria-label="Clear search"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* 3. Filter Rows: Instrument | Difficulty | Category */}
      <div className="flex flex-col gap-2.5">
        {/* Instrument Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 pb-0.5">
          {instrumentPills.map((pill) => {
            const isActive = selectedInstrument === pill.id;
            return (
              <button
                key={pill.id}
                type="button"
                onClick={() => setSelectedInstrument(pill.id)}
                className="flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-extrabold transition-all shrink-0 cursor-pointer"
                style={
                  isActive
                    ? {
                        background: '#F4607B',
                        color: '#FFFFFF',
                        boxShadow: '0 6px 16px rgba(244, 96, 123, 0.42)',
                      }
                    : {
                        background: 'rgba(255, 255, 255, 0.18)',
                        color: '#FFFFFF',
                        border: '1px solid rgba(255, 255, 255, 0.26)',
                      }
                }
              >
                {pill.emoji && <span>{pill.emoji}</span>}
                <span>{pill.label}</span>
              </button>
            );
          })}
        </div>

        {/* Difficulty & Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[11px] font-extrabold text-white/75 mr-1">Difficulty:</span>
            {difficultyPills.map((diff) => {
              const isActive = selectedDifficulty === diff;
              return (
                <button
                  key={diff}
                  type="button"
                  onClick={() => setSelectedDifficulty(diff)}
                  className="px-3 py-1 rounded-full text-xs font-extrabold transition-all cursor-pointer"
                  style={
                    isActive
                      ? { background: '#F6D781', color: '#2D2654' }
                      : {
                          background: 'rgba(255, 255, 255, 0.14)',
                          color: 'rgba(255, 255, 255, 0.9)',
                        }
                  }
                >
                  {diff}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[11px] font-extrabold text-white/75 mr-1">Category:</span>
            {categoryPills.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className="px-3 py-1 rounded-full text-xs font-extrabold transition-all cursor-pointer"
                  style={
                    isActive
                      ? { background: '#5A9AD6', color: '#FFFFFF' }
                      : {
                          background: 'rgba(255, 255, 255, 0.14)',
                          color: 'rgba(255, 255, 255, 0.9)',
                        }
                  }
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 4. Bright Creamy-White Rounded Song Cards */}
      <div className="flex flex-col gap-3">
        {filteredSongs.length === 0 ? (
          <div style={CREAM_CARD_STYLE} className="p-8 text-center">
            <p className="text-base font-black text-[#2D2654]">No matching songs found</p>
            <p className="text-xs font-semibold text-[#6A5D9C] mt-1">
              {favoritesOnly
                ? 'You have not favourited any songs matching these filters yet.'
                : 'Try adjusting your search query, instrument, difficulty, or category filter.'}
            </p>
          </div>
        ) : (
          filteredSongs.map((song) => {
            const isCurrent = currentSong?.id === song.id;
            const isSongPlaying = isCurrent && isPlaying;
            const isFav = favoriteIds.includes(song.id);
            const hasStudioAudio = Boolean(song.audioUrl);
            const hasSynthMelody = song.melodyNotes.length > 0;

            return (
              <div
                key={song.id}
                onClick={() => handleSelectSong(song)}
                style={{
                  ...CREAM_CARD_STYLE,
                  border: isCurrent
                    ? '2px solid #F4607B'
                    : '1px solid rgba(255, 255, 255, 0.92)',
                }}
                className="p-3.5 sm:p-4 flex items-center gap-3.5 cursor-pointer transition-all hover:scale-[1.01]"
              >
                {/* 56x56 Rounded-Square Gradient Artwork */}
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shrink-0 shadow-md overflow-hidden"
                  style={{
                    background: song.gradient,
                    border: '2px solid rgba(255, 255, 255, 0.85)',
                  }}
                >
                  {song.artworkUrl ? (
                    <img
                      src={song.artworkUrl}
                      alt={song.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span>{song.emoji}</span>
                  )}
                </div>

                {/* Song Info + Metadata + Stars */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm sm:text-base font-black text-[#2D2654] truncate">
                      {song.title}
                    </h3>
                    {hasStudioAudio ? (
                      <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-[#E9F8EC] text-[#1F6B33] shrink-0">
                        <Disc3 className="w-3 h-3" /> Studio Audio
                      </span>
                    ) : hasSynthMelody ? (
                      <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-[#EFEAF9] text-[#594EAD] shrink-0">
                        <Sparkles className="w-3 h-3" /> Synth Preview
                      </span>
                    ) : (
                      <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-[#FFF4DC] text-[#8A6400] shrink-0">
                        No Audio Yet
                      </span>
                    )}
                  </div>

                  <p className="text-xs font-semibold text-[#6A5D9C] truncate">{song.artist}</p>

                  <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                    <div className="flex items-center gap-0.5" aria-label={`${song.stars} stars`}>
                      {[1, 2, 3].map((s) => (
                        <Star
                          key={s}
                          className="w-3.5 h-3.5"
                          style={{
                            color: '#E6B422',
                            fill: s <= song.stars ? '#F6D781' : 'transparent',
                            opacity: s <= song.stars ? 1 : 0.38,
                          }}
                        />
                      ))}
                    </div>

                    <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-[#F4607B]/15 text-[#C93B58]">
                      {song.instrumentLabel}
                    </span>

                    <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-[#594EAD]/12 text-[#4B3F84]">
                      {song.difficultyLabel}
                    </span>

                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#5A9AD6]/15 text-[#2E6EA8]">
                      {song.category}
                    </span>

                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#6A5D9C]">
                      <Clock className="w-3 h-3" />
                      {formatDuration(song.durationSeconds)}
                    </span>
                  </div>
                </div>

                {/* Persisted Favourite Heart Button */}
                <button
                  type="button"
                  onClick={(e) => handleToggleFavorite(e, song.id)}
                  aria-label={isFav ? `Remove ${song.title} from favourites` : `Add ${song.title} to favourites`}
                  className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-[#F4607B]/10 transition-colors cursor-pointer shrink-0"
                >
                  <Heart
                    className="w-4.5 h-4.5 transition-transform active:scale-125"
                    style={{
                      color: isFav ? '#F4607B' : '#9B8EC4',
                      fill: isFav ? '#F4607B' : 'transparent',
                    }}
                  />
                </button>

                {/* Circular #F4607B Play Button */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSelectSong(song);
                  }}
                  aria-label={isSongPlaying ? `Pause ${song.title}` : `Play ${song.title}`}
                  className="w-11 h-11 rounded-full flex items-center justify-center shrink-0 transition-transform hover:scale-105 cursor-pointer"
                  style={{
                    background: '#F4607B',
                    boxShadow: '0 6px 16px rgba(244, 96, 123, 0.42)',
                  }}
                >
                  {isSongPlaying ? (
                    <Pause className="w-5 h-5 text-white fill-white" />
                  ) : (
                    <Play className="w-5 h-5 text-white fill-white ml-0.5" />
                  )}
                </button>
              </div>
            );
          })
        )}
      </div>

      {/* 5. FULL PERSISTENT HONEST AUDIO PLAYER BAR */}
      {currentSong && (
        <div
          className="fixed left-3 right-3 bottom-20 md:bottom-5 max-w-4xl mx-auto z-40 rounded-[26px] overflow-hidden animate-in slide-in-from-bottom-4 duration-200"
          style={{
            background: 'rgba(43, 33, 94, 0.96)',
            backdropFilter: 'blur(22px)',
            WebkitBackdropFilter: 'blur(22px)',
            border: '1.5px solid rgba(255, 255, 255, 0.28)',
            boxShadow: '0 18px 44px rgba(16, 10, 48, 0.58)',
          }}
        >
          {/* Honest Audio Source Banner */}
          <div
            className="px-4 py-1.5 flex items-center justify-between gap-2 text-[11px] font-bold"
            style={{
              background:
                currentAudioMode === 'studio'
                  ? 'rgba(120, 198, 129, 0.22)'
                  : currentAudioMode === 'synth_preview'
                  ? 'rgba(246, 215, 129, 0.18)'
                  : 'rgba(244, 96, 123, 0.26)',
              color: '#FFF9FD',
            }}
          >
            <div className="flex items-center gap-1.5 truncate">
              <Info className="w-3.5 h-3.5 shrink-0 text-[#F6D781]" />
              <span className="truncate">
                {currentAudioMode === 'studio'
                  ? 'Playing Studio Audio Recording'
                  : currentAudioMode === 'synth_preview'
                  ? 'Synth Melody Preview (No studio recording uploaded)'
                  : 'Audio recording not uploaded yet'}
              </span>
            </div>
            {audioErrorNote && (
              <span className="text-[#F99E85] shrink-0">{audioErrorNote}</span>
            )}
          </div>

          <div className="px-4 py-3 flex flex-col gap-2.5">
            {/* Top Row: Track Info + Transport + Speed/Loop/Fav/Close */}
            <div className="flex items-center gap-3 flex-wrap sm:flex-nowrap">
              {/* Thumbnail */}
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center text-xl shrink-0 overflow-hidden"
                style={{ background: currentSong.gradient }}
              >
                {currentSong.artworkUrl ? (
                  <img
                    src={currentSong.artworkUrl}
                    alt={currentSong.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  currentSong.emoji
                )}
              </div>

              {/* Title & Artist */}
              <div className="flex-1 min-w-[140px]">
                <p className="text-sm font-black text-white truncate">{currentSong.title}</p>
                <p className="text-[11px] text-white/75 truncate">
                  {currentSong.artist} · {currentSong.instrumentLabel} · {currentSong.tempoBpm} BPM
                </p>
              </div>

              {/* Transport: Prev | Play/Pause | Next */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleStepTrack(-1)}
                  aria-label="Previous song"
                  className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer"
                >
                  <SkipBack className="w-4 h-4 text-white fill-white" />
                </button>

                <button
                  type="button"
                  disabled={currentAudioMode === 'none'}
                  onClick={() => setIsPlaying((p) => !p)}
                  aria-label={isPlaying ? 'Pause' : 'Play'}
                  className="w-10 h-10 rounded-full flex items-center justify-center cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                  style={{
                    background: '#F4607B',
                    boxShadow: '0 4px 14px rgba(244, 96, 123, 0.5)',
                  }}
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4 text-white fill-white" />
                  ) : (
                    <Play className="w-4 h-4 text-white fill-white ml-0.5" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => handleStepTrack(1)}
                  aria-label="Next song"
                  className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer"
                >
                  <SkipForward className="w-4 h-4 text-white fill-white" />
                </button>
              </div>

              {/* Speed Pills (0.75x / 1x / 1.25x) + Loop + Fav + Close */}
              <div className="flex items-center gap-1.5 shrink-0">
                {([0.75, 1, 1.25] as const).map((spd) => (
                  <button
                    key={spd}
                    type="button"
                    onClick={() => setPlaybackSpeed(spd)}
                    className="px-2 py-1 rounded-full text-[10px] font-black transition-all cursor-pointer"
                    style={
                      playbackSpeed === spd
                        ? { background: '#F6D781', color: '#2D2654' }
                        : { background: 'rgba(255, 255, 255, 0.14)', color: '#FFFFFF' }
                    }
                  >
                    {spd}x
                  </button>
                ))}

                <button
                  type="button"
                  onClick={() => setIsLooping((l) => !l)}
                  aria-label="Toggle Loop"
                  className="w-8 h-8 rounded-full flex items-center justify-center cursor-pointer"
                  style={{
                    background: isLooping ? '#F4607B' : 'rgba(255, 255, 255, 0.14)',
                  }}
                >
                  <Repeat className="w-3.5 h-3.5 text-white" />
                </button>

                <button
                  type="button"
                  onClick={(e) => handleToggleFavorite(e, currentSong.id)}
                  aria-label="Toggle Favourite"
                  className="w-8 h-8 rounded-full bg-white/14 hover:bg-white/25 flex items-center justify-center cursor-pointer"
                >
                  <Heart
                    className="w-3.5 h-3.5"
                    style={{
                      color: favoriteIds.includes(currentSong.id) ? '#F4607B' : '#FFFFFF',
                      fill: favoriteIds.includes(currentSong.id) ? '#F4607B' : 'transparent',
                    }}
                  />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setCurrentSong(null);
                  }}
                  aria-label="Close player"
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4 text-white/85" />
                </button>
              </div>
            </div>

            {/* Bottom Row: Seek Slider + Volume Slider */}
            <div className="flex flex-col sm:flex-row items-center gap-3">
              {/* Seek Slider */}
              <div className="w-full sm:flex-1 flex items-center gap-2 text-[10px] font-mono text-white/80">
                <span className="min-w-[32px]">{formatDuration(currentSec)}</span>
                <input
                  type="range"
                  min={0}
                  max={Math.max(1, totalSec)}
                  step={0.1}
                  value={Math.min(currentSec, Math.max(1, totalSec))}
                  disabled={currentAudioMode === 'none'}
                  onChange={(e) => handleSeek(Number(e.target.value))}
                  aria-label="Seek song position"
                  className="flex-1 accent-[#F4607B] cursor-pointer disabled:opacity-40"
                />
                <span className="min-w-[32px] text-right">{formatDuration(totalSec)}</span>
              </div>

              {/* Volume Slider */}
              <div className="flex items-center gap-2 w-full sm:w-40 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsMuted((m) => !m)}
                  aria-label={isMuted ? 'Unmute' : 'Mute'}
                  className="text-white/85 hover:text-white cursor-pointer"
                >
                  {isMuted || volume === 0 ? (
                    <VolumeX className="w-4 h-4 text-[#F4607B]" />
                  ) : (
                    <Volume2 className="w-4 h-4" />
                  )}
                </button>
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
                  aria-label="Player volume"
                  className="flex-1 accent-[#F6D781] cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
