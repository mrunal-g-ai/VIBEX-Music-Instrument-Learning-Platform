/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Minimal Interactive Guitar Practice
 *
 * Focused, clutter-free fretboard practice with exactly three categories:
 *   1. Scale Exercises
 *   2. Chord Exercises
 *   3. Finger Exercises
 *
 * Displays only: category selector, selected exercise name, large interactive
 * fretboard (6 strings E A D G B E), current note to play, next note indicator,
 * compact audio/mic controls, and a simple completion indicator.
 */

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Mic,
  MicOff,
  Play,
  RotateCcw,
  Square,
  Volume2,
} from 'lucide-react';
import {
  getFretPosition,
  GUITAR_STRINGS_STANDARD,
} from '../../data/guitarFretboardMasteryCurriculum';
import {
  getActiveChordPositions,
  GUITAR_CHORD_EXERCISES,
  GUITAR_FINGER_EXERCISES,
  GUITAR_SCALE_EXERCISES,
  GuitarChordExercise,
  GuitarPracticeCategory,
  GuitarSequenceExercise,
} from '../../data/guitarMinimalPracticeExercises';
import { GuitarFretboardAudioEngine } from '../../services/guitarFretboardAudio';
import { VibexAudioEngine } from '../../services/audioEngine';
import {
  computeRmsAmplitude,
  evaluateBeatTiming,
  evaluateDetectedChordFromBins,
  evaluateDetectedPitchForStep,
} from '../../services/guitarPitchDetector';

const FRETS_0_TO_12 = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const;
const INLAY_SINGLE = new Set([3, 5, 7, 9]);
// Standard guitar neck orientation: 1st High e (index 5) top -> 6th Low E (index 0) bottom
const DISPLAY_STRINGS = [5, 4, 3, 2, 1, 0] as const;

const CATEGORY_META: Array<{ id: GuitarPracticeCategory; label: string }> = [
  { id: 'scales', label: 'Scale Exercises' },
  { id: 'chords', label: 'Chord Exercises' },
  { id: 'fingers', label: 'Finger Exercises' },
];

