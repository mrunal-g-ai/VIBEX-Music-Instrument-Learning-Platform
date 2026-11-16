/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { BottomNav } from './components/layout/BottomNav';
import { HomeView } from './views/HomeView';
import { LearnView } from './views/LearnView';
import { PracticeView } from './views/PracticeView';
import { SongsView } from './views/SongsView';
import { ProfileView } from './views/ProfileView';
import { OnboardingView } from './views/OnboardingView';
import { FullScreenLessonView } from './components/lessons/FullScreenLessonView';
import { Lesson1_1Player } from './components/lessons/Lesson1_1Player';
import { GuitarLesson } from './types/guitarLessons';
import { useAuth } from './contexts/AuthContext';
import { useInstrument } from './contexts/InstrumentContext';
import { MusicalKingdomAdventureView } from './components/kingdoms/MusicalKingdomAdventureView';
import { InstrumentTransitionOverlay } from './components/theme/InstrumentTransitionOverlay';
import { PianoLearnView } from './components/piano/PianoLearnView';
import { PianoPracticeStudio } from './components/piano/PianoPracticeStudio';
import { PianoLesson } from './types/pianoKingdom';
import { getPianoKingdomLessonById, getAllPianoKingdomLessons } from './data/pianoKingdomCurriculum';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [streakCount, setStreakCount] = useState<number>(7);
  const [activeFullScreenLesson, setActiveFullScreenLesson] = useState<GuitarLesson | null>(null);
  const [activeLessonInitialStep, setActiveLessonInitialStep] = useState<number>(0);
  const [pianoLearnLesson, setPianoLearnLesson] = useState<PianoLesson | null>(null);
  const [pianoPracticeLesson, setPianoPracticeLesson] = useState<PianoLesson | null>(null);

  const { isAuthenticated } = useAuth();
  const { activeInstrument, setActiveInstrument, theme } = useInstrument();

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

      {/* Top Navbar */}
      <Navbar
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        streakCount={streakCount}
      />

      {/* Main Responsive Canvas Viewport */}
      <main className="flex-1 flex justify-center w-full px-4 sm:px-6 py-6 overflow-x-hidden">
        <div className="w-full max-w-7xl">
          {currentTab === 'home' && (
            <HomeView
              onNavigateToLearn={() => setCurrentTab('map')}
              onNavigateToPractice={() => setCurrentTab('practice')}
              onNavigateToSongs={() => setCurrentTab('songs')}
              onStartLesson={(lesson, initialStepIndex = 0) => {
                setActiveLessonInitialStep(initialStepIndex);
                setActiveFullScreenLesson(lesson);
              }}
              streakCount={streakCount}
            />
          )}

          {currentTab === 'learn' && (
            <LearnView onNavigateToPractice={() => setCurrentTab('practice')} />
          )}

          {currentTab === 'practice' && (
            <PracticeView
              onNavigateToLearn={() => setCurrentTab('map')}
              onNavigateToSongs={() => setCurrentTab('songs')}
            />
          )}

          {currentTab === 'map' && (
            pianoLearnLesson ? (
              <PianoLearnView
                lesson={pianoLearnLesson}
                onStartPractice={(l) => {
                  setPianoLearnLesson(null);
                  setPianoPracticeLesson(l);
                }}
                onBackToMap={() => setPianoLearnLesson(null)}
              />
            ) : pianoPracticeLesson ? (
              <PianoPracticeStudio
                lesson={pianoPracticeLesson}
                onBackToMap={() => setPianoPracticeLesson(null)}
                onOpenLearn={(l) => {
                  setPianoPracticeLesson(null);
                  setPianoLearnLesson(l);
                }}
                onSelectNextLesson={(next) => setPianoPracticeLesson(next)}
              />
            ) : (
              <MusicalKingdomAdventureView
                activeInstrument={activeInstrument}
                onSelectInstrument={setActiveInstrument}
                onSelectLearn={(lesson) => {
                  if (lesson.instrument === 'keyboard') {
                    const pkLesson =
                      getPianoKingdomLessonById(lesson.id) ||
                      getAllPianoKingdomLessons()[0];
                    setPianoLearnLesson(pkLesson);
                  } else {
                    setCurrentTab('practice');
                  }
                }}
                onSelectPractice={(lesson) => {
                  if (lesson.instrument === 'keyboard') {
                    const pkLesson =
                      getPianoKingdomLessonById(lesson.id) ||
                      getAllPianoKingdomLessons()[0];
                    setPianoPracticeLesson(pkLesson);
                  } else {
                    setCurrentTab('practice');
                  }
                }}
              />
            )
          )}

          {currentTab === 'songs' && <SongsView />}

          {currentTab === 'profile' && <ProfileView streakCount={streakCount} />}
        </div>
      </main>

      {/* Full-Screen Lesson View (When opened from Home or Learn) */}
      {activeFullScreenLesson && activeFullScreenLesson.id === 'lesson_1_1' ? (
        <Lesson1_1Player
          initialStageIndex={activeLessonInitialStep}
          onClose={() => setActiveFullScreenLesson(null)}
          onComplete={() => {
            setActiveFullScreenLesson(null);
          }}
          onNavigateToPractice={(skill) => {
            setActiveFullScreenLesson(null);
            setCurrentTab('practice');
          }}
        />
      ) : activeFullScreenLesson ? (
        <FullScreenLessonView
          lesson={activeFullScreenLesson}
          initialStepIndex={activeLessonInitialStep}
          onClose={() => setActiveFullScreenLesson(null)}
          onLessonCompleted={(lessonId) => {
            setActiveFullScreenLesson(null);
          }}
          onNavigateToPractice={(skill) => {
            setActiveFullScreenLesson(null);
            setCurrentTab('practice');
          }}
          onNavigateToLearn={() => {
            setActiveFullScreenLesson(null);
            setCurrentTab('learn');
          }}
        />
      ) : null}

      {/* Mobile Bottom Navigation */}
      <div className="block md:hidden">
        <BottomNav
          currentTab={currentTab}
          onSelectTab={setCurrentTab}
        />
      </div>
    </div>
  );
}
