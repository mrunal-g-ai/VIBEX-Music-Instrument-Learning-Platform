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
import { VIBEX_BRAND_TOKENS } from '../theme/brandPalette';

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

  // Optional non-blocking backend /api/profile sync when authenticated (scoped to activeInstrument)
  useEffect(() => {
    let active = true;
    const token = vibexApiClient.getAuthToken();
    if (!token) return;

    vibexApiClient.fetchProfileSummary().then((res) => {
      if (!active || !res.ok || !res.data) return;
      const instBreakdown = res.data.perInstrument?.[activeInstrument];
      const mins =
        instBreakdown !== undefined
          ? instBreakdown.practiceMinutes
          : res.data.totalPracticeMinutes || 0;
      setServerPracticeMinutes(mins);
      if (typeof res.data.streakDays === 'number') {
        setServerStreakDays(res.data.streakDays);
      }
    });

    return () => {
      active = false;
    };
  }, [activeInstrument, refreshTick]);

  const progressService = UnifiedKingdomProgressService.getInstance();

  const progressMetrics = useMemo(() => {
    // Strictly isolate progress & metrics to the user's selected_instrument
    const activeStats = progressService.getInstrumentStats(activeInstrument);
    const currentLessonNumber = progressService.getCurrentLessonNumber(activeInstrument);
    const activeLessonStatus = progressService.getLessonStatus(
      activeInstrument,
      activeStats.currentLesson.id
    );
    const hasStartedOrCompleted =
      activeStats.completedCount > 0 || activeLessonStatus === 'in_progress';

    const instSessions = vibexApiClient
      .getLocalPracticeSessions()
      .filter((s) => {
        const norm = (s.instrument || '').toLowerCase();
        if (activeInstrument === 'keyboard') return norm === 'keyboard' || norm === 'piano';
        return norm === activeInstrument;
      });
    const sessionDurationSeconds = instSessions.reduce(
      (sum, s) => sum + (Number.isFinite(s.durationSeconds) ? s.durationSeconds : 0),
      0
    );
    const sessionMinutes = sessionDurationSeconds > 0 ? Math.round(sessionDurationSeconds / 60) : 0;

    return {
      activeStats,
      currentLessonNumber,
      hasStartedOrCompleted,
      overallCompleted: activeStats.completedCount,
      overallTotal: activeStats.totalCount,
      overallPercent: activeStats.progressPercent,
      localPracticeMinutes: sessionMinutes,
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
        body: `${progressMetrics.overallCompleted} of ${progressMetrics.overallTotal} lessons completed in ${activeKingdom.name}.`,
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
        background: VIBEX_BRAND_TOKENS.homeCanvasBg,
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

        {/* SECTION D: Recently Played Songs (Scoped to user's selected_instrument) */}
        <RecentlyPlayed
          onSeeAllSongs={onNavigateToSongs}
          activeInstrument={activeInstrument}
        />
      </div>
    </div>
  );
};
