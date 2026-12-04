/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo } from 'react';
import {
  Search,
  Heart,
  Sparkles,
  History,
  Music2,
  AlertCircle,
  RefreshCw,
  SlidersHorizontal,
} from 'lucide-react';
import { SongRecord } from '../../types/songs';
import { InstrumentType } from '../../types/vibex';
import { SongCard } from './SongCard';
import { INSTRUMENT_UI_META, normalizeSongDifficulty } from './songUiHelpers';

export type SongsCollectionTab = 'all' | 'featured' | 'recent' | 'favorites';

interface SongsLibraryProps {
  songs: SongRecord[];
  recentSongIds: string[];
  loading: boolean;
  error: string | null;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedInstrument: InstrumentType | 'all';
  onSelectInstrument: (inst: InstrumentType | 'all') => void;
  selectedDifficulty: 'All' | 'Beginner' | 'Intermediate' | 'Advanced';
  onSelectDifficulty: (diff: 'All' | 'Beginner' | 'Intermediate' | 'Advanced') => void;
  collectionTab: SongsCollectionTab;
  onCollectionTabChange: (tab: SongsCollectionTab) => void;
  progressBySongId: Record<string, number>;
  onOpenSong: (song: SongRecord, preferredInstrument?: InstrumentType) => void;
  onQuickPlay: (song: SongRecord, preferredInstrument: InstrumentType) => void;
  onToggleFavorite: (songId: string) => void;
  onRetryLoad: () => void;
}

const INSTRUMENT_FILTERS: Array<{ id: InstrumentType | 'all'; label: string; emoji: string }> = [
  { id: 'all', label: 'All', emoji: '🎶' },
  { id: 'keyboard', label: 'Piano', emoji: '🎹' },
  { id: 'guitar', label: 'Guitar', emoji: '🎸' },
  { id: 'violin', label: 'Violin', emoji: '🎻' },
  { id: 'bansuri', label: 'Bansuri', emoji: '🪈' },
];

const DIFFICULTY_FILTERS: Array<'All' | 'Beginner' | 'Intermediate' | 'Advanced'> = [
  'All',
  'Beginner',
  'Intermediate',
  'Advanced',
];

