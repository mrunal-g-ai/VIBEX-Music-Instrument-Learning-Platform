/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  ChordQuality,
  ChordCandidate,
  ChromagramResult,
  ShrutiDefinition,
  SwaraDetectionResult,
  GuitarStringTuning,
  VibratoAnalysis,
  BansuriBreathAnalysis,
  ComprehensiveAudioAnalysis,
  SwaraType,
  SaptakOctave,
} from '../types/audioAnalysis';
import { InstrumentType } from '../types/vibex';

export const PITCH_CLASS_NAMES = [
  'C',
  'C#',
  'D',
  'D#',
  'E',
  'F',
  'F#',
  'G',
  'G#',
  'A',
  'A#',
  'B',
] as const;

/**
 * Historical 22-Shruti Reference Framework (Gandharva / Natyashastra)
 * Ratios are authentic Just Intonation (not equal temperament semitones)
 */
export const SHRUTI_FRAMEWORK: ShrutiDefinition[] = [
  { index: 1, name: 'Kshobhini', swaraKey: 'Sa', ratio: [1, 1], ratioDecimal: 1.0, centsFromSa: 0.0 },
  { index: 2, name: 'Tivra', swaraKey: 'komal Re', ratio: [256, 243], ratioDecimal: 256 / 243, centsFromSa: 90.22 },
  { index: 3, name: 'Kumudvati', swaraKey: 'komal Re', ratio: [16, 15], ratioDecimal: 16 / 15, centsFromSa: 111.73 },
  { index: 4, name: 'Manda', swaraKey: 'komal Re', ratio: [10, 9], ratioDecimal: 10 / 9, centsFromSa: 182.4 },
  { index: 5, name: 'Chandovati', swaraKey: 'shuddha Re', ratio: [9, 8], ratioDecimal: 9 / 8, centsFromSa: 203.91 },
  { index: 6, name: 'Dayavati', swaraKey: 'komal Ga', ratio: [32, 27], ratioDecimal: 32 / 27, centsFromSa: 294.13 },
  { index: 7, name: 'Ranjani', swaraKey: 'komal Ga', ratio: [6, 5], ratioDecimal: 6 / 5, centsFromSa: 315.64 },
  { index: 8, name: 'Raktika', swaraKey: 'shuddha Ga', ratio: [5, 4], ratioDecimal: 5 / 4, centsFromSa: 386.31 },
  { index: 9, name: 'Raudri', swaraKey: 'shuddha Ga', ratio: [81, 64], ratioDecimal: 81 / 64, centsFromSa: 407.82 },
  { index: 10, name: 'Krodha', swaraKey: 'shuddha Ma', ratio: [4, 3], ratioDecimal: 4 / 3, centsFromSa: 498.04 },
  { index: 11, name: 'Vajrika', swaraKey: 'shuddha Ma', ratio: [27, 20], ratioDecimal: 27 / 20, centsFromSa: 519.55 },
  { index: 12, name: 'Prasarini', swaraKey: 'tivra Ma', ratio: [45, 32], ratioDecimal: 45 / 32, centsFromSa: 590.22 },
  { index: 13, name: 'Priti', swaraKey: 'tivra Ma', ratio: [64, 45], ratioDecimal: 64 / 45, centsFromSa: 609.78 },
  { index: 14, name: 'Marjani', swaraKey: 'Pa', ratio: [3, 2], ratioDecimal: 3 / 2, centsFromSa: 701.96 },
  { index: 15, name: 'Kshiti', swaraKey: 'komal Dha', ratio: [128, 81], ratioDecimal: 128 / 81, centsFromSa: 792.18 },
  { index: 16, name: 'Rakta', swaraKey: 'komal Dha', ratio: [8, 5], ratioDecimal: 8 / 5, centsFromSa: 813.69 },
  { index: 17, name: 'Sandipani', swaraKey: 'komal Dha', ratio: [5, 3], ratioDecimal: 5 / 3, centsFromSa: 884.36 },
  { index: 18, name: 'Alapini', swaraKey: 'shuddha Dha', ratio: [27, 16], ratioDecimal: 27 / 16, centsFromSa: 905.87 },
  { index: 19, name: 'Madanti', swaraKey: 'komal Ni', ratio: [16, 9], ratioDecimal: 16 / 9, centsFromSa: 996.09 },
  { index: 20, name: 'Rohini', swaraKey: 'komal Ni', ratio: [9, 5], ratioDecimal: 9 / 5, centsFromSa: 1017.6 },
  { index: 21, name: 'Ramya', swaraKey: 'shuddha Ni', ratio: [15, 8], ratioDecimal: 15 / 8, centsFromSa: 1088.27 },
  { index: 22, name: 'Ugra', swaraKey: 'shuddha Ni', ratio: [243, 128], ratioDecimal: 243 / 128, centsFromSa: 1109.78 },
];

