/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { InstrumentType } from '../../types/vibex';
import { CURRICULA } from '../../data/curriculumData';
import {
  BookOpen,
  Play,
  Sparkles,
  ArrowRight,
  Clock,
  Music,
  CheckCircle2,
  Zap,
  ChevronRight,
  Star,
  Flame,
  Compass,
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useInstrument } from '../../contexts/InstrumentContext';
import { VibexMentorAvatar } from '../common/VibexMentorAvatar';
import { UnifiedKingdomProgressService } from '../../services/unifiedKingdomProgressService';
import { getKingdomByInstrument } from '../../data/kingdoms/kingdomRegistry';

interface InstrumentHomeViewProps {
  activeInstrument: InstrumentType;
  onNavigateToLearn?: () => void;
  onNavigateToPractice?: () => void;
  onNavigateToSongs?: () => void;
}

export const InstrumentHomeView: React.FC<InstrumentHomeViewProps> = ({
  activeInstrument,
  onNavigateToLearn,
  onNavigateToPractice,
  onNavigateToSongs,
}) => {
  const { onboardingData } = useAuth();
  const { theme } = useInstrument();
  const curriculum = CURRICULA[activeInstrument] || CURRICULA.keyboard;
  const kingdom = getKingdomByInstrument(activeInstrument);
  const progressService = UnifiedKingdomProgressService.getInstance();
  const stats = progressService.getInstrumentStats(activeInstrument);
  const currentLessonNum = progressService.getCurrentLessonNumber(activeInstrument);
  const currentLesson = kingdom.lessons.find((l) => l.lessonNumber === currentLessonNum) || kingdom.lessons[0];

  const tier1 = curriculum.levels[0];

  const getTimeGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'GOOD MORNING';
    if (hour < 18) return 'GOOD AFTERNOON';
    return 'GOOD EVENING';
  };

  const userName = onboardingData?.name?.split(' ')[0] || 'Musician';
  const p = theme.palette;

  return (
    <div
      className="w-full max-w-4xl mx-auto flex flex-col gap-8 pb-20 animate-in fade-in duration-500"
      style={{ color: p.textPrimary }}
    >
      {/* 1. Header Greeting & Active Mentor Card */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-4">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2 mb-1">
            <span
              className="w-2.5 h-2.5 rounded-full shadow-sm animate-pulse"
              style={{ backgroundColor: p.primary }}
            />
            <span
              className="text-[10px] font-mono font-bold uppercase tracking-widest"
              style={{ color: p.primary }}
            >
              VIBEX • {theme.kingdomName.toUpperCase()}
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight uppercase text-white">
            {getTimeGreeting()}, {userName}
          </h1>
          <p className="text-sm max-w-lg" style={{ color: p.textMuted }}>
            {theme.tagline}
          </p>
        </div>

        {/* Mentor Greeting Card */}
        <div
          className="flex items-center gap-3 p-3 rounded-2xl border backdrop-blur-md shadow-lg"
          style={{
            backgroundColor: p.bgCard,
            borderColor: p.borderMedium,
          }}
        >
          <VibexMentorAvatar size="md" expression="happy" showBadge />
          <div className="flex flex-col">
            <span className="text-xs font-black text-white">{theme.mentorName}</span>
            <span className="text-[10px] font-mono" style={{ color: p.primary }}>
              {theme.mentorRole}
            </span>
            <span className="text-[11px] text-slate-300 italic max-w-[170px] line-clamp-1 mt-0.5">
              "{theme.mentorTagline}"
            </span>
          </div>
        </div>
      </div>

      {/* 2. Hero Action Card - Continue Adventure in Kingdom */}
      <div
        className="group relative rounded-3xl border p-1 overflow-hidden shadow-2xl transition-all duration-300 hover:-translate-y-1"
        style={{
          borderColor: p.borderMedium,
          background: p.cardGradient,
          boxShadow: `0 16px 40px -10px ${p.glow}`,
        }}
      >
        <div
          className="absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none opacity-20"
          style={{ backgroundColor: p.primary }}
        />

        <div
          className="relative p-6 sm:p-8 rounded-[22px] flex flex-col gap-6 backdrop-blur-sm"
          style={{ backgroundColor: `${p.bgCard}CC` }}
        >
          {/* Top row: Pill badge + Instrument Icon */}
          <div className="flex items-center justify-between">
            <span
              className="px-3 py-1.5 rounded-full border text-[10px] font-mono font-bold tracking-widest uppercase"
              style={{
                color: p.primary,
                borderColor: `${p.primary}4D`,
                backgroundColor: `${p.primary}1A`,
              }}
            >
              NEXT ADVENTURE NODE • LESSON {currentLesson.lessonNumber}
            </span>
            <span className="text-3xl">{theme.icon}</span>
          </div>

          {/* Lesson Title & Details */}
          <div className="flex flex-col gap-2">
            <span
              className="font-mono text-xs font-semibold tracking-wide"
              style={{ color: p.primary }}
            >
              {kingdom.name} • Region: {currentLesson.regionName || 'Foundations'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              {currentLesson.title}
            </h2>
            <p className="text-sm mt-1 max-w-xl leading-relaxed" style={{ color: p.textMuted }}>
              {currentLesson.subtitle}
            </p>
          </div>

          {/* Gamified Node Meta Chips */}
          <div className="flex items-center gap-4 text-xs font-mono">
            <div className="flex items-center gap-1.5 text-yellow-400">
              <Star className="w-4 h-4 fill-current" />
              <span>{stats.totalStars}/72 Stars</span>
            </div>
            <div className="flex items-center gap-1.5 text-amber-300">
              <Sparkles className="w-4 h-4 fill-current" />
              <span>{stats.totalXp} XP</span>
            </div>
            <div className="flex items-center gap-1.5 text-orange-400">
              <Flame className="w-4 h-4 fill-current" />
              <span>{stats.streakDays}d Streak</span>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={onNavigateToLearn}
              className="px-8 py-4 rounded-xl font-extrabold text-sm flex items-center justify-center gap-3 shadow-lg transition-all hover:scale-[1.02]"
              style={{
                backgroundColor: theme.buttons.primaryBg,
                color: theme.buttons.primaryText,
                boxShadow: theme.buttons.primaryShadow,
              }}
            >
              <Compass className="w-4 h-4" />
              <span>Open {theme.kingdomName} Map</span>
              <ArrowRight className="w-4 h-4 opacity-70 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={onNavigateToPractice}
              className="px-6 py-4 rounded-xl border text-sm font-bold flex items-center gap-2 transition-colors hover:brightness-110"
              style={{
                backgroundColor: p.bgSurface,
                borderColor: p.borderMedium,
                color: p.textPrimary,
              }}
            >
              <Zap className="w-4 h-4" style={{ color: p.primary }} />
              <span>Practice Studio</span>
            </button>

            {onNavigateToSongs && (
              <button
                onClick={onNavigateToSongs}
                className="px-6 py-4 rounded-xl border text-sm font-bold flex items-center gap-2 transition-colors hover:brightness-110"
                style={{
                  backgroundColor: p.bgSurface,
                  borderColor: p.borderMedium,
                  color: p.textPrimary,
                }}
              >
                <Music className="w-4 h-4" style={{ color: p.secondary }} />
                <span>Repertoire Songs</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 3. Daily Practice Routine & Focus Areas */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Daily Routine */}
        <div
          className="p-6 rounded-3xl border flex flex-col gap-4 shadow-xl"
          style={{
            backgroundColor: p.bgCard,
            borderColor: p.borderSubtle,
          }}
        >
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4" style={{ color: p.primary }} />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Recommended Daily Routine ({tier1.dailyPracticeMinutes} min)
            </h3>
          </div>
          <div className="flex flex-col gap-2.5">
            {tier1.dailyRoutine.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3 rounded-xl border text-xs"
                style={{
                  backgroundColor: p.bgSurface,
                  borderColor: p.borderSubtle,
                }}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono font-bold"
                    style={{
                      backgroundColor: `${p.primary}26`,
                      color: p.primary,
                    }}
                  >
                    {idx + 1}
                  </span>
                  <span className="font-medium text-white">{item.activity}</span>
                </div>
                <span className="font-mono text-xs shrink-0 ml-2" style={{ color: p.textMuted }}>
                  {item.minutes} min
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Focus Disciplines */}
        <div
          className="p-6 rounded-3xl border flex flex-col gap-4 shadow-xl"
          style={{
            backgroundColor: p.bgCard,
            borderColor: p.borderSubtle,
          }}
        >
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4" style={{ color: p.primary }} />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              {theme.name} Core Disciplines
            </h3>
          </div>
          <div className="grid grid-cols-1 gap-2 text-xs">
            {curriculum.focusAreas.slice(0, 4).map((area, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2.5 p-2.5 rounded-xl border"
                style={{
                  backgroundColor: `${p.bgSurface}99`,
                  borderColor: p.borderSubtle,
                }}
              >
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: p.success }} />
                <span className="text-slate-200">{area}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 4. Curriculum Progression Tiers Overview */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4" style={{ color: p.primary }} />
            <h3 className="text-base font-extrabold text-white">
              {theme.name} Mastery Levels
            </h3>
          </div>
          <button
            onClick={onNavigateToLearn}
            className="text-xs font-bold flex items-center gap-1 transition-colors hover:brightness-125"
            style={{ color: p.primary }}
          >
            <span>View All Levels</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {curriculum.levels.map((level) => (
            <div
              key={level.levelNumber}
              className="border rounded-2xl p-5 flex flex-col justify-between gap-3 shadow-lg transition-all hover:scale-[1.02] cursor-pointer"
              style={{
                backgroundColor: p.bgCard,
                borderColor: p.borderSubtle,
              }}
              onClick={onNavigateToLearn}
            >
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span
                    className="text-[10px] font-mono font-bold uppercase tracking-wider"
                    style={{ color: p.primary }}
                  >
                    Level {level.levelNumber}
                  </span>
                  <span className="text-[10px] font-mono" style={{ color: p.textMuted }}>
                    {level.durationSpan}
                  </span>
                </div>
                <h4 className="font-bold text-white text-sm leading-snug">{level.title}</h4>
                <p className="text-xs mt-2 line-clamp-2 leading-relaxed" style={{ color: p.textMuted }}>
                  {level.focusSummary}
                </p>
              </div>

              <div
                className="pt-3 border-t flex items-center justify-between text-xs"
                style={{ borderColor: p.borderSubtle }}
              >
                <span className="text-[10px] font-mono font-bold" style={{ color: p.success }}>
                  {level.exercises.length} Exercises
                </span>
                <span
                  className="font-bold text-[11px] flex items-center gap-1"
                  style={{ color: p.primary }}
                >
                  Explore <ChevronRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