export const SongsLibrary: React.FC<SongsLibraryProps> = ({
  songs,
  recentSongIds,
  loading,
  error,
  searchQuery,
  onSearchChange,
  selectedInstrument,
  onSelectInstrument,
  selectedDifficulty,
  onSelectDifficulty,
  collectionTab,
  onCollectionTabChange,
  progressBySongId,
  onOpenSong,
  onQuickPlay,
  onToggleFavorite,
  onRetryLoad,
}) => {
  const filteredSongs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return songs.filter((song) => {
      // Tab collection filter
      if (collectionTab === 'featured' && !song.featured) return false;
      if (collectionTab === 'favorites' && !song.isFavorite) return false;
      if (collectionTab === 'recent' && !recentSongIds.includes(song.id)) return false;

      // Instrument filter checks primary + multi-instrument arrangements
      if (selectedInstrument !== 'all') {
        const supports = song.availableInstruments?.includes(selectedInstrument) || song.instrument === selectedInstrument;
        if (!supports) return false;
      }

      // Difficulty filter
      if (selectedDifficulty !== 'All') {
        if (normalizeSongDifficulty(song.difficulty) !== selectedDifficulty) return false;
      }

      // Search by title, artist, mood, or category
      if (q) {
        const haystack = `${song.title} ${song.artist} ${song.category} ${song.mood}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });
  }, [songs, recentSongIds, collectionTab, selectedInstrument, selectedDifficulty, searchQuery]);

  const orderedSongs = useMemo(() => {
    if (collectionTab !== 'recent') return filteredSongs;
    const rank = new Map(recentSongIds.map((id, idx) => [id, idx]));
    return [...filteredSongs].sort((a, b) => (rank.get(a.id) ?? 999) - (rank.get(b.id) ?? 999));
  }, [filteredSongs, collectionTab, recentSongIds]);

  const featuredBannerSong = useMemo(
    () => songs.find((s) => s.slug === 'song_tum_hi_ho') || songs.find((s) => s.featured) || songs[0],
    [songs]
  );

  return (
    <div className="min-h-full w-full pb-28 md:pb-10">
      {/* Top Immersive Purple Header Band matching VIBEX Reference */}
      <div className="relative overflow-hidden rounded-b-[32px] md:rounded-3xl bg-gradient-to-br from-[#4B399E] via-[#594EAD] to-[#8C64D8] px-4 sm:px-6 pt-5 pb-6 text-white shadow-[0_14px_36px_rgba(89,78,173,0.30)]">
        {/* Soft decorative clouds/notes */}
        <div className="pointer-events-none absolute -top-10 -right-10 w-44 h-44 rounded-full bg-[#F4607B]/25 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-12 left-6 w-40 h-40 rounded-full bg-[#5A9AD6]/25 blur-2xl" />

        <div className="relative z-10 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <img
              src="/assets/brand/vibex-logo.png"
              alt="VIBEX"
              className="w-10 h-10 object-contain drop-shadow"
            />
            <div>
              <h1 className="text-xl sm:text-2xl font-black tracking-tight leading-none">
                Songs Library
              </h1>
              <p className="text-xs sm:text-sm text-white/80 font-medium mt-1">
                Learn real songs across Piano, Guitar, Violin &amp; Bansuri
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              onCollectionTabChange(collectionTab === 'favorites' ? 'all' : 'favorites')
            }
            aria-label="Toggle favorites filter"
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all border ${
              collectionTab === 'favorites'
                ? 'bg-[#F4607B] border-white/50 text-white shadow-lg'
                : 'bg-white/15 border-white/25 text-white hover:bg-white/25'
            }`}
          >
            <Heart className={`w-5 h-5 ${collectionTab === 'favorites' ? 'fill-white' : ''}`} />
          </button>
        </div>

        {/* Search Input Bar */}
        <div className="relative z-10 mt-4">
          <Search className="w-4 h-4 text-[#594EAD]/60 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search songs by title, artist, mood or genre..."
            data-testid="songs-search-input"
            className="w-full h-11 pl-10 pr-4 rounded-2xl bg-white/95 text-[#231B4D] placeholder:text-[#594EAD]/55 text-sm font-medium shadow-md focus:outline-none focus:ring-2 focus:ring-[#F6D781]"
          />
        </div>

        {/* Instrument Filter Pills matching reference screenshot #4 */}
        <div className="relative z-10 mt-3.5 flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {INSTRUMENT_FILTERS.map((inst) => {
            const active = selectedInstrument === inst.id;
            return (
              <button
                key={inst.id}
                type="button"
                data-testid={`filter-instrument-${inst.id}`}
                onClick={() => onSelectInstrument(inst.id)}
                className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] font-bold transition-all ${
                  active
                    ? 'bg-gradient-to-r from-[#F99E85] to-[#F4607B] text-white shadow-md scale-[1.02]'
                    : 'bg-white/18 text-white/90 hover:bg-white/28 border border-white/20'
                }`}
              >
                <span>{inst.emoji}</span>
                <span>{inst.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content Container */}
      <div className="px-4 sm:px-6 mt-5 space-y-5">
        {/* Featured Quick-Launch Spotlight Card (Multi-Instrument Hero) */}
        {featuredBannerSong && !searchQuery && collectionTab === 'all' && (
          <div className="rounded-[24px] p-4 sm:p-5 bg-gradient-to-r from-[#594EAD] via-[#6D56C1] to-[#F4607B] text-white shadow-[0_14px_34px_rgba(89,78,173,0.22)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5 min-w-0">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/20 text-[11px] font-extrabold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-[#F6D781]" />
                <span>Featured Multi-Instrument Song</span>
              </div>
              <h2 className="text-lg sm:text-xl font-black truncate">{featuredBannerSong.title}</h2>
              <p className="text-xs sm:text-sm text-white/85 line-clamp-1">
                {featuredBannerSong.artist} · Full Piano, Guitar, Violin &amp; Bansuri sections
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0 flex-wrap">
              {(['guitar', 'keyboard', 'violin', 'bansuri'] as InstrumentType[]).map((inst) => {
                const meta = INSTRUMENT_UI_META[inst];
                return (
                  <button
                    key={inst}
                    type="button"
                    onClick={() => onQuickPlay(featuredBannerSong, inst)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/95 hover:bg-white text-[#231B4D] text-xs font-extrabold shadow-md hover:scale-105 transition-transform"
                  >
                    <span>{meta.emoji}</span>
                    <span>{meta.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Collection Tabs & Difficulty Filter Row */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {(
              [
                { id: 'all', label: 'All Songs', icon: Music2 },
                { id: 'featured', label: 'Featured', icon: Sparkles },
                { id: 'recent', label: 'Recently Played', icon: History },
                { id: 'favorites', label: 'Favorites', icon: Heart },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const active = collectionTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onCollectionTabChange(tab.id)}
                  className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                    active
                      ? 'bg-[#594EAD] text-white border-[#594EAD] shadow-sm'
                      : 'bg-white/80 text-[#594EAD] border-purple-200 hover:bg-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#594EAD]/70 shrink-0 mr-1" />
            {DIFFICULTY_FILTERS.map((diff) => {
              const active = selectedDifficulty === diff;
              return (
                <button
                  key={diff}
                  type="button"
                  onClick={() => onSelectDifficulty(diff)}
                  className={`shrink-0 px-2.5 py-1 rounded-lg text-xs font-bold border transition-all ${
                    active
                      ? 'bg-[#F4607B] text-white border-[#F4607B]'
                      : 'bg-white/80 text-[#594EAD]/80 border-purple-200/80 hover:bg-white'
                  }`}
                >
                  {diff}
                </button>
              );
            })}
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="h-24 rounded-[22px] bg-white/75 animate-pulse border border-white/80 p-4 flex items-center gap-4"
              >
                <div className="w-16 h-16 rounded-2xl bg-purple-200/60" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-2/3 rounded bg-purple-200/60" />
                  <div className="h-3 w-1/2 rounded bg-purple-100/80" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error Banner (non-blocking if fallback songs are present) */}
        {error && (
          <div className="rounded-2xl bg-[#F4607B]/10 border border-[#F4607B]/35 px-4 py-3 flex items-center justify-between gap-3 text-xs sm:text-sm text-[#A6233E]">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
            <button
              type="button"
              onClick={onRetryLoad}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-white text-[#A6233E] font-bold shadow-sm hover:bg-purple-50 shrink-0"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Retry
            </button>
          </div>
        )}

        {/* Songs Responsive Grid: Single list on mobile portrait, 2 columns on tablet/laptop */}
        {!loading && orderedSongs.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {orderedSongs.map((song) => (
              <SongCard
                key={song.id}
                song={song}
                selectedInstrumentFilter={selectedInstrument}
                progressPct={progressBySongId[song.id]}
                onOpenSong={onOpenSong}
                onQuickPlay={onQuickPlay}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </div>
        )}

        {/* Honest Empty State */}
        {!loading && orderedSongs.length === 0 && (
          <div className="rounded-[26px] bg-white/90 border border-purple-200/70 p-8 text-center max-w-md mx-auto shadow-sm">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-[#594EAD]/10 text-[#594EAD] flex items-center justify-center mb-3">
              <Music2 className="w-7 h-7" />
            </div>
            <h3 className="text-base font-black text-[#231B4D]">No matching songs found</h3>
            <p className="text-xs sm:text-sm text-[#594EAD]/80 mt-1">
              {collectionTab === 'recent'
                ? 'Start learning any song to see your recently practiced tracks here.'
                : collectionTab === 'favorites'
                ? 'Tap the heart button on any song card to save your favorites.'
                : 'Try clearing your search query or switching instrument/difficulty filters.'}
            </p>
            <button
              type="button"
              onClick={() => {
                onSearchChange('');
                onSelectInstrument('all');
                onSelectDifficulty('All');
                onCollectionTabChange('all');
              }}
              className="mt-4 px-4 py-2 rounded-xl bg-[#594EAD] text-white text-xs font-bold hover:bg-[#493E96] transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
