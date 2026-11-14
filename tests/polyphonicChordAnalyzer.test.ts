/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  extractChromagram,
  classifyChordFromChromagram,
  detectMicrotonalSwara,
  evaluateGuitarStringTuning,
  analyzeViolinVibrato,
  analyzeBansuriStabilityAndBreath,
  analyzeGuitarStrummingRhythm,
  LiveAudioIntelligenceEngine,
  SHRUTI_FRAMEWORK,
  SWARA_STANDARD_INTERVALS,
  PITCH_CLASS_NAMES,
} from '../src/services/polyphonicChordAnalyzer.ts';
import { ChromagramResult } from '../src/types/audioAnalysis.ts';

/**
 * Helper to generate synthetic FFT magnitudes with energy spikes at specified frequencies
 */
function createSyntheticFftMagnitudes(
  frequencies: number[],
  sampleRate = 44100,
  fftSize = 4096,
  noiseLevel = 0.002
): Float32Array {
  const numBins = fftSize / 2;
  const binResolution = sampleRate / fftSize;
  const magnitudes = new Float32Array(numBins);

  // Add low noise floor
  for (let i = 0; i < numBins; i++) {
    magnitudes[i] = noiseLevel * Math.random();
  }

  // Inject target frequencies and their natural harmonics
  for (const freq of frequencies) {
    const bin = Math.round(freq / binResolution);
    if (bin >= 0 && bin < numBins) {
      magnitudes[bin] += 1.0;
      // Add small 2nd and 3rd harmonics
      const h2 = bin * 2;
      const h3 = bin * 3;
      if (h2 < numBins) magnitudes[h2] += 0.35;
      if (h3 < numBins) magnitudes[h3] += 0.15;
    }
  }

  return magnitudes;
}

