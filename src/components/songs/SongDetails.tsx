/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {
  ArrowLeft,
  Clock,
  Heart,
  Info,
  Layers,
  Music,
  Play,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { InstrumentType } from '../../types/vibex';
import { SongArrangement, SongLearningMode, SongRecord } from '../../types/songs';
import { OfficialMentorSprite } from '../common/OfficialMentorSprite';
import {
  INSTRUMENT_UI_META,
  formatSongDuration,
  getDifficultyBadgeStyle,
  getSongGradient,
} from './songUiHelpers';

interface SongDetailsProps {
  song: SongRecord;
  activeInstrument: InstrumentType;
  selectedMode: SongLearningMode;
  loadingDetail: boolean;
  onSelectMode: (mode: SongLearningMode) => void;
  onBack: () => void;
  onToggleFavorite: (songId: string) => void;
  onLaunchLearning: (mode: SongLearningMode) => void;
}

const MODE_OPTIONS: Array<{
  id: SongLearningMode;
  label: string;
  subtitle: string;
  badge: string;
}> = [
  {
    id: 'learn',
    label: 'Learn Mode',
    subtitle: 'Slow tempo, step-by-step section breakdown & mentor cues',
    badge: 'Guided',
  },
  {
    id: 'practice',
    label: 'Practice Mode',
    subtitle: 'Loop hard phrases, tune speed & get live mic pitch/timing accuracy',
    badge: 'Feedback',
  },
  {
    id: 'performance',
    label: 'Performance Mode',
    subtitle: 'Full synchronized play-along at target tempo with scored summary',
    badge: 'Stage',
  },
];

export const SongDetails: React.FC<SongDetailsProps> = ({
  song,
  activeInstrument,
  selectedMode,
  loadingDetail,
  onSelectMode,
  onBack,
  onToggleFavorite,
  onLaunchLearning,
}) => {
  const diffStyle = getDifficultyBadgeStyle(song.difficulty);
  const instMeta = INSTRUMENT_UI_META[activeInstrument];
  const activeArr: SongArrangement | undefined = song.arrangements?.[activeInstrument];
  const hasRealAudioFile = Boolean(song.hasLicensedRecording && song.audioUrl);

  return (
    <div className="min-h-full w-full pb-28 md:pb-12 px-4 sm:px-6 pt-4 max-w-6xl mx-auto space-y-6">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          data-testid="song-details-back"
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white/90 hover:bg-white text-[#231B4D] text-xs sm:text-sm font-bold shadow-sm border border-purple-200/70 transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Songs Library</span>
        </button>

        <button
          type="button"
          onClick={() => onToggleFavorite(song.id)}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-bold border shadow-sm transition-all ${
            song.isFavorite
              ? 'bg-[#F4607B] text-white border-[#F4607B]'
              : 'bg-white/90 text-[#594EAD] border-purple-200/70 hover:bg-white'
          }`}
        >
          <Heart className={`w-4 h-4 ${song.isFavorite ? 'fill-white' : ''}`} />
          <span>{song.isFavorite ? 'Saved' : 'Save Song'}</span>
        </button>
      </div>

      {/* Hero Card */}
      <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#3C2D84] via-[#594EAD] to-[#7D57C8] p-5 sm:p-7 text-white shadow-[0_18px_44px_rgba(89,78,173,0.28)]">
        <div className="flex flex-col md:flex-row md:items-center gap-5 sm:gap-7">
          {/* Artwork */}
          <div
            className="w-24 h-24 sm:w-32 sm:h-32 shrink-0 rounded-3xl flex items-center justify-center shadow-xl overflow-hidden border border-white/25"
            style={{ background: song.gradient || getSongGradient(song.slug, activeInstrument) }}
          >
            {song.artworkUrl ? (
              <img src={song.artworkUrl} alt={song.title} className="w-full h-full object-cover" />
            ) : (
              <span className="text-5xl">{song.emoji || instMeta.emoji}</span>
            )}
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0 space-y-2.5">
            <div className="flex items-center gap-2 flex-wrap">
              <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${diffStyle.bg} ${diffStyle.text}`}>
                {diffStyle.label}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-white/18 text-white text-[11px] font-bold">
                {song.category}
              </span>
              {song.mood && (
                <span className="px-2.5 py-0.5 rounded-full bg-[#F6D781]/25 text-[#F6D781] text-[11px] font-bold">
                  {song.mood}
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
              {song.title}
            </h1>
            <p className="text-sm sm:text-base text-white/85 font-semibold">
              by {song.artist} · Key of {activeArr?.musical_key || song.musicalKey || 'C Major'}
            </p>
            {song.description && (
              <p className="text-xs sm:text-sm text-white/75 max-w-2xl leading-relaxed">
                {song.description}
              </p>
            )}

            <div className="flex items-center gap-4 pt-1 flex-wrap text-xs sm:text-sm font-bold text-white/90">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#F6D781]" />
                {formatSongDuration(song.durationSeconds)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Music className="w-4 h-4 text-[#78C681]" />
                {activeArr?.tempo_bpm || song.bpm || 90} BPM
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-[#F99E85]" />
                {activeArr?.sections?.length || 0} Song Sections
              </span>
            </div>
          </div>

          {/* Primary Launch Button + Mentor */}
          <div className="flex md:flex-col items-center md:items-end justify-between gap-3 shrink-0">
            <div className="flex items-center gap-2 bg-white/12 px-3 py-2 rounded-2xl border border-white/15">
              <OfficialMentorSprite
                mentor={instMeta.mentor}
                variant="portrait"
                expression="encouraging"
                size={40}
                shape="circle"
              />
              <div className="text-left">
                <div className="text-[10px] uppercase tracking-wider text-white/70 font-bold">
                  AI Coach
                </div>
                <div className="text-xs font-black">{instMeta.mentorName}</div>
              </div>
            </div>

            <button
              type="button"
              data-testid="start-song-learning-btn"
              onClick={() => onLaunchLearning(selectedMode)}
              disabled={loadingDetail && !activeArr}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-gradient-to-r from-[#F4607B] via-[#F0516E] to-[#F99E85] text-white font-black text-sm shadow-[0_10px_28px_rgba(244,96,123,0.45)] hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-60 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>Start {instMeta.label} {MODE_OPTIONS.find((m) => m.id === selectedMode)?.label.split(' ')[0]}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Honest Audio Asset Notice */}
      <div className="rounded-2xl bg-white/85 border border-purple-200/80 px-4 py-3 flex items-start gap-2.5 text-xs text-[#3C2D84]">
        <Info className="w-4 h-4 text-[#594EAD] shrink-0 mt-0.5" />
        <div>
          <span className="font-bold">
            {hasRealAudioFile ? 'Licensed Recording Active:' : 'Interactive Multi-Instrument Arrangement Audio:'}
          </span>{' '}
          {hasRealAudioFile
            ? 'Synced studio audio track loaded for play-along.'
            : `Plays authentic synchronized ${instMeta.label} synthesis directly from verified note timings (${activeArr?.notes?.length || 0} notes). Original commercial master recording requires a licensed audio asset.`}
        </div>
      </div>

      {/* Learning Mode Selector */}
      <div className="space-y-3">
        <h3 className="text-sm sm:text-base font-black text-[#231B4D]">
          Select Learning Mode
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {MODE_OPTIONS.map((mode) => {
            const active = selectedMode === mode.id;
            return (
              <button
                key={mode.id}
                type="button"
                data-testid={`select-mode-${mode.id}`}
                onClick={() => onSelectMode(mode.id)}
                className={`text-left rounded-2xl p-4 border transition-all ${
                  active
                    ? 'bg-gradient-to-br from-[#594EAD] to-[#6F59C9] text-white border-[#594EAD] shadow-md'
                    : 'bg-white/95 text-[#231B4D] border-purple-200/80 hover:border-[#594EAD]/50'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-black text-sm">{mode.label}</span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      active ? 'bg-white/20 text-white' : 'bg-[#594EAD]/10 text-[#594EAD]'
                    }`}
                  >
                    {mode.badge}
                  </span>
                </div>
                <p className={`text-xs mt-1.5 leading-snug ${active ? 'text-white/85' : 'text-[#594EAD]/80'}`}>
                  {mode.subtitle}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Single Active Instrument Summary (No inline switching; controlled globally via Profile) */}
      <div className="rounded-[22px] bg-white/95 border border-purple-200/75 p-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className="w-11 h-11 rounded-2xl flex items-center justify-center text-xl text-white shadow-sm shrink-0"
            style={{ background: instMeta.bgGradient }}
          >
            {instMeta.emoji}
          </div>
          <div>
            <div className="text-xs font-black uppercase tracking-wider text-[#594EAD]/75">
              Active Learning Instrument
            </div>
            <div className="text-sm sm:text-base font-black text-[#231B4D]">
              {instMeta.label} Arrangement · Coach {instMeta.mentorName}
            </div>
          </div>
        </div>
        <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-purple-50 text-[#594EAD] border border-purple-200/70">
          {activeArr?.notes?.length || 0} notes
        </span>
      </div>

      {/* Sections Breakdown + Recent Performances */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Song Structure Preview */}
        <div className="rounded-[24px] bg-white/95 border border-purple-200/70 p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-black text-sm sm:text-base text-[#231B4D] flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#594EAD]" />
              {instMeta.label} Song Structure
            </h3>
            {activeArr?.chords && activeArr.chords.length > 0 && (
              <span className="text-[11px] font-bold text-[#594EAD]">
                Chords: {activeArr.chords.join(' · ')}
              </span>
            )}
          </div>

          {activeArr?.sections && activeArr.sections.length > 0 ? (
            <div className="space-y-2">
              {activeArr.sections.map((sec) => {
                const done = song.learningProgress?.[activeInstrument]?.completed_sections?.includes(sec.name);
                return (
                  <div
                    key={sec.name}
                    className="flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 bg-purple-50/75 border border-purple-100"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-xs sm:text-sm text-[#231B4D]">
                          {sec.name}
                        </span>
                        {done && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#78C681]/20 text-[#287D37]">
                            Completed
                          </span>
                        )}
                      </div>
                      {sec.description && (
                        <p className="text-[11px] text-[#594EAD]/80 truncate mt-0.5">
                          {sec.description}
                        </p>
                      )}
                    </div>
                    <div className="text-right shrink-0 text-[11px] font-bold text-[#594EAD]">
                      <div>
                        {formatSongDuration(sec.startTimeSec)} – {formatSongDuration(sec.endTimeSec)}
                      </div>
                      {sec.chords && sec.chords.length > 0 && (
                        <div className="text-[10px] text-[#F4607B]">{sec.chords.join(' → ')}</div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-xs text-[#594EAD]/75">
              {loadingDetail ? 'Loading structured instrument sections...' : 'Sections will unlock as arrangement loads.'}
            </p>
          )}
        </div>

        {/* Verified Performance History */}
        <div className="rounded-[24px] bg-white/95 border border-purple-200/70 p-5 shadow-sm space-y-3">
          <h3 className="font-black text-sm sm:text-base text-[#231B4D] flex items-center gap-2">
            <Trophy className="w-4 h-4 text-[#F6D781]" />
            Recent Verified Performances
          </h3>

          {song.recentPerformances && song.recentPerformances.length > 0 ? (
            <div className="space-y-2">
              {song.recentPerformances.slice(0, 5).map((perf, idx) => (
                <div
                  key={perf.id ?? idx}
                  className="flex items-center justify-between rounded-xl px-3.5 py-2.5 bg-purple-50/75 border border-purple-100 text-xs"
                >
                  <div>
                    <div className="font-extrabold text-[#231B4D] capitalize">
                      {perf.instrument_slug === 'keyboard' ? 'Piano' : perf.instrument_slug} · {perf.mode}
                      {perf.section_name ? ` (${perf.section_name})` : ''}
                    </div>
                    <div className="text-[11px] text-[#594EAD]/75">
                      {perf.correct_notes} accurate · {perf.timing_issues} timing · {perf.missed_notes} missed
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#78C681]/20 text-[#287D37] font-black">
                    {Math.round(perf.accuracy_pct)}%
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl bg-purple-50/60 border border-dashed border-purple-200 p-5 text-center text-xs text-[#594EAD]/80">
              No verified runs recorded yet. Launch Practice or Performance mode with microphone or tap input to track real accuracy!
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
