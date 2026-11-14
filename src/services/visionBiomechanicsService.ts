/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { InstrumentType, EvaluationRating } from '../types/vibex';
import {
  LandmarkPoint,
  LandmarkList,
  POSE_LANDMARKS,
  HAND_LANDMARKS,
  BiomechanicalMetrics,
  PostureViolation,
  VisionAnalysisResult,
  VisionTrackingStatus,
  CameraConfig,
} from '../types/vision';

/**
 * Standard 2D angle calculation for 3 points ∠(p1 - p2 - p3) with vertex at p2.
 * Returns angle in degrees [0, 180].
 */
export function calculateAngle2D(
  p1: LandmarkPoint,
  p2: LandmarkPoint,
  p3: LandmarkPoint
): number {
  const v1x = p1.x - p2.x;
  const v1y = p1.y - p2.y;
  const v2x = p3.x - p2.x;
  const v2y = p3.y - p2.y;

  const dot = v1x * v2x + v1y * v2y;
  const mag1 = Math.hypot(v1x, v1y);
  const mag2 = Math.hypot(v2x, v2y);

  if (mag1 < 1e-6 || mag2 < 1e-6) {
    return 180;
  }

  const cosTheta = Math.max(-1, Math.min(1, dot / (mag1 * mag2)));
  return Math.round((Math.acos(cosTheta) * 180) / Math.PI);
}

/**
 * Euclidean distance between two normalized 2D points.
 */
export function calculateDistance2D(p1: LandmarkPoint, p2: LandmarkPoint): number {
  return Math.hypot(p2.x - p1.x, p2.y - p1.y);
}

/**
 * Calculates spine angle relative to horizontal ground in degrees.
 * 90° = perfectly vertical upright posture.
 */
export function calculateSpineAngle(
  midShoulder: LandmarkPoint,
  midHip: LandmarkPoint
): number {
  const dx = midShoulder.x - midHip.x;
  const dy = midShoulder.y - midHip.y; // in screen space, y increases downwards

  // dy < 0 means shoulders are higher than hips
  const angleRad = Math.atan2(-dy, dx);
  let angleDeg = Math.round((angleRad * 180) / Math.PI);
  if (angleDeg < 0) angleDeg += 360;
  return angleDeg;
}

/**
 * Evaluates finger knuckle arch ratio from 21 hand landmarks.
 * Compares fingertip-to-wrist distance against MCP-to-wrist distance.
 * Returns ratio where ~0.55-0.75 indicates curled arched fingers, and > 0.85 indicates flat extended fingers.
 */
export function calculateKnuckleCurvatureRatio(hand: LandmarkList): number {
  if (hand.length < 21) return 0.7;

  const wrist = hand[HAND_LANDMARKS.WRIST];
  const indexTip = hand[HAND_LANDMARKS.INDEX_FINGER_TIP];
  const indexMcp = hand[HAND_LANDMARKS.INDEX_FINGER_MCP];

  const tipDist = calculateDistance2D(wrist, indexTip);
  const mcpDist = calculateDistance2D(wrist, indexMcp);

  if (mcpDist < 1e-6) return 0.7;
  return Number((tipDist / mcpDist).toFixed(2));
}

/**
 * Evaluates mean confidence of landmarks list
 */
export function calculateLandmarksConfidence(landmarks?: LandmarkList): number {
  if (!landmarks || landmarks.length === 0) return 0;
  let totalVis = 0;
  let counted = 0;
  for (const pt of landmarks) {
    if (typeof pt.visibility === 'number') {
      totalVis += pt.visibility;
      counted++;
    }
  }
  return counted > 0 ? Number((totalVis / counted).toFixed(2)) : 0.85;
}

/**
 * Dynamic Script Loader for MediaPipe CDN scripts.
 * Manages loading with timeouts, error capture, and fallback detection.
 */
export class DynamicMediaPipeLoader {
  private static poseLoaded = false;
  private static handsLoaded = false;
  private static loadingPromise: Promise<boolean> | null = null;

