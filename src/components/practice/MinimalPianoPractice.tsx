/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Clean Interactive Piano Practice (9 Progressive Beginner Levels)
 *
 * Strictly Piano-only Practice interface:
 *  - 3 categories: Finger Exercises, Scale Exercises, Chord Exercises
 *  - Exercise dropdown + compact hand/direction/pattern selectors
 *  - Realistic C3–E5 piano keyboard with white & black keys
 *  - All exercise notes marked with RH/LH finger numbers; active/held keys glow VIBEX blue
 *  - Current & Next key indication
 *  - Single Play / Pause button + BPM stepper (default 60 BPM) with continuous looping
 */

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, Minus, Pause, Play, Plus } from 'lucide-react';
import {
  computePianoStepDurationMs,
  getPianoExercisesByCategory,
  Level7PatternMode,
  PIANO_CATEGORY_META,
  PIANO_KEY_MAP,
  PIANO_KEYBOARD_KEYS,
  PianoHandMode,
  PianoKeyAction,
  PianoPracticeCategory,
  PianoPracticeExercise,
  PianoScaleDirection,
} from '../../data/pianoMinimalPracticeExercises';
import { VibexAudioEngine } from '../../services/audioEngine';
import { PracticeDetectionControls } from './PracticeDetectionControls';

const WHITE_KEYS = PIANO_KEYBOARD_KEYS.filter((k) => !k.isBlack);
const BLACK_KEYS = PIANO_KEYBOARD_KEYS.filter((k) => k.isBlack);
const WHITE_KEY_COUNT = WHITE_KEYS.length; // 17 (C3..E5)

function formatStepSummary(actions: PianoKeyAction[]): string {
  if (actions.length === 0) return '—';
  const rh = actions.filter((a) => a.hand === 'right');
  const lh = actions.filter((a) => a.hand === 'left');
  const parts: string[] = [];
  if (lh.length > 0) {
    const label = lh.map((a) => `${a.note}(${a.finger})`).join('+');
    const held = lh.some((a) => a.isSustainedHold || a.isHoldStart) ? ' Hold' : '';
    parts.push(`LH: ${label}${held}`);
  }
  if (rh.length > 0) {
    const label = rh.map((a) => `${a.note}(${a.finger})`).join('+');
    const held = rh.some((a) => a.isSustainedHold || a.isHoldStart) ? ' Hold' : '';
    parts.push(`RH: ${label}${held}`);
  }
  return parts.join(' · ');
}

