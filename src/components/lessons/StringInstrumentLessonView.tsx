/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Interactive Guitar & Violin Lesson View
 *
 * Reuses existing MasterGuitarFretboard and ViolinVisualizer inside AdventureLessonShell.
 * Provides:
 * - Colorful compact note/finger chips relevant to the active lesson
 * - Listen / Replay animated demonstration with real Web Audio timbre
 * - Start Practice (live microphone YIN pitch detection)
 * - Optional Check Posture camera (honest permission check, never faked)
 * - Previous / Next navigation across the instrument's kingdom lessons
 */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Camera, Mic, MicOff, Play, RotateCcw, Volume2 } from 'lucide-react';
import { getKingdomByInstrument } from '../../data/kingdoms/kingdomRegistry';
import { VibexAudioEngine } from '../../services/audioEngine';
import { NoteGuide } from '../../types/vibex';
import { MasterGuitarFretboard } from '../instruments/MasterGuitarFretboard';
import { ViolinVisualizer } from '../instruments/ViolinVisualizer';
import { AdventureLessonShell } from './AdventureLessonShell';

const vibexAudio = VibexAudioEngine.getInstance();

interface StringInstrumentLessonViewProps {
  instrument: 'guitar' | 'violin';
  initialLessonNumber: number;
  initialLessonId: string;
  onBackToMap: () => void;
  onCompleteLesson: (lessonId: string, accuracyScore: number) => void;
}

interface LessonPlayStep extends NoteGuide {
  color: string;
}

const NOTE_CHIP_COLORS = ['#F6D781', '#38BDF8', '#F4607B', '#FB923C', '#2DD4BF', '#A855F7'];

const GUITAR_STRING_BASE = [82.41, 110.0, 146.83, 196.0, 246.94, 329.63]; // E2..E4
const VIOLIN_STRING_BASE = [196.0, 293.66, 440.0, 659.25]; // G3..E5

function buildGuitarSteps(title: string, target: string, lessonNum: number): LessonPlayStep[] {
  const combined = `${title} ${target}`.toLowerCase();
  if (combined.includes('em') || combined.includes('e minor')) {
    return [
      { id: 'g1', name: 'E2', frequency: 82.41, durationMs: 700, stringIndex: 0, fret: 0, finger: 0, startTimeMs: 0, color: NOTE_CHIP_COLORS[0] },
      { id: 'g2', name: 'B2', frequency: 123.47, durationMs: 700, stringIndex: 1, fret: 2, finger: 2, startTimeMs: 700, color: NOTE_CHIP_COLORS[1] },
      { id: 'g3', name: 'E3', frequency: 164.81, durationMs: 700, stringIndex: 2, fret: 2, finger: 3, startTimeMs: 1400, color: NOTE_CHIP_COLORS[2] },
      { id: 'g4', name: 'G3', frequency: 196.0, durationMs: 700, stringIndex: 3, fret: 0, finger: 0, startTimeMs: 2100, color: NOTE_CHIP_COLORS[3] },
    ];
  }
  if (combined.includes('c major') || combined.includes('c chord')) {
    return [
      { id: 'g1', name: 'C3', frequency: 130.81, durationMs: 700, stringIndex: 1, fret: 3, finger: 3, startTimeMs: 0, color: NOTE_CHIP_COLORS[0] },
      { id: 'g2', name: 'E3', frequency: 164.81, durationMs: 700, stringIndex: 2, fret: 2, finger: 2, startTimeMs: 700, color: NOTE_CHIP_COLORS[1] },
      { id: 'g3', name: 'G3', frequency: 196.0, durationMs: 700, stringIndex: 3, fret: 0, finger: 0, startTimeMs: 1400, color: NOTE_CHIP_COLORS[2] },
      { id: 'g4', name: 'C4', frequency: 261.63, durationMs: 700, stringIndex: 4, fret: 1, finger: 1, startTimeMs: 2100, color: NOTE_CHIP_COLORS[3] },
    ];
  }
  if (lessonNum <= 2) {
    // Open strings E2, A2, D3, G3, B3, E4
    const names = ['E2', 'A2', 'D3', 'G3', 'B3', 'E4'];
    return names.map((name, idx) => ({
      id: `g-open-${idx}`,
      name,
      frequency: GUITAR_STRING_BASE[idx],
      durationMs: 700,
      stringIndex: idx,
      fret: 0,
      finger: 0,
      startTimeMs: idx * 700,
      color: NOTE_CHIP_COLORS[idx % NOTE_CHIP_COLORS.length],
    }));
  }
  // Chromatic / fretting exercise across frets 1-4 on high E / A strings
  const stringIdx = (lessonNum - 1) % 2 === 0 ? 5 : 4;
  const base = GUITAR_STRING_BASE[stringIdx];
  const noteSets = stringIdx === 5 ? ['F4', 'F#4', 'G4', 'G#4'] : ['C4', 'C#4', 'D4', 'D#4'];
  return [1, 2, 3, 4].map((fret, idx) => ({
    id: `g-fret-${fret}`,
    name: noteSets[idx],
    frequency: Number((base * Math.pow(2, fret / 12)).toFixed(2)),
    durationMs: 650,
    stringIndex: stringIdx,
    fret,
    finger: fret,
    startTimeMs: idx * 650,
    color: NOTE_CHIP_COLORS[idx % NOTE_CHIP_COLORS.length],
  }));
}

