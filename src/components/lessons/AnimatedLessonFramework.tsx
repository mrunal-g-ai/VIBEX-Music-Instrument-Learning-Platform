/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { InstrumentType, NoteGuide } from '../../types/vibex';
import {
  EducationalAnimatedLesson,
  PedagogicalStep,
  CameraAngle,
  LessonImplementationTier,
} from '../../types/animatedLessonEngine';
import { ANIMATED_LESSONS_COLLECTION } from '../../data/animatedLessonsCollection';
import { AnimatedMentorAvatar } from './AnimatedMentorAvatar';
import { PianoVisualizer } from '../instruments/PianoVisualizer';
import { BansuriVisualizer } from '../instruments/BansuriVisualizer';
import { ViolinVisualizer } from '../instruments/ViolinVisualizer';
import { MasterGuitarFretboard } from '../instruments/MasterGuitarFretboard';
import { VibexAudioEngine } from '../../services/audioEngine';
import { SpeechCoach } from '../../services/speechCoach';
import { GuitarProgressService } from '../../services/guitarProgressService';
import { VisionMonitor } from '../practice/VisionMonitor';
import { AudioIntelligenceStudio } from '../audio/AudioIntelligenceStudio';
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  Camera,
  ChevronRight,
  ChevronLeft,
  Award,
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  X,
  Eye,
  Repeat,
  FastForward,
  Rewind,
  MessageSquare,
  Mic,
  Activity,
  Compass,
  Zap,
  BookOpen,
  List,
  Sliders,
} from 'lucide-react';

interface AnimatedLessonFrameworkProps {
  lessonId?: string;
  instrument?: InstrumentType;
  onClose: () => void;
  onComplete?: () => void;
}

