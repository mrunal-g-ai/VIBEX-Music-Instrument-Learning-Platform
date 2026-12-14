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
  const [activeNum, setActiveNum] = useState(lessonNumber);
  useEffect(() => {
    setActiveNum(lessonNumber);
  }, [lessonNumber]);

  const lesson = useMemo(() => getPianoBeginnerLesson(activeNum), [activeNum]);

  const handleSelectLesson = (n: number) => {
    setActiveNum(n);
    onSelectLessonNumber?.(n);
  };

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

  const learningPanel = (
    <div className="flex flex-col gap-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="px-2.5 py-0.5 rounded-full bg-[#A48BFF]/25 text-purple-100 text-[11px] font-extrabold">
          Concept {teachIdx + 1}/{lesson.teachingSteps.length}
        </span>
        <h2 className="text-sm sm:text-base font-black text-white truncate">{currentTeach.title}</h2>
      </div>
      <p className="text-xs sm:text-sm text-purple-100/90 leading-relaxed">{currentTeach.explanation}</p>
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        <p className="text-xs font-bold text-[#F6D781]">{currentTeach.instruction}</p>
        <div className="flex items-center gap-2">
          {lesson.teachingSteps.length > 1 && (
            <button
              type="button"
              onClick={() => setTeachIdx((i) => (i + 1) % lesson.teachingSteps.length)}
              className="px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold cursor-pointer"
            >
              Next Concept
            </button>
          )}
          <button
            type="button"
            onClick={handleToggleDemo}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#5A9AD6] text-white text-xs font-bold cursor-pointer"
          >
            {isDemoPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isDemoPlaying ? 'Pause' : 'See It'}</span>
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <AdventureLessonShell
      instrument="keyboard"
      lessonNumber={lesson.lessonNumber}
      totalLessons={PIANO_BEGINNER_LESSONS.length}
      lessonTitle={lesson.title}
      lessonIntro={lesson.mainObjective}
      reminderText={currentTeach.instruction}
      xpReward={lesson.xpReward}
      canComplete={practicalDone}
      onBackToMap={onBackToMap}
      onPrevLesson={() => handleSelectLesson(Math.max(1, lesson.lessonNumber - 1))}
      onNextLesson={() =>
        handleSelectLesson(Math.min(PIANO_BEGINNER_LESSONS.length, lesson.lessonNumber + 1))
      }
      onCompleteLesson={() => onCompleteLesson(lessonId, 96)}
      aiFeedbackMessage={toast?.msg || null}
      aiFeedbackTone={toast?.tone || 'neutral'}
      micActive={micActive}
      learningPanel={learningPanel}
    >
      <div data-testid="piano-interactive-lesson" className="flex flex-col gap-3">
        {/* Highlighted Note & Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs sm:text-sm font-bold text-purple-100">
            Play: <span className="text-[#F6D781] font-black">{targetStep.pitch}</span> · Finger{' '}
            <span className="text-[#78C681] font-black">{targetStep.finger}</span> ({seqIdx + 1}/
            {lesson.practiceSequence.length})
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              data-testid="piano-mic-btn"
              onClick={handleToggleMic}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                micActive ? 'bg-[#78C681] text-white' : 'bg-[#594EAD] border border-[#A48BFF]/40 text-white'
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
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
          </div>
        </div>

        {/* Interactive Piano Keyboard */}
        <div className="overflow-x-auto pb-1">
          <div
            data-testid="piano-lesson-keyboard"
            className="relative flex h-48 sm:h-56 min-w-[540px] select-none rounded-2xl overflow-hidden border border-[#A48BFF]/40 bg-[#170F38] p-1.5"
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
    </AdventureLessonShell>
  );
};
