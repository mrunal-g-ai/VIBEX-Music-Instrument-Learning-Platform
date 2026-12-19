/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Simplified Interactive Acoustic Piano Lesson Experience (All 100 Lessons)
 *
 * Minimal 6-element design:
 * 1. Previous button
 * 2. Lesson title & short explanation
 * 3. Synchronised musical notation staff
 * 4. Colourful pastel SharedPianoKeyboard
 * 5. Single circular Play / Pause control
 * 6. Next button
 *
 * Preserves all 100 lessons' curriculum data, real acoustic audio playback,
 * key interaction & completion tracking, and zero camera usage.
 */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import {
  PIANO_BEGINNER_LESSONS,
  PIANO_NOTE_FREQ,
  PianoKeyNoteStep,
  getPianoBeginnerLesson,
} from '../../data/pianoBeginnerLessons';
import { resolveStepNotes } from '../../data/pianoFingering';
import { VibexAudioEngine } from '../../services/audioEngine';
import { AdventureLessonShell } from './AdventureLessonShell';
import { PianoLessonVisualHelpers } from './PianoLessonVisualHelpers';
import { PianoKeyHighlight, SharedPianoKeyboard } from '../piano/SharedPianoKeyboard';

const vibexAudio = VibexAudioEngine.getInstance();
const MASTERY_STORAGE_KEY = 'vibex_piano_mastery_awarded';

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
  onBackToMap,
  onCompleteLesson,
  onSelectLessonNumber,
}) => {
  const lesson = useMemo(() => getPianoBeginnerLesson(lessonNumber), [lessonNumber]);

  const [seqIdx, setSeqIdx] = useState(0);
  const [practicalDone, setPracticalDone] = useState(false);
  const [isDemoPlaying, setIsDemoPlaying] = useState(false);
  const [demoStep, setDemoStep] = useState<PianoKeyNoteStep | null>(null);
  const [demoIdx, setDemoIdx] = useState<number | null>(null);
  const [tappedKey, setTappedKey] = useState<string | null>(null);
  const [correctKey, setCorrectKey] = useState<string | null>(null);
  const [incorrectKey, setIncorrectKey] = useState<string | null>(null);

  const demoTimerRef = useRef<number | null>(null);
  const tapTimerRef = useRef<number | null>(null);
  const feedbackFlashTimerRef = useRef<number | null>(null);
  const completedFiredRef = useRef(false);

  const activeSequence: PianoKeyNoteStep[] = lesson.practiceSequence;
  const targetStep = activeSequence[seqIdx] || activeSequence[0];
  const currentHand = targetStep?.hand || 'RH';

  const requiredKeys = useMemo(() => {
    const seen = new Set<string>();
    const list: Array<{ pitch: string; hand: 'RH' | 'LH'; finger: number }> = [];
    for (const step of activeSequence) {
      const resolved = resolveStepNotes(step);
      resolved.forEach((entry) => {
        const keyId = `${entry.pitch}:${entry.hand}`;
        if (!seen.has(keyId)) {
          seen.add(keyId);
          list.push({
            pitch: entry.pitch,
            hand: entry.hand,
            finger: entry.finger,
          });
        }
      });
    }
    return list;
  }, [activeSequence]);

  const targetResolvedNotes = useMemo(() => {
    if (practicalDone || !targetStep) return [];
    return resolveStepNotes(targetStep);
  }, [practicalDone, targetStep]);

  const targetKeyLookup = useMemo(() => {
    const map = new Map<string, { hand: 'RH' | 'LH'; finger: number }>();
    for (const entry of targetResolvedNotes) {
      map.set(`${entry.pitch}:${entry.hand}`, { hand: entry.hand, finger: entry.finger });
    }
    return map;
  }, [targetResolvedNotes]);

  const highlightedKeys = useMemo(() => {
    const map = new Map<string, PianoKeyHighlight>();
    for (const item of requiredKeys) {
      const prev = map.get(item.pitch) ?? {};
      const activeOverride = targetKeyLookup.get(`${item.pitch}:${item.hand}`);
      const finger = activeOverride?.finger ?? item.finger;
      map.set(item.pitch, {
        rhFinger: item.hand === 'RH' ? finger : prev.rhFinger,
        lhFinger: item.hand === 'LH' ? finger : prev.lhFinger,
      });
    }
    return map;
  }, [requiredKeys, targetKeyLookup]);

  const completedKeys = useMemo(() => {
    const set = new Set<string>();
    const limit = practicalDone ? activeSequence.length : seqIdx;
    for (let i = 0; i < limit; i++) {
      const st = activeSequence[i];
      if (!st) continue;
      if (st.chordNotes && st.chordNotes.length > 0) {
        st.chordNotes.forEach((p) => set.add(p));
      } else {
        set.add(st.pitch);
      }
    }
    return set;
  }, [activeSequence, practicalDone, seqIdx]);

  const activeKeys = useMemo(() => {
    const map = new Map<string, PianoKeyHighlight>();
    const activeSourceStep = demoStep ?? (!practicalDone && targetStep ? targetStep : null);
    if (!activeSourceStep) return map;

    const resolved = resolveStepNotes(activeSourceStep);
    for (const entry of resolved) {
      const prev = map.get(entry.pitch) ?? {};
      map.set(entry.pitch, {
        rhFinger: entry.hand === 'RH' ? entry.finger : prev.rhFinger,
        lhFinger: entry.hand === 'LH' ? entry.finger : prev.lhFinger,
      });
    }
    return map;
  }, [demoStep, practicalDone, targetStep]);

  useEffect(() => {
    setSeqIdx(0);
    setPracticalDone(false);
    setIsDemoPlaying(false);
    setDemoStep(null);
    setDemoIdx(null);
    setTappedKey(null);
    setCorrectKey(null);
    setIncorrectKey(null);
    completedFiredRef.current = false;
    if (demoTimerRef.current) window.clearTimeout(demoTimerRef.current);
  }, [lessonNumber]);

  useEffect(() => {
    if (!practicalDone || completedFiredRef.current) return;
    completedFiredRef.current = true;
    if (lesson.lessonNumber === 100) {
      try {
        window.localStorage.setItem(MASTERY_STORAGE_KEY, 'true');
      } catch {
        // ignore storage errors
      }
    }
    onCompleteLesson(lessonId, 96, { keepLessonOpen: true });
  }, [practicalDone, lesson.lessonNumber, lessonId, onCompleteLesson]);

  useEffect(() => {
    return () => {
      if (demoTimerRef.current) window.clearTimeout(demoTimerRef.current);
      if (tapTimerRef.current) window.clearTimeout(tapTimerRef.current);
      if (feedbackFlashTimerRef.current) window.clearTimeout(feedbackFlashTimerRef.current);
    };
  }, []);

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
    }, 420);
  };

  const handleTogglePlayPause = () => {
    if (isDemoPlaying) {
      if (demoTimerRef.current) window.clearTimeout(demoTimerRef.current);
      setIsDemoPlaying(false);
      setDemoStep(null);
      setDemoIdx(null);
      return;
    }

    setIsDemoPlaying(true);
    let idx = 0;
    const playNext = () => {
      if (idx >= activeSequence.length) {
        setIsDemoPlaying(false);
        setDemoStep(null);
        setDemoIdx(null);
        return;
      }
      const st = activeSequence[idx];
      const pitches = st.chordNotes && st.chordNotes.length > 0 ? st.chordNotes : [st.pitch];
      setDemoStep(st);
      setDemoIdx(idx);
      const dur = Math.max(380, st.beats * 440);
      const vel = typeof st.velocity === 'number' ? st.velocity : 0.78;
      for (const p of pitches) {
        const info = PIANO_NOTE_FREQ[p];
        vibexAudio.playInstrumentNote('keyboard', info ? info.freq : st.freq, dur, vel);
      }
      idx += 1;
      demoTimerRef.current = window.setTimeout(playNext, Math.max(460, st.beats * 480));
    };
    playNext();
  };

  const handleKeyTap = (note: string) => {
    const info = PIANO_NOTE_FREQ[note];
    const vel = typeof targetStep?.velocity === 'number' ? targetStep.velocity : 0.78;
    vibexAudio.playInstrumentNote('keyboard', info ? info.freq : 261.63, 620, vel);

    setTappedKey(note);
    if (tapTimerRef.current) window.clearTimeout(tapTimerRef.current);
    tapTimerRef.current = window.setTimeout(() => setTappedKey(null), 240);

    if (practicalDone) {
      // Allow replaying the exercise from the start on tap after completion
      setPracticalDone(false);
      setSeqIdx(0);
      completedFiredRef.current = false;
      return;
    }

    const acceptedPitches =
      targetStep.chordNotes && targetStep.chordNotes.length > 0
        ? targetStep.chordNotes
        : [targetStep.pitch];

    if (note === targetStep.pitch || acceptedPitches.includes(note)) {
      flashKeyFeedback('correct', note);
      const next = seqIdx + 1;
      if (next >= activeSequence.length) {
        setPracticalDone(true);
      } else {
        setSeqIdx(next);
      }
    } else {
      flashKeyFeedback('incorrect', note);
    }
  };

  const activeVisualPitch = demoStep?.pitch || targetStep?.pitch || null;
  const activeVisualDisplayPitch = demoStep?.displayPitch || targetStep?.displayPitch || null;
  const activeVisualIdx = demoIdx !== null ? demoIdx : seqIdx;

  return (
    <AdventureLessonShell
      instrument="keyboard"
      lessonNumber={lesson.lessonNumber}
      totalLessons={PIANO_BEGINNER_LESSONS.length}
      lessonTitle={lesson.title}
      lessonIntro={lesson.shortInstruction}
      xpReward={lesson.xpReward}
      onBackToMap={onBackToMap}
      onPrevLesson={
        onSelectLessonNumber && lesson.lessonNumber > 1
          ? () => onSelectLessonNumber(lesson.lessonNumber - 1)
          : undefined
      }
      onNextLesson={
        onSelectLessonNumber && lesson.lessonNumber < PIANO_BEGINNER_LESSONS.length
          ? () => onSelectLessonNumber(lesson.lessonNumber + 1)
          : undefined
      }
      canPrev={lesson.lessonNumber > 1}
      canNext={lesson.lessonNumber < PIANO_BEGINNER_LESSONS.length}
      aiFeedbackMessage={null}
      aiFeedbackTone="neutral"
      micActive={false}
    >
      <div
        data-testid="piano-interactive-lesson"
        className="w-full min-w-0 max-w-full flex flex-col items-center gap-6 sm:gap-7"
      >
        {/* 1. Synchronised Musical Notation Staff */}
        <PianoLessonVisualHelpers
          lesson={lesson}
          activePitch={activeVisualPitch}
          activeDisplayPitch={activeVisualDisplayPitch}
          activeSequence={activeSequence}
          activeStepIndex={activeVisualIdx}
          activeHand={currentHand}
          practicalDone={practicalDone}
        />

        {/* 2. Large Colourful Pastel Interactive Piano Keyboard */}
        <SharedPianoKeyboard
          activeKeys={activeKeys}
          highlightedKeys={highlightedKeys}
          completedKeys={completedKeys}
          tappedKey={tappedKey}
          correctKey={correctKey}
          incorrectKey={incorrectKey}
          onKeyTap={handleKeyTap}
          containerTestId="piano-lesson-keyboard"
        />

        {/* 3. Single Circular Play / Pause Control */}
        <button
          type="button"
          data-testid="piano-play-pause-btn"
          aria-label={isDemoPlaying ? 'Pause demonstration' : 'Play demonstration'}
          onClick={handleTogglePlayPause}
          className="w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center text-white shadow-[0_10px_28px_rgba(124,58,237,0.45)] hover:scale-105 active:scale-95 transition-transform cursor-pointer"
          style={{ background: 'linear-gradient(135deg, #A382F9 0%, #7C3AED 100%)' }}
        >
          {isDemoPlaying ? (
            <Pause className="w-6 h-6 sm:w-7 sm:h-7 fill-white" />
          ) : (
            <Play className="w-6 h-6 sm:w-7 sm:h-7 fill-white ml-0.5" />
          )}
        </button>
      </div>
    </AdventureLessonShell>
  );
};
