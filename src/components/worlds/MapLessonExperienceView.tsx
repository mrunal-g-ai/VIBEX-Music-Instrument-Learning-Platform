/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ResolvedMapLessonNode } from '../../services/mapLessonResolver';
import { getKingdomByInstrument } from '../../data/kingdoms/kingdomRegistry';
import { KingdomLesson } from '../../types/kingdomAdventure';
import { useInstrument } from '../../contexts/InstrumentContext';
import { VibexMentorAvatar } from '../common/VibexMentorAvatar';
import { PianoLearnView } from '../piano/PianoLearnView';
import { AnimatedLessonFramework } from '../lessons/AnimatedLessonFramework';
import { BansuriInteractiveLessonView } from '../lessons/BansuriInteractiveLessonView';
import { PianoInteractiveLessonView } from '../lessons/PianoInteractiveLessonView';
import {
  AdventureLessonShell,
  AdventureStageId,
} from '../lessons/AdventureLessonShell';
import {
  ArrowLeft,
  CheckCircle2,
  BookOpen,
  Play,
  AlertTriangle,
  Sparkles,
  Award,
  Zap,
  Clock,
  HelpCircle,
  Compass,
  Star,
  Target,
  Music,
  CheckSquare,
  Video,
  ClipboardCheck,
} from 'lucide-react';

interface LessonMistakeCorrectionView {
  mistake: string;
  correction: string;
}

interface LessonPedagogyView {
  learningObjective: string;
  stepByStepExplanation: string[];
  instrumentDemonstration: string;
  practicalExercise: string;
  commonMistakesAndCorrections: LessonMistakeCorrectionView[];
  guidedPractice: string;
  independentPractice: string;
  shortAssessment: string;
  completionCriteria: string;
  mediaStatus?: 'video_available' | 'interactive_synth_demo' | 'pending_video';
  videoUrl?: string;
}

type EnrichedLesson = KingdomLesson & {
  actNumber?: 1 | 2 | 3;
  actName?: string;
  difficulty?: 'beginner' | 'intermediate' | 'advanced';
  pedagogy?: LessonPedagogyView;
};

interface MapLessonExperienceViewProps {
  node: ResolvedMapLessonNode;
  onCompleteLesson: (lessonId: string, accuracyScore: number) => void;
  onBackToMap: () => void;
  onNavigateToPractice: () => void;
}

/**
 * Full-screen Map-integrated Lesson Experience.
 * Reuses existing PianoLearnView (with 8-scene video player) for Piano lessons that have
 * a matching PianoLesson ref, and renders the full structured Section 4 pedagogy experience
 * (plus 10-step AnimatedLessonFramework) for all Guitar, Violin, Bansuri, and Act III lessons.
 * Uses strictly the official 6-colour VIBEX claymorphism design system.
 */