/**
 * 12 Standard Swaras in Indian Classical Music with their Just Intonation Targets
 */
export const SWARA_STANDARD_INTERVALS = [
  { name: 'Sa', fullTitle: 'Shadja (Sa)', type: 'achala' as SwaraType, cents: 0.0, shrutiIndex: 1 },
  { name: 're', fullTitle: 'Komal Rishabh (re)', type: 'komal' as SwaraType, cents: 111.73, shrutiIndex: 3 },
  { name: 'Re', fullTitle: 'Shuddha Rishabh (Re)', type: 'shuddha' as SwaraType, cents: 203.91, shrutiIndex: 5 },
  { name: 'ga', fullTitle: 'Komal Gandhar (ga)', type: 'komal' as SwaraType, cents: 315.64, shrutiIndex: 7 },
  { name: 'Ga', fullTitle: 'Shuddha Gandhar (Ga)', type: 'shuddha' as SwaraType, cents: 386.31, shrutiIndex: 8 },
  { name: 'ma', fullTitle: 'Shuddha Madhyam (ma)', type: 'shuddha' as SwaraType, cents: 498.04, shrutiIndex: 10 },
  { name: 'Ma', fullTitle: 'Tivra Madhyam (Ma)', type: 'tivra' as SwaraType, cents: 590.22, shrutiIndex: 12 },
  { name: 'Pa', fullTitle: 'Pancham (Pa)', type: 'achala' as SwaraType, cents: 701.96, shrutiIndex: 14 },
  { name: 'dha', fullTitle: 'Komal Dhaivat (dha)', type: 'komal' as SwaraType, cents: 813.69, shrutiIndex: 16 },
  { name: 'Dha', fullTitle: 'Shuddha Dhaivat (Dha)', type: 'shuddha' as SwaraType, cents: 905.87, shrutiIndex: 18 },
  { name: 'ni', fullTitle: 'Komal Nishad (ni)', type: 'komal' as SwaraType, cents: 1017.6, shrutiIndex: 20 },
  { name: 'Ni', fullTitle: 'Shuddha Nishad (Ni)', type: 'shuddha' as SwaraType, cents: 1088.27, shrutiIndex: 21 },
];

/**
 * Standard Guitar string frequencies (Standard Tuning E A D G B E)
 */
export const GUITAR_STANDARD_STRINGS = [
  { stringNumber: 6, targetNote: 'E2', targetFrequency: 82.41 },
  { stringNumber: 5, targetNote: 'A2', targetFrequency: 110.0 },
  { stringNumber: 4, targetNote: 'D3', targetFrequency: 146.83 },
  { stringNumber: 3, targetNote: 'G3', targetFrequency: 196.0 },
  { stringNumber: 2, targetNote: 'B3', targetFrequency: 246.94 },
  { stringNumber: 1, targetNote: 'E4', targetFrequency: 329.63 },
];

/**
 * Chord Profile Templates (intervals relative to root)
 */
interface ChordTemplate {
  quality: ChordQuality;
  suffix: string;
  intervals: number[]; // semitone offsets from root
  weights: number[]; // harmonic importance weights
}

export const CHORD_TEMPLATES: ChordTemplate[] = [
  { quality: 'maj', suffix: 'Maj', intervals: [0, 4, 7], weights: [1.0, 0.9, 0.8] },
  { quality: 'min', suffix: 'min', intervals: [0, 3, 7], weights: [1.0, 0.9, 0.8] },
  { quality: '7', suffix: '7', intervals: [0, 4, 7, 10], weights: [1.0, 0.8, 0.7, 0.9] },
  { quality: 'maj7', suffix: 'Maj7', intervals: [0, 4, 7, 11], weights: [1.0, 0.8, 0.7, 0.9] },
  { quality: 'min7', suffix: 'min7', intervals: [0, 3, 7, 10], weights: [1.0, 0.8, 0.7, 0.9] },
  { quality: 'dim', suffix: 'dim', intervals: [0, 3, 6], weights: [1.0, 0.9, 0.9] },
  { quality: 'aug', suffix: 'aug', intervals: [0, 4, 8], weights: [1.0, 0.9, 0.9] },
  { quality: 'sus4', suffix: 'sus4', intervals: [0, 5, 7], weights: [1.0, 0.9, 0.8] },
  { quality: 'sus2', suffix: 'sus2', intervals: [0, 2, 7], weights: [1.0, 0.9, 0.8] },
  { quality: '5', suffix: '5', intervals: [0, 7], weights: [1.0, 0.9] },
];

