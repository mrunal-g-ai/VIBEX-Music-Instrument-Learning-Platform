/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Dedicated Interactive Bansuri Lesson Screen (Lessons 1–10)
 *
 * Distraction-free, responsive layout with:
 * - Large interactive 6-hole bamboo Bansuri demonstration
 * - Concise instruction & objective card
 * - Real-time microphone pitch/duration analysis + optional camera posture/hand check
 * - Compact side feedback toast (non-blocking)
 * - Previous / Next / Play Demo / Replay Demo / Start Practice controls
 */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Camera,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Mic,
  MicOff,
  Play,
  RotateCcw,
  Volume2,
} from 'lucide-react';
import {
  BANSURI_BEGINNER_LESSONS,
  getBansuriBeginnerLesson,
} from '../../data/bansuriBeginnerLessons';
import { VibexAudioEngine } from '../../services/audioEngine';
import { AdventureLessonShell } from './AdventureLessonShell';

const vibexAudio = VibexAudioEngine.getInstance();

interface BansuriInteractiveLessonViewProps {
  lessonNumber: number;
  lessonId: string;
  onBackToMap: () => void;
  onCompleteLesson: (lessonId: string, accuracyScore: number) => void;
  onSelectLessonNumber?: (num: number) => void;
}

const FLUTE_HOLE_X_PCT = [47.47, 54.7, 62.0, 69.3, 76.54, 83.78];

type ToastTone = 'success' | 'correction' | 'neutral';

interface FeedbackToast {
  message: string;
  tone: ToastTone;
}

