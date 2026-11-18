/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useCallback } from 'react';
import { Navbar } from './components/layout/Navbar';
import { BottomNav } from './components/layout/BottomNav';
import { HomeView } from './views/HomeView';
import { PracticeView } from './views/PracticeView';
import { SongsView } from './views/SongsView';
import { ProfileView } from './views/ProfileView';
import { OnboardingView } from './views/OnboardingView';
import { FullScreenLessonView } from './components/lessons/FullScreenLessonView';
import { Lesson1_1Player } from './components/lessons/Lesson1_1Player';
import { GuitarLesson } from './types/guitarLessons';
import { useAuth } from './contexts/AuthContext';
import { useInstrument } from './contexts/InstrumentContext';
import { VibexUnityWorldExplorer } from './components/worlds/VibexUnityWorldExplorer';
import { InstrumentTransitionOverlay } from './components/theme/InstrumentTransitionOverlay';
import { MagicalFloatingNotes } from './components/common/MagicalFloatingNotes';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [streakCount] = useState<number>(7);
  const [activeFullScreenLesson, setActiveFullScreenLesson] = useState<GuitarLesson | null>(null);
  const [activeLessonInitialStep, setActiveLessonInitialStep] = useState<number>(0);

  const { isAuthenticated } = useAuth();
  const { activeInstrument, theme } = useInstrument();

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

  return (
    <div
      className="min-h-screen flex flex-col antialiased transition-colors duration-300"
      style={{
        backgroundColor: theme.palette.bgMain,
        color: theme.palette.textPrimary,
      }}
    >
      {/* Global Instrument Transition Overlay */}
      <InstrumentTransitionOverlay />

      {/* Ambient Magical Floating Musical Notes */}
      <MagicalFloatingNotes count={16} />

      {/* Top Navbar (HOME | MAP | PRACTICE | PROFILE) */}
      <Navbar
        currentTab={currentTab === 'songs' ? 'practice' : currentTab}
        onSelectTab={handleSelectTab}
        streakCount={streakCount}
      />

      {/* Main Responsive Canvas Viewport */}
      <main className="flex-1 flex justify-center w-full px-4 sm:px-6 py-6 overflow-x-hidden">
        <div className="w-full max-w-7xl">
          {currentTab === 'home' && (
            <HomeView
              onNavigateToLearn={() => handleSelectTab('map')}
              onNavigateToPractice={() => handleSelectTab('practice')}
              onNavigateToSongs={() => handleSelectTab('songs')}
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
            />
          )}

          {currentTab === 'practice' && (
            <PracticeView
              onNavigateToLearn={() => handleSelectTab('map')}
              onNavigateToSongs={() => handleSelectTab('songs')}
            />
          )}

          {currentTab === 'songs' && <SongsView />}

          {currentTab === 'profile' && <ProfileView streakCount={streakCount} />}
        </div>
      </main>

      {/* Preserved Full-Screen Interactive Lesson Players */}
      {activeFullScreenLesson && activeFullScreenLesson.id === 'lesson_1_1' ? (
        <Lesson1_1Player
          initialStageIndex={activeLessonInitialStep}
          onClose={() => setActiveFullScreenLesson(null)}
          onComplete={() => {
            setActiveFullScreenLesson(null);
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

      {/* Mobile Bottom Navigation (HOME | MAP | PRACTICE | PROFILE) */}
      <div className="block md:hidden">
        <BottomNav
          currentTab={currentTab === 'songs' ? 'practice' : currentTab}
          onSelectTab={handleSelectTab}
        />
      </div>
    </div>
  );
}