/**
 * 1. CHROMAGRAM EXTRACTION FROM FFT MAGNITUDE BINS
 */
export function extractChromagram(
  magnitudes: Float32Array,
  sampleRate: number,
  minFreq = 65,
  maxFreq = 2200,
  noiseThresholdRatio = 0.05
): ChromagramResult {
  const bins = new Float32Array(12);
  const numBins = magnitudes.length;
  const binResolution = sampleRate / (numBins * 2);

  // Compute RMS total energy & noise floor
  let totalEnergy = 0;
  let maxMag = 0;
  for (let i = 0; i < numBins; i++) {
    const val = magnitudes[i];
    totalEnergy += val * val;
    if (val > maxMag) maxMag = val;
  }
  const rms = Math.sqrt(totalEnergy / numBins);
  const noiseFloor = maxMag * noiseThresholdRatio;

  // Unvoiced / silence threshold
  if (maxMag < 0.015 || rms < 0.005) {
    return {
      bins,
      dominantPitchClass: 0,
      totalEnergy: 0,
      noiseFloor,
      isVoiced: false,
    };
  }

  // Map each FFT frequency bin into 12 semitone pitch classes
  const minBin = Math.max(1, Math.floor(minFreq / binResolution));
  const maxBin = Math.min(numBins - 1, Math.ceil(maxFreq / binResolution));

  for (let i = minBin; i <= maxBin; i++) {
    const mag = magnitudes[i];
    if (mag <= noiseFloor) continue;

    const freq = i * binResolution;
    if (freq < 40) continue;

    // Standard MIDI formula: 69 + 12 * log2(f / 440)
    const midi = 69 + 12 * Math.log2(freq / 440);
    const semitone = Math.round(midi);
    const pitchClass = ((semitone % 12) + 12) % 12;

    // Harmonic attenuation weight: lower fundamental octaves have higher priority
    const octaveWeight = Math.max(0.2, 1.0 - (freq / maxFreq) * 0.5);
    bins[pitchClass] += mag * octaveWeight;
  }

  // Normalize chromagram to [0, 1]
  let maxChroma = 0;
  let dominantPitchClass = 0;
  for (let c = 0; c < 12; c++) {
    if (bins[c] > maxChroma) {
      maxChroma = bins[c];
      dominantPitchClass = c;
    }
  }

  if (maxChroma > 1e-6) {
    for (let c = 0; c < 12; c++) {
      bins[c] /= maxChroma;
    }
  }

  return {
    bins,
    dominantPitchClass,
    totalEnergy: rms,
    noiseFloor,
    isVoiced: maxChroma > 0.1,
  };
}

/**
 * 2. POLYPHONIC CHORD RECOGNITION VIA TEMPLATE MATCHING
 */
