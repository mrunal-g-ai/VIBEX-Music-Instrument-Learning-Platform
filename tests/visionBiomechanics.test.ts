/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateAngle2D,
  calculateDistance2D,
  calculateSpineAngle,
  calculateKnuckleCurvatureRatio,
  calculateLandmarksConfidence,
  VisionBiomechanicsService,
  VisionCameraManager,
  DynamicMediaPipeLoader,
} from '../src/services/visionBiomechanicsService.ts';
import {
  POSE_LANDMARKS,
  HAND_LANDMARKS,
  LandmarkList,
  LandmarkPoint,
} from '../src/types/vision.ts';

/**
 * Helper to construct an ideal, healthy reference skeleton landmark set
 */
function createIdealPoseLandmarks(): LandmarkList {
  const landmarks: LandmarkList = [];
  for (let i = 0; i <= POSE_LANDMARKS.RIGHT_ANKLE; i++) {
    landmarks.push({ x: 0.5, y: 0.5, visibility: 0.95 });
  }

  // Head and Nose
  landmarks[POSE_LANDMARKS.NOSE] = { x: 0.50, y: 0.25, visibility: 0.98 };

  // Torso & Shoulders (perfectly level horizontal line)
  landmarks[POSE_LANDMARKS.LEFT_SHOULDER] = { x: 0.35, y: 0.40, visibility: 0.95 };
  landmarks[POSE_LANDMARKS.RIGHT_SHOULDER] = { x: 0.65, y: 0.40, visibility: 0.95 };

  // Hips (directly below shoulders -> 90° vertical spine)
  landmarks[POSE_LANDMARKS.LEFT_HIP] = { x: 0.35, y: 0.85, visibility: 0.92 };
  landmarks[POSE_LANDMARKS.RIGHT_HIP] = { x: 0.65, y: 0.85, visibility: 0.92 };

  // Left Arm (ideal posture: ~90° elbow flex, neutral wrist)
  landmarks[POSE_LANDMARKS.LEFT_ELBOW] = { x: 0.25, y: 0.58, visibility: 0.93 };
  landmarks[POSE_LANDMARKS.LEFT_WRIST] = { x: 0.35, y: 0.70, visibility: 0.94 };

  // Right Arm (ideal posture)
  landmarks[POSE_LANDMARKS.RIGHT_ELBOW] = { x: 0.75, y: 0.58, visibility: 0.93 };
  landmarks[POSE_LANDMARKS.RIGHT_WRIST] = { x: 0.65, y: 0.70, visibility: 0.94 };

  return landmarks;
}

/**
 * Helper to construct a 21-point hand landmark set
 */
function createIdealHandLandmarks(curved = true): LandmarkList {
  const hand: LandmarkList = [];
  const wristX = 0.35;
  const wristY = 0.70;

  for (let i = 0; i < 21; i++) {
    hand.push({ x: wristX, y: wristY, visibility: 0.92 });
  }

  hand[HAND_LANDMARKS.WRIST] = { x: wristX, y: wristY, visibility: 0.95 };

  // Forearm vector from (0.25, 0.58) to (0.35, 0.70) has dx = +0.10, dy = +0.12.
  // Continuing parallel in this direction creates a neutral, unbent 180° wrist:
  hand[HAND_LANDMARKS.INDEX_FINGER_MCP] = { x: wristX + 0.045, y: wristY + 0.054, visibility: 0.95 };
  hand[HAND_LANDMARKS.MIDDLE_FINGER_MCP] = { x: wristX + 0.050, y: wristY + 0.060, visibility: 0.95 };

  if (curved) {
    // Curled arch: tip curls closer to wrist than fully extended
    hand[HAND_LANDMARKS.INDEX_FINGER_TIP] = { x: wristX + 0.030, y: wristY + 0.036, visibility: 0.92 };
  } else {
    // Flattened straight extension: tip extended far from wrist
    hand[HAND_LANDMARKS.INDEX_FINGER_TIP] = { x: wristX + 0.080, y: wristY + 0.096, visibility: 0.92 };
  }

  return hand;
}