describe('Polyphonic Chord Analyzer & Microtonal Audio DSP Suite', () => {
  // 1. Chromagram & FFT Energy Extraction
  describe('Chromagram Generation from Synthetic FFT Bins', () => {
    it('should map pure A4 (440 Hz) frequency to pitch class A (index 9)', () => {
      const fft = createSyntheticFftMagnitudes([440]);
      const chroma = extractChromagram(fft, 44100);

      assert.strictEqual(chroma.isVoiced, true);
      assert.strictEqual(chroma.dominantPitchClass, 9); // A is index 9
      assert.strictEqual(PITCH_CLASS_NAMES[chroma.dominantPitchClass], 'A');
      assert.ok(chroma.bins[9] > 0.8, 'Expected strong energy at pitch class A');
    });

    it('should map middle C4 (261.63 Hz) to pitch class C (index 0)', () => {
      const fft = createSyntheticFftMagnitudes([261.63]);
      const chroma = extractChromagram(fft, 44100);

      assert.strictEqual(chroma.isVoiced, true);
      assert.strictEqual(chroma.dominantPitchClass, 0); // C is index 0
      assert.strictEqual(PITCH_CLASS_NAMES[chroma.dominantPitchClass], 'C');
    });

    it('should handle silence and near-zero energy as unvoiced without false detections', () => {
      const silentFft = new Float32Array(2048);
      const chroma = extractChromagram(silentFft, 44100);

      assert.strictEqual(chroma.isVoiced, false);
      const chord = classifyChordFromChromagram(chroma);
      assert.strictEqual(chord, null);
    });

    it('should suppress uniform white noise floor and prevent spurious chords', () => {
      const noiseFft = new Float32Array(2048);
      for (let i = 0; i < noiseFft.length; i++) {
        noiseFft[i] = 0.01; // Flat noise floor
      }
      const chroma = extractChromagram(noiseFft, 44100);
      const chord = classifyChordFromChromagram(chroma);
      // Either unvoiced or no chord meets the 0.45 confidence threshold
      assert.ok(!chord || chord.confidence < 0.45);
    });
  });

  // 2. Polyphonic Chord Recognition (Guitar and Piano Triads & 7ths)
  describe('Polyphonic Chord Recognition', () => {
    it('should correctly classify C Major triad (C4, E4, G4)', () => {
      // C4 = 261.63 Hz, E4 = 329.63 Hz, G4 = 392.00 Hz
      const fft = createSyntheticFftMagnitudes([261.63, 329.63, 392.00]);
      const chroma = extractChromagram(fft, 44100);
      const chord = classifyChordFromChromagram(chroma, 'keyboard');

      assert.ok(chord, 'Expected chord candidate');
      assert.strictEqual(chord?.root, 'C');
      assert.strictEqual(chord?.quality, 'maj');
      assert.strictEqual(chord?.displayName, 'C Maj');
      assert.ok(chord?.confidence >= 0.60, `Confidence expected >= 0.60, got ${chord?.confidence}`);
    });

    it('should correctly classify A Minor triad (A3, C4, E4)', () => {
      // A3 = 220.00 Hz, C4 = 261.63 Hz, E4 = 329.63 Hz
      const fft = createSyntheticFftMagnitudes([220.00, 261.63, 329.63]);
      const chroma = extractChromagram(fft, 44100);
      const chord = classifyChordFromChromagram(chroma, 'guitar');

      assert.ok(chord, 'Expected chord candidate');
      assert.strictEqual(chord?.root, 'A');
      assert.strictEqual(chord?.quality, 'min');
      assert.strictEqual(chord?.displayName, 'A min');
    });

    it('should correctly classify G Dominant 7th chord (G3, B3, D4, F4)', () => {
      // G3 = 196.00 Hz, B3 = 246.94 Hz, D4 = 293.66 Hz, F4 = 349.23 Hz
      const fft = createSyntheticFftMagnitudes([196.00, 246.94, 293.66, 349.23]);
      const chroma = extractChromagram(fft, 44100);
      const chord = classifyChordFromChromagram(chroma, 'guitar');

      assert.ok(chord, 'Expected chord candidate');
      assert.strictEqual(chord?.root, 'G');
      assert.strictEqual(chord?.quality, '7');
      assert.strictEqual(chord?.displayName, 'G 7');
    });

    it('should correctly classify D Suspended 4th chord (D, G, A)', () => {
      // D4 = 293.66 Hz, G4 = 392.00 Hz, A4 = 440.00 Hz
      const fft = createSyntheticFftMagnitudes([293.66, 392.00, 440.00]);
      const chroma = extractChromagram(fft, 44100);
      const chord = classifyChordFromChromagram(chroma);

      assert.ok(chord, 'Expected chord candidate');
      assert.strictEqual(chord?.root, 'D');
      assert.strictEqual(chord?.quality, 'sus4');
      assert.strictEqual(chord?.displayName, 'D sus4');
    });
  });

  // 3. Microtonal Pitch & 22-Shruti Framework (Indian Classical Music)
  describe('Microtonal Pitch & 22-Shruti Swara Framework', () => {
    const tonicC4 = 261.63; // Default Sa

    it('should recognize fundamental Sa (Shadja) at 261.63 Hz with 0 cents deviation', () => {
      const swara = detectMicrotonalSwara(tonicC4, tonicC4, 'C');
      assert.ok(swara);
      assert.strictEqual(swara?.swaraName, 'Sa');
      assert.strictEqual(swara?.swaraType, 'achala');
      assert.strictEqual(swara?.saptak, 'madhya');
      assert.strictEqual(swara?.centsDeviation, 0);
      assert.strictEqual(swara?.shruti.index, 1);
      assert.strictEqual(swara?.shruti.name, 'Kshobhini');
    });

    it('should recognize Shuddha Rishabh (Re) using 9/8 ratio (~294.33 Hz)', () => {
      const reFreq = tonicC4 * (9 / 8); // 294.33 Hz
      const swara = detectMicrotonalSwara(reFreq, tonicC4, 'C');
      assert.ok(swara);
      assert.strictEqual(swara?.swaraName, 'Re');
      assert.strictEqual(swara?.swaraType, 'shuddha');
      assert.strictEqual(swara?.shruti.name, 'Chandovati');
      assert.strictEqual(swara?.centsDeviation, 0);
    });

    it('should distinguish Komal Gandhar (ga, 6/5) from Shuddha Gandhar (Ga, 5/4)', () => {
      const komalGaFreq = tonicC4 * (6 / 5); // 313.96 Hz
      const shuddhaGaFreq = tonicC4 * (5 / 4); // 327.04 Hz

      const swaraKomal = detectMicrotonalSwara(komalGaFreq, tonicC4, 'C');
      const swaraShuddha = detectMicrotonalSwara(shuddhaGaFreq, tonicC4, 'C');

      assert.strictEqual(swaraKomal?.swaraName, 'ga');
      assert.strictEqual(swaraKomal?.swaraType, 'komal');
      assert.strictEqual(swaraKomal?.shruti.name, 'Ranjani');

      assert.strictEqual(swaraShuddha?.swaraName, 'Ga');
      assert.strictEqual(swaraShuddha?.swaraType, 'shuddha');
      assert.strictEqual(swaraShuddha?.shruti.name, 'Raktika');
    });

    it('should recognize Tivra Madhyam (Ma) using 45/32 ratio (~367.92 Hz)', () => {
      const tivraMaFreq = tonicC4 * (45 / 32);
      const swara = detectMicrotonalSwara(tivraMaFreq, tonicC4, 'C');
      assert.ok(swara);
      assert.strictEqual(swara?.swaraName, 'Ma');
      assert.strictEqual(swara?.swaraType, 'tivra');
      assert.strictEqual(swara?.shruti.name, 'Prasarini');
    });

    it('should recognize Pancham (Pa) using 3/2 ratio (~392.45 Hz)', () => {
      const paFreq = tonicC4 * 1.5;
      const swara = detectMicrotonalSwara(paFreq, tonicC4, 'C');
      assert.ok(swara);
      assert.strictEqual(swara?.swaraName, 'Pa');
      assert.strictEqual(swara?.swaraType, 'achala');
      assert.strictEqual(swara?.shruti.name, 'Marjani');
    });

    it('should support configurable tonic frequency (e.g. Sa = D4 293.66 Hz)', () => {
      const tonicD4 = 293.66;
      const d4Swara = detectMicrotonalSwara(tonicD4, tonicD4, 'D');
      assert.strictEqual(d4Swara?.swaraName, 'Sa');

      // Pancham relative to D4 is D4 * 1.5 = 440.49 Hz
      const paFreq = tonicD4 * 1.5;
      const paSwara = detectMicrotonalSwara(paFreq, tonicD4, 'D');
      assert.strictEqual(paSwara?.swaraName, 'Pa');
      assert.strictEqual(paSwara?.tonicName, 'D');
    });

    it('should accurately categorize Saptak octaves (Mandra, Madhya, Taar)', () => {
      const mandraSa = tonicC4 * 0.5; // Lower octave
      const taarSa = tonicC4 * 2.0; // Higher octave

      const resMandra = detectMicrotonalSwara(mandraSa, tonicC4, 'C');
      const resTaar = detectMicrotonalSwara(taarSa, tonicC4, 'C');

      assert.strictEqual(resMandra?.saptak, 'mandra');
      assert.strictEqual(resTaar?.saptak, 'taar');
    });
  });

  // 4. Guitar Standard String Tuning Evaluator
  describe('Guitar Standard 6-String Tuning', () => {
    it('should evaluate low E2 in tune when frequency is 82.41 Hz', () => {
      const strings = evaluateGuitarStringTuning(82.41);
      const lowE = strings.find((s) => s.stringNumber === 6);
      assert.ok(lowE);
      assert.strictEqual(lowE?.targetNote, 'E2');
      assert.strictEqual(lowE?.isInTune, true);
      assert.strictEqual(lowE?.tuningAdvice, 'In Tune (Perfect)');
    });

    it('should detect sharp string and recommend loosening peg', () => {
      // 84.0 Hz is ~33 cents sharp on low E2
      const strings = evaluateGuitarStringTuning(84.0);
      const lowE = strings.find((s) => s.stringNumber === 6);
      assert.ok(lowE);
      assert.strictEqual(lowE?.isInTune, false);
      assert.ok(lowE?.centsDeviation > 0);
      assert.ok(lowE?.tuningAdvice.includes('loosen peg'));
    });

    it('should detect flat string and recommend tightening peg', () => {
      // 80.5 Hz is ~40 cents flat on low E2
      const strings = evaluateGuitarStringTuning(80.5);
      const lowE = strings.find((s) => s.stringNumber === 6);
      assert.ok(lowE);
      assert.strictEqual(lowE?.isInTune, false);
      assert.ok(lowE?.centsDeviation < 0);
      assert.ok(lowE?.tuningAdvice.includes('tighten peg'));
    });
  });

  // 5. Violin Vibrato Analysis
  describe('Violin Vibrato Analysis', () => {
    it('should detect periodic frequency modulation at 5.5 Hz as vibrato', () => {
      // Generate 60 frames of pitch data sampled every 25ms (1.5 seconds)
      // Base frequency = 440 Hz modulated by 5.5 Hz sine wave with +/- 25 cents depth
      const pitchHistory: number[] = [];
      const sampleIntervalMs = 25;
      const vibratoRateHz = 5.5;

      for (let i = 0; i < 60; i++) {
        const timeSec = (i * sampleIntervalMs) / 1000;
        const centsMod = 25 * Math.sin(2 * Math.PI * vibratoRateHz * timeSec);
        const freq = 440 * Math.pow(2, centsMod / 1200);
        pitchHistory.push(freq);
      }

      const vibrato = analyzeViolinVibrato(pitchHistory, sampleIntervalMs);
      assert.strictEqual(vibrato.hasVibrato, true);
      assert.ok(
        Math.abs(vibrato.rateHz - 5.5) <= 1.0,
        `Expected rate ~5.5 Hz, got ${vibrato.rateHz}`
      );
      assert.ok(vibrato.depthCents >= 15, `Expected depth >= 15 cents, got ${vibrato.depthCents}`);
    });

    it('should report no vibrato for flat unmodulated pitch', () => {
      const steadyPitch = new Array(50).fill(440);
      const vibrato = analyzeViolinVibrato(steadyPitch);
      assert.strictEqual(vibrato.hasVibrato, false);
      assert.strictEqual(vibrato.rateHz, 0);
    });
  });

  // 6. Bansuri Breath & Sound Stability Analysis
  describe('Bansuri Breath & Pitch Stability', () => {
    it('should award high stability score when pitch variance is minimal', () => {
      const steadyCents = [1, -1, 0, 2, -1, 0, 1];
      const magnitudes = new Float32Array(512);
      magnitudes[30] = 1.0; // Strong fundamental

      const breath = analyzeBansuriStabilityAndBreath(magnitudes, steadyCents, 261.63);
      assert.ok(breath.stabilityScore >= 90);
      assert.ok(breath.pitchJitterCents <= 3);
    });
  });

  // 7. Guitar Strumming Rhythm Analysis
  describe('Guitar Strumming Rhythm Analysis', () => {
    it('should detect 4 rhythmic strums and calculate estimated BPM', () => {
      const sampleRate = 1000; // 1000 samples per second
      const envelope = new Float32Array(2000); // 2.0 seconds

      // Inject 4 strums at 0.0s, 0.5s, 1.0s, 1.5s (120 BPM)
      const strumPositions = [50, 550, 1050, 1550];
      for (const pos of strumPositions) {
        envelope[pos] = 0.8;
        envelope[pos + 1] = 0.5;
        envelope[pos + 2] = 0.2;
      }

      const rhythm = analyzeGuitarStrummingRhythm(envelope, sampleRate);
      assert.strictEqual(rhythm.detectedStrumCount, 4);
      assert.ok(
        Math.abs(rhythm.estimatedBpm - 120) <= 5,
        `Expected ~120 BPM, got ${rhythm.estimatedBpm}`
      );
    });
  });

  // 8. Live Audio Intelligence Engine Architecture
  describe('Live Audio Engine Lifecycle & Architecture', () => {
    it('should manage tonic note and frequency state cleanly', () => {
      const engine = LiveAudioIntelligenceEngine.getInstance();
      engine.setTonic('G', 392.00);

      const tonic = engine.getTonic();
      assert.strictEqual(tonic.note, 'G');
      assert.strictEqual(tonic.frequency, 392.00);

      // Reset back to C
      engine.setTonic('C', 261.63);
    });

    it('should gracefully handle startMicrophone in headless Node.js environment without crashing', async () => {
      const engine = LiveAudioIntelligenceEngine.getInstance();
      const res = await engine.startMicrophone();
      assert.strictEqual(res.success, false);
      assert.ok(res.errorMessage?.includes('unavailable'));
    });
  });
});
