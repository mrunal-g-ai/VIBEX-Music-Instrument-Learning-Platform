/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Modular Instrument Detection Configuration & Shared Types
 *
 * Enforces strict per-instrument capabilities:
 *  - Guitar, Violin, Bansuri: Camera + Microphone enabled
 *  - Piano (keyboard): Microphone ONLY — Camera completely disabled
 */

import { InstrumentType } from '../types/vibex';

export type DetectionStatusColor = 'GREEN' | 'RED' | 'YELLOW' | 'GREY';

export interface InstrumentDetectionProfile {
  instrument: InstrumentType;
  label: string;
  cameraEnabled: boolean;
  micEnabled: boolean;
  supportsPolyphonic: boolean;
}

export const INSTRUMENT_DETECTION_CONFIG: Record<
  InstrumentType,
  InstrumentDetectionProfile
> = {
  guitar: {
    instrument: 'guitar',
    label: 'Guitar',
    cameraEnabled: true,
    micEnabled: true,
    supportsPolyphonic: true,
  },
  violin: {
    instrument: 'violin',
    label: 'Violin',
    cameraEnabled: true,
    micEnabled: true,
    supportsPolyphonic: false,
  },
  bansuri: {
    instrument: 'bansuri',
    label: 'Bansuri',
    cameraEnabled: true,
    micEnabled: true,
    supportsPolyphonic: false,
  },
  keyboard: {
    instrument: 'keyboard',
    label: 'Piano',
    cameraEnabled: false, // STRICT: Piano is audio-only; never initialize camera or MediaPipe
    micEnabled: true,
    supportsPolyphonic: true,
  },
};

export function getInstrumentDetectionConfig(
  instrument: InstrumentType
): InstrumentDetectionProfile {
  return INSTRUMENT_DETECTION_CONFIG[instrument];
}

/**
 * Estimates breath-air steadiness from recent RMS amplitude samples for Bansuri.
 * Does NOT claim physical lung capacity measurement.
 */
export function estimateBansuriBreathConsistency(
  rmsSamples: number[]
): 'Steady' | 'Fluctuating' | 'Insufficient data' {
  if (rmsSamples.length < 4) return 'Insufficient data';
  const mean = rmsSamples.reduce((a, b) => a + b, 0) / rmsSamples.length;
  if (mean < 0.015) return 'Insufficient data';
  const variance =
    rmsSamples.reduce((acc, v) => acc + (v - mean) * (v - mean), 0) /
    rmsSamples.length;
  const cv = Math.sqrt(variance) / mean; // coefficient of variation
  return cv <= 0.35 ? 'Steady' : 'Fluctuating';
}
