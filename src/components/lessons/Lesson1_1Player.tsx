/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { GuitarProgressService } from '../../services/guitarProgressService';
import { VibexAudioEngine } from '../../services/audioEngine';
import { VibexLessonVideoPlayer } from './VibexLessonVideoPlayer';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  X,
  Award,
  Sparkles,
} from 'lucide-react';

interface Lesson1_1PlayerProps {
  onClose: () => void;
  onComplete: () => void;
  onNavigateToPractice?: (skillName?: string) => void;
  initialStageIndex?: number;
}

export interface GuitarBasicsVideoStep {
  stepNumber: number; // 1 to 8
  title: string;
  videoSrc: string;
}

export const GUITAR_BASICS_STEPS: GuitarBasicsVideoStep[] = [
  {
    stepNumber: 1,
    title: 'What Is a Guitar?',
    videoSrc: '/assets/videos/guitar/lessons/lesson_1_1_01_what_is_a_guitar.mp4',
  },
  {
    stepNumber: 2,
    title: 'Guitar Anatomy',
    videoSrc: '/assets/videos/guitar/lessons/lesson_1_1_02_guitar_anatomy.mp4',
  },
  {
    stepNumber: 3,
    title: 'Six Strings and Their Names',
    videoSrc: '/assets/videos/guitar/lessons/lesson_1_1_03_six_strings.mp4',
  },
  {
    stepNumber: 4,
    title: 'How to Hold the Guitar',
    videoSrc: '/assets/videos/guitar/lessons/lesson_1_1_04_hold_the_guitar.mp4',
  },
  {
    stepNumber: 5,
    title: 'How to Hold the Pick',
    videoSrc: '/assets/videos/guitar/lessons/lesson_1_1_05_hold_the_pick.mp4',
  },
  {
    stepNumber: 6,
    title: 'How to Play With the Pick',
    videoSrc: '/assets/videos/guitar/lessons/lesson_1_1_06_play_with_the_pick.mp4',
  },
  {
    stepNumber: 7,
    title: 'Your First Guitar Sound',
    videoSrc: '/assets/videos/guitar/lessons/lesson_1_1_07_first_guitar_sound.mp4',
  },
  {
    stepNumber: 8,
    title: 'Left-Hand Position',
    videoSrc: '/assets/videos/guitar/lessons/lesson_1_1_08_left_hand_position.mp4',
  },
];

