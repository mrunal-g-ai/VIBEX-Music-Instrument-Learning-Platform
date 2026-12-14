/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Magical Interactive Bansuri Lesson Screen (Lessons 1–20)
 *
 * Focuses on:
 * - Colorful Swar Guide (Sa=Golden, Re=Sky Blue, Ga=Pink, Ma=Orange, Pa=Turquoise, Dha=Purple, Ni=Royal Blue)
 * - Falling Swar lanes & tiles directly above the 6-hole bamboo flute (half-width orange tile for Ma)
 * - Realistic 6-hole Bansuri with animated hole coverage & half-hole Ma convention
 * - Listen / Replay demo, Start Practice (live YIN audio pitch detection), optional Check Posture camera
 */

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Camera, Mic, MicOff, Play, Volume2 } from 'lucide-react';
import {
  ALL_BANSURI_LESSONS,
  BANSURI_SWARA_STEPS,
  BansuriSwaraStep,
  getBansuriBeginnerLesson,
} from '../../data/bansuriBeginnerLessons';
import { VibexAudioEngine } from '../../services/audioEngine';
import { getLessonSongRecommendation } from '../../services/songs/lessonSongRecommendations';
import { AdventureLessonShell } from './AdventureLessonShell';
import { BansuriCreativeMasteryStudios } from './BansuriCreativeMasteryStudios';
import { EchoSongRecommendationPopup } from './EchoSongRecommendationPopup';

const vibexAudio = VibexAudioEngine.getInstance();

interface BansuriInteractiveLessonViewProps {
  lessonNumber: number;
  lessonId: string;
  isAlreadyCompleted?: boolean;
  onBackToMap: () => void;
  onCompleteLesson: (
    lessonId: string,
    accuracyScore: number,
    options?: { keepLessonOpen?: boolean }
  ) => void;
  onNavigateToSong?: (songId: string) => void;
}

const FLUTE_HOLE_X_PCT = [47.47, 54.7, 62.0, 69.3, 76.54, 83.78];

type ToastTone = 'success' | 'correction' | 'neutral';

interface FeedbackToast {
  message: string;
  tone: ToastTone;
}

interface SwaraTheme {
  bg: string;
  text: string;
  border: string;
  glow: string;
  laneX: number; // aligned over the 6 flute holes (percent)
}

const SWARA_COLORS: Record<string, SwaraTheme> = {
  Open: { bg: '#C4B5FD', text: '#1E104E', border: '#EDE9FE', glow: 'rgba(196,181,253,0.6)', laneX: 47.47 },
  Sa: { bg: '#F6D781', text: '#3B2500', border: '#FEF08A', glow: 'rgba(246,215,129,0.75)', laneX: 62.0 },
  'Re♭': { bg: '#7DD3FC', text: '#0C2D48', border: '#E0F2FE', glow: 'rgba(125,211,252,0.75)', laneX: 54.7 },
  Re: { bg: '#38BDF8', text: '#FFFFFF', border: '#BAE6FD', glow: 'rgba(56,189,248,0.75)', laneX: 54.7 },
  'Ga♭': { bg: '#FB7185', text: '#FFFFFF', border: '#FFE4E6', glow: 'rgba(251,113,133,0.75)', laneX: 47.47 },
  Ga: { bg: '#F4607B', text: '#FFFFFF', border: '#FECDD3', glow: 'rgba(244,96,123,0.75)', laneX: 47.47 },
  Ma: { bg: '#FB923C', text: '#FFFFFF', border: '#FED7AA', glow: 'rgba(251,146,60,0.75)', laneX: 47.47 },
  'Ma♯': { bg: '#F43F5E', text: '#FFFFFF', border: '#FFE4E6', glow: 'rgba(244,63,94,0.85)', laneX: 47.47 },
  Pa: { bg: '#2DD4BF', text: '#0B2F2B', border: '#99F6E4', glow: 'rgba(45,212,191,0.75)', laneX: 83.78 },
  'Dha♭': { bg: '#C084FC', text: '#FFFFFF', border: '#F3E8FF', glow: 'rgba(192,132,252,0.75)', laneX: 76.54 },
  Dha: { bg: '#A855F7', text: '#FFFFFF', border: '#E9D5FF', glow: 'rgba(168,85,247,0.75)', laneX: 76.54 },
  'Ni♭': { bg: '#60A5FA', text: '#FFFFFF', border: '#DBEAFE', glow: 'rgba(96,165,250,0.75)', laneX: 69.3 },
  Ni: { bg: '#3B82F6', text: '#FFFFFF', border: '#BFDBFE', glow: 'rgba(59,130,246,0.75)', laneX: 69.3 },
  "Sa'": { bg: '#F59E0B', text: '#2D1600', border: '#FDE68A', glow: 'rgba(245,158,11,0.75)', laneX: 62.0 },
  "Re'": { bg: '#0EA5E9', text: '#FFFFFF', border: '#BAE6FD', glow: 'rgba(14,165,233,0.75)', laneX: 54.7 },
};