export const AnimatedLessonFramework: React.FC<AnimatedLessonFrameworkProps> = ({
  lessonId,
  instrument = 'guitar',
  onClose,
  onComplete,
}) => {
  const [selectedLessonId, setSelectedLessonId] = useState<string>(
    lessonId || (instrument === 'keyboard'
      ? 'keyboard_middle_c_triad'
      : instrument === 'violin'
      ? 'violin_open_strings_bowing'
      : instrument === 'bansuri'
      ? 'bansuri_holy_sa_shuddha'
      : 'guitar_intro_welcome')
  );

  const [isCurriculumDrawerOpen, setIsCurriculumDrawerOpen] = useState<boolean>(false);
  const [isVisionModalOpen, setIsVisionModalOpen] = useState<boolean>(false);
  const [isAudioStudioModalOpen, setIsAudioStudioModalOpen] = useState<boolean>(false);

  // Resolve active lesson from collection
  const activeLesson: EducationalAnimatedLesson = React.useMemo(() => {
    if (selectedLessonId && ANIMATED_LESSONS_COLLECTION[selectedLessonId]) {
      return ANIMATED_LESSONS_COLLECTION[selectedLessonId];
    }
    if (instrument === 'keyboard') {
      return ANIMATED_LESSONS_COLLECTION.keyboard_middle_c_triad;
    } else if (instrument === 'violin') {
      return ANIMATED_LESSONS_COLLECTION.violin_open_strings_bowing;
    } else if (instrument === 'bansuri') {
      return ANIMATED_LESSONS_COLLECTION.bansuri_holy_sa_shuddha;
    }
    return ANIMATED_LESSONS_COLLECTION.guitar_c_major_complete;
  }, [selectedLessonId, instrument]);

  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [stepTimerProgress, setStepTimerProgress] = useState<number>(0); // 0 to 1
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1.0);
  const [activeCameraAngle, setActiveCameraAngle] = useState<CameraAngle>('front_full');
  const [isLoopingStep, setIsLoopingStep] = useState<boolean>(false);
  const [showCaptions, setShowCaptions] = useState<boolean>(true);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [isFinishedModalOpen, setIsFinishedModalOpen] = useState<boolean>(false);

  // Guided Practice & Microphone state
  const [isListeningMic, setIsListeningMic] = useState<boolean>(false);
  const [livePitch, setLivePitch] = useState<{ note: string; frequency: number; cents: number } | null>(null);
  const [practiceVerified, setPracticeVerified] = useState<boolean>(false);

  // Filter lessons for the current instrument
  const instrumentLessons = React.useMemo(() => {
    return Object.values(ANIMATED_LESSONS_COLLECTION).filter(
      (l) => l.instrument === activeLesson.instrument
    );
  }, [activeLesson.instrument]);

  const handleSelectLesson = (id: string) => {
    setSelectedLessonId(id);
    setCurrentStepIndex(0);
    setStepTimerProgress(0);
    setIsPlaying(false);
    setIsCurriculumDrawerOpen(false);
  };

  const handleReplayCurrentStep = () => {
    setStepTimerProgress(0);
    setIsPlaying(true);
  };

  const containerRef = useRef<HTMLDivElement>(null);
  const stepTimerRef = useRef<NodeJS.Timeout | null>(null);
  const audioEngine = VibexAudioEngine.getInstance();
  const progressService = GuitarProgressService.getInstance();

  const steps = activeLesson.steps;
  const currentStep = steps[currentStepIndex] || steps[0];

  // Sync camera angle when step changes
  useEffect(() => {
    if (currentStep && currentStep.suggestedCameraAngle) {
      setActiveCameraAngle(currentStep.suggestedCameraAngle);
    }
    setStepTimerProgress(0);
    setPracticeVerified(false);

    // Speak dialogue with SpeechCoach
    if (!isMuted && showCaptions && currentStep) {
      SpeechCoach.speak(currentStep.dialogue);
    }

    // Trigger reference sound in phase 7
    if (currentStep.phase === 'reference_sound' && currentStep.referenceSound && !isMuted) {
      const snd = currentStep.referenceSound;
      snd.frequencies.forEach((freq, idx) => {
        setTimeout(() => {
          audioEngine.playInstrumentNote(snd.instrument, freq, snd.durationMs);
        }, idx * 60);
      });
    }
  }, [currentStepIndex, currentStep, isMuted, showCaptions]);

  // Main step progress timer
  useEffect(() => {
    if (!isPlaying) {
      if (stepTimerRef.current) clearInterval(stepTimerRef.current);
      return;
    }

    const durationSec = currentStep.durationSeconds / playbackSpeed;
    const intervalMs = 50;
    const increment = intervalMs / (durationSec * 1000);

    stepTimerRef.current = setInterval(() => {
      setStepTimerProgress((prev) => {
        const next = prev + increment;
        if (next >= 1.0) {
          if (isLoopingStep) {
            return 0;
          } else if (currentStepIndex < steps.length - 1) {
            setCurrentStepIndex((idx) => idx + 1);
            return 0;
          } else {
            setIsPlaying(false);
            setIsFinishedModalOpen(true);
            return 1.0;
          }
        }
        return next;
      });
    }, intervalMs);

    return () => {
      if (stepTimerRef.current) clearInterval(stepTimerRef.current);
    };
  }, [isPlaying, currentStepIndex, currentStep, playbackSpeed, isLoopingStep, steps.length]);

  // Microphone Tuner listener for Phase 10
  useEffect(() => {
    if (currentStep.phase !== 'guided_practice') {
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
        const targetFreq = currentStep.practiceCheckpoint?.targetFrequency;
        let cents = noteInfo.centsDeviation;
        if (targetFreq) {
          cents = Math.round(1200 * Math.log2(detectedFreq / targetFreq));
        }

        setLivePitch({
          note: noteInfo.noteName,
          frequency: detectedFreq,
          cents,
        });

        const cp = currentStep.practiceCheckpoint;
        if (cp && cp.targetFrequency) {
          const tol = cp.toleranceCents || 45;
          if (Math.abs(cents) <= tol) {
            setPracticeVerified(true);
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
  }, [currentStep]);

  // Clean up on unmount
  useEffect(() => {
    return () => {
      if (stepTimerRef.current) clearInterval(stepTimerRef.current);
      audioEngine.stopPitchTracking();
      audioEngine.stopMetronome();
    };
  }, []);

  // Keyboard navigation shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.code === 'Space') {
        e.preventDefault();
        setIsPlaying((p) => !p);
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        setCurrentStepIndex((idx) => Math.max(0, idx - 1));
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        setCurrentStepIndex((idx) => Math.min(steps.length - 1, idx + 1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [steps.length]);

  const handleToggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  // Convert current instrumentState to NoteGuide for visualizers
  const noteGuide: NoteGuide | null = React.useMemo(() => {
    const st = currentStep.instrumentState;
    if (st.activeFrets && st.activeFrets.length > 0) {
      const f = st.activeFrets[0];
      return {
        id: `fret_${f.string}_${f.fret}`,
        name: `${f.fret === 0 ? 'Open' : `Fret ${f.fret}`}`,
        frequency: 261.63,
        durationMs: 800,
        stringIndex: f.string,
        fret: f.fret,
        finger: f.finger,
        startTimeMs: 0,
      };
    } else if (st.activeKeys && st.activeKeys.length > 0) {
      return {
        id: `key_${st.activeKeys[0]}`,
        name: st.activeKeys[0],
        frequency: 261.63,
        durationMs: 800,
        startTimeMs: 0,
      };
    } else if (st.activeViolinString) {
      return {
        id: `vln_${st.activeViolinString}`,
        name: `${st.activeViolinString} String`,
        frequency: st.activeViolinString === 'A' ? 440 : 659.25,
        durationMs: 1200,
        stringIndex: st.activeViolinString === 'A' ? 2 : 3,
        finger: st.activeViolinFinger || 0,
        bowDirection: st.activeBowDirection || 'down',
        startTimeMs: 0,
      };
    } else if (st.activeBansuriHoles) {
      return {
        id: `ban_${st.activeSwara || 'Sa'}`,
        name: st.activeSwara || 'Sa',
        swara: st.activeSwara || 'Sa',
        frequency: 261.63,
        durationMs: 1200,
        holes: st.activeBansuriHoles,
        startTimeMs: 0,
      };
    }
    return null;
  }, [currentStep]);

  // Tier badge formatting
  const getTierBadge = (tier: LessonImplementationTier) => {
    switch (tier) {
      case 'fully_implemented_animation':
        return { label: 'Interactive Animation', bg: 'bg-emerald-500/20', text: 'text-emerald-300', border: 'border-emerald-500/40' };
      case 'rendered_video_asset':
        return { label: 'Pre-Rendered Video', bg: 'bg-blue-500/20', text: 'text-blue-300', border: 'border-blue-500/40' };
      case 'interactive_3d_demonstration':
        return { label: 'Interactive 3D Stage', bg: 'bg-purple-500/20', text: 'text-purple-300', border: 'border-purple-500/40' };
      default:
        return { label: 'Planned Content', bg: 'bg-amber-500/20', text: 'text-amber-300', border: 'border-amber-500/40' };
    }
  };

  const tierBadge = getTierBadge(activeLesson.implementationTier);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 bg-[#07080E] text-[#F6F4FF] flex flex-col justify-between overflow-hidden select-none font-sans"
    >
      {/* ========================================================= */}
      {/* 1. TOP HEADER & CAMERA CONTROLS BAR */}
      {/* ========================================================= */}
      <header className="min-h-16 py-2.5 px-4 sm:px-6 bg-[#0D0E17]/95 border-b border-[#303348] flex items-center justify-between gap-4 z-30 backdrop-blur-md shrink-0">
        <div className="flex items-center gap-3 sm:gap-4 min-w-0">
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-xl bg-[#151725] hover:bg-[#202336] border border-[#303348] flex items-center justify-center text-[#A9A8BA] hover:text-white transition-all shrink-0"
            title="Exit Lesson"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="min-w-0">
            <div className="flex items-center gap-2 mb-0.5 flex-wrap">
              <span className={`px-2 py-0.5 rounded-full border text-[10px] font-mono font-bold uppercase ${tierBadge.bg} ${tierBadge.text} ${tierBadge.border} shrink-0`}>
                {tierBadge.label}
              </span>
              <span className="text-[#303348] hidden sm:inline">•</span>
              <span className="text-[11px] font-mono text-[#8067FF] font-semibold uppercase shrink-0">
                {activeLesson.instrument} • {activeLesson.difficulty}
              </span>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-sm sm:text-base md:text-lg font-extrabold tracking-tight text-white leading-tight truncate">
                {activeLesson.title}
              </h1>
              {instrumentLessons.length > 1 && (
                <button
                  onClick={() => setIsCurriculumDrawerOpen((prev) => !prev)}
                  className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-[#151725] hover:bg-[#202336] border border-[#303348] text-xs font-mono text-[#8067FF] hover:text-white transition-all ml-1 shrink-0"
                  title="Browse Curriculum Journey"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Journey ({instrumentLessons.length})</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Camera Perspective Switcher & Utility */}
        <div className="flex items-center gap-2">
          {/* Camera Selector Pills */}
          <div className="hidden md:flex items-center bg-[#151725] rounded-xl border border-[#303348] p-0.5">
            {[
              { id: 'front_full' as CameraAngle, label: 'Full Teacher' },
              { id: 'closeup_action' as CameraAngle, label: 'Action Zoom' },
              { id: 'overhead_hands' as CameraAngle, label: 'Hand Dome' },
              { id: 'side_posture' as CameraAngle, label: 'Posture Angle' },
            ].map(({ id, label }) => (
              <button
                key={id}
                onClick={() => setActiveCameraAngle(id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-all ${
                  activeCameraAngle === id
                    ? 'bg-[#8067FF] text-white font-bold shadow-md shadow-[#8067FF]/30'
                    : 'text-[#A9A8BA] hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* AI Posture Monitor Modal Toggle */}
          <button
            onClick={() => setIsVisionModalOpen(true)}
            className="hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#151725] hover:bg-[#202336] border border-[#303348] text-xs font-mono text-[#A9A8BA] hover:text-emerald-400 transition-all"
            title="Open AI Vision Posture Monitor"
          >
            <Activity className="w-3.5 h-3.5 text-emerald-400" />
            <span>AI Posture</span>
          </button>

          {/* Audio Tuner Modal Toggle */}
          <button
            onClick={() => setIsAudioStudioModalOpen(true)}
            className="hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#151725] hover:bg-[#202336] border border-[#303348] text-xs font-mono text-[#A9A8BA] hover:text-amber-400 transition-all"
            title="Open Audio Tuner & DSP"
          >
            <Sliders className="w-3.5 h-3.5 text-amber-400" />
            <span>Tuner</span>
          </button>

          {/* Subtitles CC */}
          <button
            onClick={() => setShowCaptions((p) => !p)}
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
      {/* 2. 10-STEP PEDAGOGICAL PROGRESSION BREADCRUMB */}
      {/* ========================================================= */}
      <div className="w-full bg-[#121320] border-b border-[#25273B] px-6 py-2.5 flex items-center justify-between overflow-x-auto z-20">
        <div className="flex items-center gap-2">
          {steps.map((step, idx) => {
            const isCurrent = idx === currentStepIndex;
            const isPast = idx < currentStepIndex;
            return (
              <button
                key={step.id}
                onClick={() => {
                  setCurrentStepIndex(idx);
                }}
                className={`px-3 py-1 rounded-xl text-xs font-mono transition-all border shrink-0 flex items-center gap-1.5 ${
                  isCurrent
                    ? 'bg-[#8067FF] text-white border-white/30 shadow-md shadow-[#8067FF]/30 font-bold scale-105'
                    : isPast
                    ? 'bg-[#151725] text-emerald-300 border-emerald-500/30'
                    : 'bg-[#151725] text-[#A9A8BA] border-[#303348] hover:border-[#8067FF]/40'
                }`}
              >
                {isPast ? (
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                ) : (
                  <span className="w-3.5 h-3.5 rounded-full bg-white/10 flex items-center justify-center text-[9px]">
                    {idx + 1}
                  </span>
                )}
                <span>{step.phaseTitle.split('. ')[1] || step.phaseTitle}</span>
              </button>
            );
          })}
        </div>

        {/* Wrist angle telemetry tag */}
        {currentStep.wristAngleDegrees && (
          <div className="hidden lg:flex items-center gap-1.5 text-xs font-mono text-emerald-300 bg-emerald-950/40 border border-emerald-800/40 px-3 py-1 rounded-full shrink-0">
            <Activity className="w-3.5 h-3.5 text-emerald-400" />
            <span>Wrist Angle: {currentStep.wristAngleDegrees}° (Optimal)</span>
          </div>
        )}
      </div>

      {/* ========================================================= */}
      {/* 3. DYNAMIC ANIMATION STAGE (PERSPECTIVE TRANSFORMED) */}
      {/* ========================================================= */}
      <main className="flex-1 w-full max-w-7xl mx-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center overflow-y-auto">
        {/* Left Column: 2D Animated Avatar Mentor & Body Alignment */}
        <div
          className={`w-full h-full max-h-[460px] flex items-center justify-center transition-all duration-300 ${
            activeCameraAngle === 'closeup_action' || activeCameraAngle === 'overhead_hands'
              ? 'lg:col-span-3 opacity-60 scale-95'
              : 'lg:col-span-5 opacity-100 scale-100'
          }`}
        >
          <AnimatedMentorAvatar
            instrument={activeLesson.instrument}
            mentorAction={
              currentStep.phase === 'finger_movement'
                ? 'fret_note'
                : currentStep.phase === 'posture_guide'
                ? 'hold_posture'
                : 'explain'
            }
            mentorPosture="sitting_upright"
            isSpeaking={isPlaying && !isMuted}
            isPlayingAudio={isPlaying}
            activeNoteLabel={currentStep.practiceCheckpoint?.targetNoteName}
            className="w-full h-full"
          />
        </div>

        {/* Right Column: Realistic Technique Stage with Movement Paths */}
        <div
          className={`${
            activeCameraAngle === 'closeup_action' || activeCameraAngle === 'overhead_hands'
              ? 'lg:col-span-9'
              : 'lg:col-span-7'
          } w-full bg-[#0D0E17] rounded-3xl border border-[#303348] p-6 shadow-2xl flex flex-col justify-between relative overflow-hidden transition-all duration-300`}
        >
          {/* Phase Badge & Description */}
          <div className="flex items-start justify-between gap-4 mb-3">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-mono font-bold text-[#8067FF] uppercase tracking-wider">
                  Phase {currentStep.phaseNumber} of 10: {currentStep.phaseTitle}
                </span>
              </div>
              <p className="text-xs text-[#A9A8BA]">
                {currentStep.postureDescription || 'Observe realistic biomechanical alignment and finger trajectory below'}
              </p>
            </div>

            {currentStep.phase === 'common_mistakes' && (
              <span className="px-3 py-1 rounded-full bg-red-500/20 border border-red-500/40 text-red-300 text-xs font-mono flex items-center gap-1.5 animate-pulse">
                <AlertTriangle className="w-3.5 h-3.5" />
                Pitfall Analysis
              </span>
            )}

            {currentStep.phase === 'corrective_demo' && (
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-mono flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                Corrective Fix
              </span>
            )}
          </div>

          {/* Technique Instrument Component Rendering */}
          <div className="w-full my-auto py-2 relative">
            {activeLesson.instrument === 'guitar' && (
              <MasterGuitarFretboard
                highlightedFrets={
                  currentStep.instrumentState.activeFrets?.map((f) => ({
                    stringIndex: f.string,
                    fret: f.fret,
                    finger: f.finger,
                  })) || []
                }
              />
            )}

            {activeLesson.instrument === 'keyboard' && (
              <PianoVisualizer
                activeNote={noteGuide}
                onKeyPlay={(_key, freq) => {
                  audioEngine.playInstrumentNote('keyboard', freq, 700);
                }}
              />
            )}

            {activeLesson.instrument === 'violin' && (
              <ViolinVisualizer
                activeNote={noteGuide}
                onNotePlay={(_str, _finger, freq) => {
                  audioEngine.playInstrumentNote('violin', freq, 800);
                }}
              />
            )}

            {activeLesson.instrument === 'bansuri' && (
              <BansuriVisualizer
                activeNote={noteGuide}
                onSwaraPlay={(_swara, freq) => {
                  audioEngine.playInstrumentNote('bansuri', freq, 1200);
                }}
              />
            )}

            {/* Dynamic Movement Paths Overlay (SVG vectors showing finger drop, strum, bow, breath) */}
            {currentStep.movementPaths && currentStep.movementPaths.length > 0 && (
              <div className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center">
                <svg className="w-full h-full" viewBox="0 0 300 200">
                  {currentStep.movementPaths.map((mv) => (
                    <g key={mv.id}>
                      <line
                        x1={mv.from.x}
                        y1={mv.from.y}
                        x2={mv.to.x}
                        y2={mv.to.y}
                        stroke={mv.color || '#54D6C3'}
                        strokeWidth="3"
                        strokeDasharray="6 4"
                        className="animate-pulse"
                      />
                      <circle cx={mv.to.x} cy={mv.to.y} r="5" fill={mv.color || '#54D6C3'} />
                      {mv.label && (
                        <text
                          x={(mv.from.x + mv.to.x) / 2}
                          y={(mv.from.y + mv.to.y) / 2 - 8}
                          fill={mv.color || '#54D6C3'}
                          fontSize="9"
                          fontFamily="monospace"
                          textAnchor="middle"
                          className="font-bold drop-shadow"
                        >
                          {mv.label}
                        </text>
                      )}
                    </g>
                  ))}
                </svg>
              </div>
            )}
          </div>

          {/* Highlighted Finger Indicators */}
          {currentStep.fingerHighlights && currentStep.fingerHighlights.length > 0 && (
            <div className="mt-3 flex items-center gap-2 flex-wrap bg-[#151725] p-2.5 rounded-2xl border border-[#303348]">
              <span className="text-[10px] font-mono text-[#A9A8BA] uppercase tracking-wider">
                Fingers Active:
              </span>
              {currentStep.fingerHighlights.map((f, i) => (
                <div
                  key={i}
                  className="px-2.5 py-1 rounded-xl text-xs font-mono font-bold flex items-center gap-1.5 border"
                  style={{
                    backgroundColor: `${f.color}20`,
                    borderColor: `${f.color}50`,
                    color: f.color,
                  }}
                >
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: f.color }} />
                  <span>{f.name}</span>
                  {f.targetStringOrKey && <span className="opacity-70">({f.targetStringOrKey})</span>}
                </div>
              ))}
            </div>
          )}

          {/* Common Mistakes vs Corrective Comparison Card (Phases 8 & 9) */}
          {currentStep.mistakeComparison && (
            <div className="mt-4 p-4 rounded-2xl bg-[#151725] border border-amber-500/30 flex flex-col gap-3">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-red-500/20 border border-red-500/40 flex items-center justify-center text-red-400 shrink-0">
                  <X className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold text-red-400 uppercase tracking-wider block">
                    Common Pitfall
                  </span>
                  <p className="text-xs text-[#F6F4FF] mt-0.5 font-medium leading-relaxed">
                    {currentStep.mistakeComparison.mistakeDescription}
                  </p>
                  <p className="text-[11px] text-[#A9A8BA] mt-0.5 font-mono">
                    Root Cause: {currentStep.mistakeComparison.cause}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-3 border-t border-[#303348]">
                <div className="w-8 h-8 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shrink-0">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-wider block">
                    Corrective Mechanical Action
                  </span>
                  <p className="text-xs text-[#F6F4FF] mt-0.5 font-medium leading-relaxed">
                    {currentStep.mistakeComparison.correctiveDescription}
                  </p>
                  <p className="text-[11px] text-emerald-300 mt-0.5 font-mono">
                    Action: {currentStep.mistakeComparison.correctiveAction}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Guided Practice Live Checkpoint (Phase 10) */}
          {currentStep.practiceCheckpoint && (
            <div className="mt-4 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/40 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-amber-300">
                  <Mic className="w-4 h-4 animate-pulse" />
                  <span className="text-xs font-mono font-bold uppercase">Live Performance Feedback</span>
                </div>
                <span className="text-xs font-mono text-white">
                  Target: <strong>{currentStep.practiceCheckpoint.targetNoteName}</strong>
                </span>
              </div>

              {/* Pitch Error Cent Meter */}
              <div className="relative w-full h-3 bg-[#0D0E17] rounded-full overflow-hidden border border-[#303348]">
                <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-white/40 -translate-x-1/2" />
                <div
                  className="absolute top-0 bottom-0 w-4 rounded-full transition-all duration-100"
                  style={{
                    left: `${Math.min(100, Math.max(0, 50 + (livePitch?.cents || 0)))}%`,
                    backgroundColor: practiceVerified ? '#4ADE80' : '#8067FF',
                  }}
                />
              </div>

              <div className="flex items-center justify-between text-xs font-mono text-[#A9A8BA]">
                <span>{practiceVerified ? '✨ Pitch Match Verified!' : currentStep.practiceCheckpoint.hint}</span>
                <span>Detected: {livePitch?.note || 'Listening...'}</span>
              </div>
            </div>
          )}

          {/* Live Subtitle Caption Box */}
          {showCaptions && (
            <div className="mt-4 px-4 py-3 rounded-2xl bg-[#151725]/90 border border-[#303348] flex items-center gap-3 backdrop-blur-sm shadow-inner">
              <div className="w-8 h-8 rounded-xl bg-[#8067FF]/20 border border-[#8067FF]/30 flex items-center justify-center text-[#8067FF] shrink-0">
                <MessageSquare className="w-4 h-4" />
              </div>
              <p className="text-sm text-[#F6F4FF] leading-relaxed font-medium">
                {currentStep.dialogue}
              </p>
            </div>
          )}
        </div>
      </main>

      {/* ========================================================= */}
      {/* 4. PLAYER CONTROLS & TIMELINE PROGRESS */}
      {/* ========================================================= */}
      <footer className="w-full bg-[#0D0E17]/95 border-t border-[#303348] p-4 sm:px-8 z-30 backdrop-blur-md">
        {/* Step Timeline Progress Bar */}
        <div className="w-full h-2 bg-[#151725] rounded-full overflow-hidden mb-3 border border-[#303348]">
          <div
            className="h-full bg-gradient-to-r from-[#8067FF] to-[#54D6C3] transition-all duration-75"
            style={{ width: `${stepTimerProgress * 100}%` }}
          />
        </div>

        <div className="flex items-center justify-between flex-wrap gap-3">
          {/* Left: Speed presets, Replay, & Loop */}
          <div className="flex items-center gap-2">
            <div className="flex items-center bg-[#151725] rounded-xl border border-[#303348] p-0.5">
              {[0.25, 0.5, 0.75, 1.0, 1.25].map((spd) => (
                <button
                  key={spd}
                  onClick={() => setPlaybackSpeed(spd)}
                  className={`px-2 py-1 rounded-lg text-xs font-mono transition-all ${
                    playbackSpeed === spd
                      ? 'bg-[#8067FF] text-white font-bold'
                      : 'text-[#A9A8BA] hover:text-white'
                  }`}
                  title={`${spd}x Speed`}
                >
                  {spd}x
                </button>
              ))}
            </div>

            <button
              onClick={handleReplayCurrentStep}
              className="p-2 rounded-xl border border-[#303348] bg-[#151725] hover:bg-[#202336] text-xs text-[#A9A8BA] hover:text-white transition-all"
              title="Replay Current Phase"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <button
              onClick={() => setIsLoopingStep((p) => !p)}
              className={`p-2 rounded-xl border text-xs transition-all ${
                isLoopingStep
                  ? 'bg-[#8067FF]/20 border-[#8067FF] text-[#8067FF]'
                  : 'bg-[#151725] border-[#303348] text-[#A9A8BA]'
              }`}
              title="Loop Step"
            >
              <Repeat className="w-4 h-4" />
            </button>
          </div>

          {/* Center: Previous Step, Play/Pause, Next Step */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setCurrentStepIndex((idx) => Math.max(0, idx - 1))}
              disabled={currentStepIndex === 0}
              className="w-9 h-9 rounded-xl bg-[#151725] hover:bg-[#202336] disabled:opacity-30 border border-[#303348] flex items-center justify-center text-[#A9A8BA] hover:text-white transition-all"
              title="Previous Step"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              onClick={() => setIsPlaying((p) => !p)}
              className="w-12 h-12 rounded-2xl bg-[#8067FF] hover:bg-[#6D53F0] text-white flex items-center justify-center shadow-lg shadow-[#8067FF]/40 hover:scale-105 active:scale-95 transition-all"
              title={isPlaying ? 'Pause (Space)' : 'Play (Space)'}
            >
              {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-0.5 fill-current" />}
            </button>

            <button
              onClick={() => setCurrentStepIndex((idx) => Math.min(steps.length - 1, idx + 1))}
              disabled={currentStepIndex === steps.length - 1}
              className="w-9 h-9 rounded-xl bg-[#151725] hover:bg-[#202336] disabled:opacity-30 border border-[#303348] flex items-center justify-center text-[#A9A8BA] hover:text-white transition-all"
              title="Next Step"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Right: Audio Mute */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsMuted((m) => !m)}
              className="w-9 h-9 rounded-xl bg-[#151725] hover:bg-[#202336] border border-[#303348] flex items-center justify-center text-[#A9A8BA] hover:text-white transition-all"
              title={isMuted ? 'Unmute' : 'Mute'}
            >
              {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </footer>

      {/* ========================================================= */}
      {/* 5. LESSON COMPLETED MODAL */}
      {/* ========================================================= */}
      {isFinishedModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#121320] border border-[#303348] rounded-3xl p-8 max-w-md w-full text-center shadow-2xl relative">
            <div className="w-16 h-16 rounded-2xl bg-amber-400/10 border border-amber-400/30 flex items-center justify-center mx-auto mb-4 text-amber-400">
              <Award className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-extrabold text-white">Masterclass Complete!</h2>
            <p className="text-sm text-[#A9A8BA] mt-2 mb-6">
              You completed all 10 pedagogical steps for {activeLesson.title}.
            </p>

            <div className="p-4 rounded-2xl bg-[#151725] border border-[#303348] mb-6 flex justify-around">
              <div>
                <span className="text-xs text-[#A9A8BA] font-mono block">Technique</span>
                <span className="text-lg font-bold text-emerald-400">Mastered</span>
              </div>
              <div className="border-r border-[#303348]" />
              <div>
                <span className="text-xs text-[#A9A8BA] font-mono block">XP Earned</span>
                <span className="text-lg font-bold text-[#8067FF]">+150 XP</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setCurrentStepIndex(0);
                  setIsFinishedModalOpen(false);
                  setIsPlaying(true);
                }}
                className="flex-1 py-3 rounded-xl bg-[#151725] hover:bg-[#202336] border border-[#303348] text-white font-bold text-sm transition-all"
              >
                Replay
              </button>
              <button
                onClick={() => {
                  progressService.markLessonCompleted(activeLesson.id);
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

      {/* ========================================================= */}
      {/* 6. CURRICULUM JOURNEY DRAWER */}
      {/* ========================================================= */}
      {isCurriculumDrawerOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex justify-start">
          <div className="w-full max-w-md bg-[#0D0E17] border-r border-[#303348] h-full flex flex-col p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-[#303348] mb-4">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#8067FF]" />
                <h3 className="text-lg font-bold text-white capitalize">{activeLesson.instrument} Journey</h3>
              </div>
              <button
                onClick={() => setIsCurriculumDrawerOpen(false)}
                className="w-8 h-8 rounded-lg bg-[#151725] hover:bg-[#202336] border border-[#303348] flex items-center justify-center text-[#A9A8BA] hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-[#A9A8BA] mb-4 font-mono">
              Select any foundational lesson to begin step-by-step procedural instruction:
            </p>

            <div className="flex-1 overflow-y-auto space-y-2 pr-1">
              {instrumentLessons.map((l, idx) => {
                const isSelected = l.id === activeLesson.id;
                const badge = getTierBadge(l.implementationTier);
                return (
                  <button
                    key={l.id}
                    onClick={() => handleSelectLesson(l.id)}
                    className={`w-full text-left p-3.5 rounded-2xl border transition-all flex flex-col gap-1.5 ${
                      isSelected
                        ? 'bg-[#8067FF]/20 border-[#8067FF] text-white shadow-lg'
                        : 'bg-[#151725] border-[#303348] text-[#A9A8BA] hover:border-[#8067FF]/40 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-white/10 text-[10px] font-mono flex items-center justify-center font-bold text-white">
                          {idx + 1}
                        </span>
                        <span className="text-xs font-bold text-white truncate max-w-[210px]">{l.title}</span>
                      </div>
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-mono border ${badge.bg} ${badge.text} ${badge.border}`}>
                        {l.difficulty}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#A9A8BA] line-clamp-2 leading-relaxed">
                      {l.subtitle || l.learningObjectives[0]}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
          <div className="flex-1 cursor-pointer" onClick={() => setIsCurriculumDrawerOpen(false)} />
        </div>
      )}

      {/* ========================================================= */}
      {/* 7. AI POSTURE VISION MODAL */}
      {/* ========================================================= */}
      {isVisionModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#0D0E17] border border-[#303348] rounded-3xl w-full max-w-4xl p-6 shadow-2xl relative max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between pb-3 border-b border-[#303348] mb-4">
              <div className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-emerald-400" />
                <h3 className="text-base font-bold text-white font-mono">
                  Live AI Vision Biomechanics ({activeLesson.instrument.toUpperCase()})
                </h3>
              </div>
              <button
                onClick={() => setIsVisionModalOpen(false)}
                className="w-8 h-8 rounded-lg bg-[#151725] hover:bg-[#202336] border border-[#303348] flex items-center justify-center text-[#A9A8BA] hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">
              <VisionMonitor instrument={activeLesson.instrument} isActive={isVisionModalOpen} />
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 8. AUDIO INTELLIGENCE TUNER MODAL */}
      {/* ========================================================= */}
      {isAudioStudioModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#0D0E17] border border-[#303348] rounded-3xl w-full max-w-4xl p-6 shadow-2xl relative max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between pb-3 border-b border-[#303348] mb-4">
              <div className="flex items-center gap-2">
                <Sliders className="w-5 h-5 text-amber-400" />
                <h3 className="text-base font-bold text-white font-mono">
                  Real-Time Polyphonic & Swara Audio Intelligence Studio
                </h3>
              </div>
              <button
                onClick={() => setIsAudioStudioModalOpen(false)}
                className="w-8 h-8 rounded-lg bg-[#151725] hover:bg-[#202336] border border-[#303348] flex items-center justify-center text-[#A9A8BA] hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">
              <AudioIntelligenceStudio instrument={activeLesson.instrument} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
