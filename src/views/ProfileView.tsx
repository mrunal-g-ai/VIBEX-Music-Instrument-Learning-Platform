/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useInstrument } from '../contexts/InstrumentContext';
import { CURRICULA } from '../data/curriculumData';
import { getAllInstrumentThemes } from '../theme/instrumentThemes';
import { VibexMentorAvatar } from '../components/common/VibexMentorAvatar';
import { UnifiedKingdomProgressService } from '../services/unifiedKingdomProgressService';
import { getKingdomByInstrument } from '../data/kingdoms/kingdomRegistry';
import {
  Award,
  Clock,
  Flame,
  CheckCircle2,
  Zap,
  Shield,
  X,
  Star,
  Sparkles,
  Compass,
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
  const currentLesson = kingdom.lessons.find((l) => l.lessonNumber === currentLessonNum) || kingdom.lessons[0];

  const curriculum = CURRICULA[activeInstrument] || CURRICULA.keyboard;
  const p = theme.palette;

  return (
    <div
      className="w-full max-w-5xl mx-auto flex flex-col gap-8 pb-20 animate-in fade-in duration-300"
      style={{ color: p.textPrimary }}
    >
      {/* 1. Instrument Switcher Card */}
      <div
        className="p-6 rounded-3xl border shadow-xl transition-all"
        style={{
          backgroundColor: p.bgCard,
          borderColor: p.borderMedium,
        }}
      >
        {!isChangingInstrument ? (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <span
                className="text-4xl p-3 rounded-2xl border"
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
                <h2 className="text-2xl font-black text-white">{theme.name} • {theme.kingdomName}</h2>
                <p className="text-xs mt-0.5" style={{ color: p.textMuted }}>
                  Mentor: <span className="text-white font-semibold">{theme.mentorName}</span> · {theme.tagline}
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsChangingInstrument(true)}
              className="px-5 py-2.5 rounded-xl border font-bold text-xs flex items-center gap-2 transition-all hover:scale-105"
              style={{
                backgroundColor: p.bgSurface,
                borderColor: p.borderMedium,
                color: p.primary,
              }}
            >
              <Repeat className="w-3.5 h-3.5" />
              <span>Change Instrument</span>
            </button>
          </div>
        ) : (
          <div className="animate-in fade-in slide-in-from-top-4 duration-300 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-black text-white">Choose Your Learning Instrument</h3>
                <p className="text-xs" style={{ color: p.textMuted }}>
                  Select an instrument to transform the entire application, theme, mentor, and curriculum.
                </p>
              </div>
              <button
                onClick={() => setIsChangingInstrument(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-white transition-colors"
                style={{ backgroundColor: `${p.bgSurface}80` }}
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
                    className={`p-4 rounded-2xl border text-left flex flex-col gap-2.5 transition-all hover:scale-[1.02] ${
                      isSelected ? 'ring-2' : ''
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
                          <h4 className="font-extrabold text-sm text-white">{instTheme.name}</h4>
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
                          className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold"
                          style={{
                            backgroundColor: ip.primary,
                            color: ip.textInverse,
                          }}
                        >
                          ACTIVE
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between text-xs pt-1 border-t" style={{ borderColor: ip.borderSubtle }}>
                      <span style={{ color: ip.textMuted }}>Mentor: {instTheme.mentorName}</span>
                      <div className="flex items-center gap-1">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: ip.primary }} />
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: ip.secondary }} />
                        {ip.blue && <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: ip.blue }} />}
                        {ip.accentBlue && <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: ip.accentBlue }} />}
                        {ip.accentPurple && <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: ip.accentPurple }} />}
                        {ip.salmon && <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: ip.salmon }} />}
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
        className="p-6 sm:p-7 rounded-3xl border flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6 shadow-xl"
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
              <span className="text-slate-500">·</span>
              <span className="text-xs font-mono font-bold text-slate-300">
                {theme.kingdomName}
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-white mt-0.5">
              Active Milestone: Lesson {currentLesson.lessonNumber}
            </h1>
            <p className="text-xs mt-0.5 max-w-md" style={{ color: p.textMuted }}>
              Current Node: {currentLesson.title} ({currentLesson.subtitle})
            </p>
          </div>
        </div>

        {/* Real Stats Pills */}
        <div className="flex items-center gap-2.5 flex-wrap justify-center sm:justify-end font-mono">
          <div
            className="p-3 rounded-xl border text-center min-w-[80px]"
            style={{
              backgroundColor: p.bgSurface,
              borderColor: p.borderSubtle,
            }}
          >
            <span className="text-[10px] block uppercase text-slate-400">Streak</span>
            <span className="text-sm font-bold text-orange-400 flex items-center justify-center gap-1">
              <Flame className="w-3.5 h-3.5 text-orange-400" /> {streakCount}d
            </span>
          </div>

          <div
            className="p-3 rounded-xl border text-center min-w-[80px]"
            style={{
              backgroundColor: p.bgSurface,
              borderColor: p.borderSubtle,
            }}
          >
            <span className="text-[10px] block uppercase text-slate-400">Kingdom Stars</span>
            <span className="text-sm font-bold text-yellow-400 flex items-center justify-center gap-1">
              <Star className="w-3.5 h-3.5 fill-current text-yellow-400" /> {stats.totalStars}/72
            </span>
          </div>

          <div
            className="p-3 rounded-xl border text-center min-w-[80px]"
            style={{
              backgroundColor: p.bgSurface,
              borderColor: p.borderSubtle,
            }}
          >
            <span className="text-[10px] block uppercase text-slate-400">XP</span>
            <span className="text-sm font-bold text-amber-300 flex items-center justify-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" /> {stats.totalXp}
            </span>
          </div>

          <div
            className="p-3 rounded-xl border text-center min-w-[80px]"
            style={{
              backgroundColor: p.bgSurface,
              borderColor: p.borderSubtle,
            }}
          >
            <span className="text-[10px] block uppercase text-slate-400">Boss Badges</span>
            <span className="text-sm font-bold flex items-center justify-center gap-1" style={{ color: p.primary }}>
              <Shield className="w-3.5 h-3.5" /> {stats.bossBadges.length}/6
            </span>
          </div>
        </div>
      </div>

      {/* 3. Core Disciplines */}
      <div
        className="p-6 rounded-3xl border shadow-xl"
        style={{
          backgroundColor: p.bgCard,
          borderColor: p.borderSubtle,
        }}
      >
        <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
          <Zap className="w-4 h-4" style={{ color: p.primary }} />
          <span>{theme.name} Core Disciplines</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {curriculum.focusAreas?.map((area, idx) => (
            <div
              key={idx}
              className="flex items-start gap-3 p-3.5 rounded-2xl border text-xs text-slate-200"
              style={{
                backgroundColor: p.bgSurface,
                borderColor: p.borderSubtle,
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
        className="p-6 rounded-3xl border shadow-xl"
        style={{
          backgroundColor: p.bgCard,
          borderColor: p.borderSubtle,
        }}
      >
        <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
          <Award className="w-4 h-4" style={{ color: p.primary }} />
          <span>{theme.name} Repertoire Milestones</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {curriculum.levels[0]?.repertoireMilestones?.map((piece, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between p-3.5 rounded-2xl border text-xs"
              style={{
                backgroundColor: p.bgSurface,
                borderColor: p.borderSubtle,
              }}
            >
              <div>
                <h4 className="font-bold text-white">{piece.title}</h4>
                <span className="text-[10px]" style={{ color: p.textMuted }}>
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
