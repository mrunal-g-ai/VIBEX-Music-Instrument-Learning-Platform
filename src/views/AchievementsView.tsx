/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo, useState, useEffect } from 'react';
import {
  Trophy,
  Star,
  Flame,
  Shield,
  Lock,
  Sparkles,
  BookOpen,
  Music,
  Disc3,
  Clock,
  ArrowRight,
} from 'lucide-react';
import { UnifiedKingdomProgressService } from '../services/unifiedKingdomProgressService';
import { InstrumentType } from '../types/vibex';
import {
  getRecentlyPlayed,
  getTotalPracticeMinutes,
  HISTORY_UPDATED_EVENT,
} from '../services/recentlyPlayedService';
import { vibexApiClient } from '../services/vibexApiClient';

export interface AchievementsViewProps {
  streakCount: number;
  onNavigateToMap: () => void;
  onNavigateToPractice: () => void;
  onNavigateToSongs: () => void;
}

const ALL_INSTRUMENTS: InstrumentType[] = [
  'keyboard',
  'guitar',
  'violin',
  'bansuri',
];

const INSTRUMENT_META: Record<
  InstrumentType,
  { name: string; kingdom: string; emoji: string; color: string }
> = {
  keyboard: {
    name: 'Piano',
    kingdom: 'Piano Kingdom',
    emoji: '🎹',
    color: '#F4607B',
  },
  guitar: {
    name: 'Guitar',
    kingdom: 'Guitar Grove',
    emoji: '🎸',
    color: '#F99E85',
  },
  violin: {
    name: 'Violin',
    kingdom: 'Violin Valley',
    emoji: '🎻',
    color: '#594EAD',
  },
  bansuri: {
    name: 'Bansuri',
    kingdom: 'Bansuri Bay',
    emoji: '🪈',
    color: '#78C681',
  },
};

