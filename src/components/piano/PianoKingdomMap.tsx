/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  PianoLesson,
  PianoLessonId,
  PianoWorld,
} from '../../types/pianoKingdom';
import {
  PIANO_KINGDOM_WORLDS,
  getAllPianoKingdomLessons,
  getPianoKingdomLessonById,
} from '../../data/pianoKingdomCurriculum';
import { PianoProgressService } from '../../services/pianoProgressService';
import {
  Star,
  Lock,
  CheckCircle2,
  Award,
  Play,
  BookOpen,
  Zap,
  Flame,
  Clock,
  Compass,
  Sparkles,
  ChevronDown,
  Layers,
  Music2,
  Info,
} from 'lucide-react';

interface PianoKingdomMapProps {
  onSelectLearn: (lesson: PianoLesson) => void;
  onSelectPractice: (lesson: PianoLesson) => void;
}

export const PianoKingdomMap: React.FC<PianoKingdomMapProps> = ({
  onSelectLearn,
  onSelectPractice,
}) => {
  const progressService = useRef(PianoProgressService.getInstance());
  const [selectedLesson, setSelectedLesson] = useState<PianoLesson | null>(null);
  const [activeWorldId, setActiveWorldId] = useState<string>(PIANO_KINGDOM_WORLDS[0].id);

  // Force re-render on progress update
  const [, setTick] = useState(0);

  const allLessons = getAllPianoKingdomLessons();
  const overallStats = progressService.current.getOverallStats();
  const userProgress = progressService.current.getUserProgress();

  // Scroll active world into view on mount
  const worldRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const scrollToWorld = (worldId: string) => {
    setActiveWorldId(worldId);
    const el = worldRefs.current[worldId];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-32 pt-4 px-3 sm:px-6 max-w-5xl mx-auto select-none">
      {/* 1. STICKY TOP STATS HEADER (Glassmorphic) */}
      <div className="sticky top-2 z-40 mb-6 bg-slate-900/85 border border-indigo-500/30 rounded-2xl p-3 sm:p-4 backdrop-blur-xl shadow-2xl flex flex-wrap items-center justify-between gap-3">
        {/* Left: Title & World selector */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-indigo-600/30">
            <Music2 className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-base sm:text-lg font-black tracking-tight text-white flex items-center gap-2">
              <span>PIANO KINGDOM</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 font-bold border border-indigo-500/30">
                Beginner
              </span>
            </h1>
            <p className="text-xs text-slate-400 hidden sm:block">
              24-Lesson Journey across 6 Musical Worlds
            </p>
          </div>
        </div>

        {/* Center/Right: Gamification Stats (Stars, XP, Streak, %) */}
        <div className="flex items-center gap-3 sm:gap-5 bg-slate-950/70 px-4 py-2 rounded-xl border border-slate-800">
          {/* Total Stars */}
          <div className="flex items-center gap-1.5" title="Total Stars Earned">
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            <span className="text-xs sm:text-sm font-extrabold text-white font-mono">
              {overallStats.totalStars}/{overallStats.totalPossibleStars}
            </span>
          </div>

          <div className="h-4 w-[1px] bg-slate-800" />

          {/* XP */}
          <div className="flex items-center gap-1.5" title="Total Musician XP">
            <Zap className="w-4 h-4 text-amber-400" />
            <span className="text-xs sm:text-sm font-extrabold text-amber-300 font-mono">
              {overallStats.totalXp} XP
            </span>
          </div>

          <div className="h-4 w-[1px] bg-slate-800" />

          {/* Streak */}
          <div className="flex items-center gap-1.5" title="Daily Practice Streak">
            <Flame className="w-4 h-4 text-orange-500" />
            <span className="text-xs sm:text-sm font-extrabold text-orange-400 font-mono">
              {userProgress.streakDays}d
            </span>
          </div>

          <div className="h-4 w-[1px] bg-slate-800 hidden sm:block" />

          {/* Progress Percent */}
          <div className="items-center gap-1.5 hidden sm:flex" title="Course Completion">
            <span className="text-xs text-slate-400 font-mono">
              {overallStats.percentage}% Done
            </span>
          </div>
        </div>
      </div>

      {/* 2. QUICK WORLD NAVIGATION TABS */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-4 scrollbar-none">
        {PIANO_KINGDOM_WORLDS.map((w) => {
          const wProg = progressService.current.getWorldProgress(w.id);
          const isActive = activeWorldId === w.id;

          return (
            <button
              key={w.id}
              onClick={() => scrollToWorld(w.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all shrink-0 flex items-center gap-1.5 border ${
                isActive
                  ? 'bg-indigo-600 text-white border-indigo-400 shadow-md shadow-indigo-600/30'
                  : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:text-slate-200'
              }`}
            >
              <span>{w.icon}</span>
              <span>W{w.worldNumber}: {w.name}</span>
              <span className="text-[10px] font-mono opacity-70">
                ({wProg.completedCount}/4)
              </span>
            </button>
          );
        })}
      </div>

      {/* 3. WORLDS & WINDING PATH DISPLAY */}
      <div className="space-y-12">
        {PIANO_KINGDOM_WORLDS.map((world, wIdx) => {
          const worldLessons = allLessons.filter((l) => l.worldId === world.id);
          const worldProg = progressService.current.getWorldProgress(world.id);

          return (
            <div
              key={world.id}
              ref={(el) => {
                worldRefs.current[world.id] = el;
              }}
              className="relative rounded-3xl p-5 sm:p-8 border backdrop-blur-md overflow-hidden transition-all"
              style={{
                backgroundColor: 'rgba(15, 23, 42, 0.75)',
                borderColor: world.theme.borderColor,
                boxShadow: `0 0 30px ${world.theme.glow}`,
              }}
            >
              {/* World Ambient Atmosphere Blob */}
              <div
                className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl pointer-events-none opacity-20"
                style={{ backgroundColor: world.theme.primary }}
              />

              {/* World Header */}
              <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8 pb-4 border-b border-slate-800/80">
                <div className="flex items-center gap-3">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-lg border"
                    style={{
                      backgroundColor: world.theme.badgeBg,
                      borderColor: world.theme.borderColor,
                    }}
                  >
                    {world.icon}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] uppercase font-bold tracking-widest text-indigo-400">
                        World {world.worldNumber} • {world.theme.environmentName}
                      </span>
                      {worldProg.isCompleted && (
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30 flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" /> World Conquered
                        </span>
                      )}
                    </div>
                    <h2 className="text-xl sm:text-2xl font-black text-white">
                      {world.name}
                    </h2>
                    <p className="text-xs text-slate-300 font-light max-w-lg mt-0.5">
                      {world.description}
                    </p>
                  </div>
                </div>

                {/* World Progress Indicator */}
                <div className="flex items-center gap-3 bg-slate-950/60 px-4 py-2 rounded-xl border border-slate-800 self-start sm:self-auto">
                  <div className="text-right">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">
                      World Stars
                    </span>
                    <span className="text-sm font-extrabold text-amber-400 font-mono">
                      {worldProg.starsEarned}/{worldProg.totalPossibleStars} ⭐
                    </span>
                  </div>
                </div>
              </div>

              {/* Winding Candyland-style Nodes Path */}
              <div className="relative z-10 py-4">
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 relative">
                  {worldLessons.map((lesson, idx) => {
                    const status = progressService.current.getLessonStatus(lesson.id);
                    const lessonProg = progressService.current.getLessonProgress(lesson.id);
                    const isUnlocked = status !== 'locked';
                    const isCompleted = status === 'completed';
                    const stars = lessonProg?.stars || 0;
                    const isSelected = selectedLesson?.id === lesson.id;

                    return (
                      <div
                        key={lesson.id}
                        className="flex flex-col items-center relative group"
                      >
                        {/* Connecting Line to next node on desktop */}
                        {idx < worldLessons.length - 1 && (
                          <div
                            className={`hidden sm:block absolute top-8 left-[50%] w-[100%] h-1 z-0 transition-all ${
                              isCompleted ? 'bg-indigo-500 shadow-sm' : 'bg-slate-800'
                            }`}
                          />
                        )}

                        {/* Interactive Node Button */}
                        <button
                          onClick={() => setSelectedLesson(lesson)}
                          disabled={!isUnlocked}
                          className={`relative z-10 w-16 h-16 sm:w-20 sm:h-20 rounded-3xl flex flex-col items-center justify-center font-black transition-all transform active:scale-95 ${
                            !isUnlocked
                              ? 'bg-slate-900 border-2 border-slate-800 text-slate-600 cursor-not-allowed opacity-60'
                              : isCompleted
                              ? 'bg-gradient-to-tr from-emerald-600 via-teal-500 to-indigo-600 text-white border-2 border-emerald-400/80 shadow-[0_0_20px_rgba(16,185,129,0.5)] hover:scale-105'
                              : 'bg-gradient-to-tr from-indigo-600 to-purple-600 text-white border-2 border-indigo-400 shadow-[0_0_25px_rgba(99,102,241,0.6)] animate-pulse hover:scale-110'
                          } ${isSelected ? 'ring-4 ring-amber-400 scale-110' : ''}`}
                        >
                          {/* Boss Crown Badge */}
                          {lesson.isBoss && (
                            <span className="absolute -top-3 w-6 h-6 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center text-xs shadow-md border border-amber-300">
                              👑
                            </span>
                          )}

                          {!isUnlocked ? (
                            <Lock className="w-5 h-5 text-slate-600" />
                          ) : (
                            <span className="text-lg sm:text-xl font-black">
                              {lesson.lessonNumber}
                            </span>
                          )}

                          {/* Star badges below node number */}
                          {isCompleted && (
                            <div className="flex items-center gap-0.5 mt-0.5">
                              {[1, 2, 3].map((s) => (
                                <Star
                                  key={s}
                                  className={`w-2.5 h-2.5 ${
                                    s <= stars
                                      ? 'fill-amber-300 text-amber-300'
                                      : 'text-emerald-900/60'
                                  }`}
                                />
                              ))}
                            </div>
                          )}
                        </button>

                        {/* Lesson Label */}
                        <div className="text-center mt-3 max-w-[150px]">
                          <span className="text-xs font-bold text-slate-200 block truncate group-hover:text-white transition-colors">
                            {lesson.title}
                          </span>
                          <span className="text-[10px] text-slate-400 font-light block">
                            {lesson.estimatedMinutes} mins • +{lesson.xpReward} XP
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Boss Challenge Banner in World Footer */}
              <div className="mt-8 pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2 text-slate-300">
                  <Award className="w-4 h-4 text-amber-400" />
                  <span className="font-semibold text-white">World Milestone Exam:</span>
                  <span className="text-slate-400">{world.bossChallenge.title}</span>
                </div>

                <span className="text-indigo-400/90 font-mono text-[11px]">
                  Pass Score: {world.bossChallenge.passingScore}% Accuracy
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* 4. FROSTED-GLASS LESSON PREVIEW & DUAL-ACTION MODAL */}
      {selectedLesson && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border-2 border-indigo-500/40 rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl relative overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            {/* Ambient Background Glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10">
              {/* Modal Top Bar */}
              <div className="flex items-start justify-between gap-3 mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2.5 py-0.5 rounded text-[10px] font-extrabold uppercase bg-amber-400/20 text-amber-300 border border-amber-400/30">
                      Lesson {selectedLesson.lessonNumber} of 24
                    </span>
                    {selectedLesson.isBoss && (
                      <span className="px-2.5 py-0.5 rounded text-[10px] font-extrabold uppercase bg-rose-500/20 text-rose-300 border border-rose-500/30 flex items-center gap-1">
                        <Award className="w-3 h-3" /> Boss Recital
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-white">
                    {selectedLesson.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                    {selectedLesson.subtitle}
                  </p>
                </div>

                <button
                  onClick={() => setSelectedLesson(null)}
                  className="text-slate-400 hover:text-white p-1 rounded-lg bg-slate-800 transition-colors"
                >
                  ✕
                </button>
              </div>

              {/* Core Objectives */}
              <div className="mb-5 bg-slate-950/70 p-4 rounded-2xl border border-slate-800 text-xs">
                <span className="font-bold text-slate-400 block mb-2 uppercase tracking-wider text-[10px]">
                  What You Will Master:
                </span>
                <ul className="space-y-1.5 text-slate-200">
                  {selectedLesson.learningObjectives.slice(0, 3).map((obj, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Meta stats: Duration, XP, Stars */}
              <div className="grid grid-cols-3 gap-2 mb-6 text-center text-xs">
                <div className="bg-slate-950/50 p-2.5 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-500 uppercase block font-bold">
                    Duration
                  </span>
                  <span className="font-extrabold text-white">
                    {selectedLesson.estimatedMinutes} mins
                  </span>
                </div>

                <div className="bg-slate-950/50 p-2.5 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-500 uppercase block font-bold">
                    Reward
                  </span>
                  <span className="font-extrabold text-amber-400">
                    +{selectedLesson.xpReward} XP
                  </span>
                </div>

                <div className="bg-slate-950/50 p-2.5 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-500 uppercase block font-bold">
                    Best Score
                  </span>
                  <span className="font-extrabold text-emerald-400">
                    {progressService.current.getLessonProgress(selectedLesson.id)
                      ? `${progressService.current.getLessonProgress(selectedLesson.id)!.stars} ⭐`
                      : 'Not Started'}
                  </span>
                </div>
              </div>

              {/* DUAL ACTION BUTTONS: LEARN VS PRACTICE */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* 1. LEARN ACTION */}
                <button
                  onClick={() => {
                    const l = selectedLesson;
                    setSelectedLesson(null);
                    onSelectLearn(l);
                  }}
                  className="py-3.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs sm:text-sm border border-slate-700 hover:border-indigo-400 flex items-center justify-center gap-2 shadow-lg transition-all active:scale-95"
                >
                  <BookOpen className="w-4 h-4 text-indigo-400" />
                  <div className="text-left">
                    <span className="block font-black">LEARN</span>
                    <span className="block text-[10px] text-slate-400 font-normal">
                      Video & Theory
                    </span>
                  </div>
                </button>

                {/* 2. PRACTICE ACTION */}
                <button
                  onClick={() => {
                    const l = selectedLesson;
                    setSelectedLesson(null);
                    onSelectPractice(l);
                  }}
                  className="py-3.5 px-4 rounded-xl bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-400 hover:to-indigo-500 text-white font-bold text-xs sm:text-sm shadow-[0_0_20px_rgba(99,102,241,0.6)] flex items-center justify-center gap-2 transition-all active:scale-95"
                >
                  <Play className="w-4 h-4 fill-white" />
                  <div className="text-left">
                    <span className="block font-black">PRACTICE</span>
                    <span className="block text-[10px] text-indigo-200 font-normal">
                      Interactive Keys & Mic
                    </span>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
