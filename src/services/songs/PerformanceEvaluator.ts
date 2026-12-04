/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrangementNote, NoteFeedbackState } from '../../types/songs';

export interface NoteInputEvent {
  detectedMidi: number;
  centsDeviation: number;
  timestampSec: number;
  source: 'microphone' | 'interactive_tap';
}

export interface EvaluatedPerformanceMetrics {
  hasRealInput: boolean;
  accuracyPct: number;
  correctCount: number;
  timingWarnCount: number;
  missedCount: number;
  upcomingCount: number;
  latestFeedbackLabel: string;
  latestFeedbackColor: 'green' | 'yellow' | 'red' | 'blue' | 'neutral';
  perNoteStatus: Record<number, NoteFeedbackState>;
}

/**
 * Evaluates real user inputs (either live Microphone YIN pitch events or direct
 * interactive string/key/hole taps) against expected song arrangement notes.
 * NEVER fabricates accuracy scores when no genuine user input exists.
 */
export class PerformanceEvaluator {
  private notes: ArrangementNote[];
  private matchedStatus: Record<number, NoteFeedbackState> = {};
  private inputsCount = 0;
  private latestLabel = 'Enable Mic or Tap Notes to track timing';
  private latestColor: EvaluatedPerformanceMetrics['latestFeedbackColor'] = 'neutral';

  constructor(notes: ArrangementNote[]) {
    this.notes = notes;
  }

  public reset(notes: ArrangementNote[] = this.notes): void {
    this.notes = notes;
    this.matchedStatus = {};
    this.inputsCount = 0;
    this.latestLabel = 'Ready — play along to get live timing feedback';
    this.latestColor = 'neutral';
  }

  public getHasRealInput(): boolean {
    return this.inputsCount > 0;
  }

  /**
   * Matches an actual detected pitch or interactive tap at `playbackTimeSec` against nearby expected notes.
   */
  public submitInput(event: NoteInputEvent): {
    status: NoteFeedbackState;
    label: string;
    noteIndex: number | null;
  } {
    this.inputsCount += 1;

    // Look for closest note within +/- 0.55s of current playhead
    let bestIdx: number | null = null;
    let bestDelta = Infinity;
    for (let i = 0; i < this.notes.length; i++) {
      const n = this.notes[i];
      const delta = Math.abs(event.timestampSec - n.startTimeSec);
      if (delta <= 0.55 && delta < bestDelta) {
        bestDelta = delta;
        bestIdx = i;
      }
    }

    if (bestIdx === null) {
      this.latestLabel = 'Off-beat note detected';
      this.latestColor = 'yellow';
      return { status: 'timing_warn', label: this.latestLabel, noteIndex: null };
    }

    const target = this.notes[bestIdx];
    const midiDiff = Math.abs(event.detectedMidi - target.midi);
    // Allow octave-equivalent tolerance on guitar/bansuri if pitch class matches closely during mic capture
    const samePitchClass = event.detectedMidi % 12 === target.midi % 12;

    if (midiDiff === 0 && bestDelta <= 0.24 && Math.abs(event.centsDeviation) <= 40) {
      this.matchedStatus[bestIdx] = 'correct';
      this.latestLabel = 'Great timing!';
      this.latestColor = 'green';
      return { status: 'correct', label: 'Great timing!', noteIndex: bestIdx };
    }

    if (midiDiff <= 1 || samePitchClass) {
      const warnText =
        bestDelta > 0.24
          ? event.timestampSec < target.startTimeSec
            ? 'Slightly early'
            : 'Slightly late'
          : 'Pitch slightly off';
      if (this.matchedStatus[bestIdx] !== 'correct') {
        this.matchedStatus[bestIdx] = 'timing_warn';
      }
      this.latestLabel = warnText;
      this.latestColor = 'yellow';
      return { status: 'timing_warn', label: warnText, noteIndex: bestIdx };
    }

    this.matchedStatus[bestIdx] = 'missed';
    this.latestLabel = `Expected ${target.pitch}`;
    this.latestColor = 'red';
    return { status: 'missed', label: this.latestLabel, noteIndex: bestIdx };
  }

  /**
   * Computes current snapshot at `currentTimeSec`, marking passed unmatched notes as missed
   * ONLY if genuine user input is active; otherwise marks all future notes cleanly as upcoming
   * and passed notes neutrally without fake green/red claims.
   */
  public evaluateAt(currentTimeSec: number, isCapturingInput: boolean): EvaluatedPerformanceMetrics {
    const perNoteStatus: Record<number, NoteFeedbackState> = {};
    let correctCount = 0;
    let timingWarnCount = 0;
    let missedCount = 0;
    let upcomingCount = 0;

    for (let i = 0; i < this.notes.length; i++) {
      const n = this.notes[i];
      const existing = this.matchedStatus[i];
      if (existing) {
        perNoteStatus[i] = existing;
        if (existing === 'correct') correctCount += 1;
        else if (existing === 'timing_warn') timingWarnCount += 1;
        else if (existing === 'missed') missedCount += 1;
        continue;
      }

      if (currentTimeSec > n.startTimeSec + Math.max(0.55, n.durationSec * 0.85)) {
        if (isCapturingInput || this.inputsCount > 0) {
          perNoteStatus[i] = 'missed';
          missedCount += 1;
        } else {
          perNoteStatus[i] = 'upcoming';
        }
      } else {
        perNoteStatus[i] = 'upcoming';
        upcomingCount += 1;
      }
    }

    const totalScored = correctCount + timingWarnCount + missedCount;
    const hasRealInput = this.inputsCount > 0 && totalScored > 0;
    const accuracyPct = hasRealInput
      ? Math.round(((correctCount + timingWarnCount * 0.55) / totalScored) * 100)
      : 0;

    return {
      hasRealInput,
      accuracyPct,
      correctCount,
      timingWarnCount,
      missedCount,
      upcomingCount,
      latestFeedbackLabel: hasRealInput
        ? this.latestLabel
        : isCapturingInput
        ? 'Listening via Microphone...'
        : 'Audio Guide Active · Enable Mic or Tap Notes to score',
      latestFeedbackColor: hasRealInput ? this.latestColor : 'blue',
      perNoteStatus,
    };
  }
}
