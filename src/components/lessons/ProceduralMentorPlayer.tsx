/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { InstrumentType } from '../../types/vibex';
import { ProceduralLessonScript, ProceduralCue } from '../../types/proceduralLesson';
import { PROCEDURAL_LESSONS } from '../../data/proceduralLessonsData';
import { AnimatedMentorAvatar } from './AnimatedMentorAvatar';
import { MasterGuitarFretboard } from '../instruments/MasterGuitarFretboard';
import { PianoVisualizer } from '../instruments/PianoVisualizer';
import { ViolinVisualizer } from '../instruments/ViolinVisualizer';
import { BansuriVisualizer } from '../instruments/BansuriVisualizer';
import { VibexAudioEngine } from '../../services/audioEngine';
import { SpeechCoach } from '../../services/speechCoach';
import { GuitarProgressService } from '../../services/guitarProgressService';
import { NoteGuide } from '../../types/vibex';
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  Award,
  CheckCircle2,
  X,
  Repeat,
  FastForward,
  Rewind,
  MessageSquare,
  User,
  Mic,
  Gauge,
  Music,
} from 'lucide-react';

interface ProceduralMentorPlayerProps {
  lessonScript?: ProceduralLessonScript;
  instrument?: InstrumentType;
  onClose: () => void;
  onComplete?: () => void;
}

