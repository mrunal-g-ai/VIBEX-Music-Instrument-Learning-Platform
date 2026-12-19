/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Heart, Play } from 'lucide-react';
import { SongRecord } from '../../types/songs';
import { InstrumentType } from '../../types/vibex';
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
}) => {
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
      className="group relative flex items-center gap-3.5 rounded-[22px] p-3.5 sm:p-4 transition-all duration-200 border bg-white/95 hover:bg-white cursor-pointer border-[#594EAD]/13 shadow-[0_8px_22px_rgba(89,78,173,0.09)] hover:shadow-[0_12px_28px_rgba(89,78,173,0.14)] hover:-translate-y-0.5"
    >
      {/* 1. Song Artwork / Thumbnail */}
      <div className="relative shrink-0">
        <SongCoverThumb
          slug={song.slug}
          title={song.title}
          artworkUrl={song.artworkUrl}
          gradient={song.gradient}
          instrument={activeInstrument}
          className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl"
        />
      </div>

      {/* 2 & 3. Song Title + Artist Name Only */}
      <div className="flex-1 min-w-0">
        <h3 className="font-bold text-[15px] sm:text-base text-[#594EAD] truncate leading-snug">
          {song.title}
        </h3>
        <p className="text-xs sm:text-[13px] font-medium text-[#6B6396] truncate mt-0.5">
          {song.artist}
        </p>
      </div>

      {/* 4 & 5. Favourite Button + Play Button */}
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
              ? 'bg-[#F4607B]/14 border-[#F4607B]/45 text-[#F4607B]'
              : 'bg-[#F5F2FC] border-[#594EAD]/15 text-[#6B6396] hover:text-[#F4607B]'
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
          className="w-10 h-10 sm:w-11 sm:h-11 rounded-full text-white flex items-center justify-center shadow-[0_6px_16px_rgba(244,96,123,0.34)] group-hover:scale-105 transition-transform cursor-pointer"
          style={{
            background: 'linear-gradient(135deg, #F4607B 0%, #F99E85 100%)',
          }}
        >
          <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-white ml-0.5" />
        </button>
      </div>
    </div>
  );
};