  static async loadScripts(timeoutMs = 5000): Promise<{ poseAvailable: boolean; handsAvailable: boolean }> {
    if (typeof window === 'undefined') {
      return { poseAvailable: false, handsAvailable: false };
    }

    // Check if already exposed globally
    if ((window as any).Pose && (window as any).Hands) {
      this.poseLoaded = true;
      this.handsLoaded = true;
      return { poseAvailable: true, handsAvailable: true };
    }

    if (this.loadingPromise) {
      const ok = await this.loadingPromise;
      return { poseAvailable: ok, handsAvailable: ok };
    }

    this.loadingPromise = new Promise<{ poseAvailable: boolean; handsAvailable: boolean }>((resolve) => {
      let resolved = false;

      const timer = setTimeout(() => {
        if (!resolved) {
          resolved = true;
          console.warn('[VisionBiomechanics] MediaPipe script loading timed out; switching to fallback guide.');
          resolve({ poseAvailable: false, handsAvailable: false });
        }
      }, timeoutMs);

      const loadScript = (src: string): Promise<boolean> => {
        return new Promise((res) => {
          const script = document.createElement('script');
          script.src = src;
          script.async = true;
          script.crossOrigin = 'anonymous';
          script.onload = () => res(true);
          script.onerror = () => {
            console.warn(`[VisionBiomechanics] Failed to load external script: ${src}`);
            res(false);
          };
          document.head.appendChild(script);
        });
      };

      Promise.all([
        loadScript('https://cdn.jsdelivr.net/npm/@mediapipe/camera_utils/camera_utils.js'),
        loadScript('https://cdn.jsdelivr.net/npm/@mediapipe/pose/pose.js'),
        loadScript('https://cdn.jsdelivr.net/npm/@mediapipe/hands/hands.js'),
      ])
        .then(([camOk, poseOk, handsOk]) => {
          clearTimeout(timer);
          if (!resolved) {
            resolved = true;
            this.poseLoaded = poseOk && !!(window as any).Pose;
            this.handsLoaded = handsOk && !!(window as any).Hands;
            resolve({
              poseAvailable: this.poseLoaded,
              handsAvailable: this.handsLoaded,
            });
          }
        })
        .catch(() => {
          clearTimeout(timer);
          if (!resolved) {
            resolved = true;
            resolve({ poseAvailable: false, handsAvailable: false });
          }
        });
    }).then((res) => {
      return res.poseAvailable && res.handsAvailable;
    });

    const isSuccess = await this.loadingPromise;
    return { poseAvailable: isSuccess, handsAvailable: isSuccess };
  }

  static isLoaded(): boolean {
    return this.poseLoaded && this.handsLoaded;
  }
}

/**
 * Camera stream management with explicit error handling and cleanup.
 */
export class VisionCameraManager {
  private stream: MediaStream | null = null;
  private videoElement: HTMLVideoElement | null = null;

  async startCamera(
    videoEl: HTMLVideoElement,
    config: CameraConfig = { width: 640, height: 480, facingMode: 'user' }
  ): Promise<{ success: boolean; errorStatus?: VisionTrackingStatus; errorMessage?: string }> {
    this.videoElement = videoEl;

    if (!navigator?.mediaDevices?.getUserMedia) {
      return {
        success: false,
        errorStatus: 'camera_not_found',
        errorMessage: 'MediaDevices camera API is not supported in this environment.',
      };
    }

    try {
      this.stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: config.width },
          height: { ideal: config.height },
          facingMode: config.facingMode,
        },
        audio: false,
      });

      this.videoElement.srcObject = this.stream;
      await this.videoElement.play().catch(() => {});

      return { success: true };
    } catch (err: any) {
      const errName = err?.name || '';
      if (errName === 'NotAllowedError' || errName === 'PermissionDeniedError') {
        return {
          success: false,
          errorStatus: 'camera_denied',
          errorMessage: 'Camera permission was denied. Please allow camera access in your browser settings.',
        };
      }
      return {
        success: false,
        errorStatus: 'camera_not_found',
        errorMessage: `Unable to access webcam (${err?.message || errName || 'device busy'}).`,
      };
    }
  }

  stopCamera(): void {
    if (this.stream) {
      this.stream.getTracks().forEach((track) => track.stop());
      this.stream = null;
    }
    if (this.videoElement) {
      this.videoElement.srcObject = null;
      this.videoElement = null;
    }
  }

  isActive(): boolean {
    return !!this.stream && this.stream.active;
  }
}

/**
 * Core Biomechanical Evaluation Engine
 * Evaluates posture and ergonomic metrics against validated instrument standards.
 */
export class VisionBiomechanicsService {
  private static instance: VisionBiomechanicsService;

  static getInstance(): VisionBiomechanicsService {
    if (!VisionBiomechanicsService.instance) {
      VisionBiomechanicsService.instance = new VisionBiomechanicsService();
    }
    return VisionBiomechanicsService.instance;
  }