export function classifyChordFromChromagram(
  chromagram: ChromagramResult,
  instrument?: 'guitar' | 'keyboard'
): ChordCandidate | null {
  if (!chromagram.isVoiced) return null;

  const bins = chromagram.bins;
  let bestCandidate: ChordCandidate | null = null;
  let bestScore = -Infinity;

  // Evaluate every root (0 to 11) against every chord profile template
  for (let root = 0; root < 12; root++) {
    for (const template of CHORD_TEMPLATES) {
      let matchScore = 0;
      let nonChordPenalty = 0;
      let activeNotes: number[] = [];

      // Create target profile vector
      const inChord = new Set<number>();
      for (let i = 0; i < template.intervals.length; i++) {
        const pc = (root + template.intervals[i]) % 12;
        inChord.add(pc);
        activeNotes.push(pc);
        // Energy of target note weighted by template importance
        matchScore += bins[pc] * template.weights[i];
      }

      // Penalize energy present in non-chord tones
      for (let pc = 0; pc < 12; pc++) {
        if (!inChord.has(pc)) {
          nonChordPenalty += bins[pc] * 0.45;
        }
      }

      // Root note presence is crucial for chord identification
      const rootBonus = bins[root] > 0.4 ? 0.3 : 0;
      const netScore = (matchScore / template.intervals.length) - nonChordPenalty + rootBonus;

      if (netScore > bestScore) {
        bestScore = netScore;
        const rootName = PITCH_CLASS_NAMES[root];
        const noteNames = activeNotes.map((pc) => PITCH_CLASS_NAMES[pc]);

        // Honest confidence calculation [0, 1]
        const confidence = Math.max(0, Math.min(1, (netScore + 0.3) / 1.3));

        bestCandidate = {
          root: rootName,
          quality: template.quality,
          displayName: `${rootName} ${template.suffix}`,
          confidence: Number(confidence.toFixed(2)),
          notes: noteNames,
          pitchClasses: activeNotes,
        };
      }
    }
  }

  // Filter out low confidence candidates (< 0.45)
  if (bestCandidate && bestCandidate.confidence >= 0.45) {
    return bestCandidate;
  }
  return null;
}

/**
 * 3. MICROTONAL 22-SHRUTI & SWARA DETECTION (Configurable Tonic)
 */
export function detectMicrotonalSwara(
  frequency: number,
  tonicFrequency = 261.63, // Default Sa = C4 (261.63 Hz)
  tonicName = 'C'
): SwaraDetectionResult | null {
  if (frequency < 50 || frequency > 3000) return null;

  // Determine Saptak (Octave) relative to tonic
  let saptak: SaptakOctave = 'madhya';
  let normalizedFreq = frequency;

  // Fold frequency into single octave [tonicFrequency, 2 * tonicFrequency)
  while (normalizedFreq < tonicFrequency * 0.96) {
    normalizedFreq *= 2;
    saptak = 'mandra';
  }
  while (normalizedFreq >= tonicFrequency * 1.96) {
    normalizedFreq /= 2;
    saptak = 'taar';
  }

  // Calculate cents from tonic: 1200 * log2(f / f_tonic)
  const centsFromTonic = 1200 * Math.log2(normalizedFreq / tonicFrequency);

  // 1. Find nearest Standard Swara (out of 12 standard swaras)
  let bestSwara = SWARA_STANDARD_INTERVALS[0];
  let minSwaraDiff = Infinity;

  for (const swara of SWARA_STANDARD_INTERVALS) {
    let diff = Math.abs(centsFromTonic - swara.cents);
    if (diff < minSwaraDiff) {
      minSwaraDiff = diff;
      bestSwara = swara;
    }
  }

  // 2. Find nearest 22-Shruti
  let bestShruti = SHRUTI_FRAMEWORK[0];
  let minShrutiDiff = Infinity;

  for (const shruti of SHRUTI_FRAMEWORK) {
    let diff = Math.abs(centsFromTonic - shruti.centsFromSa);
    if (diff < minShrutiDiff) {
      minShrutiDiff = diff;
      bestShruti = shruti;
    }
  }

  // Compute exact target frequency for the swara
  const octaveMultiplier = saptak === 'mandra' ? 0.5 : saptak === 'taar' ? 2.0 : 1.0;
  const targetFrequency = tonicFrequency * Math.pow(2, bestSwara.cents / 1200) * octaveMultiplier;
  const centsDeviation = Math.round(1200 * Math.log2(frequency / targetFrequency));

  return {
    swaraName: bestSwara.name,
    swaraFullTitle: bestSwara.fullTitle,
    swaraType: bestSwara.type,
    saptak,
    exactFrequency: Number(frequency.toFixed(2)),
    targetFrequency: Number(targetFrequency.toFixed(2)),
    centsDeviation,
    shruti: bestShruti,
    tonicFrequency,
    tonicName,
  };
}

/**
 * 4. GUITAR STRING TUNING & ADVICE
 */