describe('Vision Biomechanics & Computer Vision Suite', () => {
  const service = VisionBiomechanicsService.getInstance();

  // 1. Geometric & Mathematical Landmark Calculations
  describe('Landmark Processing & Mathematical Geometric Calculations', () => {
    it('should calculate accurate 2D angles across right, straight, and acute angles', () => {
      // 90 degree angle
      const p1: LandmarkPoint = { x: 0, y: 1 };
      const vertex: LandmarkPoint = { x: 0, y: 0 };
      const p3: LandmarkPoint = { x: 1, y: 0 };
      assert.strictEqual(calculateAngle2D(p1, vertex, p3), 90);

      // 180 degree straight line
      const left: LandmarkPoint = { x: -1, y: 0 };
      const right: LandmarkPoint = { x: 1, y: 0 };
      assert.strictEqual(calculateAngle2D(left, vertex, right), 180);

      // 45 degree angle
      const diag: LandmarkPoint = { x: 1, y: 1 };
      assert.strictEqual(calculateAngle2D(p3, vertex, diag), 45);
    });

    it('should calculate accurate Euclidean distance', () => {
      const p1: LandmarkPoint = { x: 0.3, y: 0.4 };
      const p2: LandmarkPoint = { x: 0.0, y: 0.0 };
      const dist = calculateDistance2D(p1, p2);
      assert.ok(Math.abs(dist - 0.5) < 1e-4, `Expected 0.5, got ${dist}`);
    });

    it('should calculate vertical spine angle (90°) for upright posture', () => {
      const midShoulder: LandmarkPoint = { x: 0.5, y: 0.3 };
      const midHip: LandmarkPoint = { x: 0.5, y: 0.8 };
      const spineAngle = calculateSpineAngle(midShoulder, midHip);
      assert.strictEqual(spineAngle, 90);
    });

    it('should calculate knuckle curvature ratio distinguishing curved vs flat fingers', () => {
      const curvedHand = createIdealHandLandmarks(true);
      const flatHand = createIdealHandLandmarks(false);

      const curvedRatio = calculateKnuckleCurvatureRatio(curvedHand);
      const flatRatio = calculateKnuckleCurvatureRatio(flatHand);

      assert.ok(curvedRatio < 0.80, `Curved hand ratio should be < 0.80, got ${curvedRatio}`);
      assert.ok(flatRatio > 0.85, `Flat hand ratio should be > 0.85, got ${flatRatio}`);
    });
  });

  // 2. Missing Landmarks & Occlusion
  describe('Missing Landmarks & Occlusion Handling', () => {
    it('should handle undefined or truncated landmarks gracefully with occluded status', () => {
      const resultUndef = service.evaluateBiomechanics('guitar', undefined);
      assert.strictEqual(resultUndef.status, 'occluded');
      assert.strictEqual(resultUndef.confidence, 0);
      assert.ok(resultUndef.postureScore < 75);
      assert.strictEqual(resultUndef.violations[0].id, 'landmarks_missing');
      assert.strictEqual(resultUndef.checklist.visibleUpperBody, false);

      const resultTrunc = service.evaluateBiomechanics('piano' as any, [{ x: 0.5, y: 0.5 }]);
      assert.strictEqual(resultTrunc.status, 'occluded');
    });

    it('should communicate webcam scope and limitations transparently', () => {
      const result = service.evaluateBiomechanics('guitar', undefined);
      assert.ok(result.technicalLimitationNotice.includes('Webcam Biomechanics Notice'));
      assert.ok(result.technicalLimitationNotice.includes('tactile'));
    });
  });

  // 3. Low-Confidence Detections
  describe('Low-Confidence Detections', () => {
    it('should detect low confidence when landmark visibility is degraded', () => {
      const lowConfidencePose = createIdealPoseLandmarks().map((pt) => ({
        ...pt,
        visibility: 0.25,
      }));

      const result = service.evaluateBiomechanics('guitar', lowConfidencePose);
      assert.strictEqual(result.status, 'low_confidence');
      assert.ok(result.confidence < 0.4);
      assert.strictEqual(result.violations[0].id, 'low_confidence_lighting');
      assert.strictEqual(result.checklist.lightingOptimal, false);
      assert.ok(result.primaryAdvice.includes('lighting'));
    });
  });

  // 4. Valid Baseline Posture
  describe('Valid Posture Evaluation', () => {
    it('should grant high score (>=90) and perfect rating for ideal biomechanics', () => {
      const idealPose = createIdealPoseLandmarks();
      const idealHand = createIdealHandLandmarks(true);

      const result = service.evaluateBiomechanics('guitar', idealPose, idealHand);
      assert.strictEqual(result.status, 'tracking');
      assert.ok(result.postureScore >= 90, `Score expected >= 90, got ${result.postureScore}`);
      assert.strictEqual(result.overallRating, 'perfect');
      assert.strictEqual(result.violations.length, 0);
      assert.strictEqual(result.checklist.spineUpright, true);
      assert.strictEqual(result.checklist.shouldersLevel, true);
      assert.strictEqual(result.checklist.wristNeutral, true);
    });
  });

  // 5. Common Posture Deviations (Spine & Shoulders)
  describe('Common Posture Deviations', () => {
    it('should detect forward spine slouching (< 75°)', () => {
      const slouchPose = createIdealPoseLandmarks();
      // Move shoulders forward relative to hips -> spine angle drops
      slouchPose[POSE_LANDMARKS.LEFT_SHOULDER].x += 0.35;
      slouchPose[POSE_LANDMARKS.RIGHT_SHOULDER].x += 0.35;

      const result = service.evaluateBiomechanics('guitar', slouchPose);
      const slouchViolation = result.violations.find((v) => v.id === 'spine_slouch');
      assert.ok(slouchViolation, 'Expected spine_slouch violation');
      assert.strictEqual(result.checklist.spineUpright, false);
      assert.ok(result.postureScore < 90);
    });

    it('should detect asymmetric shoulder hunch (> 12°)', () => {
      const hunchPose = createIdealPoseLandmarks();
      // Shrug left shoulder up
      hunchPose[POSE_LANDMARKS.LEFT_SHOULDER].y -= 0.15;

      const result = service.evaluateBiomechanics('guitar', hunchPose);
      const shoulderViolation = result.violations.find((v) => v.id === 'shoulder_asymmetry');
      assert.ok(shoulderViolation, 'Expected shoulder_asymmetry violation');
      assert.strictEqual(result.checklist.shouldersLevel, false);
    });
  });

  // 6. Instrument-Specific Posture & Positioning
  describe('Instrument-Specific Ergonomic Detection', () => {
    // Guitar
    it('should detect guitar fretting wrist collapse and flattened fingers', () => {
      const pose = createIdealPoseLandmarks();
      // Sharp wrist bend: move wrist drastically down and sideways
      pose[POSE_LANDMARKS.LEFT_WRIST] = { x: 0.48, y: 0.70, visibility: 0.95 };
      const flatHand = createIdealHandLandmarks(false);
      // Place MCP to form acute wrist angle
      flatHand[HAND_LANDMARKS.MIDDLE_FINGER_MCP] = { x: 0.49, y: 0.85, visibility: 0.95 };

      const result = service.evaluateBiomechanics('guitar', pose, flatHand);
      const wristViolation = result.violations.find((v) => v.id === 'guitar_wrist_collapse');
      const flatViolation = result.violations.find((v) => v.id === 'guitar_flat_fingers');

      assert.ok(wristViolation, 'Expected guitar_wrist_collapse');
      assert.ok(flatViolation, 'Expected guitar_flat_fingers');
      assert.strictEqual(result.checklist.wristNeutral, false);
    });

    // Keyboard / Piano
    it('should detect keyboard dropped wrist below keybed', () => {
      const pose = createIdealPoseLandmarks();
      // Drop wrist downward below keybed plane
      pose[POSE_LANDMARKS.LEFT_WRIST] = { x: 0.35, y: 0.85, visibility: 0.95 };
      const flatHand = createIdealHandLandmarks(false);
      // Place MCP above dropped wrist (wrist sagging lower than knuckles)
      flatHand[HAND_LANDMARKS.MIDDLE_FINGER_MCP] = { x: 0.38, y: 0.75, visibility: 0.95 };

      const result = service.evaluateBiomechanics('keyboard', pose, flatHand);
      const wristViolation = result.violations.find((v) => v.id === 'keyboard_dropped_wrist');
      assert.ok(wristViolation, 'Expected keyboard_dropped_wrist violation');
      assert.strictEqual(result.checklist.wristNeutral, false);
      assert.ok(result.violations.some((v) => v.id === 'keyboard_flat_fingers'));
    });

    // Violin
    it('should detect violin dropped scroll and collapsed left wrist', () => {
      const pose = createIdealPoseLandmarks();
      // Dropped scroll: elbow collapsed < 60°
      pose[POSE_LANDMARKS.LEFT_ELBOW] = { x: 0.33, y: 0.48, visibility: 0.95 };
      pose[POSE_LANDMARKS.LEFT_WRIST] = { x: 0.34, y: 0.42, visibility: 0.95 };
      const hand = createIdealHandLandmarks(true);
      hand[HAND_LANDMARKS.MIDDLE_FINGER_MCP] = { x: 0.44, y: 0.42, visibility: 0.95 };

      const result = service.evaluateBiomechanics('violin', pose, hand);
      const scrollViolation = result.violations.find((v) => v.id === 'violin_scroll_drop');
      assert.ok(scrollViolation, 'Expected violin_scroll_drop violation');
      assert.strictEqual(scrollViolation?.severity, 'critical');
    });

    // Bansuri
    it('should detect bansuri arm over-extension and curled claw fingertips', () => {
      const pose = createIdealPoseLandmarks();
      // Arm over-extended straight forward: elbow angle > 150°
      pose[POSE_LANDMARKS.LEFT_SHOULDER] = { x: 0.30, y: 0.40, visibility: 0.95 };
      pose[POSE_LANDMARKS.LEFT_ELBOW] = { x: 0.20, y: 0.48, visibility: 0.95 };
      pose[POSE_LANDMARKS.LEFT_WRIST] = { x: 0.10, y: 0.56, visibility: 0.95 };

      // Curled claw hand
      const clawHand = createIdealHandLandmarks(true);
      clawHand[HAND_LANDMARKS.INDEX_FINGER_TIP] = { x: 0.35, y: 0.72, visibility: 0.95 };
      clawHand[HAND_LANDMARKS.INDEX_FINGER_MCP] = { x: 0.35, y: 0.85, visibility: 0.95 };

      const result = service.evaluateBiomechanics('bansuri', pose, clawHand);
      const armViolation = result.violations.find((v) => v.id === 'bansuri_arm_extension');
      assert.ok(armViolation, 'Expected bansuri_arm_extension violation');
    });
  });

  // 7. Camera Initialization Failure & Permission Denied Handling
  describe('Camera Lifecycle & Permission Denial Handling', () => {
    it('should report camera_not_found when navigator.mediaDevices is absent', async () => {
      const manager = new VisionCameraManager();
      const fakeVideo = {} as HTMLVideoElement;

      // In Node environment, navigator.mediaDevices is undefined
      const res = await manager.startCamera(fakeVideo);
      assert.strictEqual(res.success, false);
      assert.strictEqual(res.errorStatus, 'camera_not_found');
      assert.ok(res.errorMessage?.includes('not supported'));
    });

    it('should categorize NotAllowedError as camera_denied', async () => {
      const manager = new VisionCameraManager();
      const fakeVideo = {} as HTMLVideoElement;

      // Mock mediaDevices safely using Object.defineProperty
      const originalDesc = Object.getOwnPropertyDescriptor(globalThis, 'navigator');
      try {
        Object.defineProperty(globalThis, 'navigator', {
          value: {
            mediaDevices: {
              getUserMedia: async () => {
                const err = new Error('Permission Denied');
                err.name = 'NotAllowedError';
                throw err;
              },
            },
          },
          configurable: true,
          writable: true,
        });

        const res = await manager.startCamera(fakeVideo);
        assert.strictEqual(res.success, false);
        assert.strictEqual(res.errorStatus, 'camera_denied');
        assert.ok(res.errorMessage?.includes('denied'));
      } finally {
        if (originalDesc) {
          Object.defineProperty(globalThis, 'navigator', originalDesc);
        } else {
          delete (globalThis as any).navigator;
        }
      }
    });

    it('should cleanly stop camera stream and release tracks', () => {
      const manager = new VisionCameraManager();
      let trackStopped = false;
      const fakeTrack = {
        stop: () => {
          trackStopped = true;
        },
      };
      (manager as any).stream = {
        getTracks: () => [fakeTrack],
        active: true,
      };

      manager.stopCamera();
      assert.strictEqual(trackStopped, true);
      assert.strictEqual(manager.isActive(), false);
    });
  });

  // 8. Dynamic Model Loading Failure & Fallback
  describe('Dynamic MediaPipe Loader & Fallback Handling', () => {
    it('should handle non-browser / offline environment without crashing', async () => {
      const status = await DynamicMediaPipeLoader.loadScripts(100);
      assert.strictEqual(typeof status.poseAvailable, 'boolean');
      assert.strictEqual(typeof status.handsAvailable, 'boolean');
    });
  });
});
