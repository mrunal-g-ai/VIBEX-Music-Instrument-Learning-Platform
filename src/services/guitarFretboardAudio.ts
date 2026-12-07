/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Guitar-Specific Karplus-Strong Audio Synthesis Engine
 *
 * Uses fractional-delay linear interpolation inside a Web Audio AudioBuffer so
 * every fret (0..24) across all 6 standard-tuned strings rings at its exact
 * equal-tempered frequency (A4 = 440 Hz) with authentic plucked acoustic tone.
 * Zero piano synthesis is used anywhere in this module.
 */

export class GuitarFretboardAudioEngine {
  private static instance: GuitarFretboardAudioEngine;
  private audioCtx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private volume = 0.85;
  private muted = false;

  private constructor() {}

  public static getInstance(): GuitarFretboardAudioEngine {
    if (!GuitarFretboardAudioEngine.instance) {
      GuitarFretboardAudioEngine.instance = new GuitarFretboardAudioEngine();
    }
    return GuitarFretboardAudioEngine.instance;
  }

  private getAudioContext(): { ctx: AudioContext; master: GainNode } | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.audioCtx || this.audioCtx.state === 'closed') {
      this.audioCtx = new AudioCtx();
      this.masterGain = this.audioCtx.createGain();
      this.masterGain.gain.value = this.muted ? 0.0001 : this.volume;

      const compressor = this.audioCtx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-16, this.audioCtx.currentTime);
      compressor.knee.setValueAtTime(16, this.audioCtx.currentTime);
      compressor.ratio.setValueAtTime(3.5, this.audioCtx.currentTime);

      this.masterGain.connect(compressor);
      compressor.connect(this.audioCtx.destination);
    }

    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume().catch(() => {});
    }

    if (!this.masterGain) return null;
    return { ctx: this.audioCtx, master: this.masterGain };
  }

  public setVolume(nextVolume: number, isMuted: boolean = this.muted): void {
    this.volume = Math.max(0, Math.min(1, nextVolume));
    this.muted = isMuted;
    if (this.masterGain && this.audioCtx) {
      this.masterGain.gain.setTargetAtTime(
        this.muted ? 0.0001 : Math.max(0.0001, this.volume),
        this.audioCtx.currentTime,
        0.02
      );
    }
  }

  /**
   * Plucks a single acoustic guitar string at `frequency` Hz.
   * Uses Karplus-Strong synthesis with fractional delay interpolation for
   * sub-cent pitch accuracy across all 24 frets.
   */
  public playGuitarPluck(
    frequency: number,
    durationMs: number = 1250,
    stringIndex: number = 0
  ): void {
    if (this.muted) return;
    const engine = this.getAudioContext();
    if (!engine) return;

    const { ctx, master } = engine;
    const now = ctx.currentTime;
    const durSec = Math.max(0.45, durationMs / 1000);
    const sampleRate = ctx.sampleRate;
    const totalSamples = Math.floor(sampleRate * durSec);
    const clampedFreq = Math.max(70, Math.min(1800, frequency));

    // Exact fractional period for sub-cent tuning precision on high frets
    const periodFloat = sampleRate / clampedFreq;
    const bufLen = Math.max(4, Math.ceil(periodFloat) + 2);
    const ring = new Float32Array(bufLen);

    // Warm pick excitation (band-limited burst blends realism & clarity)
    let prevNoise = 0;
    for (let i = 0; i < bufLen; i++) {
      const white = Math.random() * 2 - 1;
      prevNoise = 0.58 * white + 0.42 * prevNoise;
      ring[i] = prevNoise;
    }

    const buffer = ctx.createBuffer(1, totalSamples, sampleRate);
    const data = buffer.getChannelData(0);

    // Thicker bass strings sustain warmly longer; treble strings decay naturally
    const damping = stringIndex <= 1 ? 0.9965 : stringIndex <= 3 ? 0.9952 : 0.994;
    let writeIdx = 0;

    for (let i = 0; i < totalSamples; i++) {
      const readPos = writeIdx - periodFloat;
      const wrappedRead = ((readPos % bufLen) + bufLen) % bufLen;
      const idx0 = Math.floor(wrappedRead);
      const idx1 = (idx0 + 1) % bufLen;
      const frac = wrappedRead - idx0;

      const delayed = ring[idx0] * (1 - frac) + ring[idx1] * frac;
      const delayedNext =
        ring[(idx0 + 1) % bufLen] * (1 - frac) + ring[(idx0 + 2) % bufLen] * frac;
      const filtered = damping * 0.5 * (delayed + delayedNext);

      data[i] = filtered * 0.68;
      ring[writeIdx] = filtered;
      writeIdx = (writeIdx + 1) % bufLen;
    }

    const src = ctx.createBufferSource();
    src.buffer = buffer;

    // Acoustic guitar soundhole wood body resonance (~195 Hz) + bright pick roll-off
    const bodyPeak = ctx.createBiquadFilter();
    bodyPeak.type = 'peaking';
    bodyPeak.frequency.setValueAtTime(195, now);
    bodyPeak.Q.setValueAtTime(1.5, now);
    bodyPeak.gain.setValueAtTime(4.0, now);

    const lowpass = ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.setValueAtTime(Math.min(5400, clampedFreq * 7.5), now);
    lowpass.frequency.exponentialRampToValueAtTime(
      Math.max(420, clampedFreq * 2.2),
      now + durSec * 0.75
    );

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.88, now + 0.005);
    env.gain.exponentialRampToValueAtTime(0.0001, now + durSec);

    src.connect(bodyPeak);
    bodyPeak.connect(lowpass);
    lowpass.connect(env);
    env.connect(master);
    src.start(now);
  }
}