export function evaluateGuitarStringTuning(
  detectedFrequency: number | null
): GuitarStringTuning[] {
  return GUITAR_STANDARD_STRINGS.map((str) => {
    if (!detectedFrequency) {
      return {
        ...str,
        detectedFrequency: null,
        centsDeviation: 0,
        isInTune: false,
        tuningAdvice: 'Pluck string',
      };
    }

    const cents = Math.round(1200 * Math.log2(detectedFrequency / str.targetFrequency));
    const isNearby = Math.abs(cents) <= 150;
    const isInTune = isNearby && Math.abs(cents) <= 5;

    let advice = 'Pluck string';
    if (isNearby) {
      if (isInTune) {
        advice = 'In Tune (Perfect)';
      } else if (cents > 0) {
        advice = `Too sharp (+${cents}c) — loosen peg slightly`;
      } else {
        advice = `Too flat (${cents}c) — tighten peg slightly`;
      }
    }

    return {
      ...str,
      detectedFrequency: isNearby ? Number(detectedFrequency.toFixed(2)) : null,
      centsDeviation: isNearby ? cents : 0,
      isInTune,
      tuningAdvice: advice,
    };
  });
}

/**
 * 5. VIOLIN VIBRATO ANALYSIS
 * Analyzes pitch buffer history (50-100 frames) for periodic frequency modulation (4.5 to 7.5 Hz)
 */
export function analyzeViolinVibrato(
  pitchHistory: number[],
  sampleIntervalMs = 25
): VibratoAnalysis {
  if (pitchHistory.length < 20) {
    return { hasVibrato: false, rateHz: 0, depthCents: 0, stabilityScore: 70 };
  }

  // Filter out unvoiced / zero pitches
  const validPitches = pitchHistory.filter((p) => p > 50 && p < 2000);
  if (validPitches.length < 15) {
    return { hasVibrato: false, rateHz: 0, depthCents: 0, stabilityScore: 50 };
  }

  // Compute mean pitch and convert to cents deviation from mean
  const meanPitch = validPitches.reduce((a, b) => a + b, 0) / validPitches.length;
  const centsArray = validPitches.map((p) => 1200 * Math.log2(p / meanPitch));

  // Count zero crossings of centsArray
  let zeroCrossings = 0;
  for (let i = 1; i < centsArray.length; i++) {
    if ((centsArray[i - 1] < 0 && centsArray[i] >= 0) || (centsArray[i - 1] >= 0 && centsArray[i] < 0)) {
      zeroCrossings++;
    }
  }

  const durationSec = (centsArray.length * sampleIntervalMs) / 1000;
  const estimatedFrequency = zeroCrossings / (2 * durationSec);

  // Peak-to-peak amplitude (depth)
  const maxCents = Math.max(...centsArray);
  const minCents = Math.min(...centsArray);
  const depthCents = Math.round((maxCents - minCents) / 2);

  // Violin vibrato is typically between 4.5 Hz and 8.0 Hz with depth > 10 cents
  const isVibrato = estimatedFrequency >= 4.0 && estimatedFrequency <= 8.5 && depthCents >= 10;

  return {
    hasVibrato: isVibrato,
    rateHz: Number(estimatedFrequency.toFixed(1)),
    depthCents,
    stabilityScore: isVibrato ? 92 : 80,
  };
}

/**
 * 6. BANSURI BREATH & SOUND STABILITY ANALYSIS
 */
export function analyzeBansuriStabilityAndBreath(
  magnitudes: Float32Array,
  centsHistory: number[],
  fundamentalFreq: number | null
): BansuriBreathAnalysis {
  if (!fundamentalFreq || centsHistory.length < 5) {
    return {
      stabilityScore: 60,
      pitchJitterCents: 0,
      breathTurbulenceRatio: 0.1,
      octaveClarity: 0.8,
    };
  }

  // Calculate standard deviation of cents
  const meanCents = centsHistory.reduce((a, b) => a + b, 0) / centsHistory.length;
  const variance =
    centsHistory.reduce((sum, c) => sum + Math.pow(c - meanCents, 2), 0) / centsHistory.length;
  const pitchJitterCents = Math.round(Math.sqrt(variance));

  // High-frequency breath turbulence energy (> 3000 Hz) vs fundamental energy
  const numBins = magnitudes.length;
  const highFreqStartBin = Math.floor(numBins * 0.6);
  let highFreqEnergy = 0;
  let totalEnergy = 0;

  for (let i = 0; i < numBins; i++) {
    totalEnergy += magnitudes[i];
    if (i >= highFreqStartBin) {
      highFreqEnergy += magnitudes[i];
    }
  }

  const breathTurbulenceRatio =
    totalEnergy > 0 ? Number((highFreqEnergy / totalEnergy).toFixed(2)) : 0.05;

  const stabilityScore = Math.max(40, Math.min(100, Math.round(100 - pitchJitterCents * 1.8)));

  return {
    stabilityScore,
    pitchJitterCents,
    breathTurbulenceRatio,
    octaveClarity: 0.88,
  };
}

