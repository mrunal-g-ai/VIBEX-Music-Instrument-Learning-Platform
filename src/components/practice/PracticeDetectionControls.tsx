/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Practice Studio Real-Time Audio & Optional Camera Detection Controls
 *
 * Strictly enforces per-instrument capabilities:
 *  - Guitar, Violin, Bansuri: Camera + Microphone enabled
 *  - Piano (keyboard): Microphone ONLY (Camera completely disabled)
 */

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Camera,
  CameraOff,
  Maximize2,
  Mic,
  MicOff,
  Minimize2,
  Move,
  Sparkles,
  X,
} from 'lucide-react';
import { InstrumentType } from '../../types/vibex';
import { VibexAudioEngine } from '../../services/audioEngine';
import {
  DetectionStatusColor,
  estimateBansuriBreathConsistency,
  getInstrumentDetectionConfig,
} from '../../services/detectionConfig';
import {
  combineAudioAndVisionEvaluation,
  ComparisonResultLabel,
  computeAudioRms,
  evaluateAudioDetectionFrame,
  evaluatePolyphonicChordFrame,
  TimingStatus,
} from '../../services/practiceDetectionEvaluator';
import { detectMicrotonalSwara } from '../../services/polyphonicChordAnalyzer';
import {
  DynamicMediaPipeLoader,
  VisionBiomechanicsService,
  VisionCameraManager,
} from '../../services/visionBiomechanicsService';
import {
  buildVisionOverlayStatus,
  drawVisionOverlay,
  estimateInstrumentRegion,
  extractHandOverlayGeometry,
  smoothLandmarks,
  VisionOverlayStatus,
} from '../../services/practiceVisionOverlay';
import { vibexApiClient } from '../../services/vibexApiClient';
import { LandmarkList } from '../../types/vision';

export interface PracticeDetectionControlsProps {
  instrument: InstrumentType;
  /** Expected target note names for the current active exercise step */
  expectedNotes: string[];
  /** Human-readable expected note/finger target for comparison inside the camera preview */
  expectedTargetLabel?: string;
  /** Sa reference frequency in Hz for Bansuri swara comparison (default C4 = 261.63 Hz) */
  saFrequencyHz?: number;
  /** Timestamp (performance.now()) when the current step started */
  stepStartedAtMs: number;
}

interface FeedbackBadgeState {
  color: DetectionStatusColor;
  message: string;
}

interface LiveNoteStatus {
  expected: string;
  detected: string;
  centsDeviation?: number;
  timing?: TimingStatus;
  breathConsistency?: 'Steady' | 'Fluctuating' | 'Insufficient data';
  result: ComparisonResultLabel;
  color: DetectionStatusColor;
}

function getFeedbackColorClasses(color: DetectionStatusColor): string {
  switch (color) {
    case 'GREEN':
      return 'bg-[#22C55E]/22 border-[#22C55E]/70 text-[#BBF7D0]';
    case 'RED':
      return 'bg-[#EF4444]/22 border-[#EF4444]/75 text-[#FECACA]';
    case 'YELLOW':
      return 'bg-[#F59E0B]/22 border-[#F59E0B]/75 text-[#FDE68A]';
    case 'GREY':
    default:
      return 'bg-white/12 border-white/25 text-white/85';
  }
}

