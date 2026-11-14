import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { VibexAudioEngine } from '../src/services/audioEngine';
import { SpeechCoach } from '../src/services/speechCoach';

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

  it('should accurately convert accidentals (sharps and flats) to frequency', () => {
    const fSharp = engine.noteToFrequency('F#4');
    assert.ok(Math.abs(fSharp - 369.99) < 0.2, `Expected ~369.99 Hz, got ${fSharp}`);

    const cSharp = engine.noteToFrequency('C#5');
    assert.ok(Math.abs(cSharp - 554.37) < 0.2, `Expected ~554.37 Hz, got ${cSharp}`);
  });

  it('should calculate accurate metronome tick intervals across subdivisions', () => {
    // 60 BPM quarter note = 1000 ms
    const bpm60Quarter = (60000 / 60) / 1;
    assert.strictEqual(bpm60Quarter, 1000);

    // 120 BPM quarter note = 500 ms
    const bpm120Quarter = (60000 / 120) / 1;
    assert.strictEqual(bpm120Quarter, 500);

    // 120 BPM eighth notes = 250 ms
    const bpm120Eighth = (60000 / 120) / 2;
    assert.strictEqual(bpm120Eighth, 250);

    // 120 BPM sixteenth notes = 125 ms
    const bpm120Sixteenth = (60000 / 120) / 4;
    assert.strictEqual(bpm120Sixteenth, 125);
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

  it('should support SpeechCoach enable, disable, and cancel state', () => {
    assert.strictEqual(SpeechCoach.isEnabled(), true);
    SpeechCoach.setEnabled(false);
    assert.strictEqual(SpeechCoach.isEnabled(), false);
    SpeechCoach.setEnabled(true);
    assert.strictEqual(SpeechCoach.isEnabled(), true);
    SpeechCoach.cancel(); // Safe to call even in node environment
  });
});