function buildViolinSteps(lessonNum: number): LessonPlayStep[] {
  if (lessonNum <= 2) {
    const names = ['G3', 'D4', 'A4', 'E5'];
    return names.map((name, idx) => ({
      id: `v-open-${idx}`,
      name,
      frequency: VIOLIN_STRING_BASE[idx],
      durationMs: 800,
      stringIndex: idx,
      finger: 0,
      bowDirection: idx % 2 === 0 ? 'down' : 'up',
      startTimeMs: idx * 800,
      color: NOTE_CHIP_COLORS[idx],
    }));
  }
  // 1st position fingers 0..3 on D or A string
  const stringIdx = lessonNum % 2 === 1 ? 2 : 1; // A4 or D4
  const base = VIOLIN_STRING_BASE[stringIdx];
  const labels = stringIdx === 2 ? ['A4', 'B4', 'C#5', 'D5'] : ['D4', 'E4', 'F#4', 'G4'];
  const semitones = [0, 2, 4, 5];
  return [0, 1, 2, 3].map((finger, idx) => ({
    id: `v-pos-${finger}`,
    name: labels[idx],
    frequency: Number((base * Math.pow(2, semitones[idx] / 12)).toFixed(2)),
    durationMs: 750,
    stringIndex: stringIdx,
    finger,
    bowDirection: idx % 2 === 0 ? 'down' : 'up',
    startTimeMs: idx * 750,
    color: NOTE_CHIP_COLORS[idx],
  }));
}