export const PracticeDetectionControls: React.FC<PracticeDetectionControlsProps> = ({
  instrument,
  expectedNotes,
  expectedTargetLabel,
  saFrequencyHz = 261.63,
  stepStartedAtMs,
}) => {
  const detectionConfig = useMemo(
    () => getInstrumentDetectionConfig(instrument),
    [instrument]
  );

  // Microphone state
  const [isMicActive, setIsMicActive] = useState<boolean>(false);
  const [showMicPrompt, setShowMicPrompt] = useState<boolean>(false);

  // Camera preview state (never enabled for Piano)
  const [isPreviewOpen, setIsPreviewOpen] = useState<boolean>(false);
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [isCameraActive, setIsCameraActive] = useState<boolean>(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [visionModelNotice, setVisionModelNotice] = useState<string | null>(null);

  // AI Mentor coaching state
  const [mentorTip, setMentorTip] = useState<string | null>(null);
  const [isAskingMentor, setIsAskingMentor] = useState<boolean>(false);

  // Draggable offset for movable floating preview
  const [dragOffset, setDragOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const dragStateRef = useRef<{
    dragging: boolean;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
  }>({ dragging: false, startX: 0, startY: 0, originX: 0, originY: 0 });

  const expectedDisplay = useMemo(
    () => expectedTargetLabel || (expectedNotes.length > 0 ? expectedNotes.join(' + ') : '—'),
    [expectedTargetLabel, expectedNotes]
  );

  const [visionStatus, setVisionStatus] = useState<VisionOverlayStatus>(() =>
    buildVisionOverlayStatus({
      isCameraActive: false,
      instrument,
      hands: [],
      instrumentBox: null,
      biomechanics: null,
      expectedLabel: expectedDisplay,
    })
  );

  const [feedback, setFeedback] = useState<FeedbackBadgeState | null>(null);
  const [liveNoteStatus, setLiveNoteStatus] = useState<LiveNoteStatus | null>(null);

  const feedbackTimeoutRef = useRef<number | null>(null);
  const audioLoopRef = useRef<number | null>(null);
  const audioBufferRef = useRef<Float32Array>(new Float32Array(2048));
  const magBufferRef = useRef<Float32Array>(new Float32Array(1024));
  const bansuriRmsHistoryRef = useRef<number[]>([]);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cameraManagerRef = useRef<VisionCameraManager | null>(null);
  const visionIntervalRef = useRef<number | null>(null);
  const poseInstanceRef = useRef<any>(null);
  const handsInstanceRef = useRef<any>(null);

  const latestPoseRef = useRef<LandmarkList | undefined>(undefined);
  const smoothedLeftHandRef = useRef<LandmarkList | undefined>(undefined);
  const smoothedRightHandRef = useRef<LandmarkList | undefined>(undefined);

  const visionPositionRef = useRef(visionStatus.position);
  visionPositionRef.current = visionStatus.position;
  const expectedNotesRef = useRef<string[]>(expectedNotes);
  expectedNotesRef.current = expectedNotes;
  const expectedDisplayRef = useRef<string>(expectedDisplay);
  expectedDisplayRef.current = expectedDisplay;
  const stepStartedRef = useRef<number>(stepStartedAtMs);
  stepStartedRef.current = stepStartedAtMs;

  const pushFeedback = useCallback((next: FeedbackBadgeState) => {
    setFeedback(next);
    if (feedbackTimeoutRef.current !== null) {
      window.clearTimeout(feedbackTimeoutRef.current);
    }
    feedbackTimeoutRef.current = window.setTimeout(() => {
      setFeedback(null);
      feedbackTimeoutRef.current = null;
    }, 3400);
  }, []);

  const stopMic = useCallback(() => {
    if (audioLoopRef.current !== null) {
      window.clearInterval(audioLoopRef.current);
      audioLoopRef.current = null;
    }
    VibexAudioEngine.getInstance().stopPitchTracking();
    bansuriRmsHistoryRef.current = [];
    setIsMicActive(false);
    setLiveNoteStatus(null);
  }, []);

  const stopCamera = useCallback(() => {
    if (visionIntervalRef.current !== null) {
      window.clearInterval(visionIntervalRef.current);
      visionIntervalRef.current = null;
    }
    cameraManagerRef.current?.stopCamera();
    latestPoseRef.current = undefined;
    smoothedLeftHandRef.current = undefined;
    smoothedRightHandRef.current = undefined;
    setIsCameraActive(false);
    setVisionModelNotice(null);
    setVisionStatus(
      buildVisionOverlayStatus({
        isCameraActive: false,
        instrument,
        hands: [],
        instrumentBox: null,
        biomechanics: null,
        expectedLabel: expectedDisplayRef.current,
      })
    );
  }, [instrument]);

  // If instrument switches to Piano (cameraEnabled === false), ensure any camera state is stopped
  useEffect(() => {
    if (!detectionConfig.cameraEnabled) {
      setIsPreviewOpen(false);
      stopCamera();
    }
  }, [detectionConfig.cameraEnabled, stopCamera]);

  // Cleanup both streams on unmount
  useEffect(() => {
    return () => {
      if (feedbackTimeoutRef.current !== null) {
        window.clearTimeout(feedbackTimeoutRef.current);
      }
      stopMic();
      stopCamera();
    };
  }, [stopMic, stopCamera]);

  useEffect(() => {
    setVisionStatus((prev) => ({
      ...prev,
      expectedLabel: expectedDisplay,
    }));
  }, [expectedDisplay]);

  // Real-time audio pitch / chord detection loop (runs for all 4 instruments)
  useEffect(() => {
    if (!isMicActive) return;

    const engine = VibexAudioEngine.getInstance();
    const ctx = engine.getAudioContext();
    const sampleRate = ctx.sampleRate || 44100;

    audioLoopRef.current = window.setInterval(() => {
      const targets = expectedNotesRef.current;
      const elapsed = Math.max(0, performance.now() - stepStartedRef.current);

      const buf = audioBufferRef.current;
      engine.getAudioTimeData(buf);
      const rms = computeAudioRms(buf);

      if (instrument === 'bansuri') {
        bansuriRmsHistoryRef.current = [...bansuriRmsHistoryRef.current.slice(-11), rms];
      }

      let evalRes;
      let detectedDisplay = '—';
      let centsVal: number | undefined;

      if (targets.length > 1 && detectionConfig.supportsPolyphonic) {
        const mags = magBufferRef.current;
        engine.getAudioLinearMagnitudes(mags);
        evalRes = evaluatePolyphonicChordFrame({
          magnitudes: mags,
          sampleRate,
          expectedNoteNames: targets,
          stepElapsedMs: elapsed,
        });
        detectedDisplay = evalRes.detectedNote || '—';
      } else {
        const { frequency, clarity } = engine.detectPitchYIN(buf, sampleRate, 0.15);
        const noteInfo = frequency ? engine.frequencyToNote(frequency) : null;

        evalRes = evaluateAudioDetectionFrame({
          instrument,
          rms,
          detectedFreq: frequency,
          clarity,
          detectedNoteName: noteInfo?.noteName || null,
          centsDeviation: noteInfo?.centsDeviation ?? 999,
          expectedNoteNames: targets,
          stepElapsedMs: elapsed,
        });

        centsVal = evalRes.centsDeviation;
        if (evalRes.accepted && noteInfo?.noteName) {
          if (instrument === 'bansuri' && frequency) {
            const swara = detectMicrotonalSwara(frequency, saFrequencyHz);
            detectedDisplay = swara ? `${noteInfo.noteName} (${swara.swaraName})` : noteInfo.noteName;
          } else {
            detectedDisplay = noteInfo.noteName;
          }
        }
      }

      if (evalRes.accepted) {
        const effectiveVisionPos = detectionConfig.cameraEnabled
          ? visionPositionRef.current
          : 'Unable to Assess';
        const unified = combineAudioAndVisionEvaluation(evalRes, effectiveVisionPos);
        const breath =
          instrument === 'bansuri'
            ? estimateBansuriBreathConsistency(bansuriRmsHistoryRef.current)
            : undefined;

        setLiveNoteStatus({
          expected: targets.join('+') || '—',
          detected: detectedDisplay,
          centsDeviation: centsVal,
          timing: evalRes.timingStatus,
          breathConsistency: breath,
          result: unified.resultLabel,
          color: unified.statusColor,
        });

        if (unified.message) {
          pushFeedback({
            color: unified.statusColor,
            message: unified.message,
          });
        }
      }
    }, 110);

    return () => {
      if (audioLoopRef.current !== null) {
        window.clearInterval(audioLoopRef.current);
        audioLoopRef.current = null;
      }
    };
  }, [
    isMicActive,
    instrument,
    detectionConfig.cameraEnabled,
    detectionConfig.supportsPolyphonic,
    saFrequencyHz,
    pushFeedback,
  ]);

  // Real-time MediaPipe Hands + Pose inference + canvas overlay (Guitar, Violin, Bansuri ONLY)
  useEffect(() => {
    if (!detectionConfig.cameraEnabled || !isCameraActive || !isPreviewOpen) {
      if (visionIntervalRef.current !== null) {
        window.clearInterval(visionIntervalRef.current);
        visionIntervalRef.current = null;
      }
      return;
    }

    let cancelled = false;
    let busy = false;

    const startVisionLoop = async () => {
      const { poseAvailable, handsAvailable } = await DynamicMediaPipeLoader.loadScripts(6500);
      if (cancelled) return;

      if (!poseAvailable && !handsAvailable) {
        setVisionModelNotice('On-device hand tracking model unavailable offline.');
        return;
      }
      setVisionModelNotice(null);

      const win = window as any;
      if (poseAvailable && win.Pose && !poseInstanceRef.current) {
        const pose = new win.Pose({
          locateFile: (file: string) =>
            `https://cdn.jsdelivr.net/npm/@mediapipe/pose/${file}`,
        });
        pose.setOptions({ modelComplexity: 0, minDetectionConfidence: 0.55 });
        pose.onResults((results: any) => {
          latestPoseRef.current = results?.poseLandmarks;
        });
        poseInstanceRef.current = pose;
      }

      if (handsAvailable && win.Hands && !handsInstanceRef.current) {
        const hands = new win.Hands({
          locateFile: (file: string) =>
            `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`,
        });
        hands.setOptions({ maxNumHands: 2, minDetectionConfidence: 0.55 });
        hands.onResults((results: any) => {
          const rawHands: LandmarkList[] = results?.multiHandLandmarks || [];
          const handedness = results?.multiHandedness || [];
          let nextLeft: LandmarkList | undefined;
          let nextRight: LandmarkList | undefined;

          rawHands.forEach((lm, idx) => {
            const label = handedness[idx]?.label;
            if (label === 'Left') nextLeft = lm;
            else if (label === 'Right') nextRight = lm;
            else if (!nextLeft) nextLeft = lm;
            else nextRight = lm;
          });

          smoothedLeftHandRef.current = smoothLandmarks(smoothedLeftHandRef.current, nextLeft);
          smoothedRightHandRef.current = smoothLandmarks(smoothedRightHandRef.current, nextRight);
        });
        handsInstanceRef.current = hands;
      }

      visionIntervalRef.current = window.setInterval(async () => {
        if (busy) return;
        const videoEl = videoRef.current;
        const canvasEl = canvasRef.current;
        if (!videoEl || !canvasEl || videoEl.readyState < 2) return;

        busy = true;
        try {
          if (handsInstanceRef.current) {
            await handsInstanceRef.current.send({ image: videoEl });
          }
          if (poseInstanceRef.current) {
            await poseInstanceRef.current.send({ image: videoEl });
          }
        } catch {
          busy = false;
          return;
        }

        const rect = videoEl.getBoundingClientRect();
        const cw = Math.max(240, Math.round(rect.width || 320));
        const ch = Math.max(180, Math.round(rect.height || 240));
        if (canvasEl.width !== cw || canvasEl.height !== ch) {
          canvasEl.width = cw;
          canvasEl.height = ch;
        }

        const handsGeo = [
          extractHandOverlayGeometry(smoothedLeftHandRef.current, 'Left', instrument),
          extractHandOverlayGeometry(smoothedRightHandRef.current, 'Right', instrument),
        ].filter((g): g is NonNullable<typeof g> => g !== null);

        const instrumentBox = estimateInstrumentRegion(instrument, handsGeo);
        const biomechanics = VisionBiomechanicsService.getInstance().evaluateBiomechanics(
          instrument,
          latestPoseRef.current,
          smoothedLeftHandRef.current,
          smoothedRightHandRef.current,
          performance.now()
        );

        const status = buildVisionOverlayStatus({
          isCameraActive: true,
          instrument,
          hands: handsGeo,
          instrumentBox,
          biomechanics,
          expectedLabel: expectedDisplayRef.current,
        });
        setVisionStatus(status);

        const ctx = canvasEl.getContext('2d');
        if (ctx) {
          drawVisionOverlay(ctx, cw, ch, {
            hands: handsGeo,
            instrumentBox,
            positionStatus: status.position,
            mirrored: true,
          });
        }
        busy = false;
      }, 140);
    };

    void startVisionLoop();

    return () => {
      cancelled = true;
      if (visionIntervalRef.current !== null) {
        window.clearInterval(visionIntervalRef.current);
        visionIntervalRef.current = null;
      }
    };
  }, [detectionConfig.cameraEnabled, isCameraActive, isPreviewOpen, instrument]);

  const handleMicButtonClick = () => {
    if (isMicActive) {
      stopMic();
      setShowMicPrompt(false);
      return;
    }
    setShowMicPrompt((v) => !v);
  };

  const handleAllowMic = async () => {
    setShowMicPrompt(false);
    const ok = await VibexAudioEngine.getInstance().startPitchTracking();
    if (!ok) {
      pushFeedback({
        color: 'RED',
        message: 'Microphone permission denied or unavailable.',
      });
      return;
    }
    setIsMicActive(true);
    pushFeedback({
      color: 'GREY',
      message: 'Microphone active (local pitch detection).',
    });
  };

  const handleAllowCamera = async () => {
    if (!detectionConfig.cameraEnabled) return;
    setCameraError(null);
    const targetVideo = videoRef.current;
    if (!targetVideo) return;

    if (!cameraManagerRef.current) {
      cameraManagerRef.current = new VisionCameraManager();
    }
    const res = await cameraManagerRef.current.startCamera(targetVideo, {
      width: 640,
      height: 480,
      facingMode: 'user',
    });

    if (!res.success) {
      setCameraError(res.errorMessage || 'Camera permission denied.');
      return;
    }

    setIsCameraActive(true);
    setVisionStatus(
      buildVisionOverlayStatus({
        isCameraActive: true,
        instrument,
        hands: [],
        instrumentBox: null,
        biomechanics: null,
        expectedLabel: expectedDisplayRef.current,
      })
    );
    pushFeedback({
      color: 'GREY',
      message: 'Camera active (processed locally, not recorded).',
    });
  };

  const handleClosePreview = () => {
    setIsPreviewOpen(false);
    setDragOffset({ x: 0, y: 0 });
    stopCamera();
  };

  const handleAskMentor = async () => {
    if (!feedback || isAskingMentor) return;
    setIsAskingMentor(true);
    setMentorTip(null);
    const contextText = [
      `Expected: ${expectedDisplay}`,
      liveNoteStatus ? `Detected audio: ${liveNoteStatus.detected}` : null,
      typeof liveNoteStatus?.centsDeviation === 'number'
        ? `Pitch deviation: ${liveNoteStatus.centsDeviation} cents`
        : null,
      `Detection feedback: ${feedback.message}`,
      detectionConfig.cameraEnabled && isCameraActive
        ? `Posture: ${visionStatus.position}${visionStatus.correction ? ` (${visionStatus.correction})` : ''}`
        : null,
      'Give one concise coaching correction.',
    ]
      .filter(Boolean)
      .join(' | ');

    const res = await vibexApiClient.requestDetectionCoaching({
      instrument,
      exerciseName: expectedDisplay,
      questionOrContext: contextText,
    });
    setIsAskingMentor(false);
    if (!res.ok || !res.data?.response) {
      setMentorTip(res.error || 'AI Mentor unavailable right now.');
      return;
    }
    setMentorTip(res.data.response);
  };

  const handleDragStart = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    dragStateRef.current = {
      dragging: true,
      startX: e.clientX,
      startY: e.clientY,
      originX: dragOffset.x,
      originY: dragOffset.y,
    };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handleDragMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.dragging) return;
    const dx = e.clientX - dragStateRef.current.startX;
    const dy = e.clientY - dragStateRef.current.startY;
    setDragOffset({
      x: Math.max(-420, Math.min(80, dragStateRef.current.originX + dx)),
      y: Math.max(-420, Math.min(120, dragStateRef.current.originY + dy)),
    });
  };

  const handleDragEnd = () => {
    dragStateRef.current.dragging = false;
  };

  return (
    <div className="relative flex flex-wrap items-center gap-2">
      {/* Compact Microphone Toggle (All 4 Instruments) */}
      <button
        type="button"
        data-testid="practice-mic-btn"
        aria-label={isMicActive ? 'Stop microphone detection' : 'Enable microphone audio detection'}
        aria-pressed={isMicActive}
        title={isMicActive ? 'Mic On (click to stop)' : 'Audio Detection (Mic)'}
        onClick={handleMicButtonClick}
        className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all cursor-pointer ${
          isMicActive
            ? 'bg-[#0EA5E9] text-white border-[#BAE6FD] shadow-[0_0_14px_rgba(14,165,233,0.65)]'
            : 'bg-white/12 text-white/85 border-white/20 hover:bg-white/20'
        }`}
      >
        {isMicActive ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
      </button>

      {/* ONE Small Camera Icon (Guitar, Violin, Bansuri ONLY; completely absent for Piano) */}
      {detectionConfig.cameraEnabled && (
        <button
          type="button"
          data-testid="practice-camera-btn"
          aria-label={isPreviewOpen ? 'Close camera preview' : 'Open optional camera preview'}
          aria-pressed={isCameraActive}
          title={isCameraActive ? 'Camera On' : 'Optional Camera Preview'}
          onClick={() => {
            if (isPreviewOpen) {
              handleClosePreview();
            } else {
              setIsPreviewOpen(true);
            }
          }}
          className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all cursor-pointer ${
            isCameraActive
              ? 'bg-[#79C9A5] text-[#103616] border-white shadow-[0_0_12px_rgba(120,198,129,0.6)]'
              : 'bg-white/12 text-white/85 border-white/20 hover:bg-white/20'
          }`}
        >
          <Camera className="w-4 h-4" />
        </button>
      )}

      {/* Compact Real-Time Musical Note Status */}
      {isMicActive && liveNoteStatus && (
        <div
          data-testid="practice-note-status"
          data-status-color={liveNoteStatus.color}
          className={`flex flex-wrap items-center gap-2 px-3 py-1 rounded-full border text-[11px] font-bold ${getFeedbackColorClasses(
            liveNoteStatus.color
          )}`}
        >
          <span>
            Expected: <strong className="text-white">{liveNoteStatus.expected}</strong>
          </span>
          <span>
            Detected: <strong className="text-white">{liveNoteStatus.detected}</strong>
          </span>
          {typeof liveNoteStatus.centsDeviation === 'number' && (
            <span>
              ({liveNoteStatus.centsDeviation >= 0 ? '+' : ''}
              {liveNoteStatus.centsDeviation} cents)
            </span>
          )}
          {liveNoteStatus.timing && <span>· {liveNoteStatus.timing}</span>}
          {liveNoteStatus.breathConsistency && (
            <span>· Breath: {liveNoteStatus.breathConsistency}</span>
          )}
          <span className="font-black">· {liveNoteStatus.result}</span>
        </div>
      )}

      {/* Concise 4-Color Detection Feedback Pill + Optional AI Mentor Coaching */}
      {feedback && (
        <div className="flex flex-wrap items-center gap-1.5">
          <span
            data-testid="practice-detection-feedback"
            data-status-color={feedback.color}
            className={`px-3 py-1 rounded-full text-[11px] font-extrabold border ${getFeedbackColorClasses(
              feedback.color
            )}`}
          >
            {feedback.message}
          </span>
          {(feedback.color === 'RED' || feedback.color === 'YELLOW') && (
            <button
              type="button"
              data-testid="practice-ask-mentor-btn"
              onClick={() => void handleAskMentor()}
              disabled={isAskingMentor}
              className="px-2.5 py-1 rounded-full bg-white/12 hover:bg-white/20 border border-white/25 text-[10px] font-black text-white inline-flex items-center gap-1 cursor-pointer"
            >
              <Sparkles className="w-3 h-3 text-[#FFF1A8]" />
              <span>{isAskingMentor ? 'Asking...' : 'Ask Mentor'}</span>
            </button>
          )}
        </div>
      )}

      {mentorTip && (
        <span
          data-testid="practice-mentor-tip"
          className="px-3 py-1 rounded-full bg-[#183B63]/45 border border-white/25 text-[11px] font-semibold text-white/95"
        >
          {mentorTip}
        </span>
      )}

      {/* Brief Microphone Privacy/Permission Popover */}
      {showMicPrompt && !isMicActive && (
        <div
          data-testid="practice-mic-permission-prompt"
          className="absolute bottom-12 left-0 w-64 rounded-2xl bg-[#1E194D] border border-white/25 p-3 shadow-2xl z-40 text-xs text-white flex flex-col gap-2"
        >
          <p className="text-white/90 leading-snug">
            Microphone listens locally to check pitch &amp; timing. Audio is never uploaded.
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              data-testid="practice-mic-allow-btn"
              onClick={() => void handleAllowMic()}
              className="px-3 py-1 rounded-full bg-[#0EA5E9] text-white font-black cursor-pointer"
            >
              Allow Mic
            </button>
            <button
              type="button"
              onClick={() => setShowMicPrompt(false)}
              className="px-3 py-1 rounded-full bg-white/12 text-white/80 font-bold cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Movable & Expandable Floating Camera Preview (Guitar, Violin, Bansuri ONLY) */}
      {detectionConfig.cameraEnabled && isPreviewOpen && (
        <div
          data-testid="practice-camera-preview"
          style={{
            transform: `translate(${dragOffset.x}px, ${dragOffset.y}px)`,
          }}
          className={`fixed bottom-24 right-4 sm:right-6 xl:bottom-6 xl:right-6 z-40 rounded-2xl bg-[#1E194D]/96 border border-white/25 p-3 shadow-2xl backdrop-blur-xl flex flex-col gap-2.5 text-white transition-[width] duration-200 ${
            isExpanded ? 'w-[92vw] sm:w-[440px]' : 'w-64 sm:w-72'
          }`}
        >
          {/* Draggable Header */}
          <div
            onPointerDown={handleDragStart}
            onPointerMove={handleDragMove}
            onPointerUp={handleDragEnd}
            className="flex items-center justify-between gap-2 cursor-move select-none"
          >
            <span className="text-[11px] font-black flex items-center gap-1.5">
              <Move className="w-3 h-3 text-white/50" />
              <span
                className={`w-2 h-2 rounded-full ${
                  isCameraActive ? 'bg-[#79C9A5]' : 'bg-white/40'
                }`}
              />
              <span>{isCameraActive ? 'Camera ON · AI Vision' : 'Camera OFF'}</span>
            </span>

            <div className="flex items-center gap-1">
              <button
                type="button"
                data-testid="practice-camera-expand-btn"
                aria-label={isExpanded ? 'Compact camera preview' : 'Expand camera preview'}
                onClick={() => setIsExpanded((v) => !v)}
                className="w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
              >
                {isExpanded ? (
                  <Minimize2 className="w-3 h-3" />
                ) : (
                  <Maximize2 className="w-3 h-3" />
                )}
              </button>
              <button
                type="button"
                data-testid="practice-camera-close-btn"
                aria-label="Close camera preview"
                onClick={handleClosePreview}
                className="w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div
            className={`relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-black border border-white/15 ${
              isCameraActive ? 'block' : 'hidden'
            }`}
          >
            <video
              ref={videoRef}
              playsInline
              muted
              autoPlay
              className="w-full h-full object-cover scale-x-[-1]"
            />
            <canvas
              ref={canvasRef}
              data-testid="practice-vision-canvas"
              className="absolute inset-0 w-full h-full pointer-events-none"
            />
          </div>

          {!isCameraActive && (
            <div className="flex flex-col gap-2 text-[11px] text-white/85">
              <p className="leading-snug">
                Camera runs on-device to visualize hands, posture &amp; instrument alignment. No
                video is recorded or uploaded.
              </p>
              {cameraError && (
                <p data-testid="practice-camera-error" className="text-[#FFB4C2] font-bold">
                  {cameraError}
                </p>
              )}
              <button
                type="button"
                data-testid="practice-camera-allow-btn"
                onClick={() => void handleAllowCamera()}
                className="px-3 py-1.5 rounded-full bg-[#79C9A5] text-[#103616] font-black text-xs cursor-pointer"
              >
                Allow Camera
              </button>
            </div>
          )}

          {/* Compact Detection Status & Expected vs Detected Comparison */}
          <div
            data-testid="practice-vision-status"
            className="rounded-xl bg-black/30 border border-white/12 px-2.5 py-2 text-[10px] flex flex-col gap-1"
          >
            <div className="grid grid-cols-2 gap-x-2 gap-y-0.5 font-semibold">
              <span>
                Camera:{' '}
                <strong className={visionStatus.camera === 'Active' ? 'text-[#79C9A5]' : 'text-white/60'}>
                  {visionStatus.camera}
                </strong>
              </span>
              <span>
                Instrument:{' '}
                <strong className={visionStatus.instrument === 'Detected' ? 'text-[#79C9A5]' : 'text-white/60'}>
                  {visionStatus.instrument}
                </strong>
              </span>
              <span>
                Hand:{' '}
                <strong className={visionStatus.hand === 'Detected' ? 'text-[#79C9A5]' : 'text-white/60'}>
                  {visionStatus.hand}
                </strong>
              </span>
              <span>
                Finger Tracking:{' '}
                <strong className={visionStatus.fingers === 'Active' ? 'text-[#0EA5E9]' : 'text-white/60'}>
                  {visionStatus.fingers}
                </strong>
              </span>
              <span className="col-span-2">
                Posture:{' '}
                <strong
                  className={
                    visionStatus.position === 'Correct'
                      ? 'text-[#22C55E]'
                      : visionStatus.position === 'Needs Adjustment'
                      ? 'text-[#F97316]'
                      : visionStatus.position === 'Incorrect'
                      ? 'text-[#EF4444]'
                      : 'text-white/70'
                  }
                >
                  {visionStatus.position}
                </strong>
              </span>
            </div>

            <div className="border-t border-white/10 pt-1 flex flex-col gap-0.5 text-white/85">
              <div className="truncate">
                <span className="text-white/55">Expected: </span>
                <span className="font-bold text-[#BAE6FD]">{visionStatus.expectedLabel}</span>
              </div>
              <div className="truncate">
                <span className="text-white/55">Detected: </span>
                <span className="font-bold text-white">{visionStatus.detectedLabel}</span>
              </div>
            </div>

            {(visionModelNotice || visionStatus.correction) && (
              <p
                data-testid="practice-vision-correction"
                className="text-[10px] font-bold text-[#FFF1A8] leading-snug pt-0.5"
              >
                {visionModelNotice || visionStatus.correction}
              </p>
            )}
          </div>

          {isCameraActive && (
            <button
              type="button"
              data-testid="practice-camera-stop-btn"
              onClick={stopCamera}
              className="self-end px-2.5 py-1 rounded-full bg-[#F26B4F]/25 text-[#FFD0D9] text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
            >
              <CameraOff className="w-3 h-3" />
              <span>Stop Camera</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
};
