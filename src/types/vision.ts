/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { InstrumentType, EvaluationRating } from './vibex';

export interface LandmarkPoint {
  x: number; // Normalized coordinate [0, 1]
  y: number; // Normalized coordinate [0, 1]
  z?: number; // Relative depth
  visibility?: number; // Confidence / visibility score [0, 1]
}

export type LandmarkList = LandmarkPoint[];

/**
 * Standard MediaPipe Pose Landmark Indices (subset of 33 landmarks)
 */
export const POSE_LANDMARKS = {
  NOSE: 0,
  LEFT_EYE_INNER: 1,
  LEFT_EYE: 2,
  LEFT_EYE_OUTER: 3,
  RIGHT_EYE_INNER: 4,
  RIGHT_EYE: 5,
  RIGHT_EYE_OUTER: 6,
  LEFT_EAR: 7,
  RIGHT_EAR: 8,
  MOUTH_LEFT: 9,
  MOUTH_RIGHT: 10,
  LEFT_SHOULDER: 11,
  RIGHT_SHOULDER: 12,
  LEFT_ELBOW: 13,
  RIGHT_ELBOW: 14,
  LEFT_WRIST: 15,
  RIGHT_WRIST: 16,
  LEFT_PINKY: 17,
  RIGHT_PINKY: 18,
  LEFT_INDEX: 19,
  RIGHT_INDEX: 20,
  LEFT_THUMB: 21,
  RIGHT_THUMB: 22,
  LEFT_HIP: 23,
  RIGHT_HIP: 24,
  LEFT_KNEE: 25,
  RIGHT_KNEE: 26,
  LEFT_ANKLE: 27,
  RIGHT_ANKLE: 28,
} as const;

/**
 * Standard MediaPipe Hand Landmark Indices (21 landmarks)
 */
export const HAND_LANDMARKS = {
  WRIST: 0,
  THUMB_CMC: 1,
  THUMB_MCP: 2,
  THUMB_IP: 3,
  THUMB_TIP: 4,
  INDEX_FINGER_MCP: 5,
  INDEX_FINGER_PIP: 6,
  INDEX_FINGER_DIP: 7,
  INDEX_FINGER_TIP: 8,
  MIDDLE_FINGER_MCP: 9,
  MIDDLE_FINGER_PIP: 10,
  MIDDLE_FINGER_DIP: 11,
  MIDDLE_FINGER_TIP: 12,
  RING_FINGER_MCP: 13,
  RING_FINGER_PIP: 14,
  RING_FINGER_DIP: 15,
  RING_FINGER_TIP: 16,
  PINKY_MCP: 17,
  PINKY_PIP: 18,
  PINKY_DIP: 19,
  PINKY_TIP: 20,
} as const;

export type VisionTrackingStatus =
  | 'initializing'
  | 'tracking'
  | 'calibrating'
  | 'low_confidence'
  | 'occluded'
  | 'camera_denied'
  | 'camera_not_found'
  | 'model_error'
  | 'fallback_guide';

export interface BiomechanicalMetrics {
  spineAngleDeg: number; // Angle relative to vertical (ideal ~85°-95°)
  shoulderTiltDeg: number; // Horizontal asymmetry between shoulders (ideal ~0°-5°)
  leftElbowAngleDeg?: number; // Flexion angle at elbow
  rightElbowAngleDeg?: number;
  leftWristAngleDeg?: number; // Flexion/extension angle at wrist
  rightWristAngleDeg?: number;
  leftKnuckleArchRatio?: number; // Ratio of tip-to-wrist vs MCP-to-wrist (curvature index)
  rightKnuckleArchRatio?: number;
  instrumentTiltDeg?: number; // Estimated instrument angle in 2D space
}

export interface PostureViolation {
  id: string;
  severity: 'info' | 'warning' | 'critical';
  title: string;
  description: string;
  correction: string;
  metricValue?: number;
  expectedRange?: [number, number];
}

export interface VisionAnalysisResult {
  status: VisionTrackingStatus;
  confidence: number; // 0 to 1
  postureScore: number; // 0 to 100
  overallRating: EvaluationRating;
  metrics: BiomechanicalMetrics;
  violations: PostureViolation[];
  checklist: Record<string, boolean>;
  primaryAdvice: string;
  technicalLimitationNotice: string;
  timestampMs: number;
}

export interface CameraConfig {
  width: number;
  height: number;
  facingMode: 'user' | 'environment';
}

export interface DetectedSkeletonData {
  poseLandmarks?: LandmarkList;
  leftHandLandmarks?: LandmarkList;
  rightHandLandmarks?: LandmarkList;
  timestampMs: number;
}
