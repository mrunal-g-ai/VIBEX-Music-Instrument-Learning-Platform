/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Violin Valley — Continuous Playing & Automatic Note Progression Studio (Lessons 1–40)
 *
 * Keeps the exact tab-free, fingerboard-first Violin lesson layout while enabling
 * hands-free continuous playing:
 * - Single persistent microphone stream & YIN + FFT pitch recognition (never restarts between notes)
 * - Automatic note confirmation (pitch, octave, confidence, stability, sustain duration, pizzicato, double stops)
 * - Incorrect note handling (keeps current target visible with concise retry cue, never advances)
 * - Pause / Resume control + optional Skip / Next fallback (and graceful mic-denied fallback)
 * - Clean completion state with Finish Lesson button that saves progress & returns to Violin Valley
 */

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Check, CheckCircle2, Mic, MicOff, Pause, Play, Volume2 } from 'lucide-react';
import {
  VIOLIN_FINAL_ACHIEVEMENT,
  ViolinCurriculumLesson,
  ViolinNoteEvent,
  getViolinCurriculumLesson,
} from '../../data/violinCurriculum40';
import { VibexAudioEngine } from '../../services/audioEngine';
import { UnifiedKingdomProgressService } from '../../services/unifiedKingdomProgressService';
import { logPracticeSession, saveLessonProgress } from '../../services/vibexApiClient';
import {
  ViolinProgressionState,
  ViolinStepSpec,
  createInitialProgressionState,
  processViolinAudioFrame,
} from '../../services/violinContinuousProgression';
import {
  ViolinAuditionProgrammeItem,
  ViolinLesson40AuditionState,
  loadViolinAudition40State,
  loadViolinLessonExerciseState,
  saveViolinAudition40State,
  saveViolinLessonExerciseState,
  unlockViolinPerformanceMasterAchievement,
} from '../../services/violinLessonProgressStore';
import { AdventureLessonShell } from './AdventureLessonShell';
import {
  VIOLIN_STRINGS,
  ViolinAnatomyPart,
  ViolinMiniStaff,
  ViolinTeachingBoard,
} from './ViolinTeachingBoard';

const audioEngine = VibexAudioEngine.getInstance();

export interface ViolinInteractiveLessonViewProps {
  lessonNumber: number;
  lessonId: string;
  isAlreadyCompleted?: boolean;
  onBackToMap: () => void;
  onCompleteLesson: (
    lessonId: string,
    accuracyScore: number,
    options?: { keepLessonOpen?: boolean }
  ) => void;
  onSelectLessonNumber?: (lessonNumber: number) => void;
}

interface ContinuousViolinStep extends ViolinStepSpec {
  instruction: string;
  highlightStrings?: number[];
  highlightPart?: ViolinAnatomyPart | null;
  bow?: { dir: 'down' | 'up'; label?: string } | null;
  showNoteInfo: boolean;
  focus: 'finger' | 'bow' | 'full';
  isAuditionChecklist?: boolean;
}

const BOW_TECHNIQUE_LABELS: Partial<Record<ViolinCurriculumLesson['bowTechnique'], string>> = {
  open: 'Draw halfway between fingerboard and bridge',
  straight: 'Keep bow straight & parallel to bridge',
  detache: 'Separate smooth strokes (detache)',
  slur: 'Smooth connected slur in one bow',
  staccato: 'Short crisp stops in mid-bow',
  martele: 'Firm bite at start, fast release',
  spiccato: 'Light off-the-string bounce',
  sautille: 'Fast natural mid-bow rebound',
  ricochet: 'Drop once, let bow bounce evenly',
  colle: 'Pinch & release from the fingers',
  bariolage: 'Rapid small string crossings',
  up_bow_staccato: 'Short crisp pushes in one up-bow',
  flying_staccato: 'Rapid airy up-bow bounce',
  dynamics: 'Vary bow speed & bridge distance',
};

