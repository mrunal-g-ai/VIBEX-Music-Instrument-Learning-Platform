/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Clean Interactive Piano Lesson Screen (Lessons 1–5)
 *
 * Focuses on: Learn -> See it (Play/Pause demo) -> Try it yourself (interactive
 * keyboard + audio-only mic detection). Zero quiz, zero camera.
 */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Mic, MicOff, Pause, Play, RotateCcw } from 'lucide-react';
import {
  PIANO_BEGINNER_LESSONS,
  PIANO_NOTE_FREQ,
  getPianoBeginnerLesson,
} from '../../data/pianoBeginnerLessons';
import { VibexAudioEngine } from '../../services/audioEngine';
import { AdventureLessonShell } from './AdventureLessonShell';

const vibexAudio = VibexAudioEngine.getInstance();

interface PianoInteractiveLessonViewProps {
  lessonNumber: number;
  lessonId: string;
  onBackToMap: () => void;
  onCompleteLesson: (lessonId: string, accuracyScore: number) => void;
  onSelectLessonNumber?: (num: number) => void;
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
  onSelectLessonNumber,
}) => {
  const lesson = useMemo(() => getPianoBeginnerLesson(lessonNumber), [lessonNumber]);

  const [teachIdx, setTeachIdx] = useState(0);
  const [seqIdx, setSeqIdx] = useState(0);
  const [practicalDone, setPracticalDone] = useState(false);
  const [micActive, setMicActive] = useState(false);
  const [isDemoPlaying, setIsDemoPlaying] = useState(false);
  const [toast, setToast] = useState<{ msg: string; tone: 'success' | 'correction' | 'neutral' } | null>(null);

  const pitchTimerRef = useRef<number | null>(null);
  const demoTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const targetStep = lesson.practiceSequence[seqIdx] || lesson.practiceSequence[0];
  const currentTeach = lesson.teachingSteps[teachIdx] || lesson.teachingSteps[0];
  const relevantPitches = useMemo(
    () => new Set(lesson.practiceSequence.map((s) => s.pitch)),
    [lesson]
  );

  useEffect(() => {
    setTeachIdx(0);
    setSeqIdx(0);
    setPracticalDone(false);
    setIsDemoPlaying(false);
    setToast(null);
  }, [lessonNumber]);

  useEffect(() => {
    return () => {
      if (pitchTimerRef.current) window.clearInterval(pitchTimerRef.current);
      if (demoTimerRef.current) window.clearTimeout(demoTimerRef.current);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      vibexAudio.stopPitchTracking();
    };
  }, []);

  const showFeedback = (msg: string, tone: 'success' | 'correction' | 'neutral') => {
    setToast({ msg, tone });
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 3500);
  };

  const handleKeyPress = (pitch: string, freq: number) => {
    vibexAudio.playInstrumentNote('keyboard', freq, 600);
    if (practicalDone) return;

    if (pitch === targetStep.pitch) {
      showFeedback(`Great! Correct note ${pitch} (Finger ${targetStep.finger}).`, 'success');
      if (seqIdx + 1 >= lesson.practiceSequence.length) {
        setPracticalDone(true);
        showFeedback('Lesson exercise completed!', 'success');
      } else {
        setSeqIdx((prev) => prev + 1);
      }
    } else {
      const hint = targetStep.pitch.startsWith('C')
        ? 'Try again. C is just left of the two black keys.'
        : `Almost! Play ${targetStep.pitch} with finger ${targetStep.finger}.`;
      showFeedback(hint, 'correction');
    }
  };

  const handleToggleDemo = () => {
    if (isDemoPlaying) {
      if (demoTimerRef.current) window.clearTimeout(demoTimerRef.current);
      setIsDemoPlaying(false);
      return;
    }

    setIsDemoPlaying(true);
    let i = 0;
    const playNext = () => {
      if (i >= lesson.practiceSequence.length) {
        setIsDemoPlaying(false);
        setSeqIdx(0);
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
      showFeedback('Microphone unavailable. Tap keys on screen to practice.', 'neutral');
      return;
    }
    setMicActive(true);
    showFeedback(`Listening for ${targetStep.pitch}...`, 'neutral');

    const buf = new Float32Array(2048);
    pitchTimerRef.current = window.setInterval(() => {
      vibexAudio.getAudioTimeData(buf);
      const sr = vibexAudio.getAudioContext().sampleRate || 44100;
      const res = vibexAudio.detectPitchYIN(buf, sr);
      if (!res.frequency || res.clarity < 0.65) return;
      const cents = 1200 * Math.log2(res.frequency / targetStep.freq);
      if (Math.abs(cents) <= 40) {
        showFeedback(`Great! Detected ${targetStep.pitch}.`, 'success');
        if (seqIdx + 1 >= lesson.practiceSequence.length) {
          setPracticalDone(true);
        } else {
          setSeqIdx((prev) => prev + 1);
        }
      }
    }, 220);
  };

  return (
    <AdventureLessonShell
      instrument="keyboard"
      lessonNumber={lesson.lessonNumber}
      totalLessons={PIANO_BEGINNER_LESSONS.length}
      lessonTitle={lesson.title}
      lessonIntro={lesson.mainObjective}
      xpReward={lesson.xpReward}
      canComplete={practicalDone}
      onBackToMap={onBackToMap}
      onPrevLesson={() => onSelectLessonNumber?.(Math.max(1, lesson.lessonNumber - 1))}
      onNextLesson={() =>
        onSelectLessonNumber?.(Math.min(PIANO_BEGINNER_LESSONS.length, lesson.lessonNumber + 1))
      }
      onCompleteLesson={() => onCompleteLesson(lessonId, 96)}
      aiFeedbackMessage={toast?.msg || null}
      aiFeedbackTone={toast?.tone || 'neutral'}
      micActive={micActive}
    >
      <div data-testid="piano-interactive-lesson" className="flex flex-col gap-4">
        {/* Learn & See It Area */}
        <div className="rounded-3xl bg-white/95 border border-[#D6C9EE] p-4 sm:p-5 shadow-[0_8px_24px_rgba(89,78,173,0.10)] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-[#594EAD]/10 text-[#594EAD] text-[11px] font-extrabold">
                Learn · Step {teachIdx + 1}/{lesson.teachingSteps.length}
              </span>
              <h2 className="text-base font-black text-[#231B4D]">{currentTeach.title}</h2>
            </div>
            <p className="text-xs sm:text-sm text-[#231B4D]/85">{currentTeach.explanation}</p>
            <p className="text-xs font-bold text-[#F4607B]">{currentTeach.instruction}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {lesson.teachingSteps.length > 1 && (
              <button
                type="button"
                onClick={() => setTeachIdx((i) => (i + 1) % lesson.teachingSteps.length)}
                className="px-3.5 py-2 rounded-2xl bg-[#E8E0F5] text-[#594EAD] text-xs font-bold cursor-pointer"
              >
                Next Concept
              </button>
            )}
            <button
              type="button"
              onClick={handleToggleDemo}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-[#5A9AD6] text-white text-xs font-bold cursor-pointer"
            >
              {isDemoPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isDemoPlaying ? 'Pause Demo' : 'See It (Demo)'}</span>
            </button>
          </div>
        </div>

        {/* Try It Yourself: Prominent Interactive Piano Keyboard */}
        <div className="rounded-3xl bg-white/95 border border-[#D6C9EE] p-4 sm:p-5 shadow-[0_8px_24px_rgba(89,78,173,0.12)] space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs sm:text-sm font-bold text-[#231B4D]">
              Try it yourself: Play{' '}
              <span className="text-[#F4607B] font-black">{targetStep.pitch}</span> with Finger{' '}
              <span className="text-[#594EAD] font-black">{targetStep.finger}</span> ({seqIdx + 1}/
              {lesson.practiceSequence.length})
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                data-testid="piano-mic-btn"
                onClick={handleToggleMic}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-2xl text-xs font-bold cursor-pointer ${
                  micActive ? 'bg-[#78C681] text-white' : 'bg-[#594EAD] text-white'
                }`}
              >
                {micActive ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                <span>{micActive ? 'Stop Mic' : 'Use Mic'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setSeqIdx(0);
                  setPracticalDone(false);
                  setToast(null);
                }}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-2xl bg-[#E8E0F5] text-[#594EAD] text-xs font-bold cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>
            </div>
          </div>

          <div className="overflow-x-auto pb-1">
            <div
              data-testid="piano-lesson-keyboard"
              className="relative flex h-48 sm:h-56 min-w-[540px] select-none rounded-2xl overflow-hidden border border-[#594EAD]/25 bg-[#231B4D] p-1.5"
            >
              {WHITE_KEYS.map((wk) => {
                const info = PIANO_NOTE_FREQ[wk];
                const isTarget = !practicalDone && targetStep.pitch === wk;
                const isRelevant = relevantPitches.has(wk);
                const black = BLACK_KEY_AFTER[wk];

                return (
                  <div key={wk} className="relative flex-1 flex">
                    <button
                      type="button"
                      data-testid={`piano-key-${wk}`}
                      onClick={() => handleKeyPress(wk, info.freq)}
                      className={`flex-1 h-full mx-[1px] rounded-b-lg flex flex-col justify-end items-center pb-2.5 text-[11px] font-bold transition-colors cursor-pointer ${
                        isTarget
                          ? 'bg-[#78C681] text-white ring-2 ring-[#594EAD]'
                          : isRelevant
                          ? 'bg-[#F6D781]/45 text-[#231B4D] hover:bg-[#F6D781]/70'
                          : 'bg-white text-[#594EAD]/35 hover:bg-[#F5F0FC]'
                      }`}
                    >
                      {isTarget && (
                        <span className="mb-1 w-6 h-6 rounded-full bg-[#594EAD] text-white flex items-center justify-center text-xs font-black">
                          {targetStep.finger}
                        </span>
                      )}
                      {isRelevant && <span>{wk}</span>}
                    </button>

                    {black && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleKeyPress(black.pitch, black.freq);
                        }}
                        className="absolute right-[-28%] top-0 w-[56%] h-[60%] bg-[#231B4D] hover:bg-[#3A2E7A] rounded-b-md z-10 border border-black/40 cursor-pointer"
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
    </AdventureLessonShell>
  );
};
