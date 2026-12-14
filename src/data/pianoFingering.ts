/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Interval-aware Piano Fingering & Hand Assignment Utilities.
 *
 * Enforces standard piano finger numbering for both hands:
 *   1 = Thumb, 2 = Index, 3 = Middle, 4 = Ring, 5 = Little finger (pinky)
 * - Right hand ascending pitch order uses ascending finger numbers (1 -> 5).
 * - Left hand ascending pitch order uses descending finger numbers (5 -> 1).
 */

const NOTE_SEMITONE: Record<string, number> = {
  C: 0,
  'C#': 1,
  D: 2,
  'D#': 3,
  E: 4,
  F: 5,
  'F#': 6,
  G: 7,
  'G#': 8,
  A: 9,
  'A#': 10,
  B: 11,
};

export function pitchToMidi(pitch: string): number {
  const match = /^([A-G]#?)(\d)$/.exec(pitch);
  if (!match) return 60;
  const [, name, oct] = match;
  return (Number(oct) + 1) * 12 + (NOTE_SEMITONE[name] ?? 0);
}

function isBlackKey(pitch: string): boolean {
  return pitch.includes('#');
}

/**
 * Infers ergonomic piano finger numbers for notes played simultaneously by one hand.
 * Assumes `pitches` are ordered low-to-high (or sorts by MIDI internally while returning
 * numbers aligned 1-to-1 with the input `pitches` indices).
 */
export function inferSingleHandChordFingers(pitches: string[], hand: 'RH' | 'LH'): number[] {
  const count = pitches.length;
  if (count === 0) return [];
  if (count === 1) return [hand === 'LH' ? 5 : 1];

  // Sort indices low -> high by MIDI pitch so RH increases (1->5) and LH decreases (5->1).
  const indexed = pitches.map((p, idx) => ({ p, idx, midi: pitchToMidi(p) }));
  indexed.sort((a, b) => a.midi - b.midi);

  let sortedFingers: number[];

  if (count === 2) {
    const span = indexed[1].midi - indexed[0].midi;
    if (span <= 2) {
      sortedFingers = hand === 'LH' ? [2, 1] : [1, 2];
    } else if (span <= 4) {
      sortedFingers = hand === 'LH' ? [3, 1] : [1, 3];
    } else if (span <= 6) {
      sortedFingers = hand === 'LH' ? [4, 1] : [1, 4];
    } else {
      sortedFingers = hand === 'LH' ? [5, 1] : [1, 5];
    }
  } else if (count === 3) {
    const d1 = indexed[1].midi - indexed[0].midi;
    const d2 = indexed[2].midi - indexed[1].midi;
    const topBlack = isBlackKey(indexed[2].p);

    if (hand === 'RH') {
      if (d1 <= 2 && d2 >= 5) {
        // Sus2 / tight lower 2nd (e.g. C-D-G)
        sortedFingers = [1, 2, 5];
      } else if (d1 >= 5 && d2 <= 2) {
        // Sus4 (e.g. C-F-G)
        sortedFingers = [1, 4, 5];
      } else if (d1 <= 4 && d2 >= 5) {
        // 1st inversion triad (e.g. E-G-C, B-D-G) or quartal upper 4th
        sortedFingers = topBlack && d1 + d2 <= 8 ? [1, 2, 4] : [1, 2, 5];
      } else if (d1 >= 5 && d2 >= 5) {
        // Quartal / wide spread (e.g. E-A-D, F-B-E)
        sortedFingers = [1, 2, 5];
      } else {
        // Root position (e.g. C-E-G) or 2nd inversion (e.g. G-C-E)
        sortedFingers = [1, 3, 5];
      }
    } else {
      if (d1 <= 2 && d2 >= 5) {
        // LH Sus2
        sortedFingers = [5, 4, 1];
      } else if (d1 >= 5 && d2 <= 4) {
        // LH 2nd inversion triad (G-C-E) or sus4 (C-F-G)
        sortedFingers = [5, 2, 1];
      } else if (d1 >= 5 && d2 >= 5) {
        // LH wide spread (C-G-B, E-B-D)
        sortedFingers = [5, 2, 1];
      } else {
        // LH root position (C-E-G) or 1st inversion (E-G-C)
        sortedFingers = [5, 3, 1];
      }
    }
  } else if (count === 4) {
    const d1 = indexed[1].midi - indexed[0].midi;
    const d3 = indexed[3].midi - indexed[2].midi;
    const topBlack = isBlackKey(indexed[3].p);

    if (hand === 'RH') {
      if (d3 <= 2 && indexed[3].midi - indexed[0].midi <= 9) {
        // 6th chord (e.g. C6: C-E-G-A)
        sortedFingers = [1, 2, 3, 4];
      } else if (topBlack && indexed[3].midi - indexed[0].midi <= 10) {
        // Dominant 7th / Maj7 with black-key 7th (e.g. C7: C-E-G-Bb, Gmaj7: G-B-D-F#)
        sortedFingers = [1, 2, 3, 4];
      } else {
        sortedFingers = [1, 2, 3, 5];
      }
    } else {
      sortedFingers = d1 >= 5 ? [5, 4, 2, 1] : [5, 3, 2, 1];
    }
  } else {
    sortedFingers =
      hand === 'LH'
        ? indexed.map((_, i) => Math.max(1, 5 - i))
        : indexed.map((_, i) => Math.min(5, i + 1));
  }

  const result = new Array<number>(count);
  indexed.forEach((item, sortedIdx) => {
    result[item.idx] = sortedFingers[sortedIdx];
  });
  return result;
}

export interface ResolvedStepNote {
  pitch: string;
  hand: 'RH' | 'LH';
  finger: number;
}

export function resolveStepNotes(step: {
  pitch: string;
  hand: 'RH' | 'LH' | 'BOTH';
  finger: number;
  chordNotes?: string[];
  chordFingers?: number[];
  chordHands?: ('RH' | 'LH')[];
}): ResolvedStepNote[] {
  const pitches =
    step.chordNotes && step.chordNotes.length > 0 ? step.chordNotes : [step.pitch];

  if (pitches.length === 1) {
    return [
      {
        pitch: pitches[0],
        hand: step.hand === 'BOTH' ? 'RH' : step.hand,
        finger: step.chordFingers?.[0] ?? step.finger,
      },
    ];
  }

  // Exact per-note explicit fingering/hand arrays take highest precedence.
  if (
    step.chordFingers &&
    step.chordFingers.length === pitches.length &&
    (step.hand !== 'BOTH' || (step.chordHands && step.chordHands.length === pitches.length))
  ) {
    return pitches.map((p, idx) => ({
      pitch: p,
      hand:
        step.hand === 'BOTH'
          ? step.chordHands![idx]
          : (step.hand as 'RH' | 'LH'),
      finger: step.chordFingers![idx],
    }));
  }

  if (step.hand !== 'BOTH') {
    const fingers =
      step.chordFingers && step.chordFingers.length === pitches.length
        ? step.chordFingers
        : inferSingleHandChordFingers(pitches, step.hand);
    return pitches.map((p, idx) => ({
      pitch: p,
      hand: step.hand as 'RH' | 'LH',
      finger: fingers[idx],
    }));
  }

  // BOTH hands fallback when explicit chordHands wasn't attached:
  const hands: ('RH' | 'LH')[] =
    step.chordHands && step.chordHands.length === pitches.length
      ? step.chordHands
      : pitches.map((p) => (pitchToMidi(p) < 60 ? 'LH' : 'RH'));

  const lhIndices: number[] = [];
  const rhIndices: number[] = [];
  hands.forEach((h, i) => {
    if (h === 'LH') lhIndices.push(i);
    else rhIndices.push(i);
  });

  const lhFingers = inferSingleHandChordFingers(
    lhIndices.map((i) => pitches[i]),
    'LH'
  );
  const rhFingers = inferSingleHandChordFingers(
    rhIndices.map((i) => pitches[i]),
    'RH'
  );

  // If the primary melody/bass pitch sits alone in its hand, respect step.finger when present.
  if (rhIndices.length === 1 && pitches[rhIndices[0]] === step.pitch) {
    rhFingers[0] = step.finger;
  } else if (lhIndices.length === 1 && pitches[lhIndices[0]] === step.pitch) {
    lhFingers[0] = step.finger;
  }

  const out: ResolvedStepNote[] = new Array(pitches.length);
  lhIndices.forEach((origIdx, k) => {
    out[origIdx] = { pitch: pitches[origIdx], hand: 'LH', finger: lhFingers[k] };
  });
  rhIndices.forEach((origIdx, k) => {
    out[origIdx] = { pitch: pitches[origIdx], hand: 'RH', finger: rhFingers[k] };
  });
  return out;
}
