/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  PracticeMapLesson,
  PRACTICE_MAP_LEVELS,
} from '../../types/practiceMapCurriculum';
import { PracticeMapProgressService } from '../../services/practiceMapProgressService';
import { PracticeDiagramViewer } from './PracticeDiagramViewer';
import {
  X,
  CheckCircle2,
  Clock,
  ArrowRight,
  BookOpen,
  Target,
  AlertTriangle,
  Lightbulb,
  HelpCircle,
  Award,
  Sparkles,
  RotateCcw,
  Compass,
} from 'lucide-react';

interface MinimalistLessonModalProps {
  lesson: PracticeMapLesson;
  onClose: () => void;
  onNavigateToLesson: (lessonId: string) => void;
  onLessonCompleted?: (lessonId: string) => void;
}

export const MinimalistLessonModal: React.FC<MinimalistLessonModalProps> = ({
  lesson,
  onClose,
  onNavigateToLesson,
  onLessonCompleted,
}) => {
  const progressService = PracticeMapProgressService.getInstance();
  const isInitiallyCompleted = progressService.isLessonCompleted(lesson.id);

  // Quiz state
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [isCompleted, setIsCompleted] = useState<boolean>(isInitiallyCompleted);
  const [activeTab, setActiveTab] = useState<'theory' | 'diagram' | 'drills' | 'quiz'>('theory');

  const levelInfo = PRACTICE_MAP_LEVELS.find((l) => l.id === lesson.level);

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex,
    }));
  };

  const calculateQuizScore = (): number => {
    if (!lesson.quiz || lesson.quiz.length === 0) return 100;
    let correctCount = 0;
    lesson.quiz.forEach((q) => {
      if (selectedAnswers[q.id] === q.correctIndex) {
        correctCount++;
      }
    });
    return Math.round((correctCount / lesson.quiz.length) * 100);
  };

  const allQuestionsAnswered =
    lesson.quiz.length === 0 ||
    lesson.quiz.every((q) => selectedAnswers[q.id] !== undefined);

  const quizScore = calculateQuizScore();
  const isPassing = quizScore >= lesson.completionRequirements.minQuizScorePercent;

  const handleCompleteLesson = () => {
    progressService.markLessonCompleted(lesson.id, lesson.instrument, quizScore, lesson.estimatedMinutes * 60);
    setIsCompleted(true);
    if (onLessonCompleted) {
      onLessonCompleted(lesson.id);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-4xl max-h-[92vh] flex flex-col bg-[#0D0F1A] border border-[#23263E] rounded-2xl shadow-2xl overflow-hidden text-[#F1F3FB]">
        {/* Top Header Bar */}
        <header className="flex items-center justify-between px-6 py-4 border-b border-[#1F2237] bg-[#121422]">
          <div className="flex items-center gap-3">
            <span
              className="text-xs font-mono uppercase tracking-wider px-2.5 py-1 rounded-md font-semibold text-white"
              style={{ backgroundColor: levelInfo?.accentColor || '#8067FF' }}
            >
              {lesson.instrument.toUpperCase()} • {levelInfo?.badge || 'Level'}
            </span>
            <span className="text-xs font-mono text-[#8C92B5]">
              Lesson {lesson.lessonNumber}
            </span>
            {isCompleted && (
              <span className="flex items-center gap-1 text-xs text-[#34D399] font-medium bg-[#064E3B]/40 px-2 py-0.5 rounded border border-[#059669]/50">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Completed
              </span>
            )}
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-xs text-[#8C92B5]">
              <Clock className="w-3.5 h-3.5" />
              <span>{lesson.estimatedMinutes} min</span>
            </div>
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="p-1.5 rounded-lg text-[#8C92B5] hover:text-white hover:bg-[#1E2238] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* Title Area */}
        <div className="px-6 pt-5 pb-3 border-b border-[#1A1D30] bg-[#0E101D]">
          <div className="flex flex-col gap-1">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              {lesson.title}
            </h2>
            <p className="text-sm text-[#9CA3AF] leading-relaxed">
              {lesson.subtitle}
            </p>
          </div>

          {/* Section Navigation Tabs */}
          <div className="flex items-center gap-2 mt-4 overflow-x-auto pb-1">
            {[
              { id: 'theory', label: '1. Theory & Concepts', icon: BookOpen },
              { id: 'diagram', label: '2. Diagrams & Steps', icon: Compass },
              { id: 'drills', label: '3. Practice Drills', icon: Target },
              { id: 'quiz', label: '4. Quiz & Complete', icon: Award },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
                    isActive
                      ? 'bg-[#8067FF] text-white shadow-sm shadow-[#8067FF]/30'
                      : 'text-[#8C92B5] hover:text-white hover:bg-[#181B2D]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* TAB 1: THEORY & CONCEPTS */}
          {activeTab === 'theory' && (
            <div className="flex flex-col gap-6 animate-fade-in">
              {/* 2. Learning Objectives */}
              <div className="p-4 rounded-xl bg-[#131525] border border-[#232742]">
                <h3 className="text-xs font-mono uppercase tracking-wider font-semibold text-[#8067FF] mb-3 flex items-center gap-2">
                  <Target className="w-4 h-4 text-[#8067FF]" />
                  2. Actionable Learning Objectives
                </h3>
                <ul className="space-y-2">
                  {lesson.learningObjectives.map((obj, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-[#D1D5DB]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#8067FF] mt-2 flex-shrink-0" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 3. Prerequisites */}
              {lesson.prerequisites && lesson.prerequisites.length > 0 && (
                <div className="flex items-center gap-2 flex-wrap text-xs text-[#8C92B5]">
                  <span className="font-mono uppercase">Prerequisites:</span>
                  {lesson.prerequisites.map((prereqId, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded bg-[#181B2E] border border-[#282C48] text-[#C4C8E0] font-mono text-[11px]"
                    >
                      {prereqId}
                    </span>
                  ))}
                </div>
              )}

              {/* 4. Detailed Theory */}
              <div className="flex flex-col gap-2">
                <h3 className="text-xs font-mono uppercase tracking-wider font-semibold text-[#94A3B8]">
                  4. Detailed Musical Theory
                </h3>
                <div className="p-4 rounded-xl bg-[#0F111E] border border-[#1E2135] text-sm text-[#D1D5DB] leading-relaxed whitespace-pre-line">
                  {lesson.detailedTheory}
                </div>
              </div>

              {/* 5. Important Concepts */}
              {lesson.importantConcepts && lesson.importantConcepts.length > 0 && (
                <div className="flex flex-col gap-3">
                  <h3 className="text-xs font-mono uppercase tracking-wider font-semibold text-[#94A3B8]">
                    5. Important Concepts & Terminology
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {lesson.importantConcepts.map((item, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl bg-[#121422] border border-[#22253B] flex flex-col gap-1"
                      >
                        <span className="text-xs font-bold text-[#A5B4FC]">
                          {item.term}
                        </span>
                        <p className="text-xs text-[#9CA3AF] leading-relaxed">
                          {item.definition}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: DIAGRAM & STEPS */}
          {activeTab === 'diagram' && (
            <div className="flex flex-col gap-6 animate-fade-in">
              {/* 6. Instrument-Specific Diagram */}
              <div className="flex flex-col gap-2">
                <h3 className="text-xs font-mono uppercase tracking-wider font-semibold text-[#94A3B8]">
                  6. Instrument-Specific Diagram & Visual Blueprint
                </h3>
                <PracticeDiagramViewer diagram={lesson.diagram} instrument={lesson.instrument} />
              </div>

              {/* 7. Step-by-Step Instructions */}
              <div className="flex flex-col gap-3">
                <h3 className="text-xs font-mono uppercase tracking-wider font-semibold text-[#94A3B8]">
                  7. Step-by-Step Execution Guide
                </h3>
                <div className="space-y-3">
                  {lesson.stepByStepInstructions.map((step) => (
                    <div
                      key={step.stepNumber}
                      className="p-4 rounded-xl bg-[#111322] border border-[#21243B] flex flex-col gap-2"
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-[#8067FF] text-white flex items-center justify-center text-xs font-bold flex-shrink-0">
                          {step.stepNumber}
                        </span>
                        <h4 className="text-sm font-semibold text-white">
                          {step.title}
                        </h4>
                      </div>
                      <p className="text-sm text-[#D1D5DB] pl-7">
                        {step.instruction}
                      </p>
                      <div className="pl-7 pt-1 flex flex-wrap gap-2 text-xs">
                        <span className="px-2.5 py-1 rounded bg-[#1A1D30] text-[#CBD5E1] border border-[#2B2F4C]">
                          <strong className="text-[#818CF8]">Mechanical Cue:</strong> {step.mechanicalCue}
                        </span>
                        <span className="px-2.5 py-1 rounded bg-[#1A1D30] text-[#CBD5E1] border border-[#2B2F4C]">
                          <strong className="text-[#34D399]">Visual Focus:</strong> {step.visualFocus}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: PRACTICE DRILLS & COMMON MISTAKES */}
          {activeTab === 'drills' && (
            <div className="flex flex-col gap-6 animate-fade-in">
              {/* 8. Practical Exercises (Guided & Independent) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-[#101324] border border-[#242948] flex flex-col justify-between gap-3">
                  <div className="flex flex-col gap-1.5">
                    <span className="text-xs font-mono uppercase tracking-wider text-[#818CF8] font-semibold">
                      Guided Metronome Drill
                    </span>
                    <p className="text-sm text-[#D1D5DB] leading-relaxed">
                      {lesson.guidedExercise.prompt}
                    </p>
                  </div>
                  <div className="flex items-center gap-4 text-xs font-mono text-[#94A3B8] pt-2 border-t border-[#1C2038]">
                    <span>Tempo: <strong className="text-white">{lesson.guidedExercise.targetTempoBpm} BPM</strong></span>
                    <span>Reps: <strong className="text-white">{lesson.guidedExercise.repetitions}x</strong></span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#101324] border border-[#242948] flex flex-col justify-between gap-3">
                  <div className="flex flex-col gap-1.5">
                    <span className="text-xs font-mono uppercase tracking-wider text-[#34D399] font-semibold">
                      Independent Practice Goal
                    </span>
                    <p className="text-sm text-[#D1D5DB] leading-relaxed">
                      {lesson.independentExercise.prompt}
                    </p>
                  </div>
                  <div className="flex items-center gap-4 text-xs font-mono text-[#94A3B8] pt-2 border-t border-[#1C2038]">
                    <span>Daily Goal: <strong className="text-white">{lesson.independentExercise.dailyGoalMinutes} min</strong></span>
                    <span>Reps: <strong className="text-white">{lesson.independentExercise.repetitions} sets</strong></span>
                  </div>
                </div>
              </div>

              {/* 9 & 10. Common Mistakes & Correction Guidance */}
              <div className="flex flex-col gap-3">
                <h3 className="text-xs font-mono uppercase tracking-wider font-semibold text-[#94A3B8] flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-[#F59E0B]" />
                  9 & 10. Common Mistakes & Tactile Correction
                </h3>
                <div className="space-y-3">
                  {lesson.commonMistakes.map((mistake, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-[#14121F] border border-[#2F263F] flex flex-col gap-2"
                    >
                      <h4 className="text-sm font-semibold text-[#FCA5A5] flex items-center gap-2">
                        <span>⚠</span> {mistake.mistake}
                      </h4>
                      <p className="text-xs text-[#9CA3AF]">
                        <strong className="text-[#CBD5E1]">Root Cause:</strong> {mistake.rootCause}
                      </p>
                      <div className="p-2.5 rounded-lg bg-[#0F0D17] border border-[#231C2F] text-xs text-[#6EE7B7] flex items-start gap-2">
                        <Lightbulb className="w-4 h-4 text-[#34D399] flex-shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-white">Tactile Fix:</strong> {mistake.tactileFix}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: QUIZ, SUMMARY & COMPLETION */}
          {activeTab === 'quiz' && (
            <div className="flex flex-col gap-6 animate-fade-in">
              {/* 11. Knowledge Assessment Quiz */}
              <div className="flex flex-col gap-3">
                <h3 className="text-xs font-mono uppercase tracking-wider font-semibold text-[#94A3B8] flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-[#8067FF]" />
                  11. Knowledge Assessment Quiz
                </h3>

                {lesson.quiz.map((q, qIndex) => {
                  const selectedIdx = selectedAnswers[q.id];
                  const hasAnswered = selectedIdx !== undefined;
                  const isCorrect = selectedIdx === q.correctIndex;

                  return (
                    <div
                      key={q.id}
                      className="p-4 rounded-xl bg-[#111322] border border-[#232742] flex flex-col gap-3"
                    >
                      <span className="text-sm font-medium text-white">
                        {qIndex + 1}. {q.prompt}
                      </span>

                      <div className="space-y-2">
                        {q.options.map((option, optIdx) => {
                          const isOptionSelected = selectedIdx === optIdx;
                          let optionClasses = 'border-[#262A44] bg-[#16192C] text-[#CBD5E1] hover:bg-[#1E223C]';

                          if (hasAnswered) {
                            if (optIdx === q.correctIndex) {
                              optionClasses = 'border-[#059669] bg-[#064E3B]/40 text-[#6EE7B7] font-semibold';
                            } else if (isOptionSelected && !isCorrect) {
                              optionClasses = 'border-[#DC2626] bg-[#7F1D1D]/30 text-[#FCA5A5]';
                            }
                          }

                          return (
                            <button
                              key={optIdx}
                              onClick={() => handleSelectOption(q.id, optIdx)}
                              className={`w-full text-left p-3 rounded-lg border text-xs transition-all ${optionClasses}`}
                            >
                              <span className="font-mono font-bold mr-2">
                                {String.fromCharCode(65 + optIdx)}.
                              </span>
                              {option}
                            </button>
                          );
                        })}
                      </div>

                      {hasAnswered && (
                        <div
                          className={`p-3 rounded-lg text-xs leading-relaxed border ${
                            isCorrect
                              ? 'bg-[#064E3B]/30 border-[#059669]/40 text-[#A7F3D0]'
                              : 'bg-[#7F1D1D]/20 border-[#DC2626]/40 text-[#FECACA]'
                          }`}
                        >
                          <strong className="block mb-0.5">
                            {isCorrect ? '✓ Correct!' : '✗ Explanation:'}
                          </strong>
                          {q.explanation}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* 12. Lesson Summary */}
              <div className="p-4 rounded-xl bg-[#111424] border border-[#202540] flex flex-col gap-3">
                <h3 className="text-xs font-mono uppercase tracking-wider font-semibold text-[#8067FF]">
                  12. Lesson Summary
                </h3>
                <ul className="space-y-1.5 text-xs text-[#D1D5DB]">
                  {lesson.lessonSummary.keyTakeaways.map((takeaway, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[#8067FF] font-bold">•</span>
                      <span>{takeaway}</span>
                    </li>
                  ))}
                </ul>
                <div className="p-2.5 rounded bg-[#181B2E] border border-[#272B48] text-xs font-mono text-[#A5B4FC] italic">
                  Anchor: &quot;{lesson.lessonSummary.muscleMemoryAnchor}&quot;
                </div>
              </div>

              {/* 13. Practice Homework */}
              <div className="p-4 rounded-xl bg-[#10121F] border border-[#1F2236] flex flex-col gap-1.5">
                <h3 className="text-xs font-mono uppercase tracking-wider font-semibold text-[#94A3B8]">
                  13. Daily Homework Drill
                </h3>
                <p className="text-xs text-[#D1D5DB] leading-relaxed">
                  {lesson.practiceHomework.dailyDrill}
                </p>
                <div className="flex items-center gap-3 text-xs font-mono text-[#8C92B5] pt-1">
                  <span>Target: <strong className="text-white">{lesson.practiceHomework.targetRepetitions} repetitions</strong></span>
                  <span>Schedule: <strong className="text-white">{lesson.practiceHomework.reviewFrequency}</strong></span>
                </div>
              </div>

              {/* 14. Completion Requirements & Claim Button */}
              <div className="p-4 rounded-xl bg-[#14172B] border border-[#2D335A] flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex flex-col gap-0.5 text-center sm:text-left">
                  <span className="text-xs font-mono text-[#94A3B8]">
                    Passing Requirement: {lesson.completionRequirements.minQuizScorePercent}% Quiz Score
                  </span>
                  <span className="text-sm font-semibold text-white">
                    {allQuestionsAnswered
                      ? `Quiz Score: ${quizScore}% ${isPassing ? '(Passed)' : '(Review Material)'}`
                      : 'Answer all quiz questions above to verify completion'}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  {!isCompleted ? (
                    <button
                      onClick={handleCompleteLesson}
                      disabled={!allQuestionsAnswered || !isPassing}
                      className={`px-5 py-2.5 rounded-xl font-medium text-xs tracking-wide transition-all shadow-md ${
                        allQuestionsAnswered && isPassing
                          ? 'bg-[#10B981] hover:bg-[#059669] text-white shadow-[#10B981]/30 cursor-pointer'
                          : 'bg-[#21243A] text-[#6B7280] cursor-not-allowed border border-[#2D314E]'
                      }`}
                    >
                      Mark Lesson Complete
                    </button>
                  ) : (
                    <div className="flex items-center gap-2">
                      <span className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#064E3B] text-[#A7F3D0] text-xs font-semibold border border-[#059669]">
                        <CheckCircle2 className="w-4 h-4" />
                        Completed & Saved
                      </span>
                      {lesson.completionRequirements.unlockNextLessonId && (
                        <button
                          onClick={() => onNavigateToLesson(lesson.completionRequirements.unlockNextLessonId!)}
                          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#8067FF] hover:bg-[#6C52EE] text-white text-xs font-semibold shadow-md shadow-[#8067FF]/30 transition-all"
                        >
                          <span>Next Lesson</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
