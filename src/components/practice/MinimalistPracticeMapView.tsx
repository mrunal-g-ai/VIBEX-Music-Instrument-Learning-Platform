/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { InstrumentType } from '../../types/vibex';
import {
  PracticeMapChapter,
  PracticeMapLesson,
  PracticeMapLevelId,
  PRACTICE_MAP_LEVELS,
  PracticeLessonStatus,
} from '../../types/practiceMapCurriculum';
import {
  getChaptersByInstrument,
  getAllLessonsByInstrument,
  getPracticeLessonById,
} from '../../data/practiceMapDatabase';
import { PracticeMapProgressService } from '../../services/practiceMapProgressService';
import { MinimalistLessonModal } from './MinimalistLessonModal';
import {
  CheckCircle2,
  Lock,
  Play,
  Clock,
  ChevronDown,
  ChevronRight,
  BookOpen,
  Compass,
  ArrowRight,
  Sparkles,
  RotateCcw,
} from 'lucide-react';

interface MinimalistPracticeMapViewProps {
  initialInstrument?: InstrumentType;
  onSelectExercise?: (exerciseId: string) => void;
  streakCount?: number;
}

export const MinimalistPracticeMapView: React.FC<MinimalistPracticeMapViewProps> = ({
  initialInstrument = 'guitar',
  onSelectExercise,
}) => {
  const [selectedInstrument, setSelectedInstrument] = useState<InstrumentType>(initialInstrument);
  const [expandedLevels, setExpandedLevels] = useState<Record<string, boolean>>({
    level_1: true,
    level_2: false,
    level_3: false,
    level_4: false,
    level_5: false,
    level_6: false,
  });
  const [expandedChapters, setExpandedChapters] = useState<Record<string, boolean>>({});
  const [activeModalLesson, setActiveModalLesson] = useState<PracticeMapLesson | null>(null);
  const [refreshTrigger, setRefreshTrigger] = useState<number>(0);

  const progressService = PracticeMapProgressService.getInstance();

  const allInstrumentLessons = getAllLessonsByInstrument(selectedInstrument);
  const chapters = getChaptersByInstrument(selectedInstrument);
  const stats = progressService.getInstrumentStats(allInstrumentLessons);

  const toggleLevel = (levelId: string) => {
    setExpandedLevels((prev) => ({
      ...prev,
      [levelId]: !prev[levelId],
    }));
  };

  const toggleChapter = (chapterId: string) => {
    setExpandedChapters((prev) => ({
      ...prev,
      [chapterId]: !prev[chapterId],
    }));
  };

  const handleOpenLesson = (lesson: PracticeMapLesson) => {
    const status = progressService.getLessonStatus(lesson, allInstrumentLessons);
    if (status === 'locked') return;

    progressService.markLessonStarted(lesson.id, lesson.instrument);
    setActiveModalLesson(lesson);
  };

  const handleLessonCompleted = () => {
    setRefreshTrigger((prev) => prev + 1);
  };

  const handleResetProgress = () => {
    if (window.confirm(`Reset your ${selectedInstrument.toUpperCase()} practice progress?`)) {
      progressService.resetProgress();
      setRefreshTrigger((prev) => prev + 1);
    }
  };

  // Group chapters by level
  const chaptersByLevel: Record<PracticeMapLevelId, PracticeMapChapter[]> = {
    level_1: chapters.filter((c) => c.level === 'level_1'),
    level_2: chapters.filter((c) => c.level === 'level_2'),
    level_3: chapters.filter((c) => c.level === 'level_3'),
    level_4: chapters.filter((c) => c.level === 'level_4'),
    level_5: chapters.filter((c) => c.level === 'level_5'),
    level_6: chapters.filter((c) => c.level === 'level_6'),
  };

  return (
    <div className="w-full flex flex-col gap-6 text-[#F1F3FB] animate-fade-in max-w-5xl mx-auto pb-12">
      {/* 1. TOP HEADER & INSTRUMENT SWITCHER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#1F2338]">
        <div>
          <div className="flex items-center gap-2">
            <Compass className="w-5 h-5 text-[#8067FF]" />
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              Practice Map Curriculum
            </h1>
          </div>
          <p className="text-xs text-[#8E94B3] mt-0.5">
            Structured, source-based learning pathway from Absolute Beginner to Concert Master
          </p>
        </div>

        {/* Clean Instrument Pills */}
        <div className="flex items-center bg-[#0C0E18] p-1 rounded-xl border border-[#22253B]">
          {(['guitar', 'keyboard', 'violin', 'bansuri'] as InstrumentType[]).map((inst) => {
            const isActive = selectedInstrument === inst;
            return (
              <button
                key={inst}
                onClick={() => {
                  setSelectedInstrument(inst);
                  // Default open first level on instrument change
                  setExpandedLevels({
                    level_1: true,
                    level_2: false,
                    level_3: false,
                    level_4: false,
                    level_5: false,
                    level_6: false,
                  });
                }}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all ${
                  isActive
                    ? 'bg-[#8067FF] text-white shadow-sm shadow-[#8067FF]/30'
                    : 'text-[#8E94B3] hover:text-white hover:bg-[#161828]'
                }`}
              >
                {inst === 'keyboard' ? 'Piano / Keyboard' : inst}
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. PROGRESS SUMMARY OVERVIEW CARD */}
      <div className="p-5 rounded-2xl bg-[#0F111E] border border-[#21243B] flex flex-col sm:flex-row items-center justify-between gap-5">
        <div className="flex flex-col gap-2 w-full sm:w-auto">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono uppercase text-[#8067FF] font-semibold tracking-wider">
              {selectedInstrument.toUpperCase()} Mastery
            </span>
            <span className="text-xs text-[#6B7280]">•</span>
            <span className="text-xs text-[#9CA3AF]">
              {stats.completed} of {stats.total} Lessons Completed ({stats.percentage}%)
            </span>
          </div>

          {/* Minimalist Progress Track */}
          <div className="w-full sm:w-72 h-2 rounded-full bg-[#1A1D2E] overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#8067FF] to-[#54D6C3] rounded-full transition-all duration-500"
              style={{ width: `${Math.max(stats.percentage, 2)}%` }}
            />
          </div>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
          <button
            onClick={handleResetProgress}
            title="Reset progress"
            className="p-2 rounded-xl text-[#6B7280] hover:text-[#EF4444] hover:bg-[#1E2135] transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          {stats.nextLesson ? (
            <button
              onClick={() => handleOpenLesson(stats.nextLesson!)}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#8067FF] hover:bg-[#6D53F0] text-white text-xs font-semibold shadow-md shadow-[#8067FF]/25 transition-all cursor-pointer"
            >
              <span>Continue Lesson {stats.nextLesson.lessonNumber}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <div className="flex items-center gap-1.5 text-xs text-[#34D399] font-semibold px-4 py-2 rounded-xl bg-[#064E3B]/30 border border-[#059669]/40">
              <CheckCircle2 className="w-4 h-4" />
              <span>Curriculum 100% Mastered</span>
            </div>
          )}
        </div>
      </div>

      {/* 3. SIX LEARNING LEVELS ACCORDION */}
      <div className="flex flex-col gap-4">
        {PRACTICE_MAP_LEVELS.map((level) => {
          const levelChapters = chaptersByLevel[level.id] || [];
          const levelLessons = levelChapters.flatMap((c) => c.lessons);
          const completedInLevel = levelLessons.filter((l) =>
            progressService.isLessonCompleted(l.id)
          ).length;
          const levelPercentage =
            levelLessons.length > 0
              ? Math.round((completedInLevel / levelLessons.length) * 100)
              : 0;
          const isExpanded = Boolean(expandedLevels[level.id]);

          return (
            <div
              key={level.id}
              className="rounded-2xl border border-[#202339] bg-[#0E101D] overflow-hidden transition-all shadow-sm"
            >
              {/* Level Accordion Header */}
              <button
                onClick={() => toggleLevel(level.id)}
                className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 hover:bg-[#131626] transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-mono font-bold text-white flex-shrink-0"
                    style={{ backgroundColor: level.accentColor }}
                  >
                    {level.levelNumber}
                  </div>

                  <div className="flex flex-col gap-0.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h2 className="text-sm sm:text-base font-bold text-white">
                        {level.name}
                      </h2>
                      <span className="text-[11px] font-mono text-[#8C92B5] px-2 py-0.5 rounded bg-[#171A2C] border border-[#262A44]">
                        {level.badge}
                      </span>
                    </div>
                    <p className="text-xs text-[#8E94B3] line-clamp-1 hidden sm:block">
                      {level.focus}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right hidden sm:block">
                    <span className="text-xs font-mono text-[#8C92B5]">
                      {completedInLevel} / {levelLessons.length} done
                    </span>
                  </div>

                  <span
                    className={`text-xs font-mono font-semibold px-2.5 py-1 rounded-lg border ${
                      levelPercentage === 100
                        ? 'bg-[#064E3B]/40 border-[#059669] text-[#34D399]'
                        : 'bg-[#181B2D] border-[#2A2E48] text-[#C5C9E2]'
                    }`}
                  >
                    {levelPercentage}%
                  </span>

                  {isExpanded ? (
                    <ChevronDown className="w-4 h-4 text-[#8C92B5]" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-[#8C92B5]" />
                  )}
                </div>
              </button>

              {/* Level Content (Chapters & Lessons) */}
              {isExpanded && (
                <div className="p-4 sm:p-5 pt-0 border-t border-[#1C1F33] flex flex-col gap-3.5 mt-3">
                  {levelChapters.length === 0 ? (
                    <p className="text-xs text-[#6B7280] italic py-2">
                      No chapters assigned to this level yet.
                    </p>
                  ) : (
                    levelChapters.map((chapter) => {
                      const isChapterExpanded =
                        expandedChapters[chapter.id] !== undefined
                          ? expandedChapters[chapter.id]
                          : true; // Default open chapters inside open level

                      const chapterCompletedCount = chapter.lessons.filter((l) =>
                        progressService.isLessonCompleted(l.id)
                      ).length;

                      return (
                        <div
                          key={chapter.id}
                          className="rounded-xl border border-[#1E2238] bg-[#111322] overflow-hidden"
                        >
                          {/* Chapter Accordion Header */}
                          <div
                            onClick={() => toggleChapter(chapter.id)}
                            className="p-3.5 sm:p-4 flex items-center justify-between gap-3 hover:bg-[#16192C] transition-colors cursor-pointer"
                          >
                            <div className="flex items-center gap-2.5">
                              {isChapterExpanded ? (
                                <ChevronDown className="w-4 h-4 text-[#8067FF]" />
                              ) : (
                                <ChevronRight className="w-4 h-4 text-[#8067FF]" />
                              )}
                              <div className="flex flex-col">
                                <h3 className="text-xs sm:text-sm font-semibold text-white">
                                  {chapter.title}
                                </h3>
                                <p className="text-[11px] text-[#8C92B5]">
                                  {chapter.subtitle}
                                </p>
                              </div>
                            </div>

                            <div className="flex items-center gap-3">
                              <span className="text-[11px] font-mono text-[#8C92B5] hidden sm:block">
                                {chapterCompletedCount}/{chapter.lessons.length} lessons
                              </span>
                              {chapterCompletedCount === chapter.lessons.length && (
                                <span className="flex items-center gap-1 text-[11px] text-[#34D399] font-medium bg-[#064E3B]/40 px-2 py-0.5 rounded border border-[#059669]/40">
                                  <CheckCircle2 className="w-3 h-3" />
                                  Mastered
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Lessons Table / Rows inside Chapter */}
                          {isChapterExpanded && (
                            <div className="divide-y divide-[#1A1D30] border-t border-[#1C2036]">
                              {chapter.lessons.map((lesson) => {
                                const status: PracticeLessonStatus =
                                  progressService.getLessonStatus(
                                    lesson,
                                    allInstrumentLessons
                                  );

                                return (
                                  <div
                                    key={lesson.id}
                                    className={`p-3 sm:px-4 flex items-center justify-between gap-3 transition-colors ${
                                      status === 'locked'
                                        ? 'opacity-50 bg-[#0E101B]'
                                        : 'hover:bg-[#16192C] bg-[#111322]'
                                    }`}
                                  >
                                    {/* Left: Status Icon & Title */}
                                    <div className="flex items-center gap-3 min-w-0">
                                      <div className="flex-shrink-0">
                                        {status === 'completed' && (
                                          <div className="w-6 h-6 rounded-full bg-[#064E3B] border border-[#059669] flex items-center justify-center text-[#34D399]">
                                            <CheckCircle2 className="w-3.5 h-3.5" />
                                          </div>
                                        )}
                                        {status === 'in_progress' && (
                                          <div className="w-6 h-6 rounded-full bg-[#78350F] border border-[#D97706] flex items-center justify-center text-[#FBBF24]">
                                            <span className="w-2 h-2 rounded-full bg-[#F59E0B] animate-pulse" />
                                          </div>
                                        )}
                                        {status === 'not_started' && (
                                          <div className="w-6 h-6 rounded-full bg-[#1E2238] border border-[#373C5E] flex items-center justify-center text-[#A5B4FC]">
                                            <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
                                          </div>
                                        )}
                                        {status === 'locked' && (
                                          <div className="w-6 h-6 rounded-full bg-[#151724] border border-[#23273D] flex items-center justify-center text-[#64748B]">
                                            <Lock className="w-3 h-3" />
                                          </div>
                                        )}
                                      </div>

                                      <div className="flex flex-col min-w-0">
                                        <div className="flex items-center gap-2">
                                          <span className="text-[11px] font-mono text-[#8C92B5]">
                                            {lesson.lessonNumber}
                                          </span>
                                          <span className="text-xs sm:text-sm font-medium text-white truncate">
                                            {lesson.title}
                                          </span>
                                        </div>
                                        <p className="text-[11px] text-[#6B7280] truncate hidden sm:block">
                                          {lesson.subtitle}
                                        </p>
                                      </div>
                                    </div>

                                    {/* Right: Duration & Action Button */}
                                    <div className="flex items-center gap-3 flex-shrink-0">
                                      <div className="flex items-center gap-1 text-[11px] font-mono text-[#6B7280] hidden sm:flex">
                                        <Clock className="w-3 h-3" />
                                        <span>{lesson.estimatedMinutes}m</span>
                                      </div>

                                      {status === 'locked' ? (
                                        <span className="px-3 py-1 rounded-lg text-xs font-mono text-[#64748B] bg-[#141624] border border-[#202438]">
                                          Locked
                                        </span>
                                      ) : (
                                        <button
                                          onClick={() => handleOpenLesson(lesson)}
                                          className={`px-3 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                                            status === 'completed'
                                              ? 'bg-[#181B2D] hover:bg-[#20243C] text-[#CBD5E1] border border-[#2B304D]'
                                              : 'bg-[#8067FF] hover:bg-[#6D53F0] text-white shadow-sm shadow-[#8067FF]/30'
                                          }`}
                                        >
                                          {status === 'completed'
                                            ? 'Review'
                                            : status === 'in_progress'
                                            ? 'Resume'
                                            : 'Start'}
                                        </button>
                                      )}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* 4. INDIVIDUAL LESSON MODAL (14 MANDATORY POINTS) */}
      {activeModalLesson && (
        <MinimalistLessonModal
          lesson={activeModalLesson}
          onClose={() => setActiveModalLesson(null)}
          onNavigateToLesson={(nextLessonId) => {
            const next = getPracticeLessonById(nextLessonId);
            if (next) {
              setActiveModalLesson(next);
            }
          }}
          onLessonCompleted={handleLessonCompleted}
        />
      )}
    </div>
  );
};
