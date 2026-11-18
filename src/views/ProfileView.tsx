/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useInstrument } from '../contexts/InstrumentContext';
import { CURRICULA } from '../data/curriculumData';
import { getAllInstrumentThemes, VIBEX_SIX_COLOR_SWATCHES } from '../theme/instrumentThemes';
import { VibexMentorAvatar } from '../components/common/VibexMentorAvatar';
import { UnifiedKingdomProgressService } from '../services/unifiedKingdomProgressService';
import { getKingdomByInstrument } from '../data/kingdoms/kingdomRegistry';
import {
  Award,
  Flame,
  CheckCircle2,
  Zap,
  Shield,
  X,
  Star,
  Sparkles,
  Repeat,
} from 'lucide-react';

interface ProfileViewProps {
  streakCount: number;
}

export const ProfileView: React.FC<ProfileViewProps> = ({ streakCount }) => {
  const { activeInstrument, setActiveInstrument, theme } = useInstrument();
  const allThemes = getAllInstrumentThemes();
  const [isChangingInstrument, setIsChangingInstrument] = useState(false);

  const kingdom = getKingdomByInstrument(activeInstrument);
  const progressService = UnifiedKingdomProgressService.getInstance();
  const stats = progressService.getInstrumentStats(activeInstrument);
  const currentLessonNum = progressService.getCurrentLessonNumber(activeInstrument);
  const currentLesson =
    kingdom.lessons.find((l) => l.lessonNumber === currentLessonNum) || kingdom.lessons[0];

  const curriculum = CURRICULA[activeInstrument] || CURRICULA.keyboard;
  const p = theme.palette;

  return (
    <div
      className="w-full max-w-5xl mx-auto flex flex-col gap-8 pb-24 animate-in fade-in duration-300"
      style={{ color: p.textPrimary }}
    >
      {/* 1. Instrument Switcher Card */}
      <div
        className="clay-card p-6 rounded-3xl border transition-all"
        style={{
          backgroundColor: p.bgCard,
          borderColor: p.borderMedium,
        }}
      >
        {!isChangingInstrument ? (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <span
                className="clay-pill text-4xl p-3 rounded-2xl border"
                style={{
                  backgroundColor: p.bgSurface,
                  borderColor: p.borderSubtle,
                }}
              >
                {theme.icon}
              </span>
              <div>
                <span
                  className="text-[10px] font-mono font-bold uppercase tracking-wider block mb-0.5"
                  style={{ color: p.primary }}
                >
                  Active Learning Journey
                </span>
                <h2 className="text-2xl font-black" style={{ color: p.textPrimary }}>
                  {theme.name} • {theme.kingdomName}
                </h2>
                <p className="text-xs mt-0.5 font-medium" style={{ color: p.textMuted }}>
                  Mentor:{' '}
                  <span className="font-bold" style={{ color: p.secondary }}>
                    {theme.mentorName}
                  </span>{' '}
                  · {theme.tagline}
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsChangingInstrument(true)}
              className="clay-btn-secondary px-5 py-3 rounded-2xl font-bold text-xs flex items-center gap-2 transition-transform"
            >
              <Repeat className="w-3.5 h-3.5" />
              <span>Change Instrument</span>
            </button>
          </div>
        ) : (
          <div className="animate-in fade-in slide-in-from-top-4 duration-300 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-black" style={{ color: p.textPrimary }}>
                  Choose Your Learning Instrument
                </h3>
                <p className="text-xs font-medium" style={{ color: p.textMuted }}>
                  Select an instrument to load its dedicated musical world, curriculum, and mentor.
                </p>
              </div>
              <button
                onClick={() => setIsChangingInstrument(false)}
                className="clay-pill p-2 rounded-full transition-transform hover:scale-105"
                style={{ backgroundColor: p.bgSurface, color: p.textPrimary }}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {allThemes.map((instTheme) => {
                const isSelected = instTheme.id === activeInstrument;
                const ip = instTheme.palette;

                return (
                  <button
                    key={instTheme.id}
                    onClick={() => {
                      setActiveInstrument(instTheme.id);
                      setIsChangingInstrument(false);
                    }}
                    className={`clay-card p-4 rounded-2xl border text-left flex flex-col gap-2.5 transition-all hover:scale-[1.02] ${
                      isSelected ? 'ring-2 ring-[#F4607B]' : ''
                    }`}
                    style={{
                      backgroundColor: isSelected ? ip.bgSurface : ip.bgCard,
                      borderColor: isSelected ? ip.primary : ip.borderSubtle,
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <span className="text-3xl">{instTheme.icon}</span>
                        <div>
                          <h4 className="font-black text-sm" style={{ color: ip.textPrimary }}>
                            {instTheme.name}
                          </h4>
                          <span
                            className="text-[11px] font-mono font-bold block"
                            style={{ color: ip.primary }}
                          >
                            {instTheme.kingdomName}
                          </span>
                        </div>
                      </div>
                      {isSelected && (
                        <span
                          className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold"
                          style={{
                            backgroundColor: ip.primary,
                            color: ip.textInverse,
                          }}
                        >
                          ACTIVE
                        </span>
                      )}
                    </div>

                    <div
                      className="flex items-center justify-between text-xs pt-2 border-t"
                      style={{ borderColor: ip.borderSubtle }}
                    >
                      <span className="font-semibold" style={{ color: ip.textMuted }}>
                        Mentor: {instTheme.mentorName}
                      </span>
                      <div className="flex items-center gap-1">
                        {VIBEX_SIX_COLOR_SWATCHES.map((swatch) => (
                          <span
                            key={swatch.name}
                            className="w-2.5 h-2.5 rounded-full"
                            style={{ backgroundColor: swatch.hex }}
                            title={swatch.name}
                          />
                        ))}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* 2. Instrument Profile Header & Current Stage */}
      <div
        className="clay-card p-6 sm:p-7 rounded-3xl border flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6"
        style={{
          backgroundColor: p.bgCard,
          borderColor: p.borderSubtle,
        }}
      >
        <div className="flex items-center gap-4">
          <VibexMentorAvatar size="lg" expression="happy" showBadge />
          <div>
            <div className="flex items-center gap-2">
              <span
                className="text-xs font-mono font-bold uppercase"
                style={{ color: p.primary }}
              >
                {theme.name} Learner
              </span>
              <span style={{ color: p.textMuted }}>·</span>
              <span className="text-xs font-mono font-bold" style={{ color: p.secondary }}>
                {theme.kingdomName}
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black mt-0.5" style={{ color: p.textPrimary }}>
              Active Milestone: Lesson {currentLesson.lessonNumber}
            </h1>
            <p className="text-xs mt-0.5 max-w-md font-medium" style={{ color: p.textMuted }}>
              Current Milestone: {currentLesson.title} ({currentLesson.subtitle})
            </p>
          </div>
        </div>

        {/* Real Stats Pills */}
        <div className="flex items-center gap-2.5 flex-wrap justify-center sm:justify-end font-mono">
          <div
            className="clay-pill p-3 rounded-2xl border text-center min-w-[84px]"
            style={{
              backgroundColor: p.bgSurface,
              borderColor: 'rgba(249, 158, 133, 0.45)',
            }}
          >
            <span className="text-[10px] block uppercase font-bold" style={{ color: p.textMuted }}>
              Streak
            </span>
            <span className="text-sm font-black text-[#F99E85] flex items-center justify-center gap-1">
              <Flame className="w-3.5 h-3.5 fill-current text-[#F99E85]" /> {streakCount}d
            </span>
          </div>

          <div
            className="clay-pill p-3 rounded-2xl border text-center min-w-[84px]"
            style={{
              backgroundColor: p.bgSurface,
              borderColor: 'rgba(246, 215, 129, 0.55)',
            }}
          >
            <span className="text-[10px] block uppercase font-bold" style={{ color: p.textMuted }}>
              Stars
            </span>
            <span className="text-sm font-black text-[#594EAD] flex items-center justify-center gap-1">
              <Star className="w-3.5 h-3.5 fill-current text-[#F6D781]" /> {stats.totalStars}/72
            </span>
          </div>

          <div
            className="clay-pill p-3 rounded-2xl border text-center min-w-[84px]"
            style={{
              backgroundColor: p.bgSurface,
              borderColor: 'rgba(120, 198, 129, 0.45)',
            }}
          >
            <span className="text-[10px] block uppercase font-bold" style={{ color: p.textMuted }}>
              XP
            </span>
            <span className="text-sm font-black text-[#78C681] flex items-center justify-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-[#78C681]" /> {stats.totalXp}
            </span>
          </div>

          <div
            className="clay-pill p-3 rounded-2xl border text-center min-w-[84px]"
            style={{
              backgroundColor: p.bgSurface,
              borderColor: 'rgba(90, 154, 214, 0.45)',
            }}
          >
            <span className="text-[10px] block uppercase font-bold" style={{ color: p.textMuted }}>
              Badges
            </span>
            <span className="text-sm font-black text-[#5A9AD6] flex items-center justify-center gap-1">
              <Shield className="w-3.5 h-3.5" /> {stats.bossBadges.length}/6
            </span>
          </div>
        </div>
      </div>

      {/* 3. Core Disciplines */}
      <div
        className="clay-card p-6 rounded-3xl border"
        style={{
          backgroundColor: p.bgCard,
          borderColor: p.borderSubtle,
        }}
      >
        <h3
          className="text-sm font-black uppercase tracking-wider mb-4 flex items-center gap-2"
          style={{ color: p.textPrimary }}
        >
          <Zap className="w-4 h-4" style={{ color: p.primary }} />
          <span>{theme.name} Core Disciplines</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {curriculum.focusAreas?.map((area, idx) => (
            <div
              key={idx}
              className="clay-inset flex items-start gap-3 p-3.5 rounded-2xl text-xs font-semibold"
              style={{
                backgroundColor: p.bgSurface,
                color: p.textPrimary,
              }}
            >
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: p.success }} />
              <span>{area}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Repertoire Milestones */}
      <div
        className="clay-card p-6 rounded-3xl border"
        style={{
          backgroundColor: p.bgCard,
          borderColor: p.borderSubtle,
        }}
      >
        <h3
          className="text-sm font-black uppercase tracking-wider mb-4 flex items-center gap-2"
          style={{ color: p.textPrimary }}
        >
          <Award className="w-4 h-4" style={{ color: p.primary }} />
          <span>{theme.name} Repertoire Milestones</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {curriculum.levels[0]?.repertoireMilestones?.map((piece, idx) => (
            <div
              key={idx}
              className="clay-inset flex items-center justify-between p-3.5 rounded-2xl text-xs"
              style={{
                backgroundColor: p.bgSurface,
              }}
            >
              <div>
                <h4 className="font-black" style={{ color: p.textPrimary }}>
                  {piece.title}
                </h4>
                <span className="text-[10px] font-medium" style={{ color: p.textMuted }}>
                  {piece.artistOrComposer} • {piece.type}
                </span>
              </div>
              <span className="text-[10px] font-mono font-bold" style={{ color: p.primary }}>
                {piece.tempoBpm} BPM
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