/**
 * 7. GUITAR STRUMMING RHYTHM ANALYSIS
 * Detects percussive transient energy spikes from audio amplitude envelopes
 */
export function analyzeGuitarStrummingRhythm(
  envelopeBuffer: Float32Array,
  sampleRate: number
): { detectedStrumCount: number; estimatedBpm: number } {
  let strumCount = 0;
  const threshold = 0.25;
  const minIntervalSamples = Math.floor(sampleRate * 0.12); // Minimum 120ms between strums (max 500 BPM)
  let lastStrumIndex = -minIntervalSamples;
  const strumIndices: number[] = [];

  for (let i = 1; i < envelopeBuffer.length; i++) {
    const diff = envelopeBuffer[i] - envelopeBuffer[i - 1];
    if (diff > threshold && i - lastStrumIndex >= minIntervalSamples) {
      strumCount++;
      strumIndices.push(i);
      lastStrumIndex = i;
    }
  }

  let estimatedBpm = 0;
  if (strumIndices.length >= 2) {
    const intervals: number[] = [];
    for (let i = 1; i < strumIndices.length; i++) {
      intervals.push(strumIndices[i] - strumIndices[i - 1]);
    }
    const meanInterval = intervals.reduce((a, b) => a + b, 0) / intervals.length;
    const intervalSec = meanInterval / sampleRate;
    estimatedBpm = Math.round(60 / intervalSec);
  }

  return {
    detectedStrumCount: strumCount,
    estimatedBpm: estimatedBpm > 30 && estimatedBpm < 300 ? estimatedBpm : 0,
  };
}

/**
 * 8. REAL-TIME AUDIO INTELLIGENCE ENGINE (Controller)
 * Integrates Web Audio API, AnalyserNode, Microphone permissions, and Audio DSP
 */
export class LiveAudioIntelligenceEngine {
  private static instance: LiveAudioIntelligenceEngine;
  private audioCtx: AudioContext | null = null;
  private micStream: MediaStream | null = null;
  private micSource: MediaStreamAudioSourceNode | null = null;
  private analyser: AnalyserNode | null = null;
  private isRunning = false;
  private tonicNote = 'C';
  private tonicFrequency = 261.63; // C4 default

  private pitchHistory: number[] = [];
  private centsHistory: number[] = [];

  private constructor() {}

  static getInstance(): LiveAudioIntelligenceEngine {
    if (!LiveAudioIntelligenceEngine.instance) {
      LiveAudioIntelligenceEngine.instance = new LiveAudioIntelligenceEngine();
    }
    return LiveAudioIntelligenceEngine.instance;
  }

  public setTonic(tonicNote: string, baseFrequency?: number): void {
    this.tonicNote = tonicNote;
    if (baseFrequency) {
      this.tonicFrequency = baseFrequency;
    } else {
      // Calculate from standard note
      const index = PITCH_CLASS_NAMES.indexOf(tonicNote as any);
      if (index !== -1) {
        // C4 = 261.63
        this.tonicFrequency = 261.63 * Math.pow(2, index / 12);
      }
    }
  }

  public getTonic(): { note: string; frequency: number } {
    return { note: this.tonicNote, frequency: this.tonicFrequency };
  }

