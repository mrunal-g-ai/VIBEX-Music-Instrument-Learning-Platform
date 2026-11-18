/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ResolvedMapLessonNode } from '../../services/mapLessonResolver';
import { useInstrument } from '../../contexts/InstrumentContext';
import { VibexMentorAvatar } from '../common/VibexMentorAvatar';
import { PianoLearnView } from '../piano/PianoLearnView';
import { AnimatedLessonFramework } from '../lessons/AnimatedLessonFramework';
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
} from 'lucide-react';

interface MapLessonExperienceViewProps {
  node: ResolvedMapLessonNode;
  onCompleteLesson: (lessonId: string, accuracyScore: number) => void;
  onBackToMap: () => void;
  onNavigateToPractice: () => void;
}

/**
 * Full-screen Map-integrated Lesson Experience.
 * Reuses existing PianoLearnView (with 8-scene video player) for Piano,
 * and existing 14-point curriculum + 10-step AnimatedLessonFramework for Guitar, Violin, and Bansuri.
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

  // 1. Piano Kingdom reuses the full existing PianoLearnView (8-scene Vibe video player, keybed, quiz)
  if (node.lesson.instrument === 'keyboard' && node.pianoLessonRef) {
    return (
      <div className="w-full flex flex-col gap-4 pb-24 animate-in fade-in duration-300">
        {/* Map Lesson Bar — Official 6-Colour Claymorphism */}
        <div
          className="clay-card px-4 py-3 rounded-3xl border flex flex-wrap items-center justify-between gap-3"
          style={{
            backgroundColor: p.bgCard,
            borderColor: p.borderSubtle,
          }}
        >
          <button
            onClick={onBackToMap}
            className="clay-btn-neutral px-4 py-2 rounded-2xl text-xs font-bold flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4 text-[#594EAD]" />
            <span>Back to {theme.kingdomName}</span>
          </button>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => onCompleteLesson(node.lesson.id, 96)}
              className="clay-btn-primary px-5 py-2.5 rounded-2xl text-xs font-black flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Complete Lesson & Update Map</span>
            </button>

            <button
              onClick={onNavigateToPractice}
              className="clay-btn-secondary px-4 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-1.5"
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
    if (quizQuestions.length === 0) return 95;
    let correct = 0;
    quizQuestions.forEach((q) => {
      if (selectedAnswers[q.id] === q.correctIndex) correct++;
    });
    const ratio = correct / quizQuestions.length;
    return Math.round(70 + ratio * 30); // Maps to 1–3 stars cleanly based on actual answers
  };

  const earnedPreviewScore = computeQuizScore();
  const earnedPreviewStars = earnedPreviewScore >= 95 ? 3 : earnedPreviewScore >= 85 ? 2 : 1;

  return (
    <div
      className="w-full max-w-4xl mx-auto flex flex-col gap-6 pb-28 animate-in fade-in duration-300"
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
          onClick={onBackToMap}
          className="clay-btn-neutral px-4 py-2 rounded-2xl text-xs font-bold flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4 text-[#594EAD]" />
          <span>Back to {theme.kingdomName}</span>
        </button>

        <div className="flex items-center gap-2">
          <span
            className="clay-pill px-3 py-1 rounded-full text-[11px] font-mono font-bold border"
            style={{
              backgroundColor: p.bgSurface,
              borderColor: p.borderSubtle,
              color: '#594EAD',
            }}
          >
            Lesson {node.lessonNumber} of 24 · {theme.name}
          </span>
          {node.isBoss && (
            <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-black uppercase bg-[#594EAD] text-white">
              ★ Milestone
            </span>
          )}
        </div>
      </div>

      {/* Hero Lesson Header Card + Official Mentor (Vibe for Guitar, Echo for Violin & Bansuri) */}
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
                style={{ backgroundColor: p.bgSurface, color: '#5A9AD6' }}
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

        {/* Interactive Animated Demonstration Trigger (if an existing animated masterclass matches) */}
        {node.animatedLessonRef && (
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              onClick={() => setShowAnimatedDemo(true)}
              className="clay-btn-primary px-6 py-3.5 rounded-2xl text-xs sm:text-sm font-black flex items-center gap-2.5"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Watch Interactive 10-Step Demonstration ({node.animatedLessonRef.title})</span>
            </button>
          </div>
        )}
      </div>

      {/* Learning Objectives & Detailed Theory */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div
          className="clay-card p-6 rounded-3xl border flex flex-col gap-3"
          style={{ backgroundColor: p.bgCard, borderColor: p.borderSubtle }}
        >
          <h2 className="text-sm font-black uppercase tracking-wider flex items-center gap-2 text-[#594EAD]">
            <BookOpen className="w-4 h-4 text-[#F4607B]" />
            <span>Learning Objectives</span>
          </h2>
          <ul className="flex flex-col gap-2 text-xs sm:text-sm font-medium">
            {(pm?.learningObjectives || [
              `Master ${node.lesson.concept}`,
              `Perform ${node.lesson.practiceTarget} cleanly at ${node.lesson.targetBpm} BPM`,
            ]).map((obj, idx) => (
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
            <Sparkles className="w-4 h-4 text-[#5A9AD6]" />
            <span>Concept & Explanation</span>
          </h2>
          <p className="text-xs sm:text-sm leading-relaxed font-medium" style={{ color: p.textSecondary }}>
            {pm?.detailedTheory ||
              `Core Concept: ${node.lesson.concept}. Target Practice Focus: ${node.lesson.practiceTarget} at ${node.lesson.targetBpm} BPM.`}
          </p>
          {pm?.diagram && (
            <div
              className="clay-inset p-3.5 rounded-2xl mt-auto"
              style={{ backgroundColor: p.bgSurface }}
            >
              <span className="text-[11px] font-mono font-bold uppercase text-[#5A9AD6] block mb-1">
                Diagram: {pm.diagram.title}
              </span>
              <p className="text-xs font-medium" style={{ color: p.textMuted }}>
                {pm.diagram.caption}
              </p>
              {pm.diagram.asciiDiagram && (
                <pre className="mt-2 p-2.5 rounded-xl bg-[#F6F4FC] text-[11px] font-mono overflow-x-auto text-[#2D2654]">
                  {pm.diagram.asciiDiagram}
                </pre>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Step-by-Step Guidance */}
      {pm?.stepByStepInstructions && pm.stepByStepInstructions.length > 0 && (
        <div
          className="clay-card p-6 rounded-3xl border flex flex-col gap-4"
          style={{ backgroundColor: p.bgCard, borderColor: p.borderSubtle }}
        >
          <h2 className="text-sm font-black uppercase tracking-wider flex items-center gap-2 text-[#594EAD]">
            <Compass className="w-4 h-4 text-[#F99E85]" />
            <span>Step-by-Step Technique Guidance</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {pm.stepByStepInstructions.map((step) => (
              <div
                key={step.stepNumber}
                className="clay-inset p-4 rounded-2xl flex flex-col gap-1.5"
                style={{ backgroundColor: p.bgSurface }}
              >
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#5A9AD6] text-white text-xs font-black flex items-center justify-center">
                    {step.stepNumber}
                  </span>
                  <h3 className="text-xs sm:text-sm font-black" style={{ color: p.textPrimary }}>
                    {step.title}
                  </h3>
                </div>
                <p className="text-xs leading-relaxed" style={{ color: p.textSecondary }}>
                  {step.instruction}
                </p>
                <span className="text-[11px] font-bold text-[#78C681] mt-1">
                  Cue: {step.mechanicalCue}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Common Mistakes & Recap */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {pm?.commonMistakes && pm.commonMistakes.length > 0 && (
          <div
            className="clay-card p-6 rounded-3xl border flex flex-col gap-3"
            style={{ backgroundColor: p.bgCard, borderColor: p.borderSubtle }}
          >
            <h2 className="text-sm font-black uppercase tracking-wider flex items-center gap-2 text-[#F4607B]">
              <AlertTriangle className="w-4 h-4" />
              <span>Common Mistakes & Fixes</span>
            </h2>
            <div className="flex flex-col gap-3">
              {pm.commonMistakes.slice(0, 3).map((m, idx) => (
                <div
                  key={idx}
                  className="clay-inset p-3.5 rounded-2xl text-xs flex flex-col gap-1"
                  style={{ backgroundColor: p.bgSurface }}
                >
                  <span className="font-black text-[#F4607B]">Mistake: {m.mistake}</span>
                  <span className="font-semibold text-[#78C681]">Fix: {m.tactileFix}</span>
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
            <span>Lesson Recap</span>
          </h2>
          <ul className="flex flex-col gap-2 text-xs font-medium">
            {(pm?.lessonSummary?.keyTakeaways || [
              node.lesson.concept,
              `Practice target: ${node.lesson.practiceTarget}`,
            ]).map((item, idx) => (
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

      {/* Knowledge Check Assessment */}
      {quizQuestions.length > 0 && (
        <div
          className="clay-card p-6 rounded-3xl border flex flex-col gap-4"
          style={{ backgroundColor: p.bgCard, borderColor: p.borderMedium }}
        >
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h2 className="text-sm font-black uppercase tracking-wider flex items-center gap-2 text-[#594EAD]">
              <HelpCircle className="w-4 h-4 text-[#F4607B]" />
              <span>Quick Knowledge Assessment</span>
            </h2>
            {quizSubmitted && (
              <span className="clay-pill px-3 py-1 rounded-full text-xs font-mono font-black bg-[#78C681]/20 text-[#2D2654]">
                Score: {earnedPreviewScore}% · {earnedPreviewStars}/3 Stars ★
              </span>
            )}
          </div>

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
                        onClick={() =>
                          setSelectedAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                        }
                        className={`p-2.5 rounded-xl border text-left text-xs font-semibold transition-all ${
                          quizSubmitted
                            ? isCorrect
                              ? 'bg-[#78C681]/25 border-[#78C681] text-[#2D2654]'
                              : isPicked
                              ? 'bg-[#F4607B]/20 border-[#F4607B] text-[#2D2654]'
                              : 'border-transparent opacity-60'
                            : isPicked
                            ? 'bg-[#594EAD] text-white border-[#594EAD]'
                            : 'bg-[#F6F4FC] border-[#594EAD]/15 text-[#2D2654] hover:border-[#F4607B]'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {quizSubmitted && (
                  <p className="text-[11px] font-semibold text-[#5A9AD6] mt-1">
                    {q.explanation}
                  </p>
                )}
              </div>
            ))}
          </div>

          {!quizSubmitted && (
            <button
              onClick={() => setQuizSubmitted(true)}
              className="clay-btn-lagoon self-start px-5 py-2.5 rounded-2xl text-xs font-black"
            >
              Check Answers
            </button>
          )}
        </div>
      )}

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
            onClick={() => onCompleteLesson(node.lesson.id, earnedPreviewScore)}
            className="clay-btn-primary px-6 py-3.5 rounded-2xl text-xs sm:text-sm font-black flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Complete & Return to Map</span>
          </button>

          <button
            onClick={onNavigateToPractice}
            className="clay-btn-secondary px-5 py-3.5 rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-2"
          >
            <Zap className="w-4 h-4 text-[#F6D781]" />
            <span>Practice Independently</span>
          </button>
        </div>
      </div>
    </div>
  );
};
