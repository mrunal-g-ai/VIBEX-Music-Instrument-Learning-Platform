/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AudioAssetManager } from './AudioAssetManager';
import { PlaybackSynchronizer } from './PlaybackSynchronizer';
import { PerformanceEvaluator } from './PerformanceEvaluator';
import { VibexAudioEngine } from '../audioEngine';

/**
 * Unified Song AudioEngine facade combining:
 * - Web Audio instrument synthesis & licensed asset validation (AudioAssetManager)
 * - Master AudioContext.currentTime lookahead scheduler & rAF playhead (PlaybackSynchronizer)
 * - YIN pitch & timing microphone capture (VibexAudioEngine)
 * - Real-input-only note accuracy & timing scorer (PerformanceEvaluator)
 */
export const AudioEngine = {
  assets: AudioAssetManager.getInstance(),
  mic: VibexAudioEngine.getInstance(),
  createSynchronizer: (
    ...args: ConstructorParameters<typeof PlaybackSynchronizer>
  ) => new PlaybackSynchronizer(...args),
  createEvaluator: (
    ...args: ConstructorParameters<typeof PerformanceEvaluator>
  ) => new PerformanceEvaluator(...args),
};

export { AudioAssetManager, PlaybackSynchronizer, PerformanceEvaluator };
