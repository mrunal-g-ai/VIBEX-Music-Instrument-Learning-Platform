/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useInstrument } from '../contexts/InstrumentContext';
import { useAuth } from '../contexts/AuthContext';
import { InstrumentHomeView } from '../components/layout/InstrumentHomeView';
import { GuitarProgressService } from '../services/guitarProgressService';
import { GUITAR_MODULES } from '../data/guitarStructuredCurriculum';
import { GuitarLesson } from '../types/guitarLessons';
import { InteractivePracticeSession } from '../components/practice/InteractivePracticeSession';
import {
  ArrowRight,
  Play,
  Map,
  Clock,
} from 'lucide-react';

interface HomeViewProps {
  onNavigateToLearn: () => void;
  onNavigateToPractice: () => void;
  onNavigateToSongs: () => void;
  onStartLesson: (lesson: GuitarLesson, initialStepIndex?: number) => void;
  streakCount: number;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigateToLearn,
  onNavigateToPractice,
  onNavigateToSongs,
  onStartLesson,
  streakCount,
}) => {
  const { activeInstrument } = useInstrument();
  const { onboardingData } = useAuth();
  
  // Force update when local storage changes for demo purposes
  const [lastUpdate, setLastUpdate] = useState(Date.now());
  const [isEmbeddedPracticeOpen, setIsEmbeddedPracticeOpen] = useState(false);
  
  useEffect(() => {
    const handleStorageChange = () => setLastUpdate(Date.now());
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  if (activeInstrument !== 'guitar') {
    return (
      <InstrumentHomeView
        activeInstrument={activeInstrument}
        onNavigateToLearn={onNavigateToLearn}
        onNavigateToPractice={onNavigateToPractice}
        onNavigateToSongs={onNavigateToSongs}
      />
    );
  }

  const progressService = GuitarProgressService.getInstance();
  const allLessons = GUITAR_MODULES.flatMap((m) => m.lessons);
  const activeLessonState = progressService.getActiveLessonState();
  
  let continueLesson: GuitarLesson | undefined;
  let continueStepIndex = 0;
  let continueStepLabel = '';
  let continueLessonPrefix = 'CONTINUE LEARNING';
  let isNewLesson = false;
  
  if (activeLessonState && progressService.getLessonStatus(activeLessonState.lessonId) !== 'completed' && progressService.getLessonStatus(activeLessonState.lessonId) !== 'mastered') {
    continueLesson = allLessons.find(l => l.id === activeLessonState.lessonId);
    if (continueLesson) {
      continueStepIndex = activeLessonState.stepIndex;
      continueStepLabel = activeLessonState.stepLabel;
    }
  }

  // If no active lesson, or if it was completed, find the next one
  if (!continueLesson) {
    const nextLesson = allLessons.find((l) => progressService.getLessonStatus(l.id) === 'in_progress') ||
      allLessons.find((l) => progressService.getLessonStatus(l.id) === 'not_started');
      
    if (nextLesson) {
      continueLesson = nextLesson;
      const status = progressService.getLessonStatus(nextLesson.id);
      
      if (status === 'not_started') {
        const anyCompleted = allLessons.some(l => progressService.getLessonStatus(l.id) === 'completed' || progressService.getLessonStatus(l.id) === 'mastered');
        if (anyCompleted) {
          continueLessonPrefix = 'NEXT LESSON';
        } else {
          continueLessonPrefix = 'START YOUR LEARNING JOURNEY';
          isNewLesson = true;
        }
      } else {
        continueLessonPrefix = 'CONTINUE LEARNING';
      }
    } else {
      // Fallback
      continueLesson = allLessons[0];
      continueLessonPrefix = 'START YOUR LEARNING JOURNEY';
      isNewLesson = true;
    }
  }

  const currentModule = GUITAR_MODULES.find(m => m.id === continueLesson?.moduleId) || GUITAR_MODULES[0];
  const moduleLessons = currentModule.lessons;

  // Active Practice State
  const activePracticeState = progressService.getActivePracticeState();

  const getTimeGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'GOOD MORNING';
    if (hour < 18) return 'GOOD AFTERNOON';
    return 'GOOD EVENING';
  };

  const userName = onboardingData?.name?.split(' ')[0] || 'Musician';

  return (
    <div className="w-full max-w-3xl mx-auto flex flex-col gap-10 pb-24">
      {/* 1. Header Greeting & Current Context */}
      <div className="flex flex-col gap-2 pt-4">
        <div className="flex items-center gap-2 mb-1">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF8066] shadow-[0_0_10px_rgba(255,128,102,0.5)]" />
          <span className="text-[10px] font-mono font-bold text-[#FF8066] uppercase tracking-widest">
            VIBEX GUITAR
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#F6F4FF] tracking-tight uppercase">
          {getTimeGreeting()}, {userName}
        </h1>
        <p className="text-sm text-[#A9A8BA]">
          Ready for another step?
        </p>
      </div>

      <div className="flex flex-col gap-6">
        {/* 2. CONTINUE LEARNING - PRIMARY HOME FEATURE */}
        {continueLesson && (
          <div className="group relative rounded-3xl bg-gradient-to-br from-[#151725] to-[#0D0E17] border border-[#8067FF]/30 p-1 overflow-hidden shadow-2xl transition-all duration-300 hover:border-[#8067FF]/60 hover:shadow-[#8067FF]/10 hover:-translate-y-1">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#8067FF]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 group-hover:bg-[#8067FF]/10 transition-colors duration-700"></div>
            
            <div className="relative p-6 sm:p-8 rounded-[22px] flex flex-col gap-8 bg-[#151725]/80 backdrop-blur-sm">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1.5 rounded-full bg-[#8067FF]/10 border border-[#8067FF]/20 text-[#A99BFF] text-[10px] font-mono font-bold tracking-widest">
                  {continueLessonPrefix}
                </span>
              </div>

              <div className="flex flex-col gap-2">
                <span className="text-[#A99BFF] font-mono text-xs font-semibold tracking-wide">
                  Lesson {continueLesson.lessonNumber}
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F6F4FF]">
                  {continueLesson.title}
                </h2>
                
                {!isNewLesson && continueStepLabel && (
                  <div className="inline-flex items-center gap-2 mt-3 px-4 py-2 rounded-xl bg-[#0D0E17]/60 border border-[#303348] self-start">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#8067FF] animate-pulse"></div>
                    <span className="text-xs text-[#F6F4FF] font-medium">Continue from <span className="text-[#A99BFF]">{continueStepLabel}</span></span>
                  </div>
                )}
                {isNewLesson && (
                  <p className="text-sm text-[#A9A8BA] mt-2 max-w-md leading-relaxed">
                    {continueLesson.subtitle}
                  </p>
                )}
              </div>

              <button
                onClick={() => onStartLesson(continueLesson!, continueStepIndex)}
                className="w-full sm:w-auto self-start px-8 py-4 rounded-xl bg-[#8067FF] hover:bg-[#6952E6] text-white font-extrabold text-sm flex items-center justify-center gap-3 shadow-lg shadow-[#8067FF]/25 transition-all group-hover:scale-[1.02]"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>{isNewLesson ? 'Start Lesson' : 'Continue Lesson'}</span>
                <ArrowRight className="w-4 h-4 opacity-70 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        )}

        {/* 3. CONTINUE PRACTICE */}
        <div className="group relative rounded-3xl bg-gradient-to-br from-[#151725] to-[#0D0E17] border border-[#FF8066]/30 p-1 overflow-hidden shadow-2xl transition-all duration-300 hover:border-[#FF8066]/60 hover:shadow-[#FF8066]/10 hover:-translate-y-1">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF8066]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 group-hover:bg-[#FF8066]/10 transition-colors duration-700"></div>
          
          <div className="relative p-5 sm:p-7 rounded-[22px] flex flex-col sm:flex-row sm:items-center justify-between gap-6 bg-[#151725]/80 backdrop-blur-sm">
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1.5 rounded-full bg-[#FF8066]/10 border border-[#FF8066]/20 text-[#FF8066] text-[10px] font-mono font-bold tracking-widest">
                  {activePracticeState ? 'CONTINUE PRACTICE' : 'START PRACTICING'}
                </span>
              </div>
              
              <div className="flex flex-col gap-1">
                <h3 className="text-xl font-extrabold text-[#F6F4FF]">
                  {activePracticeState ? activePracticeState.title : 'Build your technique'}
                </h3>
                {activePracticeState ? (
                  <div className="flex items-center gap-3 mt-2 text-xs font-medium text-[#A9A8BA]">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {activePracticeState.duration} min session
                    </span>
                    {activePracticeState.currentRound > 0 && (
                      <span className="flex items-center gap-1 text-[#FF8066]">
                        <span className="w-1 h-1 rounded-full bg-[#FF8066]" />
                        Round {activePracticeState.currentRound}
                      </span>
                    )}
                  </div>
                ) : (
                  <p className="text-sm text-[#A9A8BA] max-w-sm leading-relaxed">
                    Start a focused practice session to build finger strength and rhythm.
                  </p>
                )}
              </div>
            </div>

            <button
              onClick={() => {
                if (activePracticeState) {
                  setIsEmbeddedPracticeOpen(true);
                } else {
                  onNavigateToPractice();
                }
              }}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#FF8066] hover:bg-[#e66c55] text-white font-extrabold text-xs flex items-center justify-center gap-2 shadow-lg shadow-[#FF8066]/20 transition-all group-hover:scale-[1.02] shrink-0"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>{activePracticeState ? 'Continue Practice' : 'Start Practice'}</span>
              <ArrowRight className="w-3.5 h-3.5 opacity-70 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      {/* 4. LEARNING JOURNEY PREVIEW */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <h3 className="text-[10px] font-mono font-bold text-[#A9A8BA] tracking-widest uppercase">Your Learning Journey</h3>
        </div>
        
        <div className="p-5 sm:p-6 rounded-3xl bg-[#151725] border border-[#303348] flex flex-col gap-5">
          <div className="flex items-center w-full relative pt-1 pb-4 px-2 overflow-x-auto no-scrollbar">
            {/* Connecting Line */}
            <div className="absolute top-4 left-4 right-4 h-[1.5px] bg-[#303348] z-0"></div>
            
            <div className="flex items-center justify-between w-full min-w-[300px] z-10 relative">
              {moduleLessons.map((l, idx) => {
                const status = progressService.getLessonStatus(l.id);
                const isCurrent = l.id === continueLesson?.id;
                const isCompleted = status === 'completed' || status === 'mastered';
                
                return (
                  <div key={l.id} className="flex flex-col items-center gap-2 group relative cursor-help">
                    <div 
                      className={`w-5 h-5 rounded-full flex items-center justify-center transition-all duration-300
                        ${isCurrent 
                          ? 'bg-[#8067FF] ring-4 ring-[#8067FF]/20 shadow-[0_0_15px_rgba(128,103,255,0.4)] scale-110' 
                          : isCompleted 
                            ? 'bg-[#45D483]' 
                            : 'bg-[#1D2032] border border-[#303348]'
                        }
                      `}
                    >
                      {isCurrent && <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />}
                    </div>
                    
                    {/* Tooltip on hover (desktop only) */}
                    <div className="absolute -bottom-7 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap text-[9px] font-mono text-[#A9A8BA]">
                      {l.lessonNumber}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          
          <div className="flex items-center justify-between pt-3 border-t border-[#303348]/60">
            <div className="flex items-center gap-2">
              <Map className="w-3.5 h-3.5 text-[#A9A8BA]" />
              <span className="text-[11px] text-[#A9A8BA]">
                <span className="text-[#F6F4FF] font-medium">{currentModule.title}</span> <span className="mx-1">•</span> Lesson {continueLesson?.lessonNumber}
              </span>
            </div>
            <button
              onClick={onNavigateToLearn}
              className="text-[11px] font-semibold text-[#8067FF] hover:text-[#A99BFF] flex items-center gap-1 transition-colors group/link uppercase tracking-wider"
            >
              <span>View Full Journey</span>
              <ArrowRight className="w-3 h-3 group-hover/link:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      {/* Embedded Practice Session Modal */}
      {isEmbeddedPracticeOpen && activePracticeState && (
        <InteractivePracticeSession
          routineTitle={activePracticeState.title}
          totalDurationMinutes={activePracticeState.duration}
          exercises={activePracticeState.exercises}
          initialExerciseIndex={activePracticeState.currentExerciseIndex}
          initialRoundCount={activePracticeState.currentRound}
          onClose={() => setIsEmbeddedPracticeOpen(false)}
          onFinishSession={() => {
            setIsEmbeddedPracticeOpen(false);
          }}
        />
      )}
    </div>
  );
};
