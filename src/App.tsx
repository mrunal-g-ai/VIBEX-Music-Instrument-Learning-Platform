/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useCallback, useEffect } from 'react';
import { Navbar } from './components/layout/Navbar';
import { ResponsiveNavigation } from './components/layout/ResponsiveNavigation';
import { HomeView } from './views/HomeView';
import { PracticeView } from './views/PracticeView';
import { SongsView } from './views/SongsView';
import { AchievementsView } from './views/AchievementsView';
import { ProfileView } from './views/ProfileView';
import { OnboardingView } from './views/OnboardingView';
import { FullScreenLessonView } from './components/lessons/FullScreenLessonView';
import { Lesson1_1Player } from './components/lessons/Lesson1_1Player';
import { GuitarLesson } from './types/guitarLessons';
import { InstrumentType } from './types/vibex';
import { useAuth } from './contexts/AuthContext';
import { useInstrument } from './contexts/InstrumentContext';
import { VibexUnityWorldExplorer } from './components/worlds/VibexUnityWorldExplorer';
import { InstrumentTransitionOverlay } from './components/theme/InstrumentTransitionOverlay';
import { MagicalFloatingNotes } from './components/common/MagicalFloatingNotes';
import { UnifiedKingdomProgressService } from './services/unifiedKingdomProgressService';
import { getKingdomByInstrument } from './data/kingdoms/kingdomRegistry';
import { VIBEX_BRAND_TOKENS } from './theme/brandPalette';

const ALL_INSTRUMENTS: InstrumentType[] = [
  'keyboard',
  'guitar',
  'violin',
  'bansuri',
];

/**
 * Derives an honest musical streak from real completed lessons and active dates
 * stored in UnifiedKingdomProgressService. Returns 0 for a fresh user with no
 * completed lessons, or 1+ consecutive active days once lessons are completed.
 */
