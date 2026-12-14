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
import { resolveSwarStep } from '../../services/bansuriCreativeStudioStorage';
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
import { PerformanceMode } from './PerformanceMode';
import { GuitarTablature } from './GuitarTablature';
import { PianoRoll } from './PianoRoll';
import { ViolinNotation } from './ViolinNotation';
import { BansuriFingeringGuide } from './BansuriFingeringGuide';
import {
  DreamyCloudBackdrop,
  InstrumentBadgeIcon,
  SongCoverThumb,
} from './SongVisualAssets';
import { INSTRUMENT_UI_META } from './songUiHelpers';

interface SongLearningShellProps {
  song: SongRecord;
  initialInstrument: InstrumentType;
  initialMode: SongLearningMode;
  onExit: () => void;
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
}) => {
  const instrument = initialInstrument;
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
  const [refGuideSwara, setRefGuideSwara] = useState<string>('Sa');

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
    () =>
      instrument === 'guitar'
        ? song.arrangements?.guitar
        : song.arrangements?.[instrument] || Object.values(song.arrangements || {})[0],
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
    if (instrument === 'guitar' && !song.hasLicensedRecording) {
      return notes.length > 0 ? Math.max(1, lastEnd + 0.5) : 0;
    }
    return Math.max(lastEnd + 0.5, song.durationSeconds || 12);
  }, [instrument, notes, song.durationSeconds, song.hasLicensedRecording]);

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

  // Close Settings drawer with Escape key
  useEffect(() => {
    if (!showSettings) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowSettings(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showSettings]);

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

  return (
    <div
      ref={containerRef}
      data-testid="song-learning-shell"
      className="fixed inset-0 z-50 overflow-hidden bg-gradient-to-b from-[#23145B] via-[#341E7A] to-[#261458] text-white flex flex-col justify-between select-none"
    >
      {/* Sculpted Glowing Violet/Pink Edge Clouds & Subtle Note Accents */}
      <DreamyCloudBackdrop hideFloatingNotes={instrument === 'guitar' || instrument === 'keyboard'} />

      {/* Mobile Portrait Rotate-Your-Phone Prompt for Guitar Play-Along */}
      {instrument === 'guitar' && isPortraitMobile && !dismissedRotatePrompt && (
        <div
          data-testid="rotate-landscape-overlay"
          className="fixed inset-0 z-[80] bg-[#1A0F42]/92 backdrop-blur-lg flex items-center justify-center p-6 text-center"
        >
          <div className="max-w-xs w-full rounded-[28px] bg-gradient-to-b from-[#332174] to-[#241657] border border-white/20 p-6 shadow-2xl space-y-4">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-[#F4607B] to-[#F4607B] flex items-center justify-center shadow-lg">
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

      {/* TOP COMPACT HEADER BAR (exact match to VIBEX 3-Device Reference) */}
      <header className="relative z-20 px-3 sm:px-6 pt-1.5 [@media(min-height:500px)]:sm:pt-3.5 pb-0.5 flex items-center justify-between gap-2 shrink-0">
        {/* Left: Back Button + Crisp VIBEX Song Cover + Title/Artist */}
        <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0">
          <button
            type="button"
            data-testid="learning-back-btn"
            aria-label="Back to songs library"
            onClick={handleExit}
            className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-full bg-[#4A3A99]/85 hover:bg-[#5E4CB6] border border-white/25 flex items-center justify-center shadow-[0_6px_18px_rgba(12,6,34,0.35),inset_0_1px_0_rgba(255,255,255,0.3)] transition-colors motion-reduce:transition-none cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          <SongCoverThumb
            slug={song.slug}
            title={song.title}
            artworkUrl={song.artworkUrl}
            gradient={song.gradient}
            instrument={instrument}
            className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl"
          />

          <div className="min-w-0 pr-1 sm:border-r sm:border-white/15 sm:pr-3.5">
            <h1 className="text-sm sm:text-lg font-black leading-tight truncate">{song.title}</h1>
            <p className="text-[11px] sm:text-xs font-semibold text-[#C6B8F5] truncate">
              {song.artist}
            </p>
          </div>
        </div>

        {/* Center Badge: Bespoke Instrument Icon + "{Instrument} · Play Along" */}
        <div className="hidden sm:flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#4B399E]/80 border border-white/25 shadow-[0_6px_18px_rgba(18,10,50,0.32),inset_0_1px_0_rgba(255,255,255,0.28)]">
          <InstrumentBadgeIcon instrument={instrument} className="w-4 h-4 shrink-0" />
          <span className="text-xs font-extrabold whitespace-nowrap">
            {instMeta.label} · Play Along
          </span>
        </div>

        {/* Right Controls: Speed (hidden on minimal Piano header; available in Settings) + Settings + Fullscreen */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {instrument !== 'keyboard' && (
            <button
              type="button"
              data-testid="header-speed-pill"
              onClick={cycleSpeed}
              title="Cycle speed"
              className="inline-flex items-center gap-1 px-2.5 sm:px-3.5 py-1.5 rounded-full bg-[#463694]/85 hover:bg-[#F6D781] text-[#594EAD] border border-white/20 text-xs font-extrabold tabular-nums transition-colors"
            >
              <span>{speed}×</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-80" />
            </button>
          )}

          {instrument !== 'guitar' && (
            <button
              type="button"
              data-testid="learning-settings-btn"
              aria-label="Open learning settings"
              onClick={() => setShowSettings((prev) => !prev)}
              className="w-9 h-9 rounded-full bg-[#463694]/85 hover:bg-[#F6D781] text-[#594EAD] border border-white/20 flex items-center justify-center transition-colors"
            >
              <Settings className="w-4 h-4" />
            </button>
          )}

          <button
            type="button"
            data-testid="learning-fullscreen-btn"
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
            onClick={() => void toggleFullscreen()}
            className="w-9 h-9 rounded-full bg-[#463694]/85 hover:bg-[#F6D781] text-[#594EAD] border border-white/20 flex items-center justify-center transition-colors"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* MAIN INSTRUMENT STAGE (Expanded upward with section timeline removed globally) */}
      <main className="relative z-10 flex-1 min-h-0 px-2 sm:px-6 py-1.5 sm:py-2 flex flex-col gap-2">
        {instrument === 'bansuri' && song.sargamDisplayLines && song.sargamDisplayLines.length > 0 && (
          <div
            data-testid="bansuri-song-sargam-strip"
            className="rounded-2xl bg-[#271768]/85 border border-white/15 px-3.5 py-2 text-xs text-purple-100 flex flex-wrap items-center justify-between gap-2 shrink-0"
          >
            <div className="flex flex-wrap items-center gap-2 min-w-0">
              <span className="font-black text-[#F6D781] shrink-0">Sargam:</span>
              <span className="font-bold text-white truncate">
                {song.sargamDisplayLines.join('  |  ')}
              </span>
            </div>
            {song.taal && (
              <span className="px-2 py-0.5 rounded-full bg-white/10 text-[11px] font-bold text-purple-200 shrink-0">
                {song.taal} · {song.bpm} BPM
              </span>
            )}
          </div>
        )}

        {notes.length === 0 && song.notationStatus === 'external_reference' ? (
          <div
            data-testid="song-external-notation-view"
            className="flex-1 min-h-0 flex flex-col gap-2.5 overflow-y-auto"
          >
            <div className="rounded-[24px] bg-[#211552]/90 border border-[#F6D781]/35 p-4 sm:p-5 flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-[11px] font-black uppercase tracking-wider text-[#F6D781]">
                    Authorized External Notation Reference
                    {song.suggestedLessonMilestone ? ` · Lesson ${song.suggestedLessonMilestone} Milestone` : ''}
                  </div>
                  <p className="text-xs sm:text-sm text-purple-100 mt-1">
                    {song.description}
                  </p>
                </div>
                {song.authorizedNotationUrl && (
                  <a
                    href={song.authorizedNotationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="authorized-notation-link"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-gradient-to-r from-[#F6D781] to-[#F4607B] text-[#1E104E] font-black text-xs shadow-md hover:brightness-105 shrink-0"
                  >
                    Open Authorized Notation ↗
                  </a>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 font-bold text-white">
                  Difficulty: {song.difficulty}
                </span>
                {song.taal && (
                  <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 font-bold text-white">
                    Taal: {song.taal}
                  </span>
                )}
                <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 font-bold text-white">
                  Tempo: {song.bpm} BPM
                </span>
              </div>

              {song.fingeringInstructions && (
                <p className="text-xs text-purple-200 font-medium">
                  <strong className="text-white">Fingering Guide:</strong> {song.fingeringInstructions}
                </p>
              )}

              {song.requiredSwaras && song.requiredSwaras.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-xs font-black text-[#F6D781] mr-1">Swara Fingering Check:</span>
                  {song.requiredSwaras.map((sw) => {
                    const step = resolveSwarStep(sw);
                    const active = refGuideSwara === sw;
                    return (
                      <button
                        key={sw}
                        type="button"
                        onClick={() => {
                          setRefGuideSwara(sw);
                          VibexAudioEngine.getInstance().playInstrumentNote('bansuri', step.freq, 650);
                        }}
                        className={`px-3 py-1 rounded-full text-xs font-black border cursor-pointer ${
                          active
                            ? 'bg-[#38BDF8] text-[#0C2D48] border-white'
                            : 'bg-white/12 text-white border-white/20 hover:bg-white/20'
                        }`}
                      >
                        {step.swara}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {instrument === 'bansuri' && (() => {
              const step = resolveSwarStep(refGuideSwara);
              const previewNote: ArrangementNote = {
                pitch: step.pitch,
                noteName: step.pitch.replace(/[0-9]/g, ''),
                octave: 4,
                midi: 60,
                freq: step.freq,
                startTimeSec: 0,
                durationSec: 2,
                section: 'Reference',
                swara: step.swara,
                holes: [...step.holes],
              };
              return (
                <div className="flex-1 min-h-0 flex">
                  <BansuriFingeringGuide
                    notes={[previewNote]}
                    currentTimeSec={0}
                    feedbackMap={feedbackMap}
                    activeNoteIndex={0}
                    onTapNote={handleTapNote}
                  />
                </div>
              );
            })()}
          </div>
        ) : notes.length === 0 ? (
          <div className="flex-1 rounded-[24px] bg-[#211552]/85 border border-white/15 flex flex-col items-center justify-center p-6 text-center gap-3">
            <p className="text-sm sm:text-base font-black text-white">
              {instMeta.label} arrangement unavailable for this song
            </p>
            <p className="text-xs text-white/75 max-w-md">
              This song does not yet have playable {instMeta.label} note data or licensed audio.
            </p>
            <button
              type="button"
              onClick={handleExit}
              className="px-4 py-2 rounded-xl bg-[#F4607B] text-white text-xs font-extrabold cursor-pointer"
            >
              Back to Songs Library
            </button>
          </div>
        ) : instrument === 'guitar' ? (
          <GuitarTablature
            notes={notes}
            currentTimeSec={currentTimeSec}
            feedbackMap={feedbackMap}
            activeNoteIndex={activeNoteIndex}
            onTapNote={handleTapNote}
          />
        ) : instrument === 'keyboard' ? (
          <PianoRoll
            notes={notes}
            currentTimeSec={currentTimeSec}
            durationSec={effectiveDurationSec}
            tempoBpm={arrangement?.tempo_bpm || 90}
            feedbackMap={feedbackMap}
            activeNoteIndex={activeNoteIndex}
            onTapNote={handleTapNote}
          />
        ) : instrument === 'violin' ? (
          <ViolinNotation
            notes={notes}
            currentTimeSec={currentTimeSec}
            feedbackMap={feedbackMap}
            activeNoteIndex={activeNoteIndex}
            onTapNote={handleTapNote}
          />
        ) : (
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
            hideLoopButton={instrument === 'guitar'}
            hideRestartButton={instrument === 'keyboard'}
            hideSpeedButton={instrument === 'keyboard'}
          />
        </div>

        {(evaluation.hasRealInput || micActive || mode === 'learn') && (
          <div className="flex justify-center sm:justify-end">
            <PerformanceFeedback
              evaluation={evaluation}
              mode={mode}
              isListeningMic={micActive}
              isPlaying={isPlaying}
              lastDetectedNote={lastDetectedNote}
              conciseMicStatus={instrument === 'guitar' || instrument === 'keyboard'}
            />
          </div>
        )}
      </footer>

      {/* SETTINGS DRAWER OVERLAY (Preserved for Piano/Violin/Bansuri; removed from Guitar Play-Along) */}
      {instrument !== 'guitar' && showSettings && (
        <div
          data-testid="learning-settings-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Song Learning Settings"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowSettings(false);
          }}
          className="fixed inset-0 z-[75] bg-black/55 backdrop-blur-sm flex items-center justify-end p-4"
        >
          <div className="w-full max-w-sm rounded-[26px] bg-[#2D1D66] border border-white/20 p-5 text-white shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-black">Song Learning Settings</h3>
              <button
                type="button"
                aria-label="Close settings"
                onClick={() => setShowSettings(false)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Read-only Active Instrument Info (Global preference changed only in Profile) */}
            <div className="rounded-2xl bg-white/8 border border-white/15 px-3.5 py-2.5 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-extrabold">
                <InstrumentBadgeIcon instrument={instrument} className="w-4 h-4 shrink-0" />
                <span>{instMeta.label} · Play Along</span>
              </div>
              <span className="text-[10px] font-semibold text-white/65">
                Change in Profile
              </span>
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
                        ? 'bg-[#F4607B] text-[#2F153E] border-white'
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
