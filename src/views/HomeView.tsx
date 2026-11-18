/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useState } from 'react';
import { useInstrument } from '../contexts/InstrumentContext';
import { useAuth } from '../contexts/AuthContext';
import { GuitarLesson } from '../types/guitarLessons';
import { InstrumentType } from '../types/vibex';
import { UnifiedKingdomProgressService } from '../services/unifiedKingdomProgressService';
import { getKingdomByInstrument } from '../data/kingdoms/kingdomRegistry';
import {
  getTotalPracticeMinutes,
  HISTORY_UPDATED_EVENT,
} from '../services/recentlyPlayedService';
import { vibexApiClient } from '../services/vibexApiClient';
import { getMentorForInstrument } from '../components/common/OfficialMentorSprite';
import { MentorHero } from '../components/home/MentorHero';
import { ContinueJourneyCard } from '../components/home/ContinueJourneyCard';
import { ProgressSummary } from '../components/home/ProgressSummary';
import { RecentlyPlayed } from '../components/home/RecentlyPlayed';
import { HomeNotificationItem } from '../components/home/VIBEXHeader';

export interface HomeViewProps {
  onNavigateToLearn: () => void;
  onNavigateToPractice: () => void;
  onNavigateToSongs: () => void;
  onNavigateToProfile: () => void;
  onStartLesson?: (lesson: GuitarLesson, initialStepIndex?: number) => void;
  streakCount: number;
}