export const AchievementsView: React.FC<AchievementsViewProps> = ({
  streakCount,
  onNavigateToMap,
  onNavigateToPractice,
  onNavigateToSongs,
}) => {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const bump = () => setTick((t) => t + 1);
    window.addEventListener('vibex:progress-updated', bump);
    window.addEventListener('vibex:practice-updated', bump);
    window.addEventListener(HISTORY_UPDATED_EVENT, bump);
    window.addEventListener('storage', bump);
    return () => {
      window.removeEventListener('vibex:progress-updated', bump);
      window.removeEventListener('vibex:practice-updated', bump);
      window.removeEventListener(HISTORY_UPDATED_EVENT, bump);
      window.removeEventListener('storage', bump);
    };
  }, []);

  const data = useMemo(() => {
    const progressService = UnifiedKingdomProgressService.getInstance();
    const statsByInstrument = ALL_INSTRUMENTS.reduce((acc, inst) => {
      acc[inst] = progressService.getInstrumentStats(inst);
      return acc;
    }, {} as Record<InstrumentType, ReturnType<typeof progressService.getInstrumentStats>>);

    const totalLessonsCompleted = ALL_INSTRUMENTS.reduce(
      (sum, inst) => sum + statsByInstrument[inst].completedCount,
      0
    );
    const totalStarsEarned = ALL_INSTRUMENTS.reduce(
      (sum, inst) => sum + statsByInstrument[inst].totalStars,
      0
    );
    const practiceSessions = vibexApiClient.getLocalPracticeSessions();
    const practicedInstruments = new Set(practiceSessions.map((s) => s.instrument));
    const instrumentsExplored = ALL_INSTRUMENTS.filter(
      (inst) =>
        statsByInstrument[inst].completedCount > 0 ||
        practicedInstruments.has(inst)
    ).length;

    const totalPracticeMinutes = getTotalPracticeMinutes();
    const recentlyPlayedCount = getRecentlyPlayed().length;

    const allBossBadges = ALL_INSTRUMENTS.flatMap((inst) =>
      statsByInstrument[inst].bossBadges.map((b) => ({
        id: `${inst}-${b.id}`,
        title: b.title,
        description: `Mastered a Kingdom Boss Challenge in ${INSTRUMENT_META[inst].kingdom}.`,
        unlocked: true,
        category: 'Boss Mastery',
      }))
    );

    const milestones = [
      {
        id: 'ach_first_lesson',
        title: 'First Melody Complete',
        description: 'Complete your first interactive lesson on any instrument adventure map.',
        unlocked: totalLessonsCompleted >= 1,
        progressText: `${Math.min(totalLessonsCompleted, 1)} / 1 lesson`,
        category: 'Lessons',
      },
      {
        id: 'ach_five_lessons',
        title: 'Kingdom Adventurer',
        description: 'Complete 5 lessons across any of the four VIBEX musical worlds.',
        unlocked: totalLessonsCompleted >= 5,
        progressText: `${Math.min(totalLessonsCompleted, 5)} / 5 lessons`,
        category: 'Lessons',
      },
      {
        id: 'ach_practice_starter',
        title: 'Studio Dedicated',
        description: 'Log your first timed practice session in the Practice Studio.',
        unlocked: practiceSessions.length >= 1 || totalPracticeMinutes >= 1,
        progressText: `${Math.min(practiceSessions.length, 1)} / 1 session`,
        category: 'Practice',
      },
      {
        id: 'ach_practice_30min',
        title: 'Focused Musician',
        description: 'Accumulate 30 real minutes of practice time.',
        unlocked: totalPracticeMinutes >= 30,
        progressText: `${Math.min(totalPracticeMinutes, 30)} / 30 min`,
        category: 'Practice',
      },
      {
        id: 'ach_star_collector',
        title: 'Rising Star',
        description: 'Earn 10 or more mastery stars across lessons.',
        unlocked: totalStarsEarned >= 10,
        progressText: `${Math.min(totalStarsEarned, 10)} / 10 stars`,
        category: 'Mastery',
      },
      {
        id: 'ach_multi_explorer',
        title: 'Multi-Instrument Explorer',
        description: 'Practice or complete lessons across 2 or more instruments.',
        unlocked: instrumentsExplored >= 2,
        progressText: `${Math.min(instrumentsExplored, 2)} / 2 instruments`,
        category: 'Exploration',
      },
      {
        id: 'ach_song_player',
        title: 'First Encore',
        description: 'Play 3 different tracks in the Songs library.',
        unlocked: recentlyPlayedCount >= 3,
        progressText: `${Math.min(recentlyPlayedCount, 3)} / 3 songs`,
        category: 'Songs',
      },
      {
        id: 'ach_streak_3',
        title: '3-Day Rhythm Streak',
        description: 'Keep up your musical habit for 3 consecutive active days.',
        unlocked: streakCount >= 3,
        progressText: `${Math.min(streakCount, 3)} / 3 days`,
        category: 'Habit',
      },
      ...allBossBadges.map((b) => ({
        ...b,
        progressText: 'Unlocked',
      })),
    ];

    const unlockedCount = milestones.filter((m) => m.unlocked).length;

    return {
      statsByInstrument,
      totalLessonsCompleted,
      totalStarsEarned,
      totalPracticeMinutes,
      instrumentsExplored,
      milestones,
      unlockedCount,
    };
  }, [streakCount, tick]);

  return (
    <div className="w-full max-w-5xl mx-auto flex flex-col gap-5 pb-24 xl:pb-8 animate-in fade-in duration-300">
      {/* Top Trophy Hero Banner */}
      <div
        className="relative rounded-[28px] p-6 sm:p-7 overflow-hidden border border-white/30 text-white"
        style={{
          background:
            'linear-gradient(150deg, #594EAD 0%, #7C66C8 52%, #C98BD4 100%)',
          boxShadow: '0 16px 36px rgba(45, 38, 84, 0.24)',
        }}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div
              className="w-14 h-14 sm:w-16 sm:h-16 rounded-[22px] flex items-center justify-center shrink-0"
              style={{
                background: 'linear-gradient(135deg, #F6D781 0%, #F99E85 100%)',
                boxShadow:
                  '0 10px 24px rgba(244, 96, 123, 0.32), inset 0 2px 2px rgba(255,255,255,0.65)',
              }}
            >
              <Trophy className="w-7 h-7 sm:w-8 sm:h-8 text-[#3A2D78]" strokeWidth={2.4} />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
                Achievements
              </h1>
              <p className="text-xs sm:text-sm font-semibold text-white/90 mt-0.5">
                {data.unlockedCount} of {data.milestones.length} badges unlocked from your real musical progress
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onNavigateToMap}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-extrabold text-white cursor-pointer transition-transform hover:-translate-y-0.5"
              style={{
                background: 'linear-gradient(135deg, #F4607B 0%, #F99E85 100%)',
                boxShadow: '0 6px 16px rgba(244, 96, 123, 0.38)',
              }}
            >
              <span>Open Map</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={onNavigateToPractice}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-extrabold text-white bg-white/18 hover:bg-white/25 border border-white/30 cursor-pointer"
            >
              <span>Practice Studio</span>
            </button>
          </div>
        </div>
      </div>

      {/* Real Stat Summary Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          {
            label: 'Lessons Done',
            value: data.totalLessonsCompleted,
            icon: <BookOpen className="w-4 h-4 text-[#F4607B]" />,
            tint: '#FFF0F3',
          },
          {
            label: 'Stars Earned',
            value: data.totalStarsEarned,
            icon: <Star className="w-4 h-4 text-[#D99B00] fill-[#F6D781]" />,
            tint: '#FFF8E2',
          },
          {
            label: 'Practice Minutes',
            value: data.totalPracticeMinutes,
            icon: <Clock className="w-4 h-4 text-[#5A9AD6]" />,
            tint: '#EBF5FF',
          },
          {
            label: 'Day Streak',
            value: Math.max(0, streakCount),
            icon: <Flame className="w-4 h-4 text-[#E86D4A] fill-[#F99E85]" />,
            tint: '#FFF1EC',
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-[#FFFDFE]/96 rounded-[24px] border border-white p-4 flex flex-col items-center text-center gap-1.5"
            style={{
              boxShadow:
                '0 12px 26px rgba(45, 38, 84, 0.16), inset 0 2px 0 rgba(255, 255, 255, 0.96)',
            }}
          >
            <span
              className="w-9 h-9 rounded-full flex items-center justify-center"
              style={{ background: stat.tint }}
            >
              {stat.icon}
            </span>
            <span className="text-2xl font-black text-[#2D2654] tabular-nums leading-none">
              {stat.value}
            </span>
            <span className="text-[11px] font-bold text-[#625B84]">
              {stat.label}
            </span>
          </div>
        ))}
      </div>

      {/* Achievements Badge Grid */}
      <div
        className="bg-[#FFFDFE]/96 rounded-[28px] border border-white p-5 sm:p-6 flex flex-col gap-4"
        style={{
          boxShadow:
            '0 14px 32px rgba(45, 38, 84, 0.18), inset 0 2px 0 rgba(255, 255, 255, 0.98)',
        }}
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg font-black text-[#2D2654]">
            Musical Milestones &amp; Badges
          </h2>
          <span className="text-xs font-extrabold text-[#594EAD] bg-[#F2ECFC] px-3 py-1 rounded-full">
            {data.unlockedCount} / {data.milestones.length} unlocked
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {data.milestones.map((ach) => (
            <div
              key={ach.id}
              className="p-4 rounded-[22px] flex items-start gap-3.5 transition-all"
              style={{
                background: ach.unlocked ? '#FFF9E6' : '#F6F2FC',
                border: ach.unlocked
                  ? '1.5px solid #F6D781'
                  : '1px solid rgba(89, 78, 173, 0.12)',
              }}
            >
              <div
                className="w-10 h-10 rounded-2xl flex items-center justify-center shrink-0"
                style={{
                  background: ach.unlocked ? '#F6D781' : '#E7DFF8',
                  color: ach.unlocked ? '#3C2F7D' : '#7B6EA8',
                }}
              >
                {ach.unlocked ? (
                  <Shield className="w-5 h-5" strokeWidth={2.4} />
                ) : (
                  <Lock className="w-4 h-4" strokeWidth={2.3} />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-black text-[#2D2654] flex items-center gap-1.5 truncate">
                    <span className="truncate">{ach.title}</span>
                    {ach.unlocked && (
                      <Sparkles className="w-3.5 h-3.5 text-[#D99B00] shrink-0" />
                    )}
                  </p>
                  <span
                    className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full shrink-0 ${
                      ach.unlocked
                        ? 'bg-[#78C681]/25 text-[#276E36]'
                        : 'bg-white text-[#625B84]'
                    }`}
                  >
                    {ach.progressText}
                  </span>
                </div>
                <p className="text-xs font-semibold text-[#625B84] mt-1 leading-snug">
                  {ach.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Kingdom Mastery Overview */}
      <div
        className="bg-[#FFFDFE]/96 rounded-[28px] border border-white p-5 sm:p-6 flex flex-col gap-3.5"
        style={{
          boxShadow:
            '0 14px 32px rgba(45, 38, 84, 0.18), inset 0 2px 0 rgba(255, 255, 255, 0.98)',
        }}
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg font-black text-[#2D2654] flex items-center gap-2">
            <Music className="w-4 h-4 text-[#594EAD]" />
            <span>Kingdom Mastery Progress</span>
          </h2>
          <button
            type="button"
            onClick={onNavigateToSongs}
            className="inline-flex items-center gap-1 text-xs font-extrabold text-[#594EAD] hover:text-[#F4607B] cursor-pointer"
          >
            <Disc3 className="w-3.5 h-3.5" />
            <span>Explore Songs</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {ALL_INSTRUMENTS.map((inst) => {
            const meta = INSTRUMENT_META[inst];
            const st = data.statsByInstrument[inst];
            return (
              <div
                key={inst}
                className="p-3.5 rounded-2xl bg-[#F8F5FD] border border-[#594EAD]/10 flex flex-col gap-2"
              >
                <div className="flex items-center justify-between text-xs font-extrabold text-[#2D2654]">
                  <span className="flex items-center gap-2">
                    <span className="text-lg">{meta.emoji}</span>
                    <span>{meta.kingdom}</span>
                  </span>
                  <span className="tabular-nums text-[#594EAD]">
                    {st.completedCount}/{st.totalCount} · {st.totalStars}★
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-[#E8E1F6] overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${st.progressPercent}%`,
                      background: meta.color,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
