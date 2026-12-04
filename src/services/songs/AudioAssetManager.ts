/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { InstrumentType } from '../../types/vibex';
import { ArrangementNote, SongArrangement, SongRecord } from '../../types/songs';

export interface PlayableCheckResult {
  playable: boolean;
  kind: 'licensed_audio' | 'instrument_arrangement' | 'unavailable';
  reason?: string;
}

/**
 * AudioAssetManager:
 * 1. Validates whether a song + instrument has genuine playable assets (licensed audio OR structured notes).
 * 2. Synthesizes distinct, physically-modeled acoustic timbres per instrument scheduled directly
 *    on the hardware AudioContext clock (`whenSec`) so playback never suffers JS timer jitter.
 */
export class AudioAssetManager {
  private static instance: AudioAssetManager;
  private audioCtx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private volume = 0.85;
  private muted = false;

  private constructor() {}

  public static getInstance(): AudioAssetManager {
    if (!AudioAssetManager.instance) {
      AudioAssetManager.instance = new AudioAssetManager();
    }
    return AudioAssetManager.instance;
  }

  public getAudioContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.audioCtx) {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!Ctx) return null;
      this.audioCtx = new Ctx();
      this.masterGain = this.audioCtx.createGain();
      this.masterGain.gain.value = this.muted ? 0.0001 : this.volume;

      // Gentle dynamics compressor prevents clipping during dense chords
      const compressor = this.audioCtx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-16, this.audioCtx.currentTime);
      compressor.knee.setValueAtTime(18, this.audioCtx.currentTime);
      compressor.ratio.setValueAtTime(4, this.audioCtx.currentTime);
      this.masterGain.connect(compressor);
      compressor.connect(this.audioCtx.destination);
    }
    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume().catch(() => {});
    }
    return this.audioCtx;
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

  public checkPlayable(
    song: Pick<SongRecord, 'audioUrl' | 'hasLicensedRecording'> | null | undefined,
    arrangement: SongArrangement | null | undefined
  ): PlayableCheckResult {
    if (!song) {
      return { playable: false, kind: 'unavailable', reason: 'Song record unavailable.' };
    }
    if (song.audioUrl && song.hasLicensedRecording) {
      return { playable: true, kind: 'licensed_audio' };
    }
    if (arrangement && arrangement.notes && arrangement.notes.length > 0) {
      return { playable: true, kind: 'instrument_arrangement' };
    }
    return {
      playable: false,
      kind: 'unavailable',
      reason: 'No licensed recording or instrument arrangement has been uploaded for this selection yet.',
    };
  }

  /**
   * Schedules an instrument-specific physically modeled musical note at exact `whenSec`
   * on the Web Audio clock. Supports pitch glides, velocity sensitivity, and authentic body formants.
   */
  public scheduleArrangementNote(
    instrument: InstrumentType,
    note: ArrangementNote,
    whenSec?: number,
    speedMultiplier: number = 1,
    prevFreq?: number
  ): void {
    const ctx = this.getAudioContext();
    if (!ctx || !this.masterGain) return;

    const now = whenSec !== undefined ? Math.max(ctx.currentTime, whenSec) : ctx.currentTime;
    const dur = Math.max(0.14, (note.durationSec || 0.6) / Math.max(0.4, speedMultiplier));
    const velocity = Math.max(0.25, Math.min(1, note.velocity ?? 0.82));
    const freq = Math.max(55, Math.min(3520, note.freq || 261.63));

    switch (instrument) {
      case 'keyboard':
        this.synthPiano(ctx, freq, now, dur, velocity, note.articulation);
        break;
      case 'guitar':
        this.synthGuitar(ctx, freq, now, dur, velocity, note.articulation, prevFreq);
        break;
      case 'violin':
        this.synthViolin(ctx, freq, now, dur, velocity, note.bowDirection, note.articulation);
        break;
      case 'bansuri':
        this.synthBansuri(ctx, freq, now, dur, velocity, note.breathIntensity, note.articulation, prevFreq);
        break;
    }
  }

  private synthPiano(
    ctx: AudioContext,
    freq: number,
    now: number,
    dur: number,
    velocity: number,
    articulation?: string
  ): void {
    const dest = this.masterGain!;
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const osc3 = ctx.createOscillator();
    const bodyFilter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    // Rich piano harmonic partials with slight upper partial stiffness
    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, now);
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2.001, now);
    osc3.type = 'sine';
    osc3.frequency.setValueAtTime(freq * 3.004, now);

    const g2 = ctx.createGain();
    g2.gain.value = 0.28 * velocity;
    const g3 = ctx.createGain();
    g3.gain.value = 0.12 * velocity;

    bodyFilter.type = 'lowpass';
    bodyFilter.frequency.setValueAtTime(Math.min(7200, freq * (4 + velocity * 4)), now);
    bodyFilter.frequency.exponentialRampToValueAtTime(Math.max(450, freq * 1.4), now + dur * 0.75);

    const releaseTail = articulation === 'staccato' ? 0.12 : Math.min(1.1, dur * 0.55);
    const totalDur = dur + releaseTail;

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(velocity * 0.42, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(velocity * 0.22, now + 0.16);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + totalDur);

    osc1.connect(bodyFilter);
    osc2.connect(g2);
    g2.connect(bodyFilter);
    osc3.connect(g3);
    g3.connect(bodyFilter);
    bodyFilter.connect(gain);
    gain.connect(dest);

    osc1.start(now);
    osc2.start(now);
    osc3.start(now);
    osc1.stop(now + totalDur + 0.03);
    osc2.stop(now + totalDur + 0.03);
    osc3.stop(now + totalDur + 0.03);
  }

  private synthGuitar(
    ctx: AudioContext,
    freq: number,
    now: number,
    dur: number,
    velocity: number,
    articulation?: string,
    prevFreq?: number
  ): void {
    const dest = this.masterGain!;
    const osc = ctx.createOscillator();
    const warmOsc = ctx.createOscillator();
    const stringFilter = ctx.createBiquadFilter();
    const bodyResonance = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'sawtooth';
    warmOsc.type = 'triangle';

    // Slide or hammer-on pitch gesture
    if (articulation === 'slide' && prevFreq && prevFreq !== freq) {
      osc.frequency.setValueAtTime(prevFreq, now);
      osc.frequency.exponentialRampToValueAtTime(freq, now + 0.09);
      warmOsc.frequency.setValueAtTime(prevFreq, now);
      warmOsc.frequency.exponentialRampToValueAtTime(freq, now + 0.09);
    } else {
      osc.frequency.setValueAtTime(freq, now);
      warmOsc.frequency.setValueAtTime(freq, now);
    }

    // Plucked-string brightness envelope (Karplus-Strong style high-harmonic damping)
    const brightPeak = articulation === 'hammer_on' ? freq * 3.5 : freq * 7.5;
    stringFilter.type = 'lowpass';
    stringFilter.frequency.setValueAtTime(Math.min(6200, brightPeak), now);
    stringFilter.frequency.exponentialRampToValueAtTime(Math.max(240, freq * 1.15), now + Math.min(dur * 0.85, 0.75));

    // Acoustic guitar soundhole wood resonance boost around 195Hz
    bodyResonance.type = 'peaking';
    bodyResonance.frequency.setValueAtTime(195, now);
    bodyResonance.Q.setValueAtTime(1.6, now);
    bodyResonance.gain.setValueAtTime(4.5, now);

    const attack = articulation === 'hammer_on' ? 0.018 : 0.005;
    const totalDur = dur + 0.45;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(velocity * 0.46, now + attack);
    gain.gain.exponentialRampToValueAtTime(velocity * 0.16, now + 0.22);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + totalDur);

    const mixSaw = ctx.createGain();
    mixSaw.gain.value = 0.55;
    const mixTri = ctx.createGain();
    mixTri.gain.value = 0.65;

    osc.connect(mixSaw);
    warmOsc.connect(mixTri);
    mixSaw.connect(stringFilter);
    mixTri.connect(stringFilter);
    stringFilter.connect(bodyResonance);
    bodyResonance.connect(gain);
    gain.connect(dest);

    osc.start(now);
    warmOsc.start(now);
    osc.stop(now + totalDur + 0.03);
    warmOsc.stop(now + totalDur + 0.03);
  }

  private synthViolin(
    ctx: AudioContext,
    freq: number,
    now: number,
    dur: number,
    velocity: number,
    bowDirection?: 'down' | 'up',
    articulation?: string
  ): void {
    const dest = this.masterGain!;
    const oscA = ctx.createOscillator();
    const oscB = ctx.createOscillator();
    const vibrato = ctx.createOscillator();
    const vibratoDepth = ctx.createGain();
    const formant = ctx.createBiquadFilter();
    const warmFilter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    oscA.type = 'sawtooth';
    oscB.type = 'sawtooth';
    oscA.frequency.setValueAtTime(freq, now);
    oscB.frequency.setValueAtTime(freq * 1.0022, now); // subtle bowed ensemble sheen

    vibrato.type = 'sine';
    vibrato.frequency.setValueAtTime(5.6, now);
    const maxVib = articulation === 'vibrato' ? freq * 0.014 : freq * 0.006;
    vibratoDepth.gain.setValueAtTime(0, now);
    vibratoDepth.gain.linearRampToValueAtTime(maxVib, now + Math.min(0.16, dur * 0.35));
    vibrato.connect(vibratoDepth);
    vibratoDepth.connect(oscA.frequency);

    // Violin body formant resonance + high sheen roll-off
    formant.type = 'peaking';
    formant.frequency.setValueAtTime(2400, now);
    formant.Q.setValueAtTime(1.8, now);
    formant.gain.setValueAtTime(4.0, now);

    warmFilter.type = 'lowpass';
    warmFilter.frequency.setValueAtTime(3400, now);

    const bowAttack = bowDirection === 'down' ? 0.055 : 0.095;
    const peakGain = bowDirection === 'down' ? velocity * 0.32 : velocity * 0.27;
    const release = 0.14;

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peakGain, now + bowAttack);
    gain.gain.setValueAtTime(peakGain * 0.88, now + Math.max(bowAttack + 0.02, dur * 0.82));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur + release);

    oscA.connect(formant);
    oscB.connect(formant);
    formant.connect(warmFilter);
    warmFilter.connect(gain);
    gain.connect(dest);

    vibrato.start(now);
    oscA.start(now);
    oscB.start(now);
    vibrato.stop(now + dur + release + 0.03);
    oscA.stop(now + dur + release + 0.03);
    oscB.stop(now + dur + release + 0.03);
  }

  private synthBansuri(
    ctx: AudioContext,
    freq: number,
    now: number,
    dur: number,
    velocity: number,
    breath?: 'soft' | 'medium' | 'strong',
    articulation?: string,
    prevFreq?: number
  ): void {
    const dest = this.masterGain!;
    const fund = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const vibrato = ctx.createOscillator();
    const vibGain = ctx.createGain();
    const lp = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    fund.type = 'sine';
    overtone.type = 'triangle';

    // Meend pitch glide from previous swara
    if (articulation === 'meend' && prevFreq && Math.abs(prevFreq - freq) > 4) {
      fund.frequency.setValueAtTime(prevFreq, now);
      fund.frequency.exponentialRampToValueAtTime(freq, now + Math.min(0.14, dur * 0.28));
      overtone.frequency.setValueAtTime(prevFreq * 2, now);
      overtone.frequency.exponentialRampToValueAtTime(freq * 2, now + Math.min(0.14, dur * 0.28));
    } else {
      fund.frequency.setValueAtTime(freq, now);
      overtone.frequency.setValueAtTime(freq * 2, now);
    }

    vibrato.type = 'sine';
    vibrato.frequency.setValueAtTime(4.8, now);
    vibGain.gain.setValueAtTime(0, now);
    vibGain.gain.linearRampToValueAtTime(freq * 0.007, now + Math.min(0.18, dur * 0.4));
    vibrato.connect(vibGain);
    vibGain.connect(fund.frequency);

    const overLevel = breath === 'strong' ? 0.2 : breath === 'soft' ? 0.09 : 0.14;
    const overGain = ctx.createGain();
    overGain.gain.value = overLevel;

    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(freq * 3.4, now);

    const amp = (breath === 'strong' ? 0.42 : breath === 'soft' ? 0.3 : 0.36) * velocity;
    const tail = 0.16;

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(amp, now + 0.065);
    gain.gain.exponentialRampToValueAtTime(amp * 0.78, now + Math.max(0.09, dur * 0.85));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur + tail);

    fund.connect(lp);
    overtone.connect(overGain);
    overGain.connect(lp);
    lp.connect(gain);
    gain.connect(dest);

    vibrato.start(now);
    fund.start(now);
    overtone.start(now);
    vibrato.stop(now + dur + tail + 0.03);
    fund.stop(now + dur + tail + 0.03);
    overtone.stop(now + dur + tail + 0.03);
  }
}
