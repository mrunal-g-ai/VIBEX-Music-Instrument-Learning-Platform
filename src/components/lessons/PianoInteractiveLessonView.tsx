/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Interactive Acoustic Piano Experience (Lessons 1–90)
 *
 * Features:
 * - Reuses the exact SharedPianoKeyboard from Practice/Songs (zero duplicate keyboard)
 * - Displays active hand (LEFT HAND / RIGHT HAND / BOTH HANDS), required notes & finger numbers
 * - Authentic natural acoustic piano sound only (zero electronic voices/arranger controls)
 * - Audio-only mic pitch verification + direct key tap feedback (green correct / red incorrect)
 * - Audio-only detection (no webcam stream, video element, or computer-vision landmarks)
 * - Previous / Next navigation across Lessons 1–90 + persistent progress saving
 */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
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

function fingerListForCount(count: number, hand: 'RH' | 'LH', lessonNumber: number): number[] {
  if (count === 5) return hand === 'LH' ? [5, 4, 3, 2, 1] : [1, 2, 3, 4, 5];
  if (count === 4) return hand === 'LH' ? [5, 3, 2, 1] : [1, 2, 3, 5];
  if (count === 3) return hand === 'LH' ? (lessonNumber === 9 ? [5, 3, 2] : [5, 3, 1]) : [1, 3, 5];
  if (count === 2) return hand === 'LH' ? [5, 1] : [1, 5];
  return [hand === 'LH' ? 5 : 1];
}

