/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Clean Interactive Violin Practice (Beginner Exercise Collection)
 *
 * Strictly Violin-only Practice interface:
 *  - 4 categories: Finger Exercises, Bow Exercises, Scale Exercises, Rhythm Exercises
 *  - Exercise dropdown (+ direction/string/rhythm selectors where applicable)
 *  - Complete note sequence visible with active note highlight
 *  - Interactive 4-string (G, D, A, E) first-position violin fingerboard
 *  - Clean Down-Bow (Π) / Up-Bow (V) indicator
 *  - Single Play / Pause button + BPM stepper (default 60 BPM) with continuous looping
 */

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, Minus, Pause, Play, Plus } from 'lucide-react';
import {
  computeViolinStepDurationMs,
  getViolinExercisesByCategory,
  getViolinNoteFrequency,
  VIOLIN_CATEGORY_META,
  VIOLIN_STRINGS,
  ViolinBowStringFilter,
  ViolinExerciseStep,
  ViolinPracticeCategory,
  ViolinPracticeExercise,
  ViolinRhythmFilter,
  ViolinScaleDirection,
  ViolinStringId,
} from '../../data/violinMinimalPracticeExercises';
import { VibexAudioEngine } from '../../services/audioEngine';
import { PracticeDetectionControls } from './PracticeDetectionControls';

const FINGER_COLUMNS: Array<0 | 1 | 2 | 3 | 4> = [0, 1, 2, 3, 4];

