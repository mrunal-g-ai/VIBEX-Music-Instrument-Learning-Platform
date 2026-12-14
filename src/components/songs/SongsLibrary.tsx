/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo } from 'react';
import {
  Search,
  Heart,
  Music2,
  AlertCircle,
  RefreshCw,
} from 'lucide-react';
import { SongRecord } from '../../types/songs';
import { InstrumentType } from '../../types/vibex';
import { SongCard } from './SongCard';
import { InstrumentBadgeIcon } from './SongVisualAssets';
import { INSTRUMENT_UI_META } from './songUiHelpers';

export type SongsCollectionTab = 'all' | 'favorites';

interface SongsLibraryProps {
  songs: SongRecord[];
  activeInstrument: InstrumentType;
  loading: boolean;
  error: string | null;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  collectionTab: SongsCollectionTab;
  onCollectionTabChange: (tab: SongsCollectionTab) => void;
  progressBySongId: Record<string, number>;
  onOpenSong: (song: SongRecord) => void;
  onToggleFavorite: (songId: string) => void;
  onRetryLoad: () => void;
}

export const SongsLibrary: React.FC<SongsLibraryProps> = ({
  songs,
  activeInstrument,
  loading,
  error,
  searchQuery,
  onSearchChange,
  collectionTab,
  onCollectionTabChange,
  progressBySongId,
  onOpenSong,
  onToggleFavorite,
  onRetryLoad,
}) => {
  const instMeta = INSTRUMENT_UI_META[activeInstrument];

  const filteredSongs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return songs.filter((song) => {
      // Show ONLY playable songs compatible with the user's selected instrument
      const supportsActive =
        song.availableInstruments?.includes(activeInstrument) ||
        song.instrument === activeInstrument;
      if (!supportsActive || song.isPlayable === false) return false;

      if (collectionTab === 'favorites' && !song.isFavorite) return false;

      if (q) {
        const haystack = `${song.title} ${song.artist} ${song.category} ${song.mood || ''}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });
  }, [songs, activeInstrument, collectionTab, searchQuery]);

  const isPiano = activeInstrument === 'keyboard';

  return (
    <div className={`min-h-full w-full pb-24 md:pb-10 ${isPiano ? 'bg-[#F4EAF9]' : ''}`}>
      {/* Clean Purple Header Band with Heading, Selected Instrument Badge, and Search */}
      <div
        className={`rounded-b-[28px] md:rounded-3xl px-4 sm:px-6 pt-5 pb-5 text-white shadow-[0_14px_36px_rgba(89,78,173,0.28)] ${
          isPiano
            ? 'bg-gradient-to-br from-[#4B399E] via-[#594EAD] to-[#7D58C8]'
            : 'bg-gradient-to-br from-[#4B399E] via-[#F6D781] to-[#7D58C8]'
        }`}
      >
        <div className="flex items-center gap-3 flex-wrap">
          <img
            src="/assets/brand/vibex-logo.png"
            alt="VIBEX"
            className="w-9 h-9 object-contain drop-shadow"
          />
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-xl sm:text-2xl font-black tracking-tight leading-none">
              {instMeta.label} Songs
            </h1>
            <span
              data-testid="songs-active-instrument-badge"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/18 border border-white/25 text-[11px] font-extrabold"
            >
              <InstrumentBadgeIcon instrument={activeInstrument} className="w-3.5 h-3.5 shrink-0" />
              <span>{instMeta.label}</span>
            </span>
          </div>
        </div>

        {/* Search Input Bar */}
        <div className="relative mt-4">
          <Search className="w-4 h-4 text-[#594EAD]/60 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={`Search ${instMeta.label.toLowerCase()} songs by title, artist or mood...`}
            data-testid="songs-search-input"
            className={`w-full h-11 pl-10 pr-4 rounded-2xl bg-white/95 text-[#231B4D] placeholder:text-[#594EAD]/55 text-sm font-medium shadow-md focus:outline-none focus:ring-2 ${
              isPiano ? 'focus:ring-[#F4607B]/50' : 'focus:ring-[#F6D781]'
            }`}
          />
        </div>
      </div>

      {/* Main Content Container */}
      <div className="px-4 sm:px-6 mt-5 space-y-4">
        {/* Clean Filter Row: All Songs & Favorites */}
        <div className="flex items-center gap-2">
          {(
            [
              { id: 'all', label: 'All Songs', icon: Music2 },
              { id: 'favorites', label: 'Favorites', icon: Heart },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = collectionTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                data-testid={`songs-filter-${tab.id}`}
                onClick={() => onCollectionTabChange(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                  active
                    ? 'bg-[#F6D781] text-[#594EAD] text-white border-[#594EAD] shadow-sm'
                    : 'bg-white/85 text-[#594EAD] border-purple-200 hover:bg-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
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

        {/* Error Banner */}
        {error && (
          <div className="rounded-2xl bg-[#F4607B]/10 border border-[#F4607B]/35 px-4 py-3 flex items-center justify-between gap-3 text-xs sm:text-sm text-[#A6233E]">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
            <button
              type="button"
              onClick={onRetryLoad}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-white text-[#A6233E] font-bold shadow-sm hover:bg-purple-50 shrink-0 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Retry
            </button>
          </div>
        )}

        {/* Songs Responsive Grid */}
        {!loading && filteredSongs.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {filteredSongs.map((song) => (
              <SongCard
                key={song.id}
                song={song}
                activeInstrument={activeInstrument}
                progressPct={progressBySongId[song.id]}
                onOpenSong={onOpenSong}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </div>
        )}

        {/* Clean Empty State */}
        {!loading && filteredSongs.length === 0 && (
          <div className="rounded-[24px] bg-white/90 border border-purple-200/70 p-7 text-center max-w-md mx-auto shadow-sm">
            <h3 className="text-base font-black text-[#231B4D]">
              No matching {instMeta.label} songs found
            </h3>
            <p className="text-xs sm:text-sm text-[#594EAD]/80 mt-1">
              {collectionTab === 'favorites'
                ? 'Tap the heart button on any song card to save your favorites.'
                : 'Try clearing your search query.'}
            </p>
            <button
              type="button"
              onClick={() => {
                onSearchChange('');
                onCollectionTabChange('all');
              }}
              className="mt-4 px-4 py-2 rounded-xl bg-[#F6D781] text-[#594EAD] text-white text-xs font-bold hover:bg-[#493E96] transition-colors cursor-pointer"
            >
              Show All Songs
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
