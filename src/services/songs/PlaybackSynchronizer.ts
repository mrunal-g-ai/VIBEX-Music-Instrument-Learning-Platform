/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { InstrumentType } from '../../types/vibex';
import { ArrangementNote } from '../../types/songs';
import { AudioAssetManager } from './AudioAssetManager';

export interface PlaybackSyncCallbacks {
  onTimeUpdate: (timeSec: number) => void;
  onActiveNoteChange?: (note: ArrangementNote | null, index: number) => void;
  onPlaybackEnded?: () => void;
  onSectionLoop?: () => void;
}

/**
 * PlaybackSynchronizer:
 * Single-source-of-truth musical clock synchronized directly to `AudioContext.currentTime`.
 * Uses a 25ms lookahead Web Audio note scheduler + requestAnimationFrame visual playhead
 * publisher so audio & tablature/piano-roll/notation remain drift-free across speed changes,
 * seeking, section looping, pause/resume, and browser tab switches.
 */
export class PlaybackSynchronizer {
  private instrument: InstrumentType;
  private notes: ArrangementNote[];
  private callbacks: PlaybackSyncCallbacks;
  private audioAssets = AudioAssetManager.getInstance();

  private isPlaying = false;
  private playbackSpeed = 1.0;
  private songDurationSec = 10.0;
  private boundsStartSec = 0;
  private boundsEndSec = 10.0;
  private loopBounds = false;

  // Timeline anchor: songTimeSec = pausedSongTimeSec + (ctx.currentTime - ctxAnchorSec) * playbackSpeed
  private pausedSongTimeSec = 0;
  private ctxAnchorSec = 0;
  private nextNoteIndex = 0;
  private lastPublishedActiveIdx = -1;

  private schedulerTimer: number | null = null;
  private rafId: number | null = null;
  private visibilityListener: (() => void) | null = null;

  constructor(
    instrument: InstrumentType,
    notes: ArrangementNote[],
    songDurationSec: number,
    callbacks: PlaybackSyncCallbacks
  ) {
    this.instrument = instrument;
    this.notes = [...notes].sort((a, b) => a.startTimeSec - b.startTimeSec);
    this.songDurationSec = Math.max(
      1,
      songDurationSec,
      this.notes.reduce((m, n) => Math.max(m, n.startTimeSec + n.durationSec), 0)
    );
    this.boundsEndSec = this.songDurationSec;
    this.callbacks = callbacks;

    if (typeof document !== 'undefined') {
      this.visibilityListener = () => {
        if (document.visibilityState === 'visible' && this.isPlaying) {
          const ctx = this.audioAssets.getAudioContext();
          if (ctx && ctx.state === 'suspended') {
            ctx.resume().catch(() => {});
          }
          // Re-anchor smoothly to current clock without drift
          this.reanchorAtCurrentTime();
        }
      };
      document.addEventListener('visibilitychange', this.visibilityListener);
    }
  }

  public updateArrangement(
    instrument: InstrumentType,
    notes: ArrangementNote[],
    songDurationSec: number
  ): void {
    this.pause();
    this.instrument = instrument;
    this.notes = [...notes].sort((a, b) => a.startTimeSec - b.startTimeSec);
    this.songDurationSec = Math.max(
      1,
      songDurationSec,
      this.notes.reduce((m, n) => Math.max(m, n.startTimeSec + n.durationSec), 0)
    );
    this.boundsStartSec = 0;
    this.boundsEndSec = this.songDurationSec;
    this.seekTo(0);
  }

  public setSectionBounds(startSec: number, endSec: number, loopSection: boolean): void {
    this.boundsStartSec = Math.max(0, startSec);
    this.boundsEndSec = Math.max(this.boundsStartSec + 0.5, Math.min(this.songDurationSec, endSec));
    this.loopBounds = loopSection;
  }

  public setLoop(loopSection: boolean): void {
    this.loopBounds = loopSection;
  }

  public setSpeed(speed: number): void {
    const safeSpeed = Math.max(0.4, Math.min(1.5, speed));
    const current = this.getCurrentTimeSec();
    this.playbackSpeed = safeSpeed;
    this.pausedSongTimeSec = current;
    const ctx = this.audioAssets.getAudioContext();
    if (ctx) {
      this.ctxAnchorSec = ctx.currentTime;
    }
  }

  public getCurrentTimeSec(): number {
    if (!this.isPlaying) return this.pausedSongTimeSec;
    const ctx = this.audioAssets.getAudioContext();
    if (!ctx) return this.pausedSongTimeSec;
    return this.pausedSongTimeSec + (ctx.currentTime - this.ctxAnchorSec) * this.playbackSpeed;
  }

  public play(): void {
    if (this.isPlaying) return;
    const ctx = this.audioAssets.getAudioContext();
    if (!ctx) return;

    if (this.pausedSongTimeSec >= this.boundsEndSec - 0.05) {
      this.pausedSongTimeSec = this.boundsStartSec;
    }
    this.nextNoteIndex = this.findNextNoteIndex(this.pausedSongTimeSec);
    this.ctxAnchorSec = ctx.currentTime;
    this.isPlaying = true;

    this.schedulerTimer = window.setInterval(() => this.runLookahead(), 25);
    this.scheduleVisualFrame();
  }