export const MinimalViolinPractice: React.FC = () => {
  const [category, setCategory] = useState<ViolinPracticeCategory>('fingers');
  const [selectedExerciseId, setSelectedExerciseId] = useState<string>('ex-1-open-first-finger');
  const [scaleDirection, setScaleDirection] = useState<ViolinScaleDirection>('both');
  const [bowStringFilter, setBowStringFilter] = useState<ViolinBowStringFilter>('A');
  const [rhythmFilter, setRhythmFilter] = useState<ViolinRhythmFilter>('all');

  // Dropdown
  const [dropdownOpen, setDropdownOpen] = useState<boolean>(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  // Playback
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentStepIdx, setCurrentStepIdx] = useState<number>(0);
  const [playbackTick, setPlaybackTick] = useState<number>(0);
  const [tempoBpm, setTempoBpm] = useState<number>(60);
  const [tappedPos, setTappedPos] = useState<{ stringId: ViolinStringId; finger: number } | null>(null);

  const stepTimerRef = useRef<number | null>(null);
  const stepDeadlineRef = useRef<number>(0);
  const pausedRemainingMsRef = useRef<number | null>(null);
  const suppressNextAudioRef = useRef<boolean>(false);

  const categoryExercises = useMemo(
    () => getViolinExercisesByCategory(category),
    [category]
  );

  const activeExercise: ViolinPracticeExercise = useMemo(() => {
    return (
      categoryExercises.find((ex) => ex.id === selectedExerciseId) ||
      categoryExercises[0]
    );
  }, [categoryExercises, selectedExerciseId]);

  const steps: ViolinExerciseStep[] = useMemo(
    () =>
      activeExercise.buildSteps({
        direction: scaleDirection,
        stringFilter: bowStringFilter,
        rhythmFilter,
      }),
    [activeExercise, scaleDirection, bowStringFilter, rhythmFilter]
  );

  const safeStepIdx = steps.length > 0 ? currentStepIdx % steps.length : 0;
  const activeStep = steps[safeStepIdx] || steps[0];

  // Pressed finger positions (1..4) present anywhere in the exercise
  const exercisePressedPositions = useMemo(() => {
    const map = new Map<string, { noteLabel: string; finger: 1 | 2 | 3 | 4 }>();
    for (const st of steps) {
      if (st.finger > 0) {
        const key = `${st.stringId}-${st.finger}`;
        if (!map.has(key)) {
          map.set(key, {
            noteLabel: st.noteLabel,
            finger: st.finger as 1 | 2 | 3 | 4,
          });
        }
      }
    }
    return map;
  }, [steps]);

  const clearScheduledTimer = useCallback(() => {
    if (stepTimerRef.current !== null) {
      window.clearTimeout(stepTimerRef.current);
      stepTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    const handleOutside = (ev: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(ev.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  useEffect(() => {
    return () => clearScheduledTimer();
  }, [clearScheduledTimer]);

  const playStepAudio = useCallback(
    (step: ViolinExerciseStep) => {
      const freq = getViolinNoteFrequency(step.stringId, step.finger);
      const durationMs = Math.max(
        260,
        Math.round(computeViolinStepDurationMs(tempoBpm, step.durationBeats) * 0.9)
      );
      VibexAudioEngine.getInstance().playInstrumentNote('violin', freq, durationMs, 0.8);
    },
    [tempoBpm]
  );

  // Continuous playback loop with monotonic deadline tracking
  useEffect(() => {
    clearScheduledTimer();
    if (!isPlaying || steps.length === 0) return;

    const step = steps[safeStepIdx];
    const fullDurationMs = computeViolinStepDurationMs(tempoBpm, step.durationBeats);
    const delayMs =
      pausedRemainingMsRef.current !== null
        ? Math.max(120, Math.min(fullDurationMs, pausedRemainingMsRef.current))
        : fullDurationMs;
    pausedRemainingMsRef.current = null;
    stepDeadlineRef.current = performance.now() + delayMs;

    if (suppressNextAudioRef.current) {
      suppressNextAudioRef.current = false;
    } else {
      playStepAudio(step);
    }

    stepTimerRef.current = window.setTimeout(() => {
      stepTimerRef.current = null;
      setCurrentStepIdx((prev) => (prev + 1) % steps.length);
      setPlaybackTick((t) => t + 1);
    }, delayMs);

    return () => clearScheduledTimer();
  }, [
    isPlaying,
    safeStepIdx,
    playbackTick,
    steps,
    tempoBpm,
    playStepAudio,
    clearScheduledTimer,
  ]);

  const resetPlayback = useCallback(
    (nextDefaultBpm?: number) => {
      clearScheduledTimer();
      pausedRemainingMsRef.current = null;
      suppressNextAudioRef.current = false;
      setIsPlaying(false);
      setCurrentStepIdx(0);
      if (typeof nextDefaultBpm === 'number') {
        setTempoBpm(nextDefaultBpm);
      }
    },
    [clearScheduledTimer]
  );

  const handleSelectCategory = (nextCat: ViolinPracticeCategory) => {
    const list = getViolinExercisesByCategory(nextCat);
    const first = list[0];
    setCategory(nextCat);
    if (first) {
      setSelectedExerciseId(first.id);
      resetPlayback(first.defaultBpm);
    } else {
      resetPlayback();
    }
    setDropdownOpen(false);
  };

  const handleSelectExercise = (ex: ViolinPracticeExercise) => {
    setSelectedExerciseId(ex.id);
    resetPlayback(ex.defaultBpm);
    setDropdownOpen(false);
  };

  const handlePlayPause = () => {
    if (isPlaying) {
      const remaining = stepDeadlineRef.current - performance.now();
      pausedRemainingMsRef.current = remaining > 80 ? remaining : null;
      clearScheduledTimer();
      setIsPlaying(false);
      return;
    }
    if (pausedRemainingMsRef.current !== null) {
      suppressNextAudioRef.current = true;
    }
    setIsPlaying(true);
  };

  const handleAdjustTempo = (delta: number) => {
    const prevTempo = tempoBpm;
    const nextTempo = Math.max(40, Math.min(160, prevTempo + delta));
    if (nextTempo === prevTempo) return;

    if (isPlaying) {
      const remaining = Math.max(120, stepDeadlineRef.current - performance.now());
      pausedRemainingMsRef.current = Math.round(remaining * (prevTempo / nextTempo));
      suppressNextAudioRef.current = true;
    } else if (pausedRemainingMsRef.current !== null) {
      pausedRemainingMsRef.current = Math.round(
        pausedRemainingMsRef.current * (prevTempo / nextTempo)
      );
    }
    setTempoBpm(nextTempo);
  };

  const handleTapStep = (idx: number) => {
    clearScheduledTimer();
    pausedRemainingMsRef.current = null;
    suppressNextAudioRef.current = false;
    setCurrentStepIdx(idx);
    if (isPlaying) {
      setPlaybackTick((t) => t + 1);
    } else {
      playStepAudio(steps[idx]);
    }
  };

  const handleTapFingerboard = (stringId: ViolinStringId, finger: 0 | 1 | 2 | 3 | 4) => {
    const freq = getViolinNoteFrequency(stringId, finger);
    setTappedPos({ stringId, finger });
    VibexAudioEngine.getInstance().playInstrumentNote('violin', freq, 650, 0.8);
    window.setTimeout(() => {
      setTappedPos((prev) =>
        prev?.stringId === stringId && prev?.finger === finger ? null : prev
      );
    }, 240);
  };

  return (
    <section
      data-testid="minimal-violin-practice"
      className="w-full max-w-5xl mx-auto flex flex-col gap-4 pb-28 text-white animate-in fade-in duration-200 select-none"
    >
      {/* 1. 4 PRACTICE CATEGORY TABS + EXERCISE DROPDOWN */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          {VIOLIN_CATEGORY_META.map((tab) => {
            const isActive = category === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                data-testid={`violin-cat-${tab.id}`}
                onClick={() => handleSelectCategory(tab.id)}
                className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                  isActive
                    ? 'text-white border border-white/65 shadow-[0_6px_18px_rgba(47,111,174,0.42)]'
                    : 'bg-white/95 text-[#594EAD] border border-white/80 hover:bg-white shadow-sm'
                }`}
                style={
                  isActive
                    ? { background: 'linear-gradient(135deg, #2E6FAE 0%, #5A9AD6 100%)' }
                    : undefined
                }
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Exercise Dropdown */}
        <div ref={dropdownRef} className="relative">
          <button
            type="button"
            data-testid="violin-exercise-dropdown"
            aria-haspopup="listbox"
            aria-expanded={dropdownOpen}
            onClick={() => setDropdownOpen((v) => !v)}
            className="min-w-[230px] sm:min-w-[260px] px-4 py-2.5 rounded-full bg-white/95 border border-[#594EAD]/16 text-[#594EAD] text-xs sm:text-sm font-black shadow-sm flex items-center justify-between gap-2 cursor-pointer"
          >
            <span className="truncate">{activeExercise.name}</span>
            <ChevronDown
              className={`w-4 h-4 text-[#594EAD] shrink-0 transition-transform ${
                dropdownOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {dropdownOpen && (
            <div
              role="listbox"
              aria-label="Select Violin Exercise"
              className="absolute right-0 mt-2 w-72 rounded-2xl bg-white text-[#594EAD] shadow-2xl border border-[#594EAD]/15 py-1.5 z-40"
            >
              {categoryExercises.map((ex) => {
                const selected = ex.id === activeExercise.id;
                return (
                  <button
                    key={ex.id}
                    type="button"
                    role="option"
                    aria-selected={selected}
                    data-testid={`violin-exercise-option-${ex.id}`}
                    onClick={() => handleSelectExercise(ex)}
                    className={`w-full px-4 py-2 text-left text-xs sm:text-sm font-bold flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                      selected
                        ? 'bg-[#F4607B]/12 text-[#F4607B]'
                        : 'hover:bg-[#594EAD]/8 text-[#594EAD]'
                    }`}
                  >
                    <span className="truncate">{ex.name}</span>
                    {selected && <Check className="w-4 h-4 shrink-0 text-[#F4607B]" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Optional Compact Sub-Controls (Scale Direction / Bow String / Rhythm Mode) */}
      {(activeExercise.supportsScaleDirection ||
        activeExercise.supportsBowStringFilter ||
        activeExercise.supportsRhythmFilter) && (
        <div className="flex flex-wrap items-center gap-2">
          {activeExercise.supportsScaleDirection && (
            <div
              role="group"
              aria-label="Scale direction"
              className="inline-flex items-center p-1 rounded-full bg-white/12 border border-white/20"
            >
              {(
                [
                  { id: 'ascending', label: 'Ascending' },
                  { id: 'descending', label: 'Descending' },
                  { id: 'both', label: 'Up & Down' },
                ] as const
              ).map((d) => (
                <button
                  key={d.id}
                  type="button"
                  data-testid={`violin-scale-dir-${d.id}`}
                  onClick={() => {
                    setScaleDirection(d.id);
                    resetPlayback();
                  }}
                  className={`px-3 py-1 rounded-full text-xs font-extrabold transition-all cursor-pointer ${
                    scaleDirection === d.id
                      ? 'bg-[#0EA5E9] text-white shadow-sm'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>
          )}

          {activeExercise.supportsBowStringFilter && (
            <div
              role="group"
              aria-label="Bow string"
              className="inline-flex items-center p-1 rounded-full bg-white/12 border border-white/20"
            >
              {(['A', 'D', 'G', 'E', 'all'] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  data-testid={`violin-bow-string-${s}`}
                  onClick={() => {
                    setBowStringFilter(s);
                    resetPlayback();
                  }}
                  className={`px-3 py-1 rounded-full text-xs font-extrabold transition-all cursor-pointer ${
                    bowStringFilter === s
                      ? 'bg-[#0EA5E9] text-white shadow-sm'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  {s === 'all' ? 'All Strings' : `${s} String`}
                </button>
              ))}
            </div>
          )}

          {activeExercise.supportsRhythmFilter && (
            <div
              role="group"
              aria-label="Rhythm pattern"
              className="inline-flex items-center p-1 rounded-full bg-white/12 border border-white/20"
            >
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'whole', label: 'Whole' },
                  { id: 'half', label: 'Half' },
                  { id: 'quarter', label: 'Quarter' },
                  { id: 'eighth', label: 'Eighth' },
                ] as const
              ).map((r) => (
                <button
                  key={r.id}
                  type="button"
                  data-testid={`violin-rhythm-${r.id}`}
                  onClick={() => {
                    setRhythmFilter(r.id);
                    resetPlayback();
                  }}
                  className={`px-3 py-1 rounded-full text-xs font-extrabold transition-all cursor-pointer ${
                    rhythmFilter === r.id
                      ? 'bg-[#0EA5E9] text-white shadow-sm'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 2. MAIN VIOLIN STAGE */}
      <div className="rounded-[28px] bg-[#1E194D]/92 border border-white/18 p-4 sm:p-6 shadow-2xl flex flex-col gap-4">
        {/* Exercise Name + Active Note & Clean Bow-Direction Indicator */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2
            data-testid="violin-selected-exercise-name"
            className="text-base sm:text-lg font-black text-white tracking-tight"
          >
            {activeExercise.name}
          </h2>

          <div className="flex items-center gap-2">
            {activeStep && (
              <>
                <span
                  data-testid="violin-active-note-badge"
                  className="px-3 py-1 rounded-full bg-[#0EA5E9]/25 border border-[#BAE6FD]/60 text-xs font-black text-white"
                >
                  {activeStep.stringId} String · {activeStep.noteLabel} (Finger {activeStep.finger})
                </span>
                <span
                  data-testid="violin-bow-indicator"
                  data-bow-direction={activeStep.bow}
                  className={`px-3 py-1 rounded-full text-xs font-black border flex items-center gap-1.5 ${
                    activeStep.bow === 'down'
                      ? 'bg-[#F4607B]/25 border-[#F4607B]/70 text-white'
                      : 'bg-[#F6D781]/20 border-[#F6D781]/70 text-[#F6D781]'
                  }`}
                >
                  <span className="font-mono text-sm leading-none">
                    {activeStep.bow === 'down' ? 'Π' : 'V'}
                  </span>
                  <span>{activeStep.bow === 'down' ? 'Down-Bow' : 'Up-Bow'}</span>
                </span>
              </>
            )}
          </div>
        </div>

        {/* Complete Note Sequence */}
        <div
          data-testid="violin-note-sequence"
          className="flex flex-wrap items-center gap-1.5"
        >
          {steps.map((st, idx) => {
            const isActive = idx === safeStepIdx;
            return (
              <React.Fragment key={`${activeExercise.id}-${idx}`}>
                <button
                  type="button"
                  data-testid={`violin-sequence-step-${idx}`}
                  data-active={isActive ? 'true' : 'false'}
                  onClick={() => handleTapStep(idx)}
                  className={`px-2.5 py-1 rounded-full text-xs font-black transition-all cursor-pointer flex items-center gap-1 ${
                    isActive
                      ? 'bg-[#0EA5E9] text-white border border-[#BAE6FD] scale-105 shadow-[0_0_14px_rgba(14,165,233,0.75)]'
                      : 'bg-[#F4607B]/85 text-white border border-white/25 hover:bg-[#F4607B]'
                  }`}
                >
                  <span>{st.noteLabel}</span>
                  <span className="text-[10px] opacity-80">{st.finger}</span>
                </button>
                {st.groupEnd && (
                  <span aria-hidden="true" className="w-px h-5 bg-white/20 mx-0.5" />
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Interactive 4-String Violin Fingerboard (G, D, A, E) */}
        <div
          data-testid="violin-fingerboard"
          className="rounded-2xl border border-white/15 p-3 sm:p-4 shadow-inner"
          style={{
            background:
              'linear-gradient(180deg, #2D1F18 0%, #241712 50%, #1C110D 100%)',
          }}
        >
          {/* Finger Column Header */}
          <div className="grid grid-cols-[52px_1fr] items-center mb-2 text-[10px] font-black uppercase tracking-wider text-white/65">
            <span className="text-center">String</span>
            <div className="grid grid-cols-5 text-center">
              <span>Open (0)</span>
              <span>Finger 1</span>
              <span>Finger 2</span>
              <span>Finger 3</span>
              <span>Finger 4</span>
            </div>
          </div>

          {/* 4 Strings: G, D, A, E */}
          <div className="flex flex-col gap-2.5">
            {VIOLIN_STRINGS.map((str) => {
              const isOpenActive =
                activeStep?.stringId === str.id && activeStep?.finger === 0;

              return (
                <div
                  key={str.id}
                  data-testid={`violin-string-row-${str.id}`}
                  data-open-active={isOpenActive ? 'true' : 'false'}
                  className="grid grid-cols-[52px_1fr] items-center"
                >
                  {/* String Label */}
                  <div className="flex items-center justify-center">
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black border transition-all ${
                        isOpenActive
                          ? 'bg-[#0EA5E9] text-white border-[#BAE6FD] shadow-[0_0_14px_rgba(14,165,233,0.85)]'
                          : 'bg-white/10 text-white border-white/20'
                      }`}
                    >
                      {str.label}
                    </span>
                  </div>

                  {/* Fingerboard Track (Open + Fingers 1..4) */}
                  <div className="relative grid grid-cols-5 items-center h-11 sm:h-12 rounded-xl bg-black/25 border border-white/10">
                    {/* Continuous Metallic String Wire */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 pointer-events-none transition-all"
                      style={{
                        height: `${isOpenActive ? str.gaugePx + 1.5 : str.gaugePx}px`,
                        background: isOpenActive
                          ? '#0EA5E9'
                          : 'linear-gradient(90deg, #B8A58B, #F4E7D2, #A89276)',
                        boxShadow: isOpenActive
                          ? '0 0 14px rgba(14, 165, 233, 0.9)'
                          : 'none',
                      }}
                    />

                    {FINGER_COLUMNS.map((finger) => {
                      const pos = str.positions[finger];
                      const isActivePos =
                        activeStep?.stringId === str.id && activeStep?.finger === finger;
                      const isPressedInExercise =
                        finger > 0 && exercisePressedPositions.has(`${str.id}-${finger}`);
                      const isOpenInExercise =
                        finger === 0 &&
                        steps.some((st) => st.stringId === str.id && st.finger === 0);
                      const isTapped =
                        tappedPos?.stringId === str.id && tappedPos?.finger === finger;

                      // For open strings (finger 0), highlight the string without a pressed finger dot on 1..4
                      const showMarker =
                        (finger === 0 && (isActivePos || isOpenInExercise)) ||
                        (finger > 0 && (isActivePos || isPressedInExercise));

                      return (
                        <button
                          key={`${str.id}-${finger}`}
                          type="button"
                          data-testid={`violin-cell-${str.id}-${finger}`}
                          data-active={isActivePos ? 'true' : 'false'}
                          data-in-exercise={showMarker ? 'true' : 'false'}
                          aria-label={`${str.label} string, finger ${finger}, ${pos.noteName}`}
                          onClick={() => handleTapFingerboard(str.id, finger)}
                          className={`relative h-full flex items-center justify-center cursor-pointer group ${
                            finger === 0
                              ? 'border-r-[3px] border-[#E8D5B7]/70'
                              : 'border-r border-white/10 last:border-r-0'
                          }`}
                        >
                          {showMarker ? (
                            <span
                              className={`relative z-10 px-2 py-1 rounded-full text-[10px] sm:text-xs font-black flex items-center gap-1 transition-all ${
                                isActivePos
                                  ? 'bg-[#0EA5E9] text-white border border-[#BAE6FD] scale-110 shadow-[0_0_16px_rgba(14,165,233,0.9)]'
                                  : 'bg-[#F4607B] text-white border border-white/80'
                              }`}
                            >
                              <span>{pos.shortNote}</span>
                              <span className="px-1 rounded-full bg-black/30 text-[9px] text-[#F6D781]">
                                {finger}
                              </span>
                            </span>
                          ) : (
                            <span
                              className={`relative z-10 px-1.5 py-0.5 rounded-full text-[9px] font-bold transition-opacity ${
                                isTapped
                                  ? 'opacity-100 bg-white text-[#594EAD]'
                                  : 'opacity-0 group-hover:opacity-75 bg-white/80 text-[#594EAD]'
                              }`}
                            >
                              {pos.shortNote}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 3. SINGLE PLAY / PAUSE CONTROL & BPM STEPPER */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            data-testid="violin-play-pause-btn"
            onClick={handlePlayPause}
            className="px-5 py-2.5 rounded-full text-xs sm:text-sm font-black text-white flex items-center gap-2 cursor-pointer shadow-md transition-transform hover:scale-[1.02]"
            style={{
              background: isPlaying ? '#594EAD' : '#F4607B',
              boxShadow: isPlaying
                ? '0 4px 14px rgba(89, 78, 173, 0.45)'
                : '0 4px 14px rgba(244, 96, 123, 0.45)',
            }}
          >
            {isPlaying ? (
              <>
                <Pause className="w-4 h-4 fill-white" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-white" />
                <span>Play</span>
              </>
            )}
          </button>

          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/12 border border-white/20 text-xs font-extrabold">
            <button
              type="button"
              data-testid="violin-tempo-dec"
              aria-label="Decrease tempo"
              onClick={() => handleAdjustTempo(-5)}
              className="w-6 h-6 rounded-full hover:bg-white/15 flex items-center justify-center cursor-pointer"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span
              data-testid="violin-tempo-value"
              className="font-mono font-black min-w-[58px] text-center text-[#F6D781]"
            >
              {tempoBpm} BPM
            </span>
            <button
              type="button"
              data-testid="violin-tempo-inc"
              aria-label="Increase tempo"
              onClick={() => handleAdjustTempo(5)}
              className="w-6 h-6 rounded-full hover:bg-white/15 flex items-center justify-center cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          <PracticeDetectionControls
            instrument="violin"
            expectedNotes={activeStep ? [activeStep.noteLabel] : []}
            expectedTargetLabel={
              activeStep
                ? `${activeStep.stringId} String · ${activeStep.noteLabel} (F${activeStep.finger})`
                : undefined
            }
            stepStartedAtMs={
              stepDeadlineRef.current -
              computeViolinStepDurationMs(tempoBpm, activeStep?.durationBeats ?? 1)
            }
          />
        </div>
      </div>
    </section>
  );
};
