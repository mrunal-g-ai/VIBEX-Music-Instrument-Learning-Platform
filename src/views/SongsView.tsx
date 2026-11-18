/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { GUITAR_SONG_LIBRARY } from '../data/guitarStructuredCurriculum';
import { INSTRUMENT_SONGS } from '../components/songs/MultiInstrumentSongStudio';
import { VibexAudioEngine } from '../services/audioEngine';
import { InstrumentType } from '../types/vibex';
import {
  Search,
  Heart,
  Play,
  Pause,
  SkipForward,
  Star,
  X,
} from 'lucide-react';

type SongFilter = 'all' | InstrumentType;

interface UnifiedSongEntry {
  id: string;
  title: string;
  artist: string;
  instrument: InstrumentType;
  instrumentLabel: string;
  emoji: string;
  difficultyLabel: 'Easy' | 'Medium' | 'Advanced';
  stars: number; // 1..3
  tempoBpm: number;
  gradient: string;
  melodyNotes: Array<{ name: string; freq: number; durationMs: number }>;
}

const ARTWORK_GRADIENTS = [
  'linear-gradient(135deg, #F4607B 0%, #F99E85 100%)',
  'linear-gradient(135deg, #5A9AD6 0%, #594EAD 100%)',
  'linear-gradient(135deg, #F6D781 0%, #F4607B 100%)',
  'linear-gradient(135deg, #78C681 0%, #5A9AD6 100%)',
  'linear-gradient(135deg, #F99E85 0%, #594EAD 100%)',
];

