/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Interactive Acoustic Piano Experience (Lessons 1–100)
 *
 * Features:
 * - Reuses the exact SharedPianoKeyboard from Practice/Songs (zero duplicate keyboard)
 * - Displays active hand (LEFT HAND / RIGHT HAND / BOTH HANDS), required notes & finger numbers
 * - Authentic natural acoustic piano sound only (zero electronic voices/arranger controls)
 * - Audio-only mic pitch verification + direct key tap feedback (green correct / red incorrect)
 * - Audio-only detection (no webcam stream, video element, or computer-vision landmarks)
 * - Previous / Next navigation across Lessons 1–100 + persistent progress saving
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
import { resolveStepNotes } from '../../data/pianoFingering';
import { VibexAudioEngine } from '../../services/audioEngine';
import { AdventureLessonShell } from './AdventureLessonShell';
import { PianoLessonVisualHelpers } from './PianoLessonVisualHelpers';
import { Lesson100PieceId, PianoCapstoneActivities } from './PianoCapstoneActivities';
import { PianoKeyHighlight, SharedPianoKeyboard } from '../piano/SharedPianoKeyboard';
import { loadCapstoneWorkspaceState } from '../../services/pianoCapstoneStorage';

const vibexAudio = VibexAudioEngine.getInstance();

const L100_FINALE_PIECES: Record<Lesson100PieceId, PianoKeyNoteStep[]> = {
  finale_lyrical: [],
  finale_classical: [
    {
      pitch: 'C4', midi: 60, freq: 261.63, hand: 'BOTH', finger: 1, beats: 1,
      chordNotes: ['C3', 'G3', 'C4', 'E4'], chordFingers: [5, 1, 1, 3], chordHands: ['LH', 'LH', 'RH', 'RH'],
    },
    {
      pitch: 'F4', midi: 65, freq: 349.23, hand: 'BOTH', finger: 3, beats: 1,
      chordNotes: ['F3', 'C4', 'F4', 'A4'], chordFingers: [5, 1, 3, 5], chordHands: ['LH', 'LH', 'RH', 'RH'],
    },
    {
      pitch: 'D4', midi: 62, freq: 293.66, hand: 'BOTH', finger: 2, beats: 1,
      chordNotes: ['G3', 'B3', 'D4', 'F4'], chordFingers: [5, 2, 2, 4], chordHands: ['LH', 'LH', 'RH', 'RH'],
    },
    {
      pitch: 'C4', midi: 60, freq: 261.63, hand: 'BOTH', finger: 1, beats: 2,
      chordNotes: ['C3', 'G3', 'C4', 'E4', 'G4'], chordFingers: [5, 1, 1, 3, 5], chordHands: ['LH', 'LH', 'RH', 'RH', 'RH'],
    },
  ],
  finale_contemporary: [
    {
      pitch: 'D4', midi: 62, freq: 293.66, hand: 'BOTH', finger: 1, beats: 1,
      chordNotes: ['D3', 'G3', 'D4', 'E4', 'A4'], chordFingers: [5, 1, 1, 2, 5], chordHands: ['LH', 'LH', 'RH', 'RH', 'RH'],
    },
    {
      pitch: 'C4', midi: 60, freq: 261.63, hand: 'BOTH', finger: 1, beats: 1,
      chordNotes: ['C3', 'E3', 'G3', 'D4', 'F#4', 'A4'], chordFingers: [5, 3, 1, 1, 3, 5], chordHands: ['LH', 'LH', 'LH', 'RH', 'RH', 'RH'],
    },
    {
      pitch: 'E4', midi: 64, freq: 329.63, hand: 'BOTH', finger: 1, beats: 2,
      chordNotes: ['C3', 'G3', 'E4', 'B4', 'D5'], chordFingers: [5, 1, 1, 3, 5], chordHands: ['LH', 'LH', 'RH', 'RH', 'RH'],
    },
  ],
};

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
  onNavigateToSong?: (songId: string) => void;
}