export const MinimalPianoPractice: React.FC = () => {
  const [category, setCategory] = useState<PianoPracticeCategory>('fingers');
  const [selectedExerciseId, setSelectedExerciseId] = useState<string>('level-1-five-finger-walk');
  const [handMode, setHandMode] = useState<PianoHandMode>('right');
  const [direction, setDirection] = useState<PianoScaleDirection>('both');
  const [level7Mode, setLevel7Mode] = useState<Level7PatternMode>('combined');

  // Dropdown
  const [dropdownOpen, setDropdownOpen] = useState<boolean>(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  // Playback
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [hasStartedPlayback, setHasStartedPlayback] = useState<boolean>(false);
  const [currentStepIdx, setCurrentStepIdx] = useState<number>(0);
  const [playbackTick, setPlaybackTick] = useState<number>(0);
  const [tempoBpm, setTempoBpm] = useState<number>(60);
  const [tappedKey, setTappedKey] = useState<string | null>(null);

  const stepTimerRef = useRef<number | null>(null);
  const stepDeadlineRef = useRef<number>(0);
  const pausedRemainingMsRef = useRef<number | null>(null);
  const suppressNextAudioRef = useRef<boolean>(false);

  const categoryExercises = useMemo(
    () => getPianoExercisesByCategory(category),
    [category]
  );

  const activeExercise: PianoPracticeExercise = useMemo(() => {
    return (
      categoryExercises.find((ex) => ex.id === selectedExerciseId) ||
      categoryExercises[0]
    );
  }, [categoryExercises, selectedExerciseId]);

  const effectiveHand: PianoHandMode = useMemo(() => {
    if (activeExercise.supportedHands.includes(handMode)) return handMode;
    return activeExercise.supportedHands[0];
  }, [activeExercise, handMode]);

  const steps = useMemo(
    () =>
      activeExercise.buildSteps({
        hand: effectiveHand,
        direction,
        level7Mode,
      }),
    [activeExercise, effectiveHand, direction, level7Mode]
  );

  const safeStepIdx = steps.length > 0 ? currentStepIdx % steps.length : 0;
  const currentStep = steps[safeStepIdx] || steps[0];
  const nextStep = steps.length > 0 ? steps[(safeStepIdx + 1) % steps.length] : null;

  // Map every key in the entire exercise to its base RH/LH finger badges
  const exerciseKeyBadges = useMemo(() => {
    const map = new Map<string, { rhFinger?: number; lhFinger?: number }>();
    for (const step of steps) {
      for (const action of step.keys) {
        const prev = map.get(action.note) || {};
        if (action.hand === 'right' && prev.rhFinger === undefined) {
          prev.rhFinger = action.finger;
        }
        if (action.hand === 'left' && prev.lhFinger === undefined) {
          prev.lhFinger = action.finger;
        }
        map.set(action.note, prev);
      }
    }
    return map;
  }, [steps]);

  // Active keys for the current step (always shown on currentStep so learner knows starting key)
  const activeKeyMap = useMemo(() => {
    const map = new Map<
      string,
      { rhFinger?: number; lhFinger?: number; isHeld: boolean }
    >();
    if (!currentStep) return map;
    for (const action of currentStep.keys) {
      const prev = map.get(action.note) || { isHeld: false };
      if (action.hand === 'right') prev.rhFinger = action.finger;
      if (action.hand === 'left') prev.lhFinger = action.finger;
      if (action.isSustainedHold || action.isHoldStart) prev.isHeld = true;
      map.set(action.note, prev);
    }
    return map;
  }, [currentStep]);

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
    (stepIndex: number) => {
      const step = steps[stepIndex];
      if (!step) return;
      const engine = VibexAudioEngine.getInstance();
      for (const action of step.keys) {
        if (action.isSustainedHold) continue; // Already sounding from isHoldStart
        const spec = PIANO_KEY_MAP[action.note];
        if (!spec) continue;
        const beats = action.soundBeats ?? step.durationBeats;
        const durationMs = Math.max(
          260,
          Math.round(computePianoStepDurationMs(tempoBpm, beats) * 0.92)
        );
        const velocity = action.isHoldStart ? 0.58 : 0.8;
        engine.playInstrumentNote('keyboard', spec.freq, durationMs, velocity);
      }
    },
    [steps, tempoBpm]
  );

  // Playback loop with drift-free deadline tracking
  useEffect(() => {
    clearScheduledTimer();
    if (!isPlaying || steps.length === 0) return;

    const step = steps[safeStepIdx];
    const fullDurationMs = computePianoStepDurationMs(tempoBpm, step.durationBeats);
    const delayMs =
      pausedRemainingMsRef.current !== null
        ? Math.max(120, Math.min(fullDurationMs, pausedRemainingMsRef.current))
        : fullDurationMs;
    pausedRemainingMsRef.current = null;
    stepDeadlineRef.current = performance.now() + delayMs;

    if (suppressNextAudioRef.current) {
      suppressNextAudioRef.current = false;
    } else {
      playStepAudio(safeStepIdx);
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
      setHasStartedPlayback(false);
      setCurrentStepIdx(0);
      if (typeof nextDefaultBpm === 'number') {
        setTempoBpm(nextDefaultBpm);
      }
    },
    [clearScheduledTimer]
  );

  const handleSelectCategory = (nextCat: PianoPracticeCategory) => {
    const list = getPianoExercisesByCategory(nextCat);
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

  const handleSelectExercise = (ex: PianoPracticeExercise) => {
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
    setHasStartedPlayback(true);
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

  const handleKeyTap = (note: string) => {
    const spec = PIANO_KEY_MAP[note];
    if (!spec) return;
    setTappedKey(note);
    VibexAudioEngine.getInstance().playInstrumentNote('keyboard', spec.freq, 650, 0.8);
    window.setTimeout(() => {
      setTappedKey((prev) => (prev === note ? null : prev));
    }, 240);
  };

  return (
    <section
      data-testid="minimal-piano-practice"
      className="w-full max-w-5xl mx-auto flex flex-col gap-4 pb-28 text-white animate-in fade-in duration-200 select-none"
    >
      {/* 1. 3 PRACTICE CATEGORY TABS + EXERCISE DROPDOWN */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          {PIANO_CATEGORY_META.map((tab) => {
            const isActive = category === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                data-testid={`piano-cat-${tab.id}`}
                onClick={() => handleSelectCategory(tab.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#F26B4F] text-white shadow-[0_6px_18px_rgba(244,96,123,0.45)]'
                    : 'bg-white/12 text-white/85 border border-white/18 hover:bg-white/20'
                }`}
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
            data-testid="piano-exercise-dropdown"
            aria-haspopup="listbox"
            aria-expanded={dropdownOpen}
            onClick={() => setDropdownOpen((v) => !v)}
            className="min-w-[230px] sm:min-w-[260px] px-4 py-2.5 rounded-full bg-white text-[#183B63] text-xs sm:text-sm font-black shadow-md flex items-center justify-between gap-2 cursor-pointer"
          >
            <span className="truncate">{activeExercise.name}</span>
            <ChevronDown
              className={`w-4 h-4 text-[#183B63] shrink-0 transition-transform ${
                dropdownOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {dropdownOpen && (
            <div
              role="listbox"
              aria-label="Select Piano Exercise"
              className="absolute right-0 mt-2 w-72 rounded-2xl bg-white text-[#183B63] shadow-2xl border border-[#183B63]/15 py-1.5 z-40"
            >
              {categoryExercises.map((ex) => {
                const selected = ex.id === activeExercise.id;
                return (
                  <button
                    key={ex.id}
                    type="button"
                    role="option"
                    aria-selected={selected}
                    data-testid={`piano-exercise-option-${ex.id}`}
                    onClick={() => handleSelectExercise(ex)}
                    className={`w-full px-4 py-2 text-left text-xs sm:text-sm font-bold flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                      selected
                        ? 'bg-[#F26B4F]/12 text-[#F26B4F]'
                        : 'hover:bg-[#183B63]/10 text-[#183B63]'
                    }`}
                  >
                    <span className="truncate">{ex.name}</span>
                    {selected && <Check className="w-4 h-4 shrink-0 text-[#F26B4F]" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* 2. COMPACT HAND / DIRECTION / PATTERN SELECTORS */}
      <div className="flex flex-wrap items-center gap-2">
        {activeExercise.supportedHands.length > 1 ? (
          <div
            role="group"
            aria-label="Hand selection"
            className="inline-flex items-center p-1 rounded-full bg-white/12 border border-white/20"
          >
            {activeExercise.supportedHands.map((h) => {
              const active = effectiveHand === h;
              const label =
                h === 'right' ? 'Right Hand' : h === 'left' ? 'Left Hand' : 'Both Hands';
              return (
                <button
                  key={h}
                  type="button"
                  data-testid={`piano-hand-${h}`}
                  onClick={() => {
                    setHandMode(h);
                    resetPlayback();
                  }}
                  className={`px-3 py-1 rounded-full text-xs font-extrabold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#0EA5E9] text-white shadow-sm'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        ) : (
          <span className="px-3 py-1.5 rounded-full bg-white/12 border border-white/20 text-xs font-extrabold text-[#FFF1A8]">
            Both Hands
          </span>
        )}

        {activeExercise.supportsDirection && (
          <div
            role="group"
            aria-label="Direction selection"
            className="inline-flex items-center p-1 rounded-full bg-white/12 border border-white/20"
          >
            {(
              [
                { id: 'ascending', label: 'Ascending' },
                { id: 'descending', label: 'Descending' },
                { id: 'both', label: 'Up & Down' },
              ] as const
            ).map((d) => {
              const active = direction === d.id;
              return (
                <button
                  key={d.id}
                  type="button"
                  data-testid={`piano-dir-${d.id}`}
                  onClick={() => {
                    setDirection(d.id);
                    resetPlayback();
                  }}
                  className={`px-3 py-1 rounded-full text-xs font-extrabold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#183B63] text-white shadow-sm'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  {d.label}
                </button>
              );
            })}
          </div>
        )}

        {activeExercise.isLevel7ChordSuite && (
          <div
            role="group"
            aria-label="Chord pattern mode"
            className="inline-flex items-center p-1 rounded-full bg-white/12 border border-white/20"
          >
            {(
              [
                { id: 'combined', label: 'All' },
                { id: 'blocked', label: 'Blocked Chords' },
                { id: 'arpeggio', label: 'Arpeggio' },
                { id: 'progression', label: 'C–F–G–C' },
              ] as const
            ).map((m) => {
              const active = level7Mode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  data-testid={`piano-l7-${m.id}`}
                  onClick={() => {
                    setLevel7Mode(m.id);
                    resetPlayback();
                  }}
                  className={`px-3 py-1 rounded-full text-xs font-extrabold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#183B63] text-white shadow-sm'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  {m.label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* 3. MAIN PIANO STAGE */}
      <div className="rounded-[28px] bg-[#1E194D]/92 border border-white/18 p-4 sm:p-6 shadow-2xl flex flex-col gap-4">
        {/* Exercise Name + Current & Next Key Indication */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2
            data-testid="piano-selected-exercise-name"
            className="text-base sm:text-lg font-black text-white tracking-tight"
          >
            {activeExercise.name}
          </h2>

          <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold">
            <span
              data-testid="piano-now-indicator"
              className="px-3 py-1 rounded-full bg-[#0EA5E9]/25 border border-[#BAE6FD]/60 text-white"
            >
              NOW: {currentStep ? formatStepSummary(currentStep.keys) : '—'}
            </span>
            {nextStep && (
              <span
                data-testid="piano-next-indicator"
                className="px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white/85"
              >
                NEXT: {formatStepSummary(nextStep.keys)}
              </span>
            )}
          </div>
        </div>

        {/* Interactive Piano Keyboard (C3 - E5) */}
        <div
          data-testid="piano-keyboard-container"
          className="w-full overflow-x-auto pb-1"
        >
          <div className="relative min-w-[680px] h-52 sm:h-60 rounded-2xl bg-[#110E2D] border border-white/18 p-2.5 shadow-inner">
            <div className="relative w-full h-full flex gap-[3px]">
              {/* White Keys */}
              {WHITE_KEYS.map((keySpec) => {
                const base = exerciseKeyBadges.get(keySpec.note);
                const active = activeKeyMap.get(keySpec.note);
                const isActive = Boolean(active);
                const isInExercise = Boolean(base);
                const isTapped = tappedKey === keySpec.note;

                const showRh = active?.rhFinger ?? base?.rhFinger;
                const showLh = active?.lhFinger ?? base?.lhFinger;

                return (
                  <button
                    key={keySpec.note}
                    type="button"
                    data-testid={`piano-key-${keySpec.note}`}
                    data-active={isActive ? 'true' : 'false'}
                    data-held={active?.isHeld ? 'true' : 'false'}
                    data-in-exercise={isInExercise ? 'true' : 'false'}
                    aria-label={`Piano key ${keySpec.note}`}
                    onClick={() => handleKeyTap(keySpec.note)}
                    className={`relative flex-1 h-full rounded-b-xl border flex flex-col items-center justify-end pb-2 transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#0EA5E9] text-white border-[#BAE6FD] shadow-[0_0_20px_rgba(14,165,233,0.8)] z-10'
                        : isTapped
                        ? 'bg-[#DBEAFE] text-[#1E194D] border-[#93C5FD]'
                        : 'bg-[#FFFDF9] hover:bg-[#F3F0FF] text-[#183B63] border-[#D8D4EE]'
                    }`}
                  >
                    {/* Finger Badges (RH / LH clearly distinguished) */}
                    {(showLh !== undefined || showRh !== undefined) && (
                      <div className="flex flex-col items-center gap-0.5 mb-1.5">
                        {showRh !== undefined && (
                          <span
                            data-testid={`piano-finger-rh-${keySpec.note}`}
                            className={`px-1.5 py-0.5 rounded-full text-[9px] font-black leading-none ${
                              active?.rhFinger !== undefined
                                ? 'bg-white text-[#0369A1]'
                                : 'bg-[#F26B4F] text-white'
                            }`}
                          >
                            R{showRh}
                          </span>
                        )}
                        {showLh !== undefined && (
                          <span
                            data-testid={`piano-finger-lh-${keySpec.note}`}
                            className={`px-1.5 py-0.5 rounded-full text-[9px] font-black leading-none ${
                              active?.lhFinger !== undefined
                                ? 'bg-[#FFF1A8] text-[#183B63]'
                                : 'bg-[#183B63] text-white'
                            }`}
                          >
                            L{showLh}
                          </span>
                        )}
                      </div>
                    )}

                    {/* Held indicator */}
                    {active?.isHeld && (
                      <span className="mb-1 px-1 py-0.5 rounded bg-white/25 text-[8px] font-black uppercase tracking-wider text-white">
                        Hold
                      </span>
                    )}

                    {/* Key Label */}
                    <span
                      className={`text-[10px] font-black ${
                        isActive
                          ? 'text-white'
                          : keySpec.note === 'C4'
                          ? 'text-[#F26B4F]'
                          : 'text-[#183B63]/80'
                      }`}
                    >
                      {keySpec.note}
                    </span>
                  </button>
                );
              })}

              {/* Black Keys Overlay */}
              {BLACK_KEYS.map((keySpec) => {
                const leftPct = ((keySpec.whiteIndex + 0.68) / WHITE_KEY_COUNT) * 100;
                const widthPct = (0.62 / WHITE_KEY_COUNT) * 100;
                const isTapped = tappedKey === keySpec.note;

                return (
                  <button
                    key={keySpec.note}
                    type="button"
                    data-testid={`piano-key-${keySpec.note}`}
                    aria-label={`Piano key ${keySpec.note}`}
                    onClick={() => handleKeyTap(keySpec.note)}
                    style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                    className={`absolute top-0 h-[58%] rounded-b-lg border border-[#3E376E] z-20 flex items-end justify-center pb-1.5 shadow-md transition-colors cursor-pointer ${
                      isTapped
                        ? 'bg-[#0EA5E9] text-white'
                        : 'bg-gradient-to-b from-[#2B2552] to-[#13102B] text-white/60 hover:from-[#3A326E]'
                    }`}
                  >
                    <span className="text-[8px] font-bold">{keySpec.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Minimal Hand Legend + Play/Pause & BPM Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              data-testid="piano-play-pause-btn"
              onClick={handlePlayPause}
              className="px-5 py-2.5 rounded-full text-xs sm:text-sm font-black text-white flex items-center gap-2 cursor-pointer shadow-md transition-transform hover:scale-[1.02]"
              style={{
                background: isPlaying ? '#183B63' : '#F26B4F',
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
                data-testid="piano-tempo-dec"
                aria-label="Decrease tempo"
                onClick={() => handleAdjustTempo(-5)}
                className="w-6 h-6 rounded-full hover:bg-white/15 flex items-center justify-center cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span
                data-testid="piano-tempo-value"
                className="font-mono font-black min-w-[58px] text-center text-[#FFF1A8]"
              >
                {tempoBpm} BPM
              </span>
              <button
                type="button"
                data-testid="piano-tempo-inc"
                aria-label="Increase tempo"
                onClick={() => handleAdjustTempo(5)}
                className="w-6 h-6 rounded-full hover:bg-white/15 flex items-center justify-center cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <PracticeDetectionControls
              instrument="keyboard"
              expectedNotes={currentStep ? currentStep.keys.map((k) => k.note) : []}
              expectedTargetLabel={
                currentStep ? formatStepSummary(currentStep.keys) : undefined
              }
              stepStartedAtMs={
                stepDeadlineRef.current -
                computePianoStepDurationMs(tempoBpm, currentStep?.durationBeats ?? 1)
              }
            />
          </div>

          {/* Minimal Finger Legend */}
          <div className="flex flex-wrap items-center gap-3 text-[11px] font-bold text-white/85">
            <span className="inline-flex items-center gap-1">
              <span className="px-1.5 py-0.5 rounded-full bg-[#F26B4F] text-white text-[9px] font-black">
                R1–5
              </span>
              Right Hand
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="px-1.5 py-0.5 rounded-full bg-[#183B63] text-white text-[9px] font-black">
                L1–5
              </span>
              Left Hand
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-3 h-3 rounded bg-[#0EA5E9] border border-[#BAE6FD]" />
              Current Key
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
