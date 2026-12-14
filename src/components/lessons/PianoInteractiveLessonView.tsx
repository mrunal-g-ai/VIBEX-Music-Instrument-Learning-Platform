/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Clean Interactive Piano Lesson Screen (Lessons 1–5)
 *
 * Uncluttered design:
 *  - Top instruction: LEFT HAND / RIGHT HAND / BOTH HANDS + exact keys to press
 *  - Reuses the exact SharedPianoKeyboard from Practice
 *  - Highlights only the required keys for the current lesson
 *  - Audio-only mic detection & sound playback (zero camera, zero quiz)
 */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Hand, Mic, MicOff, Pause, Play, RotateCcw } from 'lucide-react';
import {
  PIANO_BEGINNER_LESSONS,
  PIANO_NOTE_FREQ,
  getPianoBeginnerLesson,
} from '../../data/pianoBeginnerLessons';
import { VibexAudioEngine } from '../../services/audioEngine';
import { AdventureLessonShell } from './AdventureLessonShell';
import { PianoKeyHighlight, SharedPianoKeyboard } from '../piano/SharedPianoKeyboard';

const vibexAudio = VibexAudioEngine.getInstance();

interface PianoInteractiveLessonViewProps {
  lessonNumber: number;
  lessonId: string;
  onBackToMap: () => void;
  onCompleteLesson: (lessonId: string, accuracyScore: number) => void;
  onSelectLessonNumber?: (num: number) => void;
}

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

  const [seqIdx, setSeqIdx] = useState(0);
  const [practicalDone, setPracticalDone] = useState(false);
  const [micActive, setMicActive] = useState(false);
  const [isDemoPlaying, setIsDemoPlaying] = useState(false);
  const [demoPitch, setDemoPitch] = useState<string | null>(null);
  const [tappedKey, setTappedKey] = useState<string | null>(null);
  const [toast, setToast] = useState<{ msg: string; tone: 'success' | 'correction' | 'neutral' } | null>(null);

  const pitchTimerRef = useRef<number | null>(null);
  const demoTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const tapTimerRef = useRef<number | null>(null);

  const targetStep = lesson.practiceSequence[seqIdx] || lesson.practiceSequence[0];

  // Unique required keys in order of appearance for this lesson
  const requiredKeys = useMemo(() => {
    const seen = new Set<string>();
    const list: Array<{ pitch: string; hand: 'RH' | 'LH' | 'BOTH'; finger: number }> = [];
    for (const step of lesson.practiceSequence) {
      if (!seen.has(step.pitch)) {
        seen.add(step.pitch);
        list.push({ pitch: step.pitch, hand: step.hand, finger: step.finger });
      }
    }
    return list;
  }, [lesson]);

  // Determine hand label for current step / lesson
  const currentHand = targetStep?.hand || 'RH';
  const handLabel =
    currentHand === 'LH' ? 'LEFT HAND' : currentHand === 'BOTH' ? 'BOTH HANDS' : 'RIGHT HAND';

  // Map of all required keys for this lesson (bright mint highlight)
  const highlightedKeys = useMemo(() => {
    const map = new Map<string, PianoKeyHighlight>();
    for (const item of requiredKeys) {
      map.set(item.pitch, {
        rhFinger: item.hand === 'RH' || item.hand === 'BOTH' ? item.finger : undefined,
        lhFinger: item.hand === 'LH' || item.hand === 'BOTH' ? item.finger : undefined,
      });
    }
    return map;
  }, [requiredKeys]);

  // Map of the currently expected target key (bright cyan/blue active glow) or demo key
  const activeKeys = useMemo(() => {
    const map = new Map<string, PianoKeyHighlight>();
    const highlightPitch = demoPitch || (!practicalDone ? targetStep?.pitch : null);
    if (highlightPitch) {
      const matchStep =
        lesson.practiceSequence.find((s) => s.pitch === highlightPitch) || targetStep;
      map.set(highlightPitch, {
        rhFinger:
          matchStep.hand === 'RH' || matchStep.hand === 'BOTH' ? matchStep.finger : undefined,
        lhFinger:
          matchStep.hand === 'LH' || matchStep.hand === 'BOTH' ? matchStep.finger : undefined,
      });
    }
    return map;
  }, [demoPitch, practicalDone, targetStep, lesson.practiceSequence]);

  useEffect(() => {
    setSeqIdx(0);
    setPracticalDone(false);
    setIsDemoPlaying(false);
    setDemoPitch(null);
    setTappedKey(null);
    setToast(null);
  }, [activeNum]);

  useEffect(() => {
    return () => {
      if (pitchTimerRef.current) window.clearInterval(pitchTimerRef.current);
      if (demoTimerRef.current) window.clearTimeout(demoTimerRef.current);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      if (tapTimerRef.current) window.clearTimeout(tapTimerRef.current);
      vibexAudio.stopPitchTracking();
    };
  }, []);

  const showToast = (msg: string, tone: 'success' | 'correction' | 'neutral') => {
    setToast({ msg, tone });
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2400);
  };

  const handleToggleDemo = () => {
    if (isDemoPlaying) {
      if (demoTimerRef.current) window.clearTimeout(demoTimerRef.current);
      setIsDemoPlaying(false);
      setDemoPitch(null);
      return;
    }
    setIsDemoPlaying(true);
    let idx = 0;
    const playNext = () => {
      if (idx >= lesson.practiceSequence.length) {
        setIsDemoPlaying(false);
        setDemoPitch(null);
        return;
      }
      const st = lesson.practiceSequence[idx];
      setDemoPitch(st.pitch);
      vibexAudio.playInstrumentNote('keyboard', st.freq, Math.max(350, st.beats * 480), 0.75);
      idx += 1;
      demoTimerRef.current = window.setTimeout(playNext, Math.max(420, st.beats * 520));
    };
    playNext();
  };

  const handleKeyTap = (note: string) => {
    const info = PIANO_NOTE_FREQ[note];
    if (info) {
      vibexAudio.playInstrumentNote('keyboard', info.freq, 650, 0.8);
    } else {
      // Fallback frequency for keys outside PIANO_NOTE_FREQ (e.g. black keys / E5)
      vibexAudio.playInstrumentNote('keyboard', 261.63, 450, 0.65);
    }

    setTappedKey(note);
    if (tapTimerRef.current) window.clearTimeout(tapTimerRef.current);
    tapTimerRef.current = window.setTimeout(() => setTappedKey(null), 260);

    if (practicalDone) return;

    if (note === targetStep.pitch) {
      const next = seqIdx + 1;
      if (next >= lesson.practiceSequence.length) {
        setPracticalDone(true);
        showToast('Lesson completed!', 'success');
      } else {
        setSeqIdx(next);
        showToast(`Great! ${note}`, 'success');
      }
    } else {
      showToast(`Try ${targetStep.pitch}`, 'correction');
    }
  };

  const handleToggleMic = async () => {
    if (micActive) {
      if (pitchTimerRef.current) window.clearInterval(pitchTimerRef.current);
      vibexAudio.stopPitchTracking();
      setMicActive(false);
      return;
    }

    try {
      const ok = await vibexAudio.startPitchTracking();
      if (!ok) {
        showToast('Mic permission required for audio detection.', 'correction');
        return;
      }
      setMicActive(true);
      const buf = new Float32Array(2048);
      pitchTimerRef.current = window.setInterval(() => {
        vibexAudio.getAudioTimeData(buf);
        const res = vibexAudio.detectPitchYIN(buf, vibexAudio.getAudioContext().sampleRate);
        if (!res.frequency || res.clarity < 0.82) return;
        const noteInfo = vibexAudio.frequencyToNote(res.frequency);
        if (noteInfo.noteName === targetStep.pitch) {
          setSeqIdx((prev) => {
            const next = prev + 1;
            if (next >= lesson.practiceSequence.length) {
              setPracticalDone(true);
              showToast('Lesson completed!', 'success');
              return prev;
            }
            showToast(`Detected ${noteInfo.noteName}`, 'success');
            return next;
          });
        }
      }, 220);
    } catch {
      showToast('Unable to start microphone.', 'correction');
    }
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
      hideMentorAndReminder
      onBackToMap={onBackToMap}
      onPrevLesson={() => handleSelectLesson(Math.max(1, lesson.lessonNumber - 1))}
      onNextLesson={() =>
        handleSelectLesson(Math.min(PIANO_BEGINNER_LESSONS.length, lesson.lessonNumber + 1))
      }
      onCompleteLesson={() => onCompleteLesson(lessonId, 96)}
      aiFeedbackMessage={toast?.msg || null}
      aiFeedbackTone={toast?.tone || 'neutral'}
      micActive={micActive}
    >
      <div data-testid="piano-interactive-lesson" className="flex flex-col gap-5">
        {/* Simple Top Instruction: Hand + Exact Keys to Press */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-1">
          <div className="flex flex-wrap items-center gap-3">
            {/* Hand Indicator Badge */}
            <div
              data-testid="piano-hand-indicator"
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-2xl border font-black text-xs sm:text-sm tracking-wide shadow-md ${
                currentHand === 'LH'
                  ? 'bg-[#594EAD] border-[#A48BFF]/60 text-white'
                  : currentHand === 'BOTH'
                  ? 'bg-gradient-to-r from-[#594EAD] to-[#F4607B] border-white/30 text-white'
                  : 'bg-[#F4607B] border-[#FFB3C1]/50 text-white'
              }`}
            >
              {currentHand === 'BOTH' ? (
                <>
                  <Hand className="w-4 h-4 -scale-x-100" />
                  <Hand className="w-4 h-4" />
                </>
              ) : (
                <Hand className={`w-4 h-4 ${currentHand === 'LH' ? '-scale-x-100' : ''}`} />
              )}
              <span>{handLabel}</span>
            </div>

            {/* Required Keys Display */}
            <div
              data-testid="piano-required-keys"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-2xl bg-[#1D124B]/80 border border-[#A48BFF]/40"
            >
              {requiredKeys.map((k, idx) => {
                const isCurrent = !practicalDone && targetStep.pitch === k.pitch;
                return (
                  <React.Fragment key={k.pitch}>
                    {idx > 0 && <span className="text-purple-300/60 font-bold">–</span>}
                    <span
                      className={`px-2.5 py-0.5 rounded-xl text-xs sm:text-sm font-black transition-all ${
                        isCurrent
                          ? 'bg-[#0EA5E9] text-white shadow-[0_0_12px_rgba(14,165,233,0.75)]'
                          : 'bg-[#78C681]/25 text-[#A7F3D0] border border-[#78C681]/50'
                      }`}
                    >
                      {k.pitch}
                    </span>
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          {/* Compact Action Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              data-testid="piano-demo-btn"
              onClick={handleToggleDemo}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#5A9AD6] hover:opacity-95 text-white text-xs font-bold shadow cursor-pointer"
            >
              {isDemoPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isDemoPlaying ? 'Pause' : 'See It'}</span>
            </button>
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

        {/* Exact Reused Interactive Piano Keyboard from Practice */}
        <SharedPianoKeyboard
          activeKeys={activeKeys}
          highlightedKeys={highlightedKeys}
          tappedKey={tappedKey}
          onKeyTap={handleKeyTap}
          containerTestId="piano-lesson-keyboard"
        />
      </div>
    </AdventureLessonShell>
  );
};
