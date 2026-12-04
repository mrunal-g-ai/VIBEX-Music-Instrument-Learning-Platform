/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ChevronDown,
  Maximize2,
  Minimize2,
  RotateCw,
  Settings,
  Volume2,
  X,
} from 'lucide-react';
import {
  ArrangementNote,
  NoteFeedbackState,
  SongArrangement,
  SongLearningMode,
  SongRecord,
  SongSectionData,
} from '../../types/songs';
import { InstrumentType } from '../../types/vibex';
import { AudioAssetManager } from '../../services/songs/AudioAssetManager';
import { PlaybackSynchronizer } from '../../services/songs/PlaybackSynchronizer';
import {
  EvaluatedPerformanceMetrics,
  PerformanceEvaluator,
} from '../../services/songs/PerformanceEvaluator';
import { VibexAudioEngine } from '../../services/audioEngine';
import {
  recordSongPerformance,
  saveSongProgress,
} from '../../services/vibexApiClient';
import { SongSectionTimeline } from './SongSectionTimeline';
import { PlaybackControls } from './PlaybackControls';
import { PerformanceFeedback } from './PerformanceFeedback';
import { LearningMode } from './LearningMode';
import { PracticeMode } from './PracticeMode';
import { PerformanceMode } from './PerformanceMode';
import { GuitarTablature } from './GuitarTablature';
import { PianoRoll } from './PianoRoll';
import { ViolinNotation } from './ViolinNotation';
import { BansuriFingeringGuide } from './BansuriFingeringGuide';
import { INSTRUMENT_UI_META, getSongGradient } from './songUiHelpers';

interface SongLearningShellProps {
  song: SongRecord;
  initialInstrument: InstrumentType;
  initialMode: SongLearningMode;
  onExit: () => void;
  onSwitchInstrument?: (inst: InstrumentType) => void;
}

const SPEED_STEPS = [0.5, 0.75, 1, 1.25];

const EMPTY_EVAL: EvaluatedPerformanceMetrics = {
  hasRealInput: false,
  accuracyPct: 0,
  correctCount: 0,
  timingWarnCount: 0,
  missedCount: 0,
  upcomingCount: 0,
  latestFeedbackLabel: 'Tap notes or enable mic',
  latestFeedbackColor: 'neutral',
  perNoteStatus: {},
};

function toFeedbackMap(perNoteStatus: Record<number, NoteFeedbackState>): Map<number, NoteFeedbackState> {
  const m = new Map<number, NoteFeedbackState>();
  for (const [k, v] of Object.entries(perNoteStatus)) {
    m.set(Number(k), v);
  }
  return m;
}

