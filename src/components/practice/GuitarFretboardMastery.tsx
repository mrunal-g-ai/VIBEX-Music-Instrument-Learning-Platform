/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Interactive Guitar Fretboard Mastery Programme (Guitar Practice Only)
 *
 * Delivers:
 * 1. Dedicated Practice category ("Fretboard Mastery" — Learn every note on your guitar neck.)
 * 2. Complete 10-lesson progressive curriculum with guided visual/audio demos
 * 3. Real interactive fretboard challenges (no fake answers or randomized coordinates)
 * 4. Daily 10-Minute Routine checklist + timer + real practice history
 * 5. Backend & localStorage persistence strictly scoped to Guitar
 */

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  HelpCircle,
  Music,
  Play,
  RotateCcw,
  Sparkles,
  Square,
  Target,
  Volume2,
} from 'lucide-react';
import {
  COMMON_FRETBOARD_MISTAKES,
  DAILY_FRETBOARD_ROUTINE,
  FretboardCoord,
  FretboardExerciseStep,
  FretPositionInfo,
  getFretPosition,
  GUITAR_FRETBOARD_LESSONS,
  GUITAR_STRINGS_STANDARD,
  TWO_WEEK_FRETBOARD_GOALS,
} from '../../data/guitarFretboardMasteryCurriculum';
import { GuitarFretboardAudioEngine } from '../../services/guitarFretboardAudio';
import {
  createInitialFretboardProgress,
  getTodayDateKey,
  loadLocalFretboardProgress,
  logFretboardPracticeActivity,
  persistFretboardProgress,
  syncLoadFretboardProgress,
} from '../../services/fretboardMasteryProgressService';
import { GuitarFretboardProgressDto } from '../../services/vibexApiClient';
import {
  FretHighlightSpec,
  GuitarFretboardInteractive,
} from './GuitarFretboardInteractive';

type MasteryViewMode = 'overview' | 'lesson' | 'routine';

interface GuitarFretboardMasteryProps {
  onActiveFocusChange?: (isFocused: boolean) => void;
}

const CREAM_PANEL_STYLE: React.CSSProperties = {
  background: 'rgba(255, 249, 253, 0.96)',
  color: '#2D2654',
  borderRadius: '26px',
  border: '1px solid rgba(255, 255, 255, 0.94)',
  boxShadow: '0 14px 32px rgba(34, 22, 88, 0.24), inset 0 2px 0 rgba(255, 255, 255, 0.95)',
};

const DARK_GLASS_STYLE: React.CSSProperties = {
  background: 'linear-gradient(155deg, rgba(45, 34, 92, 0.92), rgba(29, 21, 66, 0.95))',
  borderRadius: '24px',
  border: '1.5px solid rgba(255, 255, 255, 0.22)',
  boxShadow: '0 14px 34px rgba(24, 15, 62, 0.34)',
};

