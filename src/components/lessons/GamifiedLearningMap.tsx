/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { GuitarLesson, LessonStatus, GuitarModule } from '../../types/guitarLessons';
import {
  Check,
  Play,
  Award,
  ChevronRight,
  ChevronLeft,
  Clock,
  Sparkles,
  X,
  ArrowRight,
  Lock,
  Layers,
} from 'lucide-react';

interface GamifiedLearningMapProps {
  modules: GuitarModule[];
  getLessonStatus: (lessonId: string) => LessonStatus;
  onSelectLesson: (lesson: GuitarLesson) => void;
  streakCount?: number;
}

export const GamifiedLearningMap: React.FC<GamifiedLearningMapProps> = ({
  modules,
  getLessonStatus,
  onSelectLesson,
  streakCount = 7,
}) => {
  const [selectedModuleId, setSelectedModuleId] = useState<string>('mod_1');
  const [showCheckpointModal, setShowCheckpointModal] = useState<boolean>(false);

  const currentModule = modules.find((m) => m.id === selectedModuleId) || modules[0];
  const currentModuleIndex = modules.findIndex((m) => m.id === currentModule.id);
  const lessons = currentModule?.lessons || [];

  // Calculate real progress for current module
  const completedCount = lessons.filter((l) => {
    const s = getLessonStatus(l.id);
    return s === 'completed' || s === 'mastered';
  }).length;
  const totalCount = lessons.length;
  const masteryPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  // Find the first non-completed lesson to highlight as next stop
  const firstUnfinishedIndex = lessons.findIndex((l) => {
    const s = getLessonStatus(l.id);
    return s !== 'completed' && s !== 'mastered';
  });

  const nextStopIndex = firstUnfinishedIndex >= 0 ? firstUnfinishedIndex : -1;

  const handlePrevModule = () => {
    if (currentModuleIndex > 0) {
      setSelectedModuleId(modules[currentModuleIndex - 1].id);
    }
  };

  const handleNextModule = () => {
    if (currentModuleIndex < modules.length - 1) {
      setSelectedModuleId(modules[currentModuleIndex + 1].id);
    }
  };

  // Render node icon & status badge helper
  const renderLessonNodeVisuals = (lesson: GuitarLesson, index: number) => {
    const status = getLessonStatus(lesson.id);
    const isNextStop = index === nextStopIndex;

    if (status === 'completed' || status === 'mastered') {
      return {
        cardBorder: 'border-[#45D483]/40 hover:border-[#45D483]/80',
        cardBg: 'bg-[#131522]',
        iconBg: 'bg-gradient-to-br from-[#54D6C3] to-[#45D483] text-white shadow-[0_4px_18px_rgba(84,214,195,0.35)]',
        icon: <Check className="w-7 h-7 text-white stroke-[3]" />,
        badgeText: status === 'mastered' ? 'Mastered' : 'Completed',
        badgeColor: 'text-[#54D6C3]',
        badgeBg: 'bg-[#54D6C3]/10',
        titleColor: 'text-[#F6F4FF]',
      };
    }

    if (status === 'in_progress') {
      return {
        cardBorder: 'border-[#FF8066] shadow-[0_0_24px_rgba(255,128,102,0.3)] hover:border-[#ff9d88]',
        cardBg: 'bg-[#181525]',
        iconBg: 'bg-gradient-to-br from-[#FF8066] to-[#F4BB55] text-white shadow-[0_4px_18px_rgba(255,128,102,0.4)]',
        icon: <Play className="w-7 h-7 text-white fill-white ml-0.5" />,
        badgeText: 'In Progress',
        badgeColor: 'text-white',
        badgeBg: 'bg-[#FF8066] animate-pulse',
        titleColor: 'text-[#FF8066]',
      };
    }

    if (isNextStop) {
      return {
        cardBorder: 'border-2 border-[#8067FF] shadow-[0_0_28px_rgba(128,103,255,0.3)] hover:scale-[1.01]',
        cardBg: 'bg-[#15172E]',
        iconBg: 'bg-gradient-to-br from-[#8067FF] to-[#6952E6] text-white shadow-[0_4px_18px_rgba(128,103,255,0.4)]',
        icon: <Play className="w-7 h-7 text-white fill-white ml-0.5" />,
        badgeText: 'Next Stop',
        badgeColor: 'text-white',
        badgeBg: 'bg-[#584BE2] shadow-sm',
        titleColor: 'text-[#8067FF]',
      };
    }

    // Unstarted future lesson
    return {
      cardBorder: 'border-[#303348] hover:border-[#4B4F6D]',
      cardBg: 'bg-[#11131E]',
      iconBg: 'bg-[#1C1E2E] border border-[#303348] text-[#7A7E9F]',
      icon: <Clock className="w-6 h-6 text-[#7A7E9F]" />,
      badgeText: 'Not Started',
      badgeColor: 'text-[#7A7E9F]',
      badgeBg: 'bg-[#303348]/20',
      titleColor: 'text-[#D0CEE2]',
    };
  };

  return (
    <div className="w-full flex flex-col items-center pb-28 text-[#F6F4FF] selection:bg-[#FF8066]/30">
      {/* 0. MODULE NAVIGATION TABS */}
      <div className="w-full max-w-4xl flex items-center justify-between gap-3 mb-4 overflow-x-auto pb-2 scrollbar-thin">
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrevModule}
            disabled={currentModuleIndex === 0}
            className={`p-2 rounded-xl border border-[#303348] transition-all flex items-center justify-center ${
              currentModuleIndex === 0
                ? 'opacity-40 cursor-not-allowed text-[#7A7E9F]'
                : 'hover:bg-[#1D2032] text-[#F6F4FF] hover:border-[#8067FF]'
            }`}
            title="Previous Module"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <span className="text-xs font-mono font-bold text-[#A9A8BA]">
            Module {currentModuleIndex + 1} of {modules.length}
          </span>

          <button
            onClick={handleNextModule}
            disabled={currentModuleIndex === modules.length - 1}
            className={`p-2 rounded-xl border border-[#303348] transition-all flex items-center justify-center ${
              currentModuleIndex === modules.length - 1
                ? 'opacity-40 cursor-not-allowed text-[#7A7E9F]'
                : 'hover:bg-[#1D2032] text-[#F6F4FF] hover:border-[#8067FF]'
            }`}
            title="Next Module"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Module Selector Dropdown / Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto">
          {modules.map((m, idx) => {
            const isSelected = m.id === currentModule.id;
            return (
              <button
                key={m.id}
                onClick={() => setSelectedModuleId(m.id)}
                className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all whitespace-nowrap ${
                  isSelected
                    ? 'bg-[#8067FF] text-white shadow-md shadow-[#8067FF]/30'
                    : 'bg-[#151725] text-[#7A7E9F] hover:text-[#F6F4FF] border border-[#303348]'
                }`}
              >
                M{idx + 1}
              </button>
            );
          })}
        </div>
      </div>

      {/* 1. TOP MODULE HEADER CARD */}
      <div className="w-full max-w-4xl p-6 sm:p-7 rounded-[26px] bg-[#151725] border border-[#2B2E42] flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-2xl relative overflow-hidden">
        {/* Decorative background ambient glow */}
        <div className="absolute -top-16 -right-16 w-56 h-56 bg-[#8067FF]/10 rounded-full blur-3xl pointer-events-none" />

        {/* Left: Icon + Title info */}
        <div className="flex items-center gap-4 z-10">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#1A182E] border border-[#8067FF]/40 flex items-center justify-center text-[#8067FF] shadow-[0_0_24px_rgba(128,103,255,0.25)] shrink-0">
            <Sparkles className="w-7 h-7 text-[#FF8066]" />
          </div>

          <div className="flex flex-col">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="text-xs font-mono font-bold text-[#FF8066] uppercase tracking-wider">
                GUITAR JOURNEY
              </span>
              <span className="text-xs font-mono font-bold text-[#54D6C3]">
                Level {currentModule.level || 1} • {currentModule.title}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#F6F4FF] tracking-tight mt-1">
              Module {currentModule.moduleNumber}: {currentModule.title}
            </h1>

            <p className="text-xs sm:text-sm text-[#A9A8BA] mt-1 max-w-xl leading-relaxed">
              {currentModule.description}
            </p>
          </div>
        </div>

        {/* Right: 3 Stats Boxes */}
        <div className="flex items-center gap-2.5 sm:gap-3 w-full md:w-auto justify-end z-10 shrink-0">
          {/* PROGRESS */}
          <div className="w-20 sm:w-24 h-16 bg-[#0D0E17] rounded-2xl border border-[#2B2E42] flex flex-col items-center justify-center">
            <span className="text-[9px] font-mono uppercase font-bold text-[#7A7E9F] tracking-wider">
              PROGRESS
            </span>
            <span className="text-sm sm:text-base font-black font-mono text-[#54D6C3] mt-0.5">
              {completedCount} / {totalCount}
            </span>
          </div>

          {/* STREAK */}
          <div className="w-20 sm:w-24 h-16 bg-[#0D0E17] rounded-2xl border border-[#2B2E42] flex flex-col items-center justify-center">
            <span className="text-[9px] font-mono uppercase font-bold text-[#7A7E9F] tracking-wider">
              STREAK
            </span>
            <span className="text-sm sm:text-base font-black font-mono text-[#FF8066] mt-0.5 flex items-center gap-1">
              <span>🔥</span>
              <span>{streakCount}d</span>
            </span>
          </div>

          {/* MASTERY */}
          <div className="w-20 sm:w-24 h-16 bg-[#0D0E17] rounded-2xl border border-[#2B2E42] flex flex-col items-center justify-center">
            <span className="text-[9px] font-mono uppercase font-bold text-[#7A7E9F] tracking-wider">
              MASTERY
            </span>
            <span className="text-sm sm:text-base font-black font-mono text-[#8067FF] mt-0.5">
              {masteryPercent}%
            </span>
          </div>
        </div>
      </div>

      {/* 2. VERTICAL CONNECTED JOURNEY MAP */}
      <div className="w-full max-w-4xl relative flex flex-col items-center mt-3">
        {/* Connector down to Journey Start */}
        <div className="w-[2px] h-7 bg-[#8067FF]" />

        {/* JOURNEY START NODE */}
        <div className="px-4 py-1.5 rounded-full bg-[#18162E] border border-[#8067FF]/60 text-[#8067FF] font-mono text-xs font-bold flex items-center gap-2 shadow-[0_0_18px_rgba(128,103,255,0.35)] z-20">
          <span className="w-2 h-2 rounded-full bg-[#8067FF] animate-pulse" />
          <span>MODULE {currentModule.moduleNumber} START</span>
        </div>

        {/* Central Vertical Green Spine Container for Lessons */}
        <div className="w-full relative flex flex-col items-center mt-3">
          {/* Continuous vertical center green spine line */}
          <div className="absolute top-0 bottom-4 left-1/2 -translate-x-1/2 w-[2px] bg-[#45D483] shadow-[0_0_8px_rgba(69,212,131,0.4)] z-0" />

          {/* Lessons sequence (Alternating Left / Right) */}
          <div className="w-full flex flex-col gap-6 pt-3 z-10">
            {lessons.map((lesson, idx) => {
              const isLeft = idx % 2 === 0;
              const visuals = renderLessonNodeVisuals(lesson, idx);
              const showCheckpointAfter = idx === Math.min(3, Math.floor(lessons.length / 2));

              return (
                <React.Fragment key={lesson.id}>
                  {/* Alternating Row: 2-column grid on desktop, centered on mobile */}
                  <div className="w-full flex justify-center md:grid md:grid-cols-2 items-center">
                    {/* Left Column */}
                    {isLeft ? (
                      <div className="w-full max-w-[420px] md:max-w-none md:pr-8 flex justify-center md:justify-end">
                        <div
                          onClick={() => onSelectLesson(lesson)}
                          className={`group relative p-4 sm:p-5 rounded-[22px] border transition-all duration-300 w-full max-w-[420px] cursor-pointer shadow-[0_4px_20px_rgba(0,0,0,0.4)] ${visuals.cardBg} ${visuals.cardBorder}`}
                        >
                          <div className="flex items-center gap-4">
                            <div className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl shrink-0 flex items-center justify-center ${visuals.iconBg}`}>
                              {visuals.icon}
                            </div>

                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-2 mb-0.5">
                                <span className="text-[11px] font-mono font-bold text-[#FF8066] uppercase tracking-wider">
                                  LESSON {lesson.lessonNumber}
                                </span>
                                <span className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded-md ${visuals.badgeColor} ${visuals.badgeBg}`}>
                                  {visuals.badgeText}
                                </span>
                              </div>

                              <h3 className={`text-base sm:text-lg font-bold leading-tight tracking-tight truncate mt-0.5 ${visuals.titleColor}`}>
                                {lesson.title}
                              </h3>

                              <p className="text-[11px] text-[#8E95AA] truncate mt-0.5">
                                {lesson.subtitle}
                              </p>

                              <div className="flex items-center gap-2.5 mt-2 text-xs">
                                <span className="text-[11px] font-mono text-[#8E95AA] flex items-center gap-1">
                                  <Clock className="w-3.5 h-3.5 text-[#8067FF]" />
                                  <span>{lesson.durationMinutes} min</span>
                                </span>
                                {lesson.isImplemented && (
                                  <span className="px-2 py-0.5 rounded-md border border-[#45D483]/50 text-[#45D483] font-mono text-[10px] font-bold flex items-center gap-1 bg-[#45D483]/10">
                                    <span>★</span>
                                    <span>Interactive</span>
                                  </span>
                                )}
                              </div>
                            </div>

                            <ChevronRight className="w-5 h-5 text-[#8E95AA] group-hover:text-[#F6F4FF] group-hover:translate-x-1 transition-all shrink-0 ml-1" />
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="hidden md:block" />
                    )}

                    {/* Right Column */}
                    {!isLeft ? (
                      <div className="w-full max-w-[420px] md:max-w-none md:pl-8 flex justify-center md:justify-start">
                        <div
                          onClick={() => onSelectLesson(lesson)}
                          className={`group relative p-4 sm:p-5 rounded-[22px] border transition-all duration-300 w-full max-w-[420px] cursor-pointer shadow-[0_4px_20px_rgba(0,0,0,0.4)] ${visuals.cardBg} ${visuals.cardBorder}`}
                        >
                          <div className="flex items-center gap-4">
                            <div className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl shrink-0 flex items-center justify-center ${visuals.iconBg}`}>
                              {visuals.icon}
                            </div>

                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-2 mb-0.5">
                                <span className="text-[11px] font-mono font-bold text-[#FF8066] uppercase tracking-wider">
                                  LESSON {lesson.lessonNumber}
                                </span>
                                <span className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded-md ${visuals.badgeColor} ${visuals.badgeBg}`}>
                                  {visuals.badgeText}
                                </span>
                              </div>

                              <h3 className={`text-base sm:text-lg font-bold leading-tight tracking-tight truncate mt-0.5 ${visuals.titleColor}`}>
                                {lesson.title}
                              </h3>

                              <p className="text-[11px] text-[#8E95AA] truncate mt-0.5">
                                {lesson.subtitle}
                              </p>

                              <div className="flex items-center gap-2.5 mt-2 text-xs">
                                <span className="text-[11px] font-mono text-[#8E95AA] flex items-center gap-1">
                                  <Clock className="w-3.5 h-3.5 text-[#8067FF]" />
                                  <span>{lesson.durationMinutes} min</span>
                                </span>
                                {lesson.isImplemented && (
                                  <span className="px-2 py-0.5 rounded-md border border-[#45D483]/50 text-[#45D483] font-mono text-[10px] font-bold flex items-center gap-1 bg-[#45D483]/10">
                                    <span>★</span>
                                    <span>Interactive</span>
                                  </span>
                                )}
                              </div>
                            </div>

                            <ChevronRight className="w-5 h-5 text-[#8E95AA] group-hover:text-[#F6F4FF] group-hover:translate-x-1 transition-all shrink-0 ml-1" />
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="hidden md:block" />
                    )}
                  </div>

                  {/* CHECKPOINT NODE */}
                  {showCheckpointAfter && (
                    <div className="w-full flex justify-center items-center my-1 z-20">
                      <div
                        onClick={() => setShowCheckpointModal(true)}
                        className="px-6 py-3 rounded-2xl bg-[#131522] border border-[#FF8066]/70 hover:border-[#FF8066] flex items-center gap-3.5 shadow-lg cursor-pointer transition-all hover:scale-105 group"
                      >
                        <Award className="w-5 h-5 text-[#FF8066] shrink-0" />
                        <div className="text-left">
                          <span className="text-[10px] font-mono font-bold text-[#FF8066] block uppercase tracking-wider">
                            CHECKPOINT {currentModule.moduleNumber}
                          </span>
                          <span className="text-xs sm:text-sm font-bold text-[#F6F4FF] group-hover:text-[#FF8066] transition-colors">
                            {currentModule.title} Mastery Check
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </div>

      {/* CHECKPOINT REVIEW MODAL */}
      {showCheckpointModal && (
        <div className="fixed inset-0 z-50 bg-[#0D0E17]/85 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="w-full max-w-md bg-[#151725] border border-[#FF8066]/40 rounded-3xl p-6 sm:p-7 flex flex-col gap-5 shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex items-start justify-between border-b border-[#303348] pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-[#FF8066]/15 text-[#FF8066] flex items-center justify-center">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase font-bold text-[#FF8066]">
                    CHECKPOINT {currentModule.moduleNumber}
                  </span>
                  <h3 className="text-base font-bold text-[#F6F4FF]">
                    {currentModule.title} Review
                  </h3>
                </div>
              </div>

              <button
                onClick={() => setShowCheckpointModal(false)}
                className="p-1.5 rounded-lg bg-[#0D0E17] text-[#A9A8BA] hover:text-[#F6F4FF] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-col gap-3 text-xs text-[#E2E1EC] leading-relaxed">
              <p>
                Congratulations on reaching Checkpoint {currentModule.moduleNumber}! You are building real muscle memory and theoretical grounding in {currentModule.title}.
              </p>
              <div className="p-3.5 rounded-xl bg-[#0D0E17] border border-[#303348] flex flex-col gap-1.5 font-mono text-[11px]">
                <span className="text-[#54D6C3] font-bold">Standard Tuning Mnemonic:</span>
                <span className="text-[#F6F4FF]">
                  6 (Low E) → 5 (A) → 4 (D) → 3 (G) → 2 (B) → 1 (High E)
                </span>
                <span className="text-[#A9A8BA] italic">
                  "Eddie Ate Dynamite Good Bye Eddie"
                </span>
              </div>
            </div>

            <button
              onClick={() => setShowCheckpointModal(false)}
              className="w-full py-3 rounded-xl bg-[#FF8066] hover:bg-[#ff6e50] text-[#0D0E17] font-extrabold text-xs flex items-center justify-center gap-2 shadow-lg shadow-[#FF8066]/20 transition-all hover:scale-105"
            >
              <span>Continue Learning Journey</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