export const ProceduralMentorPlayer: React.FC<ProceduralMentorPlayerProps> = ({
  lessonScript: propScript,
  instrument = 'guitar',
  onClose,
  onComplete,
}) => {
  // Select active script based on props or instrument default
  const activeScript: ProceduralLessonScript = React.useMemo(() => {
    if (propScript) return propScript;
    if (instrument === 'keyboard') {
      return PROCEDURAL_LESSONS.piano_c_triad;
    } else if (instrument === 'violin') {
      return PROCEDURAL_LESSONS.violin_open_strings;
    } else if (instrument === 'bansuri') {
      return PROCEDURAL_LESSONS.bansuri_holy_sa;
    }
    return PROCEDURAL_LESSONS.guitar_c_major;
  }, [propScript, instrument]);

  const targetInstrument: InstrumentType = activeScript.instrument;

  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1.0);
  const [isLooping, setIsLooping] = useState<boolean>(false);
  const [isStepByStep, setIsStepByStep] = useState<boolean>(false);
  const [showCaptions, setShowCaptions] = useState<boolean>(true);
  const [showAvatar, setShowAvatar] = useState<boolean>(true);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);

  // Checkpoint & Live Microphone Practice state
  const [isCheckpointActive, setIsCheckpointActive] = useState<boolean>(false);
  const [isListeningMic, setIsListeningMic] = useState<boolean>(false);
  const [livePitch, setLivePitch] = useState<{ note: string; frequency: number; cents: number } | null>(null);
  const [checkpointPassed, setCheckpointPassed] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const lastActiveCueIndexRef = useRef<number>(-1);
  const triggeredAudioNotesRef = useRef<Set<string>>(new Set());

  const audioEngine = VibexAudioEngine.getInstance();
  const progressService = GuitarProgressService.getInstance();

  const cues = activeScript.cues;
  const duration = activeScript.durationSeconds;

  // Find active cue
  const activeCueIndex = cues.findIndex((c) => currentTime >= c.time && currentTime < c.time + c.duration);
  const activeCue: ProceduralCue | undefined = cues[activeCueIndex !== -1 ? activeCueIndex : cues.length - 1];

  // Map cue instrument state to NoteGuide for visualizers
  const activeNoteGuide: NoteGuide | null = React.useMemo(() => {
    if (!activeCue) return null;
    const st = activeCue.instrumentState;
    if (st.guitarFrets && st.guitarFrets.length > 0) {
      const f = st.guitarFrets[0];
      return {
        id: `g_note_${f.string}_${f.fret}`,
        name: activeCue.title,
        frequency: 261.63,
        durationMs: 800,
        stringIndex: f.string,
        fret: f.fret,
        finger: f.finger,
        startTimeMs: 0,
      };
    } else if (st.pianoKeys && st.pianoKeys.length > 0) {
      const k = st.pianoKeys[0];
      return {
        id: `p_note_${k}`,
        name: k,
        frequency: 261.63,
        durationMs: 800,
        finger: st.pianoFingers?.[k] || 1,
        startTimeMs: 0,
      };
    } else if (st.violinString) {
      return {
        id: `v_note_${st.violinString}`,
        name: `${st.violinString} string`,
        frequency: st.violinString === 'A' ? 440 : 659.25,
        durationMs: 1200,
        stringIndex: st.violinString === 'A' ? 2 : 3,
        finger: st.violinFinger || 0,
        bowDirection: st.violinBowDirection || 'down',
        startTimeMs: 0,
      };
    } else if (st.bansuriHoles) {
      return {
        id: `b_note_${activeCue.notationHighlight?.symbol || 'Sa'}`,
        name: activeCue.notationHighlight?.symbol || 'Sa',
        swara: activeCue.instrumentState.bansuriSwara || 'Sa',
        frequency: 261.63,
        durationMs: 1200,
        holes: st.bansuriHoles,
        startTimeMs: 0,
      };
    }
    return null;
  }, [activeCue]);

  // Main playback tick timer
  useEffect(() => {
    if (!isPlaying || isCheckpointActive) return;

    const intervalMs = 50;
    const timer = setInterval(() => {
      setCurrentTime((prev) => {
        const next = prev + (intervalMs / 1000) * playbackSpeed;
        if (next >= duration) {
          if (isLooping) {
            triggeredAudioNotesRef.current.clear();
            return 0;
          } else {
            setIsPlaying(false);
            setIsCompleted(true);
            return duration;
          }
        }
        return next;
      });
    }, intervalMs);

    return () => clearInterval(timer);
  }, [isPlaying, playbackSpeed, isLooping, isCheckpointActive, duration]);

  // Handle cue transitions: audio triggers, speech coach, checkpoints
  useEffect(() => {
    if (activeCueIndex === -1 || activeCueIndex === lastActiveCueIndexRef.current) return;
    lastActiveCueIndexRef.current = activeCueIndex;

    const cue = cues[activeCueIndex];
    if (!cue) return;

    // Trigger dialogue through SpeechCoach if not muted
    if (!isMuted && showCaptions) {
      SpeechCoach.speak(cue.dialogue);
    }

    // Trigger audio action if specified
    if (cue.audioAction && cue.audioAction.notes.length > 0 && !isMuted) {
      cue.audioAction.notes.forEach((note, idx) => {
        const noteKey = `${cue.id}_note_${idx}`;
        if (!triggeredAudioNotesRef.current.has(noteKey)) {
          triggeredAudioNotesRef.current.add(noteKey);
          setTimeout(() => {
            audioEngine.playInstrumentNote(
              targetInstrument,
              note.freq,
              note.durationMs
            );
          }, note.delayMs || 0);
        }
      });
    }

    // Check if cue has interactive checkpoint
    if (cue.interactiveCheckpoint) {
      setIsPlaying(false);
      setIsCheckpointActive(true);
      setCheckpointPassed(false);
    } else if (isStepByStep && activeCueIndex > 0) {
      // Step-by-step pauses at boundary of each step
      setIsPlaying(false);
    }
  }, [activeCueIndex, cues, isMuted, showCaptions, targetInstrument, isStepByStep]);

  // Microphone Pitch Tracking listener for Checkpoints
  useEffect(() => {
    if (!isCheckpointActive) {
      if (isListeningMic) {
        audioEngine.stopPitchTracking();
        setIsListeningMic(false);
      }
      return;
    }

    let active = true;
    const timeBuffer = new Float32Array(2048);

    audioEngine.startPitchTracking().then((ok) => {
      if (!active) return;
      setIsListeningMic(ok);
    });

    const sampleRate = audioEngine.getAudioContext().sampleRate || 44100;

    const intervalId = setInterval(() => {
      if (!active) return;
      audioEngine.getAudioTimeData(timeBuffer);

      let rms = 0;
      for (let i = 0; i < timeBuffer.length; i++) {
        rms += timeBuffer[i] * timeBuffer[i];
      }
      rms = Math.sqrt(rms / timeBuffer.length);

      let detectedFreq: number | null = null;
      if (rms > 0.015) {
        const yin = audioEngine.detectPitchYIN(timeBuffer, sampleRate, 0.15);
        detectedFreq = yin.frequency;
      }

      if (detectedFreq && detectedFreq > 40 && detectedFreq < 2000) {
        const noteInfo = audioEngine.frequencyToNote(detectedFreq);
        const targetFreq = activeCue?.interactiveCheckpoint?.targetFrequency;
        let cents = noteInfo.centsDeviation;
        if (targetFreq) {
          cents = Math.round(1200 * Math.log2(detectedFreq / targetFreq));
        }

        setLivePitch({
          note: noteInfo.noteName,
          frequency: detectedFreq,
          cents,
        });

        const checkpoint = activeCue?.interactiveCheckpoint;
        if (checkpoint && checkpoint.targetFrequency) {
          const centsTolerance = checkpoint.toleranceCents || 45;
          if (Math.abs(cents) <= centsTolerance) {
            setCheckpointPassed(true);
          }
        }
      }
    }, 100);

    return () => {
      active = false;
      clearInterval(intervalId);
      audioEngine.stopPitchTracking();
      setIsListeningMic(false);
    };
  }, [isCheckpointActive, activeCue]);

  // Keyboard navigation shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.code === 'Space') {
        e.preventDefault();
        setIsPlaying((p) => !p);
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        setCurrentTime((prev) => Math.max(0, prev - 3));
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        setCurrentTime((prev) => Math.min(duration, prev + 3));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [duration]);

  // Fullscreen toggle handler
  const handleToggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch((err) => console.error(err));
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch((err) => console.error(err));
      setIsFullscreen(false);
    }
  };

  const handleResumeFromCheckpoint = () => {
    setIsCheckpointActive(false);
    setIsPlaying(true);
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const ratio = Math.max(0, Math.min(1, clickX / rect.width));
    const newTime = ratio * duration;
    setCurrentTime(newTime);
    triggeredAudioNotesRef.current.clear();
    lastActiveCueIndexRef.current = -1;
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 bg-[#07080E] text-[#F6F4FF] flex flex-col justify-between overflow-hidden select-none font-sans"
    >
      {/* ========================================================= */}
      {/* 1. TOP HEADER & TELEMETRY BAR */}
      {/* ========================================================= */}
      <header className="h-16 px-6 bg-[#0D0E17]/95 border-b border-[#303348] flex items-center justify-between z-30 backdrop-blur-md">
        <div className="flex items-center gap-4">
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-xl bg-[#151725] hover:bg-[#202336] border border-[#303348] flex items-center justify-center text-[#A9A8BA] hover:text-white transition-all"
            title="Exit Lesson"
          >
            <X className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#8067FF]">
                {activeScript.instrument} • {activeScript.level}
              </span>
              <span className="text-[#303348]">•</span>
              <span className="text-xs font-mono text-[#A9A8BA]">
                Cue {activeCueIndex + 1} of {cues.length}
              </span>
            </div>
            <h1 className="text-base sm:text-lg font-extrabold tracking-tight text-white flex items-center gap-2">
              <span>{activeScript.title}</span>
            </h1>
          </div>
        </div>

        {/* View Mode & Utility Controls */}
        <div className="flex items-center gap-2">
          {/* Avatar Toggle */}
          <button
            onClick={() => setShowAvatar((prev) => !prev)}
            className={`px-3 py-1.5 rounded-xl border text-xs font-medium flex items-center gap-1.5 transition-all ${
              showAvatar
                ? 'bg-[#8067FF]/20 border-[#8067FF] text-[#F6F4FF]'
                : 'bg-[#151725] border-[#303348] text-[#A9A8BA]'
            }`}
            title="Toggle Avatar View"
          >
            <User className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Mentor View</span>
          </button>

          {/* Captions Toggle */}
          <button
            onClick={() => setShowCaptions((prev) => !prev)}
            className={`px-3 py-1.5 rounded-xl border text-xs font-medium flex items-center gap-1.5 transition-all ${
              showCaptions
                ? 'bg-[#54D6C3]/20 border-[#54D6C3] text-[#54D6C3]'
                : 'bg-[#151725] border-[#303348] text-[#A9A8BA]'
            }`}
            title="Toggle Subtitles"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>CC</span>
          </button>

          {/* Fullscreen Button */}
          <button
            onClick={handleToggleFullscreen}
            className="w-10 h-10 rounded-xl bg-[#151725] hover:bg-[#202336] border border-[#303348] flex items-center justify-center text-[#A9A8BA] hover:text-white transition-all ml-1"
            title="Toggle Fullscreen"
          >
            {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* ========================================================= */}
      {/* 2. SYNCHRONIZED NOTATION / SWARA / TAB RIBBON */}
      {/* ========================================================= */}
      <div className="w-full bg-[#121320] border-b border-[#25273B] px-6 py-2 flex items-center justify-between overflow-x-auto z-20">
        <div className="flex items-center gap-3">
          <span className="text-[11px] font-mono uppercase tracking-wider text-[#A9A8BA] flex items-center gap-1">
            <Music className="w-3.5 h-3.5 text-[#8067FF]" />
            Score
          </span>
          <div className="flex items-center gap-2">
            {cues.map((cue, idx) => (
              <button
                key={cue.id}
                onClick={() => {
                  setCurrentTime(cue.time);
                  triggeredAudioNotesRef.current.clear();
                  lastActiveCueIndexRef.current = -1;
                }}
                className={`px-3 py-1 rounded-lg text-xs font-mono transition-all border whitespace-nowrap ${
                  idx === activeCueIndex
                    ? 'bg-[#8067FF] text-white border-white/20 shadow-md shadow-[#8067FF]/30 scale-105 font-bold'
                    : 'bg-[#151725] text-[#A9A8BA] border-[#303348] hover:border-[#8067FF]/50'
                }`}
              >
                <span>{cue.notationHighlight?.symbol || cue.title}</span>
              </button>
            ))}
          </div>
        </div>

        {activeCue?.notationHighlight?.label && (
          <div className="hidden md:flex items-center gap-2 text-xs font-mono text-emerald-400 bg-emerald-950/40 border border-emerald-800/40 px-3 py-0.5 rounded-full">
            <span>{activeCue.notationHighlight.label}</span>
          </div>
        )}
      </div>

      {/* ========================================================= */}
      {/* 3. MAIN INTERACTIVE STAGE */}
      {/* ========================================================= */}
      <main className="flex-1 w-full max-w-7xl mx-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center overflow-y-auto">
        {/* Left Column: 2D Animated Avatar Mentor */}
        {showAvatar && (
          <div className="lg:col-span-4 w-full h-full max-h-[460px] flex items-center justify-center">
            <AnimatedMentorAvatar
              instrument={targetInstrument}
              mentorAction={activeCue?.mentorAction || 'explain'}
              mentorPosture={activeCue?.mentorPosture || 'sitting_upright'}
              isSpeaking={isPlaying && !isMuted}
              isPlayingAudio={isPlaying}
              activeNoteLabel={activeCue?.notationHighlight?.symbol}
              className="w-full h-full"
            />
          </div>
        )}

        {/* Right Column: Synchronized Interactive Instrument Visualizer */}
        <div
          className={`${
            showAvatar ? 'lg:col-span-8' : 'lg:col-span-12'
          } w-full bg-[#0D0E17] rounded-3xl border border-[#303348] p-6 shadow-2xl flex flex-col justify-between relative overflow-hidden`}
        >
          {/* Active Step Header */}
          <div className="flex items-center justify-between mb-4">
            <div>
              <span className="text-xs font-mono text-[#8067FF] uppercase tracking-wider block">
                {activeCue?.title}
              </span>
              <p className="text-xs text-[#A9A8BA] mt-0.5">
                Watch the live finger positions and technique markings below
              </p>
            </div>
            {activeCue?.interactiveCheckpoint && (
              <span className="px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-mono flex items-center gap-1.5 animate-pulse">
                <Sparkles className="w-3.5 h-3.5" />
                Practice Checkpoint
              </span>
            )}
          </div>

          {/* Instrument Component Rendering */}
          <div className="w-full my-auto py-2">
            {targetInstrument === 'guitar' && (
              <MasterGuitarFretboard
                highlightedFrets={
                  activeCue?.instrumentState.guitarFrets?.map((f) => ({
                    stringIndex: f.string,
                    fret: f.fret,
                    finger: f.finger,
                  })) || []
                }
              />
            )}

            {targetInstrument === 'keyboard' && (
              <PianoVisualizer
                activeNote={activeNoteGuide}
                onKeyPlay={(_keyName, freq) => {
                  audioEngine.playInstrumentNote('keyboard', freq, 700);
                }}
              />
            )}

            {targetInstrument === 'violin' && (
              <ViolinVisualizer
                activeNote={activeNoteGuide}
                onNotePlay={(_strIdx, _finger, freq) => {
                  audioEngine.playInstrumentNote('violin', freq, 800);
                }}
              />
            )}

            {targetInstrument === 'bansuri' && (
              <BansuriVisualizer
                activeNote={activeNoteGuide}
                onSwaraPlay={(swara, freq) => {
                  audioEngine.playInstrumentNote('bansuri', freq, 1200);
                }}
              />
            )}
          </div>

          {/* Live Subtitle Caption Box */}
          {showCaptions && (
            <div className="mt-4 px-4 py-3 rounded-2xl bg-[#151725]/90 border border-[#303348] flex items-center gap-3 backdrop-blur-sm shadow-inner">
              <div className="w-8 h-8 rounded-xl bg-[#8067FF]/20 border border-[#8067FF]/30 flex items-center justify-center text-[#8067FF] shrink-0">
                <MessageSquare className="w-4 h-4" />
              </div>
              <p className="text-sm text-[#F6F4FF] leading-relaxed font-medium">
                {activeCue?.dialogue}
              </p>
            </div>
          )}

          {/* Interactive Checkpoint Overlay Banner */}
          {isCheckpointActive && (
            <div className="absolute inset-0 bg-[#0D0E17]/95 backdrop-blur-md rounded-3xl p-6 flex flex-col items-center justify-center text-center z-40">
              <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mb-3 text-amber-400">
                <Mic className="w-8 h-8 animate-pulse" />
              </div>
              <h3 className="text-xl font-extrabold text-white">Your Turn to Practice</h3>
              <p className="text-sm text-[#A9A8BA] max-w-md mt-1 mb-4 leading-relaxed">
                {activeCue?.interactiveCheckpoint?.prompt}
              </p>

              {/* Pitch Evaluation Gauge */}
              <div className="w-full max-w-sm bg-[#151725] rounded-2xl border border-[#303348] p-4 mb-4">
                <div className="flex items-center justify-between text-xs font-mono text-[#A9A8BA] mb-2">
                  <span>Target: {activeCue?.interactiveCheckpoint?.targetNote || activeCue?.notationHighlight?.symbol}</span>
                  <span>Detected: {livePitch?.note || 'Listening...'}</span>
                </div>
                {/* Cent error bar */}
                <div className="relative w-full h-3 bg-[#0D0E17] rounded-full overflow-hidden border border-[#303348]">
                  <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-white/40 -translate-x-1/2" />
                  <div
                    className="absolute top-0 bottom-0 w-4 rounded-full transition-all duration-100"
                    style={{
                      left: `${Math.min(100, Math.max(0, 50 + (livePitch?.cents || 0)))}%`,
                      backgroundColor: checkpointPassed ? '#4ADE80' : '#8067FF',
                    }}
                  />
                </div>
                <p className="text-[11px] font-mono text-[#8067FF] mt-2">
                  {checkpointPassed ? '✨ Perfect Pitch Match!' : activeCue?.interactiveCheckpoint?.guidanceTip}
                </p>
              </div>

              {/* Resume / Continue button */}
              <button
                onClick={handleResumeFromCheckpoint}
                className="px-6 py-2.5 rounded-xl bg-[#8067FF] hover:bg-[#6D53F0] text-white font-bold text-sm shadow-xl shadow-[#8067FF]/30 transition-all hover:scale-105 flex items-center gap-2"
              >
                <span>{checkpointPassed ? 'Great Job! Continue Lesson' : 'Continue Lesson'}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </main>

      {/* ========================================================= */}
      {/* 4. PLAYER CONTROLS & TIMELINE SCRUBBER */}
      {/* ========================================================= */}
      <footer className="w-full bg-[#0D0E17]/95 border-t border-[#303348] p-4 sm:px-8 z-30 backdrop-blur-md">
        {/* Timeline Scrubber */}
        <div className="w-full flex items-center gap-4 mb-3">
          <span className="text-xs font-mono text-[#A9A8BA] min-w-[36px]">
            {formatTime(currentTime)}
          </span>

          <div
            onClick={handleSeek}
            className="relative flex-1 h-3 bg-[#151725] rounded-full cursor-pointer overflow-hidden border border-[#303348] group"
          >
            {/* Cue Markers */}
            {cues.map((cue) => (
              <div
                key={cue.id}
                className="absolute top-0 bottom-0 w-0.5 bg-white/20"
                style={{ left: `${(cue.time / duration) * 100}%` }}
              />
            ))}
            {/* Progress Fill */}
            <div
              className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-[#8067FF] to-[#54D6C3] rounded-full"
              style={{ width: `${(currentTime / duration) * 100}%` }}
            />
          </div>

          <span className="text-xs font-mono text-[#A9A8BA] min-w-[36px]">
            {formatTime(duration)}
          </span>
        </div>

        {/* Buttons and Settings */}
        <div className="flex items-center justify-between flex-wrap gap-3">
          {/* Left: Playback rate & Loop */}
          <div className="flex items-center gap-2">
            {/* Speed Presets */}
            <div className="flex items-center bg-[#151725] rounded-xl border border-[#303348] p-0.5">
              {[0.5, 0.75, 1.0, 1.25].map((spd) => (
                <button
                  key={spd}
                  onClick={() => setPlaybackSpeed(spd)}
                  className={`px-2 py-1 rounded-lg text-xs font-mono transition-all ${
                    playbackSpeed === spd
                      ? 'bg-[#8067FF] text-white font-bold'
                      : 'text-[#A9A8BA] hover:text-white'
                  }`}
                >
                  {spd}x
                </button>
              ))}
            </div>

            {/* Loop Toggle */}
            <button
              onClick={() => setIsLooping((p) => !p)}
              className={`p-2 rounded-xl border text-xs transition-all ${
                isLooping
                  ? 'bg-[#8067FF]/20 border-[#8067FF] text-[#8067FF]'
                  : 'bg-[#151725] border-[#303348] text-[#A9A8BA]'
              }`}
              title="Toggle Loop Mode"
            >
              <Repeat className="w-4 h-4" />
            </button>

            {/* Step-by-Step Toggle */}
            <button
              onClick={() => setIsStepByStep((p) => !p)}
              className={`px-2.5 py-1.5 rounded-xl border text-xs font-mono transition-all ${
                isStepByStep
                  ? 'bg-amber-500/20 border-amber-500 text-amber-300'
                  : 'bg-[#151725] border-[#303348] text-[#A9A8BA]'
              }`}
              title="Step-by-Step Practice Mode"
            >
              Step-by-Step
            </button>
          </div>

          {/* Center: Rewind / Play-Pause / Fast Forward */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setCurrentTime((t) => Math.max(0, t - 5))}
              className="w-9 h-9 rounded-xl bg-[#151725] hover:bg-[#202336] border border-[#303348] flex items-center justify-center text-[#A9A8BA] hover:text-white transition-all"
              title="Rewind 5s"
            >
              <Rewind className="w-4 h-4" />
            </button>

            <button
              onClick={() => setIsPlaying((p) => !p)}
              className="w-12 h-12 rounded-2xl bg-[#8067FF] hover:bg-[#6D53F0] text-white flex items-center justify-center shadow-lg shadow-[#8067FF]/40 hover:scale-105 active:scale-95 transition-all"
              title={isPlaying ? 'Pause (Space)' : 'Play (Space)'}
            >
              {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-0.5" />}
            </button>

            <button
              onClick={() => setCurrentTime((t) => Math.min(duration, t + 5))}
              className="w-9 h-9 rounded-xl bg-[#151725] hover:bg-[#202336] border border-[#303348] flex items-center justify-center text-[#A9A8BA] hover:text-white transition-all"
              title="Forward 5s"
            >
              <FastForward className="w-4 h-4" />
            </button>
          </div>

          {/* Right: Audio Volume / Mute */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsMuted((m) => !m)}
              className="w-9 h-9 rounded-xl bg-[#151725] hover:bg-[#202336] border border-[#303348] flex items-center justify-center text-[#A9A8BA] hover:text-white transition-all"
              title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
            >
              {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </footer>

      {/* ========================================================= */}
      {/* 5. LESSON COMPLETED MODAL */}
      {/* ========================================================= */}
      {isCompleted && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#121320] border border-[#303348] rounded-3xl p-8 max-w-md w-full text-center shadow-2xl relative">
            <div className="w-16 h-16 rounded-2xl bg-amber-400/10 border border-amber-400/30 flex items-center justify-center mx-auto mb-4 text-amber-400">
              <Award className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-extrabold text-white">Lesson Completed!</h2>
            <p className="text-sm text-[#A9A8BA] mt-2 mb-6">
              You mastered the technique demonstration for {activeScript.title}.
            </p>

            <div className="p-4 rounded-2xl bg-[#151725] border border-[#303348] mb-6 flex justify-around">
              <div>
                <span className="text-xs text-[#A9A8BA] font-mono block">Accuracy</span>
                <span className="text-lg font-bold text-emerald-400">98%</span>
              </div>
              <div className="border-r border-[#303348]" />
              <div>
                <span className="text-xs text-[#A9A8BA] font-mono block">XP Earned</span>
                <span className="text-lg font-bold text-[#8067FF]">+100 XP</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setCurrentTime(0);
                  setIsCompleted(false);
                  setIsPlaying(true);
                  triggeredAudioNotesRef.current.clear();
                  lastActiveCueIndexRef.current = -1;
                }}
                className="flex-1 py-3 rounded-xl bg-[#151725] hover:bg-[#202336] border border-[#303348] text-white font-bold text-sm transition-all"
              >
                Replay
              </button>
              <button
                onClick={() => {
                  progressService.markLessonCompleted(activeScript.id);
                  if (onComplete) onComplete();
                  onClose();
                }}
                className="flex-1 py-3 rounded-xl bg-[#8067FF] hover:bg-[#6D53F0] text-white font-bold text-sm shadow-lg shadow-[#8067FF]/30 transition-all hover:scale-105"
              >
                Finish & Claim
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