  /**
   * Evaluates input skeleton landmarks against instrument-specific biomechanical models.
   */
  evaluateBiomechanics(
    instrument: InstrumentType,
    poseLandmarks?: LandmarkList,
    leftHandLandmarks?: LandmarkList,
    rightHandLandmarks?: LandmarkList,
    timestampMs = Date.now()
  ): VisionAnalysisResult {
    const technicalLimitationNotice =
      'Webcam Biomechanics Notice: Single 2D webcams accurately monitor macro joint angles, spine tilt, and wrist alignment. Sub-millimeter fretboard contact and microscopic tone hole air sealing require acoustic & tactile confirmation.';

    // Check for missing landmarks
    if (!poseLandmarks || poseLandmarks.length < 25) {
      return {
        status: 'occluded',
        confidence: 0,
        postureScore: 60,
        overallRating: 'try_again',
        metrics: {
          spineAngleDeg: 90,
          shoulderTiltDeg: 0,
        },
        violations: [
          {
            id: 'landmarks_missing',
            severity: 'warning',
            title: 'Upper Body Not Detected',
            description: 'The camera cannot clearly see your torso and shoulders.',
            correction: 'Step back ~3-4 feet from the webcam so your head, shoulders, and hands are visible.',
          },
        ],
        checklist: {
          visibleUpperBody: false,
          frettingHandVisible: false,
          relaxedSpine: false,
        },
        primaryAdvice: 'Adjust your position: Ensure your head, chest, and hands are inside the camera frame.',
        technicalLimitationNotice,
        timestampMs,
      };
    }

    // Evaluate confidence of key pose landmarks
    const confidence = calculateLandmarksConfidence(poseLandmarks);
    if (confidence < 0.4) {
      return {
        status: 'low_confidence',
        confidence,
        postureScore: 68,
        overallRating: 'adjust',
        metrics: {
          spineAngleDeg: 90,
          shoulderTiltDeg: 0,
        },
        violations: [
          {
            id: 'low_confidence_lighting',
            severity: 'warning',
            title: 'Low Video Contrast',
            description: 'Low landmark detection confidence due to dim lighting or backlighting.',
            correction: 'Turn on front-facing room lighting and avoid strong windows directly behind you.',
          },
        ],
        checklist: {
          lightingOptimal: false,
          postureClear: false,
        },
        primaryAdvice: 'Improve lighting: Face a light source so your body and hands are sharply defined.',
        technicalLimitationNotice,
        timestampMs,
      };
    }

    // Extract core pose joints
    const leftShoulder = poseLandmarks[POSE_LANDMARKS.LEFT_SHOULDER];
    const rightShoulder = poseLandmarks[POSE_LANDMARKS.RIGHT_SHOULDER];
    const leftElbow = poseLandmarks[POSE_LANDMARKS.LEFT_ELBOW];
    const rightElbow = poseLandmarks[POSE_LANDMARKS.RIGHT_ELBOW];
    const leftWrist = poseLandmarks[POSE_LANDMARKS.LEFT_WRIST];
    const rightWrist = poseLandmarks[POSE_LANDMARKS.RIGHT_WRIST];
    const leftHip = poseLandmarks[POSE_LANDMARKS.LEFT_HIP];
    const rightHip = poseLandmarks[POSE_LANDMARKS.RIGHT_HIP];

    const midShoulder: LandmarkPoint = {
      x: (leftShoulder.x + rightShoulder.x) / 2,
      y: (leftShoulder.y + rightShoulder.y) / 2,
    };
    const midHip: LandmarkPoint = {
      x: (leftHip.x + rightHip.x) / 2,
      y: (leftHip.y + rightHip.y) / 2,
    };

    const spineAngleDeg = calculateSpineAngle(midShoulder, midHip);
    // Measure shoulder tilt relative to horizontal (0° is level, >12° is significant asymmetry/shrug)
    const shoulderTiltDeg = Math.round(
      Math.abs((Math.atan2(rightShoulder.y - leftShoulder.y, rightShoulder.x - leftShoulder.x) * 180) / Math.PI)
    );

    const leftElbowAngleDeg = calculateAngle2D(leftShoulder, leftElbow, leftWrist);
    const rightElbowAngleDeg = calculateAngle2D(rightShoulder, rightElbow, rightWrist);

    // Hand metrics if available
    let leftWristAngleDeg = 170;
    let leftKnuckleArchRatio = 0.65;
    if (leftHandLandmarks && leftHandLandmarks.length >= 21) {
      leftWristAngleDeg = calculateAngle2D(
        leftElbow,
        leftWrist,
        leftHandLandmarks[HAND_LANDMARKS.MIDDLE_FINGER_MCP]
      );
      leftKnuckleArchRatio = calculateKnuckleCurvatureRatio(leftHandLandmarks);
    }

    let rightWristAngleDeg = 170;
    let rightKnuckleArchRatio = 0.65;
    if (rightHandLandmarks && rightHandLandmarks.length >= 21) {
      rightWristAngleDeg = calculateAngle2D(
        rightElbow,
        rightWrist,
        rightHandLandmarks[HAND_LANDMARKS.MIDDLE_FINGER_MCP]
      );
      rightKnuckleArchRatio = calculateKnuckleCurvatureRatio(rightHandLandmarks);
    }

    const metrics: BiomechanicalMetrics = {
      spineAngleDeg,
      shoulderTiltDeg,
      leftElbowAngleDeg,
      rightElbowAngleDeg,
      leftWristAngleDeg,
      rightWristAngleDeg,
      leftKnuckleArchRatio,
      rightKnuckleArchRatio,
    };

    const violations: PostureViolation[] = [];
    const checklist: Record<string, boolean> = {
      spineUpright: true,
      shouldersLevel: true,
      wristNeutral: true,
      handPositionValid: true,
    };

    let deductions = 0;

    // Common biomechanics: Spine posture check
    // 90° is vertical. Slouching forward typically drops spine angle < 75° or > 105°
    if (spineAngleDeg < 75 || spineAngleDeg > 105) {
      violations.push({
        id: 'spine_slouch',
        severity: 'warning',
        title: 'Spine Slouching or Leaning',
        description: `Spine alignment angle is ${spineAngleDeg}°. Leaning excessively restricts breathing and strains back muscles.`,
        correction: 'Lengthen your spine from the tailbone to the crown of your head; sit tall and relaxed.',
        metricValue: spineAngleDeg,
        expectedRange: [78, 102],
      });
      checklist.spineUpright = false;
      deductions += 12;
    }

    // Common biomechanics: Shoulder hunching
    if (shoulderTiltDeg > 12) {
      violations.push({
        id: 'shoulder_asymmetry',
        severity: 'warning',
        title: 'Shoulder Hunch or Tilt',
        description: `Shoulder asymmetry measured at ${shoulderTiltDeg}°. Uneven shoulders cause tension traps.`,
        correction: 'Drop both shoulder blades down away from your ears; release neck tension.',
        metricValue: shoulderTiltDeg,
        expectedRange: [0, 8],
      });
      checklist.shouldersLevel = false;
      deductions += 10;
    }

    // ----------------------------------------------------
    // Instrument-Specific Evaluator Logic
    // ----------------------------------------------------
    switch (instrument) {
      case 'guitar': {
        // Guitar: Fretting wrist alignment & arch
        if (leftWristAngleDeg < 140) {
          violations.push({
            id: 'guitar_wrist_collapse',
            severity: 'critical',
            title: 'Fretting Wrist Hyper-Flexed',
            description: `Fretting wrist angle is sharply bent (${leftWristAngleDeg}°). Pressing the palm against the neck causes strain.`,
            correction: 'Drop your left elbow and bring your wrist forward into a straight, neutral line.',
            metricValue: leftWristAngleDeg,
            expectedRange: [150, 180],
          });
          checklist.wristNeutral = false;
          deductions += 15;
        }

        if (leftKnuckleArchRatio > 0.85) {
          violations.push({
            id: 'guitar_flat_fingers',
            severity: 'warning',
            title: 'Fingers Flattened Over Fretboard',
            description: 'Fingers appear flattened, which mutes adjacent strings.',
            correction: 'Arch your knuckles like a bridge; press strings with the tips of your fingers.',
            metricValue: leftKnuckleArchRatio,
            expectedRange: [0.55, 0.78],
          });
          checklist.handPositionValid = false;
          deductions += 8;
        }
        break;
      }

      case 'keyboard': {
        // Keyboard: Dropped wrists below keybed
        const isWristBent = leftWristAngleDeg < 145 || rightWristAngleDeg < 145;
        const isLeftWristDropped =
          Boolean(leftHandLandmarks &&
          leftHandLandmarks.length >= 21 &&
          leftWrist.y > leftHandLandmarks[HAND_LANDMARKS.MIDDLE_FINGER_MCP].y + 0.03);
        const isRightWristDropped =
          Boolean(rightHandLandmarks &&
          rightHandLandmarks.length >= 21 &&
          rightWrist.y > rightHandLandmarks[HAND_LANDMARKS.MIDDLE_FINGER_MCP].y + 0.03);

        if (isWristBent || isLeftWristDropped || isRightWristDropped) {
          violations.push({
            id: 'keyboard_dropped_wrist',
            severity: 'critical',
            title: 'Wrists Dropped Below Keybed',
            description: 'Wrists are sagging below the keyboard plane, causing carpal compression.',
            correction: 'Elevate your wrists so your forearms, wrists, and knuckles form a gentle slope.',
            metricValue: Math.min(leftWristAngleDeg, rightWristAngleDeg),
            expectedRange: [155, 180],
          });
          checklist.wristNeutral = false;
          deductions += 15;
        }

        if (leftKnuckleArchRatio > 0.82 || rightKnuckleArchRatio > 0.82) {
          violations.push({
            id: 'keyboard_flat_fingers',
            severity: 'warning',
            title: 'Flat Finger Playing',
            description: 'Fingers are extending flat against keys rather than maintaining a curved dome.',
            correction: 'Shape hands as if resting gently on a softball; curve fingers at the first knuckle.',
            metricValue: Math.max(leftKnuckleArchRatio, rightKnuckleArchRatio),
            expectedRange: [0.55, 0.75],
          });
          checklist.handPositionValid = false;
          deductions += 8;
        }
        break;
      }

      case 'violin': {
        // Violin: Scroll drop and collapsed left wrist
        if (leftElbowAngleDeg < 60) {
          violations.push({
            id: 'violin_scroll_drop',
            severity: 'critical',
            title: 'Violin Scroll Dropped',
            description: `Left arm angle is collapsed (${leftElbowAngleDeg}°); the violin scroll is tilting down.`,
            correction: 'Lift the violin scroll so the pegbox aligns with your eye/nose level.',
            metricValue: leftElbowAngleDeg,
            expectedRange: [75, 110],
          });
          checklist.handPositionValid = false;
          deductions += 16;
        }

        if (leftWristAngleDeg < 140) {
          violations.push({
            id: 'violin_waiters_tray_wrist',
            severity: 'critical',
            title: 'Left Wrist Collapsed ("Waiter\'s Tray")',
            description: 'The palm is collapsed against the neck of the violin, locking finger mobility.',
            correction: 'Straighten your left wrist so there is a clear space between your palm and the neck.',
            metricValue: leftWristAngleDeg,
            expectedRange: [155, 180],
          });
          checklist.wristNeutral = false;
          deductions += 15;
        }
        break;
      }

      case 'bansuri': {
        // Bansuri: Flute transverse angle & flat finger pads
        // Flute should have a natural downward angle ~35°-55°
        if (leftElbowAngleDeg > 150) {
          violations.push({
            id: 'bansuri_arm_extension',
            severity: 'warning',
            title: 'Flute Held Too Far Forward',
            description: 'Arms are over-extended forward, displacing the lip embouchure sweet spot.',
            correction: 'Bring the flute closer to your chin; balance arms comfortably by your ribcage.',
            metricValue: leftElbowAngleDeg,
            expectedRange: [80, 130],
          });
          checklist.handPositionValid = false;
          deductions += 10;
        }

        if (leftKnuckleArchRatio < 0.5) {
          violations.push({
            id: 'bansuri_curled_fingers',
            severity: 'warning',
            title: 'Claw Fingertips on Tone Holes',
            description: 'Fingers appear excessively curled; bansuri holes require flat pad coverage.',
            correction: 'Use soft middle pads of your fingers flat across tone holes for an airtight seal.',
            metricValue: leftKnuckleArchRatio,
            expectedRange: [0.65, 0.85],
          });
          checklist.handPositionValid = false;
          deductions += 10;
        }
        break;
      }
    }

    const postureScore = Math.max(45, Math.min(100, 100 - deductions));
    const overallRating: EvaluationRating =
      postureScore >= 88 ? 'perfect' : postureScore >= 72 ? 'adjust' : 'try_again';

    const primaryAdvice =
      violations.length === 0
        ? 'Excellent biomechanical alignment — joints relaxed and balanced.'
        : violations[0].correction;

    return {
      status: 'tracking',
      confidence,
      postureScore,
      overallRating,
      metrics,
      violations,
      checklist,
      primaryAdvice,
      technicalLimitationNotice,
      timestampMs,
    };
  }
}