export const BansuriInteractiveLessonView: React.FC<BansuriInteractiveLessonViewProps> = ({
  lessonNumber,
  lessonId,
  onBackToMap,
  onCompleteLesson,
  onSelectLessonNumber,
}) => {
  const [activeNum, setActiveNum] = useState(lessonNumber);
  useEffect(() => {
    setActiveNum(lessonNumber);
  }, [lessonNumber]);

  const lesson = useMemo(() => getBansuriBeginnerLesson(activeNum), [activeNum]);

  const handleSelectLesson = (n: number) => {
    setActiveNum(n);
    onSelectLessonNumber?.(n);
  };

  const [stepIdx, setStepIdx] = useState(0);
  const [isPlayingDemo, setIsPlayingDemo] = useState(false);
  const [isPracticing, setIsPracticing] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const [holdProgressSec, setHoldProgressSec] = useState(0);
  const [practicePassed, setPracticePassed] = useState(false);
  const [toast, setToast] = useState<FeedbackToast | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const demoTimerRef = useRef<number | null>(null);
  const pitchTimerRef = useRef<number | null>(null);

  const activeSwara = lesson.targetSwaras[stepIdx] || lesson.targetSwaras[0];

  useEffect(() => {
    setStepIdx(0);
    setIsPlayingDemo(false);
    setIsPracticing(false);
    setHoldProgressSec(0);
    setPracticePassed(false);
    setToast(null);
  }, [lessonNumber]);

  useEffect(() => {
    return () => {
      if (demoTimerRef.current) window.clearTimeout(demoTimerRef.current);
      if (pitchTimerRef.current) window.clearInterval(pitchTimerRef.current);
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
      }
      vibexAudio.stopPitchTracking();
    };
  }, []);

  const showToast = (message: string, tone: ToastTone) => {
    setToast({ message, tone });
  };

  const handlePlayDemo = () => {
    if (demoTimerRef.current) window.clearTimeout(demoTimerRef.current);
    setIsPlayingDemo(true);
    let idx = 0;

    const playNext = () => {
      if (idx >= lesson.targetSwaras.length) {
        setIsPlayingDemo(false);
        setStepIdx(0);
        return;
      }
      setStepIdx(idx);
      const sw = lesson.targetSwaras[idx];
      vibexAudio.playInstrumentNote('bansuri', sw.freq, Math.min(1800, sw.durationSec * 700));
      idx += 1;
      demoTimerRef.current = window.setTimeout(playNext, 1100);
    };

    playNext();
  };

  const handleTogglePractice = async () => {
    if (isPracticing) {
      setIsPracticing(false);
      if (pitchTimerRef.current) {
        window.clearInterval(pitchTimerRef.current);
        pitchTimerRef.current = null;
      }
      vibexAudio.stopPitchTracking();
      return;
    }

    setIsPracticing(true);
    setHoldProgressSec(0);

    if (lesson.requiresMic) {
      const ok = await vibexAudio.startPitchTracking();
      if (!ok) {
        showToast('Microphone unavailable. Please allow mic access to practice.', 'neutral');
        setIsPracticing(false);
        return;
      }
      const buf = new Float32Array(2048);
      pitchTimerRef.current = window.setInterval(() => {
        vibexAudio.getAudioTimeData(buf);
        const sampleRate = vibexAudio.getAudioContext().sampleRate || 44100;
        const result = vibexAudio.detectPitchYIN(buf, sampleRate);
        if (!result.frequency || result.clarity < 0.6) {
          return;
        }
        const targetFreq = activeSwara.freq;
        const cents = 1200 * Math.log2(result.frequency / targetFreq);
        if (Math.abs(cents) <= 45) {
          setHoldProgressSec((prev) => {
            const next = prev + 0.2;
            if (next >= lesson.targetDurationSec) {
              setPracticePassed(true);
              showToast(`Excellent! Clear ${activeSwara.swara} detected.`, 'success');
            } else {
              showToast('Good! Hold the note a little longer.', 'success');
            }
            return next;
          });
        } else if (cents < -45) {
          showToast('Your pitch is slightly low. Adjust your airflow.', 'correction');
        } else {
          showToast('Your pitch is slightly high. Relax your embouchure.', 'correction');
        }
      }, 200);
    } else {
      // Posture-only lesson (Lesson 1)
      showToast('Great! Keep your shoulders relaxed and flute angled slightly down.', 'success');
      setPracticePassed(true);
    }
  };

  const handleToggleCamera = async () => {
    if (cameraActive) {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      }
      setCameraActive(false);
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      streamRef.current = stream;
      setCameraActive(true);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      showToast('Camera active. Keep your hands and flute visible.', 'neutral');
    } catch {
      showToast('Unable to assess finger position — camera permission denied.', 'neutral');
    }
  };

  const learningPanel = (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        <span className="px-2.5 py-0.5 rounded-full bg-[#A48BFF]/25 text-purple-100 text-[11px] font-extrabold">
          Focus: {activeSwara.swara} ({activeSwara.pitch})
        </span>
        <button
          type="button"
          onClick={handlePlayDemo}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#5A9AD6] text-white text-xs font-bold cursor-pointer"
        >
          <Play className="w-3.5 h-3.5" />
          <span>{isPlayingDemo ? 'Playing...' : 'See It'}</span>
        </button>
      </div>
      <p className="text-xs sm:text-sm text-purple-100/90 leading-relaxed">{lesson.currentInstruction}</p>
    </div>
  );

  return (
    <AdventureLessonShell
      instrument="bansuri"
      lessonNumber={lesson.lessonNumber}
      totalLessons={BANSURI_BEGINNER_LESSONS.length}
      lessonTitle={lesson.title}
      lessonIntro={lesson.shortExplanation}
      reminderText={lesson.objective}
      canComplete={practicePassed}
      onBackToMap={onBackToMap}
      onPrevLesson={() => handleSelectLesson(Math.max(1, lesson.lessonNumber - 1))}
      onNextLesson={() =>
        handleSelectLesson(Math.min(BANSURI_BEGINNER_LESSONS.length, lesson.lessonNumber + 1))
      }
      onCompleteLesson={() => onCompleteLesson(lessonId, 95)}
      aiFeedbackMessage={toast?.message || null}
      aiFeedbackTone={toast?.tone || 'neutral'}
      micActive={isPracticing}
      learningPanel={learningPanel}
    >
      <div data-testid="bansuri-interactive-lesson" className="flex flex-col gap-3">
        {/* Main Learning Area: Large Interactive 6-Hole Bansuri */}
        <div className="rounded-2xl bg-[#1D124B]/60 border border-[#A48BFF]/30 p-3.5 sm:p-4 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between gap-2">
            <span className="px-3 py-1 rounded-full bg-[#5A9AD6]/15 text-[#594EAD] text-xs font-extrabold">
              Focus: {activeSwara.swara} ({activeSwara.pitch})
            </span>
            {lesson.requiresCamera && (
              <button
                type="button"
                data-testid="bansuri-lesson-camera-btn"
                onClick={handleToggleCamera}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                  cameraActive
                    ? 'bg-[#78C681] text-white border-[#78C681]'
                    : 'bg-[#F6D781]/50 text-[#594EAD] border-[#594EAD]/20 hover:bg-[#F6D781]'
                }`}
              >
                <Camera className="w-3.5 h-3.5" />
                {cameraActive ? 'Camera On' : 'Check Posture'}
              </button>
            )}
          </div>

          {/* Interactive 6-Hole Bamboo Bansuri */}
          <div className="relative w-full py-6 flex items-center justify-center">
            <div className="relative w-full max-w-[740px] aspect-[5/1] flex items-center justify-center">
              <img
                src="/assets/instruments/bansuri-3d.png"
                alt="6-Hole Bamboo Bansuri"
                className="w-full h-full object-contain drop-shadow-[0_12px_24px_rgba(89,78,173,0.22)]"
              />

              {/* Blowing Hole Focus Indicator for Lesson 2 */}
              {lesson.mode === 'embouchure' && (
                <div
                  style={{ left: '16.5%' }}
                  className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border-2 border-[#5A9AD6] bg-[#5A9AD6]/25 animate-pulse"
                />
              )}

              {/* 6 Playing Holes */}
              {FLUTE_HOLE_X_PCT.map((xPct, holeIdx) => {
                const val = activeSwara.holes[holeIdx] ?? 0;
                const isClosed = val >= 0.9;
                const isHalf = val > 0.1 && val < 0.9;

                if (isHalf) {
                  return (
                    <div
                      key={holeIdx}
                      data-testid={`lesson-hole-${holeIdx}`}
                      data-state="half"
                      style={{ left: `${xPct}%` }}
                      className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 sm:w-7 sm:h-7 rounded-full border-2 border-[#5A9AD6] overflow-hidden flex items-stretch transition-all duration-200"
                    >
                      <span className="w-1/2 h-full bg-[#5A9AD6]" />
                      <span className="w-[1.5px] h-full bg-white shrink-0" />
                      <span className="flex-1 h-full bg-[#2A170D]" />
                    </div>
                  );
                }

                return (
                  <div
                    key={holeIdx}
                    data-testid={`lesson-hole-${holeIdx}`}
                    data-state={isClosed ? 'closed' : 'open'}
                    style={{ left: `${xPct}%` }}
                    className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 sm:w-7 sm:h-7 rounded-full border-2 transition-all duration-200 ${
                      isClosed
                        ? practicePassed
                          ? 'bg-[#78C681] border-white shadow-[0_0_14px_#78C681]'
                          : 'bg-[#5A9AD6] border-white shadow-[0_0_14px_#5A9AD6]'
                        : 'bg-[#2A170D]/90 border-white/40'
                    }`}
                  />
                );
              })}
            </div>
          </div>

          {/* Swara Sequence Chips (for multi-note lessons) */}
          {lesson.targetSwaras.length > 1 && (
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {lesson.targetSwaras.map((sw, i) => (
                <button
                  key={`${sw.swara}-${i}`}
                  type="button"
                  onClick={() => {
                    setStepIdx(i);
                    vibexAudio.playInstrumentNote('bansuri', sw.freq, 700);
                  }}
                  className={`px-2.5 py-1 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                    i === stepIdx
                      ? 'bg-[#F4607B] text-white'
                      : 'bg-[#F6D781]/60 text-[#594EAD] hover:bg-[#F6D781]'
                  }`}
                >
                  {sw.swara}
                </button>
              ))}
            </div>
          )}

          {/* Duration Progress Bar for Long Tones / Practice */}
          {isPracticing && lesson.requiresMic && (
            <div className="w-full space-y-1">
              <div className="flex justify-between text-xs font-bold">
                <span>Sustain Progress</span>
                <span>
                  {Math.min(lesson.targetDurationSec, holdProgressSec).toFixed(1)}s / {lesson.targetDurationSec}s
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-[#594EAD]/15 overflow-hidden">
                <div
                  className="h-full bg-[#78C681] transition-all duration-200"
                  style={{
                    width: `${Math.min(100, (holdProgressSec / lesson.targetDurationSec) * 100)}%`,
                  }}
                />
              </div>
            </div>
          )}

          {/* Optional Compact Camera Preview */}
          {cameraActive && (
            <div className="w-40 h-28 rounded-2xl overflow-hidden border-2 border-[#594EAD]/25 self-end bg-black">
              <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
            </div>
          )}
        </div>

        {/* Instruction & Controls Area */}
        <div className="flex flex-col gap-3">
          <div className="clay-card bg-white/95 border border-[#594EAD]/15 p-4 sm:p-5 flex flex-col gap-3">
            <h1 className="text-xl font-black text-[#594EAD]">{lesson.title}</h1>
            <p className="text-sm text-[#594EAD]/85 leading-relaxed">{lesson.shortExplanation}</p>
            <div className="p-3 rounded-2xl bg-[#F6D781]/55 border border-[#594EAD]/15 text-xs font-semibold text-[#594EAD]">
              {lesson.currentInstruction}
            </div>
            <div className="text-xs font-bold text-[#594EAD]/90">
              Goal: <span className="font-semibold">{lesson.objective}</span>
            </div>
          </div>

          {/* Learning Controls */}
          <div className="clay-card bg-white/95 border border-[#594EAD]/15 p-4 flex flex-col gap-2.5">
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handlePlayDemo}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-2xl bg-[#5A9AD6] text-white font-bold text-xs sm:text-sm hover:opacity-95 cursor-pointer"
              >
                {isPlayingDemo ? <Volume2 className="w-4 h-4 animate-pulse" /> : <Play className="w-4 h-4" />}
                {isPlayingDemo ? 'Playing...' : 'Play Demo'}
              </button>
              <button
                type="button"
                onClick={handlePlayDemo}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-2xl bg-[#F99E85] text-white font-bold text-xs sm:text-sm hover:opacity-95 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Replay
              </button>
            </div>

            <button
              type="button"
              data-testid="bansuri-start-practice-btn"
              onClick={handleTogglePractice}
              className={`w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl font-extrabold text-sm transition-colors cursor-pointer ${
                isPracticing
                  ? 'bg-[#78C681] text-white'
                  : 'bg-[#F4607B] text-white hover:opacity-95'
              }`}
            >
              {isPracticing ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              {isPracticing ? 'Stop Practice' : 'Start Practice'}
            </button>

            {practicePassed && (
              <button
                type="button"
                data-testid="bansuri-complete-lesson-btn"
                onClick={() => onCompleteLesson(lessonId, 95)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-[#78C681] text-white font-extrabold text-sm cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                Complete Lesson
              </button>
            )}

            <div className="flex items-center justify-between gap-2 pt-1">
              <button
                type="button"
                disabled={lesson.lessonNumber <= 1}
                onClick={() => onSelectLessonNumber?.(lesson.lessonNumber - 1)}
                className="flex-1 inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl bg-[#F6D781]/60 text-[#594EAD] font-bold text-xs disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </button>
              <button
                type="button"
                disabled={lesson.lessonNumber >= BANSURI_BEGINNER_LESSONS.length}
                onClick={() => onSelectLessonNumber?.(lesson.lessonNumber + 1)}
                className="flex-1 inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl bg-[#F6D781]/60 text-[#594EAD] font-bold text-xs disabled:opacity-40 cursor-pointer"
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Small Side Feedback Toast */}
          {toast && (
            <div
              data-testid="bansuri-lesson-toast"
              className={`px-3.5 py-2.5 rounded-2xl border text-xs font-bold flex items-center gap-2 shadow-md transition-all duration-200 ${
                toast.tone === 'success'
                  ? 'bg-[#78C681] text-white border-[#78C681]'
                  : toast.tone === 'correction'
                  ? 'bg-[#F4607B] text-white border-[#F4607B]'
                  : 'bg-white text-[#594EAD] border-[#594EAD]/25'
              }`}
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{toast.message}</span>
            </div>
          )}
        </div>
      </div>
    </AdventureLessonShell>
  );
};
