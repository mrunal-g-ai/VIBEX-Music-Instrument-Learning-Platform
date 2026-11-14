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
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface InstrumentHomeViewProps {
  activeInstrument: InstrumentType;
  onNavigateToLearn?: () => void;
  onNavigateToPractice?: () => void;
  onNavigateToSongs?: () => void;
}

const INSTRUMENT_ICONS: Record<InstrumentType, string> = {
  guitar: '🎸',
  keyboard: '🎹',
  violin: '🎻',
  bansuri: '🎋',
};

export const InstrumentHomeView: React.FC<InstrumentHomeViewProps> = ({
  activeInstrument,
  onNavigateToLearn,
  onNavigateToPractice,
  onNavigateToSongs,
}) => {
  const { onboardingData } = useAuth();
  const curriculum = CURRICULA[activeInstrument] || CURRICULA.keyboard;
  const icon = INSTRUMENT_ICONS[activeInstrument] || '🎵';
  const tier1 = curriculum.levels[0];
  const firstExercise = tier1?.exercises?.[0];

  const getTimeGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'GOOD MORNING';
    if (hour < 18) return 'GOOD AFTERNOON';
    return 'GOOD EVENING';
  };

  const userName = onboardingData?.name?.split(' ')[0] || 'Musician';

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col gap-8 pb-20 text-[#F6F4FF] animate-in fade-in duration-500">
      {/* 1. Header Greeting */}
      <div className="flex flex-col gap-2 pt-4">
        <div className="flex items-center gap-2 mb-1">
          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: curriculum.accentColor }} />
          <span
            className="text-[10px] font-mono font-bold uppercase tracking-widest"
            style={{ color: curriculum.accentColor }}
          >
            VIBEX {curriculum.displayName.toUpperCase()}
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#F6F4FF] tracking-tight uppercase">
          {getTimeGreeting()}, {userName}
        </h1>
        <p className="text-sm text-[#A9A8BA]">
          {curriculum.tagline || 'Master pitch, technique, and musical expression.'}
        </p>
      </div>

      {/* 2. Hero Action Card - Start/Continue Learning */}
      <div className="group relative rounded-3xl bg-gradient-to-br from-[#151725] to-[#0D0E17] border p-1 overflow-hidden shadow-2xl transition-all duration-300 hover:-translate-y-1"
        style={{ borderColor: `${curriculum.accentColor}40` }}
      >
        <div
          className="absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none opacity-20"
          style={{ backgroundColor: curriculum.accentColor }}
        />

        <div className="relative p-6 sm:p-8 rounded-[22px] flex flex-col gap-6 bg-[#151725]/80 backdrop-blur-sm">
          <div className="flex items-center justify-between">
            <span
              className="px-3 py-1.5 rounded-full border text-[10px] font-mono font-bold tracking-widest"
              style={{
                color: curriculum.accentColor,
                borderColor: `${curriculum.accentColor}40`,
                backgroundColor: `${curriculum.accentColor}15`,
              }}
            >
              START YOUR LEARNING JOURNEY
            </span>
            <span className="text-3xl">{icon}</span>
          </div>

          <div className="flex flex-col gap-2">
            <span className="font-mono text-xs font-semibold tracking-wide" style={{ color: curriculum.accentColor }}>
              {tier1.title}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F6F4FF]">
              {firstExercise?.title || `${curriculum.displayName} Foundations`}
            </h2>
            <p className="text-sm text-[#A9A8BA] mt-1 max-w-xl leading-relaxed">
              {tier1.focusSummary}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={onNavigateToLearn}
              className="px-8 py-4 rounded-xl text-white font-extrabold text-sm flex items-center justify-center gap-3 shadow-lg transition-all hover:scale-[1.02]"
              style={{
                backgroundColor: curriculum.accentColor,
                boxShadow: `0 10px 25px -5px ${curriculum.accentColor}40`,
              }}
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Explore Curriculum</span>
              <ArrowRight className="w-4 h-4 opacity-70 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={onNavigateToPractice}
              className="px-6 py-4 rounded-xl bg-[#0D0E17] hover:bg-[#1D2032] border border-[#303348] text-sm font-bold text-[#F6F4FF] flex items-center gap-2 transition-colors"
            >
              <Zap className="w-4 h-4 text-[#54D6C3]" />
              <span>Practice Room</span>
            </button>
          </div>
        </div>
      </div>

      {/* 3. Daily Practice Routine & Focus Areas */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Daily Routine */}
        <div className="p-6 rounded-3xl bg-[#151725] border border-[#303348] flex flex-col gap-4 shadow-xl">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4" style={{ color: curriculum.accentColor }} />
            <h3 className="text-sm font-bold text-[#F6F4FF] uppercase tracking-wider">
              Recommended Daily Routine ({tier1.dailyPracticeMinutes})
            </h3>
          </div>
          <div className="flex flex-col gap-2.5">
            {tier1.dailyRoutine.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3 rounded-xl bg-[#0D0E17] border border-[#303348] text-xs"
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#1D2032] flex items-center justify-center text-[10px] font-mono font-bold text-[#A9A8BA]">
                    {idx + 1}
                  </span>
                  <span className="text-[#F6F4FF] font-medium">{item.activity}</span>
                </div>
                <span className="font-mono text-[#A9A8BA] shrink-0 ml-2">{item.minutes} min</span>
              </div>
            ))}
          </div>
        </div>

        {/* Focus Areas */}
        <div className="p-6 rounded-3xl bg-[#151725] border border-[#303348] flex flex-col gap-4 shadow-xl">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4" style={{ color: curriculum.accentColor }} />
            <h3 className="text-sm font-bold text-[#F6F4FF] uppercase tracking-wider">
              Key Focus Disciplines
            </h3>
          </div>
          <div className="grid grid-cols-1 gap-2 text-xs">
            {curriculum.focusAreas.slice(0, 4).map((area, idx) => (
              <div key={idx} className="flex items-start gap-2.5 p-2.5 rounded-xl bg-[#0D0E17]/60 border border-[#303348]/60">
                <CheckCircle2 className="w-4 h-4 text-[#54D6C3] shrink-0 mt-0.5" />
                <span className="text-[#E2E1EC]">{area}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 4. Curriculum Progression Tiers Overview */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4" style={{ color: curriculum.accentColor }} />
            <h3 className="text-base font-extrabold text-[#F6F4FF]">
              {curriculum.displayName} Curriculum Tiers
            </h3>
          </div>
          <button
            onClick={onNavigateToLearn}
            className="text-xs font-bold text-[#A9A8BA] hover:text-[#F6F4FF] flex items-center gap-1 transition-colors"
          >
            <span>View All Tiers</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {curriculum.levels.map((level) => (
            <div
              key={level.levelNumber}
              className="bg-[#151725] border border-[#303348] rounded-2xl p-5 flex flex-col justify-between gap-3 shadow-lg hover:border-[#8067FF]/50 transition-colors cursor-pointer"
              onClick={onNavigateToLearn}
            >
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider" style={{ color: curriculum.accentColor }}>
                    Tier {level.levelNumber}
                  </span>
                  <span className="text-[10px] font-mono text-[#A9A8BA]">{level.durationSpan}</span>
                </div>
                <h4 className="font-bold text-[#F6F4FF] text-sm leading-snug">{level.title}</h4>
                <p className="text-xs text-[#A9A8BA] mt-2 line-clamp-2 leading-relaxed">
                  {level.focusSummary}
                </p>
              </div>

              <div className="pt-3 border-t border-[#303348] flex items-center justify-between text-xs">
                <span className="text-[10px] font-mono text-[#54D6C3] font-bold">
                  {level.exercises.length} Exercises
                </span>
                <span className="text-[#8067FF] font-bold text-[11px] flex items-center gap-1">
                  Start Tier <ChevronRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