export const StringInstrumentLessonView: React.FC<StringInstrumentLessonViewProps> = ({
  instrument,
  initialLessonNumber,
  initialLessonId,
  onBackToMap,
  onCompleteLesson,
}) => {
  const kingdom = useMemo(() => getKingdomByInstrument(instrument), [instrument]);
  const [activeNum, setActiveNum] = useState(initialLessonNumber);

  useEffect(() => {
    setActiveNum(initialLessonNumber);
  }, [initialLessonNumber]);

  const currentLesson =
    kingdom.lessons[Math.max(0, Math.min(kingdom.lessons.length - 1, activeNum - 1))] ||
    kingdom.lessons[0];

  const steps = useMemo(
    () =>
      instrument === 'guitar'
        ? buildGuitarSteps(currentLesson.title, currentLesson.practiceTarget || '', activeNum)
        : buildViolinSteps(activeNum),
    [instrument, currentLesson.title, currentLesson.practiceTarget, activeNum]
  );

  const [stepIdx, setStepIdx] = useState(0);
  const [isPlayingDemo, setIsPlayingDemo] = useState(false);
  const [isPracticing, setIsPracticing] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const [practicePassed, setPracticePassed] = useState(false);
  const [toast, setToast] = useState<{ msg: string; tone: 'success' | 'correction' | 'neutral' } | null>(
    null
  );

  const demoTimerRef = useRef<number | null>(null);
  const pitchTimerRef = useRef<number | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const activeStep = steps[stepIdx] || steps[0];

  useEffect(() => {
    setStepIdx(0);
    setIsPlayingDemo(false);
    setIsPracticing(false);
    setPracticePassed(false);
    setToast(null);
  }, [activeNum]);

  useEffect(() => {
    return () => {
      if (demoTimerRef.current) window.clearTimeout(demoTimerRef.current);
      if (pitchTimerRef.current) window.clearInterval(pitchTimerRef.current);
      if (streamRef.current) streamRef.current.getTracks().forEach((t) => t.stop());
      vibexAudio.stopPitchTracking();
    };
  }, []);

  const playNote = (st: LessonPlayStep) => {
    vibexAudio.playInstrumentNote(instrument, st.frequency, st.durationMs);
  };

  const handlePlayDemo = () => {
    if (demoTimerRef.current) window.clearTimeout(demoTimerRef.current);
    setIsPlayingDemo(true);
    let idx = 0;
    const playNext = () => {
      if (idx >= steps.length) {
        setIsPlayingDemo(false);
        setStepIdx(0);
        return;
      }
      const st = steps[idx];
      setStepIdx(idx);
      playNote(st);
      idx += 1;
      demoTimerRef.current = window.setTimeout(playNext, 850);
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

    const ok = await vibexAudio.startPitchTracking();
    if (!ok) {
      setToast({
        msg: 'Microphone permission unavailable — allow mic access to verify played notes.',
        tone: 'neutral',
      });
      return;
    }

    setIsPracticing(true);
    const buf = new Float32Array(2048);
    pitchTimerRef.current = window.setInterval(() => {
      vibexAudio.getAudioTimeData(buf);
      const sr = vibexAudio.getAudioContext().sampleRate || 44100;
      const res = vibexAudio.detectPitchYIN(buf, sr);
      if (!res.frequency || res.clarity < 0.7) return;
      const cents = 1200 * Math.log2(res.frequency / activeStep.frequency);
      if (Math.abs(cents) <= 45) {
        setStepIdx((prev) => {
          const next = prev + 1;
          if (next >= steps.length) {
            setPracticePassed(true);
            setToast({ msg: 'Excellent! All lesson notes verified.', tone: 'success' });
            return prev;
          }
          setToast({ msg: `Great! Detected ${activeStep.name}`, tone: 'success' });
          return next;
        });
      } else {
        setToast({
          msg: `Heard another pitch — aim for ${activeStep.name} (Finger ${activeStep.finger ?? 0}).`,
          tone: 'correction',
        });
      }
    }, 220);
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
      if (videoRef.current) videoRef.current.srcObject = stream;
      setToast({ msg: 'Camera active — keep your fretting hand visible.', tone: 'neutral' });
    } catch {
      setToast({
        msg: 'Unable to check posture — camera permission denied.',
        tone: 'neutral',
      });
    }
  };

  const handleInteractiveInstrumentHit = (stringIdx: number, fingerOrFret: number) => {
    if (practicePassed) return;
    const expectedPos = instrument === 'guitar' ? activeStep.fret ?? 0 : activeStep.finger ?? 0;
    if (stringIdx === activeStep.stringIndex && fingerOrFret === expectedPos) {
      const next = stepIdx + 1;
      if (next >= steps.length) {
        setPracticePassed(true);
        setToast({ msg: 'Excellent! Target notes completed.', tone: 'success' });
      } else {
        setStepIdx(next);
        setToast({ msg: `Great! ${activeStep.name}`, tone: 'success' });
      }
    } else {
      setToast({
        msg: `Try ${activeStep.name} on String ${(activeStep.stringIndex ?? 0) + 1}`,
        tone: 'correction',
      });
    }
  };

  const completeId = activeNum === initialLessonNumber ? initialLessonId : currentLesson.id;

  return (
    <AdventureLessonShell
      instrument={instrument}
      lessonNumber={activeNum}
      totalLessons={kingdom.lessons.length}
      lessonTitle={currentLesson.title}
      lessonIntro={currentLesson.subtitle || `Play ${currentLesson.practiceTarget || currentLesson.concept}.`}
      xpReward={currentLesson.xpReward}
      canComplete={practicePassed}
      onBackToMap={onBackToMap}
      onPrevLesson={() => setActiveNum((n) => Math.max(1, n - 1))}
      onNextLesson={() => setActiveNum((n) => Math.min(kingdom.lessons.length, n + 1))}
      onCompleteLesson={() => onCompleteLesson(completeId, 95)}
      aiFeedbackMessage={toast?.msg || null}
      aiFeedbackTone={toast?.tone || 'neutral'}
      micActive={isPracticing}
    >
      <div data-testid={`${instrument}-interactive-lesson`} className="flex flex-col gap-3.5">
        {/* Top Bar: Colorful Note Guide + Optional Camera Posture Button */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-1.5">
            {steps.map((st, idx) => {
              const isActive = idx === stepIdx;
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => {
                    setStepIdx(idx);
                    playNote(st);
                  }}
                  style={{
                    backgroundColor: st.color,
                    color: '#1E104E',
                  }}
                  className={`px-3 py-1 rounded-full text-xs font-black transition-transform cursor-pointer ${
                    isActive ? 'scale-110 ring-2 ring-white shadow-md' : 'opacity-85 hover:opacity-100'
                  }`}
                >
                  {st.name}
                  {st.finger !== undefined ? ` · F${st.finger}` : ''}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleToggleCamera}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold border transition-colors cursor-pointer ${
              cameraActive
                ? 'bg-[#78C681] text-white border-[#DCFCE7]'
                : 'bg-white/15 hover:bg-white/25 text-white border-white/25'
            }`}
          >
            <Camera className="w-3.5 h-3.5" />
            <span>{cameraActive ? 'Camera On' : 'Check Posture'}</span>
          </button>
        </div>

        {/* Interactive Instrument Centerpiece */}
        {instrument === 'guitar' ? (
          <MasterGuitarFretboard
            highlightedFrets={steps.map((st) => ({
              stringIndex: st.stringIndex ?? 0,
              fret: st.fret ?? 0,
              finger: st.finger,
              label: st.name,
            }))}
            activeFingerPlacement={
              activeStep && activeStep.finger && activeStep.finger > 0
                ? {
                    stringIndex: activeStep.stringIndex ?? 0,
                    fret: activeStep.fret ?? 0,
                    finger: activeStep.finger as 1 | 2 | 3 | 4,
                    note: activeStep.name,
                    frequency: activeStep.frequency,
                  }
                : null
            }
            onStringPluck={(sIdx, fret) => handleInteractiveInstrumentHit(sIdx, fret)}
          />
        ) : (
          <ViolinVisualizer
            activeNote={activeStep}
            onNotePlay={(sIdx, finger) => handleInteractiveInstrumentHit(sIdx, finger)}
          />
        )}

        {/* Optional Camera Preview */}
        {cameraActive && (
          <div className="w-36 h-24 rounded-2xl overflow-hidden border-2 border-[#38BDF8]/60 bg-black self-end">
            <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
          </div>
        )}

        {/* Simple Lesson Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handlePlayDemo}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-gradient-to-b from-[#38BDF8] to-[#0284C7] text-white font-extrabold text-xs sm:text-sm shadow-md cursor-pointer"
            >
              {isPlayingDemo ? <Volume2 className="w-4 h-4 animate-pulse" /> : <Play className="w-4 h-4" />}
              <span>{isPlayingDemo ? 'Listening...' : 'Listen'}</span>
            </button>
            <button
              type="button"
              onClick={handlePlayDemo}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-white/15 hover:bg-white/25 border border-white/25 text-white font-extrabold text-xs sm:text-sm cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Replay</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleTogglePractice}
            className={`inline-flex items-center gap-2 px-5 py-2 rounded-2xl font-black text-xs sm:text-sm shadow-md transition-colors cursor-pointer ${
              isPracticing
                ? 'bg-[#78C681] text-white'
                : 'bg-gradient-to-b from-[#FF758F] to-[#E64866] text-white'
            }`}
          >
            {isPracticing ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            <span>{isPracticing ? 'Stop Practice' : 'Start Practice'}</span>
          </button>
        </div>
      </div>
    </AdventureLessonShell>
  );
};