  public pause(): void {
    if (!this.isPlaying) return;
    this.pausedSongTimeSec = this.getCurrentTimeSec();
    this.isPlaying = false;
    this.stopTimers();
    this.callbacks.onTimeUpdate(this.pausedSongTimeSec);
  }

  public seekTo(timeSec: number): void {
    const clamped = Math.max(0, Math.min(this.songDurationSec, timeSec));
    this.pausedSongTimeSec = clamped;
    this.nextNoteIndex = this.findNextNoteIndex(clamped);
    this.lastPublishedActiveIdx = -1;
    const ctx = this.audioAssets.getAudioContext();
    if (ctx) {
      this.ctxAnchorSec = ctx.currentTime;
    }
    this.callbacks.onTimeUpdate(clamped);
    this.publishActiveNoteAt(clamped);
  }

  public playSingleNote(note: ArrangementNote): void {
    this.audioAssets.scheduleArrangementNote(this.instrument, note, undefined, this.playbackSpeed);
  }

  private reanchorAtCurrentTime(): void {
    const current = this.getCurrentTimeSec();
    this.pausedSongTimeSec = Math.max(this.boundsStartSec, Math.min(this.boundsEndSec, current));
    const ctx = this.audioAssets.getAudioContext();
    if (ctx) {
      this.ctxAnchorSec = ctx.currentTime;
    }
    this.nextNoteIndex = this.findNextNoteIndex(this.pausedSongTimeSec);
  }

  private findNextNoteIndex(timeSec: number): number {
    for (let i = 0; i < this.notes.length; i++) {
      if (this.notes[i].startTimeSec >= timeSec - 0.025) {
        return i;
      }
    }
    return this.notes.length;
  }

  private runLookahead(): void {
    if (!this.isPlaying) return;
    const ctx = this.audioAssets.getAudioContext();
    if (!ctx) return;

    const currentSongTime = this.getCurrentTimeSec();
    const lookaheadSongSec = 0.24 * this.playbackSpeed;
    const horizon = currentSongTime + lookaheadSongSec;

    while (
      this.nextNoteIndex < this.notes.length &&
      this.notes[this.nextNoteIndex].startTimeSec <= horizon &&
      this.notes[this.nextNoteIndex].startTimeSec < this.boundsEndSec
    ) {
      const note = this.notes[this.nextNoteIndex];
      const deltaSongSec = Math.max(0, note.startTimeSec - currentSongTime);
      const whenAudioSec = ctx.currentTime + deltaSongSec / this.playbackSpeed;
      const prevFreq =
        this.nextNoteIndex > 0 ? this.notes[this.nextNoteIndex - 1].freq : undefined;

      this.audioAssets.scheduleArrangementNote(
        this.instrument,
        note,
        whenAudioSec,
        this.playbackSpeed,
        prevFreq
      );
      this.nextNoteIndex += 1;
    }

    if (currentSongTime >= this.boundsEndSec) {
      if (this.loopBounds) {
        this.pausedSongTimeSec = this.boundsStartSec;
        this.ctxAnchorSec = ctx.currentTime;
        this.nextNoteIndex = this.findNextNoteIndex(this.boundsStartSec);
        this.lastPublishedActiveIdx = -1;
        this.callbacks.onSectionLoop?.();
      } else {
        this.pausedSongTimeSec = this.boundsEndSec;
        this.isPlaying = false;
        this.stopTimers();
        this.callbacks.onTimeUpdate(this.boundsEndSec);
        this.callbacks.onPlaybackEnded?.();
      }
    }
  }

  private scheduleVisualFrame = (): void => {
    if (!this.isPlaying) return;
    const current = Math.min(this.boundsEndSec, this.getCurrentTimeSec());
    this.callbacks.onTimeUpdate(current);
    this.publishActiveNoteAt(current);
    this.rafId = window.requestAnimationFrame(this.scheduleVisualFrame);
  };

  private publishActiveNoteAt(timeSec: number): void {
    if (!this.callbacks.onActiveNoteChange) return;
    let foundIdx = -1;
    for (let i = 0; i < this.notes.length; i++) {
      const n = this.notes[i];
      if (timeSec >= n.startTimeSec && timeSec <= n.startTimeSec + n.durationSec) {
        foundIdx = i;
      }
    }
    if (foundIdx !== this.lastPublishedActiveIdx) {
      this.lastPublishedActiveIdx = foundIdx;
      this.callbacks.onActiveNoteChange(foundIdx >= 0 ? this.notes[foundIdx] : null, foundIdx);
    }
  }

  private stopTimers(): void {
    if (this.schedulerTimer !== null) {
      window.clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }
    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  public destroy(): void {
    this.isPlaying = false;
    this.stopTimers();
    if (this.visibilityListener && typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', this.visibilityListener);
      this.visibilityListener = null;
    }
  }
}