const ALL_INSTRUMENTS: InstrumentType[] = [
  'keyboard',
  'guitar',
  'violin',
  'bansuri',
];

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigateToLearn,
  onNavigateToPractice,
  onNavigateToSongs,
  onNavigateToProfile,
  streakCount,
}) => {
  const { activeInstrument } = useInstrument();
  const { onboardingData } = useAuth();

  const [refreshTick, setRefreshTick] = useState(0);
  const [serverPracticeMinutes, setServerPracticeMinutes] = useState<number>(0);
  const [serverStreakDays, setServerStreakDays] = useState<number>(0);

  useEffect(() => {
    const bump = () => setRefreshTick((t) => t + 1);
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

  // Optional non-blocking backend /api/profile sync when authenticated (zero fabricated fallback)
  useEffect(() => {
    let active = true;
    const token = vibexApiClient.getAuthToken();
    if (!token) return;

    vibexApiClient.fetchProfileSummary().then((res) => {
      if (!active || !res.ok || !res.data) return;
      if (typeof res.data.totalPracticeMinutes === 'number' && res.data.totalPracticeMinutes > 0) {
        setServerPracticeMinutes(res.data.totalPracticeMinutes);
      }
      if (typeof res.data.streakDays === 'number' && res.data.streakDays > 0) {
        setServerStreakDays(res.data.streakDays);
      }
    });

    return () => {
      active = false;
    };
  }, []);

  const progressService = UnifiedKingdomProgressService.getInstance();

  const progressMetrics = useMemo(() => {
    const byInstrument = ALL_INSTRUMENTS.reduce((acc, inst) => {
      acc[inst] = progressService.getInstrumentStats(inst);
      return acc;
    }, {} as Record<InstrumentType, ReturnType<typeof progressService.getInstrumentStats>>);

    const overallCompleted = ALL_INSTRUMENTS.reduce(
      (sum, inst) => sum + byInstrument[inst].completedCount,
      0
    );
    const overallTotal = ALL_INSTRUMENTS.reduce(
      (sum, inst) => sum + byInstrument[inst].totalCount,
      0
    );
    const overallPercent =
      overallTotal > 0 ? Math.round((overallCompleted / overallTotal) * 100) : 0;

    const activeStats = byInstrument[activeInstrument];
    const currentLessonNumber = progressService.getCurrentLessonNumber(activeInstrument);
    const activeLessonStatus = progressService.getLessonStatus(
      activeInstrument,
      activeStats.currentLesson.id
    );
    const hasStartedOrCompleted =
      activeStats.completedCount > 0 || activeLessonStatus === 'in_progress';

    const localPracticeMinutes = getTotalPracticeMinutes();
    const sessionDurationSeconds = vibexApiClient
      .getLocalPracticeSessions()
      .reduce((sum, s) => sum + (Number.isFinite(s.durationSeconds) ? s.durationSeconds : 0), 0);
    const sessionMinutes = sessionDurationSeconds > 0 ? Math.round(sessionDurationSeconds / 60) : 0;

    return {
      activeStats,
      currentLessonNumber,
      hasStartedOrCompleted,
      overallCompleted,
      overallTotal,
      overallPercent,
      localPracticeMinutes: Math.max(localPracticeMinutes, sessionMinutes),
    };
  }, [progressService, activeInstrument, refreshTick]);

  const activeKingdom = getKingdomByInstrument(activeInstrument);
  const activeMentor = getMentorForInstrument(activeInstrument);
  const userName = onboardingData?.name?.trim().split(' ')[0] || 'Musician';
  const effectiveStreak = Math.max(0, streakCount, serverStreakDays);
  const effectivePracticeMinutes = Math.max(
    0,
    progressMetrics.localPracticeMinutes,
    serverPracticeMinutes
  );

  const notifications: HomeNotificationItem[] = useMemo(
    () => [
      {
        id: 'next-lesson',
        title: `Up next in ${activeKingdom.name}`,
        body: `Lesson ${progressMetrics.currentLessonNumber}: ${progressMetrics.activeStats.currentLesson.title}`,
        accent: '#F4607B',
        actionLabel: 'Open Map',
        onAction: onNavigateToLearn,
      },
      {
        id: 'mentor-tip',
        title: `${activeMentor === 'vibe' ? 'Vibe' : 'Echo'}'s Practice Tip`,
        body:
          progressMetrics.activeStats.completedCount === 0
            ? `Start Lesson 1 in ${activeKingdom.name} to begin your journey.`
            : `You have completed ${progressMetrics.activeStats.completedCount}/${progressMetrics.activeStats.totalCount} lessons in ${activeKingdom.name}.`,
        accent: '#78C681',
        actionLabel: 'Practice',
        onAction: onNavigateToPractice,
      },
      {
        id: 'practice-summary',
        title: `${effectiveStreak}-Day Streak · ${effectivePracticeMinutes} min`,
        body: `${progressMetrics.overallCompleted} lessons completed across all VIBEX worlds.`,
        accent: '#F6D781',
      },
    ],
    [
      activeKingdom.name,
      activeMentor,
      effectivePracticeMinutes,
      effectiveStreak,
      onNavigateToLearn,
      onNavigateToPractice,
      progressMetrics.activeStats.completedCount,
      progressMetrics.activeStats.currentLesson.title,
      progressMetrics.activeStats.totalCount,
      progressMetrics.currentLessonNumber,
      progressMetrics.overallCompleted,
    ]
  );

  return (
    <div
      className="w-full flex-1 min-h-screen flex flex-col"
      style={{
        background: 'linear-gradient(180deg, #F4EAF9 0%, #FCECF5 100%)',
      }}
    >
      {/* SECTION A: Full-Bleed Edge-to-Edge Fantasy Sky Hero + Locked Vibe & Echo + VIBEXHeader */}
      <MentorHero
        userName={userName}
        notifications={notifications}
        onNavigateToProfile={onNavigateToProfile}
        defaultMentorAvatar={activeMentor}
      />

      {/* BRIGHT PALE LAVENDER-BLUSH LOWER CONTENT SURFACE */}
      <div className="relative z-30 w-full max-w-[440px] md:max-w-[960px] xl:max-w-[1160px] mx-auto px-4 sm:px-6 xl:px-8 -mt-6 sm:-mt-7 md:-mt-6 xl:-mt-8 pb-24 sm:pb-24 xl:pb-8 flex flex-col gap-4 sm:gap-5 md:gap-3.5 lg:gap-4 xl:gap-5">
        {/* SECTIONS B & C: Stacked on Mobile/Tablet (< xl), Side-by-Side (7/5) on Laptop/Desktop (xl+) */}
        <div className="flex flex-col gap-4 sm:gap-5 md:gap-3.5 lg:gap-4 xl:grid xl:grid-cols-12 xl:gap-5 xl:items-stretch">
          <div className="xl:col-span-7">
            <ContinueJourneyCard
              instrument={activeInstrument}
              kingdomName={activeKingdom.name}
              lessonNumber={progressMetrics.currentLessonNumber}
              lessonTitle={progressMetrics.activeStats.currentLesson.title}
              progressPercent={progressMetrics.activeStats.progressPercent}
              completedCount={progressMetrics.activeStats.completedCount}
              totalCount={progressMetrics.activeStats.totalCount}
              hasStartedOrCompleted={progressMetrics.hasStartedOrCompleted}
              onContinue={onNavigateToLearn}
            />
          </div>

          <div className="xl:col-span-5">
            <ProgressSummary
              streakDays={effectiveStreak}
              practiceMinutes={effectivePracticeMinutes}
              overallPercent={progressMetrics.overallPercent}
              completedLessons={progressMetrics.overallCompleted}
            />
          </div>
        </div>

        {/* SECTION D: Recently Played Songs (Max 3 Real Persisted Items or Honest Empty State) */}
        <RecentlyPlayed onSeeAllSongs={onNavigateToSongs} />
      </div>
    </div>
  );
};