export const PianoInteractiveLessonView: React.FC<PianoInteractiveLessonViewProps> = ({
  lessonNumber,
  lessonId,
  onBackToMap,
  onCompleteLesson,
  onSelectLessonNumber,
  onNavigateToSong,
}) => {
  const lesson = useMemo(() => getPianoBeginnerLesson(lessonNumber), [lessonNumber]);

  const [finalPieceId, setFinalPieceId] = useState<Lesson100PieceId>(
    () => loadCapstoneWorkspaceState().selectedFinalPieceId
  );

  const [variantIdx, setVariantIdx] = useState(0);
  const [seqIdx, setSeqIdx] = useState(0);
  const [practicalDone, setPracticalDone] = useState(false);
  const [micActive, setMicActive] = useState(false);
  const [isDemoPlaying, setIsDemoPlaying] = useState(false);
  const [demoStep, setDemoStep] = useState<PianoKeyNoteStep | null>(null);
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
  const activeSequence: PianoKeyNoteStep[] = useMemo(() => {
    if (
      lesson.visualFocus === 'artistic_mastery' &&
      finalPieceId !== 'finale_lyrical' &&
      L100_FINALE_PIECES[finalPieceId].length > 0
    ) {
      return L100_FINALE_PIECES[finalPieceId];
    }
    return activeVariant ? activeVariant.steps : lesson.practiceSequence;
  }, [activeVariant, finalPieceId, lesson.practiceSequence, lesson.visualFocus]);

  const targetStep = activeSequence[seqIdx] || activeSequence[0];

  const requiredKeys = useMemo(() => {
    const seen = new Set<string>();
    const list: Array<{ pitch: string; displayPitch: string; hand: 'RH' | 'LH'; finger: number }> = [];
    for (const step of activeSequence) {
      const resolved = resolveStepNotes(step);
      resolved.forEach((entry) => {
        const keyId = `${entry.pitch}:${entry.hand}`;
        if (!seen.has(keyId)) {
          seen.add(keyId);
          const preferFlat =
            Boolean(step.displayPitch?.includes('♭')) ||
            Boolean(activeVariant?.label.includes('♭')) ||
            Boolean(step.label?.includes('dim'));
          const displayPitch =
            resolved.length === 1 && step.displayPitch
              ? step.displayPitch
              : preferFlat
              ? entry.pitch.replace('A#', 'B♭').replace('D#', 'E♭').replace('G#', 'A♭').replace('#', '♯')
              : entry.pitch.replace('#', '♯');
          list.push({
            pitch: entry.pitch,
            displayPitch,
            hand: entry.hand,
            finger: entry.finger,
          });
        }
      });
    }
    return list;
  }, [activeSequence, activeVariant?.label]);

  const currentHand = activeVariant?.hand || targetStep?.hand || 'RH';
  const handLabel =
    currentHand === 'LH' ? 'LEFT HAND' : currentHand === 'BOTH' ? 'BOTH HANDS' : 'RIGHT HAND';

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
    setVariantIdx(0);
    setSeqIdx(0);
    setPracticalDone(false);
    setIsDemoPlaying(false);
    setDemoStep(null);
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
      setDemoStep(null);
      return;
    }
    setIsDemoPlaying(true);
    let idx = 0;
    const playNext = () => {
      if (idx >= activeSequence.length) {
        setIsDemoPlaying(false);
        setDemoStep(null);
        return;
      }
      const st = activeSequence[idx];
      const pitches = st.chordNotes && st.chordNotes.length > 0 ? st.chordNotes : [st.pitch];
      setDemoStep(st);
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
    setToast(null);
    const next = seqIdx + 1;
    if (next >= activeSequence.length) {
      setPracticalDone(true);
    } else {
      setSeqIdx(next);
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
        setToast(null);
        const nextCount = improvCount + 1;
        setImprovCount(nextCount);
        if (nextCount >= targetTaps) {
          setPracticalDone(true);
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
            setToast(null);
            const targetTaps = activeVariant.requiredTapCount ?? 8;
            setImprovCount((prev) => {
              const next = prev + 1;
              if (next >= targetTaps) {
                setPracticalDone(true);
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
          setToast(null);
          setSeqIdx((prev) => {
            const next = prev + 1;
            if (next >= activeSequence.length) {
              setPracticalDone(true);
              return prev;
            }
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
      aiFeedbackMessage={null}
      aiFeedbackTone="neutral"
      micActive={micActive}
    >
      <div data-testid="piano-interactive-lesson" className="w-full min-w-0 max-w-full flex flex-col gap-3.5">
        {lesson.isWorkspaceLesson ? (
          <PianoCapstoneActivities
            lesson={lesson}
            seqIdx={seqIdx}
            activeBeat={activeBeat}
            practicalDone={practicalDone}
            recordedTakesCount={recordedTakes.length}
            onCompleteWorkspace={() => setPracticalDone(true)}
            onNavigateToSong={onNavigateToSong}
            onBackToMap={onBackToMap}
          />
        ) : (
          <>
            {/* Top Active Hand, Current Step Notes + Finger Numbers, Listen & Start Practice */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 px-1">
          <div className="flex flex-wrap items-center gap-2.5">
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
              className="inline-flex flex-wrap items-center gap-1.5"
            >
              {(practicalDone ? resolveStepNotes(activeSequence[0]) : targetResolvedNotes).map((entry) => {
                const preferFlat =
                  Boolean(targetStep?.displayPitch?.includes('♭')) ||
                  Boolean(activeVariant?.label.includes('♭')) ||
                  Boolean(targetStep?.label?.includes('dim'));
                const displayPitch =
                  (practicalDone ? activeSequence[0] : targetStep) &&
                  (practicalDone ? activeSequence[0] : targetStep).chordNotes?.length === undefined &&
                  (practicalDone ? activeSequence[0] : targetStep).displayPitch
                    ? (practicalDone ? activeSequence[0] : targetStep).displayPitch!
                    : preferFlat
                    ? entry.pitch.replace('A#', 'B♭').replace('D#', 'E♭').replace('G#', 'A♭').replace('#', '♯')
                    : entry.pitch.replace('#', '♯');
                const fingerText =
                  currentHand === 'BOTH'
                    ? `${entry.hand === 'LH' ? 'L' : 'R'}${entry.finger}`
                    : `${entry.finger}`;
                return (
                  <span
                    key={`${entry.pitch}:${entry.hand}`}
                    className={`px-2.5 py-0.5 rounded-xl text-xs font-black transition-all ${
                      practicalDone
                        ? 'bg-[#78C681]/25 text-[#A7F3D0]'
                        : 'bg-[#0EA5E9] text-white shadow-[0_0_10px_rgba(14,165,233,0.65)]'
                    }`}
                  >
                    {displayPitch} ({fingerText})
                  </span>
                );
              })}
            </div>
            {toast && (
              <span
                data-testid="piano-inline-feedback"
                className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                  toast.tone === 'correction'
                    ? 'text-[#FDE68A] bg-[#F26B4F]/20'
                    : 'text-[#BAE6FD] bg-white/10'
                }`}
              >
                {toast.msg}
              </span>
            )}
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
                {metronomeOn ? 'Metronome On' : 'Metronome'}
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

        {/* Concise Visual Demonstration / Capstone Activity */}
        <PianoLessonVisualHelpers
          lesson={lesson}
          activePitch={targetStep?.pitch || null}
          activeBeat={activeBeat}
          activeHand={currentHand}
          practicalDone={practicalDone}
        />
        {lesson.lessonNumber >= 91 && (
          <PianoCapstoneActivities
            lesson={lesson}
            seqIdx={seqIdx}
            activeBeat={activeBeat}
            practicalDone={practicalDone}
            recordedTakesCount={recordedTakes.length}
            onSelectFinalPiece={(pieceId) => {
              setFinalPieceId(pieceId);
              setSeqIdx(0);
              setPracticalDone(false);
            }}
            onNavigateToSong={onNavigateToSong}
            onBackToMap={onBackToMap}
          />
        )}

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
          </>
        )}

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
