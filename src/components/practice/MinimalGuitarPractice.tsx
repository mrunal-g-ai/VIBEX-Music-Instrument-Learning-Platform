/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Simplified Interactive Guitar Practice
 *
 * Strictly Guitar-only Practice interface:
 *  - Complete exercise shown simultaneously on the fretboard in ONE uniform marker colour (#F4607B)
 *  - Active note/chord highlighted via bright pulsing outer glow of the same colour
 *  - Zero connecting arrows, dashed lines, multi-colour states, or extra playback buttons
 *  - Single Play / Pause button controls continuous looping playback at accurate BPM
 */

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  Minus,
  Pause,
  Play,
  Plus,
} from 'lucide-react';
import {
  getFretPosition,
  GUITAR_STRINGS_STANDARD,
} from '../../data/guitarFretboardMasteryCurriculum';
import {
  computeScaledRemainingMs,
  computeStepDurationMs,
  getChordProgressionSteps,
  getVoicingActivePositions,
  GUITAR_CHORD_EXERCISES,
  GUITAR_FINGER_EXERCISES,
  GUITAR_SCALE_EXERCISES,
  GuitarChordExercise,
  GuitarPracticeCategory,
  GuitarSequenceExercise,
} from '../../data/guitarMinimalPracticeExercises';
import { GuitarFretboardAudioEngine } from '../../services/guitarFretboardAudio';

