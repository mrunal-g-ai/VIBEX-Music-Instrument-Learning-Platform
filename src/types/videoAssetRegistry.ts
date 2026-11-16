/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PianoLessonId } from './pianoKingdom';

export type VideoAssetStatus =
  | 'awaiting_generation'
  | 'queued'
  | 'generating'
  | 'ready_generated'
  | 'failed'
  | 'procedural_fallback';

export interface ScenePromptSpecification {
  sceneIndex: number;
  sceneTitle: string;
  durationSeconds: number;
  cameraPerspective: 'wide_recital' | 'side_posture_90deg' | 'topdown_overhead' | 'closeup_knuckles' | 'instructor_portrait';
  lightingDescription: string;
  instructorActionDescription: string;
  characterConsistencyPrompt: string;
  instrumentActionPrompt: string;
  fullVideoGenPrompt: string;
  audioNarrationScript: string;
  closedCaptionsCue: string;
}

export interface LessonVideoManifest {
  lessonId: PianoLessonId;
  lessonNumber: number;
  title: string;
  worldName: string;
  targetResolution: '1080p' | '4k';
  aspectRatio: '16:9' | '9:16';
  status: VideoAssetStatus;
  statusMessage: string;
  lastUpdated: string;
  estimatedDurationSeconds: number;
  scenes: ScenePromptSpecification[];
  generatedVideoUrl?: string;
  thumbnailUrl?: string;
}

export interface VideoAssetRegistryStats {
  totalLessons: number;
  readyGenerated: number;
  awaitingGeneration: number;
  proceduralActive: number;
  totalScenes: number;
}
