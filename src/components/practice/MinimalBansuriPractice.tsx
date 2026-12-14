/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Clean Interactive Bansuri Practice
 *
 * Strictly Bansuri-only Practice interface:
 *  - 8 selectable practice categories
 *  - Clean exercise dropdown (+ Ascending / Descending toggle where applicable)
 *  - Compact Bansuri tuning / Sa reference selector
 *  - Complete note sequence visible with active note highlighting
 *  - Interactive 6-hole bamboo bansuri fingering illustration
 *  - Single Play / Pause button + BPM stepper with continuous looping
 */

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, Minus, Pause, Play, Plus } from 'lucide-react';
import { BANSURI_SCALES } from '../../data/curriculumData';
import {
  BANSURI_CATEGORY_META,
  BANSURI_SWARA_SPECS,
  BansuriDirection,
  BansuriExercise,
  BansuriExerciseStep,
  BansuriPracticeCategory,
  computeBansuriStepDurationMs,
  computeBansuriSwaraFrequency,
  getBansuriExercisesByCategory,
  getBansuriExerciseSteps,
} from '../../data/bansuriMinimalPracticeExercises';
import { VibexAudioEngine } from '../../services/audioEngine';
import { PracticeDetectionControls } from './PracticeDetectionControls';

function getStepVelocity(step: BansuriExerciseStep): number {
  if (step.dynamic === 'soft') return 0.45;
  if (step.dynamic === 'strong') return 1.0;
  return 0.78;
}

