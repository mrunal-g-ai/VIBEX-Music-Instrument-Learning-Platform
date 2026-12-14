/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Dedicated Interactive Piano Beginner Lesson Screen (Lessons 1–5)
 *
 * CRITICAL: Audio-only detection (NO webcam, NO camera permission, NO MediaPipe).
 * Finger numbers are instructional guidance only.
 */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Mic,
  MicOff,
  Play,
  Volume2,
} from 'lucide-react';
import {
  PIANO_BEGINNER_LESSONS,
  PIANO_NOTE_FREQ,
  getPianoBeginnerLesson,
} from '../../data/pianoBeginnerLessons';
import { VibexAudioEngine } from '../../services/audioEngine';

const vibexAudio = VibexAudioEngine.getInstance();

interface PianoInteractiveLessonViewProps {
  lessonNumber: number;
  lessonId: string;
  onBackToMap: () => void;
  onCompleteLesson: (lessonId: string, accuracyScore: number) => void;
}

const WHITE_KEYS = [
  'C3', 'D3', 'E3', 'F3', 'G3', 'A3', 'B3',
  'C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4',
  'C5',
] as const;

const BLACK_KEY_AFTER: Record<string, { pitch: string; freq: number }> = {
  C3: { pitch: 'C#3', freq: 138.59 },
  D3: { pitch: 'D#3', freq: 155.56 },
  F3: { pitch: 'F#3', freq: 185.0 },
  G3: { pitch: 'G#3', freq: 207.65 },
  A3: { pitch: 'A#3', freq: 233.08 },
  C4: { pitch: 'C#4', freq: 277.18 },
  D4: { pitch: 'D#4', freq: 311.13 },
  F4: { pitch: 'F#4', freq: 369.99 },
  G4: { pitch: 'G#4', freq: 415.3 },
  A4: { pitch: 'A#4', freq: 466.16 },
};

