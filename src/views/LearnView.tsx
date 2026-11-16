/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { GUITAR_MODULES } from '../data/guitarStructuredCurriculum';
import { GuitarLesson, LessonStatus } from '../types/guitarLessons';
import { GuitarProgressService } from '../services/guitarProgressService';
import { useInstrument } from '../contexts/InstrumentContext';
import { InstrumentEmptyState } from '../components/layout/InstrumentEmptyState';
import { PracticeMapView } from './PracticeMapView';
import { FullScreenLessonView } from '../components/lessons/FullScreenLessonView';
import { GamifiedLearningMap } from '../components/lessons/GamifiedLearningMap';
import { Lesson1_1Player } from '../components/lessons/Lesson1_1Player';
import { ProceduralMentorPlayer } from '../components/lessons/ProceduralMentorPlayer';
import { AnimatedLessonFramework } from '../components/lessons/AnimatedLessonFramework';
import { LessonPlayerEngine, LessonPlayerConfig } from '../components/lessons/LessonPlayerEngine';
import { LESSON_1_2_CONFIG } from '../data/lesson1_2Config';
import { LESSON_1_3_CONFIG } from '../data/lesson1_3Config';
import { LESSON_1_4_CONFIG } from '../data/lesson1_4Config';
import { LESSON_1_6_CONFIG } from '../data/lesson1_6Config';
import { ComprehensiveCurriculumView } from '../components/curriculum/ComprehensiveCurriculumView';
import { PianoKingdomMap } from '../components/piano/PianoKingdomMap';
import { PianoLearnView } from '../components/piano/PianoLearnView';
import { PianoPracticeStudio } from '../components/piano/PianoPracticeStudio';
import { PianoLesson } from '../types/pianoKingdom';
import {
  BookOpen,
  CheckCircle2,
  Clock,
  Sparkles,
  ArrowRight,
  Play,
  X,
  Award,
  Layers,
  ChevronRight,
  AlertCircle,
  Compass,
} from 'lucide-react';

interface LearnViewProps {
  onNavigateToPractice?: (skillName?: string) => void;
}

// Map of lesson IDs to their interactive engine configs
const INTERACTIVE_LESSON_CONFIGS: Record<string, LessonPlayerConfig> = {
  lesson_1_2: LESSON_1_2_CONFIG,
  lesson_1_3: LESSON_1_3_CONFIG,
  lesson_1_4: LESSON_1_4_CONFIG,
  lesson_1_6: LESSON_1_6_CONFIG,
};