  public async startMicrophone(): Promise<{ success: boolean; errorMessage?: string }> {
    if (typeof window === 'undefined') {
      return { success: false, errorMessage: 'AudioContext unavailable in headless mode.' };
    }

    try {
      if (!navigator?.mediaDevices?.getUserMedia) {
        return { success: false, errorMessage: 'Microphone API not supported by browser.' };
      }

      this.micStream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: false,
          autoGainControl: false,
          noiseSuppression: false,
        },
        video: false,
      });

      const AudioCtxClass =
        window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.audioCtx = new AudioCtxClass();
      if (this.audioCtx.state === 'suspended') {
        await this.audioCtx.resume();
      }

      this.micSource = this.audioCtx.createMediaStreamSource(this.micStream);
      this.analyser = this.audioCtx.createAnalyser();
      this.analyser.fftSize = 4096; // High frequency resolution
      this.analyser.smoothingTimeConstant = 0.85;

      this.micSource.connect(this.analyser);
      this.isRunning = true;
      return { success: true };
    } catch (err: any) {
      const errName = err?.name || '';
      if (errName === 'NotAllowedError') {
        return { success: false, errorMessage: 'Microphone permission was denied.' };
      }
      return { success: false, errorMessage: err?.message || 'Failed to initialize microphone.' };
    }
  }

  public stopMicrophone(): void {
    if (this.micStream) {
      this.micStream.getTracks().forEach((track) => track.stop());
      this.micStream = null;
    }
    if (this.micSource) {
      this.micSource.disconnect();
      this.micSource = null;
    }
    if (this.analyser) {
      this.analyser.disconnect();
      this.analyser = null;
    }
    if (this.audioCtx && this.audioCtx.state !== 'closed') {
      this.audioCtx.close().catch(() => {});
      this.audioCtx = null;
    }
    this.isRunning = false;
  }

  public isActive(): boolean {
    return this.isRunning && !!this.analyser;
  }

  /**
   * Process single audio frame from AnalyserNode
   */
  public analyzeCurrentFrame(instrument: InstrumentType = 'guitar'): ComprehensiveAudioAnalysis | null {
    if (!this.analyser || !this.audioCtx) return null;

    const sampleRate = this.audioCtx.sampleRate;
    const fftBuffer = new Float32Array(this.analyser.frequencyBinCount);
    this.analyser.getFloatFrequencyData(fftBuffer);

    // Convert dB values [-100, 0] to linear magnitudes [0, 1]
    const linearMagnitudes = new Float32Array(fftBuffer.length);
    for (let i = 0; i < fftBuffer.length; i++) {
      const dB = fftBuffer[i];
      linearMagnitudes[i] = dB > -90 ? Math.pow(10, dB / 20) : 0;
    }

    // 1. Chromagram extraction
    const chromagram = extractChromagram(linearMagnitudes, sampleRate);

    // 2. Chord classification
    const detectedChord = classifyChordFromChromagram(
      chromagram,
      instrument === 'guitar' || instrument === 'keyboard' ? instrument : undefined
    );

    // 3. Fundamental pitch extraction from time-domain
    const timeDomainBuffer = new Float32Array(this.analyser.fftSize);
    this.analyser.getFloatTimeDomainData(timeDomainBuffer);

    // Simple peak-picking / autocorrelation fundamental
    let bestFreq: number | null = null;
    if (chromagram.isVoiced) {
      // Find prominent harmonic peak in spectrum
      let maxMag = 0;
      let maxBin = 0;
      for (let i = 2; i < linearMagnitudes.length * 0.4; i++) {
        if (linearMagnitudes[i] > maxMag) {
          maxMag = linearMagnitudes[i];
          maxBin = i;
        }
      }
      if (maxBin > 0) {
        bestFreq = (maxBin * sampleRate) / (linearMagnitudes.length * 2);
      }
    }

    // Update histories
    if (bestFreq) {
      this.pitchHistory.push(bestFreq);
      if (this.pitchHistory.length > 80) this.pitchHistory.shift();
    }

    // 4. Microtonal Swara detection
    const swara = bestFreq
      ? detectMicrotonalSwara(bestFreq, this.tonicFrequency, this.tonicNote)
      : null;

    if (swara) {
      this.centsHistory.push(swara.centsDeviation);
      if (this.centsHistory.length > 40) this.centsHistory.shift();
    }

    // 5. Instrument-specific analytics
    const guitarTuning = instrument === 'guitar' ? evaluateGuitarStringTuning(bestFreq) : undefined;
    const violinVibrato = instrument === 'violin' ? analyzeViolinVibrato(this.pitchHistory) : undefined;
    const bansuriBreath =
      instrument === 'bansuri'
        ? analyzeBansuriStabilityAndBreath(linearMagnitudes, this.centsHistory, bestFreq)
        : undefined;

    return {
      timestampMs: Date.now(),
      isVoiced: chromagram.isVoiced,
      rmsAmplitude: chromagram.totalEnergy,
      fundamentalFrequency: bestFreq ? Number(bestFreq.toFixed(2)) : null,
      centsDeviation: swara ? swara.centsDeviation : 0,
      noteName: swara ? swara.swaraName : null,
      chromagram,
      detectedChord,
      swara,
      instrumentSpecific: {
        guitarTuning,
        violinVibrato,
        bansuriBreath,
      },
    };
  }
}
