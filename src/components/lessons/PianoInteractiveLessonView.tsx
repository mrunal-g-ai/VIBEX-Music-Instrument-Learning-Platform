/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Interactive 10-Lesson Beginner Piano Experience (Lessons 1–10)
 *
 * Features:
 * - Reuses the exact SharedPianoKeyboard from Practice/Songs (zero duplicate keyboard)
 * - Displays LEFT HAND / RIGHT HAND / BOTH HANDS, required notes & finger numbers
 * - Lesson-focused visual helpers (2/3 black keys, octaves, 4-beat pulse, mini Treble/Bass staff, C major formula, chords)
 * - Audio-only mic pitch verification + direct key tap feedback (green correct / red incorrect)
 * - Audio-only detection (no webcam stream, video element, or computer-vision landmarks)
 * - Previous / Next navigation across Lessons 1–10 + persistent progress on real completion
 */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Hand,
  Mic,
  MicOff,
  Pause,
  Play,
} from 'lucide-react';
import {
  PIANO_BEGINNER_LESSONS,
  PIANO_NOTE_FREQ,
  PianoKeyNoteStep,
  getPianoBeginnerLesson,
} from '../../data/pianoBeginnerLessons';
import { VibexAudioEngine } from '../../services/audioEngine';
import { AdventureLessonShell } from './AdventureLessonShell';
import { PianoLessonVisualHelpers } from './PianoLessonVisualHelpers';
import { PianoKeyHighlight, SharedPianoKeyboard } from '../piano/SharedPianoKeyboard';

const vibexAudio = VibexAudioEngine.getInstance();

interface PianoInteractiveLessonViewProps {
  lessonNumber: number;
  lessonId: string;
  isAlreadyCompleted?: boolean;
  onBackToMap: () => void;
  onCompleteLesson: (
    lessonId: string,
    accuracyScore: number,
    options?: { keepLessonOpen?: boolean }
  ) => void;
  onSelectLessonNumber?: (lessonNumber: number) => void;
}