export const MapLessonExperienceView: React.FC<MapLessonExperienceViewProps> = ({
  node,
  onCompleteLesson,
  onBackToMap,
  onNavigateToPractice,
}) => {
  const { theme } = useInstrument();
  const p = theme.palette;

  const [showAnimatedDemo, setShowAnimatedDemo] = useState(false);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [selfCheckConfirmed, setSelfCheckConfirmed] = useState(false);
  const [activeStage, setActiveStage] = useState<AdventureStageId>('learn');

  const kingdom = getKingdomByInstrument(node.lesson.instrument);
  const totalLessons = kingdom.lessons.length;
  const lesson = node.lesson as EnrichedLesson;
  const ped = lesson.pedagogy;

  // 0. Bansuri Bay uses the dedicated 10-lesson Interactive Bansuri Lesson Screen
  if (node.lesson.instrument === 'bansuri') {
    return (
      <BansuriInteractiveLessonView
        lessonNumber={node.lessonNumber}
        lessonId={node.lesson.id}
        onBackToMap={onBackToMap}
        onCompleteLesson={onCompleteLesson}
      />
    );
  }

  // 0b. Piano Kingdom Lessons 1–5 use the dedicated audio-only PianoInteractiveLessonView
  if (node.lesson.instrument === 'keyboard' && node.lessonNumber <= 5) {
    return (
      <PianoInteractiveLessonView
        lessonNumber={node.lessonNumber}
        lessonId={node.lesson.id}
        onBackToMap={onBackToMap}
        onCompleteLesson={onCompleteLesson}
      />
    );
  }

  // 1. Piano Kingdom reuses the full existing PianoLearnView (8-scene Vibe video player, keybed, quiz)
  if (node.lesson.instrument === 'keyboard' && node.pianoLessonRef) {
    return (
      <div className="w-full h-[calc(100dvh-64px)] overflow-y-auto px-4 sm:px-6 py-5 pb-28">
        <div className="w-full max-w-6xl mx-auto flex flex-col gap-4 animate-in fade-in duration-300">
          {/* Map Lesson Bar — Official 6-Colour Claymorphism */}
          <div
            className="clay-card px-4 py-3 rounded-3xl border flex flex-wrap items-center justify-between gap-3"
            style={{
              backgroundColor: p.bgCard,
              borderColor: p.borderSubtle,
            }}
          >
            <button
              type="button"
              onClick={onBackToMap}
              className="clay-btn-neutral px-4 py-2 rounded-2xl text-xs font-bold flex items-center gap-2 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-[#594EAD]" />
              <span>Back to {theme.kingdomName}</span>
            </button>

            <div className="flex items-center gap-2 flex-wrap">
              <span
                className="clay-pill px-3 py-1 rounded-full text-[11px] font-mono font-bold border"
                style={{
                  backgroundColor: p.bgSurface,
                  borderColor: p.borderSubtle,
                  color: '#594EAD',
                }}
              >
                Lesson {node.lessonNumber} of {totalLessons} · {lesson.actName || node.actLabel}
              </span>
              <button
                type="button"
                onClick={() => onCompleteLesson(node.lesson.id, 96)}
                className="clay-btn-primary px-5 py-2.5 rounded-2xl text-xs font-black flex items-center gap-2 cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Complete Lesson & Update Map</span>
              </button>

              <button
                type="button"
                onClick={onNavigateToPractice}
                className="clay-btn-secondary px-4 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <Zap className="w-3.5 h-3.5 text-[#F6D781]" />
                <span>Practice Studio</span>
              </button>
            </div>
          </div>

          <PianoLearnView
            lesson={node.pianoLessonRef}
            onStartPractice={() => {
              onCompleteLesson(node.lesson.id, 92);
              onNavigateToPractice();
            }}
            onBackToMap={onBackToMap}
          />
        </div>
      </div>
    );
  }

  // 2. Embedded 10-Step Interactive Animated Demonstration Modal (Guitar/Violin/Bansuri)
  if (showAnimatedDemo && node.animatedLessonRef) {
    return (
      <AnimatedLessonFramework
        lessonId={node.animatedLessonRef.id}
        instrument={node.lesson.instrument}
        onClose={() => setShowAnimatedDemo(false)}
        onComplete={() => {
          setShowAnimatedDemo(false);
        }}
      />
    );
  }

  const pm = node.practiceMapLessonRef;
  const quizQuestions = pm?.quiz || [];

  const computeQuizScore = (): number => {
    if (quizQuestions.length === 0) {
      return selfCheckConfirmed ? 96 : 90;
    }
    let correct = 0;
    quizQuestions.forEach((q) => {
      if (selectedAnswers[q.id] === q.correctIndex) correct++;
    });
    const ratio = correct / quizQuestions.length;
    return Math.round(70 + ratio * 30); // Maps to 1–3 stars cleanly based on actual answers
  };

  const earnedPreviewScore = computeQuizScore();
  const earnedPreviewStars = earnedPreviewScore >= 95 ? 3 : earnedPreviewScore >= 85 ? 2 : 1;

  const actDisplay = lesson.actName || node.actLabel;
  const difficultyLabel = (lesson.difficulty || node.difficulty || 'beginner').toUpperCase();

  // Merge rich Section 4 pedagogy steps with practiceMapLessonRef steps
  const stepItems: Array<{ stepNumber: number; title: string; instruction: string; cue?: string }> =
    ped?.stepByStepExplanation && ped.stepByStepExplanation.length > 0
      ? ped.stepByStepExplanation.map((text, idx) => ({
          stepNumber: idx + 1,
          title: `Step ${idx + 1}`,
          instruction: text,
        }))
      : pm?.stepByStepInstructions
      ? pm.stepByStepInstructions.map((s) => ({
          stepNumber: s.stepNumber,
          title: s.title,
          instruction: s.instruction,
          cue: s.mechanicalCue,
        }))
      : [
          {
            stepNumber: 1,
            title: 'Posture & Setup',
            instruction: `Establish relaxed instrument alignment before playing ${node.lesson.concept}.`,
          },
          {
            stepNumber: 2,
            title: 'Slow Precision Pass',
            instruction: `Practice ${node.lesson.practiceTarget} slowly at ${Math.max(50, node.lesson.targetBpm - 20)} BPM.`,
          },
          {
            stepNumber: 3,
            title: 'Target Tempo Mastery',
            instruction: `Build smoothly to ${node.lesson.targetBpm} BPM aiming for ${node.lesson.passingAccuracy}% accuracy.`,
          },
        ];

  const mistakeItems: LessonMistakeCorrectionView[] =
    ped?.commonMistakesAndCorrections && ped.commonMistakesAndCorrections.length > 0
      ? ped.commonMistakesAndCorrections
      : pm?.commonMistakes && pm.commonMistakes.length > 0
      ? pm.commonMistakes.slice(0, 3).map((m) => ({
          mistake: m.mistake,
          correction: m.tactileFix,
        }))
      : [];

  const completedStages: AdventureStageId[] = [
    ...(activeStage !== 'warmup' ? (['warmup'] as AdventureStageId[]) : []),
    ...(activeStage === 'watch' || activeStage === 'play' || activeStage === 'challenge'
      ? (['learn'] as AdventureStageId[])
      : []),
    ...(showAnimatedDemo ? (['watch'] as AdventureStageId[]) : []),
    ...(selfCheckConfirmed ? (['play'] as AdventureStageId[]) : []),
    ...(quizSubmitted ? (['challenge'] as AdventureStageId[]) : []),
  ];

  return (
    <AdventureLessonShell
      instrument={node.lesson.instrument}
      lessonNumber={node.lessonNumber}
      totalLessons={totalLessons}
      lessonTitle={lesson.title}
      activeStage={activeStage}
      completedStages={completedStages}
      onSelectStage={setActiveStage}
      onBackToMap={onBackToMap}
      mentorSpeech={
        ped?.commonMistakesAndCorrections?.[0]?.correction ||
        `Focus on ${lesson.practiceTarget || lesson.title} with relaxed posture.`
      }
      mentorExpression={quizSubmitted ? 'celebrating' : showAnimatedDemo ? 'pointing' : 'talking'}
      aiFeedbackMessage={
        quizSubmitted
          ? 'Great job completing the Mini Challenge!'
          : selfCheckConfirmed
          ? 'Technique check confirmed. Ready for Mini Challenge.'
          : null
      }
      aiFeedbackTone={quizSubmitted || selfCheckConfirmed ? 'success' : 'neutral'}
    >
      <div
        className="w-full flex flex-col gap-5 animate-in fade-in duration-300"
        style={{ color: p.textPrimary }}
      >
        {/* Top Sticky Map Return Bar */}
        <div
          className="clay-card px-4 py-3 rounded-3xl border flex flex-wrap items-center justify-between gap-3"
          style={{
            backgroundColor: p.bgCard,
            borderColor: p.borderSubtle,
          }}
        >
          <button
            type="button"
            onClick={onBackToMap}
            className="clay-btn-neutral px-4 py-2 rounded-2xl text-xs font-bold flex items-center gap-2 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-[#594EAD]" />
            <span>Back to {theme.kingdomName}</span>
          </button>

          <div className="flex items-center gap-2 flex-wrap">
            <span
              className="clay-pill px-3 py-1 rounded-full text-[11px] font-mono font-bold border"
              style={{
                backgroundColor: p.bgSurface,
                borderColor: p.borderSubtle,
                color: '#594EAD',
              }}
            >
              Lesson {node.lessonNumber} of {totalLessons} · {theme.name}
            </span>
            <span
              className="px-2.5 py-1 rounded-full text-[10px] font-mono font-black uppercase"
              style={{ backgroundColor: 'rgba(90, 154, 214, 0.16)', color: '#78C681' }}
            >
              {actDisplay} · {difficultyLabel}
            </span>
            {node.isBoss && (
              <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-black uppercase bg-[#594EAD] text-white">
                ★ Milestone
              </span>
            )}
          </div>
        </div>

        {/* Hero Lesson Header Card + Official Mentor (Vibe for Piano/Guitar, Echo for Violin/Bansuri) */}
        <div
          className="clay-card p-6 sm:p-7 rounded-3xl border flex flex-col gap-5"
          style={{
            backgroundColor: p.bgCard,
            borderColor: p.borderMedium,
          }}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-3 py-1 rounded-full text-[11px] font-mono font-black uppercase bg-[#F4607B] text-white">
                  Lesson {node.lessonNumber}
                </span>
                <span
                  className="clay-pill px-3 py-1 rounded-full text-[11px] font-mono font-bold flex items-center gap-1"
                  style={{ backgroundColor: p.bgSurface, color: '#78C681' }}
                >
                  <Clock className="w-3.5 h-3.5" />
                  {node.lesson.durationMinutes} min
                </span>
                <span
                  className="clay-pill px-3 py-1 rounded-full text-[11px] font-mono font-bold flex items-center gap-1"
                  style={{ backgroundColor: p.bgSurface, color: '#78C681' }}
                >
                  <Sparkles className="w-3.5 h-3.5" />+{node.lesson.xpReward} XP
                </span>
                <span
                  className="clay-pill px-3 py-1 rounded-full text-[11px] font-mono font-bold flex items-center gap-1"
                  style={{ backgroundColor: p.bgSurface, color: '#594EAD' }}
                >
                  <Music className="w-3.5 h-3.5" />
                  {node.lesson.targetBpm} BPM
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black mt-1" style={{ color: p.textPrimary }}>
                {node.lesson.title}
              </h1>
              <p className="text-sm font-medium" style={{ color: p.textMuted }}>
                {node.lesson.subtitle}
              </p>
            </div>

            <div
              className="clay-pill px-4 py-3 rounded-3xl border flex items-center gap-3 shrink-0"
              style={{ backgroundColor: p.bgSurface, borderColor: p.borderSubtle }}
            >
              <VibexMentorAvatar size="md" expression="encouraging" showBadge />
              <div>
                <span className="text-xs font-black block" style={{ color: p.textPrimary }}>
                  {theme.mentorName}
                </span>
                <span className="text-[11px] font-mono font-bold" style={{ color: '#F4607B' }}>
                  {theme.mentorRole}
                </span>
              </div>
            </div>
          </div>

          {/* Mentor Guidance Bubble */}
          <div
            className="clay-inset p-4 rounded-2xl text-xs sm:text-sm leading-relaxed font-medium"
            style={{ backgroundColor: p.bgSurface, color: p.textPrimary }}
          >
            <span className="font-black text-[#594EAD]">{theme.mentorName} says: </span>“
            {node.lesson.mentorDialogue ||
              `Let's focus on ${node.lesson.concept}. Take your time with clean posture and relaxed motion!`}
            ”
          </div>

          {/* Video / Interactive Demonstration Section */}
          {(ped?.videoUrl || node.animatedLessonRef || ped?.instrumentDemonstration) && (
            <div
              className="clay-inset p-4 rounded-2xl border flex flex-col gap-3"
              style={{ backgroundColor: p.bgSurface, borderColor: p.borderSubtle }}
            >
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="text-xs font-black uppercase tracking-wider flex items-center gap-2 text-[#594EAD]">
                  <Video className="w-4 h-4 text-[#F4607B]" />
                  <span>Instrument Demonstration</span>
                </span>
                {ped?.mediaStatus && (
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#78C681]/15 text-[#78C681]">
                    {ped.mediaStatus === 'video_available'
                      ? 'Video Ready'
                      : ped.mediaStatus === 'interactive_synth_demo'
                      ? 'Interactive Demo'
                      : 'Guided Walkthrough'}
                  </span>
                )}
              </div>

              {ped?.instrumentDemonstration && (
                <p className="text-xs sm:text-sm leading-relaxed font-medium" style={{ color: p.textSecondary }}>
                  {ped.instrumentDemonstration}
                </p>
              )}

              {ped?.videoUrl && (
                <video
                  src={ped.videoUrl}
                  controls
                  className="w-full rounded-2xl border border-white/40 max-h-[340px] bg-black/80"
                />
              )}

              {node.animatedLessonRef && (
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setShowAnimatedDemo(true)}
                    className="clay-btn-primary px-6 py-3 rounded-2xl text-xs sm:text-sm font-black flex items-center gap-2.5 cursor-pointer"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>Watch Interactive 10-Step Demonstration ({node.animatedLessonRef.title})</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Learning Objective & Concept Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div
            className="clay-card p-6 rounded-3xl border flex flex-col gap-3"
            style={{ backgroundColor: p.bgCard, borderColor: p.borderSubtle }}
          >
            <h2 className="text-sm font-black uppercase tracking-wider flex items-center gap-2 text-[#594EAD]">
              <Target className="w-4 h-4 text-[#F4607B]" />
              <span>Learning Objective</span>
            </h2>
            <ul className="flex flex-col gap-2 text-xs sm:text-sm font-medium">
              {ped?.learningObjective ? (
                <li
                  className="clay-inset p-3.5 rounded-2xl flex items-start gap-2.5"
                  style={{ backgroundColor: p.bgSurface }}
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#78C681]" />
                  <span>{ped.learningObjective}</span>
                </li>
              ) : null}
              {(pm?.learningObjectives || [
                `Master ${node.lesson.concept}`,
                `Perform ${node.lesson.practiceTarget} cleanly at ${node.lesson.targetBpm} BPM`,
              ])
                .slice(0, ped?.learningObjective ? 2 : 3)
                .map((obj, idx) => (
                  <li
                    key={idx}
                    className="clay-inset p-3 rounded-2xl flex items-start gap-2.5"
                    style={{ backgroundColor: p.bgSurface }}
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#78C681]" />
                    <span>{obj}</span>
                  </li>
                ))}
            </ul>
          </div>

          <div
            className="clay-card p-6 rounded-3xl border flex flex-col gap-3"
            style={{ backgroundColor: p.bgCard, borderColor: p.borderSubtle }}
          >
            <h2 className="text-sm font-black uppercase tracking-wider flex items-center gap-2 text-[#594EAD]">
              <BookOpen className="w-4 h-4 text-[#78C681]" />
              <span>Core Musical Concept</span>
            </h2>
            <p className="text-xs sm:text-sm leading-relaxed font-medium" style={{ color: p.textSecondary }}>
              {node.lesson.concept}
            </p>
            {pm?.detailedTheory && (
              <p className="text-xs leading-relaxed font-medium" style={{ color: p.textMuted }}>
                {pm.detailedTheory}
              </p>
            )}
            {pm?.diagram && (
              <div
                className="clay-inset p-3.5 rounded-2xl mt-auto"
                style={{ backgroundColor: p.bgSurface }}
              >
                <span className="text-[11px] font-mono font-bold uppercase text-[#78C681] block mb-1">
                  Diagram: {pm.diagram.title}
                </span>
                <p className="text-xs font-medium" style={{ color: p.textMuted }}>
                  {pm.diagram.caption}
                </p>
                {pm.diagram.asciiDiagram && (
                  <pre className="mt-2 p-2.5 rounded-xl bg-[#F6F4FC] text-[11px] font-mono overflow-x-auto text-[#594EAD]">
                    {pm.diagram.asciiDiagram}
                  </pre>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Step-by-Step Explanation */}
        <div
          className="clay-card p-6 rounded-3xl border flex flex-col gap-4"
          style={{ backgroundColor: p.bgCard, borderColor: p.borderSubtle }}
        >
          <h2 className="text-sm font-black uppercase tracking-wider flex items-center gap-2 text-[#594EAD]">
            <Compass className="w-4 h-4 text-[#F4607B]" />
            <span>Step-by-Step Explanation</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {stepItems.map((step) => (
              <div
                key={step.stepNumber}
                className="clay-inset p-4 rounded-2xl flex flex-col gap-1.5"
                style={{ backgroundColor: p.bgSurface }}
              >
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#78C681] text-white text-xs font-black flex items-center justify-center shrink-0">
                    {step.stepNumber}
                  </span>
                  <h3 className="text-xs sm:text-sm font-black" style={{ color: p.textPrimary }}>
                    {step.title}
                  </h3>
                </div>
                <p className="text-xs leading-relaxed" style={{ color: p.textSecondary }}>
                  {step.instruction}
                </p>
                {step.cue && (
                  <span className="text-[11px] font-bold text-[#78C681] mt-1">
                    Cue: {step.cue}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Practical Exercise + Guided & Independent Practice */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div
            className="clay-card p-5 rounded-3xl border flex flex-col gap-2.5"
            style={{ backgroundColor: p.bgCard, borderColor: p.borderSubtle }}
          >
            <h2 className="text-xs font-black uppercase tracking-wider flex items-center gap-2 text-[#F4607B]">
              <Music className="w-4 h-4" />
              <span>Practical Exercise</span>
            </h2>
            <p className="text-xs leading-relaxed font-medium" style={{ color: p.textSecondary }}>
              {ped?.practicalExercise || node.lesson.practiceTarget}
            </p>
          </div>

          <div
            className="clay-card p-5 rounded-3xl border flex flex-col gap-2.5"
            style={{ backgroundColor: p.bgCard, borderColor: p.borderSubtle }}
          >
            <h2 className="text-xs font-black uppercase tracking-wider flex items-center gap-2 text-[#78C681]">
              <Sparkles className="w-4 h-4" />
              <span>Guided Practice</span>
            </h2>
            <p className="text-xs leading-relaxed font-medium" style={{ color: p.textSecondary }}>
              {ped?.guidedPractice ||
                `Play along with ${theme.mentorName}'s steady pulse at ${Math.max(55, node.lesson.targetBpm - 15)} BPM, focusing on even tone and relaxed posture.`}
            </p>
          </div>

          <div
            className="clay-card p-5 rounded-3xl border flex flex-col gap-2.5"
            style={{ backgroundColor: p.bgCard, borderColor: p.borderSubtle }}
          >
            <h2 className="text-xs font-black uppercase tracking-wider flex items-center gap-2 text-[#78C681]">
              <Zap className="w-4 h-4" />
              <span>Independent Practice</span>
            </h2>
            <p className="text-xs leading-relaxed font-medium" style={{ color: p.textSecondary }}>
              {ped?.independentPractice ||
                `Perform ${node.lesson.practiceTarget} twice cleanly at ${node.lesson.targetBpm} BPM without stopping in Practice Studio.`}
            </p>
          </div>
        </div>

        {/* Common Mistakes & Corrections + Completion Criteria */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {mistakeItems.length > 0 && (
            <div
              className="clay-card p-6 rounded-3xl border flex flex-col gap-3"
              style={{ backgroundColor: p.bgCard, borderColor: p.borderSubtle }}
            >
              <h2 className="text-sm font-black uppercase tracking-wider flex items-center gap-2 text-[#F4607B]">
                <AlertTriangle className="w-4 h-4" />
                <span>Common Mistakes & Corrections</span>
              </h2>
              <div className="flex flex-col gap-3">
                {mistakeItems.map((m, idx) => (
                  <div
                    key={idx}
                    className="clay-inset p-3.5 rounded-2xl text-xs flex flex-col gap-1"
                    style={{ backgroundColor: p.bgSurface }}
                  >
                    <span className="font-black text-[#F4607B]">Mistake: {m.mistake}</span>
                    <span className="font-semibold text-[#78C681]">Correction: {m.correction}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div
            className="clay-card p-6 rounded-3xl border flex flex-col gap-3"
            style={{ backgroundColor: p.bgCard, borderColor: p.borderSubtle }}
          >
            <h2 className="text-sm font-black uppercase tracking-wider flex items-center gap-2 text-[#594EAD]">
              <Award className="w-4 h-4 text-[#F6D781]" />
              <span>Completion Criteria & Recap</span>
            </h2>
            <div
              className="clay-inset p-3.5 rounded-2xl text-xs font-semibold flex items-start gap-2"
              style={{ backgroundColor: p.bgSurface }}
            >
              <ClipboardCheck className="w-4 h-4 shrink-0 mt-0.5 text-[#78C681]" />
              <span>
                {ped?.completionCriteria ||
                  `Achieve at least ${node.lesson.passingAccuracy}% accuracy performing ${node.lesson.practiceTarget} at ${node.lesson.targetBpm} BPM.`}
              </span>
            </div>
            <ul className="flex flex-col gap-2 text-xs font-medium">
              {(pm?.lessonSummary?.keyTakeaways || [
                node.lesson.concept,
                `Target Tempo: ${node.lesson.targetBpm} BPM · Passing Accuracy: ${node.lesson.passingAccuracy}%`,
              ])
                .slice(0, 2)
                .map((item, idx) => (
                  <li
                    key={idx}
                    className="clay-inset p-3 rounded-2xl flex items-start gap-2"
                    style={{ backgroundColor: p.bgSurface }}
                  >
                    <Star className="w-3.5 h-3.5 shrink-0 mt-0.5 fill-current text-[#F6D781]" />
                    <span>{item}</span>
                  </li>
                ))}
            </ul>
          </div>
        </div>

        {/* Short Assessment (Pedagogy Self-Check + Knowledge Quiz) */}
        <div
          className="clay-card p-6 rounded-3xl border flex flex-col gap-4"
          style={{ backgroundColor: p.bgCard, borderColor: p.borderMedium }}
        >
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h2 className="text-sm font-black uppercase tracking-wider flex items-center gap-2 text-[#594EAD]">
              <HelpCircle className="w-4 h-4 text-[#F4607B]" />
              <span>Short Assessment</span>
            </h2>
            {(quizSubmitted || selfCheckConfirmed) && (
              <span className="clay-pill px-3 py-1 rounded-full text-xs font-mono font-black bg-[#78C681]/20 text-[#594EAD]">
                Score: {earnedPreviewScore}% · {earnedPreviewStars}/3 Stars ★
              </span>
            )}
          </div>

          {ped?.shortAssessment && (
            <div
              className="clay-inset p-4 rounded-2xl flex flex-col gap-3"
              style={{ backgroundColor: p.bgSurface }}
            >
              <p className="text-xs sm:text-sm font-bold" style={{ color: p.textPrimary }}>
                {ped.shortAssessment}
              </p>
              <button
                type="button"
                onClick={() => setSelfCheckConfirmed((prev) => !prev)}
                className={`self-start px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-2 transition-all cursor-pointer ${
                  selfCheckConfirmed
                    ? 'bg-[#78C681] text-white'
                    : 'bg-[#EDE8FA] text-[#594EAD] hover:bg-[#594EAD] hover:text-white'
                }`}
              >
                <CheckSquare className="w-4 h-4" />
                <span>
                  {selfCheckConfirmed
                    ? 'Assessment Confirmed — Ready for 3★ Mastery'
                    : 'Confirm Practical Assessment Completed'}
                </span>
              </button>
            </div>
          )}

          {quizQuestions.length > 0 && (
            <>
              <div className="flex flex-col gap-4">
                {quizQuestions.map((q, qIdx) => (
                  <div
                    key={q.id}
                    className="clay-inset p-4 rounded-2xl flex flex-col gap-2.5"
                    style={{ backgroundColor: p.bgSurface }}
                  >
                    <p className="text-xs sm:text-sm font-bold" style={{ color: p.textPrimary }}>
                      {qIdx + 1}. {q.prompt}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt, optIdx) => {
                        const isPicked = selectedAnswers[q.id] === optIdx;
                        const isCorrect = optIdx === q.correctIndex;
                        return (
                          <button
                            key={optIdx}
                            type="button"
                            onClick={() =>
                              setSelectedAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                            }
                            className={`p-2.5 rounded-xl border text-left text-xs font-semibold transition-all cursor-pointer ${
                              quizSubmitted
                                ? isCorrect
                                  ? 'bg-[#78C681]/25 border-[#78C681] text-[#594EAD]'
                                  : isPicked
                                  ? 'bg-[#F4607B]/20 border-[#F4607B] text-[#594EAD]'
                                  : 'border-transparent opacity-60'
                                : isPicked
                                ? 'bg-[#594EAD] text-white border-[#594EAD]'
                                : 'bg-[#F6F4FC] border-[#594EAD]/15 text-[#594EAD] hover:border-[#F4607B]'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {quizSubmitted && (
                      <p className="text-[11px] font-semibold text-[#78C681] mt-1">
                        {q.explanation}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              {!quizSubmitted && (
                <button
                  type="button"
                  onClick={() => setQuizSubmitted(true)}
                  className="clay-btn-lagoon self-start px-5 py-2.5 rounded-2xl text-xs font-black cursor-pointer"
                >
                  Check Answers
                </button>
              )}
            </>
          )}
        </div>

        {/* Completion & Contextual Practice Footer */}
        <div
          className="clay-card p-6 rounded-3xl border flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ backgroundColor: p.bgCard, borderColor: p.borderMedium }}
        >
          <div>
            <h3 className="text-base font-black" style={{ color: p.textPrimary }}>
              Finished Studying Lesson {node.lessonNumber}?
            </h3>
            <p className="text-xs font-medium mt-0.5" style={{ color: p.textMuted }}>
              Complete this lesson to save your progress, earn stars, and unlock the next node on{' '}
              {theme.kingdomName}.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onCompleteLesson(node.lesson.id, earnedPreviewScore)}
              className="clay-btn-primary px-6 py-3.5 rounded-2xl text-xs sm:text-sm font-black flex items-center gap-2 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Complete & Return to Map</span>
            </button>

            <button
              type="button"
              onClick={onNavigateToPractice}
              className="clay-btn-secondary px-5 py-3.5 rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-2 cursor-pointer"
            >
              <Zap className="w-4 h-4 text-[#F6D781]" />
              <span>Practice Independently</span>
            </button>
          </div>
        </div>
      </div>
    </AdventureLessonShell>
  );
};