function computeHonestStreak(): number {
  const progressService = UnifiedKingdomProgressService.getInstance();
  const activeDates = new Set<string>();
  let totalCompleted = 0;

  for (const inst of ALL_INSTRUMENTS) {
    const kingdom = getKingdomByInstrument(inst);
    for (const lesson of kingdom.lessons) {
      const entry = progressService.getLessonProgress(lesson.id);
      if (entry) {
        totalCompleted += 1;
        if (entry.completedAt) {
          const dayKey = entry.completedAt.slice(0, 10);
          if (dayKey) activeDates.add(dayKey);
        }
      }
    }
  }

  if (totalCompleted === 0) {
    return 0;
  }

  if (activeDates.size === 0) {
    return 1;
  }

  const sortedDays = Array.from(activeDates).sort();
  let streak = 1;
  for (let i = sortedDays.length - 1; i > 0; i--) {
    const currMs = new Date(`${sortedDays[i]}T00:00:00Z`).getTime();
    const prevMs = new Date(`${sortedDays[i - 1]}T00:00:00Z`).getTime();
    const diffDays = Math.round((currMs - prevMs) / 86_400_000);
    if (diffDays === 1) {
      streak += 1;
    } else if (diffDays > 1) {
      break;
    }
  }

  return streak;
}

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [streakCount, setStreakCount] = useState<number>(() =>
    computeHonestStreak()
  );
  const [activeFullScreenLesson, setActiveFullScreenLesson] = useState<GuitarLesson | null>(null);
  const [activeLessonInitialStep, setActiveLessonInitialStep] = useState<number>(0);
  const [pendingSongIdToOpen, setPendingSongIdToOpen] = useState<string | null>(null);

  const { isAuthenticated } = useAuth();
  const { activeInstrument, hasSelectedInstrument, theme } = useInstrument();

  const refreshStreak = useCallback(() => {
    setStreakCount(computeHonestStreak());
  }, []);

  useEffect(() => {
    refreshStreak();
    window.addEventListener('vibex:progress-updated', refreshStreak);
    window.addEventListener('vibex:instrument-changed', refreshStreak);
    window.addEventListener('storage', refreshStreak);
    return () => {
      window.removeEventListener('vibex:progress-updated', refreshStreak);
      window.removeEventListener('vibex:instrument-changed', refreshStreak);
      window.removeEventListener('storage', refreshStreak);
    };
  }, [refreshStreak, currentTab, isAuthenticated, activeInstrument]);

  // Backward compatibility: redirect any obsolete 'learn' route directly to the Adventure Map
  const handleSelectTab = useCallback((tab: string) => {
    if (tab === 'learn') {
      setCurrentTab('map');
      return;
    }
    setCurrentTab(tab);
  }, []);

  if (!isAuthenticated) {
    return <OnboardingView />;
  }

  if (!hasSelectedInstrument) {
    return <OnboardingView onlyInstrumentSelection />;
  }

  const showMobileTopNavbar =
    currentTab !== 'home' && currentTab !== 'map';

  return (
    <div
      className={
        currentTab === 'map'
          ? 'h-[100dvh] overflow-hidden antialiased transition-colors duration-300'
          : 'min-h-[100dvh] antialiased transition-colors duration-300'
      }
      style={{
        backgroundColor: 'transparent',
        color: theme.palette.textPrimary,
      }}
    >
      {/* Global Instrument Transition Overlay */}
      <InstrumentTransitionOverlay />

      {/* Ambient Magical Floating Musical Notes (non-map, non-home views; Home & Map render their own sky FX) */}
      {currentTab !== 'map' && currentTab !== 'home' && <MagicalFloatingNotes count={14} />}

      {/* Unified Responsive Navigation Shell (Plum Purple 5-item Sidebar on xl+, 5-item Bottom Dock on < xl) */}
      <ResponsiveNavigation
        currentTab={currentTab}
        onSelectTab={handleSelectTab}
      >
        {/* Compact < xl top bar ONLY for non-Home, non-Map tabs (Sidebar replaces top bar on xl+) */}
        {showMobileTopNavbar && (
          <Navbar
            currentTab={currentTab}
            onSelectTab={handleSelectTab}
            streakCount={streakCount}
          />
        )}

        {/* Main Responsive Canvas Viewport (100% Full-Bleed Edge-to-Edge on Home & Map Tabs; Blue Lagoon on Profile & Practice) */}
        <main
          className={
            currentTab === 'map'
              ? 'flex-1 min-h-0 h-[100dvh] flex flex-col w-full max-w-none px-0 py-0 overflow-hidden'
              : currentTab === 'home'
              ? 'flex-1 flex flex-col w-full max-w-none px-0 py-0 overflow-x-hidden'
              : 'flex-1 min-h-screen flex justify-center w-full px-4 sm:px-6 xl:px-8 py-6 pb-28 xl:pb-10 overflow-x-hidden'
          }
          style={
            currentTab === 'profile' || currentTab === 'practice'
              ? { background: VIBEX_BRAND_TOKENS.blueLagoonSectionBg }
              : undefined
          }
        >
          <div
            className={
              currentTab === 'map'
                ? 'w-full max-w-none flex-1 min-h-0 h-full flex flex-col'
                : currentTab === 'home'
                ? 'w-full max-w-none flex-1 flex flex-col'
                : 'w-full max-w-7xl'
            }
          >
            {currentTab === 'home' && (
              <HomeView
                onNavigateToLearn={() => handleSelectTab('map')}
                onNavigateToPractice={() => handleSelectTab('practice')}
                onNavigateToSongs={() => handleSelectTab('songs')}
                onNavigateToProfile={() => handleSelectTab('profile')}
                onStartLesson={(lesson, initialStepIndex = 0) => {
                  setActiveLessonInitialStep(initialStepIndex);
                  setActiveFullScreenLesson(lesson);
                }}
                streakCount={streakCount}
              />
            )}

            {currentTab === 'map' && (
              <VibexUnityWorldExplorer
                activeInstrument={activeInstrument}
                onNavigateToPractice={() => handleSelectTab('practice')}
                onNavigateToSong={(songId) => {
                  setPendingSongIdToOpen(songId);
                  handleSelectTab('songs');
                }}
              />
            )}

            {currentTab === 'practice' && (
              <PracticeView
                onNavigateToLearn={() => handleSelectTab('map')}
                onNavigateToSongs={() => handleSelectTab('songs')}
              />
            )}

            {currentTab === 'songs' && (
              <SongsView
                initialSongId={pendingSongIdToOpen}
                onConsumedInitialSong={() => setPendingSongIdToOpen(null)}
              />
            )}

            {currentTab === 'achievements' && (
              <AchievementsView
                streakCount={streakCount}
                onNavigateToMap={() => handleSelectTab('map')}
                onNavigateToPractice={() => handleSelectTab('practice')}
                onNavigateToSongs={() => handleSelectTab('songs')}
              />
            )}

            {currentTab === 'profile' && <ProfileView streakCount={streakCount} />}
          </div>
        </main>
      </ResponsiveNavigation>

      {/* Preserved Full-Screen Interactive Lesson Players */}
      {activeFullScreenLesson && activeFullScreenLesson.id === 'lesson_1_1' ? (
        <Lesson1_1Player
          initialStageIndex={activeLessonInitialStep}
          onClose={() => setActiveFullScreenLesson(null)}
          onComplete={() => {
            setActiveFullScreenLesson(null);
            refreshStreak();
          }}
          onNavigateToPractice={() => {
            setActiveFullScreenLesson(null);
            handleSelectTab('practice');
          }}
        />
      ) : activeFullScreenLesson ? (
        <FullScreenLessonView
          lesson={activeFullScreenLesson}
          initialStepIndex={activeLessonInitialStep}
          onClose={() => setActiveFullScreenLesson(null)}
          onLessonCompleted={() => {
            setActiveFullScreenLesson(null);
            refreshStreak();
          }}
          onNavigateToPractice={() => {
            setActiveFullScreenLesson(null);
            handleSelectTab('practice');
          }}
          onNavigateToLearn={() => {
            setActiveFullScreenLesson(null);
            handleSelectTab('map');
          }}
        />
      ) : null}
    </div>
  );
}
