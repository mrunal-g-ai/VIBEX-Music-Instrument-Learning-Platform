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
          <h1
            className="text-3xl sm:text-4xl font-black tracking-tight uppercase"
            style={{ color: p.textPrimary }}
          >
            {getTimeGreeting()}, {userName}
          </h1>
          <p className="text-sm max-w-lg font-medium" style={{ color: p.textMuted }}>
            {theme.tagline}
          </p>
        </div>

        {/* Mentor Greeting Card - Clay Card */}
        <div
          className="clay-card flex items-center gap-3 p-3.5 rounded-3xl border"
          style={{
            backgroundColor: p.bgCard,
            borderColor: p.borderMedium,
          }}
        >
          <VibexMentorAvatar size="md" expression="happy" showBadge />
          <div className="flex flex-col">
            <span className="text-xs font-black" style={{ color: p.textPrimary }}>
              {theme.mentorName}
            </span>
            <span className="text-[10px] font-mono font-bold" style={{ color: p.primary }}>
              {theme.mentorRole}
            </span>
            <span
              className="text-[11px] italic max-w-[170px] line-clamp-1 mt-0.5"
              style={{ color: p.textMuted }}
            >
              "{theme.mentorTagline}"
            </span>
          </div>
        </div>
      </div>

      {/* 2. Hero Action Card - Continue Adventure in Kingdom - Clay Card */}
      <div
        className="clay-card group relative rounded-3xl border p-6 sm:p-8 flex flex-col gap-6 transition-all duration-300 hover:-translate-y-1"
        style={{
          borderColor: p.borderMedium,
          backgroundColor: p.bgCard,
        }}
      >
        {/* Top row: Pill badge + Instrument Icon */}
        <div className="flex items-center justify-between">
          <span
            className="clay-pill px-3.5 py-1.5 rounded-full border text-[10px] font-mono font-bold tracking-widest uppercase"
            style={{
              color: p.primary,
              borderColor: `${p.primary}4D`,
              backgroundColor: `${p.primary}15`,
            }}
          >
            NEXT ADVENTURE NODE • LESSON {currentLesson.lessonNumber}
          </span>
          <span className="text-3xl">{theme.icon}</span>
        </div>

        {/* Lesson Title & Details */}
        <div className="flex flex-col gap-2">
          <span
            className="font-mono text-xs font-bold tracking-wide"
            style={{ color: p.primary }}
          >
            {kingdom.name} • Region: {currentLesson.regionName || 'Foundations'}
          </span>
          <h2
            className="text-2xl sm:text-3xl font-black"
            style={{ color: p.textPrimary }}
          >
            {currentLesson.title}
          </h2>
          <p
            className="text-sm mt-1 max-w-xl leading-relaxed font-medium"
            style={{ color: p.textMuted }}
          >
            {currentLesson.subtitle}
          </p>
        </div>

        {/* Gamified Node Meta Chips */}
        <div className="flex flex-wrap items-center gap-3 text-xs font-mono font-bold">
          <div
            className="clay-pill flex items-center gap-1.5 px-3 py-1.5 rounded-full border"
            style={{
              color: p.textPrimary,
              borderColor: 'rgba(246, 215, 129, 0.55)',
              backgroundColor: p.bgSurface,
            }}
          >
            <Star className="w-4 h-4 fill-current text-[#F6D781] star-shimmer" />
            <span>{stats.totalStars}/72 Stars</span>
          </div>
          <div
            className="clay-pill flex items-center gap-1.5 px-3 py-1.5 rounded-full border"
            style={{
              color: p.textPrimary,
              borderColor: 'rgba(120, 198, 129, 0.5)',
              backgroundColor: p.bgSurface,
            }}
          >
            <Sparkles className="w-4 h-4 fill-current text-[#78C681]" />
            <span>{stats.totalXp} XP</span>
          </div>
          <div
            className="clay-pill flex items-center gap-1.5 px-3 py-1.5 rounded-full border"
            style={{
              color: p.textPrimary,
              borderColor: 'rgba(249, 158, 133, 0.5)',
              backgroundColor: p.bgSurface,
            }}
          >
            <Flame className="w-4 h-4 fill-current text-[#F99E85]" />
            <span>{stats.streakDays}d Streak</span>
          </div>
        </div>

        {/* Action CTAs */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            onClick={onNavigateToLearn}
            className="clay-btn-primary px-8 py-4 rounded-2xl font-black text-sm flex items-center justify-center gap-3 transition-transform"
          >
            <Compass className="w-4 h-4" />
            <span>Explore {theme.kingdomName} World</span>
            <ArrowRight className="w-4 h-4 opacity-80 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={onNavigateToPractice}
            className="clay-btn-secondary px-6 py-4 rounded-2xl font-bold text-sm flex items-center gap-2 transition-transform"
          >
            <Zap className="w-4 h-4 text-[#F6D781]" />
            <span>Practice Studio</span>
          </button>

          {onNavigateToSongs && (
            <button
              onClick={onNavigateToSongs}
              className="clay-btn-neutral px-6 py-4 rounded-2xl font-bold text-sm flex items-center gap-2 transition-transform"
            >
              <Music className="w-4 h-4 text-[#5A9AD6]" />
              <span>Repertoire Songs</span>
            </button>
          )}
        </div>
      </div>

      {/* 3. Daily Practice Routine & Focus Areas */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Daily Routine - Clay Card */}
        <div
          className="clay-card p-6 rounded-3xl border flex flex-col gap-4"
          style={{
            backgroundColor: p.bgCard,
            borderColor: p.borderSubtle,
          }}
        >
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4" style={{ color: p.primary }} />
            <h3
              className="text-xs font-black uppercase tracking-wider"
              style={{ color: p.textPrimary }}
            >
              Recommended Daily Routine ({tier1.dailyPracticeMinutes} min)
            </h3>
          </div>
          <div className="flex flex-col gap-2.5">
            {tier1.dailyRoutine.map((item, idx) => (
              <div
                key={idx}
                className="clay-inset flex items-center justify-between p-3 rounded-2xl text-xs"
                style={{
                  backgroundColor: p.bgSurface,
                }}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono font-bold"
                    style={{
                      backgroundColor: p.primary,
                      color: p.textInverse,
                    }}
                  >
                    {idx + 1}
                  </span>
                  <span className="font-bold" style={{ color: p.textPrimary }}>
                    {item.activity}
                  </span>
                </div>
                <span
                  className="font-mono text-xs font-bold shrink-0 ml-2"
                  style={{ color: p.textMuted }}
                >
                  {item.minutes} min
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Focus Disciplines - Clay Card */}
        <div
          className="clay-card p-6 rounded-3xl border flex flex-col gap-4"
          style={{
            backgroundColor: p.bgCard,
            borderColor: p.borderSubtle,
          }}
        >
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4" style={{ color: p.primary }} />
            <h3
              className="text-xs font-black uppercase tracking-wider"
              style={{ color: p.textPrimary }}
            >
              {theme.name} Core Disciplines
            </h3>
          </div>
          <div className="grid grid-cols-1 gap-2.5 text-xs">
            {curriculum.focusAreas.slice(0, 4).map((area, idx) => (
              <div
                key={idx}
                className="clay-inset flex items-start gap-2.5 p-3 rounded-2xl"
                style={{
                  backgroundColor: p.bgSurface,
                }}
              >
                <CheckCircle2
                  className="w-4 h-4 shrink-0 mt-0.5"
                  style={{ color: p.success }}
                />
                <span className="font-bold" style={{ color: p.textPrimary }}>
                  {area}
                </span>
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
            <h3 className="text-base font-black" style={{ color: p.textPrimary }}>
              {theme.name} Mastery Levels
            </h3>
          </div>
          <button
            onClick={onNavigateToLearn}
            className="text-xs font-bold flex items-center gap-1 transition-transform hover:translate-x-0.5"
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
              className="clay-card border rounded-3xl p-5 flex flex-col justify-between gap-3 transition-transform hover:-translate-y-1 cursor-pointer"
              style={{
                backgroundColor: p.bgCard,
                borderColor: p.borderSubtle,
              }}
              onClick={onNavigateToLearn}
            >
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span
                    className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full"
                    style={{
                      backgroundColor: `${p.primary}20`,
                      color: p.primary,
                    }}
                  >
                    Level {level.levelNumber}
                  </span>
                  <span
                    className="text-[10px] font-mono font-semibold"
                    style={{ color: p.textMuted }}
                  >
                    {level.durationSpan}
                  </span>
                </div>
                <h4
                  className="font-black text-sm leading-snug"
                  style={{ color: p.textPrimary }}
                >
                  {level.title}
                </h4>
                <p
                  className="text-xs mt-2 line-clamp-2 leading-relaxed font-medium"
                  style={{ color: p.textMuted }}
                >
                  {level.focusSummary}
                </p>
              </div>

              <div
                className="pt-3 border-t flex items-center justify-between text-xs"
                style={{ borderColor: p.borderSubtle }}
              >
                <span
                  className="text-[10px] font-mono font-bold"
                  style={{ color: p.natureGreen }}
                >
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
