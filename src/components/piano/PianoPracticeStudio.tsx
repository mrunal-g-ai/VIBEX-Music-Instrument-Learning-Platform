/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  PianoLesson,
  PianoTargetNote,
} from '../../types/pianoKingdom';
import { PIANO_KINGDOM_WORLDS, getNextPianoKingdomLesson } from '../../data/pianoKingdomCurriculum';
import { VibexAudioEngine } from '../../services/audioEngine';
import { PianoProgressService } from '../../services/pianoProgressService';
import {
  Play,
  Pause,
  RotateCcw,
  Mic,
  MicOff,
  Volume2,
  Sliders,
  Award,
  Sparkles,
  ArrowRight,
  BookOpen,
  MapPin,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Radio,
  Star,
  Zap,
  Clock,
  Compass,
} from 'lucide-react';

interface PianoPracticeStudioProps {
  lesson: PianoLesson;
  onBackToMap: () => void;
  onOpenLearn: (lesson: PianoLesson) => void;
  onSelectNextLesson?: (nextLesson: PianoLesson) => void;
}

export const PianoPracticeStudio: React.FC<PianoPracticeStudioProps> = ({
  lesson,
  onBackToMap,
  onOpenLearn,
  onSelectNextLesson,
}) => {
  const world = PIANO_KINGDOM_WORLDS.find((w) => w.id === lesson.worldId);
  const audioEngine = useRef(VibexAudioEngine.getInstance());
  const progressService = useRef(PianoProgressService.getInstance());

  // Practice Modes: 'guided' vs 'independent'
  const [practiceMode, setPracticeMode] = useState<'guided' | 'independent'>('guided');

  // Metronome State
  const [isMetronomeActive, setIsMetronomeActive] = useState(false);
  const [bpm, setBpm] = useState<number>(lesson.practiceSpec.targetBpm || 60);
  const [metronomeBeat, setMetronomeBeat] = useState<number>(0);

  // Microphone Pitch Detection State
  const [isMicActive, setIsMicActive] = useState(false);
  const [detectedPitch, setDetectedPitch] = useState<string | null>(null);
  const [pitchClarity, setPitchClarity] = useState<number>(0);
  const micIntervalRef = useRef<number | null>(null);

  // Octave Shift State (-1 = C3-B4, 0 = C4-B5, +1 = C5-B6)
  const [octaveOffset, setOctaveOffset] = useState<number>(0);

  // Practice Progression State
  const targetNotes: PianoTargetNote[] = lesson.practiceSpec.targetNotes || [];
  const [currentNoteIndex, setCurrentNoteIndex] = useState<number>(0);
  const [correctNotesCount, setCorrectNotesCount] = useState<number>(0);
  const [incorrectNotesCount, setIncorrectNotesCount] = useState<number>(0);
  const [noteFeedback, setNoteFeedback] = useState<{
    status: 'perfect' | 'good' | 'wrong' | null;
    message: string;
  }>({ status: null, message: '' });
  const [activeKeys, setActiveKeys] = useState<string[]>([]);
  const [practiceStartTime] = useState<number>(Date.now());
  const [practiceCompleted, setPracticeCompleted] = useState<boolean>(false);

  // Independent Recording
  const [isRecording, setIsRecording] = useState(false);

  // Results Modal State
  const [resultsModalData, setResultsModalData] = useState<{
    accuracy: number;
    stars: number;
    xpEarned: number;
    isNewCompletion: boolean;
    unlockedBadge?: string;
    unlockedNextLessonId?: string;
  } | null>(null);

  // Current Target Note
  const currentTarget: PianoTargetNote | undefined = targetNotes[currentNoteIndex];

  // Stop metronome & mic on unmount
  useEffect(() => {
    return () => {
      audioEngine.current.stopMetronome();
      audioEngine.current.stopPitchTracking();
      if (micIntervalRef.current) {
        clearInterval(micIntervalRef.current);
      }
    };
  }, []);

  // Metronome Sync
  useEffect(() => {
    if (isMetronomeActive) {
      audioEngine.current.startMetronome(bpm, 'quarter', 'woodblock', (beat) => {
        setMetronomeBeat(beat);
      });
    } else {
      audioEngine.current.stopMetronome();
      setMetronomeBeat(0);
    }
  }, [isMetronomeActive, bpm]);

  // Handle Note Input (from click, keydown, or mic)
  const handleNoteInput = useCallback(
    (playedNote: string) => {
      // Light up the key
      setActiveKeys([playedNote]);
      setTimeout(() => {
        setActiveKeys((prev) => prev.filter((k) => k !== playedNote));
      }, 300);

      // Play audio synth
      const freq = audioEngine.current.noteToFrequency(playedNote);
      audioEngine.current.playInstrumentNote('keyboard', freq, 700, 0.85);

      if (!currentTarget || practiceCompleted) return;

      // Check if matches current target note
      const expectedNote = currentTarget.note;
      // Also allow matching without octave number in beginner exploratory mode
      const isPitchMatch =
        playedNote === expectedNote ||
        playedNote.replace(/\d/, '') === expectedNote.replace(/\d/, '');

      if (isPitchMatch) {
        setCorrectNotesCount((prev) => prev + 1);
        setNoteFeedback({
          status: 'perfect',
          message: `Awesome! ${expectedNote} hit cleanly!`,
        });

        // Advance to next target note
        if (currentNoteIndex < targetNotes.length - 1) {
          setCurrentNoteIndex((prev) => prev + 1);
        } else {
          // Finished sequence!
          finishPracticeRun(correctNotesCount + 1, incorrectNotesCount);
        }
      } else {
        setIncorrectNotesCount((prev) => prev + 1);
        setNoteFeedback({
          status: 'wrong',
          message:
            practiceMode === 'guided'
              ? `You played ${playedNote}, target is ${expectedNote}. Look for finger ${currentTarget.finger || 1}!`
              : `Incorrect note (${playedNote})`,
        });
      }
    },
    [
      currentTarget,
      currentNoteIndex,
      targetNotes.length,
      correctNotesCount,
      incorrectNotesCount,
      practiceCompleted,
      practiceMode,
    ]
  );

  // Complete Practice Run & Calculate Results
  const finishPracticeRun = (finalCorrect: number, finalIncorrect: number) => {
    setPracticeCompleted(true);
    const totalAttempted = finalCorrect + finalIncorrect;
    const accuracy =
      totalAttempted > 0 ? Math.round((finalCorrect / totalAttempted) * 100) : 0;
    const durationSeconds = Math.max(5, Math.round((Date.now() - practiceStartTime) / 1000));

    // Persist via PianoProgressService
    const result = progressService.current.recordPracticeAttempt(
      lesson.id,
      accuracy,
      finalCorrect,
      targetNotes.length,
      durationSeconds
    );

    setResultsModalData({
      accuracy,
      stars: result.stars,
      xpEarned: result.xpAwarded,
      isNewCompletion: result.isNewCompletion,
      unlockedBadge: result.unlockedBadge,
      unlockedNextLessonId: result.unlockedNextLessonId,
    });
  };

  // Keyboard Event Listeners for Computer Keyboard input
  useEffect(() => {
    const keyMap: Record<string, string> = {
      a: 'C4',
      w: 'C#4',
      s: 'D4',
      e: 'D#4',
      d: 'E4',
      f: 'F4',
      t: 'F#4',
      g: 'G4',
      y: 'G#4',
      h: 'A4',
      u: 'A#4',
      j: 'B4',
      k: 'C5',
      o: 'C#5',
      l: 'D5',
      p: 'D#5',
      ';': 'E5',
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if user is typing in an input
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      const note = keyMap[e.key.toLowerCase()];
      if (note) {
        e.preventDefault();
        handleNoteInput(note);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNoteInput]);

  // Toggle Microphone Pitch Tracking
  const toggleMicrophone = async () => {
    if (isMicActive) {
      audioEngine.current.stopPitchTracking();
      if (micIntervalRef.current) clearInterval(micIntervalRef.current);
      setIsMicActive(false);
      setDetectedPitch(null);
    } else {
      const ok = await audioEngine.current.startPitchTracking();
      if (ok) {
        setIsMicActive(true);
        const timeBuffer = new Float32Array(2048);
        const ctx = audioEngine.current.getAudioContext();

        micIntervalRef.current = window.setInterval(() => {
          audioEngine.current.getAudioTimeData(timeBuffer);
          const { frequency, clarity } = audioEngine.current.detectPitchYIN(
            timeBuffer,
            ctx.sampleRate,
            0.15
          );

          if (frequency && clarity > 0.75) {
            const { noteName } = audioEngine.current.frequencyToNote(frequency);
            setDetectedPitch(noteName);
            setPitchClarity(clarity);
            handleNoteInput(noteName);
          } else {
            setPitchClarity(0);
          }
        }, 120);
      } else {
        alert('Could not access microphone. Please check browser microphone permissions.');
      }
    }
  };

  const handleRestartPractice = () => {
    setCurrentNoteIndex(0);
    setCorrectNotesCount(0);
    setIncorrectNotesCount(0);
    setPracticeCompleted(false);
    setResultsModalData(null);
    setNoteFeedback({ status: null, message: '' });
  };

  // 2-Octave Key Definitions with Octave Shift
  const baseOctave1 = 4 + octaveOffset;
  const baseOctave2 = 5 + octaveOffset;

  const virtualKeys = [
    { note: `C${baseOctave1}`, isBlack: false, keyChar: 'A' },
    { note: `C#${baseOctave1}`, isBlack: true, keyChar: 'W' },
    { note: `D${baseOctave1}`, isBlack: false, keyChar: 'S' },
    { note: `D#${baseOctave1}`, isBlack: true, keyChar: 'E' },
    { note: `E${baseOctave1}`, isBlack: false, keyChar: 'D' },
    { note: `F${baseOctave1}`, isBlack: false, keyChar: 'F' },
    { note: `F#${baseOctave1}`, isBlack: true, keyChar: 'T' },
    { note: `G${baseOctave1}`, isBlack: false, keyChar: 'G' },
    { note: `G#${baseOctave1}`, isBlack: true, keyChar: 'Y' },
    { note: `A${baseOctave1}`, isBlack: false, keyChar: 'H' },
    { note: `A#${baseOctave1}`, isBlack: true, keyChar: 'U' },
    { note: `B${baseOctave1}`, isBlack: false, keyChar: 'J' },

    { note: `C${baseOctave2}`, isBlack: false, keyChar: 'K' },
    { note: `C#${baseOctave2}`, isBlack: true, keyChar: 'O' },
    { note: `D${baseOctave2}`, isBlack: false, keyChar: 'L' },
    { note: `D#${baseOctave2}`, isBlack: true, keyChar: 'P' },
    { note: `E${baseOctave2}`, isBlack: false, keyChar: ';' },
    { note: `F${baseOctave2}`, isBlack: false, keyChar: '' },
    { note: `F#${baseOctave2}`, isBlack: true, keyChar: '' },
    { note: `G${baseOctave2}`, isBlack: false, keyChar: '' },
    { note: `G#${baseOctave2}`, isBlack: true, keyChar: '' },
    { note: `A${baseOctave2}`, isBlack: false, keyChar: '' },
    { note: `A#${baseOctave2}`, isBlack: true, keyChar: '' },
    { note: `B${baseOctave2}`, isBlack: false, keyChar: '' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-indigo-950/40 text-slate-100 pb-28 pt-4 px-3 sm:px-6 max-w-6xl mx-auto select-none">
      {/* 1. TOP HEADER & NAVIGATION */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToMap}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700/60 text-xs font-medium text-slate-300 transition-all hover:text-white"
          >
            <MapPin className="w-3.5 h-3.5 text-indigo-400" />
            <span>Kingdom Map</span>
          </button>

          <button
            onClick={() => onOpenLearn(lesson)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-indigo-950/60 hover:bg-indigo-900/60 border border-indigo-500/40 text-xs font-medium text-indigo-300 transition-all hover:text-white"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Review Theory (Learn)</span>
          </button>
        </div>

        {/* Practice Mode Selector: Guided vs Independent */}
        <div className="flex items-center bg-slate-900/90 rounded-full p-1 border border-indigo-500/30 shadow-lg">
          <button
            onClick={() => setPracticeMode('guided')}
            className={`px-3 py-1 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${
              practiceMode === 'guided'
                ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Guided Practice</span>
          </button>

          <button
            onClick={() => setPracticeMode('independent')}
            className={`px-3 py-1 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${
              practiceMode === 'independent'
                ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Independent Recital</span>
          </button>
        </div>
      </div>

      {/* 2. LESSON PRACTICE HEADER CARD */}
      <div className="mb-5 bg-gradient-to-r from-slate-900/90 via-indigo-950/40 to-slate-900/90 border border-indigo-500/20 rounded-2xl p-4 sm:p-5 backdrop-blur-md shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-xs uppercase tracking-wider font-bold text-indigo-400">
              {world?.name || 'Piano Kingdom'} • Lesson {lesson.lessonNumber}
            </span>
            {lesson.isBoss && (
              <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-rose-500/20 text-rose-300 border border-rose-500/30 flex items-center gap-1">
                <Award className="w-3 h-3" /> Boss Exam
              </span>
            )}
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-white">
            {lesson.title} — Practice Studio
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
            {practiceMode === 'guided'
              ? lesson.practiceSpec.guidedSteps[0] || 'Follow the highlighted keys and finger guides.'
              : lesson.practiceSpec.independentInstructions || 'Perform continuously with high timing accuracy.'}
          </p>
        </div>

        {/* Practice Stats Counters */}
        <div className="flex items-center gap-4 shrink-0 bg-slate-950/60 p-3 rounded-xl border border-slate-800">
          <div className="text-center px-2">
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Note</span>
            <span className="text-lg font-black text-indigo-400 font-mono">
              {currentNoteIndex + 1}/{targetNotes.length}
            </span>
          </div>

          <div className="h-8 w-[1px] bg-slate-800" />

          <div className="text-center px-2">
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Accuracy</span>
            <span className="text-lg font-black text-emerald-400 font-mono">
              {correctNotesCount + incorrectNotesCount > 0
                ? `${Math.round(
                    (correctNotesCount / (correctNotesCount + incorrectNotesCount)) * 100
                  )}%`
                : '100%'}
            </span>
          </div>
        </div>
      </div>

      {/* 3. TARGET NOTE STREAM & PROMPT DISPLAY */}
      <div className="mb-6 bg-slate-900/90 border border-indigo-500/30 rounded-2xl p-5 backdrop-blur-md shadow-2xl relative overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <span className="text-xs uppercase font-extrabold tracking-wider text-slate-400">
              Interactive Target Note Stream
            </span>
            <span className="text-[11px] text-slate-500 font-mono">
              ({lesson.practiceSpec.timeSignature} @ {bpm} BPM)
            </span>
          </div>

          {/* Feedback Toast */}
          {noteFeedback.message && (
            <div
              className={`px-3 py-1 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 animate-bounce ${
                noteFeedback.status === 'perfect'
                  ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-500/40'
                  : 'bg-rose-950/80 text-rose-300 border border-rose-500/40'
              }`}
            >
              {noteFeedback.status === 'perfect' ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <XCircle className="w-3.5 h-3.5 text-rose-400" />
              )}
              <span>{noteFeedback.message}</span>
            </div>
          )}
        </div>

        {/* Note Sequence Flow */}
        <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none">
          {targetNotes.map((tn, idx) => {
            const isCurrent = idx === currentNoteIndex;
            const isDone = idx < currentNoteIndex;

            return (
              <div
                key={idx}
                className={`flex flex-col items-center justify-center p-3 rounded-2xl border transition-all shrink-0 min-w-[76px] ${
                  isCurrent
                    ? 'bg-indigo-600/30 border-indigo-400 shadow-[0_0_20px_rgba(99,102,241,0.5)] scale-110'
                    : isDone
                    ? 'bg-emerald-950/30 border-emerald-500/30 opacity-60'
                    : 'bg-slate-950/60 border-slate-800 opacity-80'
                }`}
              >
                {/* Hand / Finger indicator in Guided Mode */}
                {practiceMode === 'guided' && tn.finger && (
                  <span
                    className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded-full mb-1 ${
                      tn.hand === 'LH'
                        ? 'bg-blue-500/20 text-blue-300 border border-blue-400/30'
                        : 'bg-amber-500/20 text-amber-300 border border-amber-400/30'
                    }`}
                  >
                    {tn.hand || 'RH'} Finger {tn.finger}
                  </span>
                )}

                <span className="text-xl font-black text-white font-mono">{tn.note}</span>

                <span className="text-[10px] text-slate-400 mt-0.5">
                  {tn.durationBeats} beat{tn.durationBeats > 1 ? 's' : ''}
                </span>

                {isDone && (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-1" />
                )}
              </div>
            );
          })}
        </div>

        {/* Guided Step Advice */}
        {practiceMode === 'guided' && lesson.practiceSpec.guidedSteps.length > 0 && (
          <div className="mt-4 p-3 rounded-xl bg-indigo-950/30 border border-indigo-500/20 text-xs text-indigo-200 flex items-center gap-2">
            <span className="font-bold text-indigo-400 shrink-0">Pro Tip:</span>
            <span>
              {lesson.practiceSpec.guidedSteps[
                currentNoteIndex % lesson.practiceSpec.guidedSteps.length
              ]}
            </span>
          </div>
        )}
      </div>

      {/* 4. PRACTICE STUDIO CONTROLS TOOLBAR */}
      <div className="mb-6 bg-slate-900/90 border border-slate-800 rounded-2xl p-4 backdrop-blur-md flex flex-wrap items-center justify-between gap-4">
        {/* Metronome Control */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsMetronomeActive((prev) => !prev)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
              isMetronomeActive
                ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.5)]'
                : 'bg-slate-800 text-slate-300 border-slate-700 hover:text-white'
            }`}
          >
            <div
              className={`w-2.5 h-2.5 rounded-full ${
                isMetronomeActive && metronomeBeat % 2 === 0
                  ? 'bg-slate-950 animate-ping'
                  : 'bg-amber-400'
              }`}
            />
            <span>{isMetronomeActive ? `Metronome (${bpm} BPM)` : 'Start Metronome'}</span>
          </button>

          {/* BPM Slider & Stepper */}
          <div className="flex items-center gap-2 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800">
            <button
              onClick={() => setBpm((b) => Math.max(40, b - 5))}
              className="text-slate-400 hover:text-white font-mono text-sm px-1"
            >
              -
            </button>
            <span className="text-xs font-mono font-bold text-white w-12 text-center">
              {bpm} BPM
            </span>
            <button
              onClick={() => setBpm((b) => Math.min(160, b + 5))}
              className="text-slate-400 hover:text-white font-mono text-sm px-1"
            >
              +
            </button>
          </div>
        </div>

        {/* Live Microphone Pitch Detection Input */}
        <div className="flex items-center gap-3">
          <button
            onClick={toggleMicrophone}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
              isMicActive
                ? 'bg-rose-600 text-white border-rose-400 shadow-[0_0_15px_rgba(225,29,72,0.6)] animate-pulse'
                : 'bg-slate-800 text-slate-300 border-slate-700 hover:text-white'
            }`}
            title="Listen to real physical acoustic piano through microphone"
          >
            {isMicActive ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
            <span>{isMicActive ? 'Listening to Acoustic Piano' : 'Enable Real Mic Input'}</span>
          </button>

          {isMicActive && detectedPitch && (
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono">
              <span className="text-slate-400">Detected:</span>
              <span className="font-extrabold text-indigo-400 text-sm">{detectedPitch}</span>
            </div>
          )}

          {/* Octave Range Shift */}
          <div className="flex items-center bg-slate-950 rounded-xl p-1 border border-slate-800 text-xs">
            <span className="text-[10px] text-slate-500 uppercase px-2 font-mono">Octave</span>
            <button
              onClick={() => setOctaveOffset((o) => Math.max(-2, o - 1))}
              className={`px-2 py-0.5 rounded ${
                octaveOffset === -1 ? 'bg-indigo-600 text-white font-bold' : 'text-slate-400'
              }`}
            >
              -1
            </button>
            <button
              onClick={() => setOctaveOffset(0)}
              className={`px-2 py-0.5 rounded ${
                octaveOffset === 0 ? 'bg-indigo-600 text-white font-bold' : 'text-slate-400'
              }`}
            >
              Normal
            </button>
            <button
              onClick={() => setOctaveOffset((o) => Math.min(2, o + 1))}
              className={`px-2 py-0.5 rounded ${
                octaveOffset === 1 ? 'bg-indigo-600 text-white font-bold' : 'text-slate-400'
              }`}
            >
              +1
            </button>
          </div>

          {/* Restart Practice Run */}
          <button
            onClick={handleRestartPractice}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
            title="Reset Practice Run"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 5. VIRTUAL GRAND PIANO KEYBOARD (2 FULL OCTAVES) */}
      <div className="mb-6 bg-slate-950/90 border-2 border-indigo-500/30 rounded-3xl p-4 sm:p-6 shadow-2xl backdrop-blur-xl relative overflow-hidden">
        <div className="flex items-center justify-between mb-3 text-xs text-slate-400 px-1">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-300">VIBEX Concert Grand Keyboard</span>
            <span className="text-[11px] text-indigo-400 hidden sm:inline">
              (Use touch, mouse clicks, or computer keys: A S D F G H J K L ;)
            </span>
          </div>
          <span className="font-mono text-[11px] text-slate-500">
            Current Target: <strong className="text-amber-400">{currentTarget?.note || 'Done'}</strong>
          </span>
        </div>

        {/* Keyboard Container */}
        <div className="relative flex justify-center h-48 sm:h-56 bg-slate-900/60 rounded-2xl p-3 border border-slate-800 shadow-inner overflow-x-auto">
          <div className="relative flex select-none">
            {/* White Keys */}
            {virtualKeys
              .filter((k) => !k.isBlack)
              .map((k) => {
                const isTarget = currentTarget?.note === k.note;
                const isPressed = activeKeys.includes(k.note);

                return (
                  <button
                    key={k.note}
                    onClick={() => handleNoteInput(k.note)}
                    className={`w-9 sm:w-11 h-full rounded-b-lg border-r border-b border-l border-slate-300/40 flex flex-col justify-end items-center pb-3 text-xs font-extrabold transition-all relative group ${
                      isPressed
                        ? 'bg-gradient-to-t from-indigo-500 to-indigo-300 text-slate-950 shadow-[0_0_20px_rgba(99,102,241,0.9)] transform translate-y-1'
                        : isTarget && practiceMode === 'guided'
                        ? 'bg-gradient-to-b from-amber-100 via-amber-200 to-amber-300 text-amber-950 shadow-[0_0_15px_rgba(245,158,11,0.8)] border-amber-400 animate-pulse'
                        : 'bg-gradient-to-b from-white via-slate-100 to-slate-200 text-slate-800 hover:bg-slate-100 active:bg-slate-300 active:translate-y-0.5'
                    }`}
                  >
                    {/* Guided finger prompt */}
                    {isTarget && practiceMode === 'guided' && currentTarget.finger && (
                      <span className="absolute top-2 w-6 h-6 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center text-[11px] font-black shadow-md">
                        {currentTarget.finger}
                      </span>
                    )}

                    <span className="text-[11px] font-black">{k.note}</span>
                    {k.keyChar && (
                      <span className="text-[9px] font-mono text-slate-500 opacity-60">
                        [{k.keyChar}]
                      </span>
                    )}
                  </button>
                );
              })}

            {/* Black Keys */}
            <div className="absolute top-0 left-0 right-0 flex pointer-events-none">
              {/* Octave 1 Black Keys */}
              <div style={{ left: '26px' }} className="absolute pointer-events-auto">
                <BlackKey
                  note={`C#${baseOctave1}`}
                  keyChar="W"
                  isTarget={currentTarget?.note === `C#${baseOctave1}`}
                  isPressed={activeKeys.includes(`C#${baseOctave1}`)}
                  practiceMode={practiceMode}
                  finger={currentTarget?.finger}
                  onClick={() => handleNoteInput(`C#${baseOctave1}`)}
                />
              </div>

              <div style={{ left: '62px' }} className="absolute pointer-events-auto">
                <BlackKey
                  note={`D#${baseOctave1}`}
                  keyChar="E"
                  isTarget={currentTarget?.note === `D#${baseOctave1}`}
                  isPressed={activeKeys.includes(`D#${baseOctave1}`)}
                  practiceMode={practiceMode}
                  finger={currentTarget?.finger}
                  onClick={() => handleNoteInput(`D#${baseOctave1}`)}
                />
              </div>

              <div style={{ left: '134px' }} className="absolute pointer-events-auto">
                <BlackKey
                  note={`F#${baseOctave1}`}
                  keyChar="T"
                  isTarget={currentTarget?.note === `F#${baseOctave1}`}
                  isPressed={activeKeys.includes(`F#${baseOctave1}`)}
                  practiceMode={practiceMode}
                  finger={currentTarget?.finger}
                  onClick={() => handleNoteInput(`F#${baseOctave1}`)}
                />
              </div>

              <div style={{ left: '170px' }} className="absolute pointer-events-auto">
                <BlackKey
                  note={`G#${baseOctave1}`}
                  keyChar="Y"
                  isTarget={currentTarget?.note === `G#${baseOctave1}`}
                  isPressed={activeKeys.includes(`G#${baseOctave1}`)}
                  practiceMode={practiceMode}
                  finger={currentTarget?.finger}
                  onClick={() => handleNoteInput(`G#${baseOctave1}`)}
                />
              </div>

              <div style={{ left: '206px' }} className="absolute pointer-events-auto">
                <BlackKey
                  note={`A#${baseOctave1}`}
                  keyChar="U"
                  isTarget={currentTarget?.note === `A#${baseOctave1}`}
                  isPressed={activeKeys.includes(`A#${baseOctave1}`)}
                  practiceMode={practiceMode}
                  finger={currentTarget?.finger}
                  onClick={() => handleNoteInput(`A#${baseOctave1}`)}
                />
              </div>

              {/* Octave 2 Black Keys (Offset + 252px) */}
              <div style={{ left: '278px' }} className="absolute pointer-events-auto">
                <BlackKey
                  note={`C#${baseOctave2}`}
                  keyChar="O"
                  isTarget={currentTarget?.note === `C#${baseOctave2}`}
                  isPressed={activeKeys.includes(`C#${baseOctave2}`)}
                  practiceMode={practiceMode}
                  finger={currentTarget?.finger}
                  onClick={() => handleNoteInput(`C#${baseOctave2}`)}
                />
              </div>

              <div style={{ left: '314px' }} className="absolute pointer-events-auto">
                <BlackKey
                  note={`D#${baseOctave2}`}
                  keyChar="P"
                  isTarget={currentTarget?.note === `D#${baseOctave2}`}
                  isPressed={activeKeys.includes(`D#${baseOctave2}`)}
                  practiceMode={practiceMode}
                  finger={currentTarget?.finger}
                  onClick={() => handleNoteInput(`D#${baseOctave2}`)}
                />
              </div>

              <div style={{ left: '386px' }} className="absolute pointer-events-auto">
                <BlackKey
                  note={`F#${baseOctave2}`}
                  keyChar=""
                  isTarget={currentTarget?.note === `F#${baseOctave2}`}
                  isPressed={activeKeys.includes(`F#${baseOctave2}`)}
                  practiceMode={practiceMode}
                  finger={currentTarget?.finger}
                  onClick={() => handleNoteInput(`F#${baseOctave2}`)}
                />
              </div>

              <div style={{ left: '422px' }} className="absolute pointer-events-auto">
                <BlackKey
                  note={`G#${baseOctave2}`}
                  keyChar=""
                  isTarget={currentTarget?.note === `G#${baseOctave2}`}
                  isPressed={activeKeys.includes(`G#${baseOctave2}`)}
                  practiceMode={practiceMode}
                  finger={currentTarget?.finger}
                  onClick={() => handleNoteInput(`G#${baseOctave2}`)}
                />
              </div>

              <div style={{ left: '458px' }} className="absolute pointer-events-auto">
                <BlackKey
                  note={`A#${baseOctave2}`}
                  keyChar=""
                  isTarget={currentTarget?.note === `A#${baseOctave2}`}
                  isPressed={activeKeys.includes(`A#${baseOctave2}`)}
                  practiceMode={practiceMode}
                  finger={currentTarget?.finger}
                  onClick={() => handleNoteInput(`A#${baseOctave2}`)}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 6. BOTTOM ACTIONS & COMPLETION TRIGGER */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          onClick={() => onOpenLearn(lesson)}
          className="flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-indigo-300 transition-colors"
        >
          <BookOpen className="w-4 h-4" />
          <span>Need a refresher on fingering or posture? Back to Learn</span>
        </button>

        <button
          onClick={() => finishPracticeRun(correctNotesCount, incorrectNotesCount)}
          className="px-6 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white font-bold text-xs border border-slate-700 transition-all shadow-md"
        >
          Finish Practice & Evaluate
        </button>
      </div>

      {/* 7. PRACTICE RESULTS & STAR AWARDS MODAL */}
      {resultsModalData && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border-2 border-indigo-500/40 rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl text-center relative overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            {/* Ambient Star Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10">
              {/* Stars Display */}
              <div className="flex items-center justify-center gap-2 mb-4">
                {[1, 2, 3].map((s) => (
                  <Star
                    key={s}
                    className={`w-12 h-12 transition-all transform ${
                      s <= resultsModalData.stars
                        ? 'fill-amber-400 text-amber-400 drop-shadow-[0_0_15px_rgba(245,158,11,0.8)] scale-110'
                        : 'text-slate-700'
                    }`}
                  />
                ))}
              </div>

              {/* Title & Performance */}
              <h2 className="text-2xl font-black text-white mb-1">
                {resultsModalData.stars === 3
                  ? 'Masterful Performance! 🌟'
                  : resultsModalData.stars === 2
                  ? 'Great Playing! ✨'
                  : resultsModalData.stars === 1
                  ? 'Exercise Passed! 👍'
                  : 'Keep Practicing! 🎹'}
              </h2>
              <p className="text-xs text-slate-300 mb-6">
                {resultsModalData.stars >= 1
                  ? `You achieved ${resultsModalData.accuracy}% accuracy on Lesson ${lesson.lessonNumber}.`
                  : `You scored ${resultsModalData.accuracy}%. You need ${lesson.practiceSpec.passingAccuracy}% to pass.`}
              </p>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-3 mb-6 bg-slate-950/70 p-4 rounded-2xl border border-slate-800">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-500 block">
                    Accuracy
                  </span>
                  <span className="text-xl font-extrabold text-emerald-400 font-mono">
                    {resultsModalData.accuracy}%
                  </span>
                </div>

                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-500 block">
                    XP Earned
                  </span>
                  <span className="text-xl font-extrabold text-amber-400 font-mono">
                    +{resultsModalData.xpEarned} XP
                  </span>
                </div>
              </div>

              {/* Boss Badge Unlock Alert */}
              {resultsModalData.unlockedBadge && (
                <div className="mb-6 p-4 rounded-2xl bg-amber-500/20 border border-amber-500/40 text-amber-200 text-xs font-semibold flex items-center justify-center gap-2">
                  <Award className="w-5 h-5 text-amber-400 shrink-0" />
                  <span>NEW BADGE UNLOCKED: {resultsModalData.unlockedBadge}!</span>
                </div>
              )}

              {/* Modal Actions */}
              <div className="space-y-3">
                {resultsModalData.stars >= 1 && onSelectNextLesson && (
                  <button
                    onClick={() => {
                      const next = getNextPianoKingdomLesson(lesson.id);
                      if (next) onSelectNextLesson(next);
                      else onBackToMap();
                    }}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-400 hover:to-indigo-500 text-white font-extrabold text-sm shadow-[0_0_20px_rgba(99,102,241,0.6)] flex items-center justify-center gap-2 transition-all active:scale-95"
                  >
                    <span>Continue to Next Lesson</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}

                <button
                  onClick={handleRestartPractice}
                  className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs border border-slate-700 transition-colors"
                >
                  Retry for a Higher Star Score
                </button>

                <button
                  onClick={onBackToMap}
                  className="w-full py-2.5 rounded-xl text-slate-400 hover:text-white font-medium text-xs transition-colors"
                >
                  Return to Piano Kingdom Map
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Helper Subcomponent for Black Keys
interface BlackKeyProps {
  note: string;
  keyChar: string;
  isTarget: boolean;
  isPressed: boolean;
  practiceMode: 'guided' | 'independent';
  finger?: number;
  onClick: () => void;
}

const BlackKey: React.FC<BlackKeyProps> = ({
  note,
  keyChar,
  isTarget,
  isPressed,
  practiceMode,
  finger,
  onClick,
}) => {
  return (
    <button
      onClick={onClick}
      className={`w-6 sm:w-7 h-28 sm:h-32 rounded-b-md border border-slate-700 flex flex-col justify-end items-center pb-2 text-[9px] font-bold transition-all relative select-none ${
        isPressed
          ? 'bg-indigo-400 text-slate-950 shadow-[0_0_15px_rgba(99,102,241,0.9)] transform translate-y-1'
          : isTarget && practiceMode === 'guided'
          ? 'bg-amber-400 text-slate-950 shadow-[0_0_15px_rgba(245,158,11,0.9)] border-amber-300 animate-pulse'
          : 'bg-gradient-to-b from-slate-900 via-slate-950 to-black text-slate-300 hover:bg-slate-800 active:bg-slate-900 active:translate-y-0.5'
      }`}
    >
      {isTarget && practiceMode === 'guided' && finger && (
        <span className="absolute top-2 w-5 h-5 rounded-full bg-slate-950 text-amber-400 flex items-center justify-center text-[10px] font-black">
          {finger}
        </span>
      )}
      <span>{note.replace(/\d/, '')}</span>
      {keyChar && <span className="text-[7px] text-slate-500 font-mono">[{keyChar}]</span>}
    </button>
  );
};
