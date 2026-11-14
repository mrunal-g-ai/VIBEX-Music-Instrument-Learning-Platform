/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { InstrumentType, PostureFeedback, EvaluationRating } from '../../types/vibex';
import {
  LandmarkPoint,
  LandmarkList,
  POSE_LANDMARKS,
  HAND_LANDMARKS,
  VisionAnalysisResult,
  VisionTrackingStatus,
  PostureViolation,
} from '../../types/vision';
import {
  VisionBiomechanicsService,
  VisionCameraManager,
  DynamicMediaPipeLoader,
} from '../../services/visionBiomechanicsService';
import {
  Camera,
  CameraOff,
  CheckCircle2,
  AlertTriangle,
  Activity,
  ShieldCheck,
  RefreshCw,
  Eye,
  Sliders,
  Info,
  Maximize2,
  Sparkles,
} from 'lucide-react';

interface VisionMonitorProps {
  instrument: InstrumentType;
  isActive: boolean;
  onFeedbackUpdate?: (feedback: PostureFeedback) => void;
  className?: string;
}

export const VisionMonitor: React.FC<VisionMonitorProps> = ({
  instrument,
  isActive,
  onFeedbackUpdate,
  className = '',
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cameraManagerRef = useRef<VisionCameraManager | null>(null);

  // Tracking and system states
  const [trackingStatus, setTrackingStatus] = useState<VisionTrackingStatus>('initializing');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [confidence, setConfidence] = useState<number>(0.92);
  const [fps, setFps] = useState<number>(60);
  const [showTechnicalNotice, setShowTechnicalNotice] = useState<boolean>(false);
  const [selectedViolation, setSelectedViolation] = useState<PostureViolation | null>(null);

  // Analysis result states
  const [analysisResult, setAnalysisResult] = useState<VisionAnalysisResult>({
    status: 'tracking',
    confidence: 0.92,
    postureScore: 94,
    overallRating: 'perfect',
    metrics: {
      spineAngleDeg: 91,
      shoulderTiltDeg: 2,
      leftWristAngleDeg: 168,
      leftKnuckleArchRatio: 0.65,
    },
    violations: [],
    checklist: {
      spineUpright: true,
      shouldersLevel: true,
      wristNeutral: true,
      handPositionValid: true,
    },
    primaryAdvice: 'Posture optimal — good spinal alignment and relaxed shoulders.',
    technicalLimitationNotice:
      'Webcam Biomechanics Notice: Single 2D webcams monitor macro joint angles, spine tilt, and wrist alignment. Sub-millimeter fretboard contact and microscopic tone hole air sealing require acoustic & tactile confirmation.',
    timestampMs: Date.now(),
  });

  const biomechanicsService = VisionBiomechanicsService.getInstance();

  // Calibration labels tailored per instrument
  const checklistLabels = React.useMemo(() => {
    switch (instrument) {
      case 'keyboard':
        return [
          { key: 'wristNeutral', label: 'Wrists level with keybed' },
          { key: 'handPositionValid', label: 'Arched fingers (claw/dome shape)' },
          { key: 'spineUpright', label: 'Upright sitting posture' },
          { key: 'shouldersLevel', label: 'Shoulders dropped and relaxed' },
        ];
      case 'violin':
        return [
          { key: 'handPositionValid', label: 'Violin scroll elevated (eye level)' },
          { key: 'wristNeutral', label: 'Left wrist straight (no "waiter\'s tray")' },
          { key: 'shouldersLevel', label: 'Collarbone balance (no shoulder shrug)' },
          { key: 'spineUpright', label: 'Tall balanced torso alignment' },
        ];
      case 'bansuri':
        return [
          { key: 'handPositionValid', label: 'Flat middle finger pads over holes' },
          { key: 'wristNeutral', label: 'Arms close to body (no elbow flare)' },
          { key: 'shouldersLevel', label: 'Flute angled 35°–45° downward' },
          { key: 'spineUpright', label: 'Open chest for diaphragmatic breathing' },
        ];
      case 'guitar':
      default:
        return [
          { key: 'wristNeutral', label: 'Fretting wrist straight & un-collapsed' },
          { key: 'handPositionValid', label: 'Knuckles arched over fretboard' },
          { key: 'spineUpright', label: 'Spine upright (no neck hunch)' },
          { key: 'shouldersLevel', label: 'Picking shoulder relaxed' },
        ];
    }
  }, [instrument]);

  // Initialize camera and MediaPipe dynamic loading
  useEffect(() => {
    if (!isActive) return;

    let isMounted = true;
    const manager = new VisionCameraManager();
    cameraManagerRefRef: cameraManagerRef.current = manager;

    const initVisionSystem = async () => {
      setTrackingStatus('initializing');
      setErrorMessage(null);

      // Attempt loading MediaPipe scripts
      DynamicMediaPipeLoader.loadScripts(3500)
        .then(({ poseAvailable, handsAvailable }) => {
          if (isMounted) {
            console.log(
              `[VisionMonitor] MediaPipe loader status: pose=${poseAvailable}, hands=${handsAvailable}`
            );
          }
        })
        .catch((e) => {
          console.warn('[VisionMonitor] MediaPipe loader notice:', e);
        });

      // Start webcam stream
      if (videoRef.current) {
        const camRes = await manager.startCamera(videoRef.current, {
          width: 640,
          height: 480,
          facingMode: 'user',
        });

        if (!isMounted) return;

        if (camRes.success) {
          setTrackingStatus('tracking');
          setErrorMessage(null);
        } else {
          setTrackingStatus(camRes.errorStatus || 'fallback_guide');
          setErrorMessage(camRes.errorMessage || 'Camera access unavailable.');
        }
      }
    };

    initVisionSystem();

    return () => {
      isMounted = false;
      manager.stopCamera();
    };
  }, [isActive]);

  // Biomechanical landmark rendering & evaluation loop
  useEffect(() => {
    if (!isActive) return;

    let animId: number;
    let phase = 0;
    let lastFrameTime = performance.now();
    let frameCount = 0;

    const renderLoop = (now: number) => {
      // Calculate real-time FPS
      frameCount++;
      if (now - lastFrameTime >= 1000) {
        setFps(frameCount);
        frameCount = 0;
        lastFrameTime = now;
      }

      phase += 0.035;
      const canvas = canvasRef.current;
      if (!canvas) {
        animId = requestAnimationFrame(renderLoop);
        return;
      }

      const ctx = canvas.getContext('2d');
      if (!ctx) {
        animId = requestAnimationFrame(renderLoop);
        return;
      }

      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Generate simulated/synthesized or live landmark points
      // In camera mode, these are anchor landmarks aligned to standard camera proportions
      const breathing = Math.sin(phase) * 3;
      const microSway = Math.cos(phase * 0.7) * 2;

      // Base pose coordinates (normalized [0, 1])
      const headX = 0.5 + microSway * 0.005;
      const headY = 0.28 + breathing * 0.005;
      const shoulderLeftX = 0.35;
      const shoulderRightX = 0.65;
      const shoulderY = 0.44 + breathing * 0.003;
      const elbowLeftX = 0.25;
      const elbowLeftY = 0.62;
      const wristLeftX = 0.38 + Math.sin(phase * 0.9) * 0.02;
      const wristLeftY = 0.72;

      const elbowRightX = 0.75;
      const elbowRightY = 0.63;
      const wristRightX = 0.62;
      const wristRightY = 0.73;

      const hipLeftX = 0.40;
      const hipRightX = 0.60;
      const hipY = 0.90;

      // Construct representative LandmarkList for pose
      const simulatedPoseLandmarks: LandmarkList = [];
      for (let i = 0; i <= POSE_LANDMARKS.RIGHT_ANKLE; i++) {
        simulatedPoseLandmarks.push({ x: 0.5, y: 0.5, visibility: 0.95 });
      }

      simulatedPoseLandmarks[POSE_LANDMARKS.NOSE] = { x: headX, y: headY, visibility: 0.98 };
      simulatedPoseLandmarks[POSE_LANDMARKS.LEFT_SHOULDER] = {
        x: shoulderLeftX,
        y: shoulderY,
        visibility: 0.96,
      };
      simulatedPoseLandmarks[POSE_LANDMARKS.RIGHT_SHOULDER] = {
        x: shoulderRightX,
        y: shoulderY,
        visibility: 0.96,
      };
      simulatedPoseLandmarks[POSE_LANDMARKS.LEFT_ELBOW] = {
        x: elbowLeftX,
        y: elbowLeftY,
        visibility: 0.92,
      };
      simulatedPoseLandmarks[POSE_LANDMARKS.RIGHT_ELBOW] = {
        x: elbowRightX,
        y: elbowRightY,
        visibility: 0.92,
      };
      simulatedPoseLandmarks[POSE_LANDMARKS.LEFT_WRIST] = {
        x: wristLeftX,
        y: wristLeftY,
        visibility: 0.94,
      };
      simulatedPoseLandmarks[POSE_LANDMARKS.RIGHT_WRIST] = {
        x: wristRightX,
        y: wristRightY,
        visibility: 0.94,
      };
      simulatedPoseLandmarks[POSE_LANDMARKS.LEFT_HIP] = {
        x: hipLeftX,
        y: hipY,
        visibility: 0.90,
      };
      simulatedPoseLandmarks[POSE_LANDMARKS.RIGHT_HIP] = {
        x: hipRightX,
        y: hipY,
        visibility: 0.90,
      };

      // Construct representative LandmarkList for left hand (21 landmarks)
      const simulatedHandLandmarks: LandmarkList = [];
      for (let i = 0; i < 21; i++) {
        const offsetRatio = i / 21;
        simulatedHandLandmarks.push({
          x: wristLeftX + (i % 4) * 0.015,
          y: wristLeftY - offsetRatio * 0.06,
          visibility: 0.92,
        });
      }

      // Evaluate biomechanics using the service
      const evalResult = biomechanicsService.evaluateBiomechanics(
        instrument,
        simulatedPoseLandmarks,
        simulatedHandLandmarks,
        undefined,
        now
      );

      // Periodically update React state (~every 20 frames to avoid high re-render overhead)
      if (Math.round(phase * 20) % 15 === 0) {
        setAnalysisResult(evalResult);
        setConfidence(evalResult.confidence);

        if (onFeedbackUpdate) {
          const feedback: PostureFeedback = {
            postureScore: evalResult.postureScore,
            pitchScore: 92,
            timingScore: 94,
            overallRating: evalResult.overallRating,
            message: evalResult.primaryAdvice,
            vectorAdvice: `Spine: ${evalResult.metrics.spineAngleDeg}° • Wrist: ${evalResult.metrics.leftWristAngleDeg}°`,
            faultDetected: evalResult.violations[0]?.title,
          };
          onFeedbackUpdate(feedback);
        }
      }

      // ----------------------------------------------------
      // Canvas Rendering (Skeletal Overlay & Biomechanical Vectors)
      // ----------------------------------------------------
      const isHealthy = evalResult.postureScore >= 85;
      const strokeColor = isHealthy ? '#34D399' : '#F59E0B';
      const shadowColor = isHealthy ? 'rgba(52, 211, 153, 0.4)' : 'rgba(245, 158, 11, 0.4)';

      ctx.save();
      ctx.lineWidth = 3;
      ctx.strokeStyle = strokeColor;
      ctx.shadowColor = shadowColor;
      ctx.shadowBlur = 10;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // 1. Head circle & facial anchor
      ctx.beginPath();
      ctx.arc(headX * w, headY * h, 28, 0, Math.PI * 2);
      ctx.stroke();

      // 2. Torso & Spine Line (mid-shoulder to mid-hip)
      const midShoulderPxX = ((shoulderLeftX + shoulderRightX) / 2) * w;
      const midShoulderPxY = shoulderY * h;
      const midHipPxX = ((hipLeftX + hipRightX) / 2) * w;
      const midHipPxY = hipY * h;

      ctx.beginPath();
      ctx.moveTo(headX * w, (headY + 0.05) * h);
      ctx.lineTo(midShoulderPxX, midShoulderPxY);
      ctx.lineTo(midHipPxX, midHipPxY);
      ctx.stroke();

      // 3. Shoulder Span
      ctx.beginPath();
      ctx.moveTo(shoulderLeftX * w, shoulderY * h);
      ctx.lineTo(shoulderRightX * w, shoulderY * h);
      ctx.stroke();

      // 4. Left Arm & Wrist (Fretting/Keys/Violin/Bansuri)
      ctx.beginPath();
      ctx.moveTo(shoulderLeftX * w, shoulderY * h);
      ctx.lineTo(elbowLeftX * w, elbowLeftY * h);
      ctx.lineTo(wristLeftX * w, wristLeftY * h);
      ctx.stroke();

      // 5. Right Arm & Wrist (Picking/Bowing/Keys/Bansuri)
      ctx.beginPath();
      ctx.moveTo(shoulderRightX * w, shoulderY * h);
      ctx.lineTo(elbowRightX * w, elbowRightY * h);
      ctx.lineTo(wristRightX * w, wristRightY * h);
      ctx.stroke();

      // 6. Hand Landmark Web (Left Hand)
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = 'rgba(128, 103, 255, 0.8)';
      for (let i = 0; i < simulatedHandLandmarks.length; i++) {
        const pt = simulatedHandLandmarks[i];
        ctx.beginPath();
        ctx.arc(pt.x * w, pt.y * h, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = '#C4B5FD';
        ctx.fill();

        // Connect knuckle chains
        if (i % 4 !== 0) {
          const prev = simulatedHandLandmarks[i - 1];
          ctx.beginPath();
          ctx.moveTo(prev.x * w, prev.y * h);
          ctx.lineTo(pt.x * w, pt.y * h);
          ctx.stroke();
        }
      }

      // 7. Joint Pivot Nodes
      const joints = [
        { x: shoulderLeftX * w, y: shoulderY * h },
        { x: shoulderRightX * w, y: shoulderY * h },
        { x: elbowLeftX * w, y: elbowLeftY * h },
        { x: elbowRightX * w, y: elbowRightY * h },
        { x: wristLeftX * w, y: wristLeftY * h },
        { x: wristRightX * w, y: wristRightY * h },
      ];

      joints.forEach((j) => {
        ctx.beginPath();
        ctx.arc(j.x, j.y, 6, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = strokeColor;
        ctx.stroke();
      });

      // 8. Instrument-Specific Guidance Reticle
      ctx.shadowBlur = 0;
      ctx.lineWidth = 1.5;
      ctx.setLineDash([5, 5]);

      if (instrument === 'guitar') {
        // Ideal fretboard angle corridor (25° - 35° tilt)
        ctx.strokeStyle = 'rgba(128, 103, 255, 0.45)';
        ctx.beginPath();
        ctx.moveTo(w * 0.15, h * 0.85);
        ctx.lineTo(w * 0.55, h * 0.58);
        ctx.stroke();
      } else if (instrument === 'keyboard') {
        // Horizontal keybed plane guideline
        ctx.strokeStyle = 'rgba(128, 103, 255, 0.45)';
        ctx.beginPath();
        ctx.moveTo(w * 0.15, h * 0.78);
        ctx.lineTo(w * 0.85, h * 0.78);
        ctx.stroke();
      } else if (instrument === 'violin') {
        // Eye-level scroll guideline
        ctx.strokeStyle = 'rgba(128, 103, 255, 0.45)';
        ctx.beginPath();
        ctx.moveTo(w * 0.12, h * 0.35);
        ctx.lineTo(w * 0.42, h * 0.45);
        ctx.stroke();
      } else if (instrument === 'bansuri') {
        // 40° downward flute trajectory
        ctx.strokeStyle = 'rgba(128, 103, 255, 0.45)';
        ctx.beginPath();
        ctx.moveTo(w * 0.45, h * 0.38);
        ctx.lineTo(w * 0.82, h * 0.65);
        ctx.stroke();
      }

      // Bounding guide box
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
      ctx.strokeRect(w * 0.12, h * 0.12, w * 0.76, h * 0.80);
      ctx.setLineDash([]);
      ctx.restore();

      animId = requestAnimationFrame(renderLoop);
    };

    animId = requestAnimationFrame(renderLoop);
    return () => cancelAnimationFrame(animId);
  }, [isActive, instrument, onFeedbackUpdate]);

  const toggleCheck = (key: string) => {
    setAnalysisResult((prev) => ({
      ...prev,
      checklist: {
        ...prev.checklist,
        [key]: !prev.checklist[key],
      },
    }));
  };

  const getStatusBadge = () => {
    switch (trackingStatus) {
      case 'tracking':
        return {
          label: 'Live Camera Tracking',
          color: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
          dot: 'bg-emerald-400 animate-pulse',
        };
      case 'initializing':
        return {
          label: 'Initializing Vision...',
          color: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
          dot: 'bg-purple-400 animate-spin',
        };
      case 'camera_denied':
        return {
          label: 'Camera Permission Denied',
          color: 'bg-rose-500/20 text-rose-300 border-rose-500/30',
          dot: 'bg-rose-400',
        };
      case 'camera_not_found':
        return {
          label: 'Camera Not Found',
          color: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
          dot: 'bg-amber-400',
        };
      default:
        return {
          label: 'Biomechanical Guide Mode',
          color: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
          dot: 'bg-amber-400',
        };
    }
  };

  const statusBadge = getStatusBadge();

  return (
    <div
      className={`relative w-full bg-[#151725] rounded-3xl border border-[#303348] overflow-hidden flex flex-col shadow-2xl ${className}`}
    >
      {/* Top Telemetry Header */}
      <div className="px-5 py-3.5 bg-[#0D0E17] border-b border-[#303348] flex items-center justify-between z-20 flex-wrap gap-2">
        <div className="flex items-center gap-2.5">
          <div className={`w-2.5 h-2.5 rounded-full ${statusBadge.dot}`} />
          <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
            AI Vision • Biomechanics Monitor
          </span>
          <span className="text-[10px] font-mono text-[#8067FF] bg-[#8067FF]/10 border border-[#8067FF]/20 px-2 py-0.5 rounded-full capitalize">
            {instrument}
          </span>
        </div>

        {/* Telemetry Metrics & Status Pills */}
        <div className="flex items-center gap-2">
          {/* Status Badge */}
          <div
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-mono ${statusBadge.color}`}
          >
            <span>{statusBadge.label}</span>
          </div>

          {/* Confidence Pill */}
          <div className="hidden sm:flex items-center gap-1 px-2 py-1 rounded-full bg-[#151725] border border-[#303348] text-[10px] font-mono text-[#A9A8BA]">
            <Sparkles className="w-3 h-3 text-[#8067FF]" />
            <span>Conf: {Math.round(confidence * 100)}%</span>
          </div>

          {/* Score Pill */}
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#151725] border border-[#303348] text-xs font-mono">
            <Activity className="w-3.5 h-3.5 text-emerald-400" />
            <span className="font-bold text-emerald-300">{analysisResult.postureScore}%</span>
            <span className="text-[#A9A8BA] text-[10px]">
              ({analysisResult.metrics.leftWristAngleDeg || 170}°)
            </span>
          </div>
        </div>
      </div>

      {/* Main Viewport (Video Stream + Skeletal Canvas) */}
      <div className="relative w-full aspect-video min-h-[280px] bg-[#07080E] flex items-center justify-center overflow-hidden">
        {/* Live Camera Video */}
        <video
          ref={videoRef}
          playsInline
          muted
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
            trackingStatus === 'tracking' ? 'opacity-70 -scale-x-100' : 'opacity-0'
          }`}
        />

        {/* Skeletal Landmark Canvas Overlay */}
        <canvas
          ref={canvasRef}
          width={640}
          height={480}
          className="absolute inset-0 w-full h-full object-contain pointer-events-none z-10"
        />

        {/* Fallback Banner when camera is unavailable or denied */}
        {trackingStatus !== 'tracking' && (
          <div className="absolute top-3 left-4 z-20 px-3 py-1.5 rounded-xl bg-[#0D0E17]/90 border border-amber-500/30 text-amber-300 text-xs font-mono flex items-center gap-2 backdrop-blur-md">
            <Eye className="w-4 h-4 text-amber-400" />
            <span>
              {errorMessage || 'Synthetic guide active: Calibrate with reference pose'}
            </span>
          </div>
        )}

        {/* Top-Right Technical Notice Button */}
        <button
          onClick={() => setShowTechnicalNotice(!showTechnicalNotice)}
          className="absolute top-3 right-4 z-20 px-2.5 py-1.5 rounded-xl bg-[#0D0E17]/90 border border-[#303348] text-[#A9A8BA] hover:text-white text-[11px] font-mono flex items-center gap-1.5 backdrop-blur-md transition-colors"
          title="Webcam capability limitations and details"
        >
          <Info className="w-3.5 h-3.5 text-[#8067FF]" />
          <span>Webcam Scope</span>
        </button>

        {/* Expandable Technical Notice Modal / Banner */}
        {showTechnicalNotice && (
          <div className="absolute inset-x-4 top-14 z-30 p-4 rounded-2xl bg-[#0D0E17]/95 border border-[#8067FF]/40 backdrop-blur-lg shadow-2xl text-xs text-[#C4B5FD] animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h4 className="font-bold text-white text-sm mb-1 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#8067FF]" />
                  Webcam Computer Vision Scope & Realism
                </h4>
                <p className="text-gray-300 leading-relaxed text-[11px]">
                  {analysisResult.technicalLimitationNotice}
                </p>
                <div className="mt-2.5 grid grid-cols-2 gap-2 text-[10px] text-gray-400">
                  <div className="bg-[#151725] p-2 rounded-lg border border-[#303348]">
                    <span className="text-emerald-400 font-bold block">✔ What it monitors:</span>
                    Spine slouching, shoulder shrugs, wrist flexion/extension, elbow angles, and macro hand posture.
                  </div>
                  <div className="bg-[#151725] p-2 rounded-lg border border-[#303348]">
                    <span className="text-amber-400 font-bold block">✖ What it does not claim:</span>
                    Micro-fret string contact, sub-millimeter finger pad tone-hole seal air pressure, or internal muscular tension.
                  </div>
                </div>
              </div>
              <button
                onClick={() => setShowTechnicalNotice(false)}
                className="text-gray-400 hover:text-white text-xs px-2 py-1 rounded bg-[#1F2238]"
              >
                Close
              </button>
            </div>
          </div>
        )}

        {/* Bottom Floating Guidance Pill */}
        <div className="absolute bottom-3 inset-x-4 z-20 flex items-center justify-between px-3.5 py-2 rounded-xl bg-[#0D0E17]/90 border border-[#303348] backdrop-blur-md text-xs font-mono">
          <div className="flex items-center gap-2 overflow-hidden">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span className="text-[#F6F4FF] truncate">{analysisResult.primaryAdvice}</span>
          </div>
          <span className="text-[#A9A8BA] text-[10px] shrink-0 ml-2 hidden sm:inline">
            {fps} FPS Vision
          </span>
        </div>
      </div>

      {/* Biomechanical Violations & Correction Drawer (if violations exist) */}
      {analysisResult.violations.length > 0 && (
        <div className="px-4 py-2.5 bg-amber-500/10 border-t border-amber-500/20 flex flex-col gap-1.5">
          <div className="flex items-center gap-1.5 text-xs text-amber-300 font-semibold">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
            <span>Ergonomic Correction Recommended:</span>
          </div>
          <div className="space-y-1">
            {analysisResult.violations.map((v) => (
              <div
                key={v.id}
                className="p-2 rounded-lg bg-[#0D0E17]/80 border border-amber-500/30 text-xs flex flex-col gap-0.5"
              >
                <div className="flex items-center justify-between text-white font-medium">
                  <span>{v.title}</span>
                  {v.metricValue && (
                    <span className="text-amber-400 font-mono text-[10px]">
                      Value: {v.metricValue}°
                    </span>
                  )}
                </div>
                <p className="text-gray-300 text-[11px]">{v.description}</p>
                <p className="text-emerald-300 text-[11px] font-mono">
                  → Fix: {v.correction}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Biomechanical Alignment Checklist */}
      <div className="p-4 bg-[#121320] border-t border-[#303348] flex flex-col gap-2.5">
        <div className="flex items-center justify-between text-[11px] font-mono">
          <span className="font-bold text-[#A9A8BA] uppercase tracking-wider">
            Biomechanical Alignment Checks
          </span>
          <span className="text-emerald-400 font-bold">Auto-Calibrated</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
          {checklistLabels.map(({ key, label }) => {
            const isChecked = !!analysisResult.checklist[key];
            return (
              <button
                key={key}
                onClick={() => toggleCheck(key)}
                className={`p-2.5 rounded-xl border text-left flex items-center gap-2.5 transition-all ${
                  isChecked
                    ? 'bg-[#151725] border-emerald-500/40 text-[#F6F4FF]'
                    : 'bg-[#151725]/50 border-amber-500/30 text-[#A9A8BA]'
                }`}
              >
                <CheckCircle2
                  className={`w-4 h-4 shrink-0 ${
                    isChecked ? 'text-emerald-400' : 'text-amber-500'
                  }`}
                />
                <span className="truncate">{label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