export const LearnView: React.FC<LearnViewProps> = ({ onNavigateToPractice }) => {
  const [selectedLessonForPreview, setSelectedLessonForPreview] = useState<GuitarLesson | null>(null);
  const [activeFullScreenLesson, setActiveFullScreenLesson] = useState<GuitarLesson | null>(null);
  const [activeLesson1_1, setActiveLesson1_1] = useState<boolean>(false);
  const [activeInteractiveConfig, setActiveInteractiveConfig] = useState<LessonPlayerConfig | null>(null);
  const [activeProceduralLesson, setActiveProceduralLesson] = useState<boolean>(false);
  const [active10StepMasterclass, setActive10StepMasterclass] = useState<boolean>(false);
  const [activeLessonInitialStep, setActiveLessonInitialStep] = useState<number>(0);
  const [refreshTrigger, setRefreshTrigger] = useState<number>(0);

  const { activeInstrument, theme } = useInstrument();
  const p = theme.palette;

  const [curriculumViewMode, setCurriculumViewMode] = useState<'gamified_map' | 'practice_map' | 'master_explorer'>('gamified_map');
  const [nonGuitarMode, setNonGuitarMode] = useState<'master_explorer' | 'practice_map'>('master_explorer');
  const [keyboardMode, setKeyboardMode] = useState<'piano_kingdom' | 'master_explorer' | 'practice_map'>('piano_kingdom');
  const [activePianoLearnLesson, setActivePianoLearnLesson] = useState<PianoLesson | null>(null);
  const [activePianoPracticeLesson, setActivePianoPracticeLesson] = useState<PianoLesson | null>(null);

  if (activeInstrument === 'keyboard') {
    if (activePianoPracticeLesson) {
      return (
        <PianoPracticeStudio
          lesson={activePianoPracticeLesson}
          onBackToMap={() => setActivePianoPracticeLesson(null)}
          onOpenLearn={(lesson) => {
            setActivePianoPracticeLesson(null);
            setActivePianoLearnLesson(lesson);
          }}
          onSelectNextLesson={(nextLesson) => {
            setActivePianoPracticeLesson(nextLesson);
          }}
        />
      );
    }

    if (activePianoLearnLesson) {
      return (
        <PianoLearnView
          lesson={activePianoLearnLesson}
          onStartPractice={(lesson) => {
            setActivePianoLearnLesson(null);
            setActivePianoPracticeLesson(lesson);
          }}
          onBackToMap={() => setActivePianoLearnLesson(null)}
        />
      );
    }

    return (
      <div className="w-full flex flex-col gap-6 text-[#F6F4FF]">
        {/* Navigation Mode Switcher */}
        <div className="flex items-center justify-between flex-wrap gap-4 pb-2 border-b" style={{ borderColor: p.borderSubtle }}>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: p.primary }} />
            <span className="text-xs font-mono font-bold uppercase tracking-wider" style={{ color: p.primary }}>
              Piano / Keyboard Curriculum Hub
            </span>
          </div>

          <div className="flex items-center p-1 rounded-xl border" style={{ backgroundColor: p.bgCard, borderColor: p.borderSubtle }}>
            <button
              onClick={() => setKeyboardMode('piano_kingdom')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                keyboardMode === 'piano_kingdom'
                  ? 'shadow-md text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
              style={{
                backgroundColor: keyboardMode === 'piano_kingdom' ? p.primary : 'transparent',
                color: keyboardMode === 'piano_kingdom' ? p.textInverse : undefined,
              }}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Piano Kingdom (24 Lessons)</span>
            </button>
            <button
              onClick={() => setKeyboardMode('master_explorer')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                keyboardMode === 'master_explorer'
                  ? 'shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
              style={{
                backgroundColor: keyboardMode === 'master_explorer' ? p.primary : 'transparent',
                color: keyboardMode === 'master_explorer' ? p.textInverse : undefined,
              }}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>6-Level Master Curriculum</span>
            </button>
            <button
              onClick={() => setKeyboardMode('practice_map')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                keyboardMode === 'practice_map'
                  ? 'shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
              style={{
                backgroundColor: keyboardMode === 'practice_map' ? p.primary : 'transparent',
                color: keyboardMode === 'practice_map' ? p.textInverse : undefined,
              }}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Practice Map</span>
            </button>
          </div>
        </div>

        {keyboardMode === 'piano_kingdom' ? (
          <PianoKingdomMap
            onSelectLearn={(lesson) => setActivePianoLearnLesson(lesson)}
            onSelectPractice={(lesson) => setActivePianoPracticeLesson(lesson)}
          />
        ) : keyboardMode === 'master_explorer' ? (
          <ComprehensiveCurriculumView
            initialInstrument="keyboard"
            onNavigateToPractice={onNavigateToPractice}
          />
        ) : (
          <PracticeMapView
            activeInstrument="keyboard"
            onSelectExercise={(exerciseId) => {
              if (onNavigateToPractice) onNavigateToPractice(exerciseId);
            }}
            streakCount={7}
          />
        )}
      </div>
    );
  }

  if (activeInstrument !== 'guitar') {
    return (
      <div className="w-full flex flex-col gap-6 text-[#F6F4FF]">
        <div className="flex items-center justify-between flex-wrap gap-4 pb-2 border-b" style={{ borderColor: p.borderSubtle }}>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: p.primary }} />
            <span className="text-xs font-mono font-bold uppercase tracking-wider" style={{ color: p.primary }}>
              {theme.name} Curriculum Hub • {theme.kingdomName}
            </span>
          </div>
          <div className="flex items-center p-1 rounded-xl border" style={{ backgroundColor: p.bgCard, borderColor: p.borderSubtle }}>
            <button
              onClick={() => setNonGuitarMode('master_explorer')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                nonGuitarMode === 'master_explorer'
                  ? 'shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
              style={{
                backgroundColor: nonGuitarMode === 'master_explorer' ? p.primary : 'transparent',
                color: nonGuitarMode === 'master_explorer' ? p.textInverse : undefined,
              }}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>6-Level Master Curriculum</span>
            </button>
            <button
              onClick={() => setNonGuitarMode('practice_map')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                nonGuitarMode === 'practice_map'
                  ? 'shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
              style={{
                backgroundColor: nonGuitarMode === 'practice_map' ? p.primary : 'transparent',
                color: nonGuitarMode === 'practice_map' ? p.textInverse : undefined,
              }}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Practice Map</span>
            </button>
          </div>
        </div>

        {nonGuitarMode === 'master_explorer' ? (
          <ComprehensiveCurriculumView
            initialInstrument={activeInstrument}
            onNavigateToPractice={onNavigateToPractice}
          />
        ) : (
          <PracticeMapView
            activeInstrument={activeInstrument}
            onSelectExercise={(exerciseId) => {
              if (onNavigateToPractice) onNavigateToPractice(exerciseId);
            }}
            streakCount={7}
          />
        )}
      </div>
    );
  }

  const progressService = GuitarProgressService.getInstance();

  const getLessonStatus = (lessonId: string): LessonStatus => {
    return progressService.getLessonStatus(lessonId);
  };

  const getStatusBadge = (status: LessonStatus) => {
    switch (status) {
      case 'completed':
        return { label: 'Completed', color: '#45D483', bg: 'rgba(69, 212, 131, 0.15)' };
      case 'mastered':
        return { label: 'Mastered', color: '#8067FF', bg: 'rgba(128, 103, 255, 0.15)' };
      case 'in_progress':
        return { label: 'In Progress', color: '#F4BB55', bg: 'rgba(244, 187, 85, 0.15)' };
      default:
        return { label: 'Not Started', color: '#A9A8BA', bg: 'rgba(169, 168, 186, 0.15)' };
    }
  };

  const handleSelectLesson = (lesson: GuitarLesson) => {
    // If we're resuming the active lesson, fetch its step index
    const activeState = progressService.getActiveLessonState();
    let initialStep = 0;
    if (activeState && activeState.lessonId === lesson.id) {
      initialStep = activeState.stepIndex;
    }
    setActiveLessonInitialStep(initialStep);

    if (lesson.id === 'lesson_1_1') {
      setActiveLesson1_1(true);
    } else if (INTERACTIVE_LESSON_CONFIGS[lesson.id]) {
      // Launch the interactive engine directly for lessons with configs
      progressService.markLessonStarted(lesson.id);
      setActiveInteractiveConfig(INTERACTIVE_LESSON_CONFIGS[lesson.id]);
    } else {
      setSelectedLessonForPreview(lesson);
    }
  };

  return (
    <div className="w-full flex flex-col gap-6 text-[#F6F4FF]">
      {/* Top View Mode Switcher */}
      <div className="flex items-center justify-between flex-wrap gap-4 pb-2 border-b border-[#25273B]">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-[#8067FF] font-bold uppercase tracking-wider">
            Guitar Learning Mode:
          </span>
        </div>
        <div className="flex items-center bg-[#07080E] p-1 rounded-xl border border-[#25273B]">
          <button
            onClick={() => setCurriculumViewMode('gamified_map')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              curriculumViewMode === 'gamified_map'
                ? 'bg-[#8067FF] text-white shadow-md shadow-[#8067FF]/30'
                : 'text-[#A9A8BA] hover:text-white'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Gamified Map</span>
          </button>
          <button
            onClick={() => setCurriculumViewMode('practice_map')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              curriculumViewMode === 'practice_map'
                ? 'bg-[#8067FF] text-white shadow-md shadow-[#8067FF]/30'
                : 'text-[#A9A8BA] hover:text-white'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Practice Map</span>
          </button>
          <button
            onClick={() => setCurriculumViewMode('master_explorer')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              curriculumViewMode === 'master_explorer'
                ? 'bg-[#8067FF] text-white shadow-md shadow-[#8067FF]/30'
                : 'text-[#A9A8BA] hover:text-white'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>6-Level Master Explorer</span>
          </button>
        </div>
      </div>

      {/* Gamified Guitar Learning Map, Practice Map, or 6-Level Master Explorer */}
      {curriculumViewMode === 'practice_map' ? (
        <PracticeMapView
          activeInstrument="guitar"
          onSelectExercise={(exerciseId) => {
            if (onNavigateToPractice) onNavigateToPractice(exerciseId);
          }}
          streakCount={7}
        />
      ) : curriculumViewMode === 'master_explorer' ? (
        <ComprehensiveCurriculumView
          initialInstrument="guitar"
          onNavigateToPractice={onNavigateToPractice}
        />
      ) : (
        <GamifiedLearningMap
          modules={GUITAR_MODULES}
          getLessonStatus={getLessonStatus}
          onSelectLesson={handleSelectLesson}
        />
      )}

      {/* FULL-SCREEN LEVEL 1.1 INTERACTIVE EXPERIENCE */}
      {activeLesson1_1 && (
        <Lesson1_1Player
          onClose={() => setActiveLesson1_1(false)}
          onComplete={() => {
            setActiveLesson1_1(false);
            setRefreshTrigger((prev) => prev + 1);
          }}
          onNavigateToPractice={onNavigateToPractice}
          initialStageIndex={activeLessonInitialStep}
        />
      )}

      {/* INTERACTIVE LESSON ENGINE (1.2, 1.3, 1.4, 1.6) */}
      {activeInteractiveConfig && (
        <LessonPlayerEngine
          config={activeInteractiveConfig}
          onClose={() => setActiveInteractiveConfig(null)}
          onComplete={() => {
            setActiveInteractiveConfig(null);
            setRefreshTrigger((prev) => prev + 1);
          }}
          onNavigateToPractice={onNavigateToPractice}
          initialStageIndex={activeLessonInitialStep}
        />
      )}

      {/* LESSON DETAIL PREVIEW MODAL (Section 53) */}
      {selectedLessonForPreview && (
        <div className="fixed inset-0 z-50 bg-[#0D0E17]/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-xl bg-[#151725] border border-[#303348] rounded-3xl p-6 sm:p-7 flex flex-col gap-6 shadow-2xl animate-in zoom-in-95 duration-200">
            {/* Header */}
            <div className="flex items-start justify-between border-b border-[#303348] pb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-mono font-bold text-[#FF8066]">
                    Lesson {selectedLessonForPreview.lessonNumber}
                  </span>
                  <span className="text-[#303348]">·</span>
                  <span className="text-xs text-[#A9A8BA]">
                    {selectedLessonForPreview.difficulty}
                  </span>
                </div>
                <h3 className="text-xl font-extrabold text-[#F6F4FF]">
                  {selectedLessonForPreview.title}
                </h3>
              </div>

              <button
                onClick={() => setSelectedLessonForPreview(null)}
                className="p-1.5 rounded-lg text-[#A9A8BA] hover:text-[#F6F4FF] hover:bg-[#1D2032] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Subtitle & Goal */}
            <div className="flex flex-col gap-3">
              <p className="text-xs text-[#E2E1EC] leading-relaxed">
                {selectedLessonForPreview.subtitle}
              </p>

              <div className="p-3.5 rounded-xl bg-[#0D0E17] border border-[#303348] flex items-center justify-between text-xs">
                <span className="text-[#A9A8BA] flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#8067FF]" />
                  <span>Duration: {selectedLessonForPreview.durationMinutes} minutes</span>
                </span>
                <span
                  className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold"
                  style={{
                    color: getStatusBadge(getLessonStatus(selectedLessonForPreview.id)).color,
                    backgroundColor: getStatusBadge(getLessonStatus(selectedLessonForPreview.id)).bg,
                  }}
                >
                  {getStatusBadge(getLessonStatus(selectedLessonForPreview.id)).label}
                </span>
              </div>
            </div>

            {/* What you will learn */}
            <div>
              <h4 className="text-xs font-bold text-[#F6F4FF] uppercase tracking-wider mb-2">
                What You Will Learn
              </h4>
              <ul className="space-y-2 text-xs text-[#A9A8BA]">
                {selectedLessonForPreview.whatYouWillLearn.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#54D6C3] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Launch Lesson Button */}
            <div className="pt-2 border-t border-[#303348] flex items-center justify-between">
              <button
                onClick={() => setSelectedLessonForPreview(null)}
                className="text-xs text-[#A9A8BA] hover:text-[#F6F4FF]"
              >
                Cancel
              </button>

              <div className="flex items-center gap-2 flex-wrap">
                <button
                  onClick={() => {
                    setSelectedLessonForPreview(null);
                    setActive10StepMasterclass(true);
                  }}
                  className="px-4 py-3 rounded-xl bg-gradient-to-r from-[#8067FF] to-[#54D6C3] hover:brightness-110 text-white font-extrabold text-xs flex items-center gap-2 shadow-lg shadow-[#8067FF]/25 transition-all hover:scale-[1.02]"
                >
                  <Sparkles className="w-4 h-4 fill-current" />
                  <span>10-Step Masterclass</span>
                </button>

                <button
                  onClick={() => {
                    setSelectedLessonForPreview(null);
                    setActiveProceduralLesson(true);
                  }}
                  className="px-3.5 py-3 rounded-xl bg-[#151725] border border-[#303348] hover:border-[#8067FF] text-[#A9A8BA] hover:text-white font-bold text-xs flex items-center gap-2 transition-all"
                >
                  <span>Quick Demo</span>
                </button>

                <button
                  onClick={() => {
                    const target = selectedLessonForPreview;
                    setSelectedLessonForPreview(null);
                    if (target) {
                      if (target.id === 'lesson_1_1') {
                        const activeState = progressService.getActiveLessonState();
                        let initialStep = 0;
                        if (activeState && activeState.lessonId === target.id) {
                          initialStep = activeState.stepIndex;
                        }
                        setActiveLessonInitialStep(initialStep);
                        setActiveLesson1_1(true);
                      } else {
                        progressService.markLessonStarted(target.id);
                        setActiveFullScreenLesson(target);
                      }
                    }
                  }}
                  className="px-6 py-3 rounded-xl bg-[#8067FF] hover:bg-[#6952E6] text-white font-extrabold text-xs flex items-center gap-2 shadow-lg shadow-[#8067FF]/25 transition-all hover:scale-[1.02]"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>
                    {selectedLessonForPreview && getLessonStatus(selectedLessonForPreview.id) === 'in_progress'
                      ? 'Continue Lesson'
                      : selectedLessonForPreview && getLessonStatus(selectedLessonForPreview.id) === 'completed'
                      ? 'Review Lesson'
                      : 'Start Lesson'}
                  </span>
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* FULL-SCREEN LESSON VIEW */}
      {activeFullScreenLesson && (
        <FullScreenLessonView
          lesson={activeFullScreenLesson}
          onClose={() => setActiveFullScreenLesson(null)}
          initialStepIndex={activeLessonInitialStep}
          onLessonCompleted={(lessonId) => {
            setActiveFullScreenLesson(null);
          }}
          onNavigateToPractice={(skill) => {
            setActiveFullScreenLesson(null);
            if (onNavigateToPractice) onNavigateToPractice(skill);
          }}
          onNavigateToLearn={() => {
            setActiveFullScreenLesson(null);
          }}
        />
      )}

      {/* PROCEDURAL ANIMATED MENTOR PLAYER */}
      {activeProceduralLesson && (
        <ProceduralMentorPlayer
          instrument="guitar"
          onClose={() => setActiveProceduralLesson(false)}
          onComplete={() => {
            setActiveProceduralLesson(false);
            setRefreshTrigger((prev) => prev + 1);
          }}
        />
      )}

      {/* 10-STEP EDUCATIONAL ANIMATED MASTERCLASS */}
      {active10StepMasterclass && (
        <AnimatedLessonFramework
          instrument="guitar"
          onClose={() => setActive10StepMasterclass(false)}
          onComplete={() => {
            setActive10StepMasterclass(false);
            setRefreshTrigger((prev) => prev + 1);
          }}
        />
      )}
    </div>
  );
};