const GLASS_CARD_STYLE: React.CSSProperties = {
  background: 'rgba(255, 255, 255, 0.15)',
  backdropFilter: 'blur(16px)',
  WebkitBackdropFilter: 'blur(16px)',
  borderRadius: '24px',
  border: '1px solid rgba(255, 255, 255, 0.25)',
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
    stars: 3,
    tempoBpm: 92,
    gradient: ARTWORK_GRADIENTS[0],
    melodyNotes: [
      { name: 'C4', freq: 261.63, durationMs: 380 },
      { name: 'C4', freq: 261.63, durationMs: 380 },
      { name: 'G4', freq: 392.0, durationMs: 380 },
      { name: 'G4', freq: 392.0, durationMs: 380 },
      { name: 'A4', freq: 440.0, durationMs: 380 },
      { name: 'A4', freq: 440.0, durationMs: 380 },
      { name: 'G4', freq: 392.0, durationMs: 620 },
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
    stars: 2,
    tempoBpm: 96,
    gradient: ARTWORK_GRADIENTS[2],
    melodyNotes: [
      { name: 'C4', freq: 261.63, durationMs: 280 },
      { name: 'C4', freq: 261.63, durationMs: 280 },
      { name: 'D4', freq: 293.66, durationMs: 420 },
      { name: 'C4', freq: 261.63, durationMs: 420 },
      { name: 'F4', freq: 349.23, durationMs: 420 },
      { name: 'E4', freq: 329.63, durationMs: 650 },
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
    stars: 3,
    tempoBpm: 84,
    gradient: ARTWORK_GRADIENTS[1],
    melodyNotes: [
      { name: 'E5', freq: 659.25, durationMs: 260 },
      { name: 'D#5', freq: 622.25, durationMs: 260 },
      { name: 'E5', freq: 659.25, durationMs: 260 },
      { name: 'D#5', freq: 622.25, durationMs: 260 },
      { name: 'E5', freq: 659.25, durationMs: 260 },
      { name: 'B4', freq: 493.88, durationMs: 260 },
      { name: 'D5', freq: 587.33, durationMs: 260 },
      { name: 'C5', freq: 523.25, durationMs: 260 },
      { name: 'A4', freq: 440.0, durationMs: 520 },
    ],
  },
  {
    id: 'featured-morning-sunrise',
    title: 'Morning Sunrise',
    artist: 'Bansuri Raga Dawn',
    instrument: 'bansuri',
    instrumentLabel: 'Bansuri',
    emoji: '🪈',
    difficultyLabel: 'Easy',
    stars: 3,
    tempoBpm: 72,
    gradient: ARTWORK_GRADIENTS[3],
    melodyNotes: [
      { name: 'Sa', freq: 261.63, durationMs: 480 },
      { name: 'Re', freq: 293.66, durationMs: 480 },
      { name: 'Ga', freq: 329.63, durationMs: 520 },
      { name: 'Pa', freq: 392.0, durationMs: 520 },
      { name: 'Dha', freq: 440.0, durationMs: 480 },
      { name: 'Sa', freq: 523.25, durationMs: 700 },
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
    stars: 3,
    tempoBpm: 76,
    gradient: ARTWORK_GRADIENTS[4],
    melodyNotes: [
      { name: 'A4', freq: 440.0, durationMs: 360 },
      { name: 'G#4', freq: 415.3, durationMs: 360 },
      { name: 'A4', freq: 440.0, durationMs: 360 },
      { name: 'G#4', freq: 415.3, durationMs: 360 },
      { name: 'A4', freq: 440.0, durationMs: 360 },
      { name: 'E4', freq: 329.63, durationMs: 360 },
      { name: 'A4', freq: 440.0, durationMs: 360 },
      { name: 'D4', freq: 293.66, durationMs: 600 },
    ],
  },
];

const INSTRUMENT_META: Record<InstrumentType, { label: string; emoji: string }> = {
  keyboard: { label: 'Piano', emoji: '🎹' },
  guitar: { label: 'Guitar', emoji: '🎸' },
  violin: { label: 'Violin', emoji: '🎻' },
  bansuri: { label: 'Bansuri', emoji: '🪈' },
};

function mapDifficulty(diff: string): { label: 'Easy' | 'Medium' | 'Advanced'; stars: number } {
  const lower = diff.toLowerCase();
  if (lower.includes('advanced')) return { label: 'Advanced', stars: 3 };
  if (lower.includes('intermediate')) return { label: 'Medium', stars: 3 };
  return { label: 'Easy', stars: 2 };
}

export const SongsView: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedFilter, setSelectedFilter] = useState<SongFilter>('all');
  const [favoritesOnly, setFavoritesOnly] = useState<boolean>(false);
  const [favoriteIds, setFavoriteIds] = useState<Record<string, boolean>>({
    'featured-twinkle': true,
    'featured-fur-elise': true,
  });

  // Mini audio player state
  const [currentSong, setCurrentSong] = useState<UnifiedSongEntry | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playbackProgress, setPlaybackProgress] = useState<number>(0);

  const audioEngine = VibexAudioEngine.getInstance();
  const noteIdxRef = useRef<number>(0);

  // Build unified song list combining featured + all existing Guitar & Multi-Instrument songs
  const allSongs = useMemo<UnifiedSongEntry[]>(() => {
    const existingGuitarSongs: UnifiedSongEntry[] = GUITAR_SONG_LIBRARY.map((song, idx) => {
      const diff = mapDifficulty(song.difficulty);
      return {
        id: song.id,
        title: song.title,
        artist: song.artist,
        instrument: 'guitar',
        instrumentLabel: 'Guitar',
        emoji: '🎸',
        difficultyLabel: diff.label,
        stars: diff.stars,
        tempoBpm: song.tempoBpm,
        gradient: ARTWORK_GRADIENTS[(idx + 1) % ARTWORK_GRADIENTS.length],
        melodyNotes: [
          { name: 'G3', freq: 196.0, durationMs: 420 },
          { name: 'B3', freq: 246.94, durationMs: 420 },
          { name: 'D4', freq: 293.66, durationMs: 420 },
          { name: 'C4', freq: 261.63, durationMs: 520 },
          { name: 'A3', freq: 220.0, durationMs: 460 },
          { name: 'E4', freq: 329.63, durationMs: 560 },
        ],
      };
    });

    const existingMultiSongs: UnifiedSongEntry[] = [];
    (['keyboard', 'guitar', 'violin', 'bansuri'] as InstrumentType[]).forEach((inst) => {
      const list = INSTRUMENT_SONGS[inst] || [];
      list.forEach((song, idx) => {
        const diff = mapDifficulty(song.difficulty);
        existingMultiSongs.push({
          id: song.id,
          title: song.title,
          artist: song.composer,
          instrument: inst,
          instrumentLabel: INSTRUMENT_META[inst].label,
          emoji: INSTRUMENT_META[inst].emoji,
          difficultyLabel: diff.label,
          stars: diff.stars,
          tempoBpm: song.tempoBpm,
          gradient: ARTWORK_GRADIENTS[(idx + 2) % ARTWORK_GRADIENTS.length],
          melodyNotes: song.melodyNotes.map((n) => ({
            name: n.name,
            freq: n.freq,
            durationMs: n.durationMs,
          })),
        });
      });
    });

    return [...FEATURED_SONGS, ...existingGuitarSongs, ...existingMultiSongs];
  }, []);

  const filteredSongs = useMemo(() => {
    return allSongs.filter((song) => {
      if (selectedFilter !== 'all' && song.instrument !== selectedFilter) {
        return false;
      }
      if (favoritesOnly && !favoriteIds[song.id]) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          song.title.toLowerCase().includes(q) ||
          song.artist.toLowerCase().includes(q) ||
          song.instrumentLabel.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [allSongs, selectedFilter, favoritesOnly, favoriteIds, searchQuery]);

  // Real audio melody playback + progress bar update for mini player
  useEffect(() => {
    if (!currentSong || !isPlaying) return;

    const notes = currentSong.melodyNotes;
    if (!notes.length) return;

    const intervalMs = Math.max(260, Math.round((60 / currentSong.tempoBpm) * 1000 * 0.65));

    const playNext = () => {
      const idx = noteIdxRef.current % notes.length;
      const note = notes[idx];
      audioEngine.playInstrumentNote(currentSong.instrument, note.freq, note.durationMs, 0.7);
      noteIdxRef.current = (idx + 1) % notes.length;
      setPlaybackProgress(Math.round(((idx + 1) / notes.length) * 100));
    };

    playNext();
    const timer = window.setInterval(playNext, intervalMs);
    return () => window.clearInterval(timer);
  }, [currentSong, isPlaying, audioEngine]);

  const handlePlaySong = (song: UnifiedSongEntry) => {
    if (currentSong?.id === song.id) {
      setIsPlaying((prev) => !prev);
      return;
    }
    noteIdxRef.current = 0;
    setPlaybackProgress(0);
    setCurrentSong(song);
    setIsPlaying(true);
  };

  const handleNextSong = () => {
    if (!filteredSongs.length) return;
    if (!currentSong) {
      handlePlaySong(filteredSongs[0]);
      return;
    }
    const currIdx = filteredSongs.findIndex((s) => s.id === currentSong.id);
    const nextSong = filteredSongs[(currIdx + 1) % filteredSongs.length];
    handlePlaySong(nextSong);
  };

  const toggleFavorite = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setFavoriteIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filterPills: Array<{ id: SongFilter; label: string; emoji?: string }> = [
    { id: 'all', label: 'All' },
    { id: 'keyboard', label: 'Piano', emoji: '🎹' },
    { id: 'guitar', label: 'Guitar', emoji: '🎸' },
    { id: 'violin', label: 'Violin', emoji: '🎻' },
    { id: 'bansuri', label: 'Bansuri', emoji: '🪈' },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col gap-5 pb-36 text-white animate-in fade-in duration-300">
      {/* 1. Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight flex items-center gap-2.5">
            <span>🎵</span>
            <span>Songs</span>
          </h1>
          <p className="text-xs sm:text-sm text-white/75 mt-0.5">
            Play along with interactive songs across Piano, Guitar, Violin &amp; Bansuri
          </p>
        </div>

        <button
          type="button"
          onClick={() => setFavoritesOnly((prev) => !prev)}
          aria-label="Filter favorite songs"
          className="w-11 h-11 rounded-full flex items-center justify-center transition-all cursor-pointer"
          style={{
            background: favoritesOnly ? '#F4607B' : 'rgba(255, 255, 255, 0.18)',
            border: '1px solid rgba(255, 255, 255, 0.28)',
            boxShadow: favoritesOnly ? '0 6px 18px rgba(244, 96, 123, 0.45)' : 'none',
          }}
          title={favoritesOnly ? 'Showing Favorites' : 'Show Favorites'}
        >
          <Heart
            className={`w-5 h-5 ${favoritesOnly ? 'text-white fill-white' : 'text-white'}`}
          />
        </button>
      </div>

      {/* 2. Rounded Search Bar */}
      <div
        className="relative flex items-center px-4 py-3 rounded-full"
        style={{
          background: 'rgba(255, 255, 255, 0.16)',
          backdropFilter: 'blur(16px)',
          border: '1px solid rgba(255, 255, 255, 0.25)',
        }}
      >
        <Search className="w-4 h-4 text-white/75 mr-3 shrink-0" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search songs..."
          className="w-full bg-transparent text-sm font-medium text-white placeholder-white/65 focus:outline-none"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="text-white/75 hover:text-white ml-2 cursor-pointer"
            aria-label="Clear search"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* 3. Filter Pills: All | Piano | Guitar | Violin | Bansuri */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {filterPills.map((pill) => {
          const isActive = selectedFilter === pill.id;
          return (
            <button
              key={pill.id}
              type="button"
              onClick={() => setSelectedFilter(pill.id)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-bold transition-all shrink-0 cursor-pointer"
              style={
                isActive
                  ? {
                      background: '#F4607B',
                      color: '#FFFFFF',
                      boxShadow: '0 6px 18px rgba(244, 96, 123, 0.42)',
                    }
                  : {
                      background: 'rgba(255, 255, 255, 0.16)',
                      color: 'rgba(255, 255, 255, 0.88)',
                      border: '1px solid rgba(255, 255, 255, 0.22)',
                    }
              }
            >
              {pill.emoji && <span>{pill.emoji}</span>}
              <span>{pill.label}</span>
            </button>
          );
        })}
      </div>

      {/* 4. Song List Items */}
      <div className="flex flex-col gap-3">
        {filteredSongs.length === 0 ? (
          <div style={GLASS_CARD_STYLE} className="p-8 text-center">
            <p className="text-base font-bold text-white">No matching songs found</p>
            <p className="text-xs text-white/70 mt-1">
              Try clearing your search or switching instrument filters.
            </p>
          </div>
        ) : (
          filteredSongs.map((song) => {
            const isCurrent = currentSong?.id === song.id;
            const isSongPlaying = isCurrent && isPlaying;
            const isFav = Boolean(favoriteIds[song.id]);

            return (
              <div
                key={song.id}
                onClick={() => handlePlaySong(song)}
                style={{
                  ...GLASS_CARD_STYLE,
                  border: isCurrent
                    ? '1.5px solid #F4607B'
                    : '1px solid rgba(255, 255, 255, 0.25)',
                }}
                className="p-3.5 sm:p-4 flex items-center gap-4 cursor-pointer transition-all hover:scale-[1.01]"
              >
                {/* 56px Square Gradient Artwork Thumbnail */}
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shrink-0 shadow-md"
                  style={{
                    background: song.gradient,
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                  }}
                >
                  <span>{song.emoji}</span>
                </div>

                {/* Song Title + Difficulty Stars + Metadata */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-base font-extrabold text-white truncate">
                    {song.title}
                  </h3>
                  <div className="flex items-center gap-2 mt-1 flex-wrap">
                    <div className="flex items-center gap-0.5" aria-label={`${song.stars} stars`}>
                      {[1, 2, 3].map((s) => (
                        <Star
                          key={s}
                          className="w-3.5 h-3.5"
                          style={{
                            color: '#F6D781',
                            fill: s <= song.stars ? '#F6D781' : 'transparent',
                            opacity: s <= song.stars ? 1 : 0.4,
                          }}
                        />
                      ))}
                    </div>
                    <span
                      className="px-2 py-0.5 rounded-full text-[10px] font-bold"
                      style={{
                        background: 'rgba(255, 255, 255, 0.18)',
                        color: '#FFFFFF',
                      }}
                    >
                      {song.difficultyLabel}
                    </span>
                    <span className="text-[11px] text-white/70 truncate">
                      {song.instrumentLabel} · {song.tempoBpm} BPM
                    </span>
                  </div>
                </div>

                {/* Favorite Toggle */}
                <button
                  type="button"
                  onClick={(e) => toggleFavorite(e, song.id)}
                  aria-label="Toggle favorite"
                  className="p-2 rounded-full hover:bg-white/10 transition-colors cursor-pointer shrink-0"
                >
                  <Heart
                    className="w-4 h-4"
                    style={{
                      color: isFav ? '#F4607B' : 'rgba(255, 255, 255, 0.6)',
                      fill: isFav ? '#F4607B' : 'transparent',
                    }}
                  />
                </button>

                {/* Right-side Pink Circle Play Button */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePlaySong(song);
                  }}
                  aria-label={isSongPlaying ? `Pause ${song.title}` : `Play ${song.title}`}
                  className="w-11 h-11 rounded-full flex items-center justify-center shrink-0 transition-transform hover:scale-105 cursor-pointer"
                  style={{
                    background: '#F4607B',
                    boxShadow: '0 6px 16px rgba(244, 96, 123, 0.45)',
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

      {/* 5. Mini Audio Player Bar at Bottom (Spotify-style) */}
      {currentSong && (
        <div
          className="fixed left-4 right-4 bottom-20 md:bottom-6 max-w-3xl mx-auto z-40 overflow-hidden animate-in slide-in-from-bottom-4 duration-200"
          style={{
            background: 'rgba(65, 52, 138, 0.92)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            borderRadius: '22px',
            border: '1px solid rgba(255, 255, 255, 0.28)',
            boxShadow: '0 14px 36px rgba(18, 12, 54, 0.5)',
          }}
        >
          <div className="px-4 py-3 flex items-center gap-3">
            {/* Thumbnail */}
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center text-xl shrink-0"
              style={{ background: currentSong.gradient }}
            >
              {currentSong.emoji}
            </div>

            {/* Song Title & Artist */}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-extrabold text-white truncate">
                {currentSong.title}
              </p>
              <p className="text-[11px] text-white/75 truncate">
                {currentSong.artist} · {currentSong.tempoBpm} BPM
              </p>
            </div>

            {/* Play / Pause Button */}
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? 'Pause' : 'Play'}
              className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 cursor-pointer"
              style={{
                background: '#F4607B',
                boxShadow: '0 4px 12px rgba(244, 96, 123, 0.5)',
              }}
            >
              {isPlaying ? (
                <Pause className="w-4 h-4 text-white fill-white" />
              ) : (
                <Play className="w-4 h-4 text-white fill-white ml-0.5" />
              )}
            </button>

            {/* Next Track Button */}
            <button
              type="button"
              onClick={handleNextSong}
              aria-label="Next song"
              className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 hover:bg-white/15 transition-colors cursor-pointer"
              style={{ background: 'rgba(255, 255, 255, 0.14)' }}
            >
              <SkipForward className="w-4 h-4 text-white fill-white" />
            </button>

            {/* Dismiss Mini Player */}
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setCurrentSong(null);
              }}
              aria-label="Close player"
              className="p-1.5 text-white/70 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Mini Progress Bar */}
          <div className="w-full h-1.5 bg-white/15">
            <div
              className="h-full transition-all duration-300"
              style={{
                width: `${playbackProgress}%`,
                background: 'linear-gradient(90deg, #F4607B 0%, #F6D781 100%)',
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};