export const PianoInteractiveLessonView: React.FC<PianoInteractiveLessonViewProps> = ({
  lessonNumber,
  lessonId,
  isAlreadyCompleted = false,
  onBackToMap,
  onCompleteLesson,
  onSelectLessonNumber,
}) => {
  const lesson = useMemo(() => getPianoBeginnerLesson(lessonNumber), [lessonNumber]);

  const [variantIdx, setVariantIdx] = useState(0);
  const [seqIdx, setSeqIdx] = useState(0);
  const [practicalDone, setPracticalDone] = useState(false);
  const [micActive, setMicActive] = useState(false);
  const [isDemoPlaying, setIsDemoPlaying] = useState(false);
  const [demoNotes, setDemoNotes] = useState<string[]>([]);
  const [activeBeat, setActiveBeat] = useState(1);
  const [tappedKey, setTappedKey] = useState<string | null>(null);
  const [correctKey, setCorrectKey] = useState<string | null>(null);
  const [incorrectKey, setIncorrectKey] = useState<string | null>(null);
  const [toast, setToast] = useState<{
    msg: string;
    tone: 'success' | 'correction' | 'neutral';
  } | null>(null);

  const pitchTimerRef = useRef<number | null>(null);
  const demoTimerRef = useRef<number | null>(null);
  const beatTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const tapTimerRef = useRef<number | null>(null);
  const feedbackFlashTimerRef = useRef<number | null>(null);
  const completedFiredRef = useRef(false);

  const activeVariant = lesson.variants?.[variantIdx] || null;
  const activeSequence: PianoKeyNoteStep[] = useMemo(
    () => (activeVariant ? activeVariant.steps : lesson.practiceSequence),
    [activeVariant, lesson.practiceSequence]
  );

  const targetStep = activeSequence[seqIdx] || activeSequence[0];

  const requiredKeys = useMemo(() => {
    const seen = new Set<string>();
    const list: Array<{ pitch: string; hand: 'RH' | 'LH' | 'BOTH'; finger: number }> = [];
    for (const step of activeSequence) {
      const pitches = step.chordNotes && step.chordNotes.length > 0 ? step.chordNotes : [step.pitch];
      for (const p of pitches) {
        if (!seen.has(p)) {
          seen.add(p);
          list.push({ pitch: p, hand: step.hand, finger: step.finger });
        }
      }
    }
    return list;
  }, [activeSequence]);

  const currentHand = activeVariant?.hand || targetStep?.hand || 'RH';
  const handLabel =
    currentHand === 'LH' ? 'LEFT HAND' : currentHand === 'BOTH' ? 'BOTH HANDS' : 'RIGHT HAND';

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

  const activeKeys = useMemo(() => {
    const map = new Map<string, PianoKeyHighlight>();
    const targetList =
      demoNotes.length > 0
        ? demoNotes
        : !practicalDone && targetStep
        ? targetStep.chordNotes && targetStep.chordNotes.length > 0
          ? targetStep.chordNotes
          : [targetStep.pitch]
        : [];

    targetList.forEach((p, i) => {
      const matchStep = activeSequence.find((s) => s.pitch === p) || targetStep;
      const fingerForNote =
        lesson.lessonNumber === 9 && targetStep.chordNotes
          ? matchStep.hand === 'LH'
            ? [5, 3, 2][i] ?? matchStep.finger
            : [1, 3, 5][i] ?? matchStep.finger
          : matchStep.finger;

      map.set(p, {
        rhFinger:
          matchStep.hand === 'RH' || (matchStep.hand === 'BOTH' && !p.endsWith('3'))
            ? fingerForNote
            : undefined,
        lhFinger:
          matchStep.hand === 'LH' || (matchStep.hand === 'BOTH' && p.endsWith('3'))
            ? fingerForNote
            : undefined,
      });
    });
    return map;
  }, [demoNotes, practicalDone, targetStep, activeSequence, lesson.lessonNumber]);

  useEffect(() => {
    setVariantIdx(0);
    setSeqIdx(0);
    setPracticalDone(false);
    setIsDemoPlaying(false);
    setDemoNotes([]);
    setActiveBeat(1);
    setTappedKey(null);
    setCorrectKey(null);
    setIncorrectKey(null);
    setToast(null);
    completedFiredRef.current = false;
    if (demoTimerRef.current) window.clearTimeout(demoTimerRef.current);
    if (beatTimerRef.current) window.clearInterval(beatTimerRef.current);
  }, [lessonNumber]);

  // Pulse indicator for Lesson 4 (The Steady Beat)
  useEffect(() => {
    if (lesson.visualFocus !== 'note_values' || (!isDemoPlaying && !micActive)) {
      return;
    }
    beatTimerRef.current = window.setInterval(() => {
      setActiveBeat((b) => (b >= 4 ? 1 : b + 1));
    }, 520);
    return () => {
      if (beatTimerRef.current) window.clearInterval(beatTimerRef.current);
    };
  }, [lesson.visualFocus, isDemoPlaying, micActive]);

  useEffect(() => {
    if (!practicalDone || completedFiredRef.current) return;
    completedFiredRef.current = true;
    onCompleteLesson(lessonId, 96, { keepLessonOpen: true });
  }, [practicalDone, lessonId, onCompleteLesson]);

  useEffect(() => {
    return () => {
      if (pitchTimerRef.current) window.clearInterval(pitchTimerRef.current);
      if (demoTimerRef.current) window.clearTimeout(demoTimerRef.current);
      if (beatTimerRef.current) window.clearInterval(beatTimerRef.current);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      if (tapTimerRef.current) window.clearTimeout(tapTimerRef.current);
      if (feedbackFlashTimerRef.current) window.clearTimeout(feedbackFlashTimerRef.current);
      vibexAudio.stopPitchTracking();
    };
  }, []);

  const showToast = (msg: string, tone: 'success' | 'correction' | 'neutral') => {
    setToast({ msg, tone });
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2400);
  };

  const flashKeyFeedback = (kind: 'correct' | 'incorrect', note: string) => {
    if (feedbackFlashTimerRef.current) window.clearTimeout(feedbackFlashTimerRef.current);
    if (kind === 'correct') {
      setIncorrectKey(null);
      setCorrectKey(note);
    } else {
      setCorrectKey(null);
      setIncorrectKey(note);
    }
    feedbackFlashTimerRef.current = window.setTimeout(() => {
      setCorrectKey(null);
      setIncorrectKey(null);
    }, 450);
  };

  const handleToggleDemo = () => {
    if (isDemoPlaying) {
      if (demoTimerRef.current) window.clearTimeout(demoTimerRef.current);
      setIsDemoPlaying(false);
      setDemoNotes([]);
      return;
    }
    setIsDemoPlaying(true);
    let idx = 0;
    const playNext = () => {
      if (idx >= activeSequence.length) {
        setIsDemoPlaying(false);
        setDemoNotes([]);
        return;
      }
      const st = activeSequence[idx];
      const pitches = st.chordNotes && st.chordNotes.length > 0 ? st.chordNotes : [st.pitch];
      setDemoNotes(pitches);
      for (const p of pitches) {
        const info = PIANO_NOTE_FREQ[p];
        vibexAudio.playInstrumentNote(
          'keyboard',
          info ? info.freq : st.freq,
          Math.max(380, st.beats * 480),
          0.7
        );
      }
      idx += 1;
      demoTimerRef.current = window.setTimeout(playNext, Math.max(460, st.beats * 540));
    };
    playNext();
  };

  const advanceOnMatch = (note: string) => {
    flashKeyFeedback('correct', note);
    const next = seqIdx + 1;
    if (next >= activeSequence.length) {
      setPracticalDone(true);
      showToast('Great job!', 'success');
    } else {
      setSeqIdx(next);
      showToast(next === 1 ? 'Correct! Play the next key.' : 'Great job!', 'success');
    }
  };

  const handleKeyTap = (note: string) => {
    const info = PIANO_NOTE_FREQ[note];
    vibexAudio.playInstrumentNote(
      'keyboard',
      info ? info.freq : 261.63,
      650,
      info ? 0.8 : 0.65
    );

    setTappedKey(note);
    if (tapTimerRef.current) window.clearTimeout(tapTimerRef.current);
    tapTimerRef.current = window.setTimeout(() => setTappedKey(null), 260);

    if (practicalDone) return;

    if (note === targetStep.pitch) {
      advanceOnMatch(note);
    } else if (
      currentHand === 'RH' &&
      note.endsWith('3') &&
      note.replace('3', '4') === targetStep.pitch
    ) {
      flashKeyFeedback('incorrect', note);
      showToast('Use your right hand.', 'correction');
    } else {
      flashKeyFeedback('incorrect', note);
      showToast('Try that note again.', 'correction');
    }
  };

  // Strictly audio-only microphone pitch verification (zero webcam stream or video capture)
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
        showToast('Microphone unavailable for audio detection.', 'correction');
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
          flashKeyFeedback('correct', noteInfo.noteName);
          setSeqIdx((prev) => {
            const next = prev + 1;
            if (next >= activeSequence.length) {
              setPracticalDone(true);
              showToast('Great job!', 'success');
              return prev;
            }
            showToast('Correct! Play the next key.', 'success');
            return next;
          });
        } else if (res.clarity > 0.88) {
          flashKeyFeedback('incorrect', noteInfo.noteName);
          showToast('Try that note again.', 'correction');
        }
      }, 220);
    } catch {
      showToast('Unable to start audio microphone.', 'correction');
    }
  };

  return (
    <AdventureLessonShell
      instrument="keyboard"
      lessonNumber={lesson.lessonNumber}
      totalLessons={PIANO_BEGINNER_LESSONS.length}
      lessonTitle={lesson.title}
      lessonIntro={lesson.shortInstruction}
      xpReward={lesson.xpReward}
      onBackToMap={onBackToMap}
      aiFeedbackMessage={toast?.msg || null}
      aiFeedbackTone={toast?.tone || 'neutral'}
      micActive={micActive}
    >
      <div data-testid="piano-interactive-lesson" className="flex flex-col gap-3.5">
        {/* Top Vibe Guide & Hand / Keys Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 px-1">
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Vibe Piano Mentor Portrait */}
            <img
              src="/assets/characters/vibe-portrait.png"
              alt="Vibe Piano Mentor"
              data-testid="piano-vibe-mentor"
              className="w-10 h-10 rounded-full object-cover border-2 border-[#F6D781] shadow-[0_0_12px_rgba(246,215,129,0.5)] bg-[#1D124B]"
            />

            <div
              data-testid="piano-hand-indicator"
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-2xl border font-black text-xs sm:text-sm tracking-wide shadow-md ${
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

            <div
              data-testid="piano-required-keys"
              className="inline-flex flex-wrap items-center gap-1 px-3 py-1 rounded-2xl bg-[#1D124B]/80 border border-[#A48BFF]/40"
            >
              {requiredKeys.map((k, idx) => {
                const isCurrent = !practicalDone && targetStep.pitch === k.pitch;
                return (
                  <React.Fragment key={k.pitch}>
                    {idx > 0 && <span className="text-purple-300/60 font-bold">–</span>}
                    <span
                      className={`px-2 py-0.5 rounded-xl text-xs font-black transition-all ${
                        isCurrent
                          ? 'bg-[#0EA5E9] text-white shadow-[0_0_12px_rgba(14,165,233,0.75)]'
                          : 'bg-[#78C681]/25 text-[#A7F3D0] border border-[#78C681]/50'
                      }`}
                    >
                      {k.pitch} ({k.finger})
                    </span>
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              data-testid="piano-demo-btn"
              onClick={handleToggleDemo}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-gradient-to-b from-[#38BDF8] to-[#0284C7] text-white text-xs sm:text-sm font-extrabold shadow-md cursor-pointer"
            >
              {isDemoPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{isDemoPlaying ? 'Listening...' : 'Listen'}</span>
            </button>
            <button
              type="button"
              data-testid="piano-mic-btn"
              onClick={handleToggleMic}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-black shadow-md cursor-pointer ${
                micActive
                  ? 'bg-[#78C681] text-white'
                  : 'bg-gradient-to-b from-[#FF758F] to-[#E64866] text-white'
              }`}
            >
              {micActive ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              <span>{micActive ? 'Stop Practice' : 'Start Practice'}</span>
            </button>
          </div>
        </div>

        {/* Practice Mode Variants (e.g. RH/LH, Mary Had a Little Lamb, Chords, Twinkle/Ode) */}
        {lesson.variants && lesson.variants.length > 0 && (
          <div
            data-testid="piano-variant-switcher"
            className="flex flex-wrap items-center justify-center gap-1.5"
          >
            {lesson.variants.map((v, idx) => (
              <button
                key={v.id}
                type="button"
                onClick={() => {
                  setVariantIdx(idx);
                  setSeqIdx(0);
                  setPracticalDone(false);
                }}
                className={`px-3 py-1 rounded-full text-xs font-extrabold border cursor-pointer transition-colors ${
                  variantIdx === idx
                    ? 'bg-[#F6D781] text-[#1E104E] border-white shadow-sm'
                    : 'bg-white/10 text-purple-100 border-white/20 hover:bg-white/20'
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
        )}

        {/* Focused Lesson Visual Demonstration (Never a bloated text panel) */}
        <PianoLessonVisualHelpers
          lesson={lesson}
          activePitch={targetStep?.pitch || null}
          activeBeat={activeBeat}
          activeHand={currentHand}
        />

        {/* Crossing / Step Hint or Completion Banner */}
        {(practicalDone || isAlreadyCompleted) && (
          <div
            data-testid="piano-lesson-completed-banner"
            className="mx-auto inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#78C681] border border-white text-white text-xs font-black shadow-md"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>
              {practicalDone
                ? `Completed! Goal met: ${lesson.mainObjective}`
                : `Completed · Revisit or advance to next lesson`}
            </span>
          </div>
        )}
        {!practicalDone && targetStep?.crossingCue && (
          <div className="text-center text-xs font-black text-[#F6D781]">
            Tip: {targetStep.crossingCue}
          </div>
        )}

        {/* Exact Reused Interactive Piano Keyboard from Practice */}
        <SharedPianoKeyboard
          activeKeys={activeKeys}
          highlightedKeys={highlightedKeys}
          tappedKey={tappedKey}
          correctKey={correctKey}
          incorrectKey={incorrectKey}
          onKeyTap={handleKeyTap}
          containerTestId="piano-lesson-keyboard"
        />

        {/* Previous / Next Navigation + Compact Weekly Guidance */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <button
            type="button"
            data-testid="piano-prev-lesson-btn"
            disabled={lesson.lessonNumber <= 1 || !onSelectLessonNumber}
            onClick={() => onSelectLessonNumber?.(lesson.lessonNumber - 1)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-2xl text-xs font-black border transition-all ${
              lesson.lessonNumber <= 1 || !onSelectLessonNumber
                ? 'bg-white/5 text-white/35 border-white/10 cursor-not-allowed'
                : 'bg-white/15 hover:bg-white/25 text-white border-white/25 cursor-pointer'
            }`}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Previous</span>
          </button>

          <span className="text-[11px] font-bold text-purple-200/90 text-center">
            {lesson.weeklyGuidance}
          </span>

          <button
            type="button"
            data-testid="piano-next-lesson-btn"
            disabled={lesson.lessonNumber >= PIANO_BEGINNER_LESSONS.length || !onSelectLessonNumber}
            onClick={() => onSelectLessonNumber?.(lesson.lessonNumber + 1)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-2xl text-xs font-black border transition-all ${
              lesson.lessonNumber >= PIANO_BEGINNER_LESSONS.length || !onSelectLessonNumber
                ? 'bg-white/5 text-white/35 border-white/10 cursor-not-allowed'
                : 'bg-gradient-to-r from-[#F6D781] to-[#F4607B] text-[#1E104E] border-white cursor-pointer shadow-md hover:brightness-105'
            }`}
          >
            <span>Next</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </AdventureLessonShell>
  );
};