export const SongLearningShell: React.FC<SongLearningShellProps> = ({
  song,
  initialInstrument,
  initialMode,
  onExit,
  onSwitchInstrument,
}) => {
  const [instrument, setInstrument] = useState<InstrumentType>(initialInstrument);
  const [mode, setMode] = useState<SongLearningMode>(initialMode);
  const [speed, setSpeed] = useState<number>(initialMode === 'learn' ? 0.75 : 1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTimeSec, setCurrentTimeSec] = useState(0);
  const [activeNoteIndex, setActiveNoteIndex] = useState<number | null>(null);
  const [activeSectionName, setActiveSectionName] = useState<string | null>(null);
  const [loopSection, setLoopSection] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.85);
  const [micActive, setMicActive] = useState(false);
  const [micUsedInSession, setMicUsedInSession] = useState(false);
  const [lastDetectedNote, setLastDetectedNote] = useState<string | null>(null);
  const [showSettings, setShowSettings] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [dismissedRotatePrompt, setDismissedRotatePrompt] = useState(false);
  const [isPortraitMobile, setIsPortraitMobile] = useState(false);
  const [noiseGateRms, setNoiseGateRms] = useState(0.015);
  const [showPerfModal, setShowPerfModal] = useState(false);
  const [savedToServer, setSavedToServer] = useState(false);

  const initialCompleted = useMemo(
    () => song.learningProgress?.[instrument]?.completed_sections ?? ['Intro'],
    [song, instrument]
  );
  const [completedSections, setCompletedSections] = useState<string[]>(initialCompleted);
  const [evaluation, setEvaluation] = useState<EvaluatedPerformanceMetrics>(EMPTY_EVAL);
  const [feedbackMap, setFeedbackMap] = useState<Map<number, NoteFeedbackState>>(new Map());

  const containerRef = useRef<HTMLDivElement | null>(null);
  const syncRef = useRef<PlaybackSynchronizer | null>(null);
  const evaluatorRef = useRef<PerformanceEvaluator | null>(null);
  const pitchRafRef = useRef<number | null>(null);
  const micActiveRef = useRef(false);
  const currentTimeRef = useRef(0);

  const arrangement: SongArrangement | undefined = useMemo(
    () => song.arrangements?.[instrument] || Object.values(song.arrangements || {})[0],
    [song, instrument]
  );

  const notes: ArrangementNote[] = useMemo(
    () => arrangement?.notes ?? [],
    [arrangement]
  );

  const sections: SongSectionData[] = useMemo(
    () => arrangement?.sections ?? [],
    [arrangement]
  );

  const effectiveDurationSec = useMemo(() => {
    const lastEnd = notes.reduce(
      (max, n) => Math.max(max, n.startTimeSec + n.durationSec),
      0
    );
    return Math.max(lastEnd + 0.5, song.durationSeconds || 12);
  }, [notes, song.durationSeconds]);

  const activeSectionObj = useMemo(
    () => sections.find((s) => s.name === activeSectionName) || sections[0] || null,
    [sections, activeSectionName]
  );

  const instMeta = INSTRUMENT_UI_META[instrument];

  // Track viewport size for mobile portrait rotate prompt
  useEffect(() => {
    const checkViewport = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      setIsPortraitMobile(w < 768 && h > w);
    };
    checkViewport();
    window.addEventListener('resize', checkViewport);
    window.addEventListener('orientationchange', checkViewport);
    return () => {
      window.removeEventListener('resize', checkViewport);
      window.removeEventListener('orientationchange', checkViewport);
    };
  }, []);

  // Attempt landscape orientation lock when entering Guitar Play-Along on mobile
  const requestLandscapeIfMobile = useCallback(async () => {
    try {
      const orientationApi = screen.orientation as ScreenOrientation & {
        lock?: (orientation: string) => Promise<void>;
      };
      if (orientationApi && typeof orientationApi.lock === 'function') {
        await orientationApi.lock('landscape');
      }
    } catch {
      // Orientation lock requires fullscreen/gesture on some browsers — handled gracefully via rotate prompt
    }
  }, []);

  useEffect(() => {
    if (instrument === 'guitar' && window.innerWidth < 1024) {
      void requestLandscapeIfMobile();
    }
    return () => {
      try {
        const orientationApi = screen.orientation as ScreenOrientation & {
          unlock?: () => void;
        };
        orientationApi?.unlock?.();
      } catch {
        // Ignore unlock errors
      }
    };
  }, [instrument, requestLandscapeIfMobile]);

  // Listen to fullscreen state
  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement && containerRef.current?.requestFullscreen) {
        await containerRef.current.requestFullscreen();
        if (instrument === 'guitar') {
          await requestLandscapeIfMobile();
        }
      } else if (document.fullscreenElement && document.exitFullscreen) {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen denial
    }
  }, [instrument, requestLandscapeIfMobile]);

  // Sync section state on arrangement load
  useEffect(() => {
    if (sections.length > 0) {
      const nextDefault =
        sections.find((s) => !completedSections.includes(s.name))?.name || sections[0].name;
      setActiveSectionName(nextDefault);
    }
  }, [sections]); // eslint-disable-line react-hooks/exhaustive-deps

  // Initialize Evaluator & PlaybackSynchronizer per instrument/arrangement
  useEffect(() => {
    const assets = AudioAssetManager.getInstance();
    assets.setVolume(volume, isMuted);

    const evaluator = new PerformanceEvaluator(notes);
    evaluatorRef.current = evaluator;
    setEvaluation({ ...EMPTY_EVAL, upcomingCount: notes.length });
    setFeedbackMap(new Map());

    const sync = new PlaybackSynchronizer(instrument, notes, effectiveDurationSec, {
      onTimeUpdate: (timeSec) => {
        currentTimeRef.current = timeSec;
        setCurrentTimeSec(timeSec);

        // Update active section indicator based on playhead
        const matchedSec = sections.find(
          (s) => timeSec >= s.startTimeSec - 0.05 && timeSec <= s.endTimeSec + 0.05
        );
        if (matchedSec) {
          setActiveSectionName((prev) => (prev !== matchedSec.name ? matchedSec.name : prev));
        }

        if (evaluatorRef.current) {
          const metrics = evaluatorRef.current.evaluateAt(timeSec, micActiveRef.current);
          setFeedbackMap(toFeedbackMap(metrics.perNoteStatus));
          setEvaluation(metrics);
        }
      },
      onActiveNoteChange: (_note, idx) => {
        setActiveNoteIndex(idx >= 0 ? idx : null);
      },
      onPlaybackEnded: () => {
        setIsPlaying(false);
        if (evaluatorRef.current) {
          const finalMetrics = evaluatorRef.current.evaluateAt(
            effectiveDurationSec,
            micActiveRef.current
          );
          setFeedbackMap(toFeedbackMap(finalMetrics.perNoteStatus));
          setEvaluation(finalMetrics);

          if (finalMetrics.hasRealInput) {
            void recordSongPerformance(song.slug, {
              instrument,
              mode,
              sectionName: activeSectionObj?.name || null,
              accuracyPct: finalMetrics.accuracyPct,
              correctNotes: finalMetrics.correctCount,
              timingIssues: finalMetrics.timingWarnCount,
              missedNotes: finalMetrics.missedCount,
              durationSeconds: Math.round(effectiveDurationSec),
              usedMicrophone: micActiveRef.current,
            }).then((res) => {
              setSavedToServer(Boolean(res.ok));
            });
          }

          if (mode === 'performance') {
            setShowPerfModal(true);
          }
        }
      },
    });

    sync.setSpeed(speed);
    syncRef.current = sync;

    return () => {
      sync.destroy();
      syncRef.current = null;
    };
  }, [instrument, notes, effectiveDurationSec]); // eslint-disable-line react-hooks/exhaustive-deps

  // Update speed & volume without recreating synchronizer
  useEffect(() => {
    syncRef.current?.setSpeed(speed);
  }, [speed]);

  useEffect(() => {
    AudioAssetManager.getInstance().setVolume(volume, isMuted);
  }, [volume, isMuted]);

  useEffect(() => {
    if (loopSection && activeSectionObj) {
      syncRef.current?.setSectionBounds(
        activeSectionObj.startTimeSec,
        activeSectionObj.endTimeSec,
        true
      );
    } else {
      syncRef.current?.setSectionBounds(0, effectiveDurationSec, false);
    }
  }, [loopSection, activeSectionObj, effectiveDurationSec]);

  // Real Microphone YIN Pitch Loop
  const stopMic = useCallback(() => {
    micActiveRef.current = false;
    setMicActive(false);
    if (pitchRafRef.current !== null) {
      cancelAnimationFrame(pitchRafRef.current);
      pitchRafRef.current = null;
    }
    VibexAudioEngine.getInstance().stopPitchTracking();
  }, []);

  const toggleMic = useCallback(async () => {
    if (micActiveRef.current) {
      stopMic();
      return;
    }
    const engine = VibexAudioEngine.getInstance();
    const ok = await engine.startPitchTracking();
    if (!ok) {
      return;
    }
    micActiveRef.current = true;
    setMicActive(true);
    setMicUsedInSession(true);

    const buf = new Float32Array(2048);
    let lastSubmitMs = 0;

    const tick = () => {
      if (!micActiveRef.current) return;
      engine.getAudioTimeData(buf);
      let rms = 0;
      for (let i = 0; i < buf.length; i++) rms += buf[i] * buf[i];
      rms = Math.sqrt(rms / buf.length);

      if (rms >= noiseGateRms) {
        const { frequency: freq } = engine.detectPitchYIN(buf, 44100, 0.15);
        if (freq !== null && freq > 65 && freq < 1600) {
          const noteInfo = engine.frequencyToNote(freq);
          setLastDetectedNote(noteInfo.noteName);
          const nowMs = performance.now();
          if (nowMs - lastSubmitMs > 120 && evaluatorRef.current) {
            lastSubmitMs = nowMs;
            evaluatorRef.current.submitInput({
              detectedMidi: noteInfo.midi,
              centsDeviation: noteInfo.centsDeviation,
              timestampSec: currentTimeRef.current,
              source: 'microphone',
            });
            const metrics = evaluatorRef.current.evaluateAt(currentTimeRef.current, true);
            setFeedbackMap(toFeedbackMap(metrics.perNoteStatus));
            setEvaluation(metrics);
          }
        }
      }
      pitchRafRef.current = requestAnimationFrame(tick);
    };

    pitchRafRef.current = requestAnimationFrame(tick);
  }, [noiseGateRms, stopMic]);

  // Cleanup microphone + save progress on unmount/exit
  useEffect(() => {
    return () => {
      stopMic();
    };
  }, [stopMic]);

  const handleExit = useCallback(() => {
    syncRef.current?.pause();
    stopMic();
    void saveSongProgress(song.slug, {
      instrument,
      lastMode: mode,
      completedSections,
      currentSectionName: activeSectionObj?.name || null,
      currentTimeSec: currentTimeRef.current,
      bestAccuracy: evaluation.hasRealInput ? evaluation.accuracyPct : undefined,
    });
    try {
      if (document.fullscreenElement && document.exitFullscreen) {
        void document.exitFullscreen();
      }
      const orientationApi = screen.orientation as ScreenOrientation & { unlock?: () => void };
      orientationApi?.unlock?.();
    } catch {
      // ignore cleanup errors
    }
    onExit();
  }, [
    stopMic,
    song.slug,
    instrument,
    mode,
    completedSections,
    activeSectionObj,
    evaluation,
    onExit,
  ]);

  const handleSelectSection = useCallback((sec: SongSectionData) => {
    setActiveSectionName(sec.name);
    syncRef.current?.seekTo(sec.startTimeSec);
    setCurrentTimeSec(sec.startTimeSec);
  }, []);

  const handleMarkSectionDone = useCallback(
    (sectionName: string) => {
      setCompletedSections((prev) => {
        const next = prev.includes(sectionName) ? prev : [...prev, sectionName];
        void saveSongProgress(song.slug, {
          instrument,
          lastMode: mode,
          completedSections: next,
          currentSectionName: sectionName,
          currentTimeSec: currentTimeRef.current,
        });
        return next;
      });
    },
    [song.slug, instrument, mode]
  );

  const handleTapNote = useCallback(
    (note: ArrangementNote) => {
      syncRef.current?.playSingleNote(note);
      if (evaluatorRef.current) {
        evaluatorRef.current.submitInput({
          detectedMidi: note.midi,
          centsDeviation: 0,
          timestampSec: currentTimeRef.current,
          source: 'interactive_tap',
        });
        const metrics = evaluatorRef.current.evaluateAt(currentTimeRef.current, true);
        setFeedbackMap(toFeedbackMap(metrics.perNoteStatus));
        setEvaluation(metrics);
      }
    },
    []
  );

  const handleRestart = useCallback(() => {
    evaluatorRef.current?.reset(notes);
    setFeedbackMap(new Map());
    setEvaluation({ ...EMPTY_EVAL, upcomingCount: notes.length });
    setShowPerfModal(false);
    syncRef.current?.seekTo(loopSection && activeSectionObj ? activeSectionObj.startTimeSec : 0);
  }, [notes, loopSection, activeSectionObj]);

  const cycleSpeed = useCallback(() => {
    const idx = SPEED_STEPS.indexOf(speed);
    const next = SPEED_STEPS[(idx + 1) % SPEED_STEPS.length];
    setSpeed(next);
  }, [speed]);

  const activeNote =
    activeNoteIndex !== null && notes[activeNoteIndex] ? notes[activeNoteIndex] : null;
  const nextUpcomingNote = useMemo(
    () => notes.find((n) => n.startTimeSec >= currentTimeSec) || notes[0] || null,
    [notes, currentTimeSec]
  );

  const handleInstrumentChange = (nextInst: InstrumentType) => {
    syncRef.current?.pause();
    setInstrument(nextInst);
    onSwitchInstrument?.(nextInst);
  };

  return (
    <div
      ref={containerRef}
      data-testid="song-learning-shell"
      className="fixed inset-0 z-50 overflow-hidden bg-gradient-to-b from-[#20134F] via-[#341E7A] to-[#261458] text-white flex flex-col justify-between select-none"
    >
      {/* Decorative Twilight Violet/Pink Clouds at Bottom Corners matching VIBEX reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -left-10 w-64 h-36 rounded-full bg-gradient-to-tr from-[#EE538D]/65 via-[#A357D6]/45 to-transparent blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -right-10 w-72 h-40 rounded-full bg-gradient-to-tl from-[#F4607B]/70 via-[#A357D6]/45 to-transparent blur-2xl"
      />

      {/* Mobile Portrait Rotate-Your-Phone Prompt for Guitar Play-Along */}
      {instrument === 'guitar' && isPortraitMobile && !dismissedRotatePrompt && (
        <div
          data-testid="rotate-landscape-overlay"
          className="fixed inset-0 z-[80] bg-[#1A0F42]/92 backdrop-blur-lg flex items-center justify-center p-6 text-center"
        >
          <div className="max-w-xs w-full rounded-[28px] bg-gradient-to-b from-[#332174] to-[#241657] border border-white/20 p-6 shadow-2xl space-y-4">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-[#F4607B] to-[#F99E85] flex items-center justify-center shadow-lg">
              <RotateCw className="w-8 h-8 text-white animate-spin" style={{ animationDuration: '4s' }} />
            </div>
            <div>
              <h2 className="text-lg font-black">Rotate Your Phone to Landscape</h2>
              <p className="text-xs text-white/80 mt-1.5 leading-relaxed">
                Guitar Play-Along spreads all 6 strings cleanly across your full horizontal screen.
              </p>
            </div>
            <div className="space-y-2">
              <button
                type="button"
                onClick={async () => {
                  await toggleFullscreen();
                  await requestLandscapeIfMobile();
                }}
                className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#F4607B] to-[#E13E5E] text-white font-black text-xs shadow-md"
              >
                Enter Landscape Fullscreen
              </button>
              <button
                type="button"
                data-testid="continue-portrait-btn"
                onClick={() => setDismissedRotatePrompt(true)}
                className="w-full py-2 px-4 rounded-xl bg-white/12 hover:bg-white/20 text-white/85 font-bold text-xs"
              >
                Continue in Portrait
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TOP COMPACT HEADER BAR (exact match to Guitar horizontal reference) */}
      <header className="relative z-20 px-3 sm:px-6 pt-1.5 [@media(min-height:500px)]:sm:pt-3.5 pb-0.5 flex items-center justify-between gap-2 shrink-0">
        {/* Left: Back Button + Artwork + Song Title/Artist */}
        <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0">
          <button
            type="button"
            data-testid="learning-back-btn"
            aria-label="Back to song details"
            onClick={handleExit}
            className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-full bg-[#4A3A99]/80 hover:bg-[#5E4CB6] border border-white/20 flex items-center justify-center shadow-md transition-colors"
          >
            <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          <div
            className="w-9 h-9 sm:w-11 sm:h-11 shrink-0 rounded-xl flex items-center justify-center overflow-hidden border border-white/25 shadow"
            style={{ background: song.gradient || getSongGradient(song.slug, instrument) }}
          >
            {song.artworkUrl ? (
              <img src={song.artworkUrl} alt={song.title} className="w-full h-full object-cover" />
            ) : (
              <span className="text-lg sm:text-xl">{song.emoji || instMeta.emoji}</span>
            )}
          </div>

          <div className="min-w-0">
            <h1 className="text-sm sm:text-lg font-black leading-tight truncate">{song.title}</h1>
            <p className="text-[11px] sm:text-xs font-semibold text-[#C6B8F5] truncate">
              {song.artist}
            </p>
          </div>
        </div>

        {/* Center Badge: Instrument · Mode Pill */}
        <div className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#4B399E]/75 border border-white/20 shadow-inner">
          <span className="text-sm">{instMeta.emoji}</span>
          <span className="text-xs font-extrabold whitespace-nowrap">
            {instMeta.label} · {mode === 'learn' ? 'Learn' : mode === 'practice' ? 'Practice' : 'Play Along'}
          </span>
        </div>

        {/* Right Controls: Speed + Settings + Fullscreen */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            data-testid="header-speed-pill"
            onClick={cycleSpeed}
            title="Cycle speed"
            className="inline-flex items-center gap-1 px-2.5 sm:px-3.5 py-1.5 rounded-full bg-[#463694]/85 hover:bg-[#594EAD] border border-white/20 text-xs font-extrabold tabular-nums transition-colors"
          >
            <span>{speed}×</span>
            <ChevronDown className="w-3.5 h-3.5 opacity-80" />
          </button>

          <button
            type="button"
            data-testid="learning-settings-btn"
            aria-label="Open learning settings"
            onClick={() => setShowSettings((prev) => !prev)}
            className="w-9 h-9 rounded-full bg-[#463694]/85 hover:bg-[#594EAD] border border-white/20 flex items-center justify-center transition-colors"
          >
            <Settings className="w-4 h-4" />
          </button>

          <button
            type="button"
            data-testid="learning-fullscreen-btn"
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
            onClick={() => void toggleFullscreen()}
            className="w-9 h-9 rounded-full bg-[#463694]/85 hover:bg-[#594EAD] border border-white/20 flex items-center justify-center transition-colors"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* SECTION TIMELINE PILLS ROW */}
      <div className="relative z-20 px-2 sm:px-6 shrink-0">
        <SongSectionTimeline
          sections={sections}
          activeSectionName={activeSectionObj?.name ?? null}
          completedSections={completedSections}
          onSelectSection={handleSelectSection}
        />
      </div>

      {/* OPTIONAL COMPACT MODE GUIDANCE STRIP (hidden on short mobile landscape viewports where controls live in header+footer) */}
      {(mode === 'learn' || mode === 'practice') && (
        <div className="relative z-20 px-3 sm:px-6 mt-1 shrink-0 [@media(max-height:500px)]:hidden">
          {mode === 'learn' ? (
            <LearningMode
              instrument={instrument}
              activeSection={activeSectionObj}
              activeNote={activeNote}
              nextNote={nextUpcomingNote}
              completedSections={completedSections}
              onPlaySampleNote={handleTapNote}
              onMarkSectionDone={handleMarkSectionDone}
              compact={instrument === 'guitar'}
            />
          ) : (
            <PracticeMode
              activeSection={activeSectionObj}
              speedMultiplier={speed}
              loopSection={loopSection}
              micActive={micActive}
              evaluation={evaluation}
              onSpeedChange={setSpeed}
              onToggleLoop={() => setLoopSection((prev) => !prev)}
              onToggleMic={() => void toggleMic()}
              compact={instrument === 'guitar'}
            />
          )}
        </div>
      )}

      {/* MAIN INSTRUMENT STAGE (4 Distinct Instrument Learning UIs) */}
      <main className="relative z-10 flex-1 min-h-0 px-2 sm:px-6 py-1.5 sm:py-2 flex flex-col">
        {instrument === 'guitar' && (
          <GuitarTablature
            notes={notes}
            currentTimeSec={currentTimeSec}
            feedbackMap={feedbackMap}
            activeNoteIndex={activeNoteIndex}
            onTapNote={handleTapNote}
          />
        )}
        {instrument === 'keyboard' && (
          <PianoRoll
            notes={notes}
            currentTimeSec={currentTimeSec}
            feedbackMap={feedbackMap}
            activeNoteIndex={activeNoteIndex}
            onTapNote={handleTapNote}
          />
        )}
        {instrument === 'violin' && (
          <ViolinNotation
            notes={notes}
            currentTimeSec={currentTimeSec}
            feedbackMap={feedbackMap}
            activeNoteIndex={activeNoteIndex}
            onTapNote={handleTapNote}
          />
        )}
        {instrument === 'bansuri' && (
          <BansuriFingeringGuide
            notes={notes}
            currentTimeSec={currentTimeSec}
            feedbackMap={feedbackMap}
            activeNoteIndex={activeNoteIndex}
            onTapNote={handleTapNote}
          />
        )}
      </main>

      {/* BOTTOM PLAYBACK + LIVE PERFORMANCE FEEDBACK BAR */}
      <footer className="relative z-20 px-3 sm:px-6 pb-2 [@media(min-height:500px)]:sm:pb-4 pt-0.5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-1.5 sm:gap-4 shrink-0">
        <div className="flex-1 min-w-0">
          <PlaybackControls
            isPlaying={isPlaying}
            currentTimeSec={currentTimeSec}
            durationSec={effectiveDurationSec}
            speedMultiplier={speed}
            loopSection={loopSection}
            isMuted={isMuted}
            micActive={micActive}
            onTogglePlay={() => {
              if (isPlaying) {
                syncRef.current?.pause();
                setIsPlaying(false);
              } else {
                syncRef.current?.play();
                setIsPlaying(true);
              }
            }}
            onSeek={(t) => syncRef.current?.seekTo(t)}
            onRestart={handleRestart}
            onSpeedChange={setSpeed}
            onToggleLoop={() => setLoopSection((prev) => !prev)}
            onToggleMute={() => setIsMuted((prev) => !prev)}
            onToggleMic={() => void toggleMic()}
            compact={instrument === 'guitar'}
          />
        </div>

        <div className="flex justify-center sm:justify-end">
          <PerformanceFeedback
            evaluation={evaluation}
            mode={mode}
            isListeningMic={micActive}
            isPlaying={isPlaying}
            lastDetectedNote={lastDetectedNote}
          />
        </div>
      </footer>

      {/* SETTINGS DRAWER OVERLAY */}
      {showSettings && (
        <div
          data-testid="learning-settings-drawer"
          className="fixed inset-0 z-[75] bg-black/55 backdrop-blur-sm flex items-center justify-end p-4"
        >
          <div className="w-full max-w-sm rounded-[26px] bg-[#2D1D66] border border-white/20 p-5 text-white shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-black">Song Learning Settings</h3>
              <button
                type="button"
                onClick={() => setShowSettings(false)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Switch Instrument */}
            <div className="space-y-2">
              <label className="text-xs font-extrabold uppercase tracking-wider text-white/70">
                Instrument Interface
              </label>
              <div className="grid grid-cols-2 gap-2">
                {song.availableInstruments.map((inst) => {
                  const meta = INSTRUMENT_UI_META[inst];
                  return (
                    <button
                      key={inst}
                      type="button"
                      onClick={() => {
                        handleInstrumentChange(inst);
                        setShowSettings(false);
                      }}
                      className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 border ${
                        instrument === inst
                          ? 'bg-[#F4607B] border-white text-white'
                          : 'bg-white/10 border-white/15 text-white/85 hover:bg-white/20'
                      }`}
                    >
                      <span>{meta.emoji}</span>
                      <span>{meta.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Mode Switcher */}
            <div className="space-y-2">
              <label className="text-xs font-extrabold uppercase tracking-wider text-white/70">
                Learning Mode
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['learn', 'practice', 'performance'] as SongLearningMode[]).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => {
                      setMode(m);
                      if (m === 'learn') setSpeed(0.75);
                      if (m === 'performance') setSpeed(1);
                    }}
                    className={`py-2 px-2 rounded-xl text-xs font-bold capitalize border ${
                      mode === m
                        ? 'bg-[#F99E85] text-[#2F153E] border-white'
                        : 'bg-white/10 text-white/85 border-white/15'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            {/* Volume & Mic Noise Gate */}
            <div className="space-y-3">
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span className="inline-flex items-center gap-1">
                    <Volume2 className="w-3.5 h-3.5" /> Master Volume
                  </span>
                  <span>{Math.round(volume * 100)}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={volume}
                  onChange={(e) => setVolume(Number(e.target.value))}
                  className="w-full accent-[#F4607B]"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span>Mic Noise Threshold</span>
                  <span>{noiseGateRms.toFixed(3)}</span>
                </div>
                <input
                  type="range"
                  min={0.005}
                  max={0.05}
                  step={0.005}
                  value={noiseGateRms}
                  onChange={(e) => setNoiseGateRms(Number(e.target.value))}
                  className="w-full accent-[#78C681]"
                />
              </div>
            </div>

            <div className="pt-1 text-[11px] text-white/70">
              Playback engine: <strong className="text-white">{arrangement?.playback_source === 'licensed_audio' ? 'Studio Track' : `${instMeta.label} Polyphonic Synth`}</strong>
            </div>
          </div>
        </div>
      )}

      {/* END OF PERFORMANCE SUMMARY MODAL */}
      <PerformanceMode
        visible={showPerfModal}
        songTitle={song.title}
        instrument={instrument}
        evaluation={evaluation}
        usedMicrophone={micUsedInSession}
        savedToServer={savedToServer}
        onReplay={handleRestart}
        onExit={handleExit}
        onDismiss={() => setShowPerfModal(false)}
      />
    </div>
  );
};
