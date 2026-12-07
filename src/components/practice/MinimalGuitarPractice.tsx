/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Interactive Guitar Practice — Glowing Step-by-Step Fretboard Guidance
 *
 * Strictly Guitar-only Practice workspace featuring:
 *  1. Exactly 3 primary categories: Scale Exercises, Chord Exercises, Finger Exercises
 *  2. One compact "Select Exercise" dropdown (replaces crowded pill chips)
 *  3. Animated travelling coral glow for Current Note, cyan glow + SVG beam for Next Note,
 *     subdued green markers for Completed Notes, red flash for incorrect taps
 *  4. Compact NOW / NEXT / STEP X OF Y indicators directly above the fretboard
 *  5. Chord construction finger-placement sequence -> Strum Full Chord mode
 *  6. Verified microphone detection + clearly distinguished Demo Step fallback
 */

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronDown,
  Mic,
  MicOff,
  Play,
  RotateCcw,
  SkipForward,
  Square,
  Volume2,
} from 'lucide-react';
import {
  getFretPosition,
  GUITAR_STRINGS_STANDARD,
} from '../../data/guitarFretboardMasteryCurriculum';
import {
  getActiveChordPositions,
  getChordConstructionSteps,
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
// Display top-to-bottom: 1st High e (index 5) -> 6th Low E (index 0)
const DISPLAY_STRINGS = [5, 4, 3, 2, 1, 0] as const;

const CATEGORY_META: Array<{ id: GuitarPracticeCategory; label: string }> = [
  { id: 'scales', label: 'Scale Exercises' },
  { id: 'chords', label: 'Chord Exercises' },
  { id: 'fingers', label: 'Finger Exercises' },
];

function coordCenterPercent(stringIndex: number, fret: number): { x: number; y: number } {
  const rowIndex = 5 - stringIndex;
  return {
    x: ((fret + 0.5) / 13) * 100,
    y: ((rowIndex + 0.5) / 6) * 100,
  };
}

export const MinimalGuitarPractice: React.FC = () => {
  const [category, setCategory] = useState<GuitarPracticeCategory>('scales');
  const [scaleIndex, setScaleIndex] = useState<number>(0);
  const [chordIndex, setChordIndex] = useState<number>(0);
  const [fingerIndex, setFingerIndex] = useState<number>(0);

  // Single compact "Select Exercise" dropdown open state
  const [dropdownOpen, setDropdownOpen] = useState<boolean>(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  // Scale & Finger sequence progression
  const [currentStepIdx, setCurrentStepIdx] = useState<number>(0);
  const [isSequenceComplete, setIsSequenceComplete] = useState<boolean>(false);
  const [verifiedCompletionMap, setVerifiedCompletionMap] = useState<Record<string, boolean>>({});
  const [justCompletedKey, setJustCompletedKey] = useState<string | null>(null);

  // Chord construction -> Strum state
  const [chordPlacedStrings, setChordPlacedStrings] = useState<number[]>([]);
  const [isChordReadyToStrum, setIsChordReadyToStrum] = useState<boolean>(false);
  const [isChordComplete, setIsChordComplete] = useState<boolean>(false);

  // Inline feedback & wrong/pluck highlight
  const [feedback, setFeedback] = useState<{
    kind: 'ok' | 'wrong' | 'demo' | 'info';
    text: string;
  } | null>(null);
  const [wrongCoord, setWrongCoord] = useState<{ stringIndex: number; fret: number } | null>(null);
  const [pluckedCoord, setPluckedCoord] = useState<{ stringIndex: number; fret: number } | null>(null);

  // Audio playback & optional beat pulse
  const [isPlayingDemo, setIsPlayingDemo] = useState<boolean>(false);
  const demoTimersRef = useRef<number[]>([]);
  const [beatSyncOn, setBeatSyncOn] = useState<boolean>(false);
  const [beatActive, setBeatActive] = useState<boolean>(false);
  const lastBeatAtRef = useRef<number>(0);

  // Live Microphone detection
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
  const chordConstructionSteps = useMemo(
    () => getChordConstructionSteps(selectedChord),
    [selectedChord]
  );

  // Dropdown options list for current category
  const dropdownOptions = useMemo(() => {
    if (category === 'scales') {
      return GUITAR_SCALE_EXERCISES.map((ex, idx) => ({ id: ex.id, name: ex.name, idx }));
    }
    if (category === 'chords') {
      return GUITAR_CHORD_EXERCISES.map((ex, idx) => ({ id: ex.id, name: ex.name, idx }));
    }
    return GUITAR_FINGER_EXERCISES.map((ex, idx) => ({ id: ex.id, name: ex.name, idx }));
  }, [category]);

  const activeOptionIndex =
    category === 'scales' ? scaleIndex : category === 'chords' ? chordIndex : fingerIndex;

  // Close dropdown on outside click or Escape
  useEffect(() => {
    if (!dropdownOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDropdownOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [dropdownOpen]);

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

  const resetCurrentExercise = useCallback(() => {
    stopDemo();
    setCurrentStepIdx(0);
    setIsSequenceComplete(false);
    setChordPlacedStrings([]);
    setIsChordReadyToStrum(chordConstructionSteps.length === 0);
    setIsChordComplete(false);
    setFeedback(null);
    setWrongCoord(null);
    setJustCompletedKey(null);
    steadyMatchFramesRef.current = 0;
  }, [chordConstructionSteps.length, stopDemo]);

  useEffect(() => {
    resetCurrentExercise();
    setDropdownOpen(false);
  }, [category, scaleIndex, chordIndex, fingerIndex, resetCurrentExercise]);

  // 80 BPM pulse timer when Beat Sync is enabled
  useEffect(() => {
    if (!beatSyncOn) {
      setBeatActive(false);
      lastBeatAtRef.current = 0;
      return;
    }
    const intervalMs = 750;
    const fire = () => {
      lastBeatAtRef.current = performance.now();
      setBeatActive(true);
      try {
        const ctx = VibexAudioEngine.getInstance().getAudioContext();
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(880, ctx.currentTime);
        g.gain.setValueAtTime(0.075, ctx.currentTime);
        g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.045);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.05);
      } catch {
        // ignore audio context errors in constrained environments
      }
      window.setTimeout(() => setBeatActive(false), 115);
    };
    fire();
    const tid = window.setInterval(fire, intervalMs);
    return () => window.clearInterval(tid);
  }, [beatSyncOn]);

  const strumChordAudio = useCallback((chord: GuitarChordExercise) => {
    const engine = GuitarFretboardAudioEngine.getInstance();
    const positions = getActiveChordPositions(chord);
    positions.forEach((pos, idx) => {
      const tid = window.setTimeout(() => {
        engine.playGuitarPluck(pos.frequency, 1450, pos.stringIndex);
        setPluckedCoord({ stringIndex: pos.stringIndex, fret: pos.fret });
        window.setTimeout(() => {
          setPluckedCoord((prev) =>
            prev && prev.stringIndex === pos.stringIndex && prev.fret === pos.fret
              ? null
              : prev
          );
        }, 280);
      }, idx * 55);
      demoTimersRef.current.push(tid);
    });
  }, []);

  const flashCompletedKey = useCallback((key: string) => {
    setJustCompletedKey(key);
    window.setTimeout(() => {
      setJustCompletedKey((prev) => (prev === key ? null : prev));
    }, 520);
  }, []);

  const advanceSequenceStep = useCallback(
    (
      mode: 'verified' | 'demo',
      sourceLabel: string,
      timing?: 'on_time' | 'early' | 'late'
    ) => {
      const steps = activeSeqExercise.steps;
      const step = steps[currentStepIdx];
      if (!step) return;

      flashCompletedKey(`${step.stringIndex}:${step.fret}`);

      const timingSuffix =
        mode === 'verified' && beatSyncOn && timing
          ? timing === 'on_time'
            ? ' · On Beat'
            : timing === 'early'
            ? ' · Early'
            : ' · Late'
          : '';

      if (currentStepIdx >= steps.length - 1) {
        setIsSequenceComplete(true);
        if (mode === 'verified') {
          setVerifiedCompletionMap((prev) => ({
            ...prev,
            [activeSeqExercise.id]: true,
          }));
        }
        setFeedback({
          kind: mode === 'demo' ? 'demo' : 'ok',
          text:
            mode === 'demo'
              ? `${step.noteName} shown (Demo · Unverified)`
              : `${step.noteName} ✓ Exercise Completed!${timingSuffix}`,
        });
      } else {
        setCurrentStepIdx((i) => Math.min(steps.length - 1, i + 1));
        setFeedback({
          kind: mode === 'demo' ? 'demo' : 'ok',
          text:
            mode === 'demo'
              ? `Demo step -> ${steps[currentStepIdx + 1].noteName} (Unverified)`
              : `${step.noteName} ✓ (${sourceLabel}${timingSuffix})`,
        });
      }
      steadyMatchFramesRef.current = 0;
    },
    [activeSeqExercise, beatSyncOn, currentStepIdx, flashCompletedKey]
  );

  // Refs synced for Mic polling loop
  const latestRef = useRef({
    category,
    activeSeqExercise,
    currentStepIdx,
    isSequenceComplete,
    selectedChord,
    isChordReadyToStrum,
    isChordComplete,
    beatSyncOn,
  });
  latestRef.current = {
    category,
    activeSeqExercise,
    currentStepIdx,
    isSequenceComplete,
    selectedChord,
    isChordReadyToStrum,
    isChordComplete,
    beatSyncOn,
  };

  const toggleMic = useCallback(async () => {
    if (micOn) {
      stopMic();
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setFeedback({
        kind: 'info',
        text: 'Microphone unavailable — tap fretboard or use Demo Step.',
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

        const st = latestRef.current;
        if (st.category === 'chords') {
          if (st.isChordComplete) return;
          analyser.getFloatFrequencyData(freqDbBuf);
          for (let i = 0; i < freqDbBuf.length; i++) {
            linearBins[i] = Math.pow(10, freqDbBuf[i] / 20);
          }
          const chordEval = evaluateDetectedChordFromBins(
            linearBins,
            audioCtx.sampleRate,
            st.selectedChord
          );
          if (chordEval.detectedChord) {
            setMicHint(`${chordEval.detectedChord} (${Math.round(chordEval.confidence * 100)}%)`);
          }
          if (chordEval.matched) {
            steadyMatchFramesRef.current += 1;
            if (steadyMatchFramesRef.current >= 2) {
              lastAdvanceAtRef.current = now;
              setChordPlacedStrings(
                getChordConstructionSteps(st.selectedChord).map((p) => p.stringIndex)
              );
              setIsChordReadyToStrum(true);
              setIsChordComplete(true);
              setVerifiedCompletionMap((prev) => ({
                ...prev,
                [st.selectedChord.id]: true,
              }));
              strumChordAudio(st.selectedChord);
              setFeedback({
                kind: 'ok',
                text: `${st.selectedChord.name} detected & verified! ✓`,
              });
              steadyMatchFramesRef.current = 0;
            }
          } else {
            steadyMatchFramesRef.current = 0;
          }
          return;
        }

        if (st.isSequenceComplete) return;
        const expected = st.activeSeqExercise.steps[st.currentStepIdx];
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
          setMicHint(`Detected: ${evalRes.detectedNote}`);
        }

        if (evalRes.matched) {
          steadyMatchFramesRef.current += 1;
          if (steadyMatchFramesRef.current >= 2) {
            lastAdvanceAtRef.current = now;
            const timing = st.beatSyncOn
              ? evaluateBeatTiming(now, lastBeatAtRef.current, 750)
              : undefined;
            advanceSequenceStep('verified', 'Mic', timing);
          }
        } else {
          steadyMatchFramesRef.current = 0;
          if (evalRes.detectedNote && rms >= 0.025 && yin.clarity >= 0.84) {
            setFeedback({
              kind: 'wrong',
              text: `Wrong pitch (${evalRes.detectedNote}) — play ${expected.noteName}`,
            });
          }
        }
      }, 65);
    } catch {
      setFeedback({
        kind: 'info',
        text: 'Mic blocked — tap fretboard positions directly or use Demo Step.',
      });
      setMicOn(false);
    }
  }, [advanceSequenceStep, micOn, stopMic, strumChordAudio]);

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
      }, idx * 440);
      demoTimersRef.current.push(tid);
    });
  };

  const handleHearCurrent = () => {
    const engine = GuitarFretboardAudioEngine.getInstance();
    if (category === 'chords') {
      if (!isChordReadyToStrum && chordConstructionSteps.length > 0) {
        const currFinger = chordConstructionSteps[chordPlacedStrings.length];
        if (currFinger) {
          engine.playGuitarPluck(currFinger.frequency, 1150, currFinger.stringIndex);
          setPluckedCoord({ stringIndex: currFinger.stringIndex, fret: currFinger.fret });
          window.setTimeout(() => setPluckedCoord(null), 320);
          return;
        }
      }
      strumChordAudio(selectedChord);
      return;
    }
    const step = activeSeqExercise.steps[currentStepIdx];
    if (!step) return;
    engine.playGuitarPluck(step.frequency, 1150, step.stringIndex);
    setPluckedCoord({ stringIndex: step.stringIndex, fret: step.fret });
    window.setTimeout(() => setPluckedCoord(null), 320);
  };

  const handleDemoNextStep = () => {
    if (category === 'chords') {
      if (isChordComplete) return;
      if (!isChordReadyToStrum && chordPlacedStrings.length < chordConstructionSteps.length) {
        const nextFinger = chordConstructionSteps[chordPlacedStrings.length];
        const nextPlaced = [...chordPlacedStrings, nextFinger.stringIndex];
        setChordPlacedStrings(nextPlaced);
        flashCompletedKey(`${nextFinger.stringIndex}:${nextFinger.fret}`);
        GuitarFretboardAudioEngine.getInstance().playGuitarPluck(
          nextFinger.frequency,
          950,
          nextFinger.stringIndex
        );
        const nowReady = nextPlaced.length >= chordConstructionSteps.length;
        if (nowReady) {
          setIsChordReadyToStrum(true);
          setFeedback({
            kind: 'demo',
            text: `Finger ${nextFinger.finger} placed (Demo) — now strum ${selectedChord.shortLabel}`,
          });
        } else {
          setFeedback({
            kind: 'demo',
            text: `Finger ${nextFinger.finger} placed (Demo · Unverified)`,
          });
        }
      } else {
        setIsChordComplete(true);
        strumChordAudio(selectedChord);
        setFeedback({
          kind: 'demo',
          text: `${selectedChord.name} strum demo shown (Unverified)`,
        });
      }
      return;
    }

    if (isSequenceComplete) return;
    const step = activeSeqExercise.steps[currentStepIdx];
    if (step) {
      GuitarFretboardAudioEngine.getInstance().playGuitarPluck(
        step.frequency,
        950,
        step.stringIndex
      );
    }
    advanceSequenceStep('demo', 'Demo Step');
  };

  // Tactile tap on fretboard string + fret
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
    }, 300);

    if (category === 'chords') {
      if (isChordComplete) return;

      // Phase 1: Guided finger placement sequence (1 -> 2 -> 3 -> 4)
      if (!isChordReadyToStrum) {
        const expectedFinger = chordConstructionSteps[chordPlacedStrings.length];
        if (!expectedFinger) return;

        if (
          stringIndex === expectedFinger.stringIndex &&
          fret === expectedFinger.fret
        ) {
          const nextPlaced = [...chordPlacedStrings, stringIndex];
          setChordPlacedStrings(nextPlaced);
          flashCompletedKey(`${stringIndex}:${fret}`);
          const ready = nextPlaced.length >= chordConstructionSteps.length;
          if (ready) {
            setIsChordReadyToStrum(true);
            setFeedback({
              kind: 'ok',
              text: `${expectedFinger.noteName} (Finger ${expectedFinger.finger}) ✓ Shape ready — strum ${selectedChord.shortLabel}!`,
            });
          } else {
            const nxt = chordConstructionSteps[nextPlaced.length];
            setFeedback({
              kind: 'ok',
              text: `Finger ${expectedFinger.finger} ✓ Next: Finger ${nxt.finger} (${nxt.noteName})`,
            });
          }
        } else {
          setWrongCoord({ stringIndex, fret });
          window.setTimeout(() => setWrongCoord(null), 460);
          setFeedback({
            kind: 'wrong',
            text: `Tap ${expectedFinger.noteName} (String ${6 - expectedFinger.stringIndex}, Fret ${expectedFinger.fret}) for Finger ${expectedFinger.finger}`,
          });
        }
        return;
      }

      // Phase 2: Shape ready -> play/strum chord check
      const requiredFret = selectedChord.frets[stringIndex];
      if (requiredFret >= 0 && requiredFret === fret) {
        setIsChordComplete(true);
        setVerifiedCompletionMap((prev) => ({ ...prev, [selectedChord.id]: true }));
        strumChordAudio(selectedChord);
        setFeedback({
          kind: 'ok',
          text: `${selectedChord.name} Played ✓`,
        });
      } else {
        setWrongCoord({ stringIndex, fret });
        window.setTimeout(() => setWrongCoord(null), 460);
        setFeedback({
          kind: 'wrong',
          text:
            requiredFret < 0
              ? `String ${info.stringNumber} is muted (✕) in ${selectedChord.shortLabel}`
              : `Strum an active string of ${selectedChord.shortLabel} (or use Mic / Strum button)`,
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
      advanceSequenceStep('verified', `S${info.stringNumber} F${fret}`, timing);
    } else {
      setWrongCoord({ stringIndex, fret });
      window.setTimeout(() => setWrongCoord(null), 460);
      setFeedback({
        kind: 'wrong',
        text: `Incorrect: played ${info.displayNote} (S${info.stringNumber} F${fret}) — expected ${expected.noteName} (S${6 - expected.stringIndex} F${expected.fret})`,
      });
    }
  };

  // Compute exact Current & Next coordinate markers + Step counter for unified guidance
  const currentSeqStep = activeSeqExercise.steps[currentStepIdx];
  const nextSeqStep =
    !isSequenceComplete && currentStepIdx + 1 < activeSeqExercise.steps.length
      ? activeSeqExercise.steps[currentStepIdx + 1]
      : null;

  const activeChordFingerStep =
    category === 'chords' && !isChordReadyToStrum && !isChordComplete
      ? chordConstructionSteps[chordPlacedStrings.length] || null
      : null;
  const nextChordFingerStep =
    category === 'chords' && !isChordReadyToStrum && !isChordComplete
      ? chordConstructionSteps[chordPlacedStrings.length + 1] || null
      : null;
  const nextChord =
    GUITAR_CHORD_EXERCISES[(chordIndex + 1) % GUITAR_CHORD_EXERCISES.length];

  const glowTargetCoord: { stringIndex: number; fret: number } | null =
    category === 'chords'
      ? activeChordFingerStep
        ? { stringIndex: activeChordFingerStep.stringIndex, fret: activeChordFingerStep.fret }
        : isChordReadyToStrum && !isChordComplete && activeChordPositions[0]
        ? {
            stringIndex: activeChordPositions[0].stringIndex,
            fret: activeChordPositions[0].fret,
          }
        : null
      : !isSequenceComplete && currentSeqStep
      ? { stringIndex: currentSeqStep.stringIndex, fret: currentSeqStep.fret }
      : null;

  const nextGlowCoord: { stringIndex: number; fret: number } | null =
    category === 'chords'
      ? nextChordFingerStep
        ? { stringIndex: nextChordFingerStep.stringIndex, fret: nextChordFingerStep.fret }
        : null
      : nextSeqStep
      ? { stringIndex: nextSeqStep.stringIndex, fret: nextSeqStep.fret }
      : null;

  const glowPos = glowTargetCoord
    ? coordCenterPercent(glowTargetCoord.stringIndex, glowTargetCoord.fret)
    : null;
  const nextPos = nextGlowCoord
    ? coordCenterPercent(nextGlowCoord.stringIndex, nextGlowCoord.fret)
    : null;

  const selectedExerciseName =
    category === 'chords' ? selectedChord.name : activeSeqExercise.name;
  const selectedExerciseId =
    category === 'chords' ? selectedChord.id : activeSeqExercise.id;

  const stepCounterText =
    category === 'chords'
      ? isChordComplete
        ? `STEP ${chordConstructionSteps.length + 1} OF ${chordConstructionSteps.length + 1} ✓`
        : isChordReadyToStrum
        ? `STEP ${chordConstructionSteps.length + 1} OF ${chordConstructionSteps.length + 1}`
        : `STEP ${chordPlacedStrings.length + 1} OF ${chordConstructionSteps.length + 1}`
      : isSequenceComplete
      ? `STEP ${activeSeqExercise.steps.length} OF ${activeSeqExercise.steps.length} ✓`
      : `STEP ${currentStepIdx + 1} OF ${activeSeqExercise.steps.length}`;

  const nowIndicatorText =
    category === 'chords'
      ? isChordComplete
        ? `NOW: ${selectedChord.name} Completed`
        : activeChordFingerStep
        ? `NOW: ${activeChordFingerStep.noteName} – String ${6 - activeChordFingerStep.stringIndex} – Fret ${activeChordFingerStep.fret} (F${activeChordFingerStep.finger})`
        : `NOW: Play ${selectedChord.name} Chord`
      : isSequenceComplete
      ? `NOW: ${activeSeqExercise.name} Complete`
      : currentSeqStep
      ? `NOW: ${currentSeqStep.noteName} – String ${6 - currentSeqStep.stringIndex} – Fret ${currentSeqStep.fret}${
          currentSeqStep.finger === 0 ? ' (Open)' : ` · Finger ${currentSeqStep.finger}`
        }`
      : '';

  const nextIndicatorText =
    category === 'chords'
      ? isChordComplete
        ? `NEXT: ${nextChord.name}`
        : nextChordFingerStep
        ? `NEXT: ${nextChordFingerStep.noteName} – String ${6 - nextChordFingerStep.stringIndex} – Fret ${nextChordFingerStep.fret}`
        : isChordReadyToStrum
        ? `NEXT: ${nextChord.shortLabel}`
        : `NEXT: Strum ${selectedChord.shortLabel}`
      : isSequenceComplete
      ? 'NEXT: Complete ✓'
      : nextSeqStep
      ? `NEXT: ${nextSeqStep.noteName} – String ${6 - nextSeqStep.stringIndex} – Fret ${nextSeqStep.fret}`
      : 'NEXT: Final Note';

  const handleSelectDropdownOption = (idx: number) => {
    if (category === 'scales') setScaleIndex(idx);
    else if (category === 'chords') setChordIndex(idx);
    else setFingerIndex(idx);
    setDropdownOpen(false);
  };

  return (
    <section
      data-testid="minimal-guitar-practice"
      className="w-full max-w-5xl mx-auto flex flex-col gap-3 text-white animate-in fade-in duration-200"
    >
      {/* Scoped gentle pulse & success animations */}
      <style>{`
        @keyframes vibexTargetPulseRing {
          0% { transform: translate(-50%, -50%) scale(0.85); opacity: 0.9; }
          70% { transform: translate(-50%, -50%) scale(1.65); opacity: 0; }
          100% { transform: translate(-50%, -50%) scale(1.75); opacity: 0; }
        }
        @keyframes vibexCompletedPop {
          0% { transform: scale(1.28); box-shadow: 0 0 18px rgba(120, 198, 129, 0.95); }
          100% { transform: scale(1); box-shadow: 0 0 6px rgba(120, 198, 129, 0.35); }
        }
        .vibex-pulse-ring {
          animation: vibexTargetPulseRing 1.5s cubic-bezier(0.2, 0.8, 0.2, 1) infinite;
        }
        .vibex-completed-pop {
          animation: vibexCompletedPop 0.45s ease-out;
        }
        @media (prefers-reduced-motion: reduce) {
          .vibex-pulse-ring, .vibex-completed-pop { animation: none; }
        }
      `}</style>

      {/* 1. CATEGORY SELECTOR + CLEAN "SELECT EXERCISE" DROPDOWN */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5">
        <div
          role="tablist"
          aria-label="Guitar practice categories"
          className="flex items-center gap-2 flex-wrap"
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

        {/* Clean Compact Dropdown Replacing Permanent Exercise Chips */}
        <div ref={dropdownRef} className="relative flex items-center gap-2 self-start md:self-auto">
          <label
            htmlFor="guitar-exercise-select-btn"
            className="text-[11px] font-black uppercase tracking-wider text-white/85 whitespace-nowrap"
          >
            Select Exercise
          </label>

          <button
            id="guitar-exercise-select-btn"
            type="button"
            data-testid="guitar-exercise-dropdown-btn"
            aria-haspopup="listbox"
            aria-expanded={dropdownOpen}
            onClick={() => setDropdownOpen((o) => !o)}
            className="min-w-[235px] sm:min-w-[265px] px-3.5 py-2 rounded-2xl text-xs font-black text-[#2D2654] bg-[#FFF9FD] hover:bg-white flex items-center justify-between gap-2 shadow-lg border border-white cursor-pointer transition-colors"
          >
            <span className="truncate flex items-center gap-1.5">
              {verifiedCompletionMap[selectedExerciseId] && (
                <CheckCircle2 className="w-3.5 h-3.5 text-[#2E8540] shrink-0" />
              )}
              <span className="truncate">{selectedExerciseName}</span>
            </span>
            <ChevronDown
              className={`w-4 h-4 text-[#594EAD] shrink-0 transition-transform duration-200 ${
                dropdownOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {dropdownOpen && (
            <div
              role="listbox"
              aria-label="Select Exercise"
              data-testid="guitar-exercise-dropdown-menu"
              className="absolute right-0 top-full mt-1.5 w-full min-w-[265px] rounded-2xl py-1.5 z-50 overflow-hidden"
              style={{
                background: 'rgba(255, 251, 254, 0.99)',
                border: '1.5px solid #E2D9F5',
                boxShadow: '0 18px 38px rgba(24, 15, 62, 0.42)',
              }}
            >
              {dropdownOptions.map((opt) => {
                const isSelected = opt.idx === activeOptionIndex;
                const isDone = Boolean(verifiedCompletionMap[opt.id]);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    data-testid={`guitar-exercise-option-${opt.id}`}
                    onClick={() => handleSelectDropdownOption(opt.idx)}
                    className={`w-full px-3.5 py-2.5 text-left text-xs font-extrabold flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-[#F4607B]/14 text-[#D83E5C]'
                        : 'text-[#2D2654] hover:bg-[#F3EFFC]'
                    }`}
                  >
                    <span className="truncate">{opt.name}</span>
                    <span className="flex items-center gap-1 shrink-0">
                      {isDone && <CheckCircle2 className="w-3.5 h-3.5 text-[#2E8540]" />}
                      {isSelected && <Check className="w-3.5 h-3.5 text-[#D83E5C]" />}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* 2. COMPACT STEP COUNTER + NOW / NEXT INDICATORS DIRECTLY ABOVE FRETBOARD */}
      <div
        className="rounded-2xl px-3.5 py-2.5 flex flex-col lg:flex-row lg:items-center justify-between gap-2"
        style={{
          background: 'rgba(255, 249, 253, 0.97)',
          color: '#2D2654',
          boxShadow: '0 10px 26px rgba(24, 15, 62, 0.28)',
        }}
      >
        <div className="flex items-center gap-2.5 flex-wrap">
          <h2
            data-testid="guitar-selected-exercise-name"
            className="text-sm sm:text-base font-black text-[#2D2654] tracking-tight"
          >
            {selectedExerciseName}
          </h2>
          <span
            data-testid="guitar-step-counter"
            className={`px-2.5 py-0.5 rounded-full text-[11px] font-black tracking-wide ${
              (category === 'chords' ? isChordComplete : isSequenceComplete)
                ? 'bg-[#78C681] text-[#17281C]'
                : 'bg-[#EFEAF9] text-[#4B3F84]'
            }`}
          >
            {stepCounterText}
          </span>
        </div>

        <div className="flex items-center gap-2 flex-wrap text-xs font-black">
          <span
            data-testid="guitar-current-target"
            className="px-3 py-1 rounded-full bg-[#F4607B] text-white shadow-sm"
            style={{ boxShadow: '0 4px 12px rgba(244, 96, 123, 0.4)' }}
          >
            {nowIndicatorText}
          </span>
          <span
            data-testid="guitar-next-target"
            className="px-3 py-1 rounded-full bg-[#E6F4FE] text-[#0369A1] border border-[#7DD3FC]"
          >
            {nextIndicatorText}
          </span>
        </div>
      </div>

      {/* 3. LARGE INTERACTIVE FRETBOARD WITH TRAVELLING GLOW & CURRENT->NEXT CONNECTOR */}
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
            {/* Fret Numbers Header */}
            <div className="flex items-center mb-1.5 text-[10px] font-black text-amber-100/85 text-center">
              <div className="w-[78px] shrink-0 sticky left-0 z-20 bg-[#2C180F]/95 py-1 rounded-l-lg border-r border-amber-200/20 text-amber-200">
                Tuning
              </div>
              <div
                className="flex-1 grid"
                style={{ gridTemplateColumns: 'repeat(13, minmax(0, 1fr))' }}
              >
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
            </div>

            {/* Strings Matrix: Fixed Left Tuning Column + Coordinate-Exact Fret Grid */}
            <div className="flex relative">
              {/* Left Sticky String Tuning Rail */}
              <div className="w-[78px] shrink-0 sticky left-0 z-20 flex flex-col">
                {DISPLAY_STRINGS.map((stringIdx) => {
                  const str = GUITAR_STRINGS_STANDARD[stringIdx];
                  const chordTargetFret =
                    category === 'chords' ? selectedChord.frets[stringIdx] : null;
                  const isMuted = category === 'chords' && chordTargetFret === -1;
                  const isOpenChord = category === 'chords' && chordTargetFret === 0;
                  return (
                    <div
                      key={`rail-${str.stringNumber}`}
                      data-guitar-string={str.stringNumber}
                      className="h-12 sm:h-13 flex items-center justify-between px-2 bg-[#2B170E]/95 border-r border-amber-200/25"
                    >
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
                        {isMuted && (
                          <span
                            data-chord-muted={str.stringNumber}
                            aria-label="Muted string"
                            className="text-xs font-black text-[#F4607B]"
                          >
                            ✕
                          </span>
                        )}
                        {isOpenChord && (
                          <span
                            data-chord-open={str.stringNumber}
                            aria-label="Open string"
                            className="text-[10px] font-black text-[#78C681]"
                          >
                            O
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Right Interactive 13x6 Fret Surface with Exact Animated Glow Overlay */}
              <div className="relative flex-1 flex flex-col">
                {/* Visual Guide SVG Beam Connecting Current -> Next Coordinate */}
                {glowPos && nextPos && (glowPos.x !== nextPos.x || glowPos.y !== nextPos.y) && (
                  <svg
                    aria-hidden="true"
                    data-testid="guitar-next-connector"
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute inset-0 w-full h-full z-10"
                  >
                    <defs>
                      <linearGradient id="vibexNowToNextGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#F4607B" stopOpacity="0.88" />
                        <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.88" />
                      </linearGradient>
                    </defs>
                    <line
                      x1={glowPos.x}
                      y1={glowPos.y}
                      x2={nextPos.x}
                      y2={nextPos.y}
                      stroke="url(#vibexNowToNextGrad)"
                      strokeWidth="0.9"
                      strokeDasharray="2.2 1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                )}

                {/* Animated Travelling Glow Aura Layer (Smoothly Travels Along Musical Sequence!) */}
                {glowPos && (
                  <div
                    aria-hidden="true"
                    data-testid="guitar-travelling-glow"
                    className="pointer-events-none absolute z-10"
                    style={{
                      left: `${glowPos.x}%`,
                      top: `${glowPos.y}%`,
                      transition:
                        'left 360ms cubic-bezier(0.22, 1, 0.36, 1), top 360ms cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                  >
                    <span
                      className="vibex-pulse-ring absolute w-11 h-11 rounded-full border-2 border-[#F4607B]"
                      style={{
                        boxShadow: '0 0 18px rgba(244, 96, 123, 0.85)',
                      }}
                    />
                    <span
                      className="absolute -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full"
                      style={{
                        background:
                          'radial-gradient(circle, rgba(244, 96, 123, 0.45) 0%, rgba(244, 96, 123, 0) 72%)',
                      }}
                    />
                  </div>
                )}

                {/* 6 String Rows x 13 Fret Columns */}
                {DISPLAY_STRINGS.map((stringIdx) => {
                  const str = GUITAR_STRINGS_STANDARD[stringIdx];
                  const chordTargetFret =
                    category === 'chords' ? selectedChord.frets[stringIdx] : null;
                  const chordFinger =
                    category === 'chords' ? selectedChord.fingers[stringIdx] : null;

                  return (
                    <div
                      key={`row-${str.stringNumber}`}
                      className="grid items-center h-12 sm:h-13 relative"
                      style={{ gridTemplateColumns: 'repeat(13, minmax(0, 1fr))' }}
                    >
                      {FRETS_0_TO_12.map((fret) => {
                        const info = getFretPosition(
                          stringIdx,
                          fret,
                          category === 'chords' ? 'sharp' : activeSeqExercise.spellingMode
                        );
                        const cellKey = `${stringIdx}:${fret}`;
                        const isPlucked =
                          pluckedCoord?.stringIndex === stringIdx &&
                          pluckedCoord?.fret === fret;
                        const isWrong =
                          wrongCoord?.stringIndex === stringIdx &&
                          wrongCoord?.fret === fret;
                        const isPop = justCompletedKey === cellKey;

                        let markerKind: 'current' | 'next' | 'completed' | 'chord_shape' | 'wrong' | 'hover' =
                          'hover';
                        let badgeText = info.displayNote;
                        let fingerBadge: string | null = null;

                        if (category === 'chords') {
                          const isChordPos = chordTargetFret === fret;
                          if (isChordPos) {
                            const isCurrentFingerStep =
                              activeChordFingerStep?.stringIndex === stringIdx &&
                              activeChordFingerStep?.fret === fret;
                            const isNextFingerStep =
                              nextChordFingerStep?.stringIndex === stringIdx &&
                              nextChordFingerStep?.fret === fret;
                            const isPlaced = chordPlacedStrings.includes(stringIdx);

                            badgeText = info.displayNote;
                            fingerBadge =
                              chordFinger === 0
                                ? 'O'
                                : chordFinger && chordFinger > 0
                                ? `F${chordFinger}`
                                : null;

                            if (isChordComplete) {
                              markerKind = 'completed';
                            } else if (isChordReadyToStrum) {
                              markerKind = 'current';
                            } else if (isCurrentFingerStep) {
                              markerKind = 'current';
                            } else if (isNextFingerStep) {
                              markerKind = 'next';
                            } else if (isPlaced) {
                              markerKind = 'completed';
                            } else {
                              markerKind = 'chord_shape';
                            }
                          }
                        } else {
                          const isCurrent =
                            !isSequenceComplete &&
                            currentSeqStep?.stringIndex === stringIdx &&
                            currentSeqStep?.fret === fret;
                          const isNext =
                            nextSeqStep?.stringIndex === stringIdx &&
                            nextSeqStep?.fret === fret;
                          const wasPlayed = activeSeqExercise.steps.some(
                            (st, idx) =>
                              (isSequenceComplete || idx < currentStepIdx) &&
                              st.stringIndex === stringIdx &&
                              st.fret === fret
                          );

                          if (isCurrent) {
                            markerKind = 'current';
                            badgeText = currentSeqStep.noteName;
                            fingerBadge =
                              currentSeqStep.finger === 0 ? 'O' : `F${currentSeqStep.finger}`;
                          } else if (isNext) {
                            markerKind = 'next';
                            badgeText = nextSeqStep!.noteName;
                            fingerBadge =
                              nextSeqStep!.finger === 0 ? 'O' : `F${nextSeqStep!.finger}`;
                          } else if (wasPlayed) {
                            markerKind = 'completed';
                          }
                        }

                        if (isWrong) {
                          markerKind = 'wrong';
                        }

                        let dotClasses =
                          'opacity-0 group-hover:opacity-90 min-w-[28px] h-[28px] bg-white/85 text-[#2D2654]';
                        let inlineShadow: string | undefined;

                        if (markerKind === 'wrong') {
                          dotClasses =
                            'opacity-100 min-w-[34px] h-[34px] bg-[#EF4444] text-white ring-2 ring-[#FFE4E6] scale-110';
                          inlineShadow = '0 0 16px rgba(239, 68, 68, 0.9)';
                        } else if (markerKind === 'current') {
                          dotClasses =
                            'opacity-100 min-w-[38px] h-[38px] px-1.5 bg-[#F4607B] text-white ring-2 ring-white scale-105';
                          inlineShadow = '0 0 18px rgba(244, 96, 123, 0.95)';
                        } else if (markerKind === 'next') {
                          dotClasses =
                            'opacity-100 min-w-[30px] h-[30px] px-1 bg-[#0EA5E9] text-white ring-2 ring-[#BAE6FD]';
                          inlineShadow = '0 0 12px rgba(56, 189, 248, 0.78)';
                        } else if (markerKind === 'completed') {
                          dotClasses = `opacity-90 min-w-[28px] h-[28px] bg-[#78C681] text-[#17281C] ring-1 ring-white/80 ${
                            isPop ? 'vibex-completed-pop' : ''
                          }`;
                          inlineShadow = '0 0 8px rgba(120, 198, 129, 0.45)';
                        } else if (markerKind === 'chord_shape') {
                          dotClasses =
                            'opacity-95 min-w-[30px] h-[30px] px-1 bg-amber-300/25 text-amber-100 border border-amber-200/70';
                        }

                        return (
                          <button
                            key={`cell-${stringIdx}-${fret}`}
                            type="button"
                            data-guitar-cell={`${stringIdx}-${fret}`}
                            data-marker-role={markerKind}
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

                            {/* Glowing Note / Finger Circle */}
                            <span
                              className={`relative z-20 rounded-full flex items-center justify-center text-[10px] font-black transition-all duration-200 ${dotClasses}`}
                              style={inlineShadow ? { boxShadow: inlineShadow } : undefined}
                            >
                              <span>{badgeText}</span>
                              {fingerBadge && markerKind !== 'completed' && (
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
        </div>

        {/* 4. COMPACT AUDIO, MIC, DEMO STEP & LEGEND BAR */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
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
              className="px-3 py-2 rounded-full text-xs font-black bg-white/15 hover:bg-white/25 text-white flex items-center gap-1.5 cursor-pointer border border-white/20"
            >
              <Volume2 className="w-3.5 h-3.5 text-[#F6D781]" />
              <span>{category === 'chords' ? 'Hear Strum' : 'Hear Note'}</span>
            </button>

            <button
              type="button"
              data-testid="guitar-mic-toggle"
              onClick={() => void toggleMic()}
              className="px-3 py-2 rounded-full text-xs font-black flex items-center gap-1.5 cursor-pointer transition-colors"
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
              data-testid="guitar-demo-step"
              disabled={category === 'chords' ? isChordComplete : isSequenceComplete}
              onClick={handleDemoNextStep}
              title="Advance step manually as guided demonstration (unverified)"
              className="px-3 py-2 rounded-full text-xs font-black bg-white/12 hover:bg-white/22 disabled:opacity-40 text-amber-100 flex items-center gap-1 cursor-pointer border border-amber-200/30 disabled:cursor-not-allowed"
            >
              <SkipForward className="w-3.5 h-3.5 text-[#F6D781]" />
              <span>Demo Step</span>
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

          {/* Concise Color Legend & Live Mic / Action Feedback */}
          <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-bold">
            {micOn && micHint && (
              <span className="px-2.5 py-1 rounded-full bg-white/12 text-[#F6D781]">
                {micHint}
              </span>
            )}
            {feedback && (
              <span
                data-testid="guitar-feedback-badge"
                className="px-3 py-1 rounded-full font-extrabold"
                style={
                  feedback.kind === 'ok'
                    ? { background: 'rgba(120, 198, 129, 0.25)', color: '#DDF7E0' }
                    : feedback.kind === 'wrong'
                    ? { background: 'rgba(239, 68, 68, 0.28)', color: '#FFE4E6' }
                    : feedback.kind === 'demo'
                    ? { background: 'rgba(246, 215, 129, 0.22)', color: '#FEF08A' }
                    : { background: 'rgba(255, 255, 255, 0.14)', color: '#FFFFFF' }
                }
              >
                {feedback.text}
              </span>
            )}
            <span className="hidden sm:inline-flex items-center gap-2.5 text-white/75">
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-[#F4607B]" /> Now
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-[#0EA5E9]" /> Next
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-[#78C681]" /> Done
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