const FRETS_0_TO_12 = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const;
const INLAY_SINGLE = new Set([3, 5, 7, 9]);
// Display top-to-bottom: 1st High e (index 5) -> 6th Low E (index 0)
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

  // Clean "Select Exercise" dropdown
  const [dropdownOpen, setDropdownOpen] = useState<boolean>(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  // Playback & deterministic step state
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentStepIdx, setCurrentStepIdx] = useState<number>(0);
  const [playbackTick, setPlaybackTick] = useState<number>(0);
  const [tempoBpm, setTempoBpm] = useState<number>(80);

  // Optional tap audio highlight (non-blocking)
  const [pluckedCoord, setPluckedCoord] = useState<{
    stringIndex: number;
    fret: number;
  } | null>(null);

  const stepTimerRef = useRef<number | null>(null);
  const strumTimersRef = useRef<number[]>([]);
  // Monotonic timeline refs: zero cumulative timer drift & exact Pause/Resume continuation
  const stepDeadlineRef = useRef<number>(0);
  const pausedRemainingMsRef = useRef<number | null>(null);
  const suppressNextAudioRef = useRef<boolean>(false);

  const selectedScale: GuitarSequenceExercise =
    GUITAR_SCALE_EXERCISES[scaleIndex] || GUITAR_SCALE_EXERCISES[0];
  const selectedChord: GuitarChordExercise =
    GUITAR_CHORD_EXERCISES[chordIndex] || GUITAR_CHORD_EXERCISES[0];
  const selectedFinger: GuitarSequenceExercise =
    GUITAR_FINGER_EXERCISES[fingerIndex] || GUITAR_FINGER_EXERCISES[0];

  const activeSeqExercise: GuitarSequenceExercise =
    category === 'scales' ? selectedScale : selectedFinger;

  const chordProgressionSteps = useMemo(
    () => getChordProgressionSteps(selectedChord),
    [selectedChord]
  );

  const totalSteps =
    category === 'chords'
      ? chordProgressionSteps.length
      : activeSeqExercise.steps.length;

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

  const clearScheduledTimers = useCallback(() => {
    if (stepTimerRef.current !== null) {
      window.clearTimeout(stepTimerRef.current);
      stepTimerRef.current = null;
    }
    for (const id of strumTimersRef.current) {
      window.clearTimeout(id);
    }
    strumTimersRef.current = [];
  }, []);

  const resetPlaybackTimeline = useCallback(() => {
    clearScheduledTimers();
    stepDeadlineRef.current = 0;
    pausedRemainingMsRef.current = null;
    suppressNextAudioRef.current = false;
  }, [clearScheduledTimers]);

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

  // Reset exercise deterministically when category or selected exercise changes
  useEffect(() => {
    resetPlaybackTimeline();
    setIsPlaying(false);
    setCurrentStepIdx(0);
    setPlaybackTick(0);
    setPluckedCoord(null);
    setDropdownOpen(false);

    const nextBpm =
      category === 'chords'
        ? selectedChord.defaultBpm
        : activeSeqExercise.defaultBpm;
    setTempoBpm(nextBpm);
  }, [
    category,
    scaleIndex,
    chordIndex,
    fingerIndex,
    selectedChord.defaultBpm,
    activeSeqExercise.defaultBpm,
    resetPlaybackTimeline,
  ]);

  useEffect(() => {
    return () => resetPlaybackTimeline();
  }, [resetPlaybackTimeline]);

  const playStepAudio = useCallback(
    (stepIdx: number, durMs: number) => {
      const engine = GuitarFretboardAudioEngine.getInstance();
      if (category === 'chords') {
        const chordVoicing =
          chordProgressionSteps[stepIdx] || chordProgressionSteps[0];
        if (!chordVoicing) return;
        const positions = getVoicingActivePositions(
          chordVoicing.frets,
          chordVoicing.fingers
        );
        positions.forEach((pos, idx) => {
          const tid = window.setTimeout(() => {
            engine.playGuitarPluck(
              pos.frequency,
              Math.max(650, Math.round(durMs * 1.05)),
              pos.stringIndex
            );
          }, idx * 40);
          strumTimersRef.current.push(tid);
        });
        return;
      }

      const step = activeSeqExercise.steps[stepIdx];
      if (!step) return;
      engine.playGuitarPluck(
        step.frequency,
        Math.max(420, Math.round(durMs * 0.95)),
        step.stringIndex
      );
    },
    [activeSeqExercise.steps, category, chordProgressionSteps]
  );

  const getStepDurationMs = useCallback(
    (stepIdx: number): number => {
      if (category === 'chords') {
        const chordStep = chordProgressionSteps[stepIdx];
        return computeStepDurationMs(chordStep ? chordStep.durationBeats : 2, tempoBpm);
      }
      const step = activeSeqExercise.steps[stepIdx];
      return computeStepDurationMs(step ? step.durationBeats : 1, tempoBpm);
    },
    [activeSeqExercise.steps, category, chordProgressionSteps, tempoBpm]
  );

  // Monotonic timeline scheduler: zero cumulative drift + continuous loop + exact Pause/Resume
  useEffect(() => {
    if (!isPlaying) {
      clearScheduledTimers();
      return;
    }

    const fullDurMs = getStepDurationMs(currentStepIdx);
    const now = performance.now();
    let waitMs: number;

    if (pausedRemainingMsRef.current !== null) {
      // Exact resume from frozen pause point without resetting beat timing
      waitMs = Math.max(25, pausedRemainingMsRef.current);
      pausedRemainingMsRef.current = null;
      stepDeadlineRef.current = now + waitMs;
    } else if (stepDeadlineRef.current > 0) {
      // Continuous step-to-step & loop-to-loop transition anchored to previous deadline
      const anchoredDeadline = stepDeadlineRef.current + fullDurMs;
      stepDeadlineRef.current = Math.max(now + 20, anchoredDeadline);
      waitMs = Math.max(20, stepDeadlineRef.current - now);
    } else {
      // Fresh start from Play
      stepDeadlineRef.current = now + fullDurMs;
      waitMs = fullDurMs;
    }

    if (suppressNextAudioRef.current) {
      suppressNextAudioRef.current = false;
    } else {
      playStepAudio(currentStepIdx, waitMs);
    }

    stepTimerRef.current = window.setTimeout(() => {
      // Loop continuously back to step 0 when finishing the final note
      setCurrentStepIdx((prev) => (prev + 1) % totalSteps);
      setPlaybackTick((t) => t + 1);
    }, waitMs);

    return () => clearScheduledTimers();
  }, [
    isPlaying,
    currentStepIdx,
    playbackTick,
    totalSteps,
    getStepDurationMs,
    playStepAudio,
    clearScheduledTimers,
  ]);

  const handlePlayPause = () => {
    if (isPlaying) {
      // Pause immediately and freeze exact sequence position & remaining duration
      pausedRemainingMsRef.current =
        stepDeadlineRef.current > 0
          ? Math.max(25, Math.round(stepDeadlineRef.current - performance.now()))
          : getStepDurationMs(currentStepIdx);
      clearScheduledTimers();
      setIsPlaying(false);
      return;
    }
    setIsPlaying(true);
  };

  const handleAdjustTempo = (delta: number) => {
    const nextBpm = Math.max(40, Math.min(160, tempoBpm + delta));
    if (nextBpm === tempoBpm) return;
    if (pausedRemainingMsRef.current !== null) {
      pausedRemainingMsRef.current = computeScaledRemainingMs(
        pausedRemainingMsRef.current,
        tempoBpm,
        nextBpm
      );
    } else if (isPlaying && stepDeadlineRef.current > 0) {
      const remaining = Math.max(25, stepDeadlineRef.current - performance.now());
      pausedRemainingMsRef.current = computeScaledRemainingMs(
        remaining,
        tempoBpm,
        nextBpm
      );
      suppressNextAudioRef.current = true;
    }
    setTempoBpm(nextBpm);
  };

  const handleFretTap = (stringIndex: number, fret: number) => {
    const info = getFretPosition(
      stringIndex,
      fret,
      category === 'chords' ? 'sharp' : activeSeqExercise.spellingMode
    );
    GuitarFretboardAudioEngine.getInstance().playGuitarPluck(
      info.frequency,
      1150,
      stringIndex
    );
    setPluckedCoord({ stringIndex, fret });
    window.setTimeout(() => {
      setPluckedCoord((prev) =>
        prev && prev.stringIndex === stringIndex && prev.fret === fret ? null : prev
      );
    }, 300);
  };

  const handleSelectCategory = (catId: GuitarPracticeCategory) => {
    resetPlaybackTimeline();
    setIsPlaying(false);
    setCurrentStepIdx(0);
    setPlaybackTick(0);
    setPluckedCoord(null);
    setDropdownOpen(false);
    setCategory(catId);
    const nextBpm =
      catId === 'chords'
        ? selectedChord.defaultBpm
        : catId === 'scales'
        ? selectedScale.defaultBpm
        : selectedFinger.defaultBpm;
    setTempoBpm(nextBpm);
  };

  const handleSelectDropdownOption = (idx: number) => {
    resetPlaybackTimeline();
    setIsPlaying(false);
    setCurrentStepIdx(0);
    setPlaybackTick(0);
    setPluckedCoord(null);
    if (category === 'scales') {
      setScaleIndex(idx);
      setTempoBpm((GUITAR_SCALE_EXERCISES[idx] || GUITAR_SCALE_EXERCISES[0]).defaultBpm);
    } else if (category === 'chords') {
      setChordIndex(idx);
      setTempoBpm((GUITAR_CHORD_EXERCISES[idx] || GUITAR_CHORD_EXERCISES[0]).defaultBpm);
    } else {
      setFingerIndex(idx);
      setTempoBpm((GUITAR_FINGER_EXERCISES[idx] || GUITAR_FINGER_EXERCISES[0]).defaultBpm);
    }
    setDropdownOpen(false);
  };

  // Current & Next display data derived strictly from active sequence/chord data
  const currentSeqStep =
    category === 'chords' ? null : activeSeqExercise.steps[currentStepIdx] || null;
  const nextSeqStep =
    category === 'chords'
      ? null
      : activeSeqExercise.steps[(currentStepIdx + 1) % totalSteps] || null;

  const currentChordVoicing =
    chordProgressionSteps[Math.min(currentStepIdx, Math.max(0, chordProgressionSteps.length - 1))] ||
    chordProgressionSteps[0];
  const nextChordVoicing =
    category === 'chords'
      ? chordProgressionSteps[(currentStepIdx + 1) % chordProgressionSteps.length] || null
      : null;

  const selectedExerciseName =
    category === 'chords' ? selectedChord.name : activeSeqExercise.name;

  const stepCounterText = `STEP ${currentStepIdx + 1} OF ${totalSteps}`;

  const nowIndicatorText =
    category === 'chords'
      ? `NOW: ${currentChordVoicing.name} (${currentChordVoicing.shortLabel})`
      : currentSeqStep
      ? `NOW: ${currentSeqStep.noteName} – String ${6 - currentSeqStep.stringIndex} – Fret ${currentSeqStep.fret}${
          currentSeqStep.finger === 0 ? ' (Open)' : ` · Finger ${currentSeqStep.finger}`
        }`
      : '';

  const nextIndicatorText =
    category === 'chords'
      ? nextChordVoicing
        ? `NEXT: ${nextChordVoicing.name} (${nextChordVoicing.shortLabel})`
        : ''
      : nextSeqStep
      ? `NEXT: ${nextSeqStep.noteName} – String ${6 - nextSeqStep.stringIndex} – Fret ${nextSeqStep.fret}`
      : '';

  return (
    <section
      data-testid="minimal-guitar-practice"
      className="w-full max-w-5xl mx-auto flex flex-col gap-3 text-white animate-in fade-in duration-200"
    >
      {/* Bright outer glow of the same uniform marker colour (#F4607B) for the active note */}
      <style>{`
        @keyframes vibexActiveNotePulse {
          0%, 100% {
            box-shadow: 0 0 16px 4px rgba(244, 96, 123, 0.92), 0 0 28px 8px rgba(244, 96, 123, 0.45);
          }
          50% {
            box-shadow: 0 0 24px 7px rgba(244, 96, 123, 1), 0 0 38px 12px rgba(244, 96, 123, 0.65);
          }
        }
        .vibex-active-note-glow {
          animation: vibexActiveNotePulse 1.35s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .vibex-active-note-glow {
            animation: none;
            box-shadow: 0 0 20px 6px rgba(244, 96, 123, 0.95);
          }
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
                onClick={() => handleSelectCategory(cat.id)}
                className="px-4 py-2 rounded-full text-xs sm:text-sm font-black transition-colors duration-150 cursor-pointer"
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

        {/* Single Compact Exercise Dropdown */}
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
                    {isSelected && <Check className="w-3.5 h-3.5 text-[#D83E5C] shrink-0" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* 2. COMPACT STATUS HEADER: EXERCISE NAME | STEP COUNTER | NOW | NEXT */}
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
            className="px-2.5 py-0.5 rounded-full text-[11px] font-black tracking-wide bg-[#EFEAF9] text-[#4B3F84]"
          >
            {stepCounterText}
          </span>
        </div>

        <div className="flex items-center gap-2 flex-wrap text-xs font-black">
          <span
            data-testid="guitar-current-target"
            className="px-3 py-1 rounded-full shadow-sm bg-[#F4607B] text-white"
          >
            {nowIndicatorText}
          </span>
          <span
            data-testid="guitar-next-target"
            className="px-3 py-1 rounded-full bg-[#EFEAF9] text-[#4B3F84] border border-[#D8CEFA]"
          >
            {nextIndicatorText}
          </span>
        </div>
      </div>

      {/* 3. CLEAN INTERACTIVE FRETBOARD (ZERO ARROWS OR CONNECTING LINES) */}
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

            {/* Strings & Fret Matrix */}
            <div className="flex">
              {/* Left Sticky String Tuning Rail */}
              <div className="w-[78px] shrink-0 sticky left-0 z-20 flex flex-col">
                {DISPLAY_STRINGS.map((stringIdx) => {
                  const str = GUITAR_STRINGS_STANDARD[stringIdx];
                  const chordTargetFret =
                    category === 'chords' ? currentChordVoicing.frets[stringIdx] : null;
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

              {/* Fret Positions (13 columns x 6 strings) */}
              <div className="flex-1 flex flex-col">
                {DISPLAY_STRINGS.map((stringIdx) => {
                  const str = GUITAR_STRINGS_STANDARD[stringIdx];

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
                        const isPlucked =
                          pluckedCoord?.stringIndex === stringIdx &&
                          pluckedCoord?.fret === fret;

                        let markerKind: 'active' | 'note' | 'idle' = 'idle';
                        let badgeText = info.displayNote;
                        let fingerBadge: string | null = null;
                        const cellStepNumbers: number[] = [];

                        if (category === 'chords') {
                          chordProgressionSteps.forEach((voicing, idx) => {
                            if (voicing.frets[stringIdx] === fret) {
                              cellStepNumbers.push(idx + 1);
                            }
                          });

                          const inCurrent = currentChordVoicing.frets[stringIdx] === fret;
                          const anyVoicing = chordProgressionSteps.find(
                            (st) => st.frets[stringIdx] === fret
                          );
                          const toFingerLabel = (f: number) =>
                            f === 0 ? 'O' : f > 0 ? `F${f}` : null;

                          if (inCurrent) {
                            markerKind = 'active';
                            fingerBadge = toFingerLabel(currentChordVoicing.fingers[stringIdx]);
                          } else if (anyVoicing) {
                            markerKind = 'note';
                            fingerBadge = toFingerLabel(anyVoicing.fingers[stringIdx]);
                          }
                        } else {
                          activeSeqExercise.steps.forEach((st, idx) => {
                            if (st.stringIndex === stringIdx && st.fret === fret) {
                              cellStepNumbers.push(idx + 1);
                            }
                          });

                          const isActive =
                            currentSeqStep?.stringIndex === stringIdx &&
                            currentSeqStep?.fret === fret;
                          const firstMatchingStep = activeSeqExercise.steps.find(
                            (st) => st.stringIndex === stringIdx && st.fret === fret
                          );

                          if (isActive && currentSeqStep) {
                            markerKind = 'active';
                            badgeText = currentSeqStep.noteName;
                            fingerBadge =
                              currentSeqStep.finger === 0
                                ? 'O'
                                : `F${currentSeqStep.finger}`;
                          } else if (firstMatchingStep) {
                            markerKind = 'note';
                            badgeText = firstMatchingStep.noteName;
                            fingerBadge =
                              firstMatchingStep.finger === 0
                                ? 'O'
                                : `F${firstMatchingStep.finger}`;
                          }
                        }

                        // ONE consistent marker colour (#F4607B) for all exercise notes;
                        // active note is identified strictly by bright glow + slight emphasis.
                        let dotClasses =
                          'opacity-0 group-hover:opacity-80 min-w-[28px] h-[28px] bg-white/80 text-[#2D2654]';
                        const dotStyle: React.CSSProperties = {};

                        if (markerKind === 'active') {
                          dotClasses =
                            'opacity-100 min-w-[36px] h-[36px] px-1.5 scale-110 vibex-active-note-glow';
                          dotStyle.backgroundColor = '#F4607B';
                          dotStyle.color = '#FFFFFF';
                          dotStyle.border = '1.5px solid rgba(255, 255, 255, 0.85)';
                        } else if (markerKind === 'note') {
                          dotClasses = 'opacity-100 min-w-[30px] h-[30px] px-1';
                          dotStyle.backgroundColor = '#F4607B';
                          dotStyle.color = '#FFFFFF';
                          dotStyle.border = '1.5px solid rgba(255, 255, 255, 0.85)';
                        }

                        return (
                          <button
                            key={`cell-${stringIdx}-${fret}`}
                            type="button"
                            data-guitar-cell={`${stringIdx}-${fret}`}
                            data-marker-role={markerKind}
                            data-active={markerKind === 'active' ? 'true' : 'false'}
                            data-step-numbers={
                              cellStepNumbers.length > 0
                                ? cellStepNumbers.join(',')
                                : undefined
                            }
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

                            {/* Clean Note Circle (Uniform single colour; active highlighted with glow only) */}
                            <span
                              className={`relative z-10 rounded-full flex items-center justify-center text-[10px] font-black ${dotClasses}`}
                              style={Object.keys(dotStyle).length > 0 ? dotStyle : undefined}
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
        </div>

        {/* 4. SINGLE PLAY / PAUSE CONTROL & COMPACT BPM STEPPER */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              data-testid="guitar-play-pause-btn"
              onClick={handlePlayPause}
              className="px-5 py-2 rounded-full text-xs font-black text-white flex items-center gap-1.5 cursor-pointer shadow-md transition-transform hover:scale-[1.02]"
              style={{
                background: isPlaying ? '#594EAD' : '#F4607B',
                boxShadow: isPlaying
                  ? '0 4px 14px rgba(89, 78, 173, 0.45)'
                  : '0 4px 14px rgba(244, 96, 123, 0.45)',
              }}
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5 fill-white" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-white" />
                  <span>Play</span>
                </>
              )}
            </button>

            {/* Compact Tempo Stepper */}
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/12 border border-white/20 text-xs font-extrabold">
              <button
                type="button"
                data-testid="guitar-tempo-dec"
                aria-label="Decrease tempo"
                onClick={() => handleAdjustTempo(-5)}
                className="w-6 h-6 rounded-full hover:bg-white/15 flex items-center justify-center cursor-pointer"
              >
                <Minus className="w-3 h-3" />
              </button>
              <span
                data-testid="guitar-tempo-value"
                className="font-mono font-black min-w-[54px] text-center text-[#F6D781]"
              >
                {tempoBpm} BPM
              </span>
              <button
                type="button"
                data-testid="guitar-tempo-inc"
                aria-label="Increase tempo"
                onClick={() => handleAdjustTempo(5)}
                className="w-6 h-6 rounded-full hover:bg-white/15 flex items-center justify-center cursor-pointer"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2 text-[11px] font-bold text-white/80">
            <span className="inline-flex items-center gap-1.5">
              <span
                className="w-2.5 h-2.5 rounded-full bg-[#F4607B] border border-white/85"
                style={{ boxShadow: '0 0 8px 2px rgba(244, 96, 123, 0.9)' }}
              />
              Active Note (Glow)
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