function formatDurationBeats(beats: number, isRest?: boolean): string {
  const kind = isRest ? 'rest' : 'note';
  if (beats >= 4) return `Whole ${kind} · 4 beats`;
  if (beats >= 2) return `Half ${kind} · 2 beats`;
  if (beats <= 0.5) return `Eighth ${kind} · ½ beat`;
  return `Quarter ${kind} · 1 beat`;
}

function describeNoteInstruction(note: ViolinNoteEvent, lesson: ViolinCurriculumLesson): string {
  if (note.isRest) return 'Rest for 1 beat — keep counting steadily before the next bow.';
  const strName = VIOLIN_STRINGS[note.stringIdx].name;
  const bowPhrase = note.bowDir === 'down' ? 'with a down-bow (⨅)' : 'with an up-bow (V)';

  if (note.doubleStop) {
    const dStr = VIOLIN_STRINGS[note.doubleStop.stringIdx].name;
    return `Play ${note.pitch} (${strName} string, finger ${note.finger}) and ${note.doubleStop.pitch} (${dStr} string, finger ${note.doubleStop.finger}) together ${bowPhrase}.`;
  }
  if (note.articulation === 'artificial_harmonic') {
    return `Stop Finger 1 firmly and touch Finger 4 lightly at ◇ on the ${strName} string to sound ${note.pitch}.`;
  }
  if (note.articulation === 'harmonic') {
    return `Touch Finger ${note.finger} lightly at ◇ on the ${strName} string (do not press to wood) to ring ${note.pitch}.`;
  }
  if (note.shiftFromPosition) {
    return `Shift smoothly from Position ${note.shiftFromPosition} to Position ${note.position} on the ${strName} string and play ${note.pitch} with Finger ${note.finger}.`;
  }
  if (note.finger === 0) {
    return `Open ${strName} string (0) and play ${note.pitch} ${bowPhrase}.`;
  }
  const posText = note.position > 1 ? ` in Position ${note.position}` : '';
  const styleText =
    lesson.bowTechnique === 'vibrato'
      ? ' with warm vibrato'
      : note.articulation === 'pizzicato'
      ? ' using left-hand pizzicato (+)'
      : note.articulation === 'trill'
      ? ' with an even trill'
      : '';
  return `Place Finger ${note.finger} on the ${strName} string${posText} and play ${note.pitch} ${bowPhrase}${styleText}.`;
}

function buildContinuousSteps(lesson: ViolinCurriculumLesson): ContinuousViolinStep[] {
  const steps: ContinuousViolinStep[] = [];
  const isBowingLesson = lesson.conceptVisualKind === 'bow_highway';
  const bowLabel = BOW_TECHNIQUE_LABELS[lesson.bowTechnique];

  // Lesson 1: visual anatomy & posture steps (non-pitch) before open-string steps
  if (lesson.lessonNumber === 1) {
    steps.push(
      {
        id: 'l1-scroll',
        instruction: 'Locate the Scroll and Pegs at the top; rest the violin comfortably on your left collarbone.',
        note: null,
        highlightStrings: [],
        highlightPart: 'scroll',
        showNoteInfo: false,
        autoPitchEligible: false,
        focus: 'full',
      },
      {
        id: 'l1-fb',
        instruction: 'Left-hand fingers press the smooth ebony Fingerboard (a violin has no frets).',
        note: null,
        highlightStrings: [],
        highlightPart: 'fingerboard',
        showNoteInfo: false,
        autoPitchEligible: false,
        focus: 'finger',
      },
      {
        id: 'l1-bridge',
        instruction: 'Draw the bow halfway between the Fingerboard and Bridge; rest your jaw lightly on the Chinrest.',
        note: null,
        highlightStrings: [],
        highlightPart: 'bridge',
        showNoteInfo: false,
        autoPitchEligible: false,
        focus: 'bow',
      }
    );
  }

  lesson.staffNotes.forEach((ev, idx) => {
    const showBow =
      isBowingLesson ||
      lesson.lessonNumber === 2 ||
      lesson.conceptVisualKind === 'staff_rhythm';

    steps.push({
      id: `${lesson.id}-note-${idx}`,
      instruction: describeNoteInstruction(ev, lesson),
      note: ev,
      bow: showBow && !ev.isRest ? { dir: ev.bowDir, label: bowLabel } : null,
      showNoteInfo: true,
      autoPitchEligible: true,
      focus: isBowingLesson ? 'bow' : lesson.lessonNumber === 1 ? 'full' : 'finger',
    });
  });

  // Lesson 40 final visual/checklist step: Audition Programme gate
  if (lesson.lessonNumber === 40) {
    steps.push({
      id: 'l40-audition',
      instruction: 'Confirm all 4 audition programme pieces and your full run-through to earn your Master award.',
      note: null,
      showNoteInfo: false,
      autoPitchEligible: false,
      focus: 'full',
      isAuditionChecklist: true,
    });
  }

  return steps;
}

