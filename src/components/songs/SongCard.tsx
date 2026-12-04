/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Heart, Lock, Play, Sparkles, Clock } from 'lucide-react';
import { SongRecord } from '../../types/songs';
import { InstrumentType } from '../../types/vibex';
import {
  INSTRUMENT_UI_META,
  formatSongDuration,
  getDifficultyBadgeStyle,
  getInstrumentAvailableList,
  getSongGradient,
} from './songUiHelpers';

interface SongCardProps {
  song: SongRecord;
  selectedInstrumentFilter?: InstrumentType | 'all';
  onOpenSong: (song: SongRecord, preferredInstrument?: InstrumentType) => void;
  onQuickPlay?: (song: SongRecord, preferredInstrument: InstrumentType) => void;
  onToggleFavorite: (songId: string) => void;
  progressPct?: number;
}

export const SongCard: React.FC<SongCardProps> = ({
  song,
  selectedInstrumentFilter = 'all',
  onOpenSong,
  onQuickPlay,
  onToggleFavorite,
  progressPct,
}) => {
  const diffStyle = getDifficultyBadgeStyle(song.difficulty);
  const available = getInstrumentAvailableList(song);
  const preferredInst: InstrumentType =
    selectedInstrumentFilter !== 'all' && available.includes(selectedInstrumentFilter)
      ? selectedInstrumentFilter
      : song.instrument;

  const isPlayable = song.isPlayable !== false;

  return (
    <div
      data-testid={`song-card-${song.slug}`}
      onClick={() => isPlayable && onOpenSong(song, preferredInst)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if ((e.key === 'Enter' || e.key === ' ') && isPlayable) {
          e.preventDefault();
          onOpenSong(song, preferredInst);
        }
      }}
      className={`group relative flex items-center gap-3.5 rounded-[22px] p-3.5 sm:p-4 transition-all duration-200 border ${
        isPlayable
          ? 'bg-white/95 hover:bg-white cursor-pointer border-white/80 shadow-[0_10px_28px_rgba(89,78,173,0.12)] hover:shadow-[0_14px_34px_rgba(89,78,173,0.20)] hover:-translate-y-0.5'
          : 'bg-white/60 cursor-not-allowed border-purple-200/50 opacity-75'
      }`}
    >
      {/* Song Artwork Thumbnail */}
      <div
        className="relative shrink-0 w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-2xl flex items-center justify-center overflow-hidden shadow-md"
        style={{ background: song.gradient || getSongGradient(song.slug, preferredInst) }}
      >
        {song.artworkUrl ? (
          <img
            src={song.artworkUrl}
            alt={song.title}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-white drop-shadow">
            <span className="text-2xl sm:text-[28px] leading-none">{song.emoji || '🎵'}</span>
          </div>
        )}

        {song.featured && (
          <span
            title="Featured Song"
            className="absolute top-1 left-1 px-1.5 py-0.5 rounded-full bg-[#F6D781] text-[#594EAD] text-[9px] font-black uppercase tracking-wider flex items-center gap-0.5 shadow"
          >
            <Sparkles className="w-2.5 h-2.5" />
          </span>
        )}
      </div>

      {/* Song Meta */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <h3 className="font-bold text-[15px] sm:text-base text-[#231B4D] truncate leading-tight">
            {song.title}
          </h3>
          <span
            className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold border ${diffStyle.bg} ${diffStyle.text}`}
          >
            {diffStyle.label}
          </span>
        </div>

        <p className="text-xs sm:text-[13px] font-medium text-[#594EAD]/80 truncate mt-0.5">
          {song.artist} · {song.category}
          {song.mood ? ` · ${song.mood}` : ''}
        </p>

        {/* Supported Instrument Pills + Duration */}
        <div className="flex items-center gap-1.5 flex-wrap mt-2">
          {available.map((inst) => {
            const meta = INSTRUMENT_UI_META[inst];
            return (
              <span
                key={inst}
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border ${meta.badgeClass}`}
              >
                <span>{meta.emoji}</span>
                <span>{meta.shortLabel}</span>
              </span>
            );
          })}
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#594EAD]/70 ml-1">
            <Clock className="w-3 h-3" />
            {formatSongDuration(song.durationSeconds)}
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

      {/* Action Buttons: Favorite + Launch */}
      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          aria-label={song.isFavorite ? `Remove ${song.title} from favorites` : `Favorite ${song.title}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(song.id);
          }}
          className={`w-9 h-9 rounded-full flex items-center justify-center transition-all border ${
            song.isFavorite
              ? 'bg-[#F4607B]/15 border-[#F4607B]/40 text-[#F4607B]'
              : 'bg-purple-50 border-purple-200/70 text-[#594EAD]/50 hover:text-[#F4607B]'
          }`}
        >
          <Heart className={`w-4 h-4 ${song.isFavorite ? 'fill-[#F4607B]' : ''}`} />
        </button>

        {isPlayable ? (
          <button
            type="button"
            aria-label={`Play ${song.title}`}
            onClick={(e) => {
              e.stopPropagation();
              if (onQuickPlay) {
                onQuickPlay(song, preferredInst);
              } else {
                onOpenSong(song, preferredInst);
              }
            }}
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-gradient-to-br from-[#F4607B] to-[#E13E5E] text-white flex items-center justify-center shadow-[0_6px_16px_rgba(244,96,123,0.40)] group-hover:scale-105 transition-transform"
          >
            <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-white ml-0.5" />
          </button>
        ) : (
          <span
            title="Arrangement or licensed recording pending"
            className="w-10 h-10 rounded-full bg-purple-100 text-[#594EAD]/50 flex items-center justify-center"
          >
            <Lock className="w-4 h-4" />
          </span>
        )}
      </div>
    </div>
  );
};
