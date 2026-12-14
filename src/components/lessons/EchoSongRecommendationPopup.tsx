/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Compact floating Echo Recommendation Popup shown after completing a milestone lesson
 * and clicking "Next". Reuses existing Echo character asset & SongCoverThumb without
 * obscuring the interactive Bansuri instrument.
 */

import React from 'react';
import { ArrowRight, Music2, X } from 'lucide-react';
import { LessonSongRecommendation, getRecommendedSongRecord } from '../../services/songs/lessonSongRecommendations';
import { SongCoverThumb } from '../songs/SongVisualAssets';

interface EchoSongRecommendationPopupProps {
  recommendation: LessonSongRecommendation;
  onLearnSong: (songId: string) => void;
  onBackToMap: () => void;
  onClose: () => void;
}

export const EchoSongRecommendationPopup: React.FC<EchoSongRecommendationPopupProps> = ({
  recommendation,
  onLearnSong,
  onBackToMap,
  onClose,
}) => {
  const songRecord = getRecommendedSongRecord(recommendation.songId);
  const title = songRecord?.title || recommendation.songTitle;
  const artist = songRecord?.artist || 'Bansuri Repertoire';

  return (
    <aside
      data-testid="echo-song-recommendation-popup"
      role="dialog"
      aria-label="Echo Song Recommendation"
      className="fixed bottom-3 right-3 left-3 sm:left-auto sm:bottom-5 sm:right-5 z-[85] sm:w-[390px] rounded-3xl bg-gradient-to-br from-[#2B1768] via-[#462B9C] to-[#594EAD] border-2 border-[#F6D781]/85 p-3.5 sm:p-4 text-white shadow-[0_18px_46px_rgba(14,6,44,0.75),0_0_28px_rgba(246,215,129,0.45)] animate-in slide-in-from-bottom-4 fade-in duration-200"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close song recommendation"
        className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
      >
        <X className="w-3.5 h-3.5" />
      </button>

      {/* Echo Character + Speech Bubble */}
      <div className="flex items-start gap-3 pr-6">
        <img
          src="/assets/characters/echo-chibi-celebrating.png"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src = '/assets/characters/echo-portrait.png';
          }}
          alt="Echo"
          data-testid="echo-recommendation-avatar"
          className="w-14 h-14 sm:w-16 sm:h-16 object-contain shrink-0 drop-shadow-[0_6px_14px_rgba(0,0,0,0.45)]"
        />
        <div className="rounded-2xl rounded-tl-sm bg-white/15 border border-white/25 px-3 py-2 text-xs sm:text-[13px] font-bold leading-snug text-white">
          Great job! Now let's put what you've learned into music. Learn this song next!
        </div>
      </div>

      {/* Recommended Song Preview Row */}
      <div className="mt-3 rounded-2xl bg-[#180C44]/80 border border-white/20 p-2.5 flex items-center gap-3">
        <SongCoverThumb
          slug={recommendation.songId}
          title={title}
          artworkUrl={songRecord?.artworkUrl}
          gradient={songRecord?.gradient}
          instrument={recommendation.instrument}
          className="w-12 h-12 rounded-xl shrink-0"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-[#F6D781]">
            <Music2 className="w-3 h-3" />
            <span>Lesson {recommendation.lessonNumber} Milestone Song</span>
          </div>
          <h4 className="text-sm font-black text-white truncate">{title}</h4>
          <p className="text-[11px] font-medium text-purple-200 truncate">{artist}</p>
        </div>
      </div>

      {/* Direct Action Bar */}
      <div className="mt-3 flex items-center gap-2">
        <button
          type="button"
          data-testid="learn-recommended-song-btn"
          onClick={() => onLearnSong(recommendation.songId)}
          className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-2xl bg-gradient-to-r from-[#F4607B] to-[#F6D781] text-[#1E104E] font-black text-xs sm:text-sm shadow-lg hover:brightness-105 cursor-pointer"
        >
          <span>Learn This Song</span>
          <ArrowRight className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={onBackToMap}
          className="px-3 py-2 rounded-2xl bg-white/15 hover:bg-white/25 text-white font-bold text-xs border border-white/20 cursor-pointer"
        >
          Map
        </button>
      </div>
    </aside>
  );
};