function formatDurationClock(totalSec: number): string {
  const s = Math.max(0, Math.floor(totalSec));
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export const GuitarFretboardMastery: React.FC<GuitarFretboardMasteryProps> = ({
  onActiveFocusChange,
}) => {
  const [viewMode, setViewMode] = useState<MasteryViewMode>('overview');
  const [progress, setProgress] = useState<GuitarFretboardProgressDto>(() =>
    loadLocalFretboardProgress()
  );
  const [selectedLessonNum, setSelectedLessonNum] = useState<number>(() =>
    loadLocalFretboardProgress().currentLesson || 1
  );

  // Active lesson interactive state
  const [fretboardRange, setFretboardRange] = useState<12 | 24>(12);
  const [exerciseIndex, setExerciseIndex] = useState<number>(0);
  const [foundMultiCoords, setFoundMultiCoords] = useState<string[]>([]);
  const [completedExerciseIds, setCompletedExerciseIds] = useState<string[]>([]);
  const [selectedQuizChoice, setSelectedQuizChoice] = useState<number | null>(null);
  const [knowledgePassed, setKnowledgePassed] = useState<boolean>(false);
  const [feedbackBanner, setFeedbackBanner] = useState<{
    type: 'success' | 'error' | 'info';
    text: string;
  } | null>(null);
  const [boardInteractMode, setBoardInteractMode] = useState<'practice' | 'explore'>('practice');

  // Demo playback state
  const [isPlayingDemo, setIsPlayingDemo] = useState<boolean>(false);
  const [activeDemoCoord, setActiveDemoCoord] = useState<FretboardCoord | null>(null);
  const [activeDemoLabel, setActiveDemoLabel] = useState<string | null>(null);
  const demoTimersRef = useRef<number[]>([]);

  // Overview goals accordion
  const [showStudyGuide, setShowStudyGuide] = useState<boolean>(false);

  // Daily 10-minute routine state
  const [activeRoutineBlockIdx, setActiveRoutineBlockIdx] = useState<number>(0);
  const [routineStepIdx, setRoutineStepIdx] = useState<number>(0);
  const [routineFoundMulti, setRoutineFoundMulti] = useState<string[]>([]);
  const [routineTimerRunning, setRoutineTimerRunning] = useState<boolean>(false);
  const [routineBlockElapsed, setRoutineBlockElapsed] = useState<number>(0);

  // Track real elapsed seconds inside active study
  const sessionElapsedRef = useRef<number>(0);
  const lessonCorrectCountRef = useRef<number>(0);
  const lessonAttemptCountRef = useRef<number>(0);
  const progressRef = useRef<GuitarFretboardProgressDto>(progress);
  progressRef.current = progress;

  // Hydrate merged backend/local progress on mount
  useEffect(() => {
    let mounted = true;
    (async () => {
      const synced = await syncLoadFretboardProgress();
      if (!mounted) return;
      setProgress(synced);
      setSelectedLessonNum(synced.currentLesson || 1);
    })();
    return () => {
      mounted = false;
    };
  }, []);

  // Notify parent PracticeView so active lesson/routine hides unrelated studio panels
  useEffect(() => {
    if (onActiveFocusChange) {
      onActiveFocusChange(viewMode !== 'overview');
    }
  }, [viewMode, onActiveFocusChange]);

  const stopDemoPlayback = useCallback(() => {
    for (const id of demoTimersRef.current) {
      window.clearTimeout(id);
    }
    demoTimersRef.current = [];
    setIsPlayingDemo(false);
    setActiveDemoCoord(null);
    setActiveDemoLabel(null);
  }, []);

  useEffect(() => {
    return () => stopDemoPlayback();
  }, [stopDemoPlayback]);

  const currentLesson = useMemo(
    () =>
      GUITAR_FRETBOARD_LESSONS.find((l) => l.number === selectedLessonNum) ||
      GUITAR_FRETBOARD_LESSONS[0],
    [selectedLessonNum]
  );

  const currentExercise: FretboardExerciseStep | undefined =
    currentLesson.exercises[exerciseIndex] || currentLesson.exercises[0];

  // Reset per-lesson UI cleanly when switching lessons
  const openLessonByNumber = useCallback(
    (lessonNumber: number) => {
      stopDemoPlayback();
      const clamped = Math.max(1, Math.min(10, lessonNumber));
      const lessonMeta =
        GUITAR_FRETBOARD_LESSONS.find((l) => l.number === clamped) ||
        GUITAR_FRETBOARD_LESSONS[0];
      setSelectedLessonNum(clamped);
      setFretboardRange(lessonMeta.recommendedMaxFret);
      setExerciseIndex(0);
      setFoundMultiCoords([]);
      setBoardInteractMode('practice');
      setFeedbackBanner(null);
      sessionElapsedRef.current = 0;
      lessonCorrectCountRef.current = 0;
      lessonAttemptCountRef.current = 0;

      const existingResults = progressRef.current.exerciseResults || {};
      const alreadyDone = lessonMeta.exercises
        .filter((ex) => existingResults[ex.id]?.completed)
        .map((ex) => ex.id);
      setCompletedExerciseIds(alreadyDone);
      const kcPassed = Boolean(
        existingResults[lessonMeta.knowledgeCheck.id]?.knowledgeCheckPassed
      );
      setKnowledgePassed(kcPassed);
      setSelectedQuizChoice(kcPassed ? lessonMeta.knowledgeCheck.correctIndex : null);

      setViewMode('lesson');

      const updated: GuitarFretboardProgressDto = {
        ...progressRef.current,
        currentLesson: clamped,
      };
      setProgress(updated);
      void persistFretboardProgress(updated);
    },
    [stopDemoPlayback]
  );

  // Real timer tick while in active lesson or running routine
  useEffect(() => {
    if (viewMode === 'overview') return;
    if (viewMode === 'routine' && !routineTimerRunning) return;

    const timer = window.setInterval(() => {
      sessionElapsedRef.current += 1;
      if (viewMode === 'routine') {
        setRoutineBlockElapsed((sec) => sec + 1);
      }

      const today = getTodayDateKey();
      const prev = progressRef.current;
      const prevDay = prev.dailyHistory[today] || {
        seconds: 0,
        blocksCompleted: [],
        correctNotes: 0,
        exercisesCompleted: 0,
      };

      const next: GuitarFretboardProgressDto = {
        ...prev,
        practiceDurationSeconds: prev.practiceDurationSeconds + 1,
        dailyHistory: {
          ...prev.dailyHistory,
          [today]: {
            ...prevDay,
            seconds: prevDay.seconds + 1,
          },
        },
      };
      setProgress(next);

      if (sessionElapsedRef.current % 15 === 0) {
        void persistFretboardProgress(next);
      }
    }, 1000);

    return () => window.clearInterval(timer);
  }, [viewMode, routineTimerRunning]);

  const recordRealNoteAttempt = useCallback(
    (isCorrect: boolean, exerciseId?: string, completedExercise?: boolean) => {
      lessonAttemptCountRef.current += 1;
      if (isCorrect) {
        lessonCorrectCountRef.current += 1;
      }

      const today = getTodayDateKey();
      const prev = progressRef.current;
      const prevDay = prev.dailyHistory[today] || {
        seconds: 0,
        blocksCompleted: [],
        correctNotes: 0,
        exercisesCompleted: 0,
      };

      const nextExResults = { ...prev.exerciseResults };
      if (exerciseId) {
        const old = nextExResults[exerciseId] || {
          completed: false,
          attempts: 0,
          correctCount: 0,
        };
        nextExResults[exerciseId] = {
          completed: Boolean(old.completed || completedExercise),
          attempts: old.attempts + 1,
          correctCount: old.correctCount + (isCorrect ? 1 : 0),
          knowledgeCheckPassed: old.knowledgeCheckPassed,
          lastPracticedAt: new Date().toISOString(),
        };
      }

      const next: GuitarFretboardProgressDto = {
        ...prev,
        correctNoteIdentifications:
          prev.correctNoteIdentifications + (isCorrect ? 1 : 0),
        totalNoteAttempts: prev.totalNoteAttempts + 1,
        exerciseResults: nextExResults,
        dailyHistory: {
          ...prev.dailyHistory,
          [today]: {
            ...prevDay,
            correctNotes: prevDay.correctNotes + (isCorrect ? 1 : 0),
            exercisesCompleted:
              prevDay.exercisesCompleted + (completedExercise ? 1 : 0),
          },
        },
      };
      setProgress(next);
      void persistFretboardProgress(next);
    },
    []
  );

  const playLessonDemo = useCallback(() => {
    if (isPlayingDemo) {
      stopDemoPlayback();
      return;
    }
    const seq = currentLesson.demoSequence;
    if (!seq || seq.length === 0) return;
    setIsPlayingDemo(true);
    const engine = GuitarFretboardAudioEngine.getInstance();
    const stepMs = 740;

    seq.forEach((step, idx) => {
      const tid = window.setTimeout(() => {
        const info = getFretPosition(
          step.stringIndex,
          step.fret,
          currentLesson.spellingMode
        );
        engine.playGuitarPluck(info.frequency, 1150, step.stringIndex);
        setActiveDemoCoord({ stringIndex: step.stringIndex, fret: step.fret });
        setActiveDemoLabel(step.label);

        if (idx === seq.length - 1) {
          const endTid = window.setTimeout(() => {
            setIsPlayingDemo(false);
            setActiveDemoCoord(null);
            setActiveDemoLabel(null);
          }, 800);
          demoTimersRef.current.push(endTid);
        }
      }, idx * stepMs);
      demoTimersRef.current.push(tid);
    });
  }, [currentLesson, isPlayingDemo, stopDemoPlayback]);

  const strumBarreExample = useCallback((frets: Array<{ stringIndex: number; fret: number }>) => {
    const engine = GuitarFretboardAudioEngine.getInstance();
    const sorted = [...frets].sort((a, b) => a.stringIndex - b.stringIndex);
    sorted.forEach((pos, i) => {
      const tid = window.setTimeout(() => {
        const info = getFretPosition(pos.stringIndex, pos.fret, 'sharp');
        engine.playGuitarPluck(info.frequency, 1500, pos.stringIndex);
      }, i * 55);
      demoTimersRef.current.push(tid);
    });
  }, []);

  const handleHearPromptNote = useCallback((ex: FretboardExerciseStep | undefined) => {
    if (!ex) return;
    const target = ex.anchorCoord || ex.targetCoords?.[0];
    if (!target) return;
    const info = getFretPosition(target.stringIndex, target.fret, currentLesson.spellingMode);
    GuitarFretboardAudioEngine.getInstance().playGuitarPluck(
      info.frequency,
      1450,
      target.stringIndex
    );
    setActiveDemoCoord(target);
    window.setTimeout(() => {
      setActiveDemoCoord((prev) =>
        prev && prev.stringIndex === target.stringIndex && prev.fret === target.fret
          ? null
          : prev
      );
    }, 650);
  }, [currentLesson.spellingMode]);

  const handleLessonFretTap = useCallback(
    (info: FretPositionInfo) => {
      if (boardInteractMode === 'explore' || !currentExercise) {
        setFeedbackBanner({
          type: 'info',
          text: `String ${info.stringNumber} (${GUITAR_STRINGS_STANDARD[info.stringIndex].shortLabel}) · Fret ${info.fret} = ${info.displayNote} (${info.displayNoteWithOctave}, ${info.frequency.toFixed(1)} Hz)`,
        });
        return;
      }

      if (
        currentExercise.kind === 'listen_identify' ||
        currentExercise.kind === 'identify_chord_root'
      ) {
        setFeedbackBanner({
          type: 'info',
          text: `You plucked ${info.displayNote} on String ${info.stringNumber}, Fret ${info.fret}. Select the answer button below to verify this exercise.`,
        });
        return;
      }

      const targets = currentExercise.targetCoords || [];
      const tappedKey = `${info.stringIndex}:${info.fret}`;
      const isMatch = targets.some(
        (t) => t.stringIndex === info.stringIndex && t.fret === info.fret
      );

      if (!isMatch) {
        recordRealNoteAttempt(false, currentExercise.id, false);
        setFeedbackBanner({
          type: 'error',
          text: `You tapped String ${info.stringNumber}, Fret ${info.fret} (${info.displayNote}). ${currentExercise.hint}`,
        });
        return;
      }

      if (currentExercise.kind === 'find_all_occurrences') {
        const nextFound = foundMultiCoords.includes(tappedKey)
          ? foundMultiCoords
          : [...foundMultiCoords, tappedKey];
        setFoundMultiCoords(nextFound);

        const allDone = nextFound.length >= targets.length;
        recordRealNoteAttempt(true, currentExercise.id, allDone);

        if (allDone) {
          setCompletedExerciseIds((prev) =>
            prev.includes(currentExercise.id) ? prev : [...prev, currentExercise.id]
          );
          setFeedbackBanner({
            type: 'success',
            text: currentExercise.successMessage,
          });
        } else {
          setFeedbackBanner({
            type: 'success',
            text: `Great! Found ${info.displayNote} at String ${info.stringNumber}, Fret ${info.fret} (${nextFound.length}/${targets.length}). Keep going!`,
          });
        }
        return;
      }

      // Single-target tap / find_by_name / match_octave
      setFoundMultiCoords([tappedKey]);
      recordRealNoteAttempt(true, currentExercise.id, true);
      setCompletedExerciseIds((prev) =>
        prev.includes(currentExercise.id) ? prev : [...prev, currentExercise.id]
      );
      setFeedbackBanner({
        type: 'success',
        text: currentExercise.successMessage,
      });
    },
    [
      boardInteractMode,
      currentExercise,
      foundMultiCoords,
      recordRealNoteAttempt,
    ]
  );

  const handleSelectExerciseChoice = (choice: string) => {
    if (!currentExercise) return;
    const isCorrect = choice === currentExercise.correctChoice;
    recordRealNoteAttempt(isCorrect, currentExercise.id, isCorrect);
    if (isCorrect) {
      setCompletedExerciseIds((prev) =>
        prev.includes(currentExercise.id) ? prev : [...prev, currentExercise.id]
      );
      setFeedbackBanner({
        type: 'success',
        text: currentExercise.successMessage,
      });
    } else {
      setFeedbackBanner({
        type: 'error',
        text: `"${choice}" isn't it yet. ${currentExercise.hint}`,
      });
    }
  };

  const handleSelectKnowledgeChoice = (idx: number) => {
    setSelectedQuizChoice(idx);
    const kc = currentLesson.knowledgeCheck;
    const isRight = idx === kc.correctIndex;
    const prev = progressRef.current;
    const oldRes = prev.exerciseResults[kc.id] || {
      completed: false,
      attempts: 0,
      correctCount: 0,
      knowledgeCheckPassed: false,
    };

    const next: GuitarFretboardProgressDto = {
      ...prev,
      exerciseResults: {
        ...prev.exerciseResults,
        [kc.id]: {
          completed: Boolean(oldRes.completed || isRight),
          attempts: oldRes.attempts + 1,
          correctCount: oldRes.correctCount + (isRight ? 1 : 0),
          knowledgeCheckPassed: Boolean(oldRes.knowledgeCheckPassed || isRight),
          lastPracticedAt: new Date().toISOString(),
        },
      },
    };
    setProgress(next);
    if (isRight) {
      setKnowledgePassed(true);
    }
    void persistFretboardProgress(next);
  };

  const allCurrentExercisesDone =
    currentLesson.exercises.every((ex) => completedExerciseIds.includes(ex.id)) &&
    knowledgePassed;

  const isCurrentLessonSavedComplete = progress.completedLessons.includes(currentLesson.id);

  const handleCompleteCurrentLesson = async (advanceNext: boolean) => {
    const prev = progressRef.current;
    const mergedCompleted = Array.from(
      new Set([...prev.completedLessons, currentLesson.id])
    );
    const nextLessonNumber = Math.min(10, currentLesson.number + 1);
    const nextState: GuitarFretboardProgressDto = {
      ...prev,
      completedLessons: mergedCompleted,
      currentLesson: advanceNext ? nextLessonNumber : currentLesson.number,
    };
    setProgress(nextState);
    await persistFretboardProgress(nextState);

    const realAttempts = lessonAttemptCountRef.current;
    const realAcc =
      realAttempts > 0
        ? Math.round((lessonCorrectCountRef.current / realAttempts) * 100)
        : knowledgePassed
        ? 100
        : 0;
    await logFretboardPracticeActivity({
      exerciseName: currentLesson.title,
      durationSeconds: sessionElapsedRef.current,
      notesPlayed: lessonAttemptCountRef.current,
      accuracyScore: realAcc,
    });
    sessionElapsedRef.current = 0;

    if (advanceNext && currentLesson.number < 10) {
      openLessonByNumber(currentLesson.number + 1);
    } else if (advanceNext) {
      setViewMode('overview');
    }
  };

  // Compute highlights for active fretboard inside lesson
  const lessonBoardHighlights = useMemo<FretHighlightSpec[]>(() => {
    if (boardInteractMode === 'explore') {
      return currentLesson.focusHighlights.map((h) => ({
        ...h,
        variant: h.variant || 'target',
      }));
    }

    const out: FretHighlightSpec[] = [];
    if (currentExercise?.referenceHighlights) {
      for (const rh of currentExercise.referenceHighlights) {
        out.push({
          stringIndex: rh.stringIndex,
          fret: rh.fret,
          label: rh.label,
          variant: rh.variant || 'anchor',
        });
      }
    }
    for (const key of foundMultiCoords) {
      const [sStr, fStr] = key.split(':');
      out.push({
        stringIndex: Number(sStr),
        fret: Number(fStr),
        variant: 'found',
      });
    }
    return out;
  }, [boardInteractMode, currentLesson.focusHighlights, currentExercise, foundMultiCoords]);

  // Daily routine active block & exercise
  const activeRoutineBlock =
    DAILY_FRETBOARD_ROUTINE[activeRoutineBlockIdx] || DAILY_FRETBOARD_ROUTINE[0];
  const activeRoutineExercise =
    activeRoutineBlock.exercises[routineStepIdx] || activeRoutineBlock.exercises[0];
  const todayKey = getTodayDateKey();
  const todayEntry = progress.dailyHistory[todayKey] || {
    seconds: 0,
    blocksCompleted: [],
    correctNotes: 0,
    exercisesCompleted: 0,
  };

  const handleRoutineFretTap = (info: FretPositionInfo) => {
    if (!routineTimerRunning) setRoutineTimerRunning(true);
    const targets = activeRoutineExercise.targetCoords || [];
    const tappedKey = `${info.stringIndex}:${info.fret}`;
    const isMatch = targets.some(
      (t) => t.stringIndex === info.stringIndex && t.fret === info.fret
    );

    if (activeRoutineExercise.kind === 'identify_chord_root') {
      setFeedbackBanner({
        type: 'info',
        text: `You tapped ${info.displayNote} (String ${info.stringNumber}, Fret ${info.fret}). Pick the matching chord name below!`,
      });
      return;
    }

    if (!isMatch) {
      recordRealNoteAttempt(false, activeRoutineExercise.id, false);
      setFeedbackBanner({
        type: 'error',
        text: `String ${info.stringNumber}, Fret ${info.fret} is ${info.displayNote}. ${activeRoutineExercise.hint}`,
      });
      return;
    }

    const nextFound =
      activeRoutineExercise.kind === 'find_all_occurrences'
        ? routineFoundMulti.includes(tappedKey)
          ? routineFoundMulti
          : [...routineFoundMulti, tappedKey]
        : [tappedKey];
    setRoutineFoundMulti(nextFound);
    const stepDone =
      activeRoutineExercise.kind === 'find_all_occurrences'
        ? nextFound.length >= targets.length
        : true;
    recordRealNoteAttempt(true, activeRoutineExercise.id, stepDone);

    if (stepDone) {
      setFeedbackBanner({
        type: 'success',
        text: activeRoutineExercise.successMessage,
      });
      if (routineStepIdx < activeRoutineBlock.exercises.length - 1) {
        window.setTimeout(() => {
          setRoutineStepIdx((i) => i + 1);
          setRoutineFoundMulti([]);
        }, 650);
      } else {
        markRoutineBlockCompleted(activeRoutineBlock.id);
      }
    } else {
      setFeedbackBanner({
        type: 'success',
        text: `${info.displayNote} matched (${nextFound.length}/${targets.length})!`,
      });
    }
  };

  const markRoutineBlockCompleted = (blockId: string) => {
    const prev = progressRef.current;
    const prevToday = prev.dailyHistory[todayKey] || {
      seconds: 0,
      blocksCompleted: [],
      correctNotes: 0,
      exercisesCompleted: 0,
    };
    const mergedBlocks = Array.from(new Set([...prevToday.blocksCompleted, blockId]));
    const nextState: GuitarFretboardProgressDto = {
      ...prev,
      dailyHistory: {
        ...prev.dailyHistory,
        [todayKey]: {
          ...prevToday,
          blocksCompleted: mergedBlocks,
        },
      },
    };
    setProgress(nextState);
    void persistFretboardProgress(nextState);
    const routineAttempts = lessonAttemptCountRef.current;
    const routineAcc =
      routineAttempts > 0
        ? Math.round((lessonCorrectCountRef.current / routineAttempts) * 100)
        : 0;
    void logFretboardPracticeActivity({
      exerciseName: `Daily Routine: ${activeRoutineBlock.title}`,
      durationSeconds: routineBlockElapsed,
      notesPlayed: routineAttempts,
      accuracyScore: routineAcc,
    });
  };

  const routineBoardHighlights = useMemo<FretHighlightSpec[]>(() => {
    const out: FretHighlightSpec[] = [];
    if (activeRoutineExercise?.referenceHighlights) {
      for (const rh of activeRoutineExercise.referenceHighlights) {
        out.push({
          stringIndex: rh.stringIndex,
          fret: rh.fret,
          label: rh.label,
          variant: rh.variant || 'anchor',
        });
      }
    }
    for (const key of routineFoundMulti) {
      const [sStr, fStr] = key.split(':');
      out.push({ stringIndex: Number(sStr), fret: Number(fStr), variant: 'found' });
    }
    return out;
  }, [activeRoutineExercise, routineFoundMulti]);

  const completedCount = progress.completedLessons.length;
  const progressPct = Math.round((completedCount / GUITAR_FRETBOARD_LESSONS.length) * 100);
  const accuracyPct =
    progress.totalNoteAttempts > 0
      ? Math.round((progress.correctNoteIdentifications / progress.totalNoteAttempts) * 100)
      : 0;

  // -------------------------------------------------------------------------
  // RENDER VIEW 1: FRETBOARD MASTERY OVERVIEW CATEGORY ENTRY
  // -------------------------------------------------------------------------
  if (viewMode === 'overview') {
    const nextLessonToContinue = Math.max(
      1,
      Math.min(10, progress.currentLesson || completedCount + 1)
    );
    const hasStartedAny =
      completedCount > 0 ||
      progress.totalNoteAttempts > 0 ||
      progress.practiceDurationSeconds > 0;

    return (
      <section
        data-testid="fretboard-mastery-section"
        className="w-full flex flex-col gap-4"
      >
        {/* Dedicated Category Hero Card */}
        <div style={CREAM_PANEL_STYLE} className="p-5 sm:p-6 flex flex-col gap-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="flex items-start gap-4 flex-1">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-gradient-to-br from-[#F99E85]/25 to-[#F6D781]/35 border border-[#F99E85]/50 flex items-center justify-center shrink-0 overflow-hidden shadow-inner">
                <img
                  src="/assets/instruments/guitar-3d.png"
                  alt="Acoustic Guitar Fretboard Mastery"
                  className="w-full h-full object-contain p-1.5"
                />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider bg-[#F4607B]/15 text-[#D83E5C]">
                    <Target className="w-3.5 h-3.5" />
                    Fretboard Mastery
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-[#594EAD]/12 text-[#4B3F84]">
                    <Clock className="w-3 h-3" />
                    10 min / day · 10 Lessons
                  </span>
                </div>

                <h2 className="text-xl sm:text-2xl font-black text-[#2D2654] mt-2 tracking-tight">
                  Learn every note on your guitar neck.
                </h2>
                <p className="text-xs sm:text-sm text-[#5E528F] font-medium mt-1 max-w-2xl leading-relaxed">
                  Build fretboard confidence through interactive lessons, note-finding challenges and daily practice.
                </p>

                {/* Honest Progress Bar */}
                <div className="mt-3 max-w-md">
                  <div className="flex items-center justify-between text-xs font-extrabold text-[#4B3F84] mb-1">
                    <span>
                      Programme Progress: {completedCount} / {GUITAR_FRETBOARD_LESSONS.length} Lessons
                    </span>
                    <span className="text-[#D83E5C]">{progressPct}%</span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-[#EAE4F8] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${progressPct}%`,
                        background: 'linear-gradient(90deg, #F4607B, #F99E85, #78C681)',
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Primary Actions */}
            <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0">
              <button
                type="button"
                data-testid="fretboard-continue-btn"
                onClick={() => openLessonByNumber(nextLessonToContinue)}
                className="px-5 py-3 rounded-2xl text-sm font-black text-white flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer shadow-lg"
                style={{
                  background: 'linear-gradient(135deg, #F4607B 0%, #F99E85 100%)',
                  boxShadow: '0 8px 20px rgba(244, 96, 123, 0.35)',
                }}
              >
                <Play className="w-4 h-4 fill-white" />
                <span>
                  {hasStartedAny
                    ? `Continue Learning (Lesson ${String(nextLessonToContinue).padStart(2, '0')})`
                    : 'Continue Learning · Start Lesson 01'}
                </span>
              </button>

              <button
                type="button"
                data-testid="fretboard-daily-routine-btn"
                onClick={() => {
                  setFeedbackBanner(null);
                  setRoutineFoundMulti([]);
                  setRoutineStepIdx(0);
                  setViewMode('routine');
                }}
                className="px-4 py-2.5 rounded-2xl text-xs font-black text-[#4B3F84] bg-[#EFEAF9] hover:bg-[#E4DCF7] flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Calendar className="w-3.5 h-3.5 text-[#594EAD]" />
                <span>
                  Daily 10-Min Routine ({todayEntry.blocksCompleted.length}/5 today)
                </span>
              </button>
            </div>
          </div>

          {/* 10-Lesson Learning Path Grid */}
          <div className="border-t border-[#EAE4F8] pt-4">
            <div className="flex items-center justify-between gap-2 mb-3">
              <h3 className="text-sm font-black text-[#2D2654] uppercase tracking-wide flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-[#594EAD]" />
                10-Lesson Fretboard Curriculum
              </h3>
              <button
                type="button"
                onClick={() => setShowStudyGuide((v) => !v)}
                className="text-xs font-extrabold text-[#594EAD] hover:underline flex items-center gap-1 cursor-pointer"
              >
                <span>2-Week Goals &amp; Common Mistakes</span>
                {showStudyGuide ? (
                  <ChevronUp className="w-3.5 h-3.5" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" />
                )}
              </button>
            </div>

            {showStudyGuide && (
              <div className="mb-4 grid grid-cols-1 md:grid-cols-2 gap-3 p-4 rounded-2xl bg-[#F4F0FD] border border-[#E1D9F5] text-xs">
                <div>
                  <h4 className="font-black text-[#2D2654] mb-1.5 flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-[#2E8540]" />
                    Your First Fretboard Goal (Two Weeks)
                  </h4>
                  <ul className="space-y-1 text-[#4B3F84] font-medium">
                    {TWO_WEEK_FRETBOARD_GOALS.map((goal) => (
                      <li key={goal} className="flex items-start gap-1.5">
                        <span className="text-[#2E8540] font-black">•</span>
                        <span>{goal}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-black text-[#2D2654] mb-1.5 flex items-center gap-1.5">
                    <HelpCircle className="w-3.5 h-3.5 text-[#D83E5C]" />
                    Common Mistakes to Avoid
                  </h4>
                  <ul className="space-y-1 text-[#4B3F84] font-medium">
                    {COMMON_FRETBOARD_MISTAKES.map((m) => (
                      <li key={m} className="flex items-start gap-1.5">
                        <span className="text-[#D83E5C] font-black">•</span>
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
              {GUITAR_FRETBOARD_LESSONS.map((lesson) => {
                const isDone = progress.completedLessons.includes(lesson.id);
                const isCurrent = progress.currentLesson === lesson.number;
                return (
                  <button
                    key={lesson.id}
                    type="button"
                    data-testid={`fretboard-lesson-card-${lesson.number}`}
                    onClick={() => openLessonByNumber(lesson.number)}
                    className="p-3 rounded-2xl text-left flex flex-col justify-between gap-2 transition-all hover:scale-[1.015] cursor-pointer border"
                    style={
                      isDone
                        ? {
                            background: '#ECF9EE',
                            borderColor: '#78C681',
                          }
                        : isCurrent
                        ? {
                            background: '#FFF2EE',
                            borderColor: '#F4607B',
                            boxShadow: '0 6px 16px rgba(244, 96, 123, 0.16)',
                          }
                        : {
                            background: '#F6F3FD',
                            borderColor: '#E4DCF6',
                          }
                    }
                  >
                    <div className="flex items-center justify-between gap-1.5">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                          isDone
                            ? 'bg-[#78C681] text-[#17281C]'
                            : isCurrent
                            ? 'bg-[#F4607B] text-white'
                            : 'bg-[#594EAD]/15 text-[#4B3F84]'
                        }`}
                      >
                        {String(lesson.number).padStart(2, '0')}
                      </span>
                      {isDone ? (
                        <CheckCircle2 className="w-4 h-4 text-[#2E8540]" />
                      ) : (
                        <span className="text-[10px] font-bold text-[#7B6FA8]">
                          {lesson.estimatedMinutes} min
                        </span>
                      )}
                    </div>

                    <div>
                      <p className="text-xs font-black text-[#2D2654] leading-snug">
                        {lesson.shortTitle}
                      </p>
                      <p className="text-[11px] font-medium text-[#5E528F] line-clamp-2 mt-0.5 leading-tight">
                        {lesson.subtitle}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    );
  }

  // -------------------------------------------------------------------------
  // RENDER VIEW 2: DAILY 10-MINUTE ROUTINE RUNNER
  // -------------------------------------------------------------------------
  if (viewMode === 'routine') {
    const recentDates = Object.keys(progress.dailyHistory).sort().reverse().slice(0, 7);

    return (
      <section
        data-testid="fretboard-daily-routine-view"
        className="w-full flex flex-col gap-4 animate-in fade-in duration-200"
      >
        {/* Top Navigation Bar */}
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <button
            type="button"
            onClick={() => {
              setRoutineTimerRunning(false);
              setViewMode('overview');
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs font-black cursor-pointer transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Fretboard Mastery</span>
          </button>

          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="px-3.5 py-1.5 rounded-full bg-white/15 text-white text-xs font-extrabold flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#F6D781]" />
              Today: {formatDurationClock(todayEntry.seconds)} / 10:00 goal
            </span>
            <button
              type="button"
              onClick={() => setRoutineTimerRunning((r) => !r)}
              className="px-4 py-1.5 rounded-full text-xs font-black flex items-center gap-1.5 cursor-pointer shadow"
              style={
                routineTimerRunning
                  ? { background: '#78C681', color: '#17281C' }
                  : { background: '#F4607B', color: '#FFFFFF' }
              }
            >
              {routineTimerRunning ? <Square className="w-3 h-3 fill-current" /> : <Play className="w-3 h-3 fill-current" />}
              <span>{routineTimerRunning ? 'Pause Routine Timer' : 'Start Routine Timer'}</span>
            </button>
          </div>
        </div>

        {/* 5-Block Daily 10-Minute Checklist */}
        <div style={CREAM_PANEL_STYLE} className="p-4 sm:p-5 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div>
              <h2 className="text-lg sm:text-xl font-black text-[#2D2654]">
                Daily 10-Minute Fretboard Routine
              </h2>
              <p className="text-xs text-[#5E528F] font-medium">
                Complete each guided drill block to check off today&apos;s routine honestly.
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-[#EFEAF9] text-[#4B3F84] text-xs font-black">
              {todayEntry.blocksCompleted.length} / {DAILY_FRETBOARD_ROUTINE.length} Blocks Completed Today
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
            {DAILY_FRETBOARD_ROUTINE.map((block, idx) => {
              const isDone = todayEntry.blocksCompleted.includes(block.id);
              const isSelected = activeRoutineBlockIdx === idx;
              return (
                <button
                  key={block.id}
                  type="button"
                  onClick={() => {
                    setActiveRoutineBlockIdx(idx);
                    setRoutineStepIdx(0);
                    setRoutineFoundMulti([]);
                    setRoutineBlockElapsed(0);
                    setFeedbackBanner(null);
                  }}
                  className="p-3 rounded-2xl text-left border transition-all cursor-pointer flex flex-col justify-between gap-1.5"
                  style={
                    isDone
                      ? { background: '#ECF9EE', borderColor: '#78C681' }
                      : isSelected
                      ? { background: '#FFF2EE', borderColor: '#F4607B' }
                      : { background: '#F6F3FD', borderColor: '#E4DCF6' }
                  }
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-[#594EAD]/12 text-[#4B3F84]">
                      {block.minutes} min
                    </span>
                    {isDone && <CheckCircle2 className="w-4 h-4 text-[#2E8540]" />}
                  </div>
                  <p className="text-xs font-black text-[#2D2654]">{block.title}</p>
                  <p className="text-[10px] font-medium text-[#5E528F] line-clamp-2">
                    {block.focusLabel}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Routine Drill + Fretboard */}
        <div style={DARK_GLASS_STYLE} className="p-4 sm:p-5 flex flex-col gap-3.5 text-white">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-[11px] font-black uppercase tracking-wider text-[#F6D781]">
                Block {activeRoutineBlock.order} of 5 · {activeRoutineBlock.minutes} min target
              </span>
              <h3 className="text-base sm:text-lg font-black text-white mt-0.5">
                {activeRoutineExercise.prompt}
              </h3>
              <p className="text-xs text-white/75 mt-0.5">{activeRoutineBlock.instruction}</p>
            </div>
            <span className="px-3 py-1 rounded-full bg-white/10 text-xs font-mono font-bold shrink-0">
              Drill {routineStepIdx + 1}/{activeRoutineBlock.exercises.length}
            </span>
          </div>

          {activeRoutineExercise.kind === 'identify_chord_root' &&
            activeRoutineExercise.choices && (
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (!routineTimerRunning) setRoutineTimerRunning(true);
                    if (activeRoutineExercise.referenceHighlights) {
                      strumBarreExample(activeRoutineExercise.referenceHighlights);
                    }
                  }}
                  className="px-3.5 py-2 rounded-xl bg-[#F6D781] text-[#2D2654] text-xs font-black flex items-center gap-1.5 cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Strum Barre Chord</span>
                </button>
                {activeRoutineExercise.choices.map((ch) => (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => {
                      if (!routineTimerRunning) setRoutineTimerRunning(true);
                      const ok = ch === activeRoutineExercise.correctChoice;
                      recordRealNoteAttempt(ok, activeRoutineExercise.id, ok);
                      if (ok) {
                        setFeedbackBanner({
                          type: 'success',
                          text: activeRoutineExercise.successMessage,
                        });
                        markRoutineBlockCompleted(activeRoutineBlock.id);
                      } else {
                        setFeedbackBanner({
                          type: 'error',
                          text: `Not quite "${ch}". ${activeRoutineExercise.hint}`,
                        });
                      }
                    }}
                    className="px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-black cursor-pointer border border-white/25"
                  >
                    {ch}
                  </button>
                ))}
              </div>
            )}

          <GuitarFretboardInteractive
            maxFret={12}
            resetKey={activeRoutineBlock.id}
            spellingMode={activeRoutineBlock.id === 'routine-a-string' ? 'flat' : 'sharp'}
            highlights={routineBoardHighlights}
            hideUnfocusedNotes={true}
            onSelectPosition={handleRoutineFretTap}
            feedbackBanner={feedbackBanner}
          />
        </div>

        {/* Honest Daily Practice History */}
        <div style={CREAM_PANEL_STYLE} className="p-4 sm:p-5">
          <h3 className="text-sm font-black text-[#2D2654] mb-2 flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-[#594EAD]" />
            Daily Practice History (Guitar Fretboard)
          </h3>
          {recentDates.length === 0 ? (
            <p className="text-xs text-[#5E528F]">
              No daily practice recorded yet — start the routine timer or tap any drill above to begin logging real minutes and notes.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
              {recentDates.map((d) => {
                const entry = progress.dailyHistory[d];
                return (
                  <div
                    key={d}
                    className="px-3 py-2.5 rounded-xl bg-[#F5F1FD] border border-[#E2DAF6] text-xs"
                  >
                    <p className="font-black text-[#2D2654]">{d}</p>
                    <p className="text-[#5E528F] font-semibold mt-0.5">
                      {formatDurationClock(entry.seconds)} practiced · {entry.blocksCompleted.length}/5 blocks · {entry.correctNotes} hits
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    );
  }

  // -------------------------------------------------------------------------
  // RENDER VIEW 3: FOCUSED ACTIVE LESSON INTERFACE (LESSONS 01–10)
  // -------------------------------------------------------------------------
  return (
    <section
      data-testid="fretboard-active-lesson-view"
      data-lesson-number={currentLesson.number}
      className="w-full flex flex-col gap-4 animate-in fade-in duration-200"
    >
      {/* Top Focused Lesson Bar (Prev / Next / Back to Overview / Progress) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            data-testid="fretboard-back-overview-btn"
            onClick={() => {
              stopDemoPlayback();
              setViewMode('overview');
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs font-black cursor-pointer transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All 10 Lessons</span>
          </button>

          <span className="px-3 py-1.5 rounded-full bg-[#F99E85] text-[#2D2654] text-xs font-black shadow">
            Lesson {String(currentLesson.number).padStart(2, '0')} / 10
          </span>

          {(isCurrentLessonSavedComplete || allCurrentExercisesDone) && (
            <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#78C681] text-[#17281C] text-xs font-black">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Completed</span>
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={currentLesson.number <= 1}
            onClick={() => openLessonByNumber(currentLesson.number - 1)}
            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-white/15 hover:bg-white/25 disabled:opacity-40 text-white text-xs font-black cursor-pointer disabled:cursor-not-allowed"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Previous</span>
          </button>
          <button
            type="button"
            disabled={currentLesson.number >= 10}
            onClick={() => openLessonByNumber(currentLesson.number + 1)}
            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-[#F4607B] hover:bg-[#E04D69] disabled:opacity-40 text-white text-xs font-black cursor-pointer disabled:cursor-not-allowed shadow"
          >
            <span>Next Lesson</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Lesson Explanation + Reference Table + Vibe Mentor Card */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.95fr] gap-4">
        <div style={CREAM_PANEL_STYLE} className="p-4 sm:p-5 flex flex-col gap-3">
          <div className="flex items-start justify-between gap-3 flex-wrap">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-[#2D2654] tracking-tight">
                {currentLesson.title}
              </h2>
              <p className="text-xs sm:text-sm font-semibold text-[#5E528F]">
                {currentLesson.subtitle}
              </p>
            </div>
            <button
              type="button"
              data-testid="fretboard-play-demo-btn"
              onClick={playLessonDemo}
              className="px-4 py-2 rounded-full text-xs font-black text-white flex items-center gap-1.5 cursor-pointer shadow-md shrink-0"
              style={{
                background: isPlayingDemo
                  ? '#594EAD'
                  : 'linear-gradient(135deg, #F4607B 0%, #F99E85 100%)',
              }}
            >
              {isPlayingDemo ? (
                <>
                  <Square className="w-3.5 h-3.5 fill-white" />
                  <span>Stop Demo</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Play Demonstration</span>
                </>
              )}
            </button>
          </div>

          {activeDemoLabel && (
            <div className="px-3 py-1.5 rounded-xl bg-[#594EAD] text-white text-xs font-black flex items-center gap-2 animate-pulse">
              <Music className="w-3.5 h-3.5 text-[#F6D781]" />
              <span>Playing: {activeDemoLabel}</span>
            </div>
          )}

          <div className="space-y-2 text-xs sm:text-sm text-[#393066] font-medium leading-relaxed">
            {currentLesson.explanation.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
            {currentLesson.keyTakeaways.map((item) => (
              <div
                key={item}
                className="px-3 py-2 rounded-xl bg-[#F4F0FD] border border-[#E2DAF6] text-[11px] font-bold text-[#3D336E]"
              >
                {item}
              </div>
            ))}
          </div>

          {currentLesson.curriculumNote && (
            <p className="px-3 py-2 rounded-xl bg-[#FFF7E2] border border-[#F6D781] text-[11px] font-semibold text-[#6E5200]">
              {currentLesson.curriculumNote}
            </p>
          )}
        </div>

        {/* Right Side: Reference Chart & Vibe Mentor Guidance */}
        <div className="flex flex-col gap-3">
          {currentLesson.referenceTable && (
            <div style={CREAM_PANEL_STYLE} className="p-4 overflow-x-auto">
              <h3 className="text-xs font-black uppercase tracking-wide text-[#594EAD] mb-2">
                {currentLesson.referenceTable.caption}
              </h3>
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[#E3DCF5] text-[#4B3F84]">
                    {currentLesson.referenceTable.headers.map((h) => (
                      <th key={h} className="py-1.5 pr-2 font-black whitespace-nowrap">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {currentLesson.referenceTable.rows.map((row, rIdx) => (
                    <tr
                      key={rIdx}
                      className="border-b last:border-b-0 border-[#EFEAF9] text-[#2D2654]"
                    >
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`py-1.5 pr-2 ${
                            cIdx === row.length - 1 ? 'font-black text-[#D83E5C]' : 'font-semibold'
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Vibe Guitar Mentor Card */}
          <div style={CREAM_PANEL_STYLE} className="p-3.5 flex items-center gap-3">
            <img
              src="/assets/characters/vibe-expr-encouraging.png"
              alt="Vibe Guitar Mentor"
              className="w-14 h-14 rounded-2xl object-cover border border-[#E3DCF5] shrink-0 bg-[#F4F0FD]"
            />
            <div className="min-w-0">
              <p className="text-[11px] font-black uppercase tracking-wider text-[#F4607B]">
                Vibe · Guitar Mentor Tip
              </p>
              <p className="text-xs font-semibold text-[#3B316B] mt-0.5 leading-snug">
                {currentLesson.vibeMentorTip}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Central Feature: Interactive Guitar Fretboard */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="inline-flex items-center rounded-full p-0.5 bg-white/15 border border-white/20">
            <button
              type="button"
              onClick={() => {
                setBoardInteractMode('practice');
                setFeedbackBanner(null);
              }}
              className={`px-3 py-1 rounded-full text-xs font-black cursor-pointer transition-all ${
                boardInteractMode === 'practice'
                  ? 'bg-[#F4607B] text-white shadow'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              Guided Activity Board
            </button>
            <button
              type="button"
              onClick={() => {
                setBoardInteractMode('explore');
                setFeedbackBanner(null);
              }}
              className={`px-3 py-1 rounded-full text-xs font-black cursor-pointer transition-all ${
                boardInteractMode === 'explore'
                  ? 'bg-[#78C681] text-[#17281C] shadow'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              Explore Lesson Neck
            </button>
          </div>

          <span className="text-xs font-extrabold text-white/85">
            Lesson Progress: {completedExerciseIds.length}/{currentLesson.exercises.length} drills ·{' '}
            {accuracyPct > 0 ? `${accuracyPct}% real accuracy` : 'Start tapping notes'}
          </span>
        </div>

        <GuitarFretboardInteractive
          maxFret={fretboardRange}
          onChangeMaxFret={setFretboardRange}
          resetKey={currentLesson.id}
          spellingMode={currentLesson.spellingMode}
          highlights={lessonBoardHighlights}
          activeDemoCoord={activeDemoCoord}
          hideUnfocusedNotes={
            boardInteractMode === 'practice' &&
            (currentExercise?.kind === 'find_by_name' ||
              currentExercise?.kind === 'find_all_occurrences' ||
              currentExercise?.kind === 'match_octave' ||
              currentExercise?.kind === 'tap_fret')
          }
          onSelectPosition={handleLessonFretTap}
          feedbackBanner={feedbackBanner}
        />
      </div>

      {/* Bottom Balanced Panels: Guided Activity + Small Knowledge Check */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Guided Activity */}
        <div style={CREAM_PANEL_STYLE} className="p-4 sm:p-5 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <h3 className="text-sm font-black uppercase tracking-wide text-[#594EAD]">
              Guided Practice Activity
            </h3>
            <div className="flex items-center gap-1.5">
              {currentLesson.exercises.map((ex, i) => {
                const isDone = completedExerciseIds.includes(ex.id);
                const isActive = i === exerciseIndex;
                return (
                  <button
                    key={ex.id}
                    type="button"
                    onClick={() => {
                      setExerciseIndex(i);
                      setFoundMultiCoords([]);
                      setBoardInteractMode('practice');
                      setFeedbackBanner(null);
                      if (ex.recommendedMaxFret) setFretboardRange(ex.recommendedMaxFret);
                    }}
                    className="w-7 h-7 rounded-full text-xs font-black cursor-pointer transition-all border"
                    style={
                      isDone
                        ? { background: '#78C681', color: '#17281C', borderColor: '#78C681' }
                        : isActive
                        ? { background: '#F4607B', color: '#FFFFFF', borderColor: '#F4607B' }
                        : { background: '#EFEAF9', color: '#4B3F84', borderColor: '#D6CCF0' }
                    }
                  >
                    {i + 1}
                  </button>
                );
              })}
            </div>
          </div>

          {currentExercise && (
            <>
              <p className="text-sm font-black text-[#2D2654] leading-snug">
                {currentExercise.prompt}
              </p>
              <p className="text-xs font-semibold text-[#5E528F]">
                Hint: {currentExercise.hint}
              </p>

              {/* Audio Hear button or Choice Buttons for listen/chord root exercises */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {(currentExercise.kind === 'listen_identify' ||
                  currentExercise.kind === 'match_octave') && (
                  <button
                    type="button"
                    onClick={() => handleHearPromptNote(currentExercise)}
                    className="px-3.5 py-2 rounded-xl bg-[#594EAD] hover:bg-[#493E99] text-white text-xs font-black flex items-center gap-1.5 cursor-pointer shadow"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>
                      {currentExercise.kind === 'listen_identify' ? 'Hear String / Note' : 'Hear Anchor Note'}
                    </span>
                  </button>
                )}

                {currentExercise.kind === 'identify_chord_root' &&
                  currentExercise.referenceHighlights && (
                    <button
                      type="button"
                      onClick={() => strumBarreExample(currentExercise.referenceHighlights!)}
                      className="px-3.5 py-2 rounded-xl bg-[#F6D781] text-[#2D2654] text-xs font-black flex items-center gap-1.5 cursor-pointer shadow"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Strum Barre Chord</span>
                    </button>
                  )}

                {currentExercise.choices && (
                  <div className="w-full grid grid-cols-2 gap-2 pt-1">
                    {currentExercise.choices.map((ch) => (
                      <button
                        key={ch}
                        type="button"
                        onClick={() => handleSelectExerciseChoice(ch)}
                        className="px-3 py-2.5 rounded-xl text-xs font-black text-left border transition-colors cursor-pointer bg-[#F5F1FD] hover:bg-[#EAE2FB] border-[#D9CEF3] text-[#2D2654]"
                      >
                        {ch}
                      </button>
                    ))}
                  </div>
                )}

                {currentExercise.kind === 'find_all_occurrences' && (
                  <button
                    type="button"
                    onClick={() => {
                      setFoundMultiCoords([]);
                      setFeedbackBanner(null);
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#EFEAF9] text-[#4B3F84] text-xs font-bold cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Reset Targets</span>
                  </button>
                )}
              </div>
            </>
          )}
        </div>

        {/* Knowledge Check & Lesson Completion */}
        <div style={CREAM_PANEL_STYLE} className="p-4 sm:p-5 flex flex-col justify-between gap-3">
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-black uppercase tracking-wide text-[#594EAD]">
                Quick Knowledge Check
              </h3>
              {knowledgePassed && (
                <span className="px-2.5 py-0.5 rounded-full bg-[#78C681] text-[#17281C] text-[10px] font-black">
                  Verified ✓
                </span>
              )}
            </div>

            <p className="text-sm font-black text-[#2D2654] leading-snug">
              {currentLesson.knowledgeCheck.question}
            </p>

            <div className="grid grid-cols-1 gap-1.5">
              {currentLesson.knowledgeCheck.options.map((opt, idx) => {
                const isPicked = selectedQuizChoice === idx;
                const isRight = idx === currentLesson.knowledgeCheck.correctIndex;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleSelectKnowledgeChoice(idx)}
                    className="px-3 py-2 rounded-xl text-xs font-bold text-left border transition-all cursor-pointer"
                    style={
                      isPicked && isRight
                        ? { background: '#E9F8EC', borderColor: '#78C681', color: '#1F6B33' }
                        : isPicked && !isRight
                        ? { background: '#FFEBF0', borderColor: '#F4607B', color: '#A3203E' }
                        : { background: '#F6F3FD', borderColor: '#E1D9F5', color: '#2D2654' }
                    }
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {selectedQuizChoice !== null && (
              <p className="text-xs font-semibold text-[#4B3F84] bg-[#F5F1FD] px-3 py-2 rounded-xl">
                {currentLesson.knowledgeCheck.explanation}
              </p>
            )}
          </div>

          <div className="pt-2 border-t border-[#EAE4F8] flex items-center justify-between gap-2 flex-wrap">
            <span className="text-[11px] font-bold text-[#5E528F]">
              {allCurrentExercisesDone
                ? 'All drills & check verified!'
                : `Complete ${currentLesson.exercises.length} drills + check to master`}
            </span>
            <button
              type="button"
              data-testid="fretboard-complete-lesson-btn"
              onClick={() => void handleCompleteCurrentLesson(true)}
              className="px-4 py-2.5 rounded-xl text-xs font-black text-white flex items-center gap-1.5 cursor-pointer shadow-md"
              style={{
                background: allCurrentExercisesDone
                  ? 'linear-gradient(135deg, #2E8540 0%, #5A9AD6 100%)'
                  : 'linear-gradient(135deg, #F4607B 0%, #F99E85 100%)',
              }}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                {currentLesson.number < 10
                  ? 'Complete & Continue Next'
                  : 'Complete Lesson 10'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

// Re-export createInitialFretboardProgress cleanly if imported alongside
export { createInitialFretboardProgress };