export const PianoInteractiveLessonView: React.FC<PianoInteractiveLessonViewProps> = ({
  lessonNumber,
  lessonId,
  onBackToMap,
  onCompleteLesson,
}) => {
  const lesson = useMemo(() => getPianoBeginnerLesson(lessonNumber), [lessonNumber]);

  const [teachIdx, setTeachIdx] = useState(0);
  const [seqIdx, setSeqIdx] = useState(0);
  const [practicalDone, setPracticalDone] = useState(false);
  const [micActive, setMicActive] = useState(false);
  const [isDemoPlaying, setIsDemoPlaying] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [quizPassed, setQuizPassed] = useState(false);
  const [toast, setToast] = useState<{ msg: string; tone: 'success' | 'error' | 'neutral' } | null>(null);

  const pitchTimerRef = useRef<number | null>(null);
  const demoTimerRef = useRef<number | null>(null);

  const targetStep = lesson.practiceSequence[seqIdx] || lesson.practiceSequence[0];
  const currentTeach = lesson.teachingSteps[teachIdx] || lesson.teachingSteps[0];

  useEffect(() => {
    setTeachIdx(0);
    setSeqIdx(0);
    setPracticalDone(false);
    setAnswers({});
    setQuizPassed(false);
    setToast(null);
  }, [lessonNumber]);

  useEffect(() => {
    return () => {
      if (pitchTimerRef.current) window.clearInterval(pitchTimerRef.current);
      if (demoTimerRef.current) window.clearTimeout(demoTimerRef.current);
      vibexAudio.stopPitchTracking();
    };
  }, []);

  const handleKeyPress = (pitch: string, freq: number) => {
    vibexAudio.playInstrumentNote('keyboard', freq, 600);
    if (practicalDone) return;

    if (pitch === targetStep.pitch) {
      setToast({
        msg: `Correct! You played ${pitch} (Finger ${targetStep.finger}).`,
        tone: 'success',
      });
      if (seqIdx + 1 >= lesson.practiceSequence.length) {
        setPracticalDone(true);
        setToast({ msg: 'Great! Practical sequence completed.', tone: 'success' });
      } else {
        setSeqIdx((prev) => prev + 1);
      }
    } else {
      const hint = targetStep.pitch.startsWith('C')
        ? 'Try again. C is just left of the two black keys.'
        : `Expected ${targetStep.pitch} with finger ${targetStep.finger}.`;
      setToast({ msg: hint, tone: 'error' });
    }
  };

  const handlePlayDemo = () => {
    if (demoTimerRef.current) window.clearTimeout(demoTimerRef.current);
    setIsDemoPlaying(true);
    let i = 0;
    const playNext = () => {
      if (i >= lesson.practiceSequence.length) {
        setIsDemoPlaying(false);
        return;
      }
      const st = lesson.practiceSequence[i];
      setSeqIdx(i);
      vibexAudio.playInstrumentNote('keyboard', st.freq, 550);
      i += 1;
      demoTimerRef.current = window.setTimeout(playNext, Math.max(550, st.beats * 650));
    };
    playNext();
  };

  const handleToggleMic = async () => {
    if (micActive) {
      if (pitchTimerRef.current) window.clearInterval(pitchTimerRef.current);
      pitchTimerRef.current = null;
      vibexAudio.stopPitchTracking();
      setMicActive(false);
      return;
    }

    const ok = await vibexAudio.startPitchTracking();
    if (!ok) {
      setToast({ msg: 'Microphone unavailable. Tap keys on screen to practice.', tone: 'neutral' });
      return;
    }
    setMicActive(true);
    setToast({ msg: `Listening for ${targetStep.pitch}...`, tone: 'neutral' });

    const buf = new Float32Array(2048);
    pitchTimerRef.current = window.setInterval(() => {
      vibexAudio.getAudioTimeData(buf);
      const sr = vibexAudio.getAudioContext().sampleRate || 44100;
      const res = vibexAudio.detectPitchYIN(buf, sr);
      if (!res.frequency || res.clarity < 0.65) return;
      const cents = 1200 * Math.log2(res.frequency / targetStep.freq);
      if (Math.abs(cents) <= 40) {
        setToast({ msg: `Correct! Detected ${targetStep.pitch}.`, tone: 'success' });
        if (seqIdx + 1 >= lesson.practiceSequence.length) {
          setPracticalDone(true);
        } else {
          setSeqIdx((prev) => prev + 1);
        }
      }
    }, 220);
  };

  const handleCheckQuiz = () => {
    const score = lesson.questions.reduce(
      (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
      0
    );
    if (score >= 4) {
      setQuizPassed(true);
      setToast({ msg: `Knowledge check passed (${score}/5)!`, tone: 'success' });
    } else {
      setToast({
        msg: `Not yet ready (${score}/5). Review and answer at least 4/5 correctly.`,
        tone: 'error',
      });
    }
  };

  const canComplete = practicalDone && quizPassed;

  return (
    <div
      data-testid="piano-interactive-lesson"
      className="w-full min-h-[calc(100dvh-64px)] bg-[#E8E0F5] text-[#594EAD] px-3 sm:px-6 py-4 pb-24 flex flex-col gap-4"
    >
      {/* Top Bar */}
      <div className="w-full max-w-6xl mx-auto flex items-center justify-between gap-3">
        <button
          type="button"
          data-testid="piano-lesson-back"
          onClick={onBackToMap}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-[#F5F0FC] border border-[#D6C9EE] text-[#594EAD] font-bold text-sm hover:bg-white cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Map
        </button>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-[#594EAD] text-white text-xs font-extrabold">
            Lesson {lesson.lessonNumber} of {PIANO_BEGINNER_LESSONS.length} · +{lesson.xpReward} XP
          </span>
        </div>
      </div>

      {/* Main Responsive Grid */}
      <div className="w-full max-w-6xl mx-auto flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Left/Center: Progressive Instruction + Playable Piano Keyboard */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          {/* Header & Progressive Step Card */}
          <div className="rounded-3xl bg-[#F5F0FC] border border-[#D6C9EE] p-4 sm:p-5 shadow-[0_10px_28px_rgba(89,78,173,0.12)] space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#594EAD]/70">
                  {lesson.shortTitle}
                </p>
                <h1 className="text-lg sm:text-xl font-black text-[#231B4D]">{lesson.title}</h1>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-[#5A9AD6]/15 text-[#594EAD] text-xs font-bold shrink-0">
                Step {teachIdx + 1}/{lesson.teachingSteps.length}
              </span>
            </div>

            <div className="p-3.5 rounded-2xl bg-white border border-[#D6C9EE] space-y-1.5">
              <h2 className="text-sm font-extrabold text-[#594EAD]">{currentTeach.title}</h2>
              <p className="text-xs sm:text-sm text-[#231B4D]/85">{currentTeach.explanation}</p>
              <p className="text-xs font-bold text-[#F4607B]">{currentTeach.instruction}</p>
            </div>

            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                disabled={teachIdx === 0}
                onClick={() => setTeachIdx((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white border border-[#D6C9EE] text-xs font-bold disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" /> Prev Concept
              </button>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePlayDemo}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#5A9AD6] text-white text-xs font-bold cursor-pointer"
                >
                  {isDemoPlaying ? <Volume2 className="w-3.5 h-3.5 animate-pulse" /> : <Play className="w-3.5 h-3.5" />}
                  {isDemoPlaying ? 'Playing...' : 'Watch Demo'}
                </button>
                <button
                  type="button"
                  data-testid="piano-mic-btn"
                  onClick={handleToggleMic}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                    micActive ? 'bg-[#78C681] text-white' : 'bg-[#594EAD] text-white'
                  }`}
                >
                  {micActive ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                  {micActive ? 'Stop Mic' : 'Mic Practice'}
                </button>
              </div>
              <button
                type="button"
                disabled={teachIdx >= lesson.teachingSteps.length - 1}
                onClick={() => setTeachIdx((i) => Math.min(lesson.teachingSteps.length - 1, i + 1))}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white border border-[#D6C9EE] text-xs font-bold disabled:opacity-40 cursor-pointer"
              >
                Next Concept <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Interactive Playable Piano Keyboard (Audio-Only, Instructional Finger Numbers) */}
          <div className="rounded-3xl bg-[#F5F0FC] border border-[#D6C9EE] p-4 shadow-[0_10px_28px_rgba(89,78,173,0.12)] space-y-2">
            <div className="flex items-center justify-between text-xs font-bold">
              <span>
                Target: <strong className="text-[#F4607B]">{targetStep.pitch}</strong> · Finger{' '}
                <strong className="text-[#594EAD]">{targetStep.finger}</strong> ({targetStep.hand})
              </span>
              <span className={practicalDone ? 'text-[#78C681]' : 'text-[#594EAD]/75'}>
                {practicalDone ? 'Practical Complete ✓' : `Note ${seqIdx + 1} / ${lesson.practiceSequence.length}`}
              </span>
            </div>

            <div className="overflow-x-auto pb-1">
              <div
                data-testid="piano-lesson-keyboard"
                className="relative flex h-40 min-w-[540px] select-none rounded-2xl overflow-hidden border border-[#594EAD]/25 bg-[#231B4D] p-1"
              >
                {WHITE_KEYS.map((wk) => {
                  const info = PIANO_NOTE_FREQ[wk];
                  const isTarget = !practicalDone && targetStep.pitch === wk;
                  const black = BLACK_KEY_AFTER[wk];

                  return (
                    <div key={wk} className="relative flex-1 flex">
                      <button
                        type="button"
                        data-testid={`piano-key-${wk}`}
                        onClick={() => handleKeyPress(wk, info.freq)}
                        className={`flex-1 h-full mx-[1px] rounded-b-lg flex flex-col justify-end items-center pb-2 text-[10px] font-bold transition-colors cursor-pointer ${
                          isTarget
                            ? 'bg-[#78C681] text-white ring-2 ring-[#594EAD]'
                            : 'bg-white text-[#594EAD] hover:bg-[#F5F0FC]'
                        }`}
                      >
                        {isTarget && (
                          <span className="mb-1 w-5 h-5 rounded-full bg-[#594EAD] text-white flex items-center justify-center text-[10px] font-black">
                            {targetStep.finger}
                          </span>
                        )}
                        <span>{wk}</span>
                      </button>

                      {black && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleKeyPress(black.pitch, black.freq);
                          }}
                          className="absolute right-[-28%] top-0 w-[56%] h-[60%] bg-[#231B4D] hover:bg-[#3A2E7A] text-white/70 rounded-b-md z-10 border border-black/40 cursor-pointer"
                          aria-label={black.pitch}
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Knowledge Check + Compact Side Feedback Toast */}
        <div className="lg:col-span-4 flex flex-col gap-3">
          {toast && (
            <div
              data-testid="piano-lesson-toast"
              className={`px-3.5 py-2.5 rounded-2xl border text-xs font-bold flex items-center gap-2 shadow-sm ${
                toast.tone === 'success'
                  ? 'bg-[#78C681] text-white border-[#78C681]'
                  : toast.tone === 'error'
                  ? 'bg-[#F4607B] text-white border-[#F4607B]'
                  : 'bg-[#F5F0FC] text-[#594EAD] border-[#D6C9EE]'
              }`}
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{toast.msg}</span>
            </div>
          )}

          <div className="rounded-3xl bg-[#F5F0FC] border border-[#D6C9EE] p-4 shadow-[0_10px_28px_rgba(89,78,173,0.12)] space-y-3">
            <h3 className="text-sm font-black text-[#231B4D]">Knowledge Check (4/5 required)</h3>
            <div className="space-y-2.5 max-h-[320px] overflow-y-auto pr-1">
              {lesson.questions.map((q, qi) => (
                <div key={q.id} className="space-y-1">
                  <p className="text-xs font-bold text-[#594EAD]">
                    {qi + 1}. {q.question}
                  </p>
                  <div className="flex flex-col gap-1">
                    {q.options.map((opt, oi) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oi }))}
                        className={`text-left px-2.5 py-1.5 rounded-xl text-[11px] font-semibold border transition-colors cursor-pointer ${
                          answers[q.id] === oi
                            ? 'bg-[#594EAD] text-white border-[#594EAD]'
                            : 'bg-white text-[#231B4D] border-[#D6C9EE] hover:bg-white/80'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              data-testid="piano-check-quiz-btn"
              onClick={handleCheckQuiz}
              className="w-full py-2 rounded-2xl bg-[#594EAD] text-white font-bold text-xs cursor-pointer"
            >
              Check Answers
            </button>

            <button
              type="button"
              disabled={!canComplete}
              data-testid="piano-complete-lesson-btn"
              onClick={() => onCompleteLesson(lessonId, 96)}
              className="w-full py-2.5 rounded-2xl bg-[#F4607B] text-white font-extrabold text-xs disabled:opacity-40 cursor-pointer"
            >
              {canComplete ? `Complete Lesson (+${lesson.xpReward} XP)` : 'Finish Keyboard & Quiz to Unlock Next'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
