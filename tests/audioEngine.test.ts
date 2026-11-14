import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { VibexAudioEngine } from '../src/services/audioEngine';

describe('VibexAudioEngine Unit Tests', () => {
  const engine = VibexAudioEngine.getInstance();

  it('should initialize as singleton instance', () => {
    const e2 = VibexAudioEngine.getInstance();
    assert.strictEqual(engine, e2);
  });

  it('should accurately convert standard frequencies to notes and MIDI numbers', () => {
    // A4 = 440 Hz -> MIDI 69
    const a4 = engine.frequencyToNote(440);
    assert.strictEqual(a4.noteName, 'A4');
    assert.strictEqual(a4.midi, 69);
    assert.strictEqual(a4.centsDeviation, 0);

    // C4 = ~261.63 Hz -> MIDI 60 (Middle C)
    const c4 = engine.frequencyToNote(261.63);
    assert.strictEqual(c4.noteName, 'C4');
    assert.strictEqual(c4.midi, 60);
    assert.strictEqual(c4.centsDeviation, 0);

    // Low E on guitar = ~82.41 Hz -> E2 (MIDI 40)
    const e2 = engine.frequencyToNote(82.41);
    assert.strictEqual(e2.noteName, 'E2');
    assert.strictEqual(e2.midi, 40);
    assert.strictEqual(e2.centsDeviation, 0);

    // High E on guitar = ~329.63 Hz -> E4 (MIDI 64)
    const e4 = engine.frequencyToNote(329.63);
    assert.strictEqual(e4.noteName, 'E4');
    assert.strictEqual(e4.midi, 64);
    assert.strictEqual(e4.centsDeviation, 0);
  });

  it('should calculate micro-tonal cents deviation accurately', () => {
    // Exactly 25 cents sharp from A4 (440 * 2^(25/1200) ≈ 446.39 Hz)
    const sharpFreq = 440 * Math.pow(2, 25 / 1200);
    const sharp = engine.frequencyToNote(sharpFreq);
    assert.strictEqual(sharp.noteName, 'A4');
    assert.strictEqual(sharp.centsDeviation, 25);

    // Exactly 30 cents flat from A4 (440 * 2^(-30/1200) ≈ 432.42 Hz)
    const flatFreq = 440 * Math.pow(2, -30 / 1200);
    const flat = engine.frequencyToNote(flatFreq);
    assert.strictEqual(flat.noteName, 'A4');
    assert.strictEqual(flat.centsDeviation, -30);
  });

  it('should accurately convert note names back to frequency', () => {
    assert.ok(Math.abs(engine.noteToFrequency('A4') - 440) < 0.01);
    assert.ok(Math.abs(engine.noteToFrequency('C4') - 261.63) < 0.1);
    assert.ok(Math.abs(engine.noteToFrequency('E2') - 82.41) < 0.1);
    assert.ok(Math.abs(engine.noteToFrequency('G4') - 392.00) < 0.1);
  });

  it('should detect pitch using YIN algorithm on a synthetic sine wave buffer', () => {
    const sampleRate = 44100;
    const targetFreq = 440; // A4
    const bufferSize = 2048;
    const buffer = new Float32Array(bufferSize);

    // Generate pure 440Hz sine wave
    for (let i = 0; i < bufferSize; i++) {
      buffer[i] = Math.sin((2 * Math.PI * targetFreq * i) / sampleRate);
    }

    const result = engine.detectPitchYIN(buffer, sampleRate, 0.15);
    assert.ok(result.frequency !== null, 'YIN should detect frequency');
    assert.ok(Math.abs(result.frequency - targetFreq) < 2.0, `Detected ${result.frequency}, expected ~${targetFreq}`);
    assert.ok(result.clarity > 0.8, `Expected high clarity, got ${result.clarity}`);
  });

  it('should detect pitch using MPM algorithm on a synthetic sine wave buffer', () => {
    const sampleRate = 44100;
    const targetFreq = 261.63; // C4
    const bufferSize = 2048;
    const buffer = new Float32Array(bufferSize);

    // Generate pure 261.63Hz sine wave
    for (let i = 0; i < bufferSize; i++) {
      buffer[i] = Math.sin((2 * Math.PI * targetFreq * i) / sampleRate);
    }

    const result = engine.detectPitchMPM(buffer, sampleRate, 0.85);
    assert.ok(result.frequency !== null, 'MPM should detect frequency');
    assert.ok(Math.abs(result.frequency - targetFreq) < 2.0, `Detected ${result.frequency}, expected ~${targetFreq}`);
    assert.ok(result.clarity > 0.8, `Expected high clarity, got ${result.clarity}`);
  });
});