export const Lesson1_1Player: React.FC<Lesson1_1PlayerProps> = ({
  onClose,
  onComplete,
  onNavigateToPractice,
  initialStageIndex = 0,
}) => {
  // Clamped step index between 0 and 7
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(() => {
    const idx = typeof initialStageIndex === 'number' ? initialStageIndex : 0;
    return Math.max(0, Math.min(idx, GUITAR_BASICS_STEPS.length - 1));
  });

  // Sync when initialStageIndex changes (e.g. resuming from Home)
  useEffect(() => {
    if (typeof initialStageIndex === 'number') {
      setCurrentStepIndex(Math.max(0, Math.min(initialStageIndex, GUITAR_BASICS_STEPS.length - 1)));
    }
  }, [initialStageIndex]);

  const [isCompletedModalOpen, setIsCompletedModalOpen] = useState<boolean>(false);

  const progressService = GuitarProgressService.getInstance();
  const audioEngine = VibexAudioEngine.getInstance();

  const currentStep = GUITAR_BASICS_STEPS[currentStepIndex];

  // Save active lesson step in Learn progress system
  useEffect(() => {
    progressService.markLessonStarted('lesson_1_1');
    progressService.saveActiveLessonState(
      'lesson_1_1',
      currentStepIndex,
      `Step ${currentStepIndex + 1}`
    );
  }, [currentStepIndex, progressService]);

  const handleNextStep = () => {
    if (currentStepIndex < GUITAR_BASICS_STEPS.length - 1) {
      setCurrentStepIndex((prev) => prev + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex((prev) => prev - 1);
    }
  };

  const handleExit = () => {
    // Explicitly persist step upon exit
    progressService.saveActiveLessonState(
      'lesson_1_1',
      currentStepIndex,
      `Step ${currentStepIndex + 1}`
    );
    onClose();
  };

  const handleCompleteLesson = () => {
    progressService.markLessonCompleted('lesson_1_1', {
      skillName: 'Guitar Basics',
      category: 'Technique',
      defaultBpm: 60,
    });
    progressService.clearActiveLessonState();
    audioEngine.playCelebrationChime();
    setIsCompletedModalOpen(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#0D0E17] text-[#F6F4FF] flex flex-col justify-between select-none">
      {/* 1. MINIMAL PERSISTENT TOP HEADER */}
      <header className="w-full px-4 sm:px-8 py-4 border-b border-[#303348] flex items-center justify-between bg-[#151725]/60 backdrop-blur-md z-30">
        {/* Left: Exit button */}
        <button
          onClick={handleExit}
          className="flex items-center gap-2 p-2 rounded-xl text-[#A9A8BA] hover:text-[#F6F4FF] hover:bg-[#1D2032] transition-colors"
          title="Exit Guitar Basics"
        >
          <X className="w-5 h-5" />
          <span className="hidden sm:inline text-xs font-mono font-bold tracking-wider">
            EXIT
          </span>
        </button>

        {/* Center: Minimal Navigation & Progress */}
        <div className="flex flex-col items-center gap-1.5">
          <div className="flex items-center gap-3">
            <span className="text-[11px] font-mono font-extrabold tracking-widest text-[#FF8066] uppercase">
              GUITAR BASICS
            </span>
            <span className="text-[#303348]">·</span>
            <span className="text-xs font-bold text-[#F6F4FF]">
              Step {currentStep.stepNumber} / {GUITAR_BASICS_STEPS.length}
            </span>
          </div>

          {/* Compact Progress Dots Indicator: ● ● ● ○ ○ ○ ○ ○ */}
          <div className="flex items-center gap-1.5">
            {GUITAR_BASICS_STEPS.map((step, idx) => (
              <button
                key={step.stepNumber}
                onClick={() => setCurrentStepIndex(idx)}
                className="p-0.5 focus:outline-none"
                title={`Step ${step.stepNumber}: ${step.title}`}
              >
                <div
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === currentStepIndex
                      ? 'w-6 bg-[#8067FF] shadow-sm shadow-[#8067FF]/50'
                      : idx < currentStepIndex
                      ? 'w-2 bg-[#54D6C3]'
                      : 'w-2 bg-[#303348]'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Right: Step Title */}
        <div className="text-right">
          <span className="text-xs text-[#A9A8BA] font-medium hidden sm:block">
            {currentStep.title}
          </span>
          <span className="text-[11px] font-mono font-bold text-[#A99BFF] sm:hidden">
            {currentStep.stepNumber}/8
          </span>
        </div>
      </header>

      {/* 2. MAIN CENTER: SINGLE FULL-SCREEN VIDEO PLAYER */}
      <main className="flex-1 flex items-center justify-center p-3 sm:p-6 w-full max-w-6xl mx-auto overflow-hidden">
        <VibexLessonVideoPlayer
          key={currentStep.videoSrc}
          src={currentStep.videoSrc}
          className="w-full"
        />
      </main>

      {/* 3. MINIMAL PERSISTENT BOTTOM NAVIGATION BAR */}
      <footer className="w-full px-4 sm:px-8 py-4 border-t border-[#303348] flex items-center justify-between bg-[#151725]/60 backdrop-blur-md z-30">
        {/* Left: Back button returns to previous step inside the same lesson */}
        <div>
          {currentStepIndex > 0 ? (
            <button
              onClick={handlePrevStep}
              className="px-4 sm:px-5 py-2.5 rounded-xl bg-[#151725] hover:bg-[#1D2032] border border-[#303348] text-[#F6F4FF] font-bold text-xs flex items-center gap-2 transition-all hover:border-[#8067FF]/50"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
          ) : (
            <button
              onClick={handleExit}
              className="px-4 py-2.5 rounded-xl text-xs text-[#A9A8BA] hover:text-[#F6F4FF] transition-colors"
            >
              Exit Lesson
            </button>
          )}
        </div>

        {/* Center: Step description */}
        <div className="text-center font-mono text-xs text-[#A9A8BA] hidden sm:block">
          Step {currentStep.stepNumber} of {GUITAR_BASICS_STEPS.length}
        </div>

        {/* Right: Next or Complete Button */}
        <div>
          {currentStepIndex < GUITAR_BASICS_STEPS.length - 1 ? (
            <button
              onClick={handleNextStep}
              className="px-6 sm:px-7 py-3 rounded-xl bg-[#8067FF] hover:bg-[#6952E6] text-white font-extrabold text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-[#8067FF]/30 transition-all hover:scale-[1.02] active:scale-95"
            >
              <span>Next</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleCompleteLesson}
              className="px-6 sm:px-8 py-3 rounded-xl bg-[#54D6C3] hover:bg-[#43c4b1] text-[#0D0E17] font-black text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-[#54D6C3]/30 transition-all hover:scale-[1.02] active:scale-95"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Complete Guitar Basics</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </footer>

      {/* 4. COMPLETION CELEBRATION MODAL */}
      {isCompletedModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#0D0E17]/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#151725] border border-[#303348] rounded-3xl p-6 sm:p-8 flex flex-col items-center text-center shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 rounded-2xl bg-[#54D6C3]/15 border border-[#54D6C3]/30 flex items-center justify-center mb-4 text-[#54D6C3]">
              <Award className="w-8 h-8" />
            </div>

            <div className="flex items-center gap-1.5 mb-2">
              <Sparkles className="w-4 h-4 text-[#FF8066]" />
              <span className="text-[11px] font-mono font-bold tracking-widest text-[#FF8066] uppercase">
                LESSON COMPLETED
              </span>
            </div>

            <h3 className="text-2xl font-black text-[#F6F4FF] tracking-tight">
              Guitar Basics Complete!
            </h3>

            <p className="text-xs sm:text-sm text-[#A9A8BA] mt-2 leading-relaxed">
              Congratulations! You have completed all 8 video steps of your foundational Guitar introduction.
            </p>

            <div className="w-full mt-6 flex flex-col gap-3">
              {onNavigateToPractice && (
                <button
                  onClick={() => {
                    setIsCompletedModalOpen(false);
                    onComplete();
                    onNavigateToPractice('Guitar Basics');
                  }}
                  className="w-full py-3.5 rounded-xl bg-[#8067FF] hover:bg-[#6952E6] text-white font-extrabold text-xs flex items-center justify-center gap-2 shadow-lg shadow-[#8067FF]/25 transition-all hover:scale-[1.02]"
                >
                  <span>Go to Practice Studio</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}

              <button
                onClick={() => {
                  setIsCompletedModalOpen(false);
                  onComplete();
                }}
                className="w-full py-3 rounded-xl bg-[#1D2032] hover:bg-[#25293d] border border-[#303348] text-[#F6F4FF] font-bold text-xs transition-colors"
              >
                Back to Curriculum
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