export const ViolinInteractiveLessonView: React.FC<ViolinInteractiveLessonViewProps> = ({
  lessonNumber,
  lessonId,
  isAlreadyCompleted = false,
  onBackToMap,
  onCompleteLesson,
}) => {
  const lesson = useMemo(() => getViolinCurriculumLesson(lessonNumber), [lessonNumber]);
  const isLesson40 = lesson.lessonNumber === 40;
  const steps = useMemo(() => buildContinuousSteps(lesson), [lesson]);

  // Continuous note progression state (single source of truth for step index & recognition)
  const [progression, setProgression] = useState<ViolinProgressionState>(() =>
    createInitialProgressionState(0)
  );
  const progressionRef = useRef<ViolinProgressionState>(progression);
  useEffect(() => {
    progressionRef.current = progression;
  }, [progression]);

  const stepsRef = useRef<ContinuousViolinStep[]>(steps);
  useEffect(() => {
    stepsRef.current = steps;
  }, [steps]);

  const lessonRef = useRef<ViolinCurriculumLesson>(lesson);
  useEffect(() => {
    lessonRef.current = lesson;
  }, [lesson]);

  // Lesson 40 audition programme state
  const [audition40, setAudition40] = useState<ViolinLesson40AuditionState>(() =>
    loadViolinAudition40State()
  );
  const [showMasterBanner, setShowMasterBanner] = useState<boolean>(
    () => isLesson40 && isAlreadyCompleted && Boolean(loadViolinAudition40State().masterAchievementUnlockedAt)
  );

  // Persistent single microphone stream (never restarted across note transitions)
  const [micActive, setMicActive] = useState(false);
  const [micDeniedMsg, setMicDeniedMsg] = useState<string | null>(null);
  const micStreamRef = useRef<MediaStream | null>(null);
  const micLoopRef = useRef<number | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const sessionStartRef = useRef<number>(Date.now());

  // Reset only when lesson changes
  useEffect(() => {
    const initial = createInitialProgressionState(0);
    progressionRef.current = initial;
    setProgression(initial);
    setMicDeniedMsg(null);
    sessionStartRef.current = Date.now();
    if (!isAlreadyCompleted) {
      UnifiedKingdomProgressService.getInstance().markLessonStarted('violin', lesson.id);
      void saveLessonProgress({
        lessonId: lesson.id,
        instrument: 'violin',
        status: 'in_progress',
      });
    }
    if (lesson.lessonNumber === 40) {
      const a40 = loadViolinAudition40State();
      setAudition40(a40);
      setShowMasterBanner(isAlreadyCompleted && Boolean(a40.masterAchievementUnlockedAt));
    } else {
      setShowMasterBanner(false);
    }
  }, [lesson.id, lesson.lessonNumber, isAlreadyCompleted]);

  const stopMic = useCallback(() => {
    if (micLoopRef.current) {
      window.clearInterval(micLoopRef.current);
      micLoopRef.current = null;
    }
    if (micStreamRef.current) {
      micStreamRef.current.getTracks().forEach((t) => t.stop());
      micStreamRef.current = null;
    }
    setMicActive(false);
  }, []);

  useEffect(() => () => stopMic(), [stopMic]);

  const currentStep =
    steps[Math.min(progression.currentStepIdx, Math.max(0, steps.length - 1))] || steps[0];
  const activeNote = currentStep?.note || null;
  const isLastStep = progression.currentStepIdx >= steps.length - 1;
  const completedAllPlayable = progression.isComplete && !currentStep.isAuditionChecklist;
  const progressPct = completedAllPlayable
    ? 100
    : Math.round(((progression.currentStepIdx + 1) / Math.max(1, steps.length)) * 100);

  const playNoteAudio = useCallback((ev: ViolinNoteEvent | null) => {
    if (!ev || ev.isRest) return;
    audioEngine.playInstrumentNote('violin', ev.freq, 1100);
    if (ev.doubleStop) {
      audioEngine.playInstrumentNote('violin', ev.doubleStop.freq, 1100);
    }
  }, []);

  // Start or stop the single persistent microphone listener
  const toggleMic = async () => {
    if (micActive) {
      stopMic();
      setProgression((prev) => ({
        ...prev,
        status: prev.isComplete ? 'completed' : 'idle',
        holdProgress: 0,
        feedback: null,
        paused: false,
      }));
      return;
    }
    setMicDeniedMsg(null);
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      setMicDeniedMsg('Microphone unavailable — use Next to step through manually.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      micStreamRef.current = stream;
      if (!audioCtxRef.current) {
        const Ctx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        audioCtxRef.current = new Ctx();
      }
      if (audioCtxRef.current.state === 'suspended') {
        await audioCtxRef.current.resume();
      }
      const ctx = audioCtxRef.current;
      const src = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 2048;
      src.connect(analyser);

      const timeBuf = new Float32Array(analyser.fftSize);
      const freqBuf = new Float32Array(analyser.frequencyBinCount);

      setMicActive(true);
      setProgression((prev) => {
        const next: ViolinProgressionState = {
          ...prev,
          paused: false,
          status: prev.isComplete ? 'completed' : 'listening',
          feedback: null,
        };
        progressionRef.current = next;
        return next;
      });

      // Continuous 60ms frame loop — runs seamlessly across all note transitions without restarting mic
      micLoopRef.current = window.setInterval(() => {
        const curState = progressionRef.current;
        if (curState.isComplete || curState.paused) return;

        analyser.getFloatTimeDomainData(timeBuf);
        analyser.getFloatFrequencyData(freqBuf);

        let sumSq = 0;
        for (let i = 0; i < timeBuf.length; i++) sumSq += timeBuf[i] * timeBuf[i];
        const rms = Math.sqrt(sumSq / timeBuf.length);

        const yin =
          rms >= 0.015 && audioEngine.detectPitchYIN
            ? audioEngine.detectPitchYIN(timeBuf, ctx.sampleRate)
            : { frequency: null, clarity: 0 };

        const nextState = processViolinAudioFrame(
          curState,
          {
            nowMs: performance.now(),
            rms,
            frequency: yin?.frequency ?? null,
            clarity: yin?.clarity ?? 0,
            spectrumDb: freqBuf,
            sampleRate: ctx.sampleRate,
            fftSize: analyser.fftSize,
          },
          stepsRef.current,
          lessonRef.current
        );

        if (nextState !== curState) {
          progressionRef.current = nextState;
          setProgression(nextState);
        }
      }, 60);
    } catch {
      setMicDeniedMsg('Microphone permission denied — use Next to step through manually.');
    }
  };

  // Pause / Resume continuous listening without closing or restarting the microphone
  const togglePause = () => {
    setProgression((prev) => {
      const nextPaused = !prev.paused;
      const next: ViolinProgressionState = {
        ...prev,
        paused: nextPaused,
        status: nextPaused ? 'paused' : prev.isComplete ? 'completed' : 'listening',
        holdProgress: 0,
        feedback: nextPaused ? 'Paused — press Resume when ready.' : null,
      };
      progressionRef.current = next;
      return next;
    });
  };

  const toggleAuditionItemReady = (id: ViolinAuditionProgrammeItem['id']) => {
    setAudition40((prev) => {
      const next: ViolinLesson40AuditionState = {
        ...prev,
        programme: prev.programme.map((item) =>
          item.id === id ? { ...item, ready: !item.ready } : item
        ),
      };
      saveViolinAudition40State(next);
      return next;
    });
  };

  const toggleMockAuditionDone = () => {
    setAudition40((prev) => {
      const next = { ...prev, mockAuditionRecorded: !prev.mockAuditionRecorded };
      saveViolinAudition40State(next);
      return next;
    });
  };

  const lesson40CompleteReady =
    audition40.programme.every((p) => p.ready) && audition40.mockAuditionRecorded;

  const finishLesson = () => {
    stopMic();
    const prev = loadViolinLessonExerciseState(lesson.id);
    saveViolinLessonExerciseState({
      ...prev,
      checkedExercises: [true, true, true, true],
      passTestConfirmed: true,
    });
    const elapsedSec = Math.max(20, Math.round((Date.now() - sessionStartRef.current) / 1000));
    void logPracticeSession({
      instrument: 'violin',
      mode: isLesson40 ? 'mock_audition' : 'violin_lesson',
      exerciseName: `Lesson ${lesson.lessonNumber}: ${lesson.title}`,
      bpm: lesson.targetBpm,
      durationSeconds: elapsedSec,
      accuracyScore: 95,
      notesPlayed: lesson.staffNotes.length,
      cleanRepetitions: 1,
    });

    if (isLesson40) {
      unlockViolinPerformanceMasterAchievement();
      setAudition40(loadViolinAudition40State());
      setShowMasterBanner(true);
      onCompleteLesson(lesson.id, 98, { keepLessonOpen: true });
      return;
    }

    onCompleteLesson(lesson.id, 95);
  };

  // Optional manual Skip / Next fallback (never reloads lesson or restarts mic)
  const handleManualNext = () => {
    if (completedAllPlayable) {
      finishLesson();
      return;
    }
    if (!isLastStep) {
      const nextIdx = progression.currentStepIdx + 1;
      const next: ViolinProgressionState = {
        ...progression,
        currentStepIdx: nextIdx,
        status: micActive && !progression.paused ? 'listening' : 'idle',
        holdProgress: 0,
        feedback: null,
        _matchStartMs: null,
        _stableMatchFrames: 0,
        _wrongStartMs: null,
        _restStartMs: null,
        _awaitRearticulation: false,
      };
      progressionRef.current = next;
      setProgression(next);
      const nextNote = steps[nextIdx]?.note || null;
      if (nextNote && !nextNote.isRest && !micActive) {
        playNoteAudio(nextNote);
      }
      return;
    }
    if (currentStep.isAuditionChecklist && !lesson40CompleteReady) return;
    finishLesson();
  };

  const targetNoteHeading = activeNote
    ? activeNote.isRest
      ? 'Rest'
      : activeNote.doubleStop
      ? `${activeNote.pitch} + ${activeNote.doubleStop.pitch}`
      : activeNote.pitch
    : null;

  const isConfirmedPulse =
    progression.status === 'confirmed' || progression.status === 'completed';

  return (
    <AdventureLessonShell
      instrument="violin"
      lessonNumber={lesson.lessonNumber}
      totalLessons={40}
      lessonTitle={lesson.title}
      lessonIntro=""
      isCompleted={isAlreadyCompleted}
      onBackToMap={onBackToMap}
      micActive={micActive && !progression.paused}
      hideMentorAndReminder
    >
      <div
        data-testid="violin-interactive-lesson-view"
        className="w-full max-w-6xl mx-auto flex flex-col justify-between gap-3 sm:gap-4 flex-1"
      >
        {/* 1. Continuous Progress Bar (Purple Urn Orchid #C068BA -> Clematis #A382F9) */}
        <div className="flex items-center gap-3">
          <div className="flex-1 h-2 rounded-full bg-[#C484C3]/28 overflow-hidden">
            <div
              data-testid="violin-step-progress-bar"
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${progressPct}%`,
                background: 'linear-gradient(90deg, #A382F9 0%, #C068BA 100%)',
              }}
            />
          </div>
          <span className="text-xs font-bold text-[#7D3B62] tabular-nums shrink-0">
            {completedAllPlayable ? 'Complete' : `Step ${progression.currentStepIdx + 1} / ${steps.length}`}
          </span>
        </div>

        {/* 2. Note Information Strip: Target Note + Compact Staff + Duration/Beat + Hold Bar */}
        {currentStep.showNoteInfo && activeNote && (
          <div
            data-testid="violin-note-info"
            className={`relative overflow-hidden flex items-center justify-between gap-3 sm:gap-5 px-3 sm:px-4 py-2 rounded-2xl border transition-colors duration-200 ${
              isConfirmedPulse
                ? 'bg-[#2E8B57]/15 border-[#2E8B57]'
                : progression.status === 'incorrect'
                ? 'bg-[#AB0F14]/12 border-[#AB0F14]/60'
                : 'bg-[#F8F1F8] border-[#C484C3]/50 shadow-sm'
            }`}
          >
            {/* Subtle bottom sustain-hold progress bar when matching note */}
            {progression.holdProgress > 0 && (
              <div
                data-testid="violin-hold-progress"
                className="absolute bottom-0 left-0 h-1 bg-[#C068BA] transition-all duration-75"
                style={{ width: `${Math.round(progression.holdProgress * 100)}%` }}
              />
            )}

            <div className="flex items-center gap-3 sm:gap-4 min-w-0">
              <div
                data-testid="violin-target-note-label"
                className="text-2xl sm:text-3xl font-black tracking-tight text-[#C068BA] shrink-0"
              >
                {targetNoteHeading}
              </div>
              <div className="min-w-0">
                <div className="text-xs sm:text-sm font-bold text-[#690207] truncate">
                  {formatDurationBeats(activeNote.durationBeats, activeNote.isRest)}
                </div>
                {!activeNote.isRest && (
                  <div className="text-[11px] sm:text-xs font-semibold text-[#7D3B62]">
                    {VIOLIN_STRINGS[activeNote.stringIdx].name} string ·{' '}
                    {activeNote.finger === 0 ? 'Open (0)' : `Finger ${activeNote.finger}`}
                    {activeNote.position > 1 ? ` · Pos ${activeNote.position}` : ''}
                    {' · '}
                    {activeNote.bowDir === 'down' ? 'Down-bow ⨅' : 'Up-bow V'}
                  </div>
                )}
              </div>
            </div>

            <ViolinMiniStaff note={activeNote} />
          </div>
        )}

        {/* 3. Main Violin Visual — Large Realistic Fretless Violin Fingerboard */}
        <div
          data-testid="violin-continuous-lesson"
          className="flex-1 flex flex-col justify-center gap-2.5"
        >
          {currentStep.isAuditionChecklist ? (
            <div
              data-testid="violin-lesson40-audition-studio"
              className="rounded-2xl border border-[#F6D781]/50 bg-[#18103D] p-4 sm:p-5 flex flex-col gap-3"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {audition40.programme.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    data-testid={`audition-ready-${item.id}`}
                    onClick={() => toggleAuditionItemReady(item.id)}
                    className={`rounded-xl border p-3 text-left flex items-center justify-between gap-2 transition cursor-pointer ${
                      item.ready
                        ? 'bg-[#78C681]/20 border-[#78C681] text-white'
                        : 'bg-white/5 border-white/15 text-purple-100 hover:bg-white/10'
                    }`}
                  >
                    <div>
                      <div className="text-[11px] font-black uppercase tracking-wider text-[#F6D781]">
                        {item.category}
                      </div>
                      <div className="text-xs sm:text-sm font-bold mt-0.5">{item.title}</div>
                    </div>
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                        item.ready ? 'bg-[#78C681] text-[#1E104E]' : 'border border-white/30'
                      }`}
                    >
                      {item.ready && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </span>
                  </button>
                ))}
              </div>

              <button
                type="button"
                data-testid="audition-mock-confirm-btn"
                onClick={toggleMockAuditionDone}
                className={`rounded-xl border p-3 text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2 transition cursor-pointer ${
                  audition40.mockAuditionRecorded
                    ? 'bg-[#78C681]/25 border-[#78C681] text-[#BDF5C4]'
                    : 'bg-white/10 border-white/20 text-white hover:bg-white/15'
                }`}
              >
                {audition40.mockAuditionRecorded
                  ? '✓ Mock Audition Run-Through Completed'
                  : 'Confirm Full Programme Run-Through'}
              </button>

              {showMasterBanner && audition40.masterAchievementUnlockedAt && (
                <div
                  data-testid="violin-master-award-card"
                  className="rounded-xl bg-[#F6D781]/20 border border-[#F6D781] p-3 text-center"
                >
                  <div className="text-sm sm:text-base font-black text-[#FEF08A]">
                    🏆 {VIOLIN_FINAL_ACHIEVEMENT.title}
                  </div>
                  <button
                    type="button"
                    onClick={onBackToMap}
                    className="mt-2 px-4 py-1.5 rounded-xl bg-[#F6D781] text-[#1E104E] text-xs font-black cursor-pointer"
                  >
                    Back to Violin Valley
                  </button>
                </div>
              )}
            </div>
          ) : (
            <ViolinTeachingBoard
              activeNote={activeNote}
              sequence={lesson.staffNotes}
              highlightStrings={currentStep.highlightStrings}
              highlightPart={currentStep.highlightPart || null}
              bow={currentStep.bow || null}
              animKey={`${lesson.id}-${progression.currentStepIdx}`}
              focus={currentStep.focus}
            />
          )}

          {/* Exercise Completion State (shown immediately after the final note is played) */}
          {completedAllPlayable && (
            <div
              data-testid="violin-exercise-complete-banner"
              className="rounded-2xl border border-[#78C681] bg-[#78C681]/20 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2"
            >
              <div className="flex items-center gap-2 text-sm font-black text-[#DCFCE7]">
                <CheckCircle2 className="w-5 h-5 text-[#78C681]" />
                <span>Exercise complete! Save your progress and return to Violin Valley.</span>
              </div>
              <button
                type="button"
                data-testid="violin-finish-lesson-btn"
                onClick={finishLesson}
                className="px-5 py-2 rounded-xl bg-[#78C681] hover:bg-[#66B66F] text-[#1E104E] text-sm font-black cursor-pointer"
              >
                Finish Lesson
              </button>
            </div>
          )}
        </div>

        {/* 4. One Short Clear Instruction + Relevant Controls (Clematis -> Purple Urn Orchid Primary, Jasmine Secondary) */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 pt-1">
          <div className="flex-1 min-w-0">
            <p
              data-testid="violin-step-instruction"
              className="text-sm sm:text-base font-bold text-[#690207] leading-snug"
            >
              {currentStep.instruction}
            </p>
            {(micDeniedMsg || progression.feedback) && (
              <p
                data-testid={
                  progression.status === 'incorrect'
                    ? 'violin-note-retry'
                    : isConfirmedPulse
                    ? 'violin-note-confirmed'
                    : 'violin-mic-status'
                }
                className={`text-xs font-bold mt-0.5 ${
                  progression.status === 'incorrect'
                    ? 'text-[#AB0F14]'
                    : isConfirmedPulse
                    ? 'text-[#2E8B57]'
                    : 'text-[#7D3B62]'
                }`}
              >
                {micDeniedMsg || progression.feedback}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {activeNote && !activeNote.isRest && (
              <button
                type="button"
                data-testid="violin-hear-note-btn"
                onClick={() => playNoteAudio(activeNote)}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#F8F1F8] hover:bg-white border border-[#A382F9]/55 text-[#690207] text-xs sm:text-sm font-extrabold transition cursor-pointer shadow-sm"
              >
                <Volume2 className="w-4 h-4 text-[#A382F9]" />
                <span>Hear</span>
              </button>
            )}

            {currentStep.autoPitchEligible && !completedAllPlayable && (
              <>
                <button
                  type="button"
                  data-testid="violin-mic-btn"
                  onClick={() => void toggleMic()}
                  className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition cursor-pointer ${
                    micActive
                      ? 'bg-[#A382F9] text-white shadow-sm'
                      : 'text-white shadow-[0_6px_16px_rgba(163,130,249,0.34)]'
                  }`}
                  style={
                    !micActive
                      ? { background: 'linear-gradient(135deg, #A382F9 0%, #C068BA 100%)' }
                      : undefined
                  }
                >
                  {micActive ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
                  <span>{micActive ? 'Listening' : 'Play (Mic)'}</span>
                </button>

                {micActive && (
                  <button
                    type="button"
                    data-testid="violin-pause-resume-btn"
                    onClick={togglePause}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#F8F1F8] hover:bg-white border border-[#A382F9]/55 text-[#690207] text-xs sm:text-sm font-extrabold transition cursor-pointer"
                  >
                    {progression.paused ? (
                      <>
                        <Play className="w-4 h-4 text-[#A382F9]" />
                        <span>Resume</span>
                      </>
                    ) : (
                      <>
                        <Pause className="w-4 h-4 text-[#A382F9]" />
                        <span>Pause</span>
                      </>
                    )}
                  </button>
                )}
              </>
            )}

            {/* Optional Skip/Next fallback when mic is actively progressing, or primary Clematis -> Purple Urn Orchid Next */}
            {!completedAllPlayable && (
              <button
                type="button"
                data-testid="violin-next-btn"
                disabled={Boolean(currentStep.isAuditionChecklist && !lesson40CompleteReady)}
                onClick={handleManualNext}
                className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-black transition ${
                  currentStep.isAuditionChecklist && !lesson40CompleteReady
                    ? 'bg-[#C484C3]/25 text-[#7D3B62] cursor-not-allowed'
                    : micActive && currentStep.autoPitchEligible
                    ? 'bg-[#F8F1F8] hover:bg-white border border-[#A382F9]/55 text-[#690207] cursor-pointer'
                    : 'text-white shadow-[0_6px_16px_rgba(163,130,249,0.34)] cursor-pointer'
                }`}
                style={
                  !(currentStep.isAuditionChecklist && !lesson40CompleteReady) &&
                  !(micActive && currentStep.autoPitchEligible)
                    ? { background: 'linear-gradient(135deg, #A382F9 0%, #C068BA 100%)' }
                    : undefined
                }
              >
                <span>
                  {isLastStep
                    ? isLesson40
                      ? 'Complete Audition'
                      : 'Finish Lesson'
                    : micActive && currentStep.autoPitchEligible
                    ? 'Skip'
                    : 'Next'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </AdventureLessonShell>
  );
};
