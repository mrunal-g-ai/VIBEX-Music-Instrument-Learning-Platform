/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Redesigned 5-Stage Sequential Piano Lesson Screen (Lessons 1–5)
 *
 * CRITICAL: Audio-only detection (NO webcam, NO camera permission, NO MediaPipe).
 * Displays ONLY the active stage's content (Warm-up -> Learn -> Watch and Listen
 * -> Play with Me -> Mini Challenge).
 */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Mic, MicOff, Play, RotateCcw, Volume2 } from 'lucide-react';
import {
  PIANO_BEGINNER_LESSONS,
  PIANO_NOTE_FREQ,
  getPianoBeginnerLesson,
} from '../../data/pianoBeginnerLessons';
import { VibexAudioEngine } from '../../services/audioEngine';
import {
  AdventureLessonShell,
  AdventureStageId,
  MentorExpression,
} from './AdventureLessonShell';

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

  const [activeStage, setActiveStage] = useState<AdventureStageId>('warmup');
  const [teachIdx, setTeachIdx] = useState(0);
  const [seqIdx, setSeqIdx] = useState(0);
  const [practicalDone, setPracticalDone] = useState(false);
  const [watchedDemo, setWatchedDemo] = useState(false);
  const [micActive, setMicActive] = useState(false);
  const [isDemoPlaying, setIsDemoPlaying] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [quizPassed, setQuizPassed] = useState(false);
  const [toast, setToast] = useState<{ msg: string; tone: 'success' | 'correction' | 'neutral' } | null>(null);

  const pitchTimerRef = useRef<number | null>(null);
  const demoTimerRef = useRef<number | null>(null);

  const targetStep = lesson.practiceSequence[seqIdx] || lesson.practiceSequence[0];
  const currentTeach = lesson.teachingSteps[teachIdx] || lesson.teachingSteps[0];
  const relevantPitches = useMemo(
    () => new Set(lesson.practiceSequence.map((s) => s.pitch)),
    [lesson]
  );

  useEffect(() => {
    setActiveStage('warmup');
    setTeachIdx(0);
    setSeqIdx(0);
    setPracticalDone(false);
    setWatchedDemo(false);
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
    if (activeStage !== 'play' || practicalDone) return;

    if (pitch === targetStep.pitch) {
      setToast({
        msg: `Correct! ${pitch} with finger ${targetStep.finger}.`,
        tone: 'success',
      });
      if (seqIdx + 1 >= lesson.practiceSequence.length) {
        setPracticalDone(true);
        setToast({ msg: 'Great playing! Ready for the Mini Challenge.', tone: 'success' });
      } else {
        setSeqIdx((prev) => prev + 1);
      }
    } else {
      const hint = targetStep.pitch.startsWith('C')
        ? 'Try again. C is just left of the two black keys.'
        : `Almost! Try ${targetStep.pitch} with finger ${targetStep.finger}.`;
      setToast({ msg: hint, tone: 'correction' });
    }
  };

  const handlePlayDemo = () => {
    if (demoTimerRef.current) window.clearTimeout(demoTimerRef.current);
    setIsDemoPlaying(true);
    let i = 0;
    const playNext = () => {
      if (i >= lesson.practiceSequence.length) {
        setIsDemoPlaying(false);
        setWatchedDemo(true);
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
      setToast({ msg: `Challenge passed (${score}/5)!`, tone: 'success' });
    } else {
      setToast({ msg: `You got ${score}/5. Try again to reach 4/5!`, tone: 'correction' });
    }
  };

  const mentorSpeech = useMemo(() => {
    if (activeStage === 'warmup') {
      return 'Sit tall with relaxed shoulders and curve your fingers as if holding a small soft ball.';
    }
    if (activeStage === 'learn') {
      return currentTeach.explanation;
    }
    if (activeStage === 'watch') {
      return 'Watch the highlighted keys and listen closely to the melody and steady beat.';
    }
    if (activeStage === 'play') {
      return practicalDone
        ? 'Awesome job! You played the whole phrase cleanly!'
        : `Your turn! Play ${targetStep.pitch} using finger ${targetStep.finger}.`;
    }
    return quizPassed
      ? `Bravo! You completed ${lesson.shortTitle} and earned +${lesson.xpReward} XP!`
      : 'Answer these quick questions to finish your Mini Challenge.';
  }, [activeStage, currentTeach, practicalDone, targetStep, quizPassed, lesson]);

  const mentorExpression: MentorExpression =
    quizPassed || practicalDone
      ? 'celebrating'
      : activeStage === 'watch'
      ? 'pointing'
      : activeStage === 'play'
      ? 'encouraging'
      : 'talking';

  const completedStages: AdventureStageId[] = [
    ...(activeStage !== 'warmup' ? (['warmup'] as AdventureStageId[]) : []),
    ...(activeStage === 'watch' || activeStage === 'play' || activeStage === 'challenge'
      ? (['learn'] as AdventureStageId[])
      : []),
    ...(watchedDemo ? (['watch'] as AdventureStageId[]) : []),
    ...(practicalDone ? (['play'] as AdventureStageId[]) : []),
    ...(quizPassed ? (['challenge'] as AdventureStageId[]) : []),
  ];

  const showKeyboard = activeStage === 'learn' || activeStage === 'watch' || activeStage === 'play';

  return (
    <AdventureLessonShell
      instrument="keyboard"
      lessonNumber={lesson.lessonNumber}
      totalLessons={PIANO_BEGINNER_LESSONS.length}
      lessonTitle={lesson.title}
      activeStage={activeStage}
      completedStages={completedStages}
      onSelectStage={setActiveStage}
      onBackToMap={onBackToMap}
      mentorSpeech={mentorSpeech}
      mentorExpression={mentorExpression}
      aiFeedbackMessage={toast?.msg || null}
      aiFeedbackTone={toast?.tone || 'neutral'}
      micActive={micActive}
    >
      <div data-testid="piano-interactive-lesson" className="flex flex-col gap-4">
        {/* Stage 1: Warm-up */}
        {activeStage === 'warmup' && (
          <div className="rounded-3xl bg-white border border-[#D6C9EE] p-6 sm:p-8 shadow-sm text-center space-y-4">
            <h2 className="text-xl font-black text-[#231B4D]">Quick Warm-up</h2>
            <p className="text-sm text-[#594EAD] max-w-lg mx-auto">{lesson.mainObjective}</p>
            <button
              type="button"
              onClick={() => setActiveStage('learn')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#F4607B] text-white font-extrabold text-sm shadow-md cursor-pointer"
            >
              <span>Let&apos;s Learn</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Stage 2: Learn (One concise concept at a time) */}
        {activeStage === 'learn' && (
          <div className="rounded-3xl bg-white border border-[#D6C9EE] p-5 shadow-sm flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-black text-[#231B4D]">{currentTeach.title}</h2>
              <p className="text-xs font-bold text-[#F4607B] mt-0.5">{currentTeach.instruction}</p>
            </div>
            <div className="flex items-center gap-2">
              {teachIdx < lesson.teachingSteps.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setTeachIdx((i) => i + 1)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-[#594EAD] text-white font-bold text-xs cursor-pointer"
                >
                  <span>Next Tip</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setActiveStage('watch')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-[#F4607B] text-white font-bold text-xs cursor-pointer"
                >
                  <span>Watch &amp; Listen</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        )}

        {/* Stage 3: Watch and Listen */}
        {activeStage === 'watch' && (
          <div className="rounded-3xl bg-white border border-[#D6C9EE] p-5 shadow-sm flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-black text-[#231B4D]">Watch &amp; Listen</h2>
              <p className="text-xs font-semibold text-[#594EAD]/80">
                Follow the glowing keys as Vibe plays the phrase.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePlayDemo}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-[#5A9AD6] text-white font-bold text-xs cursor-pointer"
              >
                {isDemoPlaying ? <Volume2 className="w-4 h-4 animate-pulse" /> : <Play className="w-4 h-4" />}
                <span>{isDemoPlaying ? 'Playing...' : watchedDemo ? 'Replay Demo' : 'Play Demo'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setSeqIdx(0);
                  setActiveStage('play');
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-[#F4607B] text-white font-bold text-xs cursor-pointer"
              >
                <span>Play with Me</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* Stage 4: Play with Me */}
        {activeStage === 'play' && (
          <div className="rounded-3xl bg-white border border-[#D6C9EE] p-4 sm:p-5 shadow-sm flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs sm:text-sm font-bold text-[#231B4D]">
              Next Note: <span className="text-[#F4607B]">{targetStep.pitch}</span> · Finger{' '}
              <span className="text-[#594EAD]">{targetStep.finger}</span> ({seqIdx + 1}/
              {lesson.practiceSequence.length})
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                data-testid="piano-mic-btn"
                onClick={handleToggleMic}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold cursor-pointer ${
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
                className="inline-flex items-center gap-1 px-3 py-2 rounded-2xl bg-[#E8E0F5] text-[#594EAD] text-xs font-bold cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Retry
              </button>
              {practicalDone && (
                <button
                  type="button"
                  onClick={() => setActiveStage('challenge')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-[#78C681] text-white font-bold text-xs cursor-pointer"
                >
                  <span>Mini Challenge</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        )}

        {/* Prominent Playable Piano Keyboard (Audio-Only, Relevant Keys Highlighted) */}
        {showKeyboard && (
          <div className="rounded-3xl bg-white border border-[#D6C9EE] p-4 shadow-sm overflow-x-auto">
            <div
              data-testid="piano-lesson-keyboard"
              className="relative flex h-48 sm:h-52 min-w-[540px] select-none rounded-2xl overflow-hidden border border-[#594EAD]/25 bg-[#231B4D] p-1.5"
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
                          : 'bg-white text-[#594EAD]/40 hover:bg-[#F5F0FC]'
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
        )}

        {/* Stage 5: Mini Challenge (Only shown in the final stage) */}
        {activeStage === 'challenge' && (
          <div className="rounded-3xl bg-white border border-[#D6C9EE] p-5 sm:p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-black text-[#231B4D]">Mini Challenge</h2>
              <span className="text-xs font-bold text-[#594EAD]">4/5 needed · +{lesson.xpReward} XP</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {lesson.questions.map((q, qi) => (
                <div key={q.id} className="p-3 rounded-2xl bg-[#F5F0FC] border border-[#D6C9EE] space-y-1.5">
                  <p className="text-xs font-bold text-[#231B4D]">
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
                            : 'bg-white text-[#231B4D] border-[#D6C9EE]'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                data-testid="piano-check-quiz-btn"
                onClick={handleCheckQuiz}
                className="px-5 py-2.5 rounded-2xl bg-[#594EAD] text-white font-bold text-xs cursor-pointer"
              >
                Check Answers
              </button>
              <button
                type="button"
                disabled={!practicalDone || !quizPassed}
                data-testid="piano-complete-lesson-btn"
                onClick={() => onCompleteLesson(lessonId, 96)}
                className="px-6 py-2.5 rounded-2xl bg-[#F4607B] text-white font-extrabold text-xs disabled:opacity-40 cursor-pointer"
              >
                {practicalDone && quizPassed
                  ? `Complete Lesson (+${lesson.xpReward} XP)`
                  : 'Finish Play with Me & Quiz to Complete'}
              </button>
            </div>
          </div>
        )}
      </div>
    </AdventureLessonShell>
  );
};
