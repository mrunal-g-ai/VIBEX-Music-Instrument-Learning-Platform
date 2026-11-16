/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  PianoLesson,
  PianoVideoScene,
} from '../../types/pianoKingdom';
import { PIANO_KINGDOM_WORLDS } from '../../data/pianoKingdomCurriculum';
import { PianoInstructorAvatar } from './PianoInstructorAvatar';
import { VibexAudioEngine } from '../../services/audioEngine';
import { PianoProgressService } from '../../services/pianoProgressService';
import { VideoAssetRegistryService } from '../../services/videoAssetRegistry';
import { VIBE_MENTOR_PROFILE } from '../../types/characterMentor';
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  ChevronRight,
  ChevronLeft,
  ArrowRight,
  BookOpen,
  Sparkles,
  AlertCircle,
  CheckCircle,
  HelpCircle,
  Info,
  Clock,
  Zap,
  Award,
  Layers,
  MapPin,
  ExternalLink,
} from 'lucide-react';

interface PianoLearnViewProps {
  lesson: PianoLesson;
  onStartPractice: (lesson: PianoLesson) => void;
  onBackToMap: () => void;
  onSelectLesson?: (lessonId: string) => void;
}

export const PianoLearnView: React.FC<PianoLearnViewProps> = ({
  lesson,
  onStartPractice,
  onBackToMap,
}) => {
  const world = PIANO_KINGDOM_WORLDS.find((w) => w.id === lesson.worldId);
  const audioEngine = useRef(VibexAudioEngine.getInstance());
  const progressService = useRef(PianoProgressService.getInstance());
  const videoRegistry = useRef(VideoAssetRegistryService.getInstance());

  // Video Simulation Player State
  const [currentSceneIdx, setCurrentSceneIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [speechEnabled, setSpeechEnabled] = useState(true);
  const [showManifestModal, setShowManifestModal] = useState(false);
  const [activePianoKeys, setActivePianoKeys] = useState<string[]>([]);

  // Assessment Quiz State
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<Record<string, boolean>>({});

  // Load 8-scene production video manifest for this lesson
  const manifest = videoRegistry.current.getVideoManifest(lesson.id);
  const scenes = manifest && manifest.scenes && manifest.scenes.length > 0
    ? manifest.scenes.map((s) => ({
        sceneNumber: s.sceneIndex,
        title: s.sceneTitle,
        narration: s.audioNarrationScript,
        visualCues: s.instructorActionDescription,
        instructorPose:
          s.cameraPerspective === 'closeup_knuckles'
            ? ('playing' as const)
            : s.sceneIndex === 1
            ? ('welcome' as const)
            : s.sceneIndex === 6
            ? ('correcting' as const)
            : s.sceneIndex === 7 || s.sceneIndex === 8
            ? ('celebrating' as const)
            : ('explaining' as const),
        activeKeys: lesson.diagramKeybed.highlightKeys,
        generationPrompt: s.fullVideoGenPrompt,
      }))
    : lesson.videoScenes || [];

  const currentScene = scenes[currentSceneIdx];

  // Mark learn as completed when opened
  useEffect(() => {
    progressService.current.markLearnCompleted(lesson.id);
  }, [lesson.id]);

  // Handle Speech & Audio Simulation for current scene
  useEffect(() => {
    if (!currentScene) return;

    // Highlight keys in scene
    setActivePianoKeys(currentScene.activeKeys || []);

    // Play corresponding notes via Grand Piano synth when scene starts
    if (currentScene.activeKeys && currentScene.activeKeys.length > 0) {
      currentScene.activeKeys.forEach((k, idx) => {
        const freq = audioEngine.current.noteToFrequency(k);
        setTimeout(() => {
          audioEngine.current.playInstrumentNote('keyboard', freq, 600, 0.7);
        }, idx * 250);
      });
    }

    // Web Speech API for instructor voice narration
    if (speechEnabled && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel(); // Stop prior
      if (isPlaying) {
        const utterance = new SpeechSynthesisUtterance(currentScene.narration);
        utterance.rate = playbackSpeed;
        utterance.pitch = 1.2; // Bright, cheerful, energetic pitch for Vibe

        // Try to pick a natural English voice if available
        const voices = window.speechSynthesis.getVoices();
        const preferredVoice = voices.find(
          (v) =>
            v.lang.startsWith('en') &&
            (v.name.includes('Samantha') ||
              v.name.includes('Natural') ||
              v.name.includes('Google') ||
              v.name.includes('Female'))
        );
        if (preferredVoice) utterance.voice = preferredVoice;

        utterance.onend = () => {
          // If in auto-play mode, advance scene
          if (isPlaying && currentSceneIdx < scenes.length - 1) {
            setTimeout(() => {
              setCurrentSceneIdx((prev) => prev + 1);
            }, 1200 / playbackSpeed);
          } else if (currentSceneIdx === scenes.length - 1) {
            setIsPlaying(false);
          }
        };

        window.speechSynthesis.speak(utterance);
      }
    }

    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [currentSceneIdx, isPlaying, speechEnabled, playbackSpeed]);

  const handlePlayPause = () => {
    setIsPlaying((prev) => !prev);
  };

  const handleRestart = () => {
    setCurrentSceneIdx(0);
    setIsPlaying(true);
  };

  const handleNextScene = () => {
    if (currentSceneIdx < scenes.length - 1) {
      setCurrentSceneIdx((prev) => prev + 1);
    }
  };

  const handlePrevScene = () => {
    if (currentSceneIdx > 0) {
      setCurrentSceneIdx((prev) => prev - 1);
    }
  };

  const handleKeyClick = (noteName: string) => {
    const freq = audioEngine.current.noteToFrequency(noteName);
    audioEngine.current.playInstrumentNote('keyboard', freq, 700, 0.85);
    setActivePianoKeys([noteName]);
    setTimeout(() => {
      setActivePianoKeys((prev) => prev.filter((k) => k !== noteName));
    }, 400);
  };

  // Keyboard range for simulation (C3 to C5, focusing on C4 Middle C)
  const pianoKeys = [
    { note: 'C4', isBlack: false, label: 'C4 (Mid)' },
    { note: 'C#4', isBlack: true, label: 'C#' },
    { note: 'D4', isBlack: false, label: 'D4' },
    { note: 'D#4', isBlack: true, label: 'D#' },
    { note: 'E4', isBlack: false, label: 'E4' },
    { note: 'F4', isBlack: false, label: 'F4' },
    { note: 'F#4', isBlack: true, label: 'F#' },
    { note: 'G4', isBlack: false, label: 'G4' },
    { note: 'G#4', isBlack: true, label: 'G#' },
    { note: 'A4', isBlack: false, label: 'A4' },
    { note: 'A#4', isBlack: true, label: 'A#' },
    { note: 'B4', isBlack: false, label: 'B4' },
    { note: 'C5', isBlack: false, label: 'C5' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-indigo-950/40 text-slate-100 pb-28 pt-4 px-4 sm:px-6 max-w-6xl mx-auto">
      {/* 1. TOP HEADER & BREADCRUMBS */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToMap}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700/60 text-xs font-medium text-slate-300 transition-all hover:text-white"
          >
            <MapPin className="w-3.5 h-3.5 text-indigo-400" />
            <span>Kingdom Map</span>
          </button>
          <div className="h-4 w-[1px] bg-slate-800" />
          <span className="text-xs uppercase tracking-wider font-semibold text-indigo-400/90 flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Learn Section (No Graded Drills)
          </span>
        </div>

        {/* World Badge */}
        {world && (
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-900/40 border border-indigo-500/30 text-xs text-indigo-200">
            <span>{world.icon}</span>
            <span className="font-semibold">{world.name}</span>
            <span className="text-indigo-400">• Lesson {lesson.lessonNumber} of 24</span>
          </div>
        )}
      </div>

      {/* 2. LESSON HERO TITLE */}
      <div className="mb-6 bg-gradient-to-r from-slate-900/90 via-indigo-950/40 to-slate-900/90 border border-indigo-500/20 rounded-2xl p-5 sm:p-6 backdrop-blur-md shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-md text-[11px] font-bold tracking-wider uppercase bg-amber-400/20 text-amber-300 border border-amber-400/30">
                Lesson {lesson.lessonNumber}
              </span>
              {lesson.isBoss && (
                <span className="px-2.5 py-0.5 rounded-md text-[11px] font-bold tracking-wider uppercase bg-rose-500/20 text-rose-300 border border-rose-500/30 flex items-center gap-1">
                  <Award className="w-3 h-3" /> Boss Masterclass
                </span>
              )}
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {lesson.title}
            </h1>
            <p className="text-sm sm:text-base text-slate-300 mt-1 max-w-2xl font-light">
              {lesson.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <div className="flex items-center gap-1.5 text-xs text-slate-400">
              <Clock className="w-4 h-4 text-indigo-400" />
              <span>{lesson.estimatedMinutes} mins</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-amber-300 font-semibold bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
              <Zap className="w-4 h-4 text-amber-400" />
              <span>+{lesson.xpReward} XP</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. INTERACTIVE PROCEDURAL TEACHING VIDEO PLAYER */}
      <div className="mb-8 bg-slate-900/90 border border-indigo-500/30 rounded-2xl overflow-hidden shadow-2xl backdrop-blur-md">
        {/* Top Video Header / Awaiting Gen Badge */}
        <div className="px-4 py-2.5 bg-slate-950/80 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping" />
            <span className="font-semibold text-slate-200">
              Vibe AI Masterclass Video (8-Scene Full Lesson)
            </span>
            <span className="text-[11px] text-amber-300/80 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20 hidden sm:inline-block">
              Interactive Procedural Simulation · Awaiting 1080p AI Video Gen
            </span>
          </div>

          <button
            onClick={() => setShowManifestModal(true)}
            className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-indigo-300 transition-colors"
          >
            <Info className="w-3.5 h-3.5" />
            <span>View Scene Storyboard Manifest</span>
          </button>
        </div>

        {/* Video Canvas / Stage Area */}
        <div className="relative aspect-video max-h-[460px] bg-gradient-to-b from-indigo-950/70 via-slate-900 to-slate-950 p-4 sm:p-6 flex flex-col justify-between overflow-hidden">
          {/* Subtle Studio Backdrop Elements */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.15)_0,transparent_70%)] pointer-events-none" />
          <div className="absolute top-4 right-4 text-[10px] tracking-widest text-slate-500 uppercase font-mono">
            VIBEX AI STUDIO • SCENE {currentSceneIdx + 1}/{scenes.length}
          </div>

          {/* Instructor & Lesson Dynamic Visual Stage */}
          <div className="relative z-10 flex-1 flex flex-col sm:flex-row items-center justify-center gap-6 my-2">
            {/* Instructor Avatar with speaking expression */}
            <div className="flex flex-col items-center shrink-0">
              <PianoInstructorAvatar
                mentorId="vibe"
                pose={currentScene?.instructorPose || 'explaining'}
                size="lg"
                isSpeaking={isPlaying}
              />
            </div>

            {/* Stage Speech Bubble & Action Display */}
            <div className="flex-1 max-w-xl bg-slate-950/75 border border-indigo-500/30 rounded-2xl p-4 sm:p-5 backdrop-blur-md shadow-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs uppercase tracking-wider font-bold text-amber-400 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  {currentScene?.title || 'Interactive Instruction'}
                </span>
                <span className="text-[10px] text-slate-400">
                  Step {currentSceneIdx + 1} of {scenes.length}
                </span>
              </div>

              <p className="text-sm sm:text-base text-slate-100 leading-relaxed font-normal min-h-[64px]">
                &ldquo;{currentScene?.narration}&rdquo;
              </p>

              {/* Visual Action Cue Callout */}
              <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-start gap-2 text-xs text-indigo-200/90">
                <span className="font-semibold text-indigo-400 shrink-0">Action:</span>
                <span>{currentScene?.visualCues}</span>
              </div>
            </div>
          </div>

          {/* Interactive Keyboard Keybed in Stage */}
          <div className="relative z-10 w-full max-w-2xl mx-auto pt-2">
            <div className="text-[10px] text-center text-slate-400 mb-1 flex items-center justify-center gap-2">
              <span>Interactive Piano Demonstration Keybed</span>
              <span className="text-indigo-400">(Click any key to audition tone)</span>
            </div>

            <div className="relative flex justify-center h-24 sm:h-28 bg-slate-950/80 rounded-xl p-2 border border-slate-800/80 shadow-inner">
              <div className="relative flex">
                {/* White Keys */}
                {pianoKeys
                  .filter((k) => !k.isBlack)
                  .map((k) => {
                    const isHighlighted = activePianoKeys.includes(k.note);
                    return (
                      <button
                        key={k.note}
                        onClick={() => handleKeyClick(k.note)}
                        className={`w-9 sm:w-11 h-full rounded-b-md border border-slate-400/30 flex flex-col justify-end items-center pb-2 text-[10px] font-semibold transition-all select-none ${
                          isHighlighted
                            ? 'bg-gradient-to-t from-indigo-500 to-indigo-300 text-slate-950 shadow-[0_0_15px_rgba(99,102,241,0.8)] scale-[0.98]'
                            : 'bg-gradient-to-b from-white via-slate-100 to-slate-200 text-slate-800 hover:bg-slate-100 active:bg-slate-300'
                        }`}
                      >
                        <span className="text-[9px] font-bold">{k.note}</span>
                      </button>
                    );
                  })}

                {/* Black Keys */}
                <div className="absolute top-0 left-0 right-0 flex pointer-events-none">
                  {/* C#4 */}
                  <div
                    style={{ left: '26px' }}
                    className="absolute pointer-events-auto"
                  >
                    <button
                      onClick={() => handleKeyClick('C#4')}
                      className={`w-6 sm:w-7 h-14 sm:h-16 rounded-b-sm border border-slate-700 flex flex-col justify-end items-center pb-1 text-[8px] font-bold transition-all select-none ${
                        activePianoKeys.includes('C#4')
                          ? 'bg-indigo-400 text-slate-950 shadow-[0_0_12px_rgba(99,102,241,0.9)]'
                          : 'bg-gradient-to-b from-slate-900 to-slate-950 text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      C#
                    </button>
                  </div>

                  {/* D#4 */}
                  <div
                    style={{ left: '62px' }}
                    className="absolute pointer-events-auto"
                  >
                    <button
                      onClick={() => handleKeyClick('D#4')}
                      className={`w-6 sm:w-7 h-14 sm:h-16 rounded-b-sm border border-slate-700 flex flex-col justify-end items-center pb-1 text-[8px] font-bold transition-all select-none ${
                        activePianoKeys.includes('D#4')
                          ? 'bg-indigo-400 text-slate-950 shadow-[0_0_12px_rgba(99,102,241,0.9)]'
                          : 'bg-gradient-to-b from-slate-900 to-slate-950 text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      D#
                    </button>
                  </div>

                  {/* F#4 */}
                  <div
                    style={{ left: '134px' }}
                    className="absolute pointer-events-auto"
                  >
                    <button
                      onClick={() => handleKeyClick('F#4')}
                      className={`w-6 sm:w-7 h-14 sm:h-16 rounded-b-sm border border-slate-700 flex flex-col justify-end items-center pb-1 text-[8px] font-bold transition-all select-none ${
                        activePianoKeys.includes('F#4')
                          ? 'bg-indigo-400 text-slate-950 shadow-[0_0_12px_rgba(99,102,241,0.9)]'
                          : 'bg-gradient-to-b from-slate-900 to-slate-950 text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      F#
                    </button>
                  </div>

                  {/* G#4 */}
                  <div
                    style={{ left: '170px' }}
                    className="absolute pointer-events-auto"
                  >
                    <button
                      onClick={() => handleKeyClick('G#4')}
                      className={`w-6 sm:w-7 h-14 sm:h-16 rounded-b-sm border border-slate-700 flex flex-col justify-end items-center pb-1 text-[8px] font-bold transition-all select-none ${
                        activePianoKeys.includes('G#4')
                          ? 'bg-indigo-400 text-slate-950 shadow-[0_0_12px_rgba(99,102,241,0.9)]'
                          : 'bg-gradient-to-b from-slate-900 to-slate-950 text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      G#
                    </button>
                  </div>

                  {/* A#4 */}
                  <div
                    style={{ left: '206px' }}
                    className="absolute pointer-events-auto"
                  >
                    <button
                      onClick={() => handleKeyClick('A#4')}
                      className={`w-6 sm:w-7 h-14 sm:h-16 rounded-b-sm border border-slate-700 flex flex-col justify-end items-center pb-1 text-[8px] font-bold transition-all select-none ${
                        activePianoKeys.includes('A#4')
                          ? 'bg-indigo-400 text-slate-950 shadow-[0_0_12px_rgba(99,102,241,0.9)]'
                          : 'bg-gradient-to-b from-slate-900 to-slate-950 text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      A#
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Video Scrubber & Playback Controls */}
        <div className="p-3 sm:p-4 bg-slate-950 border-t border-slate-800/80">
          {/* Scene Scrubber Bar */}
          <div className="grid grid-cols-7 gap-1.5 mb-3">
            {scenes.map((sc, i) => (
              <button
                key={sc.sceneNumber}
                onClick={() => {
                  setCurrentSceneIdx(i);
                  setIsPlaying(true);
                }}
                className={`h-2 rounded-full transition-all ${
                  i === currentSceneIdx
                    ? 'bg-indigo-400 shadow-[0_0_8px_rgba(99,102,241,0.8)]'
                    : i < currentSceneIdx
                    ? 'bg-indigo-700'
                    : 'bg-slate-800 hover:bg-slate-700'
                }`}
                title={`Scene ${i + 1}: ${sc.title}`}
              />
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Left Controls: Play/Pause, Replay, Prev/Next */}
            <div className="flex items-center gap-2">
              <button
                onClick={handlePlayPause}
                className="w-10 h-10 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white flex items-center justify-center shadow-lg shadow-indigo-600/30 transition-transform active:scale-95"
                title={isPlaying ? 'Pause' : 'Play Simulation'}
              >
                {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
              </button>

              <button
                onClick={handleRestart}
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                title="Restart from Scene 1"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              <div className="h-4 w-[1px] bg-slate-800 mx-1" />

              <button
                onClick={handlePrevScene}
                disabled={currentSceneIdx === 0}
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed text-slate-300"
                title="Previous Scene"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <span className="text-xs text-slate-300 font-mono px-1">
                Scene {currentSceneIdx + 1}/{scenes.length}
              </span>

              <button
                onClick={handleNextScene}
                disabled={currentSceneIdx === scenes.length - 1}
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed text-slate-300"
                title="Next Scene"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Right Controls: Audio/Voice Toggle & Speed */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSpeechEnabled((prev) => !prev)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                  speechEnabled
                    ? 'bg-indigo-950/60 border-indigo-500/40 text-indigo-300'
                    : 'bg-slate-800/80 border-slate-700 text-slate-400'
                }`}
                title="Toggle Instructor Narration Voice"
              >
                {speechEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                <span>{speechEnabled ? 'Vibe Voice On' : 'Voice Muted'}</span>
              </button>

              {/* Speed Switcher */}
              <div className="flex items-center bg-slate-800/80 rounded-lg p-0.5 border border-slate-700/60 text-xs">
                {[0.75, 1, 1.25].map((spd) => (
                  <button
                    key={spd}
                    onClick={() => setPlaybackSpeed(spd)}
                    className={`px-2 py-1 rounded text-[11px] font-medium transition-all ${
                      playbackSpeed === spd
                        ? 'bg-indigo-600 text-white font-bold'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {spd}x
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4. CURRICULUM THEORY & CONCEPTS FLASHCARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Learning Objectives */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 backdrop-blur-sm">
          <div className="flex items-center gap-2 mb-3 text-indigo-400 font-semibold text-sm">
            <BookOpen className="w-4 h-4" />
            <h3>Core Objectives</h3>
          </div>
          <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
            {lesson.learningObjectives.map((obj, i) => (
              <li key={i} className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Important Musical Concepts */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 backdrop-blur-sm">
          <div className="flex items-center gap-2 mb-3 text-amber-400 font-semibold text-sm">
            <Sparkles className="w-4 h-4" />
            <h3>Key Terminology</h3>
          </div>
          <div className="space-y-3 text-xs sm:text-sm">
            {lesson.importantConcepts.map((item, i) => (
              <div key={i} className="bg-slate-950/60 rounded-xl p-3 border border-slate-800">
                <span className="font-bold text-amber-300 block mb-1">{item.term}</span>
                <span className="text-slate-300 text-xs leading-relaxed">{item.definition}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Lesson Summary & Takeaways */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 backdrop-blur-sm">
          <div className="flex items-center gap-2 mb-3 text-cyan-400 font-semibold text-sm">
            <Layers className="w-4 h-4" />
            <h3>Essential Takeaways</h3>
          </div>
          <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
            {lesson.lessonSummary.map((sum, i) => (
              <li key={i} className="flex items-start gap-2 bg-slate-950/40 p-2.5 rounded-lg border border-slate-800/60">
                <span className="text-cyan-400 font-bold shrink-0">{i + 1}.</span>
                <span>{sum}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 5. DEEP DIVE DETAILED THEORY & KEYBOARD DIAGRAM */}
      <div className="mb-8 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm">
        <h2 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-indigo-500" />
          Masterclass Lecture Notes
        </h2>
        <div className="text-slate-300 text-sm leading-relaxed whitespace-pre-line bg-slate-950/60 p-5 rounded-xl border border-slate-800/80 font-normal">
          {lesson.detailedTheory}
        </div>

        {/* Schematic diagram info */}
        {lesson.diagramKeybed && (
          <div className="mt-4 p-4 rounded-xl bg-indigo-950/30 border border-indigo-500/20 text-xs text-indigo-200">
            <span className="font-semibold text-indigo-300">Keybed Focus: </span>
            <span>{lesson.diagramKeybed.caption}</span>
            <div className="mt-2 flex flex-wrap gap-2">
              {lesson.diagramKeybed.highlightKeys.map((k) => (
                <span key={k} className="px-2 py-0.5 rounded bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 font-mono text-[11px]">
                  {k}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 6. COMMON MISTAKES & TACTILE CORRECTIONS */}
      <div className="mb-8">
        <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <AlertCircle className="w-5 h-5 text-rose-400" />
          Common Pitfalls & Tactile Fixes
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {lesson.commonMistakes.map((cm, i) => (
            <div
              key={i}
              className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 backdrop-blur-sm hover:border-slate-700 transition-all"
            >
              <div className="flex items-start gap-3 mb-2">
                <span className="text-base shrink-0">❌</span>
                <div>
                  <h4 className="font-bold text-rose-300 text-sm">{cm.mistake}</h4>
                  <p className="text-xs text-slate-400 mt-1">{cm.reason}</p>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-start gap-3 bg-emerald-950/30 p-3 rounded-xl border border-emerald-500/20">
                <span className="text-base shrink-0">✅</span>
                <div>
                  <span className="text-xs font-bold text-emerald-400 block mb-0.5">
                    Pro Correction:
                  </span>
                  <p className="text-xs text-emerald-200/90">{cm.fix}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 7. QUICK COMPREHENSION QUIZ */}
      {lesson.assessmentQuiz && lesson.assessmentQuiz.length > 0 && (
        <div className="mb-10 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-indigo-400" />
              Quick Knowledge Check (Optional)
            </h2>
            <span className="text-xs text-slate-400">
              {lesson.assessmentQuiz.length} Questions
            </span>
          </div>

          <div className="space-y-6">
            {lesson.assessmentQuiz.map((q, qIdx) => {
              const selected = selectedAnswers[q.id];
              const isAnswered = selected !== undefined;
              const isCorrect = selected === q.correctIndex;

              return (
                <div
                  key={q.id}
                  className="bg-slate-950/70 p-4 sm:p-5 rounded-xl border border-slate-800/90"
                >
                  <p className="text-sm font-semibold text-slate-200 mb-3">
                    {qIdx + 1}. {q.question}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.options.map((opt, optIdx) => {
                      const isOptionSelected = selected === optIdx;
                      let btnStyle = 'bg-slate-900 hover:bg-slate-800 border-slate-800 text-slate-300';

                      if (isAnswered) {
                        if (optIdx === q.correctIndex) {
                          btnStyle = 'bg-emerald-950/70 border-emerald-500 text-emerald-200 font-semibold';
                        } else if (isOptionSelected) {
                          btnStyle = 'bg-rose-950/70 border-rose-500 text-rose-200';
                        }
                      }

                      return (
                        <button
                          key={optIdx}
                          disabled={isAnswered}
                          onClick={() => {
                            setSelectedAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                            setQuizSubmitted((prev) => ({ ...prev, [q.id]: true }));
                          }}
                          className={`text-left text-xs p-3 rounded-xl border transition-all ${btnStyle}`}
                        >
                          <span className="font-mono mr-2 text-slate-400">
                            {String.fromCharCode(65 + optIdx)}.
                          </span>
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <div
                      className={`mt-3 p-3 rounded-lg text-xs leading-relaxed border ${
                        isCorrect
                          ? 'bg-emerald-950/40 border-emerald-500/30 text-emerald-200'
                          : 'bg-rose-950/40 border-rose-500/30 text-rose-200'
                      }`}
                    >
                      <span className="font-bold block mb-1">
                        {isCorrect ? '✨ Correct!' : '💡 Explanation:'}
                      </span>
                      {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 8. PROMINENT BOTTOM "READY TO PRACTICE" ACTION CALLOUT */}
      <div className="sticky bottom-6 z-30 bg-gradient-to-r from-slate-900/95 via-indigo-950/95 to-slate-900/95 border-2 border-indigo-500/50 rounded-2xl p-5 sm:p-6 backdrop-blur-xl shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
            <h3 className="text-base sm:text-lg font-extrabold text-white">
              Theory Understood? Ready for the Real Piano?
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            Transition directly to the interactive studio for hands-on practice, virtual keys, metronome & real-time pitch feedback.
          </p>
        </div>

        <button
          onClick={() => onStartPractice(lesson)}
          className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-500 via-indigo-600 to-indigo-700 hover:from-indigo-400 hover:to-indigo-600 text-white font-extrabold text-base tracking-wide flex items-center justify-center gap-3 shadow-[0_0_25px_rgba(99,102,241,0.6)] hover:shadow-[0_0_35px_rgba(99,102,241,0.9)] transition-all transform active:scale-95 group shrink-0"
        >
          <span>READY TO PRACTICE</span>
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
        </button>
      </div>

      {/* 9. SCENE STORYBOARD PROMPTS MODAL */}
      {showManifestModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div>
                <h3 className="text-lg font-bold text-white">
                  Lesson {lesson.lessonNumber} Video Storyboard Specification
                </h3>
                <p className="text-xs text-slate-400">
                  Awaiting 1080p AI Video Generation Pipeline • VideoAssetRegistryService
                </p>
              </div>
              <button
                onClick={() => setShowManifestModal(false)}
                className="text-slate-400 hover:text-white text-sm px-2 py-1 rounded bg-slate-800"
              >
                ✕ Close
              </button>
            </div>

            <div className="mt-4 space-y-4 text-xs">
              <div className="p-3.5 rounded-xl bg-amber-950/40 border border-amber-500/30 text-amber-200">
                <span className="font-bold block mb-1 text-amber-300">
                  Authoritative Visual Character Reference: VIBE (Female AI Mentor)
                </span>
                <p className="text-slate-300 mb-1.5">{VIBE_MENTOR_PROFILE.consistencyPromptBaseline}</p>
                <div className="flex items-center gap-2 text-[10px] text-amber-400/90 font-mono">
                  <span>Image Conditioning Reference:</span>
                  <span className="bg-slate-950 px-2 py-0.5 rounded border border-amber-500/20">
                    public/assets/characters/vibex-mentor-reference.png
                  </span>
                </div>
              </div>

              {scenes.map((sc, i) => (
                <div key={i} className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-bold text-amber-300 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center text-[10px]">
                        {sc.sceneNumber}
                      </span>
                      {sc.title}
                    </span>
                    <span className="text-[10px] text-slate-400 uppercase font-mono">Pose: {sc.instructorPose}</span>
                  </div>
                  <div className="text-slate-300 mb-1.5">
                    <span className="text-slate-400 font-semibold">Narration: </span>
                    &ldquo;{sc.narration}&rdquo;
                  </div>
                  <div className="text-indigo-300/80 font-mono text-[11px] bg-slate-900 p-2 rounded border border-slate-800">
                    <span className="text-indigo-400 font-sans font-semibold">Generation Prompt: </span>
                    {sc.generationPrompt}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 text-right">
              <button
                onClick={() => setShowManifestModal(false)}
                className="px-4 py-2 rounded-lg bg-indigo-600 text-white font-medium text-xs hover:bg-indigo-500"
              >
                Close Storyboard
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