function getChordFingers(
  pitches: string[],
  hand: 'RH' | 'LH' | 'BOTH',
  fallbackFinger: number,
  lessonNumber: number
): number[] {
  if (pitches.length <= 1) return [fallbackFinger];
  if (hand === 'BOTH') {
    const lhIdx = pitches.reduce<number[]>((acc, p, i) => (p.endsWith('3') ? [...acc, i] : acc), []);
    const rhIdx = pitches.reduce<number[]>((acc, p, i) => (!p.endsWith('3') ? [...acc, i] : acc), []);
    const lhFingers = fingerListForCount(lhIdx.length, 'LH', lessonNumber);
    const rhFingers = fingerListForCount(rhIdx.length, 'RH', lessonNumber);
    const result = new Array<number>(pitches.length).fill(fallbackFinger);
    lhIdx.forEach((pos, idx) => {
      result[pos] = lhFingers[idx] ?? fallbackFinger;
    });
    rhIdx.forEach((pos, idx) => {
      result[pos] = rhFingers[idx] ?? fallbackFinger;
    });
    return result;
  }
  const list = fingerListForCount(pitches.length, hand, lessonNumber);
  return pitches.map((_, idx) => list[idx] ?? fallbackFinger);
}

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

  const [variantIdx, setVariantIdx] = useState(0);
  const [seqIdx, setSeqIdx] = useState(0);
  const [practicalDone, setPracticalDone] = useState(false);
  const [micActive, setMicActive] = useState(false);
  const [isDemoPlaying, setIsDemoPlaying] = useState(false);
  const [demoNotes, setDemoNotes] = useState<string[]>([]);
  const [activeBeat, setActiveBeat] = useState(1);
  const [dynamicLevel, setDynamicLevel] = useState<'soft' | 'loud'>('soft');
  const [metronomeOn, setMetronomeOn] = useState(false);
  const [pedalDown, setPedalDown] = useState(false);
  const [improvCount, setImprovCount] = useState(0);
  const [isRecordingTake, setIsRecordingTake] = useState(false);
  const [recordedTakes, setRecordedTakes] = useState<Array<{ id: number; url: string; label: string }>>([]);
  const [preferredTakeId, setPreferredTakeId] = useState<number | null>(null);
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
  const uncertainToastAtRef = useRef<number>(0);
  const completedFiredRef = useRef(false);

  const activeVariant = lesson.variants?.[variantIdx] || null;
  const activeSequence: PianoKeyNoteStep[] = useMemo(
    () => (activeVariant ? activeVariant.steps : lesson.practiceSequence),
    [activeVariant, lesson.practiceSequence]
  );

  const targetStep = activeSequence[seqIdx] || activeSequence[0];

  const requiredKeys = useMemo(() => {
    const seen = new Set<string>();
    const list: Array<{ pitch: string; displayPitch: string; hand: 'RH' | 'LH' | 'BOTH'; finger: number }> = [];
    for (const step of activeSequence) {
      const pitches = step.chordNotes && step.chordNotes.length > 0 ? step.chordNotes : [step.pitch];
      const fingers = getChordFingers(pitches, step.hand, step.finger, lesson.lessonNumber);
      pitches.forEach((p, idx) => {
        if (!seen.has(p)) {
          seen.add(p);
          const preferFlat =
            Boolean(step.displayPitch?.includes('♭')) ||
            Boolean(activeVariant?.label.includes('♭')) ||
            Boolean(step.label?.includes('dim'));
          const displayPitch =
            pitches.length === 1 && step.displayPitch
              ? step.displayPitch
              : preferFlat
              ? p.replace('A#', 'B♭').replace('D#', 'E♭').replace('G#', 'A♭').replace('#', '♯')
              : p.replace('#', '♯');
          const keyHand: 'RH' | 'LH' =
            step.hand === 'BOTH' ? (p.endsWith('3') ? 'LH' : 'RH') : step.hand;
          list.push({ pitch: p, displayPitch, hand: keyHand, finger: fingers[idx] ?? step.finger });
        }
      });
    }
    return list;
  }, [activeSequence, activeVariant?.label, lesson.lessonNumber]);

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

    const targetFingers = targetStep
      ? getChordFingers(targetList, targetStep.hand, targetStep.finger, lesson.lessonNumber)
      : [];

    targetList.forEach((p, i) => {
      const matchStep = activeSequence.find((s) => s.pitch === p) || targetStep;
      const fingerForNote = targetFingers[i] ?? matchStep.finger;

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
    setDynamicLevel('soft');
    setMetronomeOn(false);
    setPedalDown(false);
    setImprovCount(0);
    setIsRecordingTake(false);
    setPreferredTakeId(null);
    setRecordedTakes((prev) => {
      prev.forEach((t) => URL.revokeObjectURL(t.url));
      return [];
    });
    setTappedKey(null);
    setCorrectKey(null);
    setIncorrectKey(null);
    setToast(null);
    completedFiredRef.current = false;
    vibexAudio.stopMetronome();
    if (demoTimerRef.current) window.clearTimeout(demoTimerRef.current);
    if (beatTimerRef.current) window.clearInterval(beatTimerRef.current);
  }, [lessonNumber]);

  // Pulse indicator for Lesson 4 (Note Values)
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

  // Simple acoustic metronome tick when enabled in rhythm/downbeat lessons
  useEffect(() => {
    if (!metronomeOn) {
      vibexAudio.stopMetronome();
      return;
    }
    const tempo = lesson.defaultBpm ?? 72;
    vibexAudio.startMetronome(tempo, 'quarter', 'woodblock', (beatIdx) => {
      setActiveBeat((beatIdx % 4) + 1);
    });
    return () => {
      vibexAudio.stopMetronome();
    };
  }, [metronomeOn, lesson.defaultBpm]);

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
      vibexAudio.stopMetronome();
      vibexAudio.stopPitchTracking();
      void vibexAudio.stopSessionRecording();
    };
  }, []);

  const showToast = (msg: string, tone: 'success' | 'correction' | 'neutral') => {
    setToast({ msg, tone });
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2200);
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

  const getPlaybackVelocity = (stepOverride?: PianoKeyNoteStep): number => {
    if (typeof stepOverride?.velocity === 'number') {
      return stepOverride.velocity;
    }
    if (lesson.hasDynamicsToggle) {
      return dynamicLevel === 'soft' ? 0.28 : 0.92;
    }
    return 0.78;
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
      const isStaccato =
        activeVariant?.id === 'l13_staccato' ||
        activeVariant?.id === 'l59_rh_staccato' ||
        activeVariant?.id === 'l85_baroque' ||
        lesson.visualFocus === 'funk_rb_piano';
      const dur = isStaccato ? 180 : pedalDown ? Math.max(1100, st.beats * 750) : Math.max(380, st.beats * 440);
      for (const p of pitches) {
        const info = PIANO_NOTE_FREQ[p];
        vibexAudio.playInstrumentNote(
          'keyboard',
          info ? info.freq : st.freq,
          dur,
          getPlaybackVelocity(st)
        );
      }
      idx += 1;
      demoTimerRef.current = window.setTimeout(playNext, Math.max(460, st.beats * 480));
    };
    playNext();
  };

  const advanceOnMatch = (note: string) => {
    flashKeyFeedback('correct', note);
    const next = seqIdx + 1;
    if (next >= activeSequence.length) {
      setPracticalDone(true);
      showToast('Great playing!', 'success');
    } else {
      setSeqIdx(next);
      showToast(next === 1 ? 'Correct! Play the next key.' : 'Great playing!', 'success');
    }
  };

  const handleKeyTap = (note: string) => {
    const info = PIANO_NOTE_FREQ[note];
    const isStaccato =
      activeVariant?.id === 'l13_staccato' ||
      activeVariant?.id === 'l59_rh_staccato' ||
      activeVariant?.id === 'l85_baroque' ||
      lesson.visualFocus === 'funk_rb_piano';
    const dur = isStaccato ? 190 : pedalDown ? 1700 : 650;
    vibexAudio.playInstrumentNote(
      'keyboard',
      info ? info.freq : 261.63,
      dur,
      getPlaybackVelocity(targetStep)
    );

    setTappedKey(note);
    if (tapTimerRef.current) window.clearTimeout(tapTimerRef.current);
    tapTimerRef.current = window.setTimeout(() => setTappedKey(null), 260);

    if (practicalDone) return;

    if (activeVariant?.freePentatonic || (activeVariant?.freeNotes && activeVariant.freeNotes.length > 0)) {
      const allowedSet = new Set(
        activeVariant.freeNotes && activeVariant.freeNotes.length > 0
          ? activeVariant.freeNotes
          : ['C4', 'D4', 'E4', 'G4', 'A4']
      );
      const targetTaps = activeVariant.requiredTapCount ?? 8;
      if (allowedSet.has(note)) {
        flashKeyFeedback('correct', note);
        const nextCount = improvCount + 1;
        setImprovCount(nextCount);
        if (nextCount >= targetTaps) {
          setPracticalDone(true);
          showToast('Great playing!', 'success');
        } else {
          showToast(`Nice! (${nextCount}/${targetTaps} notes)`, 'success');
        }
      } else {
        flashKeyFeedback('incorrect', note);
        showToast('Try a note inside the scale.', 'correction');
      }
      return;
    }

    const acceptedPitches =
      targetStep.chordNotes && targetStep.chordNotes.length > 0
        ? targetStep.chordNotes
        : [targetStep.pitch];

    if (note === targetStep.pitch || acceptedPitches.includes(note)) {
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
      showToast('Try again', 'correction');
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
        if (!res.frequency || res.clarity < 0.55) return;
        if (res.clarity < 0.82) {
          const now = Date.now();
          if (now - uncertainToastAtRef.current > 1800) {
            uncertainToastAtRef.current = now;
            showToast('Listening clearly — play one note cleanly.', 'neutral');
          }
          return;
        }
        const noteInfo = vibexAudio.frequencyToNote(res.frequency);
        if (activeVariant?.freeNotes && activeVariant.freeNotes.length > 0) {
          const allowed = new Set(activeVariant.freeNotes);
          if (allowed.has(noteInfo.noteName)) {
            flashKeyFeedback('correct', noteInfo.noteName);
            const targetTaps = activeVariant.requiredTapCount ?? 8;
            setImprovCount((prev) => {
              const next = prev + 1;
              if (next >= targetTaps) {
                setPracticalDone(true);
                showToast('Great playing!', 'success');
              } else {
                showToast(`Nice! (${next}/${targetTaps} notes)`, 'success');
              }
              return next;
            });
          } else if (res.clarity > 0.88) {
            flashKeyFeedback('incorrect', noteInfo.noteName);
            showToast('Try a note inside the scale.', 'correction');
          }
          return;
        }
        const expectedNotes =
          targetStep.chordNotes && targetStep.chordNotes.length > 0
            ? targetStep.chordNotes
            : [targetStep.pitch];
        if (noteInfo.noteName === targetStep.pitch || expectedNotes.includes(noteInfo.noteName)) {
          flashKeyFeedback('correct', noteInfo.noteName);
          setSeqIdx((prev) => {
            const next = prev + 1;
            if (next >= activeSequence.length) {
              setPracticalDone(true);
              showToast('Great playing!', 'success');
              return prev;
            }
            showToast('Correct! Play the next key.', 'success');
            return next;
          });
        } else if (res.clarity > 0.88) {
          flashKeyFeedback('incorrect', noteInfo.noteName);
          showToast('Try again', 'correction');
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
      <div data-testid="piano-interactive-lesson" className="w-full min-w-0 max-w-full flex flex-col gap-3.5">
        {/* Top Vibe Guide, Active Hand, Required Notes + Finger Numbers, Listen & Start Practice */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 px-1">
          <div className="flex flex-wrap items-center gap-2.5">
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
                      {k.displayPitch} ({k.finger})
                    </span>
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {lesson.hasDynamicsToggle && (
              <div className="inline-flex items-center gap-1 rounded-full bg-[#120A30] p-0.5 border border-white/15">
                <button
                  type="button"
                  data-testid="piano-dynamics-soft-btn"
                  onClick={() => {
                    setDynamicLevel('soft');
                    if (lesson.variants && lesson.variants.length >= 2) {
                      setVariantIdx(0);
                      setSeqIdx(0);
                    }
                  }}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-black cursor-pointer ${
                    dynamicLevel === 'soft' ? 'bg-[#38BDF8] text-[#082F49]' : 'text-purple-200'
                  }`}
                >
                  Soft (p)
                </button>
                <button
                  type="button"
                  data-testid="piano-dynamics-loud-btn"
                  onClick={() => {
                    setDynamicLevel('loud');
                    if (lesson.variants && lesson.variants.length >= 2) {
                      setVariantIdx(1);
                      setSeqIdx(0);
                    }
                  }}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-black cursor-pointer ${
                    dynamicLevel === 'loud' ? 'bg-[#F4607B] text-white' : 'text-purple-200'
                  }`}
                >
                  Loud (f)
                </button>
              </div>
            )}

            {lesson.hasMetronomeToggle && (
              <button
                type="button"
                data-testid="piano-metronome-btn"
                onClick={() => setMetronomeOn((m) => !m)}
                className={`px-3 py-2 rounded-2xl text-xs font-black border cursor-pointer ${
                  metronomeOn
                    ? 'bg-[#78C681] text-[#112A15] border-white'
                    : 'bg-white/10 text-purple-100 border-white/25 hover:bg-white/20'
                }`}
              >
                {metronomeOn
                  ? `Metronome On (${lesson.defaultBpm ?? 72} BPM)`
                  : `Metronome (${lesson.defaultBpm ?? 72} BPM)`}
              </button>
            )}

            {lesson.hasPedalToggle && (
              <button
                type="button"
                data-testid="piano-pedal-btn"
                onClick={() => setPedalDown((p) => !p)}
                className={`px-3 py-2 rounded-2xl text-xs font-black border cursor-pointer ${
                  pedalDown
                    ? 'bg-[#F6D781] text-[#1E104E] border-white'
                    : 'bg-white/10 text-purple-100 border-white/25 hover:bg-white/20'
                }`}
              >
                {pedalDown ? 'Sustain Pedal Down' : 'Sustain Pedal Up'}
              </button>
            )}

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
            {lesson.hasRecordingReview && (
              <button
                type="button"
                data-testid="piano-record-take-btn"
                onClick={async () => {
                  if (isRecordingTake) {
                    const url = await vibexAudio.stopSessionRecording();
                    setIsRecordingTake(false);
                    if (url) {
                      const nextId = Date.now();
                      setRecordedTakes((prev) => {
                        const trimmed = prev.length >= 3 ? prev.slice(1) : prev;
                        if (prev.length >= 3) URL.revokeObjectURL(prev[0].url);
                        const num = prev.length + 1;
                        return [...trimmed, { id: nextId, url, label: `Take ${num}` }];
                      });
                      setPreferredTakeId(nextId);
                      showToast('Take recorded — listen back & compare below.', 'success');
                    }
                    return;
                  }
                  const ok = await vibexAudio.startPitchTracking();
                  if (!ok || !vibexAudio.startSessionRecording()) {
                    showToast('Audio recording unavailable on this device.', 'correction');
                    return;
                  }
                  setIsRecordingTake(true);
                  showToast('Recording audio take...', 'neutral');
                }}
                className={`px-3 py-2 rounded-2xl text-xs font-black border cursor-pointer ${
                  isRecordingTake
                    ? 'bg-[#F4607B] text-white border-white animate-pulse'
                    : 'bg-white/10 text-purple-100 border-white/25 hover:bg-white/20'
                }`}
              >
                {isRecordingTake ? 'Stop Take' : 'Record Take'}
              </button>
            )}
          </div>
        </div>

        {recordedTakes.length > 0 && (() => {
          const activeTake =
            recordedTakes.find((t) => t.id === preferredTakeId) ||
            recordedTakes[recordedTakes.length - 1];
          return (
            <div
              data-testid="piano-recording-review"
              className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-2 px-3 py-1.5 rounded-2xl bg-[#1D124B]/80 border border-[#A48BFF]/40"
            >
              <span className="text-[11px] font-black text-[#FEF08A]">
                Self-Review ({activeTake.label}):
              </span>
              {recordedTakes.length > 1 && (
                <div className="flex flex-wrap items-center gap-1">
                  {recordedTakes.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setPreferredTakeId(t.id)}
                      className={`px-2 py-0.5 rounded-full text-[10px] font-black border cursor-pointer ${
                        activeTake.id === t.id
                          ? 'bg-[#78C681] text-[#112A15] border-white'
                          : 'bg-white/10 text-purple-200 border-white/20'
                      }`}
                    >
                      {activeTake.id === t.id ? `★ ${t.label}` : t.label}
                    </button>
                  ))}
                </div>
              )}
              <audio
                controls
                src={activeTake.url}
                data-testid="piano-recorded-playback"
                className="h-8 w-full sm:w-[280px] max-w-full"
              />
            </div>
          );
        })()}

        {/* Clean Practice Pattern Variants (RH/LH, Blocked/Arpeggio, Studies) */}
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
                  setImprovCount(0);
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

        {/* Concise Visual Demonstration */}
        <PianoLessonVisualHelpers
          lesson={lesson}
          activePitch={targetStep?.pitch || null}
          activeBeat={activeBeat}
          activeHand={currentHand}
          practicalDone={practicalDone}
        />

        {/* Crossing Hint when applicable */}
        {!practicalDone && targetStep?.crossingCue && (
          <div className="text-center text-xs font-black text-[#F6D781]">
            {targetStep.crossingCue}
          </div>
        )}

        {/* Exact Reused Interactive Acoustic Piano Keyboard */}
        <SharedPianoKeyboard
          activeKeys={activeKeys}
          highlightedKeys={highlightedKeys}
          tappedKey={tappedKey}
          correctKey={correctKey}
          incorrectKey={incorrectKey}
          onKeyTap={handleKeyTap}
          containerTestId="piano-lesson-keyboard"
        />

        {/* Clean Bottom Previous / Next Navigation Only */}
        <div className="flex items-center justify-between gap-2 pt-1">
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