function getSwaraStyle(swara: string): SwaraTheme {
  return SWARA_COLORS[swara] || SWARA_COLORS.Sa;
}

export const BansuriInteractiveLessonView: React.FC<BansuriInteractiveLessonViewProps> = ({
  lessonNumber,
  lessonId,
  isAlreadyCompleted = false,
  onBackToMap,
  onCompleteLesson,
  onNavigateToSong,
}) => {
  const lesson = useMemo(() => getBansuriBeginnerLesson(lessonNumber), [lessonNumber]);
  const recommendation = useMemo(
    () => getLessonSongRecommendation('bansuri', lessonId, lessonNumber),
    [lessonId, lessonNumber]
  );

  const [stepIdx, setStepIdx] = useState(0);
  const [isPlayingDemo, setIsPlayingDemo] = useState(false);
  const [isPracticing, setIsPracticing] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const [holdProgressSec, setHoldProgressSec] = useState(0);
  const [practicePassed, setPracticePassed] = useState(false);
  const [showEchoPopup, setShowEchoPopup] = useState(false);
  const [toast, setToast] = useState<FeedbackToast | null>(null);

  // Professional Performance Stage (Lessons 66–70) compact interactive controls
  const [taanPattern, setTaanPattern] = useState<'5note' | '6note' | '7note'>('5note');
  const [taanSpeed, setTaanSpeed] = useState<1 | 2 | 4>(1);
  const [fluteSize, setFluteSize] = useState<'c_medium' | 'e_bass'>('c_medium');
  const [gharanaStyle, setGharanaStyle] = useState<'maihar' | 'benares'>('maihar');
  const [tanpuraOn, setTanpuraOn] = useState(false);
  const [concertPhase, setConcertPhase] = useState<'alap' | 'jor' | 'jhala' | 'bandish' | 'tihai'>('alap');
  const [reviewedTeachSteps, setReviewedTeachSteps] = useState<number[]>([0]);
  const [customSwarasOverride, setCustomSwarasOverride] = useState<BansuriSwaraStep[] | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const demoTimerRef = useRef<number | null>(null);
  const pitchTimerRef = useRef<number | null>(null);
  const completeNavTimerRef = useRef<number | null>(null);
  const completedFiredRef = useRef(false);

  const pitchScale = lessonNumber === 67 && fluteSize === 'e_bass' ? 0.62996 : 1;

  const activeTargetSwaras: BansuriSwaraStep[] = useMemo(() => {
    if (customSwarasOverride && customSwarasOverride.length > 0) {
      return customSwarasOverride;
    }
    if (lessonNumber === 66) {
      if (taanPattern === '5note') {
        return [
          BANSURI_SWARA_STEPS.Sa, BANSURI_SWARA_STEPS.Ga, BANSURI_SWARA_STEPS.Re,
          BANSURI_SWARA_STEPS.Ma, BANSURI_SWARA_STEPS.Pa, BANSURI_SWARA_STEPS.Ma,
          BANSURI_SWARA_STEPS.Ga, BANSURI_SWARA_STEPS.Re, BANSURI_SWARA_STEPS.Sa,
        ];
      }
      if (taanPattern === '6note') {
        return [
          BANSURI_SWARA_STEPS.Sa, BANSURI_SWARA_STEPS.Ga, BANSURI_SWARA_STEPS.Ma,
          BANSURI_SWARA_STEPS.Dha, BANSURI_SWARA_STEPS.Pa, BANSURI_SWARA_STEPS.Ni,
          BANSURI_SWARA_STEPS.Dha, BANSURI_SWARA_STEPS.Ma, BANSURI_SWARA_STEPS.Ga,
          BANSURI_SWARA_STEPS.Sa,
        ];
      }
      return lesson.targetSwaras;
    }
    if (lessonNumber === 68) {
      if (gharanaStyle === 'benares') {
        return [
          BANSURI_SWARA_STEPS.Ni, BANSURI_SWARA_STEPS.Sa, BANSURI_SWARA_STEPS.Ga,
          BANSURI_SWARA_STEPS.TiMa, BANSURI_SWARA_STEPS.Dha, BANSURI_SWARA_STEPS.Pa,
          BANSURI_SWARA_STEPS.Ma, BANSURI_SWARA_STEPS.Ga, BANSURI_SWARA_STEPS.Re,
          BANSURI_SWARA_STEPS.Sa,
        ];
      }
      return lesson.targetSwaras;
    }
    if (lessonNumber === 69) {
      if (concertPhase === 'alap') {
        return [BANSURI_SWARA_STEPS.Sa, BANSURI_SWARA_STEPS.Ga, BANSURI_SWARA_STEPS.Ma, BANSURI_SWARA_STEPS.Pa];
      }
      if (concertPhase === 'jor') {
        return [BANSURI_SWARA_STEPS.Sa, BANSURI_SWARA_STEPS.Re, BANSURI_SWARA_STEPS.Ga, BANSURI_SWARA_STEPS.Pa, BANSURI_SWARA_STEPS.Dha];
      }
      if (concertPhase === 'jhala') {
        return [BANSURI_SWARA_STEPS["Sa'"], BANSURI_SWARA_STEPS.Pa, BANSURI_SWARA_STEPS["Sa'"], BANSURI_SWARA_STEPS.Ga, BANSURI_SWARA_STEPS["Sa'"]];
      }
      if (concertPhase === 'tihai') {
        return [
          BANSURI_SWARA_STEPS.Pa, BANSURI_SWARA_STEPS.Ma, BANSURI_SWARA_STEPS.Ga, BANSURI_SWARA_STEPS.Sa,
          BANSURI_SWARA_STEPS.Pa, BANSURI_SWARA_STEPS.Ma, BANSURI_SWARA_STEPS.Ga, BANSURI_SWARA_STEPS.Sa,
        ];
      }
    }
    return lesson.targetSwaras;
  }, [lesson.targetSwaras, lessonNumber, taanPattern, gharanaStyle, concertPhase, customSwarasOverride]);

  const activeSwara = activeTargetSwaras[stepIdx] || activeTargetSwaras[0];

  // Unique Swaras for the Colorful Swar Guide (relevant to this lesson only)
  const uniqueSwaras = useMemo(() => {
    const seen = new Set<string>();
    const list: typeof activeTargetSwaras = [];
    for (const sw of activeTargetSwaras) {
      if (!seen.has(sw.swara)) {
        seen.add(sw.swara);
        list.push(sw);
      }
    }
    return list;
  }, [activeTargetSwaras]);

  // Visible window of upcoming Swar tiles above the flute (current + next 3)
  const fallingTiles = useMemo(() => {
    return activeTargetSwaras.slice(stepIdx, stepIdx + 4).map((sw, offset) => ({
      sw,
      offset,
      globalIndex: stepIdx + offset,
      theme: getSwaraStyle(sw.swara),
      isLong: Math.max(sw.durationSec, lesson.targetDurationSec) >= 3,
      isMa: sw.swara === 'Ma',
    }));
  }, [activeTargetSwaras, lesson.targetDurationSec, stepIdx]);

  useEffect(() => {
    setStepIdx(0);
    setIsPlayingDemo(false);
    setIsPracticing(false);
    setHoldProgressSec(0);
    setPracticePassed(false);
    setShowEchoPopup(false);
    setToast(null);
    setTanpuraOn(false);
    setCustomSwarasOverride(null);
    vibexAudio.stopTanpuraDrone();
    completedFiredRef.current = false;
  }, [lessonNumber]);

  useEffect(() => {
    if (!practicePassed || completedFiredRef.current) return;
    completedFiredRef.current = true;

    if (recommendation) {
      // Save completion immediately while keeping milestone screen open so learner can click Next
      if (pitchTimerRef.current) {
        window.clearInterval(pitchTimerRef.current);
        pitchTimerRef.current = null;
      }
      vibexAudio.stopPitchTracking();
      setIsPracticing(false);
      onCompleteLesson(lessonId, 95, { keepLessonOpen: true });
      showToast('Lesson completed! Click Next to see Echo’s song recommendation.', 'success');
      return;
    }

    showToast('Lesson completed! Returning to map...', 'success');
    completeNavTimerRef.current = window.setTimeout(() => {
      onCompleteLesson(lessonId, 95);
    }, 900);
  }, [practicePassed, lessonId, onCompleteLesson, recommendation]);

  useEffect(() => {
    return () => {
      if (demoTimerRef.current) window.clearTimeout(demoTimerRef.current);
      if (pitchTimerRef.current) window.clearInterval(pitchTimerRef.current);
      if (completeNavTimerRef.current) window.clearTimeout(completeNavTimerRef.current);
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
      }
      vibexAudio.stopTanpuraDrone();
      vibexAudio.stopPitchTracking();
    };
  }, []);

  const handleChangeSequence = useCallback((steps: BansuriSwaraStep[]) => {
    setCustomSwarasOverride(steps);
    setStepIdx(0);
  }, []);

  const showToast = useCallback((message: string, tone: ToastTone) => {
    setToast({ message, tone });
  }, []);

  const playCustomSequence = (sequence: BansuriSwaraStep[], customStepDelayMs?: number) => {
    if (demoTimerRef.current) window.clearTimeout(demoTimerRef.current);
    if (!sequence || sequence.length === 0) return;
    setIsPlayingDemo(true);
    let idx = 0;

    const stepDelayMs =
      customStepDelayMs ??
      (lessonNumber === 66
        ? Math.max(180, Math.round(620 / taanSpeed))
        : lessonNumber === 68
        ? gharanaStyle === 'maihar'
          ? 560
          : 1120
        : lessonNumber === 69 && concertPhase === 'jhala'
        ? 340
        : lesson.mode === 'taan'
        ? 380
        : lesson.mode === 'jhala'
        ? 340
        : lesson.mode === 'layakari'
        ? 460
        : lesson.mode === 'tihai'
        ? 520
        : lesson.mode === 'jor'
        ? 680
        : lesson.mode === 'alap' || lesson.mode === 'andolan'
        ? 1450
        : lesson.mode === 'meend'
        ? 1250
        : 1050);

    const playNext = () => {
      if (idx >= sequence.length) {
        setIsPlayingDemo(false);
        setStepIdx(0);
        return;
      }
      setStepIdx(idx);
      const sw = sequence[idx];
      vibexAudio.playInstrumentNote(
        'bansuri',
        sw.freq * pitchScale,
        Math.min(1800, Math.max(220, stepDelayMs * 0.9))
      );
      const nextDelay =
        customStepDelayMs ??
        (lesson.mode === 'vilambit_drut'
          ? idx < Math.floor(sequence.length / 2)
            ? 1250
            : 440
          : lesson.mode === 'concert' ||
            lesson.mode === 'improvisation' ||
            lesson.mode === 'mastery'
          ? lessonNumber === 69 && concertPhase === 'alap'
            ? 1100
            : 600
          : stepDelayMs);
      idx += 1;
      demoTimerRef.current = window.setTimeout(playNext, nextDelay);
    };

    playNext();
  };

  const handlePlayDemo = () => {
    playCustomSequence(activeTargetSwaras);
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
        showToast('Microphone unavailable. Please allow mic access to verify notes.', 'neutral');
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
        const targetFreq = activeSwara.freq * pitchScale;
        const cents = 1200 * Math.log2(result.frequency / targetFreq);
        if (Math.abs(cents) <= 45) {
          setHoldProgressSec((prev) => {
            const next = prev + 0.2;
            if (next >= lesson.targetDurationSec) {
              setPracticePassed(true);
              showToast(`Excellent! Correct Swar ${activeSwara.swara}.`, 'success');
            } else {
              showToast('Hold the note a little longer.', 'success');
            }
            return next;
          });
        } else if (cents < -45) {
          showToast('Adjust your finger seal and airflow.', 'correction');
        } else {
          showToast('Try blowing more gently.', 'correction');
        }
      }, 200);
    } else {
      showToast('Posture ready! Keep shoulders relaxed and flute gently angled.', 'neutral');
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
      showToast('Unable to verify posture — camera permission denied.', 'neutral');
    }
  };

  const activeTheme = getSwaraStyle(activeSwara.swara);

  return (
    <AdventureLessonShell
      instrument="bansuri"
      lessonNumber={lesson.lessonNumber}
      totalLessons={ALL_BANSURI_LESSONS.length}
      lessonTitle={lesson.title}
      lessonIntro={lesson.shortExplanation}
      xpReward={100 + lesson.lessonNumber * 10}
      onBackToMap={onBackToMap}
      aiFeedbackMessage={toast?.message || null}
      aiFeedbackTone={toast?.tone || 'neutral'}
      micActive={isPracticing}
    >
      <div data-testid="bansuri-interactive-lesson" className="flex flex-col gap-3.5">
        {/* Top Bar: Colorful Swar Guide + Camera Posture Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          {/* Colorful Swar Guide (only Swaras used in this lesson) */}
          <div data-testid="bansuri-swar-guide" className="flex flex-wrap items-center gap-1.5">
            {uniqueSwaras.map((sw) => {
              const st = getSwaraStyle(sw.swara);
              const isActive = activeSwara.swara === sw.swara;
              return (
                <button
                  key={sw.swara}
                  type="button"
                  onClick={() => {
                    const targetIdx = activeTargetSwaras.findIndex((x) => x.swara === sw.swara);
                    if (targetIdx >= 0) setStepIdx(targetIdx);
                    vibexAudio.playInstrumentNote('bansuri', sw.freq * pitchScale, 750);
                  }}
                  style={{
                    backgroundColor: st.bg,
                    color: st.text,
                    borderColor: st.border,
                    boxShadow: isActive ? `0 0 18px ${st.glow}` : undefined,
                  }}
                  className={`px-3.5 py-1 rounded-full border-2 text-xs font-black transition-transform cursor-pointer ${
                    isActive ? 'scale-110 ring-2 ring-white' : 'opacity-85 hover:opacity-100'
                  }`}
                >
                  {sw.swara}
                </button>
              );
            })}
          </div>

          {/* Optional Posture Camera Button */}
          {lesson.requiresCamera && (
            <button
              type="button"
              data-testid="bansuri-lesson-camera-btn"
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
          )}
        </div>

        {/* Compact Lesson-Specific Professional Interactive Controls (Lessons 66–70) */}
        {lessonNumber === 66 && (
          <div data-testid="bansuri-taan-trainer" className="flex flex-wrap items-center justify-between gap-2 px-1">
            <div className="flex flex-wrap items-center gap-1.5">
              {([
                { id: '5note', label: '5-Note Vakra' },
                { id: '6note', label: '6-Note Skip' },
                { id: '7note', label: '7-Note Teentaal' },
              ] as const).map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setTaanPattern(p.id);
                    setStepIdx(0);
                  }}
                  className={`px-3 py-1 rounded-full text-xs font-extrabold border cursor-pointer transition-colors ${
                    taanPattern === p.id
                      ? 'bg-[#F4607B] text-white border-[#FECDD3]'
                      : 'bg-white/10 text-purple-100 border-white/20 hover:bg-white/20'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-1.5">
              {([
                { spd: 1, label: '1× Vilambit' },
                { spd: 2, label: '2× Dugun' },
                { spd: 4, label: '4× Chaugun' },
              ] as const).map((s) => (
                <button
                  key={s.spd}
                  type="button"
                  onClick={() => setTaanSpeed(s.spd)}
                  className={`px-2.5 py-1 rounded-full text-xs font-black border cursor-pointer ${
                    taanSpeed === s.spd
                      ? 'bg-[#F6D781] text-[#2E1065] border-white'
                      : 'bg-white/10 text-purple-100 border-white/20'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {lessonNumber === 67 && (
          <div data-testid="bansuri-size-comparison" className="flex flex-wrap items-center justify-between gap-2 px-1">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setFluteSize('c_medium');
                  showToast('C Natural Medium (~49 cm): focused lip aperture & crisp middle register.', 'neutral');
                }}
                className={`px-3 py-1 rounded-full text-xs font-extrabold border cursor-pointer ${
                  fluteSize === 'c_medium'
                    ? 'bg-[#38BDF8] text-white border-white'
                    : 'bg-white/10 text-purple-100 border-white/20'
                }`}
              >
                C Medium (Sa = C4 · Compact)
              </button>
              <button
                type="button"
                onClick={() => {
                  setFluteSize('e_bass');
                  showToast('E Bass (~76 cm): wider breath column & relaxed embouchure for deep register.', 'neutral');
                }}
                className={`px-3 py-1 rounded-full text-xs font-extrabold border cursor-pointer ${
                  fluteSize === 'e_bass'
                    ? 'bg-[#F6D781] text-[#2E1065] border-white'
                    : 'bg-white/10 text-purple-100 border-white/20'
                }`}
              >
                E Bass (Sa = E3 · Deep Bass)
              </button>
            </div>
          </div>
        )}

        {lessonNumber === 68 && (
          <div data-testid="bansuri-gharana-comparison" className="flex flex-wrap items-center gap-2 px-1">
            <button
              type="button"
              onClick={() => {
                setGharanaStyle('maihar');
                setStepIdx(0);
                showToast('Maihar Gharana: crisp tantrakari phrasing, rhythmic precision & clean taans.', 'neutral');
              }}
              className={`px-3 py-1 rounded-full text-xs font-extrabold border cursor-pointer ${
                gharanaStyle === 'maihar'
                  ? 'bg-[#A855F7] text-white border-[#F6D781]'
                  : 'bg-white/10 text-purple-100 border-white/20'
              }`}
            >
              Maihar Style (Tantrakari)
            </button>
            <button
              type="button"
              onClick={() => {
                setGharanaStyle('benares');
                setStepIdx(0);
                showToast('Benares Gharana: lyrical gayaki-ang meend, kan & vocal ornament flow.', 'neutral');
              }}
              className={`px-3 py-1 rounded-full text-xs font-extrabold border cursor-pointer ${
                gharanaStyle === 'benares'
                  ? 'bg-[#F4607B] text-white border-[#FEF08A]'
                  : 'bg-white/10 text-purple-100 border-white/20'
              }`}
            >
              Benares Style (Gayaki)
            </button>
          </div>
        )}

        {lessonNumber === 69 && (
          <div data-testid="bansuri-concert-simulator" className="flex flex-wrap items-center justify-between gap-2 px-1">
            <div className="flex flex-wrap items-center gap-1.5">
              {(['alap', 'jor', 'jhala', 'bandish', 'tihai'] as const).map((phase) => (
                <button
                  key={phase}
                  type="button"
                  onClick={() => {
                    setConcertPhase(phase);
                    setStepIdx(0);
                  }}
                  className={`px-2.5 py-1 rounded-full text-xs font-extrabold capitalize border cursor-pointer ${
                    concertPhase === phase
                      ? 'bg-[#F6D781] text-[#2E1065] border-white'
                      : 'bg-white/10 text-purple-100 border-white/20'
                  }`}
                >
                  {phase}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                if (tanpuraOn) {
                  vibexAudio.stopTanpuraDrone();
                  setTanpuraOn(false);
                } else {
                  vibexAudio.startTanpuraDrone('C4');
                  setTanpuraOn(true);
                  showToast('Tanpura drone (Sa–Pa) active. Keep continuous breath flow.', 'neutral');
                }
              }}
              className={`px-3 py-1 rounded-full text-xs font-black border cursor-pointer ${
                tanpuraOn
                  ? 'bg-[#78C681] text-white border-white'
                  : 'bg-white/10 text-purple-100 border-white/20'
              }`}
            >
              {tanpuraOn ? 'Tanpura On' : 'Tanpura Drone'}
            </button>
          </div>
        )}

        {lessonNumber === 70 && (
          <div data-testid="bansuri-teaching-studio" className="flex flex-wrap items-center gap-1.5 px-1">
            {[
              { step: 0, label: '1. Posture & Breath', note: 'Teach relaxed spine, flat finger pads & slow belly breathing first.' },
              { step: 1, label: '2. First Sa & Seals', note: 'Ensure airtight pad seals on holes 1–3 before introducing faster notes.' },
              { step: 2, label: '3. Alap & Meend', note: 'Break smooth glides down into single adjacent-hole slides.' },
              { step: 3, label: '4. Taans & Ornaments', note: 'Build 5-note vakra clarity slowly before doubling tempo.' },
            ].map((item) => {
              const checked = reviewedTeachSteps.includes(item.step);
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => {
                    setReviewedTeachSteps((prev) =>
                      prev.includes(item.step) ? prev : [...prev, item.step]
                    );
                    showToast(item.note, 'neutral');
                  }}
                  className={`px-2.5 py-1 rounded-full text-xs font-extrabold border cursor-pointer ${
                    checked
                      ? 'bg-[#78C681] text-white border-white/80'
                      : 'bg-white/10 text-purple-100 border-white/20'
                  }`}
                >
                  {checked ? '✓ ' : ''}{item.label}
                </button>
              );
            })}
          </div>
        )}

        {lessonNumber >= 74 && (
          <BansuriCreativeMasteryStudios
            lessonNumber={lessonNumber}
            onChangeSequence={handleChangeSequence}
            onToast={showToast}
            onPlayCustomSequence={playCustomSequence}
          />
        )}

        {/* Centerpiece: Falling Swar Tiles + Glowing Hit Line + 6-Hole Bamboo Bansuri */}
        <div className="relative rounded-3xl bg-[#150C38]/85 border border-[#A48BFF]/35 p-3 sm:p-4 overflow-hidden shadow-inner">
          {/* Falling Swar Lanes & Upcoming Tiles */}
          <div className="relative w-full max-w-[740px] mx-auto h-28 sm:h-32 overflow-hidden">
            {/* Vertical Translucent Hole Lanes */}
            {FLUTE_HOLE_X_PCT.map((xPct, i) => (
              <div
                key={`lane-${i}`}
                style={{ left: `${xPct}%` }}
                className="absolute inset-y-0 -translate-x-1/2 w-8 sm:w-10 bg-white/[0.04] border-x border-white/[0.06]"
              />
            ))}

            {/* Active Lane Highlight Beam */}
            <div
              style={{
                left: `${activeTheme.laneX}%`,
                background: `linear-gradient(to top, ${activeTheme.glow}, transparent)`,
              }}
              className="absolute inset-y-0 -translate-x-1/2 w-10 sm:w-12 opacity-40 transition-all duration-300"
            />

            {/* Falling Swar Tiles (Ma strictly uses half-width orange tile rule) */}
            {fallingTiles.map(({ sw, offset, globalIndex, theme: tileTheme, isLong, isMa }) => {
              const bottomPct = offset * 24 + 4;
              const tileHeight = isLong && offset === 0 ? 46 : 30;
              return (
                <div
                  key={`${sw.swara}-${globalIndex}`}
                  style={{
                    left: `${tileTheme.laneX}%`,
                    bottom: `${bottomPct}%`,
                    height: `${tileHeight}px`,
                  }}
                  className="absolute -translate-x-1/2 w-10 sm:w-11 flex items-center justify-start transition-all duration-300"
                >
                  {isMa ? (
                    /* Global Bansuri Ma Rule: strictly left 50% orange tile, right half absent */
                    <div
                      data-testid="bansuri-lesson-ma-half-tile"
                      style={{
                        backgroundColor: tileTheme.bg,
                        color: tileTheme.text,
                        boxShadow: offset === 0 ? `0 0 18px ${tileTheme.glow}` : undefined,
                      }}
                      className="w-1/2 h-full rounded-l-full flex items-center justify-center text-[11px] font-black overflow-hidden"
                    >
                      Ma
                    </div>
                  ) : (
                    <div
                      style={{
                        backgroundColor: tileTheme.bg,
                        color: tileTheme.text,
                        borderColor: tileTheme.border,
                        boxShadow: offset === 0 ? `0 0 18px ${tileTheme.glow}` : undefined,
                      }}
                      className={`w-full h-full rounded-full border-2 flex items-center justify-center text-xs font-black ${
                        offset === 0 && isLong ? 'animate-pulse' : ''
                      }`}
                    >
                      {sw.swara}
                    </div>
                  )}
                </div>
              );
            })}

            {/* Bright Horizontal Hit Line */}
            <div className="absolute bottom-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-white to-transparent shadow-[0_0_12px_#38BDF8]" />
          </div>

          {/* Interactive 6-Hole Bamboo Bansuri */}
          <div className="relative w-full py-3 flex items-center justify-center">
            <div
              className={`relative w-full aspect-[5/1] flex items-center justify-center transition-all duration-300 ${
                lessonNumber === 67 && fluteSize === 'c_medium'
                  ? 'max-w-[540px]'
                  : 'max-w-[740px]'
              }`}
            >
              <img
                src="/assets/instruments/bansuri-3d.png"
                alt="6-Hole Bamboo Bansuri"
                className="w-full h-full object-contain drop-shadow-[0_12px_28px_rgba(56,189,248,0.28)] transition-transform duration-300"
              />

              {/* Blowing Hole Focus Indicator for Embouchure Lesson */}
              {lesson.mode === 'embouchure' && (
                <div
                  style={{ left: '16.5%' }}
                  className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border-2 border-[#38BDF8] bg-[#38BDF8]/30 animate-pulse"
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
                      className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 sm:w-7 sm:h-7 rounded-full border-2 border-[#38BDF8] overflow-hidden flex items-stretch shadow-[0_0_14px_rgba(56,189,248,0.75)] transition-all duration-200"
                    >
                      <span className="w-1/2 h-full bg-[#38BDF8]" />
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
                    className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 sm:w-7 sm:h-7 rounded-full border-2 transition-all ${
                      lesson.mode === 'meend' || lesson.mode === 'andolan'
                        ? 'duration-700'
                        : 'duration-200'
                    } ${
                      isClosed
                        ? practicePassed
                          ? 'bg-[#78C681] border-white shadow-[0_0_16px_#78C681]'
                          : `bg-[#2DD4BF] border-white shadow-[0_0_16px_#2DD4BF] ${
                              lesson.mode === 'gamak' || lesson.mode === 'andolan'
                                ? 'animate-pulse'
                                : ''
                            }`
                        : 'bg-[#2A170D]/90 border-white/40'
                    }`}
                  />
                );
              })}
            </div>
          </div>

          {/* Optional Camera Preview & Hold Progress */}
          {(cameraActive || (isPracticing && lesson.requiresMic)) && (
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
              {isPracticing && lesson.requiresMic && (
                <div className="flex-1 min-w-[200px] space-y-1">
                  <div className="flex justify-between text-xs font-bold text-purple-100">
                    <span>Hold {activeSwara.swara}</span>
                    <span>
                      {Math.min(lesson.targetDurationSec, holdProgressSec).toFixed(1)}s /{' '}
                      {lesson.targetDurationSec}s
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-white/15 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#2DD4BF] to-[#78C681] transition-all duration-200"
                      style={{
                        width: `${Math.min(100, (holdProgressSec / lesson.targetDurationSec) * 100)}%`,
                      }}
                    />
                  </div>
                </div>
              )}

              {cameraActive && (
                <div className="w-36 h-24 rounded-2xl overflow-hidden border-2 border-[#38BDF8]/60 bg-black shrink-0">
                  <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
                </div>
              )}
            </div>
          )}
        </div>

        {/* Simple Lesson Action Bar: Listen / Start Practice */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <button
            type="button"
            onClick={handlePlayDemo}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-gradient-to-b from-[#38BDF8] to-[#0284C7] text-white font-extrabold text-xs sm:text-sm shadow-md cursor-pointer"
          >
            {isPlayingDemo ? <Volume2 className="w-4 h-4 animate-pulse" /> : <Play className="w-4 h-4" />}
            <span>{isPlayingDemo ? 'Listening...' : 'Listen'}</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              data-testid="bansuri-start-practice-btn"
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

            {recommendation && (practicePassed || isAlreadyCompleted) && (
              <button
                type="button"
                data-testid="lesson-song-next-btn"
                onClick={() => setShowEchoPopup(true)}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-2xl bg-gradient-to-r from-[#F6D781] to-[#F4607B] text-[#1E104E] font-black text-xs sm:text-sm shadow-lg hover:brightness-105 cursor-pointer"
              >
                <span>Next</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {recommendation && showEchoPopup && (
        <EchoSongRecommendationPopup
          recommendation={recommendation}
          onLearnSong={(songId) => {
            setShowEchoPopup(false);
            if (onNavigateToSong) {
              onNavigateToSong(songId);
            }
          }}
          onBackToMap={onBackToMap}
          onClose={() => setShowEchoPopup(false)}
        />
      )}
    </AdventureLessonShell>
  );
};
