/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Heart, Play, Clock } from 'lucide-react';
import { SongRecord } from '../../types/songs';
import { InstrumentType } from '../../types/vibex';
import { formatSongDuration } from './songUiHelpers';
import { SongCoverThumb } from './SongVisualAssets';

interface SongCardProps {
  song: SongRecord;
  activeInstrument: InstrumentType;
  onOpenSong: (song: SongRecord) => void;
  onToggleFavorite: (songId: string) => void;
  progressPct?: number;
}

export const SongCard: React.FC<SongCardProps> = ({
  song,
  activeInstrument,
  onOpenSong,
  onToggleFavorite,
  progressPct,
}) => {
  const displayDurationSec =
    activeInstrument === 'guitar' && !song.hasLicensedRecording && song.guitarDurationSeconds
      ? song.guitarDurationSeconds
      : song.durationSeconds;

  const metaParts = [song.category, song.mood].filter(Boolean);

  return (
    <div
      data-testid={`song-card-${song.slug}`}
      onClick={() => onOpenSong(song)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpenSong(song);
        }
      }}
      className="group relative flex items-center gap-3.5 rounded-[22px] p-3.5 sm:p-4 transition-all duration-200 border bg-white/95 hover:bg-white cursor-pointer border-white/80 shadow-[0_10px_28px_rgba(89,78,173,0.12)] hover:shadow-[0_14px_34px_rgba(89,78,173,0.20)] hover:-translate-y-0.5"
    >
      {/* Left: Song Cover Artwork */}
      <div className="relative shrink-0">
        <SongCoverThumb
          slug={song.slug}
          title={song.title}
          artworkUrl={song.artworkUrl}
          gradient={song.gradient}
          instrument={activeInstrument}
          className="w-16 h-16 sm:w-[70px] sm:h-[70px] rounded-2xl"
        />
      </div>

      {/* Middle: Title, Artist, Small Genre/Mood & Duration */}
      <div className="flex-1 min-w-0">
        <h3 className="font-bold text-[15px] sm:text-base text-[#231B4D] truncate leading-tight">
          {song.title}
        </h3>
        <p className="text-xs sm:text-[13px] font-medium text-[#594EAD]/80 truncate mt-0.5">
          {song.artist}
        </p>

        <div className="flex items-center gap-2.5 flex-wrap mt-1.5 text-[11px] font-semibold text-[#594EAD]/75">
          {metaParts.length > 0 && (
            <span className="px-2 py-0.5 rounded-full bg-[#F3EFFC] text-[#594EAD]">
              {metaParts.join(' · ')}
            </span>
          )}
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {formatSongDuration(displayDurationSec)}
          </span>
        </div>

        {/* Section Progress Bar (if user started this song) */}
        {typeof progressPct === 'number' && progressPct > 0 && (
          <div className="mt-2 flex items-center gap-2">
            <div className="h-1.5 flex-1 rounded-full bg-[#594EAD]/12 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#F4607B] to-[#594EAD]"
                style={{ width: `${Math.min(100, progressPct)}%` }}
              />
            </div>
            <span className="text-[10px] font-bold text-[#594EAD]">{Math.round(progressPct)}%</span>
          </div>
        )}
      </div>

      {/* Right: One Favourite Heart + One Clear Play Button */}
      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          data-testid={`song-favorite-${song.slug}`}
          aria-label={song.isFavorite ? `Remove ${song.title} from favorites` : `Favorite ${song.title}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(song.id);
          }}
          className={`w-9 h-9 rounded-full flex items-center justify-center transition-all border cursor-pointer ${
            song.isFavorite
              ? 'bg-[#F4607B]/15 border-[#F4607B]/40 text-[#F4607B]'
              : 'bg-purple-50 border-purple-200/70 text-[#594EAD]/55 hover:text-[#F4607B]'
          }`}
        >
          <Heart className={`w-4 h-4 ${song.isFavorite ? 'fill-[#F4607B]' : ''}`} />
        </button>

        <button
          type="button"
          data-testid={`song-play-${song.slug}`}
          aria-label={`Play ${song.title}`}
          onClick={(e) => {
            e.stopPropagation();
            onOpenSong(song);
          }}
          className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-gradient-to-br from-[#F4607B] to-[#E13E5E] text-white flex items-center justify-center shadow-[0_6px_16px_rgba(244,96,123,0.40)] group-hover:scale-105 transition-transform cursor-pointer"
        >
          <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-white ml-0.5" />
        </button>
      </div>
    </div>
  );
};