export const MinimalGuitarPractice: React.FC = () => {
  const [category, setCategory] = useState<GuitarPracticeCategory>('scales');
  const [scaleIndex, setScaleIndex] = useState<number>(0);
  const [chordIndex, setChordIndex] = useState<number>(0);
  const [fingerIndex, setFingerIndex] = useState<number>(0);

  // Sequence state (for Scale & Finger exercises)
  const [currentStepIdx, setCurrentStepIdx] = useState<number>(0);
  const [isSequenceComplete, setIsSequenceComplete] = useState<boolean>(false);

  // Chord confirmation state (stringIndex values confirmed by user tap or full mic chord)
  const [confirmedChordStrings, setConfirmedChordStrings] = useState<number[]>([]);
  const [isChordComplete, setIsChordComplete] = useState<boolean>(false);

  // Completed exercise IDs in session
  const [completedExerciseIds, setCompletedExerciseIds] = useState<string[]>([]);

  // Feedback state
  const [feedback, setFeedback] = useState<{
    kind: 'ok' | 'wrong' | 'info';
    text: string;
  } | null>(null);
  const [wrongCoord, setWrongCoord] = useState<{ stringIndex: number; fret: number } | null>(
    null
  );
  const [pluckedCoord, setPluckedCoord] = useState<{
    stringIndex: number;
    fret: number;
  } | null>(null);

  // Demo playback state
  const [isPlayingDemo, setIsPlayingDemo] = useState<boolean>(false);
  const demoTimersRef = useRef<number[]>([]);

  // Optional beat pulse for timing verification (80 BPM)
  const [beatSyncOn, setBeatSyncOn] = useState<boolean>(false);
  const [beatActive, setBeatActive] = useState<boolean>(false);
  const lastBeatAtRef = useRef<number>(0);

  // Live microphone pitch / chord detection state
  const [micOn, setMicOn] = useState<boolean>(false);
  const [micHint, setMicHint] = useState<string | null>(null);
  const micCtxRef = useRef<{
    stream: MediaStream;
    audioCtx: AudioContext;
    analyser: AnalyserNode;
    source: MediaStreamAudioSourceNode;
  } | null>(null);
  const micTimerRef = useRef<number | null>(null);
  const steadyMatchFramesRef = useRef<number>(0);
  const lastAdvanceAtRef = useRef<number>(0);

  const selectedScale: GuitarSequenceExercise =
    GUITAR_SCALE_EXERCISES[scaleIndex] || GUITAR_SCALE_EXERCISES[0];
  const selectedChord: GuitarChordExercise =
    GUITAR_CHORD_EXERCISES[chordIndex] || GUITAR_CHORD_EXERCISES[0];
  const selectedFinger: GuitarSequenceExercise =
    GUITAR_FINGER_EXERCISES[fingerIndex] || GUITAR_FINGER_EXERCISES[0];

  const activeSeqExercise: GuitarSequenceExercise =
    category === 'scales' ? selectedScale : selectedFinger;

  const activeChordPositions = useMemo(
    () => getActiveChordPositions(selectedChord),
    [selectedChord]
  );

  const stopDemo = useCallback(() => {
    for (const id of demoTimersRef.current) {
      window.clearTimeout(id);
    }
    demoTimersRef.current = [];
    setIsPlayingDemo(false);
    setPluckedCoord(null);
  }, []);

  const stopMic = useCallback(() => {
    if (micTimerRef.current !== null) {
      window.clearInterval(micTimerRef.current);
      micTimerRef.current = null;
    }
    if (micCtxRef.current) {
      micCtxRef.current.source.disconnect();
      micCtxRef.current.stream.getTracks().forEach((t) => t.stop());
      micCtxRef.current = null;
    }
    steadyMatchFramesRef.current = 0;
    setMicOn(false);
    setMicHint(null);
  }, []);

  useEffect(() => {
    return () => {
      stopDemo();
      stopMic();
    };
  }, [stopDemo, stopMic]);

  // Reset exercise progress cleanly when category or exercise changes
  const resetCurrentExercise = useCallback(() => {
    stopDemo();
    setCurrentStepIdx(0);
    setIsSequenceComplete(false);
    setConfirmedChordStrings([]);
    setIsChordComplete(false);
    setFeedback(null);
    setWrongCoord(null);
    steadyMatchFramesRef.current = 0;
  }, [stopDemo]);

  useEffect(() => {
    resetCurrentExercise();
  }, [category, scaleIndex, chordIndex, fingerIndex, resetCurrentExercise]);

  // Beat pulse loop (80 BPM = 750ms) when beatSyncOn
  useEffect(() => {
    if (!beatSyncOn) {
      setBeatActive(false);
      lastBeatAtRef.current = 0;
      return;
    }
    const intervalMs = 750;
    const fireClick = () => {
      lastBeatAtRef.current = performance.now();
      setBeatActive(true);
      try {
        const ctx = VibexAudioEngine.getInstance().getAudioContext();
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(880, ctx.currentTime);
        g.gain.setValueAtTime(0.08, ctx.currentTime);
        g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.045);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.05);
      } catch {
        // ignore audio context errors in restricted environments
      }
      window.setTimeout(() => setBeatActive(false), 120);
    };
    fireClick();
    const tid = window.setInterval(fireClick, intervalMs);
    return () => window.clearInterval(tid);
  }, [beatSyncOn]);

  const markExerciseDone = useCallback((id: string) => {
    setCompletedExerciseIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  // Strum a full guitar chord accurately using Karplus-Strong guitar audio
  const strumChordAudio = useCallback((chord: GuitarChordExercise) => {
    const engine = GuitarFretboardAudioEngine.getInstance();
    const positions = getActiveChordPositions(chord);
    positions.forEach((pos, idx) => {
      const tid = window.setTimeout(() => {
        engine.playGuitarPluck(pos.frequency, 1500, pos.stringIndex);
        setPluckedCoord({ stringIndex: pos.stringIndex, fret: pos.fret });
        window.setTimeout(() => {
          setPluckedCoord((prev) =>
            prev && prev.stringIndex === pos.stringIndex && prev.fret === pos.fret
              ? null
              : prev
          );
        }, 320);
      }, idx * 55);
      demoTimersRef.current.push(tid);
    });
  }, []);

  // Advance sequence step safely
  const advanceSequenceStep = useCallback(
    (sourceLabel: string, detectedTiming?: 'on_time' | 'early' | 'late') => {
      const steps = activeSeqExercise.steps;
      const step = steps[currentStepIdx];
      if (!step) return;

      const timingTag =
        beatSyncOn && detectedTiming === 'on_time'
          ? ' · On Beat'
          : beatSyncOn && detectedTiming
          ? ` · ${detectedTiming === 'early' ? 'Slightly Early' : 'Slightly Late'}`
          : '';

      if (currentStepIdx >= steps.length - 1) {
        setIsSequenceComplete(true);
        markExerciseDone(activeSeqExercise.id);
        setFeedback({
          kind: 'ok',
          text: `${step.noteName} ✓ Completed!${timingTag}`,
        });
      } else {
        setCurrentStepIdx((i) => Math.min(steps.length - 1, i + 1));
        setFeedback({
          kind: 'ok',
          text: `${step.noteName} ✓ (${sourceLabel}${timingTag})`,
        });
      }
      steadyMatchFramesRef.current = 0;
    },
    [activeSeqExercise, beatSyncOn, currentStepIdx, markExerciseDone]
  );

  // Refs so live mic loop reads latest targets without restarting the AudioContext
  const latestStateRef = useRef({
    category,
    activeSeqExercise,
    currentStepIdx,
    isSequenceComplete,
    selectedChord,
    isChordComplete,
    beatSyncOn,
  });
  latestStateRef.current = {
    category,
    activeSeqExercise,
    currentStepIdx,
    isSequenceComplete,
    selectedChord,
    isChordComplete,
    beatSyncOn,
  };

  // Start/Stop real microphone pitch & chord detection loop
  const toggleMic = useCallback(async () => {
    if (micOn) {
      stopMic();
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setFeedback({
        kind: 'wrong',
        text: 'Microphone unavailable in this browser — tap frets directly to practice.',
      });
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: false,
          autoGainControl: false,
          noiseSuppression: false,
        },
      });
      const audioCtx = VibexAudioEngine.getInstance().getAudioContext();
      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 8192;
      analyser.smoothingTimeConstant = 0.72;
      source.connect(analyser);

      micCtxRef.current = { stream, audioCtx, analyser, source };
      setMicOn(true);
      setMicHint('Listening...');
      steadyMatchFramesRef.current = 0;

      const fullTimeBuf = new Float32Array(analyser.fftSize);
      const yinSlice = fullTimeBuf.subarray(0, 2048);
      const freqDbBuf = new Float32Array(analyser.frequencyBinCount);
      const linearBins = new Float32Array(analyser.frequencyBinCount);

      micTimerRef.current = window.setInterval(() => {
        const now = performance.now();
        if (now - lastAdvanceAtRef.current < 380) return;

        const state = latestStateRef.current;
        if (state.category === 'chords') {
          if (state.isChordComplete) return;
          analyser.getFloatFrequencyData(freqDbBuf);
          for (let i = 0; i < freqDbBuf.length; i++) {
            linearBins[i] = Math.pow(10, freqDbBuf[i] / 20);
          }
          const chordEval = evaluateDetectedChordFromBins(
            linearBins,
            audioCtx.sampleRate,
            state.selectedChord
          );
          if (chordEval.detectedChord) {
            setMicHint(
              `${chordEval.detectedChord} (${Math.round(chordEval.confidence * 100)}%)`
            );
          }
          if (chordEval.matched) {
            steadyMatchFramesRef.current += 1;
            if (steadyMatchFramesRef.current >= 2) {
              lastAdvanceAtRef.current = now;
              setConfirmedChordStrings(
                getActiveChordPositions(state.selectedChord).map((p) => p.stringIndex)
              );
              setIsChordComplete(true);
              markExerciseDone(state.selectedChord.id);
              strumChordAudio(state.selectedChord);
              setFeedback({
                kind: 'ok',
                text: `${state.selectedChord.name} detected & verified! ✓`,
              });
              steadyMatchFramesRef.current = 0;
            }
          } else {
            steadyMatchFramesRef.current = 0;
          }
          return;
        }

        // Single-note mode: Scales or Finger Exercises
        if (state.isSequenceComplete) return;
        const expected = state.activeSeqExercise.steps[state.currentStepIdx];
        if (!expected) return;

        analyser.getFloatTimeDomainData(fullTimeBuf);
        const rms = computeRmsAmplitude(yinSlice);
        const yin = VibexAudioEngine.getInstance().detectPitchYIN(
          yinSlice,
          audioCtx.sampleRate,
          0.14
        );
        const evalRes = evaluateDetectedPitchForStep(
          yin.frequency,
          yin.clarity,
          rms,
          expected
        );

        if (evalRes.detectedNote && rms >= 0.015) {
          setMicHint(`Heard: ${evalRes.detectedNote}`);
        }

        if (evalRes.matched) {
          steadyMatchFramesRef.current += 1;
          if (steadyMatchFramesRef.current >= 2) {
            lastAdvanceAtRef.current = now;
            const timing = state.beatSyncOn
              ? evaluateBeatTiming(now, lastBeatAtRef.current, 750)
              : undefined;
            advanceSequenceStep('Mic', timing);
          }
        } else {
          steadyMatchFramesRef.current = 0;
          if (evalRes.detectedNote && rms >= 0.025 && yin.clarity >= 0.84) {
            setFeedback({
              kind: 'wrong',
              text: `Heard ${evalRes.detectedNote} — play ${expected.noteName}`,
            });
          }
        }
      }, 65);
    } catch {
      setFeedback({
        kind: 'wrong',
        text: 'Microphone access denied — tap frets directly to play.',
      });
      setMicOn(false);
    }
  }, [advanceSequenceStep, markExerciseDone, micOn, stopMic, strumChordAudio]);

  // Play guided demo audio
  const handlePlayDemo = () => {
    if (isPlayingDemo) {
      stopDemo();
      return;
    }
    if (category === 'chords') {
      strumChordAudio(selectedChord);
      return;
    }
    const engine = GuitarFretboardAudioEngine.getInstance();
    const steps = activeSeqExercise.steps;
    setIsPlayingDemo(true);
    steps.forEach((step, idx) => {
      const tid = window.setTimeout(() => {
        engine.playGuitarPluck(step.frequency, 950, step.stringIndex);
        setPluckedCoord({ stringIndex: step.stringIndex, fret: step.fret });
        if (idx === steps.length - 1) {
          const endTid = window.setTimeout(() => {
            setIsPlayingDemo(false);
            setPluckedCoord(null);
          }, 650);
          demoTimersRef.current.push(endTid);
        }
      }, idx * 460);
      demoTimersRef.current.push(tid);
    });
  };

  const handleHearCurrent = () => {
    const engine = GuitarFretboardAudioEngine.getInstance();
    if (category === 'chords') {
      strumChordAudio(selectedChord);
      return;
    }
    const step = activeSeqExercise.steps[currentStepIdx];
    if (!step) return;
    engine.playGuitarPluck(step.frequency, 1200, step.stringIndex);
    setPluckedCoord({ stringIndex: step.stringIndex, fret: step.fret });
    window.setTimeout(() => setPluckedCoord(null), 350);
  };

  // Fretboard tap handler with strict validation (wrong positions never advance)
  const handleFretTap = (stringIndex: number, fret: number) => {
    const info = getFretPosition(
      stringIndex,
      fret,
      category === 'chords' ? 'sharp' : activeSeqExercise.spellingMode
    );
    GuitarFretboardAudioEngine.getInstance().playGuitarPluck(
      info.frequency,
      1250,
      stringIndex
    );
    setPluckedCoord({ stringIndex, fret });
    window.setTimeout(() => {
      setPluckedCoord((prev) =>
        prev && prev.stringIndex === stringIndex && prev.fret === fret ? null : prev
      );
    }, 320);

    if (category === 'chords') {
      if (isChordComplete) return;
      const requiredFret = selectedChord.frets[stringIndex];
      if (requiredFret < 0 || requiredFret !== fret) {
        setWrongCoord({ stringIndex, fret });
        window.setTimeout(() => setWrongCoord(null), 420);
        setFeedback({
          kind: 'wrong',
          text:
            requiredFret < 0
              ? `String ${info.stringNumber} is muted (✕) in ${selectedChord.shortLabel}`
              : `Try String ${info.stringNumber} at Fret ${requiredFret}`,
        });
        return;
      }

      const nextConfirmed = confirmedChordStrings.includes(stringIndex)
        ? confirmedChordStrings
        : [...confirmedChordStrings, stringIndex];
      setConfirmedChordStrings(nextConfirmed);
      const allActive = activeChordPositions.map((p) => p.stringIndex);
      if (allActive.every((s) => nextConfirmed.includes(s))) {
        setIsChordComplete(true);
        markExerciseDone(selectedChord.id);
        setFeedback({
          kind: 'ok',
          text: `${selectedChord.name} Completed ✓`,
        });
        strumChordAudio(selectedChord);
      } else {
        setFeedback({
          kind: 'ok',
          text: `${info.displayNote} ✓ (${nextConfirmed.length}/${allActive.length} strings)`,
        });
      }
      return;
    }

    // Scales or Finger Exercises
    if (isSequenceComplete) return;
    const expected = activeSeqExercise.steps[currentStepIdx];
    if (!expected) return;

    if (stringIndex === expected.stringIndex && fret === expected.fret) {
      const timing = beatSyncOn
        ? evaluateBeatTiming(performance.now(), lastBeatAtRef.current, 750)
        : undefined;
      advanceSequenceStep(`S${info.stringNumber} F${fret}`, timing);
    } else {
      setWrongCoord({ stringIndex, fret });
      window.setTimeout(() => setWrongCoord(null), 420);
      setFeedback({
        kind: 'wrong',
        text: `Tapped ${info.displayNote} (S${info.stringNumber} F${fret}) — play ${expected.noteName} (S${6 - expected.stringIndex} F${expected.fret})`,
      });
    }
  };

  // Current & Next display data
  const currentStep = activeSeqExercise.steps[currentStepIdx];
  const nextStep =
    !isSequenceComplete && currentStepIdx + 1 < activeSeqExercise.steps.length
      ? activeSeqExercise.steps[currentStepIdx + 1]
      : null;
  const nextChord =
    GUITAR_CHORD_EXERCISES[(chordIndex + 1) % GUITAR_CHORD_EXERCISES.length];

  const selectedExerciseName =
    category === 'chords' ? selectedChord.name : activeSeqExercise.name;
  const isExerciseComplete =
    category === 'chords' ? isChordComplete : isSequenceComplete;
  const currentCompletedFlag = isExerciseComplete;

  return (
    <section
      data-testid="minimal-guitar-practice"
      className="w-full max-w-5xl mx-auto flex flex-col gap-3.5 text-white animate-in fade-in duration-200"
    >
      {/* 1. EXACTLY THREE PRIMARY PRACTICE CATEGORIES */}
      <div
        role="tablist"
        aria-label="Guitar practice categories"
        className="flex items-center justify-center sm:justify-start gap-2 flex-wrap"
      >
        {CATEGORY_META.map((cat) => {
          const active = category === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={active}
              data-testid={`guitar-category-${cat.id}`}
              onClick={() => setCategory(cat.id)}
              className="px-4 py-2 rounded-full text-xs sm:text-sm font-black transition-all cursor-pointer"
              style={
                active
                  ? {
                      background: '#F4607B',
                      color: '#FFFFFF',
                      boxShadow: '0 6px 18px rgba(244, 96, 123, 0.45)',
                    }
                  : {
                      background: 'rgba(255, 255, 255, 0.16)',
                      color: '#FFFFFF',
                      border: '1px solid rgba(255, 255, 255, 0.25)',
                    }
              }
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Exercise Picker Pills for Selected Category */}
      <div className="flex items-center gap-1.5 flex-wrap">
        {category === 'scales' &&
          GUITAR_SCALE_EXERCISES.map((ex, idx) => {
            const active = scaleIndex === idx;
            const done = completedExerciseIds.includes(ex.id);
            return (
              <button
                key={ex.id}
                type="button"
                data-testid={`guitar-exercise-${ex.id}`}
                onClick={() => setScaleIndex(idx)}
                className="px-3 py-1.5 rounded-full text-xs font-extrabold transition-all cursor-pointer flex items-center gap-1.5"
                style={
                  active
                    ? { background: '#FFF9FD', color: '#2D2654' }
                    : {
                        background: 'rgba(28, 19, 64, 0.55)',
                        color: 'rgba(255,255,255,0.88)',
                        border: '1px solid rgba(255,255,255,0.18)',
                      }
                }
              >
                <span>{ex.name}</span>
                {done && <CheckCircle2 className="w-3.5 h-3.5 text-[#2E8540]" />}
              </button>
            );
          })}

        {category === 'chords' &&
          GUITAR_CHORD_EXERCISES.map((ex, idx) => {
            const active = chordIndex === idx;
            const done = completedExerciseIds.includes(ex.id);
            return (
              <button
                key={ex.id}
                type="button"
                data-testid={`guitar-exercise-${ex.id}`}
                onClick={() => setChordIndex(idx)}
                className="px-3.5 py-1.5 rounded-full text-xs font-extrabold transition-all cursor-pointer flex items-center gap-1.5"
                style={
                  active
                    ? { background: '#FFF9FD', color: '#2D2654' }
                    : {
                        background: 'rgba(28, 19, 64, 0.55)',
                        color: 'rgba(255,255,255,0.88)',
                        border: '1px solid rgba(255,255,255,0.18)',
                      }
                }
              >
                <span>{ex.name}</span>
                {done && <CheckCircle2 className="w-3.5 h-3.5 text-[#2E8540]" />}
              </button>
            );
          })}

        {category === 'fingers' &&
          GUITAR_FINGER_EXERCISES.map((ex, idx) => {
            const active = fingerIndex === idx;
            const done = completedExerciseIds.includes(ex.id);
            return (
              <button
                key={ex.id}
                type="button"
                data-testid={`guitar-exercise-${ex.id}`}
                onClick={() => setFingerIndex(idx)}
                className="px-3 py-1.5 rounded-full text-xs font-extrabold transition-all cursor-pointer flex items-center gap-1.5"
                style={
                  active
                    ? { background: '#FFF9FD', color: '#2D2654' }
                    : {
                        background: 'rgba(28, 19, 64, 0.55)',
                        color: 'rgba(255,255,255,0.88)',
                        border: '1px solid rgba(255,255,255,0.18)',
                      }
                }
              >
                <span>{ex.name}</span>
                {done && <CheckCircle2 className="w-3.5 h-3.5 text-[#2E8540]" />}
              </button>
            );
          })}
      </div>

      {/* 2. FOCUSED STATUS BAR: Selected Name | Current Note | Next Note | Completion */}
      <div
        className="rounded-2xl px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
        style={{
          background: 'rgba(255, 249, 253, 0.96)',
          color: '#2D2654',
          boxShadow: '0 10px 26px rgba(24, 15, 62, 0.28)',
        }}
      >
        <div className="flex items-center gap-2.5 flex-wrap">
          <h2
            data-testid="guitar-selected-exercise-name"
            className="text-base sm:text-lg font-black text-[#2D2654] tracking-tight"
          >
            {selectedExerciseName}
          </h2>
          <span
            data-testid="guitar-completion-indicator"
            className={`px-2.5 py-0.5 rounded-full text-[11px] font-black ${
              currentCompletedFlag
                ? 'bg-[#78C681] text-[#17281C]'
                : 'bg-[#EFEAF9] text-[#4B3F84]'
            }`}
          >
            {currentCompletedFlag
              ? 'Completed ✓'
              : category === 'chords'
              ? `${confirmedChordStrings.length} / ${activeChordPositions.length}`
              : `${currentStepIdx + 1} / ${activeSeqExercise.steps.length}`}
          </span>
        </div>

        {/* Current Note + Next Note Indicators */}
        <div className="flex items-center gap-2 flex-wrap text-xs font-extrabold">
          <span
            data-testid="guitar-current-target"
            className="px-3 py-1 rounded-full bg-[#F4607B] text-white shadow-sm"
          >
            {category === 'chords'
              ? `Play: ${selectedChord.shortLabel}`
              : currentStep
              ? `Now: ${currentStep.noteName} · S${6 - currentStep.stringIndex} F${currentStep.fret}${
                  currentStep.finger === 0 ? ' (Open)' : ` · Finger ${currentStep.finger}`
                }`
              : 'Done'}
          </span>

          <span
            data-testid="guitar-next-target"
            className="px-3 py-1 rounded-full bg-[#5A9AD6]/15 text-[#225C99] border border-[#5A9AD6]/40"
          >
            {category === 'chords'
              ? `Next: ${nextChord.shortLabel}`
              : nextStep
              ? `Next: ${nextStep.noteName} (S${6 - nextStep.stringIndex} F${nextStep.fret})`
              : 'Final Note'}
          </span>
        </div>
      </div>

      {/* 3. LARGE INTERACTIVE GUITAR FRETBOARD (Main Focus) */}
      <div
        data-testid="minimal-guitar-fretboard"
        className="w-full rounded-[24px] p-3 sm:p-4 flex flex-col gap-3 select-none"
        style={{
          background: 'linear-gradient(165deg, #271E54 0%, #19123B 100%)',
          border: '1.5px solid rgba(255, 255, 255, 0.22)',
          boxShadow: '0 16px 38px rgba(20, 12, 54, 0.42)',
        }}
      >
        <div className="w-full overflow-x-auto rounded-2xl border-2 border-[#4B3123] bg-gradient-to-b from-[#3E2417] via-[#2F1A11] to-[#23120B] shadow-inner">
          <div style={{ minWidth: '640px' }} className="p-2 sm:p-3">
            {/* Fret Numbers */}
            <div
              className="grid items-center mb-1.5 text-[10px] font-black text-amber-100/85 text-center"
              style={{
                gridTemplateColumns: `78px repeat(${FRETS_0_TO_12.length}, minmax(0, 1fr))`,
              }}
            >
              <div className="sticky left-0 z-20 bg-[#2C180F]/95 py-1 rounded-l-lg border-r border-amber-200/20 text-amber-200">
                Tuning
              </div>
              {FRETS_0_TO_12.map((fret) => {
                const isSingle = INLAY_SINGLE.has(fret);
                const isOctave = fret === 12;
                return (
                  <div
                    key={`fret-num-${fret}`}
                    className="py-1 flex flex-col items-center justify-center gap-0.5"
                  >
                    <span
                      className={
                        isOctave
                          ? 'px-1.5 py-0.5 rounded bg-[#F6D781]/25 text-[#F6D781]'
                          : fret === 0
                          ? 'text-[#F99E85]'
                          : ''
                      }
                    >
                      {fret === 0 ? 'Open' : fret}
                    </span>
                    {(isSingle || isOctave) && (
                      <span
                        aria-hidden="true"
                        className={`inline-flex items-center gap-0.5 ${
                          isOctave ? 'text-[#F6D781]' : 'text-amber-100/75'
                        }`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-current" />
                        {isOctave && <span className="w-1.5 h-1.5 rounded-full bg-current" />}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Six Strings: 1st (e) Top -> 6th (E) Bottom */}
            <div className="flex flex-col">
              {DISPLAY_STRINGS.map((stringIdx) => {
                const str = GUITAR_STRINGS_STANDARD[stringIdx];
                const chordTargetFret =
                  category === 'chords' ? selectedChord.frets[stringIdx] : null;
                const chordFinger =
                  category === 'chords' ? selectedChord.fingers[stringIdx] : null;
                const isMutedChordString =
                  category === 'chords' && chordTargetFret === -1;

                return (
                  <div
                    key={str.stringNumber}
                    data-guitar-string={str.stringNumber}
                    className="grid items-center h-12 sm:h-13 relative"
                    style={{
                      gridTemplateColumns: `78px repeat(${FRETS_0_TO_12.length}, minmax(0, 1fr))`,
                    }}
                  >
                    {/* Sticky Tuning Label + Chord Mute/Open Indicator */}
                    <div className="sticky left-0 z-20 h-full flex items-center justify-between px-2 bg-[#2B170E]/95 border-r border-amber-200/25">
                      <span className="text-[10px] font-bold text-amber-200/80">
                        {str.stringNumber}
                        {str.stringNumber === 1
                          ? 'st'
                          : str.stringNumber === 2
                          ? 'nd'
                          : str.stringNumber === 3
                          ? 'rd'
                          : 'th'}
                      </span>
                      <div className="flex items-center gap-1">
                        <span className="w-6 h-6 rounded-full bg-white/15 text-amber-100 text-xs font-black flex items-center justify-center">
                          {str.shortLabel}
                        </span>
                        {isMutedChordString && (
                          <span
                            data-chord-muted={str.stringNumber}
                            aria-label="Muted string"
                            className="text-xs font-black text-[#F4607B]"
                          >
                            ✕
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Frets 0..12 */}
                    {FRETS_0_TO_12.map((fret) => {
                      const info = getFretPosition(
                        stringIdx,
                        fret,
                        category === 'chords' ? 'sharp' : activeSeqExercise.spellingMode
                      );

                      // Evaluate marker role on this cell
                      const isPlucked =
                        pluckedCoord?.stringIndex === stringIdx &&
                        pluckedCoord?.fret === fret;
                      const isWrong =
                        wrongCoord?.stringIndex === stringIdx &&
                        wrongCoord?.fret === fret;

                      let badgeText = info.displayNote;
                      let fingerBadge: string | null = null;
                      let markerStyle: string | null = null;

                      if (category === 'chords') {
                        const isChordTarget = chordTargetFret === fret;
                        const isConfirmed =
                          isChordTarget && confirmedChordStrings.includes(stringIdx);

                        if (isChordTarget) {
                          badgeText = info.displayNote;
                          fingerBadge =
                            chordFinger === 0
                              ? 'O'
                              : chordFinger && chordFinger > 0
                              ? `F${chordFinger}`
                              : null;
                          markerStyle = isConfirmed
                            ? 'bg-[#78C681] text-[#17281C] ring-2 ring-white shadow-lg scale-105'
                            : 'bg-[#F4607B] text-white ring-2 ring-white shadow-lg';
                        }
                      } else {
                        const isCurrent =
                          !isSequenceComplete &&
                          currentStep?.stringIndex === stringIdx &&
                          currentStep?.fret === fret;
                        const isNext =
                          nextStep?.stringIndex === stringIdx &&
                          nextStep?.fret === fret;
                        const playedIndex = activeSeqExercise.steps.findIndex(
                          (st, idx) =>
                            (isSequenceComplete || idx < currentStepIdx) &&
                            st.stringIndex === stringIdx &&
                            st.fret === fret
                        );
                        const patternMatch = activeSeqExercise.steps.find(
                          (st) => st.stringIndex === stringIdx && st.fret === fret
                        );

                        if (isCurrent) {
                          badgeText = currentStep.noteName;
                          fingerBadge =
                            currentStep.finger === 0 ? 'O' : `F${currentStep.finger}`;
                          markerStyle =
                            'bg-[#F4607B] text-white ring-2 ring-white shadow-xl scale-110';
                        } else if (isNext) {
                          badgeText = nextStep!.noteName;
                          fingerBadge =
                            nextStep!.finger === 0 ? 'O' : `F${nextStep!.finger}`;
                          markerStyle =
                            'bg-[#5A9AD6] text-white ring-2 ring-white/80 shadow-md';
                        } else if (playedIndex !== -1) {
                          markerStyle =
                            'bg-[#78C681] text-[#17281C] ring-1 ring-white/80 shadow';
                        } else if (patternMatch) {
                          fingerBadge =
                            patternMatch.finger === 0 ? 'O' : `F${patternMatch.finger}`;
                          markerStyle =
                            'bg-white/20 text-amber-100 border border-amber-200/55';
                        }
                      }

                      if (isWrong) {
                        markerStyle =
                          'bg-[#D83E5C] text-white ring-2 ring-[#FFE5EA] scale-110';
                      } else if (isPlucked && !markerStyle) {
                        markerStyle = 'bg-[#F6D781] text-[#2D2654] scale-105';
                      }

                      return (
                        <button
                          key={`cell-${stringIdx}-${fret}`}
                          type="button"
                          data-guitar-cell={`${stringIdx}-${fret}`}
                          aria-label={`String ${str.stringNumber} ${str.shortLabel}, Fret ${fret}, ${info.displayNote}`}
                          onClick={() => handleFretTap(stringIdx, fret)}
                          className={`relative h-full flex items-center justify-center cursor-pointer group transition-colors ${
                            fret === 0
                              ? 'border-r-[5px] border-[#F5E7CC] bg-black/25'
                              : fret === 12
                              ? 'border-r-2 border-[#F6D781]/75 bg-[#F6D781]/5 hover:bg-white/10'
                              : 'border-r-2 border-[#C8B296]/55 hover:bg-white/10'
                          }`}
                        >
                          {/* Metallic String Wire */}
                          <span
                            aria-hidden="true"
                            className="absolute inset-x-0 pointer-events-none"
                            style={{
                              height: `${str.gaugePx}px`,
                              background: isPlucked
                                ? '#F6D781'
                                : 'linear-gradient(90deg, #C7B293, #F5E6CD, #B89D7A)',
                            }}
                          />

                          {/* Note + Finger Indicator Pill */}
                          <span
                            className={`relative z-10 min-w-[30px] h-[30px] px-1 rounded-full flex items-center justify-center text-[10px] font-black transition-all ${
                              markerStyle
                                ? markerStyle
                                : 'opacity-0 group-hover:opacity-100 bg-white/85 text-[#2D2654]'
                            }`}
                          >
                            <span>{badgeText}</span>
                            {fingerBadge && (
                              <span className="ml-0.5 px-1 rounded-full bg-black/35 text-[8px] font-black text-[#F6D781]">
                                {fingerBadge}
                              </span>
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* 4. COMPACT AUDIO, MIC & FEEDBACK CONTROLS */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              data-testid="guitar-play-demo"
              onClick={handlePlayDemo}
              className="px-3.5 py-2 rounded-full text-xs font-black text-white flex items-center gap-1.5 cursor-pointer shadow"
              style={{
                background: isPlayingDemo ? '#594EAD' : '#F4607B',
              }}
            >
              {isPlayingDemo ? (
                <>
                  <Square className="w-3.5 h-3.5 fill-white" />
                  <span>Stop</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-white" />
                  <span>{category === 'chords' ? 'Play Chord' : 'Play Pattern'}</span>
                </>
              )}
            </button>

            <button
              type="button"
              data-testid="guitar-hear-note"
              onClick={handleHearCurrent}
              className="px-3.5 py-2 rounded-full text-xs font-black bg-white/15 hover:bg-white/25 text-white flex items-center gap-1.5 cursor-pointer border border-white/20"
            >
              <Volume2 className="w-3.5 h-3.5 text-[#F6D781]" />
              <span>{category === 'chords' ? 'Hear Strum' : 'Hear Note'}</span>
            </button>

            <button
              type="button"
              data-testid="guitar-mic-toggle"
              onClick={() => void toggleMic()}
              className="px-3.5 py-2 rounded-full text-xs font-black flex items-center gap-1.5 cursor-pointer transition-colors"
              style={
                micOn
                  ? { background: '#78C681', color: '#17281C' }
                  : {
                      background: 'rgba(255,255,255,0.15)',
                      color: '#FFFFFF',
                      border: '1px solid rgba(255,255,255,0.2)',
                    }
              }
            >
              {micOn ? <Mic className="w-3.5 h-3.5" /> : <MicOff className="w-3.5 h-3.5" />}
              <span>{micOn ? 'Mic: ON' : 'Mic Input'}</span>
            </button>

            <button
              type="button"
              data-testid="guitar-beat-sync"
              onClick={() => setBeatSyncOn((b) => !b)}
              className={`px-3 py-2 rounded-full text-xs font-black cursor-pointer border transition-all ${
                beatSyncOn
                  ? 'bg-[#F6D781] text-[#2D2654] border-[#F6D781]'
                  : 'bg-white/10 text-white/80 border-white/20'
              }`}
            >
              <span className="inline-flex items-center gap-1.5">
                <span
                  className={`w-2 h-2 rounded-full ${
                    beatActive ? 'bg-[#F4607B] scale-125' : 'bg-current opacity-60'
                  }`}
                />
                <span>80 BPM</span>
              </span>
            </button>

            <button
              type="button"
              data-testid="guitar-reset-exercise"
              onClick={resetCurrentExercise}
              aria-label="Reset exercise"
              className="p-2 rounded-full bg-white/12 hover:bg-white/22 text-white cursor-pointer border border-white/15"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Simple inline feedback indicator */}
          <div className="flex items-center gap-2 text-xs font-extrabold">
            {micOn && micHint && (
              <span className="px-2.5 py-1 rounded-full bg-white/10 text-[#F6D781]">
                {micHint}
              </span>
            )}
            {feedback && (
              <span
                data-testid="guitar-feedback-badge"
                className="px-3 py-1 rounded-full"
                style={
                  feedback.kind === 'ok'
                    ? { background: 'rgba(120, 198, 129, 0.25)', color: '#DDF7E0' }
                    : feedback.kind === 'wrong'
                    ? { background: 'rgba(244, 96, 123, 0.28)', color: '#FFE0E7' }
                    : { background: 'rgba(255, 255, 255, 0.14)', color: '#FFFFFF' }
                }
              >
                {feedback.text}
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
