/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { InstrumentType } from '../../types/vibex';
import {
  CurriculumLevelId,
  CURRICULUM_LEVELS_METADATA,
  Complete19PointLesson,
} from '../../types/curriculumMaster';
import {
  CURRICULUM_CHAPTERS,
  COMPLETE_LESSONS_DATABASE,
} from '../../data/curriculumDatabase';
import { VibexAudioEngine } from '../../services/audioEngine';
import {
  BookOpen,
  Award,
  CheckCircle2,
  Clock,
  Sparkles,
  Play,
  Volume2,
  ChevronRight,
  X,
  AlertTriangle,
  Activity,
  Sliders,
  Compass,
  HelpCircle,
  Layers,
  ShieldCheck,
  Check,
  Music2,
  RotateCcw,
} from 'lucide-react';

interface ComprehensiveCurriculumViewProps {
  initialInstrument?: InstrumentType;
  onNavigateToPractice?: (skillName?: string) => void;
  className?: string;
}

export const ComprehensiveCurriculumView: React.FC<ComprehensiveCurriculumViewProps> = ({
  initialInstrument = 'guitar',
  onNavigateToPractice,
  className = '',
}) => {
  const [selectedInstrument, setSelectedInstrument] = useState<InstrumentType>(initialInstrument);
  const [selectedLevel, setSelectedLevel] = useState<CurriculumLevelId>('level_1');
  const [selectedChapterId, setSelectedChapterId] = useState<string | null>(null);
  const [active19PointLesson, setActive19PointLesson] = useState<Complete19PointLesson | null>(null);
  const [activeTabSection, setActiveTabSection] = useState<'theory' | 'demo' | 'practice' | 'assessment' | 'summary'>('theory');

  // Interactive Quiz state inside the lesson runner
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem('vibex_completed_19point_lessons');
      return saved ? new Set(JSON.parse(saved)) : new Set(['G1.1.1']);
    } catch {
      return new Set(['G1.1.1']);
    }
  });

  const audioEngine = VibexAudioEngine.getInstance();

  // Filter chapters by instrument and level
  const chapters = React.useMemo(() => {
    return CURRICULUM_CHAPTERS.filter(
      (c) => c.instrument === selectedInstrument && c.level === selectedLevel
    );
  }, [selectedInstrument, selectedLevel]);

  // Lessons for the active chapter or all in the level
  const currentLessons = React.useMemo(() => {
    const all = Object.values(COMPLETE_LESSONS_DATABASE).filter(
      (l) => l.instrument === selectedInstrument && l.level === selectedLevel
    );
    if (!selectedChapterId) return all;
    return all.filter((l) => l.chapterId === selectedChapterId);
  }, [selectedInstrument, selectedLevel, selectedChapterId]);

  const handleOpenLesson = (lesson: Complete19PointLesson) => {
    setActive19PointLesson(lesson);
    setActiveTabSection('theory');
    setQuizAnswers({});
  };

  const handlePlayReferenceAudio = (frequencies: number[], instrument: InstrumentType, durationMs: number) => {
    frequencies.forEach((freq, idx) => {
      setTimeout(() => {
        audioEngine.playInstrumentNote(instrument, freq, durationMs);
      }, idx * 80);
    });
  };

  const handleSelectQuizOption = (questionId: string, optionIndex: number) => {
    setQuizAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleMarkLessonComplete = (lessonId: string) => {
    setCompletedLessons((prev) => {
      const next = new Set(prev);
      next.add(lessonId);
      try {
        localStorage.setItem('vibex_completed_19point_lessons', JSON.stringify([...next]));
      } catch (err) {
        console.error('Failed to save completed lesson:', err);
      }
      return next;
    });
    setActive19PointLesson(null);
  };

  const levelMeta = CURRICULUM_LEVELS_METADATA[selectedLevel];

  return (
    <div className={`w-full flex flex-col gap-6 text-[#F6F4FF] ${className}`}>
      {/* ========================================================= */}
      {/* 1. HEADER & INSTRUMENT TRACK SELECTOR */}
      {/* ========================================================= */}
      <div className="bg-[#121320] border border-[#25273B] rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 rounded-full bg-[#8067FF]/20 text-[#8067FF] text-xs font-mono font-bold uppercase tracking-wider border border-[#8067FF]/30">
              Master Curriculum
            </span>
            <span className="text-xs font-mono text-[#A9A8BA]">Levels 1–6</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Complete Music Education Journey
          </h1>
          <p className="text-sm text-[#A9A8BA] mt-1.5 max-w-2xl leading-relaxed">
            From absolute beginner to professional mastery. Every lesson includes in-depth theory, procedural demonstrations, acoustic reference audio, guided practice, and AI performance assessments.
          </p>
        </div>

        {/* 4 Instrument Switcher Tabs */}
        <div className="flex items-center bg-[#07080E] p-1.5 rounded-2xl border border-[#25273B] shrink-0 self-start md:self-auto overflow-x-auto">
          {[
            { id: 'guitar' as InstrumentType, label: 'Guitar', icon: '🎸' },
            { id: 'keyboard' as InstrumentType, label: 'Piano / Keyboard', icon: '🎹' },
            { id: 'violin' as InstrumentType, label: 'Violin', icon: '🎻' },
            { id: 'bansuri' as InstrumentType, label: 'Bansuri', icon: '🪈' },
          ].map(({ id, label, icon }) => (
            <button
              key={id}
              onClick={() => {
                setSelectedInstrument(id);
                setSelectedChapterId(null);
              }}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                selectedInstrument === id
                  ? 'bg-[#8067FF] text-white shadow-lg shadow-[#8067FF]/30'
                  : 'text-[#A9A8BA] hover:text-white'
              }`}
            >
              <span>{icon}</span>
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* ========================================================= */}
      {/* 2. 6-LEVEL PROGRESSIVE MASTERY LADDER */}
      {/* ========================================================= */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {(Object.keys(CURRICULUM_LEVELS_METADATA) as CurriculumLevelId[]).map((lvl) => {
          const m = CURRICULUM_LEVELS_METADATA[lvl];
          const isSelected = selectedLevel === lvl;
          return (
            <button
              key={lvl}
              onClick={() => {
                setSelectedLevel(lvl);
                setSelectedChapterId(null);
              }}
              className={`p-3.5 rounded-2xl border text-left transition-all flex flex-col justify-between gap-2 ${
                isSelected
                  ? 'bg-[#151725] border-[#8067FF] shadow-lg shadow-[#8067FF]/20 scale-102 ring-1 ring-[#8067FF]'
                  : 'bg-[#0D0E17] border-[#25273B] text-[#A9A8BA] hover:border-[#8067FF]/40 hover:text-white'
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-mono font-bold"
                  style={{
                    backgroundColor: `${m.color}25`,
                    color: m.color,
                  }}
                >
                  {m.levelNumber}
                </span>
                <span className="text-[10px] font-mono text-[#A9A8BA]">{m.durationEstimate}</span>
              </div>
              <div>
                <h4 className="text-xs font-bold text-white leading-tight">{m.name.split(': ')[1] || m.name}</h4>
                <p className="text-[10px] text-[#A9A8BA] line-clamp-1 mt-0.5">{m.focus}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Level Summary Banner */}
      <div className="bg-[#121320] border border-[#25273B] rounded-2xl p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-xs font-mono text-[#8067FF] font-bold uppercase tracking-wider">
            {levelMeta.name}
          </span>
          <p className="text-xs text-[#F6F4FF] mt-0.5">
            <strong>Target Outcome:</strong> {levelMeta.outcome}
          </p>
        </div>
        <div className="text-xs font-mono text-[#A9A8BA] shrink-0">
          Estimated Duration: <strong className="text-white">{levelMeta.durationEstimate}</strong>
        </div>
      </div>

      {/* ========================================================= */}
      {/* 3. CHAPTER NAVIGATION & LESSON LIST */}
      {/* ========================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Chapters in this Level */}
        <div className="lg:col-span-4 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#8067FF]" />
              Chapters ({chapters.length})
            </h3>
            {selectedChapterId && (
              <button
                onClick={() => setSelectedChapterId(null)}
                className="text-xs text-[#8067FF] hover:underline"
              >
                View All
              </button>
            )}
          </div>

          <div className="space-y-2.5">
            {chapters.map((ch, idx) => {
              const isSelected = selectedChapterId === ch.id;
              return (
                <button
                  key={ch.id}
                  onClick={() => setSelectedChapterId(ch.id)}
                  className={`w-full p-4 rounded-2xl border text-left transition-all flex flex-col gap-1.5 ${
                    isSelected
                      ? 'bg-[#151725] border-[#8067FF] shadow-md shadow-[#8067FF]/20 ring-1 ring-[#8067FF]'
                      : 'bg-[#0D0E17] border-[#25273B] text-[#A9A8BA] hover:border-[#8067FF]/40 hover:text-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono text-[#8067FF] font-bold">
                      Part {idx + 1}
                    </span>
                    <span className="text-[10px] font-mono text-[#A9A8BA] flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {ch.estimatedMinutes}m
                    </span>
                  </div>
                  <h4 className="text-xs sm:text-sm font-bold text-white leading-tight">{ch.title}</h4>
                  <p className="text-[11px] text-[#A9A8BA] line-clamp-2 leading-relaxed">{ch.description}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Lessons in Active Level / Chapter */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#54D6C3]" />
              Structured 19-Point Lessons ({currentLessons.length})
            </h3>
            <span className="text-xs text-[#A9A8BA] font-mono">
              Completed: <strong className="text-emerald-400">{completedLessons.size}</strong>
            </span>
          </div>

          <div className="space-y-3">
            {currentLessons.map((lesson) => {
              const isCompleted = completedLessons.has(lesson.id);
              return (
                <div
                  key={lesson.id}
                  className="bg-[#0D0E17] border border-[#25273B] hover:border-[#8067FF]/50 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all hover:bg-[#121320]"
                >
                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-2 py-0.5 rounded-full bg-white/10 text-white font-mono text-[10px] font-bold">
                        {lesson.lessonNumber}
                      </span>
                      <span className="text-xs font-mono text-[#8067FF] uppercase">{lesson.sourceReference}</span>
                      {isCompleted && (
                        <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-mono flex items-center gap-1 border border-emerald-500/30">
                          <Check className="w-3 h-3" /> Completed
                        </span>
                      )}
                    </div>
                    <h4 className="text-base font-bold text-white leading-snug">{lesson.title}</h4>
                    <p className="text-xs text-[#A9A8BA] leading-relaxed line-clamp-2">{lesson.subtitle}</p>

                    {/* Feature badges */}
                    <div className="flex items-center gap-2 pt-1 flex-wrap text-[10px] font-mono text-[#A9A8BA]">
                      <span className="px-2 py-0.5 rounded-lg bg-[#151725] border border-[#25273B]">Theory</span>
                      <span className="px-2 py-0.5 rounded-lg bg-[#151725] border border-[#25273B]">Procedural Demo</span>
                      <span className="px-2 py-0.5 rounded-lg bg-[#151725] border border-[#25273B]">Audio Ref</span>
                      <span className="px-2 py-0.5 rounded-lg bg-[#151725] border border-[#25273B]">AI Assessment</span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleOpenLesson(lesson)}
                    className="px-4 py-2.5 rounded-xl bg-[#8067FF] hover:bg-[#6D53F0] text-white text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#8067FF]/30 shrink-0 hover:scale-105"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Start Masterclass</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ========================================================= */}
      {/* 4. COMPLETE 19-POINT LESSON RUNNER MODAL */}
      {/* ========================================================= */}
      {active19PointLesson && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-hidden">
          <div className="bg-[#0D0E17] border border-[#303348] rounded-3xl w-full max-w-5xl h-[92vh] flex flex-col shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="p-5 sm:px-8 bg-[#121320] border-b border-[#303348] flex items-center justify-between gap-4 shrink-0">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-full bg-[#8067FF]/20 text-[#8067FF] text-[10px] font-mono font-bold uppercase border border-[#8067FF]/30">
                    19-Point Masterclass
                  </span>
                  <span className="text-xs font-mono text-[#A9A8BA]">
                    {active19PointLesson.instrument.toUpperCase()} • {active19PointLesson.lessonNumber}
                  </span>
                </div>
                <h2 className="text-lg sm:text-xl font-extrabold text-white mt-1">
                  {active19PointLesson.title}
                </h2>
              </div>
              <button
                onClick={() => setActive19PointLesson(null)}
                className="w-9 h-9 rounded-xl bg-[#151725] hover:bg-[#202336] border border-[#303348] flex items-center justify-center text-[#A9A8BA] hover:text-white transition-all shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Navigation Tabs (19 Points Grouped into 5 Pillars) */}
            <div className="bg-[#07080E] border-b border-[#25273B] px-6 flex items-center gap-2 overflow-x-auto shrink-0">
              {[
                { id: 'theory' as const, label: '1–5. Theory & Anatomy' },
                { id: 'demo' as const, label: '6–9. Demo & Audio' },
                { id: 'practice' as const, label: '10–13. Guided Drills' },
                { id: 'assessment' as const, label: '14–16. AI & Quiz' },
                { id: 'summary' as const, label: '17–19. Summary & Finish' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTabSection(tab.id)}
                  className={`py-3 px-3 text-xs font-mono font-bold border-b-2 transition-all shrink-0 ${
                    activeTabSection === tab.id
                      ? 'border-[#8067FF] text-[#8067FF]'
                      : 'border-transparent text-[#A9A8BA] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Modal Body Content */}
            <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6">
              {/* SECTION 1: THEORY & ANATOMY (Points 1–5) */}
              {activeTabSection === 'theory' && (
                <div className="space-y-6 animate-in fade-in duration-150">
                  {/* 1. Introduction */}
                  <div className="p-4 rounded-2xl bg-[#151725] border border-[#303348]">
                    <span className="text-[10px] font-mono text-[#8067FF] font-bold uppercase tracking-wider block mb-1">
                      1. Lesson Introduction
                    </span>
                    <p className="text-sm text-[#F6F4FF] leading-relaxed">
                      {active19PointLesson.introduction}
                    </p>
                  </div>

                  {/* 2. Learning Objectives & Prerequisites */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-[#151725] border border-[#303348]">
                      <span className="text-[10px] font-mono text-[#54D6C3] font-bold uppercase tracking-wider block mb-2">
                        2. Learning Objectives
                      </span>
                      <ul className="space-y-1.5 text-xs text-[#F6F4FF]">
                        {active19PointLesson.learningObjectives.map((obj, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#54D6C3] shrink-0 mt-0.5" />
                            <span>{obj}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#151725] border border-[#303348]">
                      <span className="text-[10px] font-mono text-[#A9A8BA] font-bold uppercase tracking-wider block mb-2">
                        3. Prerequisites
                      </span>
                      <ul className="space-y-1.5 text-xs text-[#A9A8BA]">
                        {active19PointLesson.prerequisites.map((pre, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#8067FF] shrink-0 mt-1.5" />
                            <span>{pre}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* 4. Theoretical Explanation */}
                  <div className="p-5 rounded-2xl bg-[#151725] border border-[#303348] space-y-2">
                    <span className="text-[10px] font-mono text-[#F4BB55] font-bold uppercase tracking-wider block">
                      4. In-Depth Music Theory & Physics
                    </span>
                    <p className="text-sm text-[#F6F4FF] leading-relaxed">
                      {active19PointLesson.theoreticalExplanation}
                    </p>
                  </div>

                  {/* 5. Illustrations & Schematics */}
                  <div className="p-5 rounded-2xl bg-[#121320] border border-[#303348] space-y-3">
                    <span className="text-[10px] font-mono text-[#8067FF] font-bold uppercase tracking-wider block">
                      5. Instrument Anatomy Schematic: {active19PointLesson.illustrations.title}
                    </span>
                    <p className="text-xs text-[#A9A8BA]">
                      {active19PointLesson.illustrations.description}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {active19PointLesson.illustrations.visualElements.map((el, i) => (
                        <span key={i} className="px-3 py-1 rounded-xl bg-[#151725] border border-[#303348] text-xs font-mono text-emerald-300">
                          {el}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* SECTION 2: DEMONSTRATION & AUDIO (Points 6–9) */}
              {activeTabSection === 'demo' && (
                <div className="space-y-6 animate-in fade-in duration-150">
                  {/* 6. Animated Demonstration Preview */}
                  <div className="p-5 rounded-2xl bg-[#151725] border border-[#303348] flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <span className="text-[10px] font-mono text-[#8067FF] font-bold uppercase tracking-wider block mb-1">
                        6. 2D Avatar Procedural Demonstration
                      </span>
                      <h4 className="text-sm font-bold text-white">
                        Mentor Action: {active19PointLesson.animatedDemonstration.mentorAction.toUpperCase()}
                      </h4>
                      <p className="text-xs text-[#A9A8BA] mt-0.5">
                        Suggested Camera Perspective: {active19PointLesson.animatedDemonstration.suggestedCameraAngle}
                      </p>
                    </div>

                    <button
                      onClick={() => handlePlayReferenceAudio(
                        active19PointLesson.referenceAudio.frequencies,
                        active19PointLesson.referenceAudio.instrument,
                        active19PointLesson.referenceAudio.durationMs
                      )}
                      className="px-4 py-2.5 rounded-xl bg-[#54D6C3] hover:bg-[#34C5B0] text-[#07080E] font-bold text-xs flex items-center gap-2 shadow-lg transition-all shrink-0"
                    >
                      <Volume2 className="w-4 h-4" />
                      <span>Play Acoustic Reference</span>
                    </button>
                  </div>

                  {/* 7. Step-by-Step Practical Demonstration */}
                  <div className="space-y-3">
                    <span className="text-[10px] font-mono text-[#54D6C3] font-bold uppercase tracking-wider block">
                      7. Step-by-Step Physical Execution Breakdown
                    </span>
                    <div className="space-y-3">
                      {active19PointLesson.stepByStepPractical.map((step) => (
                        <div key={step.stepNumber} className="p-4 rounded-2xl bg-[#151725] border border-[#303348] flex items-start gap-4">
                          <span className="w-7 h-7 rounded-xl bg-[#8067FF]/20 text-[#8067FF] border border-[#8067FF]/40 flex items-center justify-center text-xs font-mono font-bold shrink-0">
                            {step.stepNumber}
                          </span>
                          <div className="space-y-1">
                            <p className="text-sm font-bold text-white">{step.instruction}</p>
                            <p className="text-xs text-emerald-300 font-mono">
                              <strong>Mechanical Cue:</strong> {step.mechanicalCue}
                            </p>
                            <p className="text-xs text-[#A9A8BA]">
                              <strong>Visual Focus:</strong> {step.visualFocus}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 8. Musical Notation */}
                  <div className="p-5 rounded-2xl bg-[#0D0E17] border border-[#303348] space-y-2">
                    <span className="text-[10px] font-mono text-[#F4BB55] font-bold uppercase tracking-wider block">
                      8. Musical Notation & Tablature ({active19PointLesson.musicalNotation.type.toUpperCase()})
                    </span>
                    <pre className="p-4 rounded-xl bg-[#07080E] text-xs font-mono text-emerald-400 overflow-x-auto leading-relaxed border border-[#25273B]">
                      {active19PointLesson.musicalNotation.content}
                    </pre>
                  </div>

                  {/* 9. Reference Audio */}
                  <div className="p-4 rounded-2xl bg-[#151725] border border-cyan-500/30 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-cyan-500/20 text-cyan-300 flex items-center justify-center">
                        <Music2 className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-xs font-bold text-white block">9. Web Audio Synthetic Reference</span>
                        <span className="text-[11px] text-[#A9A8BA] font-mono">{active19PointLesson.referenceAudio.description}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => handlePlayReferenceAudio(
                        active19PointLesson.referenceAudio.frequencies,
                        active19PointLesson.referenceAudio.instrument,
                        active19PointLesson.referenceAudio.durationMs
                      )}
                      className="px-3 py-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 text-xs font-mono font-bold flex items-center gap-1.5 transition-all"
                    >
                      <Volume2 className="w-3.5 h-3.5" /> Re-Play
                    </button>
                  </div>
                </div>
              )}

              {/* SECTION 3: GUIDED DRILLS (Points 10–13) */}
              {activeTabSection === 'practice' && (
                <div className="space-y-6 animate-in fade-in duration-150">
                  {/* 10. Guided Practice */}
                  <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/40 space-y-2">
                    <span className="text-[10px] font-mono text-amber-300 font-bold uppercase tracking-wider block">
                      10. Guided Practice Drill
                    </span>
                    <p className="text-sm font-bold text-white">{active19PointLesson.guidedPractice.prompt}</p>
                    <div className="flex items-center gap-4 text-xs font-mono text-amber-200 pt-1">
                      <span>Target Tempo: {active19PointLesson.guidedPractice.tempoBpm} BPM</span>
                      <span>•</span>
                      <span>Repetitions: {active19PointLesson.guidedPractice.repetitions}x</span>
                    </div>
                  </div>

                  {/* 11. Independent Practice */}
                  <div className="p-5 rounded-2xl bg-[#151725] border border-[#303348] space-y-2">
                    <span className="text-[10px] font-mono text-[#8067FF] font-bold uppercase tracking-wider block">
                      11. Independent Solo Practice
                    </span>
                    <p className="text-sm text-[#F6F4FF] leading-relaxed">
                      {active19PointLesson.independentPractice.instructions}
                    </p>
                    <div className="text-xs font-mono text-[#A9A8BA]">
                      Prescribed Goal: {active19PointLesson.independentPractice.dailyGoalMinutes} min / day ({active19PointLesson.independentPractice.targetRepetitions} repetitions)
                    </div>
                  </div>

                  {/* 12 & 13. Common Mistakes & Corrections */}
                  <div className="space-y-3">
                    <span className="text-[10px] font-mono text-red-400 font-bold uppercase tracking-wider block">
                      12 & 13. Common Mistakes vs Biomechanical Corrections
                    </span>
                    {active19PointLesson.commonMistakes.map((cm, i) => (
                      <div key={i} className="p-4 rounded-2xl bg-[#151725] border border-red-500/30 space-y-3">
                        <div className="flex items-start gap-3">
                          <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                          <div>
                            <p className="text-xs font-bold text-red-300">Pitfall: {cm.mistake}</p>
                            <p className="text-[11px] text-[#A9A8BA] mt-0.5">Root Cause: {cm.rootCause}</p>
                          </div>
                        </div>

                        {active19PointLesson.correctionInstructions[i] && (
                          <div className="pt-2 border-t border-[#303348] flex items-start gap-3 text-xs text-emerald-300">
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                            <div>
                              <p className="font-bold">Corrective Action: {active19PointLesson.correctionInstructions[i].action}</p>
                              <p className="text-[11px] text-emerald-400/80 font-mono mt-0.5">
                                Tactile Fix: {active19PointLesson.correctionInstructions[i].tactileFix}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* SECTION 4: AI & QUIZ (Points 14–16) */}
              {activeTabSection === 'assessment' && (
                <div className="space-y-6 animate-in fade-in duration-150">
                  {/* 14. AI-Assisted Evaluation Trigger */}
                  <div className="p-5 rounded-2xl bg-[#151725] border border-purple-500/30 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono text-purple-400 font-bold uppercase tracking-wider block">
                        14. Live AI Verification Engine
                      </span>
                      <h4 className="text-sm font-bold text-white">
                        Mode: {active19PointLesson.aiAssistedPractice.evaluationMode.toUpperCase()}
                      </h4>
                      <p className="text-xs text-[#A9A8BA]">
                        {active19PointLesson.aiAssistedPractice.guidancePrompt}
                      </p>
                    </div>

                    <button
                      onClick={() => onNavigateToPractice && onNavigateToPractice()}
                      className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-purple-600/30 transition-all shrink-0"
                    >
                      <Activity className="w-4 h-4" />
                      <span>Launch AI Practice</span>
                    </button>
                  </div>

                  {/* 15. Knowledge Assessment (Quiz) */}
                  <div className="space-y-4">
                    <span className="text-[10px] font-mono text-[#54D6C3] font-bold uppercase tracking-wider block">
                      15. Knowledge Assessment Quiz
                    </span>

                    {active19PointLesson.knowledgeAssessment.map((q) => {
                      const selected = quizAnswers[q.id];
                      return (
                        <div key={q.id} className="p-5 rounded-2xl bg-[#151725] border border-[#303348] space-y-3">
                          <p className="text-sm font-bold text-white">{q.prompt}</p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {q.options.map((opt, optIdx) => {
                              const isChosen = selected === optIdx;
                              const isCorrect = optIdx === q.correctIndex;
                              let btnClass = 'bg-[#0D0E17] border-[#303348] text-[#A9A8BA] hover:text-white';
                              if (selected !== undefined) {
                                if (isCorrect) {
                                  btnClass = 'bg-emerald-500/20 border-emerald-500 text-emerald-300 font-bold';
                                } else if (isChosen) {
                                  btnClass = 'bg-red-500/20 border-red-500 text-red-300';
                                }
                              }

                              return (
                                <button
                                  key={optIdx}
                                  onClick={() => handleSelectQuizOption(q.id, optIdx)}
                                  disabled={selected !== undefined}
                                  className={`p-3 rounded-xl border text-left text-xs transition-all ${btnClass}`}
                                >
                                  {opt}
                                </button>
                              );
                            })}
                          </div>

                          {selected !== undefined && (
                            <p className="text-xs text-emerald-300 pt-1 font-mono leading-relaxed">
                              {q.explanation}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* 16. Practical Performance Assessment */}
                  <div className="p-5 rounded-2xl bg-[#121320] border border-emerald-500/30 space-y-2">
                    <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase tracking-wider block">
                      16. Practical Performance Assessment Benchmark
                    </span>
                    <p className="text-sm font-bold text-white">{active19PointLesson.performanceAssessment.prompt}</p>
                    <p className="text-xs text-[#A9A8BA]">
                      <strong>Expected Result:</strong> {active19PointLesson.performanceAssessment.expectedResult}
                    </p>
                    <p className="text-xs text-emerald-300 font-mono">
                      <strong>Pass Benchmark:</strong> {active19PointLesson.performanceAssessment.passCriteria}
                    </p>
                  </div>
                </div>
              )}

              {/* SECTION 5: SUMMARY & COMPLETION (Points 17–19) */}
              {activeTabSection === 'summary' && (
                <div className="space-y-6 animate-in fade-in duration-150">
                  {/* 17. Lesson Summary */}
                  <div className="p-5 rounded-2xl bg-[#151725] border border-[#303348] space-y-3">
                    <span className="text-[10px] font-mono text-[#8067FF] font-bold uppercase tracking-wider block">
                      17. Lesson Summary & Memory Anchor
                    </span>
                    <ul className="space-y-2 text-xs text-[#F6F4FF]">
                      {active19PointLesson.lessonSummary.keyTakeaways.map((takeaway, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-[#8067FF] shrink-0 mt-0.5" />
                          <span>{takeaway}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="pt-2 border-t border-[#303348] text-xs font-mono text-amber-300">
                      <strong>Muscle Memory Anchor:</strong> {active19PointLesson.lessonSummary.muscleMemoryAnchor}
                    </div>
                  </div>

                  {/* 18. Homework & Revision */}
                  <div className="p-5 rounded-2xl bg-[#151725] border border-[#303348] space-y-2">
                    <span className="text-[10px] font-mono text-[#54D6C3] font-bold uppercase tracking-wider block">
                      18. Homework & Daily Revision Protocol
                    </span>
                    <p className="text-sm font-bold text-white">{active19PointLesson.homeworkRevision.dailyDrill}</p>
                    <p className="text-xs text-[#A9A8BA] font-mono">
                      Frequency: {active19PointLesson.homeworkRevision.reviewFrequency} ({active19PointLesson.homeworkRevision.targetRepetitions} reps)
                    </p>
                  </div>

                  {/* 19. Completion Criteria & Mark Complete Button */}
                  <div className="p-6 rounded-2xl bg-gradient-to-r from-[#8067FF]/20 to-[#54D6C3]/20 border border-[#8067FF]/40 text-center space-y-4">
                    <div>
                      <span className="text-xs font-mono text-[#54D6C3] font-bold uppercase tracking-wider block">
                        19. Completion Criteria Satisfied
                      </span>
                      <h3 className="text-lg font-bold text-white mt-1">Ready to Claim Your XP</h3>
                      <p className="text-xs text-[#A9A8BA] max-w-md mx-auto mt-1">
                        Quiz score evaluated, theoretical principles understood, and performance benchmarks confirmed.
                      </p>
                    </div>

                    <button
                      onClick={() => handleMarkLessonComplete(active19PointLesson.id)}
                      className="px-6 py-3 rounded-xl bg-[#8067FF] hover:bg-[#6D53F0] text-white font-bold text-sm shadow-xl shadow-[#8067FF]/30 transition-all hover:scale-105 active:scale-95"
                    >
                      Complete Masterclass & Unlock Next (+150 XP)
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