export const MinimalBansuriPractice: React.FC = () => {
  const [category, setCategory] = useState<BansuriPracticeCategory>('long_notes');
  const [selectedExerciseId, setSelectedExerciseId] = useState<string>('long-basic');
  const [direction, setDirection] = useState<BansuriDirection>('ascending');
  const [selectedScaleId, setSelectedScaleId] = useState<string>(BANSURI_SCALES[0].id);

  // Dropdown state
  const [exerciseDropdownOpen, setExerciseDropdownOpen] = useState<boolean>(false);
  const [scaleDropdownOpen, setScaleDropdownOpen] = useState<boolean>(false);
  const exerciseDropdownRef = useRef<HTMLDivElement | null>(null);
  const scaleDropdownRef = useRef<HTMLDivElement | null>(null);

  // Playback state
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [hasStartedPlayback, setHasStartedPlayback] = useState<boolean>(false);
  const [currentStepIdx, setCurrentStepIdx] = useState<number>(0);
  const [playbackTick, setPlaybackTick] = useState<number>(0);
  const [tempoBpm, setTempoBpm] = useState<number>(60);

  const stepTimerRef = useRef<number | null>(null);
  const stepDeadlineRef = useRef<number>(0);
  const pausedRemainingMsRef = useRef<number | null>(null);
  const suppressNextAudioRef = useRef<boolean>(false);

  const categoryExercises = useMemo(
    () => getBansuriExercisesByCategory(category),
    [category]
  );

  const activeExercise: BansuriExercise = useMemo(() => {
    return (
      categoryExercises.find((ex) => ex.id === selectedExerciseId) ||
      categoryExercises[0]
    );
  }, [categoryExercises, selectedExerciseId]);

  const activeScale = useMemo(() => {
    return BANSURI_SCALES.find((s) => s.id === selectedScaleId) || BANSURI_SCALES[0];
  }, [selectedScaleId]);

  const steps = useMemo(
    () => getBansuriExerciseSteps(activeExercise, direction),
    [activeExercise, direction]
  );

  const safeStepIdx = steps.length > 0 ? currentStepIdx % steps.length : 0;
  const activeStep = steps[safeStepIdx] || steps[0];
  const activeSwaraSpec = BANSURI_SWARA_SPECS[activeStep.swaraId];

  const clearScheduledTimer = useCallback(() => {
    if (stepTimerRef.current !== null) {
      window.clearTimeout(stepTimerRef.current);
      stepTimerRef.current = null;
    }
  }, []);

  // Close dropdowns on outside click
  useEffect(() => {
    const handlePointerDown = (ev: MouseEvent) => {
      const target = ev.target as Node;
      if (
        exerciseDropdownRef.current &&
        !exerciseDropdownRef.current.contains(target)
      ) {
        setExerciseDropdownOpen(false);
      }
      if (
        scaleDropdownRef.current &&
        !scaleDropdownRef.current.contains(target)
      ) {
        setScaleDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, []);

  // Cleanup timer on unmount
  useEffect(() => {
    return () => clearScheduledTimer();
  }, [clearScheduledTimer]);

  const playStepAudio = useCallback(
    (step: BansuriExerciseStep) => {
      const spec = BANSURI_SWARA_SPECS[step.swaraId];
      if (spec.isRest) return;
      const freq = computeBansuriSwaraFrequency(step.swaraId, activeScale.baseFrequency);
      const stepDurationMs = computeBansuriStepDurationMs(tempoBpm, step.durationBeats);
      const noteDurationMs = Math.max(260, Math.round(stepDurationMs * 0.9));
      VibexAudioEngine.getInstance().playInstrumentNote(
        'bansuri',
        freq,
        noteDurationMs,
        getStepVelocity(step)
      );
    },
    [activeScale.baseFrequency, tempoBpm]
  );

  // Audio + continuous loop scheduling
  useEffect(() => {
    clearScheduledTimer();
    if (!isPlaying || steps.length === 0) return;

    const step = steps[safeStepIdx];
    const fullDurationMs = computeBansuriStepDurationMs(tempoBpm, step.durationBeats);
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
      setHasStartedPlayback(false);
      setCurrentStepIdx(0);
      if (typeof nextDefaultBpm === 'number') {
        setTempoBpm(nextDefaultBpm);
      }
    },
    [clearScheduledTimer]
  );

  const handleSelectCategory = (nextCat: BansuriPracticeCategory) => {
    const nextExercises = getBansuriExercisesByCategory(nextCat);
    const first = nextExercises[0];
    setCategory(nextCat);
    if (first) {
      setSelectedExerciseId(first.id);
      if (!first.supportsDirection) {
        setDirection('ascending');
      }
      resetPlayback(first.defaultBpm);
    } else {
      resetPlayback();
    }
    setExerciseDropdownOpen(false);
  };

  const handleSelectExercise = (ex: BansuriExercise) => {
    setSelectedExerciseId(ex.id);
    if (!ex.supportsDirection) {
      setDirection('ascending');
    }
    resetPlayback(ex.defaultBpm);
    setExerciseDropdownOpen(false);
  };

  const handleSelectDirection = (nextDir: BansuriDirection) => {
    if (nextDir === direction) return;
    setDirection(nextDir);
    resetPlayback();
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

  const handleTapStep = (idx: number) => {
    clearScheduledTimer();
    pausedRemainingMsRef.current = null;
    suppressNextAudioRef.current = false;
    setHasStartedPlayback(true);
    setCurrentStepIdx(idx);
    if (isPlaying) {
      setPlaybackTick((t) => t + 1);
    } else {
      playStepAudio(steps[idx]);
    }
  };

  const handleTapHolePreview = () => {
    playStepAudio(activeStep);
  };

  return (
    <section
      data-testid="minimal-bansuri-practice"
      className="w-full max-w-5xl mx-auto flex flex-col gap-4 pb-28 text-white animate-in fade-in duration-200 select-none"
    >
      {/* 1. 8 PRACTICE CATEGORY TABS */}
      <div className="flex flex-wrap items-center gap-2">
        {BANSURI_CATEGORY_META.map((tab) => {
          const isActive = category === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              data-testid={`bansuri-cat-${tab.id}`}
              onClick={() => handleSelectCategory(tab.id)}
              className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#F4607B] text-white shadow-[0_6px_18px_rgba(244,96,123,0.45)]'
                  : 'bg-white/12 text-white/85 border border-white/18 hover:bg-white/20'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* 2. EXERCISE DROPDOWN + ASCENDING/DESCENDING + BANSURI TUNING */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          {/* Exercise Selection Dropdown */}
          <div ref={exerciseDropdownRef} className="relative">
            <button
              type="button"
              data-testid="bansuri-exercise-dropdown"
              aria-haspopup="listbox"
              aria-expanded={exerciseDropdownOpen}
              onClick={() => {
                setExerciseDropdownOpen((v) => !v);
                setScaleDropdownOpen(false);
              }}
              className="min-w-[210px] sm:min-w-[240px] px-4 py-2.5 rounded-full bg-white text-[#594EAD] text-xs sm:text-sm font-black shadow-md flex items-center justify-between gap-2 cursor-pointer"
            >
              <span className="truncate">{activeExercise.name}</span>
              <ChevronDown
                className={`w-4 h-4 text-[#594EAD] shrink-0 transition-transform ${
                  exerciseDropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {exerciseDropdownOpen && (
              <div
                role="listbox"
                aria-label="Select Bansuri Exercise"
                className="absolute left-0 mt-2 w-64 rounded-2xl bg-white text-[#594EAD] shadow-2xl border border-[#594EAD]/15 py-1.5 z-40"
              >
                {categoryExercises.map((ex) => {
                  const selected = ex.id === activeExercise.id;
                  return (
                    <button
                      key={ex.id}
                      type="button"
                      role="option"
                      aria-selected={selected}
                      data-testid={`bansuri-exercise-option-${ex.id}`}
                      onClick={() => handleSelectExercise(ex)}
                      className={`w-full px-4 py-2 text-left text-xs sm:text-sm font-bold flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                        selected
                          ? 'bg-[#F4607B]/12 text-[#F4607B]'
                          : 'hover:bg-[#594EAD]/10 text-[#594EAD]'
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

          {/* Ascending / Descending Toggle (only when supported) */}
          {activeExercise.supportsDirection && (
            <div
              role="group"
              aria-label="Exercise direction"
              className="inline-flex items-center p-1 rounded-full bg-white/12 border border-white/20"
            >
              {(['ascending', 'descending'] as const).map((dir) => {
                const active = direction === dir;
                return (
                  <button
                    key={dir}
                    type="button"
                    data-testid={`bansuri-direction-${dir}`}
                    onClick={() => handleSelectDirection(dir)}
                    className={`px-3 py-1 rounded-full text-xs font-extrabold capitalize transition-all cursor-pointer ${
                      active
                        ? 'bg-[#0EA5E9] text-white shadow-sm'
                        : 'text-white/80 hover:text-white'
                    }`}
                  >
                    {dir}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Bansuri Scale / Sa Reference Selector */}
        <div ref={scaleDropdownRef} className="relative">
          <button
            type="button"
            data-testid="bansuri-scale-dropdown"
            aria-haspopup="listbox"
            aria-expanded={scaleDropdownOpen}
            onClick={() => {
              setScaleDropdownOpen((v) => !v);
              setExerciseDropdownOpen(false);
            }}
            className="px-3.5 py-2 rounded-full bg-white/14 border border-white/22 text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer hover:bg-white/20 transition-colors"
          >
            <span>Sa = {activeScale.basePitchName}</span>
            <span className="text-white/70 hidden sm:inline">
              ({activeScale.name.split(' (')[0]})
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-white/80" />
          </button>

          {scaleDropdownOpen && (
            <div
              role="listbox"
              aria-label="Select Bansuri Tuning"
              className="absolute right-0 mt-2 w-64 rounded-2xl bg-white text-[#594EAD] shadow-2xl border border-[#594EAD]/15 py-1.5 z-40"
            >
              {BANSURI_SCALES.map((scale) => {
                const selected = scale.id === activeScale.id;
                return (
                  <button
                    key={scale.id}
                    type="button"
                    role="option"
                    aria-selected={selected}
                    data-testid={`bansuri-scale-option-${scale.id}`}
                    onClick={() => {
                      setSelectedScaleId(scale.id);
                      setScaleDropdownOpen(false);
                    }}
                    className={`w-full px-4 py-2 text-left text-xs font-bold flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                      selected
                        ? 'bg-[#594EAD]/12 text-[#594EAD]'
                        : 'hover:bg-[#594EAD]/10 text-[#594EAD]'
                    }`}
                  >
                    <span className="truncate">
                      {scale.basePitchName} · {scale.name}
                    </span>
                    {selected && <Check className="w-4 h-4 shrink-0 text-[#594EAD]" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* 3. MAIN PRACTICE STAGE: SELECTED EXERCISE + SEQUENCE + 6-HOLE BANSURI + CONTROLS */}
      <div className="rounded-[28px] bg-[#1E194D]/92 border border-white/18 p-4 sm:p-6 shadow-2xl flex flex-col gap-5">
        {/* Selected Exercise Name & Current Note Indicator */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2
            data-testid="bansuri-selected-exercise-name"
            className="text-base sm:text-lg font-black text-white tracking-tight"
          >
            {activeExercise.name}
            {activeExercise.supportsDirection ? (
              <span className="ml-2 text-xs font-bold text-[#F6D781] capitalize">
                ({direction})
              </span>
            ) : null}
          </h2>

          <div
            data-testid="bansuri-active-swara-badge"
            className="px-3.5 py-1 rounded-full text-xs font-black flex items-center gap-2"
            style={{
              background: activeSwaraSpec.isRest
                ? 'rgba(255,255,255,0.14)'
                : 'rgba(14, 165, 233, 0.22)',
              border: activeSwaraSpec.isRest
                ? '1px solid rgba(255,255,255,0.25)'
                : '1px solid rgba(186, 230, 253, 0.55)',
            }}
          >
            <span>{activeStep.displayLabel}</span>
            {activeSwaraSpec.register && !activeSwaraSpec.isRest && (
              <span className="text-[10px] uppercase tracking-wider text-[#BAE6FD]">
                {activeSwaraSpec.register}
              </span>
            )}
          </div>
        </div>

        {/* Complete Note Sequence */}
        <div
          data-testid="bansuri-note-sequence"
          className="flex flex-wrap items-center gap-1.5 sm:gap-2"
        >
          {steps.map((step, idx) => {
            const spec = BANSURI_SWARA_SPECS[step.swaraId];
            const isActive =
              hasStartedPlayback ? idx === safeStepIdx : idx === safeStepIdx;
            return (
              <React.Fragment key={`${activeExercise.id}-${direction}-${idx}`}>
                <button
                  type="button"
                  data-testid={`bansuri-sequence-step-${idx}`}
                  data-active={isActive ? 'true' : 'false'}
                  onClick={() => handleTapStep(idx)}
                  className={`px-3 py-1.5 rounded-full text-xs sm:text-sm font-black transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#0EA5E9] text-white border border-[#BAE6FD] scale-105 shadow-[0_0_16px_rgba(14,165,233,0.75)]'
                      : spec.isRest
                      ? 'bg-white/10 text-white/70 border border-dashed border-white/25 hover:bg-white/18'
                      : 'bg-[#F4607B]/88 text-white border border-white/30 hover:bg-[#F4607B]'
                  }`}
                >
                  {step.displayLabel}
                </button>
                {step.groupEnd && (
                  <span
                    aria-hidden="true"
                    className="w-px h-5 bg-white/20 mx-0.5"
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Interactive 6-Hole Bansuri Fingering Display */}
        <div
          data-testid="bansuri-fingering-display"
          className="rounded-2xl bg-[#151138]/90 border border-white/14 p-3 sm:p-5 flex flex-col gap-3"
        >
          <div className="w-full overflow-x-auto pb-1">
            <div
              onClick={handleTapHolePreview}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleTapHolePreview();
                }
              }}
              aria-label={`Bansuri fingering for ${activeStep.displayLabel}`}
              className="w-full sm:min-w-[540px] h-16 sm:h-24 rounded-full relative flex items-center justify-between px-2.5 sm:px-8 shadow-xl cursor-pointer"
              style={{
                background:
                  'linear-gradient(180deg, #F6E09D 0%, #D9A84E 48%, #B8802C 88%, #8F5E1B 100%)',
                border: '2px solid rgba(255, 245, 210, 0.7)',
              }}
            >
              {/* Decorative Silk Thread Bindings */}
              <div className="absolute left-[15%] sm:left-[21%] inset-y-0 w-1.5 sm:w-2 bg-[#F4607B]/85 pointer-events-none" />
              <div className="absolute right-2.5 sm:right-6 inset-y-0 w-1.5 sm:w-2 bg-[#594EAD]/80 pointer-events-none" />

              {/* Embouchure Blowhole */}
              <div className="flex flex-col items-center gap-0.5 z-10 shrink-0">
                <div className="w-5 h-3.5 sm:w-9 sm:h-6 rounded-full bg-[#2B1B0E] border-2 border-[#FCEAB6] shadow-inner" />
                <span className="text-[8px] sm:text-[9px] font-black text-[#3B230B] bg-[#FFF5D6]/90 px-1 sm:px-1.5 rounded-full">
                  Blow
                </span>
              </div>

              {/* 6 Playing Holes (Top 1 -> Bottom 6) */}
              <div className="flex items-center gap-1.5 sm:gap-6 md:gap-8 z-10 pr-1.5 sm:pr-5">
                {activeSwaraSpec.holes.map((isClosed, holeIdx) => {
                  const isHalf =
                    !activeSwaraSpec.isRest &&
                    activeSwaraSpec.halfHoleIndex === holeIdx &&
                    !isClosed;
                  const stateLabel = activeSwaraSpec.isRest
                    ? 'open'
                    : isClosed
                    ? 'closed'
                    : isHalf
                    ? 'half'
                    : 'open';

                  return (
                    <div
                      key={holeIdx}
                      data-testid={`bansuri-hole-${holeIdx + 1}`}
                      data-hole-state={stateLabel}
                      className="flex flex-col items-center gap-0.5 sm:gap-1"
                    >
                      <div
                        className={`w-7 h-7 sm:w-11 sm:h-11 rounded-full border-2 flex items-center justify-center transition-all ${
                          isClosed && !activeSwaraSpec.isRest
                            ? 'border-[#BAE6FD] shadow-[0_0_14px_rgba(14,165,233,0.85)] scale-105'
                            : isHalf
                            ? 'border-[#F6D781] shadow-[0_0_12px_rgba(246,215,129,0.7)] scale-105'
                            : 'border-[#FFF7DC] shadow-[inset_0_3px_6px_rgba(0,0,0,0.8)]'
                        }`}
                        style={{
                          background:
                            isClosed && !activeSwaraSpec.isRest
                              ? 'radial-gradient(circle at 35% 35%, #38BDF8, #0369A1)'
                              : isHalf
                              ? 'linear-gradient(90deg, #0EA5E9 50%, #24160A 50%)'
                              : '#24160A',
                        }}
                      >
                        <span className="text-[11px] sm:text-xs font-black text-white">
                          {isClosed && !activeSwaraSpec.isRest
                            ? '●'
                            : isHalf
                            ? '◐'
                            : '○'}
                        </span>
                      </div>
                      <span className="text-[9px] font-black text-[#2D1A06] bg-[#FFF5D6]/85 px-1.5 rounded-full">
                        {holeIdx + 1}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Minimal Fingering Legend */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] font-bold text-white/85">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-[#0EA5E9] border border-[#BAE6FD]" />
              Covered
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                className="w-3 h-3 rounded-full border border-[#F6D781]"
                style={{ background: 'linear-gradient(90deg, #0EA5E9 50%, #24160A 50%)' }}
              />
              Half-Covered
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-[#24160A] border border-[#FFF7DC]" />
              Uncovered
            </span>
          </div>
        </div>

        {/* 4. SINGLE PLAY / PAUSE CONTROL & BPM STEPPER */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            data-testid="bansuri-play-pause-btn"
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
              data-testid="bansuri-tempo-dec"
              aria-label="Decrease tempo"
              onClick={() => handleAdjustTempo(-5)}
              className="w-6 h-6 rounded-full hover:bg-white/15 flex items-center justify-center cursor-pointer"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span
              data-testid="bansuri-tempo-value"
              className="font-mono font-black min-w-[58px] text-center text-[#F6D781]"
            >
              {tempoBpm} BPM
            </span>
            <button
              type="button"
              data-testid="bansuri-tempo-inc"
              aria-label="Increase tempo"
              onClick={() => handleAdjustTempo(5)}
              className="w-6 h-6 rounded-full hover:bg-white/15 flex items-center justify-center cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          <PracticeDetectionControls
            instrument="bansuri"
            saFrequencyHz={activeScale.baseFrequency}
            expectedNotes={
              activeSwaraSpec.isRest
                ? []
                : [
                    VibexAudioEngine.getInstance().frequencyToNote(
                      computeBansuriSwaraFrequency(
                        activeStep.swaraId,
                        activeScale.baseFrequency
                      )
                    ).noteName,
                  ]
            }
            expectedTargetLabel={
              activeSwaraSpec.isRest
                ? 'Rest / Breathe'
                : `${activeStep.displayLabel} (Holes ${
                    activeSwaraSpec.holes
                      .map((c, idx) => (c ? idx + 1 : activeSwaraSpec.halfHoleIndex === idx ? `${idx + 1}½` : null))
                      .filter(Boolean)
                      .join(',') || 'Open'
                  })`
            }
            stepStartedAtMs={
              stepDeadlineRef.current -
              computeBansuriStepDurationMs(tempoBpm, activeStep?.durationBeats ?? 1)
            }
          />
        </div>
      </div>
    </section>
  );
};
