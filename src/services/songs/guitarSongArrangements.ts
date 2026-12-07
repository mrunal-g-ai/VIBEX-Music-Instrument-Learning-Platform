/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrangementNote, SongArrangement, SongRecord, SongSectionData } from '../../types/songs';
import { getSongGradient } from '../../components/songs/songUiHelpers';

const NOTE_INDEX: Record<string, number> = {
  C: 0,
  'C#': 1,
  Db: 1,
  D: 2,
  'D#': 3,
  Eb: 3,
  E: 4,
  F: 5,
  'F#': 6,
  Gb: 6,
  G: 7,
  'G#': 8,
  Ab: 8,
  A: 9,
  'A#': 10,
  Bb: 10,
  B: 11,
};

const OPEN_STRING_MIDI: Record<number, number> = {
  1: 64, // E4
  2: 59, // B3
  3: 55, // G3
  4: 50, // D3
  5: 45, // A2
  6: 40, // E2
};

function toMidi(pitch: string, octave: number): number {
  return (octave + 1) * 12 + (NOTE_INDEX[pitch] ?? 0);
}

function toFreq(midi: number): number {
  return Number((440 * Math.pow(2, (midi - 69) / 12)).toFixed(2));
}

function gNote(
  pitch: string,
  octave: number,
  stringNumber: number,
  fret: number,
  startTimeSec: number,
  durationSec: number,
  section: string,
  finger: number,
  chord?: string,
  articulation: string = 'pluck',
  velocity: number = 0.85
): ArrangementNote {
  const midi = toMidi(pitch, octave);
  const expectedMidi = OPEN_STRING_MIDI[stringNumber] + fret;
  if (midi !== expectedMidi) {
    throw new Error(
      `Invalid guitar tablature mapping: ${pitch}${octave} (MIDI ${midi}) != string ${stringNumber} fret ${fret} (MIDI ${expectedMidi})`
    );
  }
  return {
    pitch: `${pitch}${octave}`,
    noteName: pitch,
    octave,
    midi,
    freq: toFreq(midi),
    stringNumber,
    fret,
    finger,
    startTimeSec: Number(startTimeSec.toFixed(3)),
    durationSec: Number(durationSec.toFixed(3)),
    section,
    chord: chord || null,
    articulation,
    velocity,
  };
}

function makeSections(
  notes: ArrangementNote[],
  defs: Array<{ name: string; startTimeSec: number; endTimeSec: number; chords: string[]; description: string }>
): SongSectionData[] {
  return defs.map((d, idx) => ({
    order: idx + 1,
    name: d.name,
    startTimeSec: Number(d.startTimeSec.toFixed(3)),
    endTimeSec: Number(d.endTimeSec.toFixed(3)),
    chords: d.chords,
    description: d.description,
    noteCount: notes.filter((n) => n.section === d.name).length,
  }));
}

interface ChordTone {
  pitch: string;
  oct: number;
  str: number;
  fret: number;
  fin: number;
}

const CHORD_VOICINGS: Record<string, ChordTone[]> = {
  G: [
    { pitch: 'G', oct: 2, str: 6, fret: 3, fin: 2 },
    { pitch: 'B', oct: 2, str: 5, fret: 2, fin: 1 },
    { pitch: 'D', oct: 3, str: 4, fret: 0, fin: 0 },
    { pitch: 'G', oct: 3, str: 3, fret: 0, fin: 0 },
    { pitch: 'B', oct: 3, str: 2, fret: 0, fin: 0 },
    { pitch: 'G', oct: 4, str: 1, fret: 3, fin: 3 },
  ],
  D: [
    { pitch: 'D', oct: 3, str: 4, fret: 0, fin: 0 },
    { pitch: 'A', oct: 3, str: 3, fret: 2, fin: 1 },
    { pitch: 'D', oct: 4, str: 2, fret: 3, fin: 3 },
    { pitch: 'F#', oct: 4, str: 1, fret: 2, fin: 2 },
  ],
  Am: [
    { pitch: 'A', oct: 2, str: 5, fret: 0, fin: 0 },
    { pitch: 'E', oct: 3, str: 4, fret: 2, fin: 2 },
    { pitch: 'A', oct: 3, str: 3, fret: 2, fin: 3 },
    { pitch: 'C', oct: 4, str: 2, fret: 1, fin: 1 },
    { pitch: 'E', oct: 4, str: 1, fret: 0, fin: 0 },
  ],
  Am7: [
    { pitch: 'A', oct: 2, str: 5, fret: 0, fin: 0 },
    { pitch: 'E', oct: 3, str: 4, fret: 2, fin: 2 },
    { pitch: 'G', oct: 3, str: 3, fret: 0, fin: 0 },
    { pitch: 'C', oct: 4, str: 2, fret: 1, fin: 1 },
    { pitch: 'E', oct: 4, str: 1, fret: 0, fin: 0 },
  ],
  C: [
    { pitch: 'C', oct: 3, str: 5, fret: 3, fin: 3 },
    { pitch: 'E', oct: 3, str: 4, fret: 2, fin: 2 },
    { pitch: 'G', oct: 3, str: 3, fret: 0, fin: 0 },
    { pitch: 'C', oct: 4, str: 2, fret: 1, fin: 1 },
    { pitch: 'E', oct: 4, str: 1, fret: 0, fin: 0 },
  ],
  Em: [
    { pitch: 'E', oct: 2, str: 6, fret: 0, fin: 0 },
    { pitch: 'B', oct: 2, str: 5, fret: 2, fin: 2 },
    { pitch: 'E', oct: 3, str: 4, fret: 2, fin: 3 },
    { pitch: 'G', oct: 3, str: 3, fret: 0, fin: 0 },
    { pitch: 'B', oct: 3, str: 2, fret: 0, fin: 0 },
    { pitch: 'E', oct: 4, str: 1, fret: 0, fin: 0 },
  ],
};

function addStrum(
  notes: ArrangementNote[],
  chordName: string,
  timeSec: number,
  durSec: number,
  section: string,
  stringsSubset?: number[],
  articulation: string = 'strum',
  velocity: number = 0.84
) {
  const tones = CHORD_VOICINGS[chordName] || CHORD_VOICINGS.G;
  const filtered = stringsSubset
    ? tones.filter((t) => stringsSubset.includes(t.str))
    : tones;
  for (const t of filtered) {
    notes.push(
      gNote(t.pitch, t.oct, t.str, t.fret, timeSec, durSec, section, t.fin, chordName, articulation, velocity)
    );
  }
}

function addEmArp(notes: ArrangementNote[], t0: number, step: number, section: string) {
  notes.push(gNote('E', 2, 6, 0, t0, step * 3.8, section, 0, 'Em', 'pluck', 0.85));
  notes.push(gNote('G', 3, 3, 0, t0 + step, step * 1.4, section, 0, 'Em', 'pluck', 0.78));
  notes.push(gNote('B', 3, 2, 0, t0 + step * 2, step * 1.4, section, 0, 'Em', 'pluck', 0.8));
  notes.push(gNote('E', 4, 1, 0, t0 + step * 3, step * 1.8, section, 0, 'Em', 'pluck', 0.86));
  notes.push(gNote('B', 3, 2, 0, t0 + step * 4, step * 1.2, section, 0, 'Em', 'pluck', 0.78));
  notes.push(gNote('G', 3, 3, 0, t0 + step * 5, step * 1.2, section, 0, 'Em', 'pluck', 0.75));
}

function addAmArp(notes: ArrangementNote[], t0: number, step: number, section: string) {
  notes.push(gNote('A', 2, 5, 0, t0, step * 3.8, section, 0, 'Am', 'pluck', 0.85));
  notes.push(gNote('E', 3, 4, 2, t0 + step, step * 1.4, section, 2, 'Am', 'pluck', 0.78));
  notes.push(gNote('A', 3, 3, 2, t0 + step * 2, step * 1.4, section, 3, 'Am', 'pluck', 0.8));
  notes.push(gNote('C', 4, 2, 1, t0 + step * 3, step * 1.8, section, 1, 'Am', 'pluck', 0.86));
  notes.push(gNote('E', 4, 1, 0, t0 + step * 4, step * 1.4, section, 0, 'Am', 'pluck', 0.85));
  notes.push(gNote('C', 4, 2, 1, t0 + step * 5, step * 1.2, section, 1, 'Am', 'pluck', 0.78));
}

/**
 * 1. TUM HI HO (Key: E Minor, 78 BPM, ~58s full multi-section acoustic fingerstyle)
 */
export const TUM_HI_HO_GUITAR_ARRANGEMENT: SongArrangement = (() => {
  const n: ArrangementNote[] = [];
  // Intro (0.0 -> 11.4s): Em -> Am -> D -> Em expressive arpeggios
  addEmArp(n, 0.0, 0.45, 'Intro');
  addAmArp(n, 2.8, 0.45, 'Intro');
  n.push(
    gNote('D', 3, 4, 0, 5.6, 1.5, 'Intro', 0, 'D', 'pluck'),
    gNote('A', 3, 3, 2, 6.05, 0.9, 'Intro', 2, 'D', 'pluck'),
    gNote('D', 4, 2, 3, 6.5, 0.9, 'Intro', 3, 'D', 'pluck'),
    gNote('F#', 4, 1, 2, 6.95, 1.2, 'Intro', 2, 'D', 'pluck'),
    gNote('D', 4, 2, 3, 7.6, 0.8, 'Intro', 3, 'D', 'pluck')
  );
  addEmArp(n, 8.6, 0.45, 'Intro');

  // Verse (11.5 -> 26.5s): Hum tere bin ab reh nahi sakte... Em -> Am -> D -> C -> G
  n.push(
    gNote('E', 2, 6, 0, 11.6, 1.6, 'Verse', 0, 'Em', 'pluck'),
    gNote('B', 3, 2, 0, 11.8, 0.7, 'Verse', 0, 'Em', 'pluck'),
    gNote('B', 3, 2, 0, 12.6, 0.65, 'Verse', 0, 'Em', 'pluck'),
    gNote('A', 3, 3, 2, 13.3, 0.7, 'Verse', 2, 'Am', 'pluck'),
    gNote('G', 3, 3, 0, 14.0, 0.9, 'Verse', 0, 'Em', 'pluck'),
    gNote('D', 3, 4, 0, 15.0, 1.4, 'Verse', 0, 'D', 'pluck'),
    gNote('A', 3, 3, 2, 15.3, 0.7, 'Verse', 2, 'D', 'pluck'),
    gNote('B', 3, 2, 0, 16.0, 0.65, 'Verse', 0, 'Bm', 'pluck'),
    gNote('A', 3, 3, 2, 16.7, 0.7, 'Verse', 2, 'Am', 'pluck'),
    gNote('G', 3, 3, 0, 17.5, 1.0, 'Verse', 0, 'Em', 'pluck'),
    // Second line
    gNote('C', 3, 5, 3, 18.8, 1.4, 'Verse', 3, 'C', 'pluck'),
    gNote('D', 4, 2, 3, 19.0, 0.75, 'Verse', 4, 'G', 'pluck'),
    gNote('C', 4, 2, 1, 19.8, 0.65, 'Verse', 1, 'C', 'pluck'),
    gNote('B', 3, 2, 0, 20.5, 0.7, 'Verse', 0, 'G', 'pluck'),
    gNote('A', 3, 3, 2, 21.3, 0.7, 'Verse', 2, 'D', 'pluck'),
    gNote('G', 3, 3, 0, 22.1, 1.0, 'Verse', 0, 'Em', 'pluck'),
    gNote('G', 2, 6, 3, 23.3, 1.5, 'Verse', 2, 'G', 'pluck'),
    gNote('A', 3, 3, 2, 23.8, 0.8, 'Verse', 2, 'D', 'pluck'),
    gNote('B', 3, 2, 0, 24.6, 0.8, 'Verse', 0, 'Em', 'pluck'),
    gNote('A', 3, 3, 2, 25.4, 0.9, 'Verse', 2, 'D', 'slide')
  );

  // Chorus (26.5 -> 40.5s): Kyunki tum hi ho... soaring E4-F#4-G4 melody + Em/D/C chords
  addStrum(n, 'Em', 26.7, 1.1, 'Chorus', [6, 3, 2, 1], 'strum', 0.88);
  n.push(
    gNote('E', 4, 1, 0, 27.9, 0.7, 'Chorus', 0, 'Em', 'pluck'),
    gNote('F#', 4, 1, 2, 28.65, 0.65, 'Chorus', 2, 'D', 'pluck'),
    gNote('G', 4, 1, 3, 29.35, 1.2, 'Chorus', 3, 'G', 'pluck'),
    gNote('F#', 4, 1, 2, 30.65, 0.7, 'Chorus', 2, 'D', 'pluck'),
    gNote('E', 4, 1, 0, 31.4, 0.75, 'Chorus', 0, 'C', 'pluck'),
    gNote('D', 4, 2, 3, 32.2, 1.2, 'Chorus', 4, 'Bm', 'pluck'),
    gNote('A', 2, 5, 0, 33.6, 1.4, 'Chorus', 0, 'Am', 'pluck'),
    gNote('E', 4, 1, 0, 33.9, 0.7, 'Chorus', 0, 'Am', 'pluck'),
    gNote('F#', 4, 1, 2, 34.65, 0.65, 'Chorus', 2, 'D', 'pluck'),
    gNote('G', 4, 1, 3, 35.35, 1.2, 'Chorus', 3, 'G', 'pluck'),
    gNote('F#', 4, 1, 2, 36.65, 0.7, 'Chorus', 2, 'D', 'pluck'),
    gNote('E', 4, 1, 0, 37.4, 0.8, 'Chorus', 0, 'Em', 'pluck'),
    gNote('D', 4, 2, 3, 38.25, 0.9, 'Chorus', 3, 'D', 'pluck'),
    gNote('E', 4, 1, 0, 39.2, 1.2, 'Chorus', 0, 'Em', 'pluck')
  );

  // Bridge (40.5 -> 49.5s): Am -> Bm -> C -> D climb
  addAmArp(n, 40.7, 0.45, 'Bridge');
  n.push(
    gNote('C', 3, 5, 3, 43.6, 1.3, 'Bridge', 3, 'C', 'pluck'),
    gNote('G', 3, 3, 0, 44.1, 0.8, 'Bridge', 0, 'C', 'pluck'),
    gNote('C', 4, 2, 1, 44.6, 0.8, 'Bridge', 1, 'C', 'hammer_on'),
    gNote('E', 4, 1, 0, 45.2, 0.9, 'Bridge', 0, 'C', 'pluck'),
    gNote('D', 3, 4, 0, 46.3, 1.3, 'Bridge', 0, 'D', 'pluck'),
    gNote('A', 3, 3, 2, 46.8, 0.8, 'Bridge', 2, 'D', 'pluck'),
    gNote('D', 4, 2, 3, 47.4, 0.8, 'Bridge', 3, 'D', 'pluck'),
    gNote('F#', 4, 1, 2, 48.0, 1.2, 'Bridge', 2, 'D', 'slide')
  );

  // Outro (49.5 -> 56.5s): Warm Em arpeggio + final resolved Em full strum
  addEmArp(n, 49.7, 0.5, 'Outro');
  addStrum(n, 'Em', 53.1, 2.8, 'Outro', undefined, 'strum', 0.9);

  const secDefs = [
    { name: 'Intro', startTimeSec: 0, endTimeSec: 11.5, chords: ['Em', 'Am', 'D'], description: 'Acoustic arpeggio opening.' },
    { name: 'Verse', startTimeSec: 11.5, endTimeSec: 26.5, chords: ['Em', 'Am', 'D', 'C', 'G'], description: 'Lyrical verse melody and bass lines.' },
    { name: 'Chorus', startTimeSec: 26.5, endTimeSec: 40.5, chords: ['Em', 'D', 'G', 'C', 'Am'], description: 'Upper-string chorus hook.' },
    { name: 'Bridge', startTimeSec: 40.5, endTimeSec: 49.5, chords: ['Am', 'C', 'D'], description: 'Ascending harmonic lift.' },
    { name: 'Outro', startTimeSec: 49.5, endTimeSec: 56.2, chords: ['Em'], description: 'Resolved E minor acoustic cadence.' },
  ];

  return {
    instrument_slug: 'guitar',
    instrument: 'guitar',
    difficulty: 'Intermediate',
    tempo_bpm: 78,
    time_signature: '4/4',
    musical_key: 'Em',
    tuning: ['E', 'B', 'G', 'D', 'A', 'E'],
    chords: ['Em', 'Am', 'D', 'C', 'G'],
    strumming_pattern: 'Fingerpicked Arpeggio + D - D U - U D U',
    playback_source: 'arrangement_synth',
    is_playable: true,
    sections: makeSections(n, secDefs),
    notes: n,
  };
})();

/**
 * 2. KNOCKIN' ON HEAVEN'S DOOR (Bob Dylan, Key: G Major, 68 BPM, 4/4, ~49s)
 * Distinct G -> D -> Am7 | G -> D -> C folk acoustic strumming + bass notes.
 */
export const KNOCKIN_GUITAR_ARRANGEMENT: SongArrangement = (() => {
  const n: ArrangementNote[] = [];
  let t = 0.0;
  const barSectionDefs: Array<{ sec: string; prog: Array<[string, number]> }> = [
    { sec: 'Intro', prog: [['G', 1.7], ['D', 1.7], ['Am7', 3.4], ['G', 1.7], ['D', 1.7], ['C', 3.4]] },
    { sec: 'Verse', prog: [['G', 1.7], ['D', 1.7], ['Am', 3.4], ['G', 1.7], ['D', 1.7], ['C', 3.4]] },
    { sec: 'Chorus', prog: [['G', 1.7], ['D', 1.7], ['Am7', 3.4], ['G', 1.7], ['D', 1.7], ['C', 3.4]] },
  ];

  const secRanges: Array<{ name: string; startTimeSec: number; endTimeSec: number; chords: string[]; description: string }> = [];

  for (const block of barSectionDefs) {
    const startSec = t;
    for (const [chord, dur] of block.prog) {
      const bass = (CHORD_VOICINGS[chord] || CHORD_VOICINGS.G)[0];
      // Beat 1: clean bass root pluck
      n.push(gNote(bass.pitch, bass.oct, bass.str, bass.fret, t, 0.5, block.sec, bass.fin, chord, 'pluck', 0.84));
      // Beat 2: crisp chord strum (top 4 strings)
      addStrum(n, chord, t + 0.55, 0.75, block.sec, [4, 3, 2, 1], 'strum', 0.84);
      if (dur > 2.0) {
        // Extended 4-beat bar on Am / C: D - U - D U feel
        addStrum(n, chord, t + 1.45, 0.65, block.sec, [3, 2, 1], 'strum', 0.78);
        n.push(gNote(bass.pitch, bass.oct, bass.str, bass.fret, t + 2.2, 0.45, block.sec, bass.fin, chord, 'pluck', 0.8));
        addStrum(n, chord, t + 2.7, 0.7, block.sec, [4, 3, 2, 1], 'strum', 0.86);
      } else {
        addStrum(n, chord, t + 1.25, 0.45, block.sec, [3, 2, 1], 'strum', 0.76);
      }
      t += dur;
    }
    secRanges.push({
      name: block.sec,
      startTimeSec: startSec,
      endTimeSec: t,
      chords: ['G', 'D', 'Am', 'C'],
      description: `${block.sec} open-chord folk strum cadence.`,
    });
  }

  // Outro (final resolved G chord)
  const outroStart = t;
  addStrum(n, 'G', t + 0.2, 2.5, 'Outro', undefined, 'strum', 0.9);
  t += 3.0;
  secRanges.push({
    name: 'Outro',
    startTimeSec: outroStart,
    endTimeSec: t,
    chords: ['G'],
    description: 'Resolved open G chord.',
  });

  return {
    instrument_slug: 'guitar',
    instrument: 'guitar',
    difficulty: 'Beginner',
    tempo_bpm: 68,
    time_signature: '4/4',
    musical_key: 'G Major',
    tuning: ['E', 'B', 'G', 'D', 'A', 'E'],
    chords: ['G', 'D', 'Am', 'Am7', 'C'],
    strumming_pattern: 'D - D - D U D U',
    playback_source: 'arrangement_synth',
    is_playable: true,
    sections: makeSections(n, secRanges),
    notes: n,
  };
})();

/**
 * 3. STAND BY ME (Ben E. King, Key: G Major, 72 BPM, 4/4, ~44s)
 * Distinct G -> Em -> C -> D signature bassline + backbeat chord stabs.
 */
export const STAND_BY_ME_GUITAR_ARRANGEMENT: SongArrangement = (() => {
  const n: ArrangementNote[] = [];
  let t = 0.0;

  const addStandByMeCycle = (sec: string) => {
    // 2 bars G + signature bass walk down G -> F# -> E
    n.push(gNote('G', 2, 6, 3, t, 0.55, sec, 2, 'G', 'pluck', 0.88));
    addStrum(n, 'G', t + 0.6, 0.4, sec, [3, 2, 1], 'strum', 0.78);
    n.push(gNote('G', 2, 6, 3, t + 1.15, 0.4, sec, 2, 'G', 'pluck', 0.84));
    addStrum(n, 'G', t + 1.65, 0.45, sec, [3, 2, 1], 'strum', 0.78);
    n.push(gNote('F#', 2, 6, 2, t + 2.3, 0.45, sec, 1, 'G', 'pluck', 0.85));
    // 2 bars Em
    n.push(gNote('E', 2, 6, 0, t + 2.85, 0.55, sec, 0, 'Em', 'pluck', 0.88));
    addStrum(n, 'Em', t + 3.45, 0.4, sec, [3, 2, 1], 'strum', 0.78);
    n.push(gNote('E', 2, 6, 0, t + 4.0, 0.45, sec, 0, 'Em', 'pluck', 0.84));
    n.push(gNote('G', 2, 6, 3, t + 4.6, 0.4, sec, 2, 'Em', 'pluck', 0.82));
    // 1 bar C -> 1 bar D
    n.push(gNote('C', 3, 5, 3, t + 5.15, 0.55, sec, 3, 'C', 'pluck', 0.88));
    addStrum(n, 'C', t + 5.75, 0.45, sec, [4, 3, 2, 1], 'strum', 0.8);
    n.push(gNote('D', 3, 4, 0, t + 6.4, 0.55, sec, 0, 'D', 'pluck', 0.88));
    addStrum(n, 'D', t + 7.0, 0.45, sec, [4, 3, 2, 1], 'strum', 0.8);
    // 2 bars G resolution
    n.push(gNote('G', 2, 6, 3, t + 7.65, 0.55, sec, 2, 'G', 'pluck', 0.88));
    addStrum(n, 'G', t + 8.25, 0.55, sec, [4, 3, 2, 1], 'strum', 0.82);
    t += 9.2;
  };

  const secRanges: Array<{ name: string; startTimeSec: number; endTimeSec: number; chords: string[]; description: string }> = [];
  for (const secName of ['Intro', 'Verse', 'Chorus', 'Bridge'] as const) {
    const startSec = t;
    addStandByMeCycle(secName);
    secRanges.push({
      name: secName,
      startTimeSec: startSec,
      endTimeSec: t,
      chords: ['G', 'Em', 'C', 'D'],
      description: `${secName} syncopated bassline and chord groove.`,
    });
  }
  const outroStart = t;
  addStrum(n, 'G', t + 0.15, 2.4, 'Outro', undefined, 'strum', 0.9);
  t += 2.8;
  secRanges.push({ name: 'Outro', startTimeSec: outroStart, endTimeSec: t, chords: ['G'], description: 'Final tonic G resolution.' });

  return {
    instrument_slug: 'guitar',
    instrument: 'guitar',
    difficulty: 'Beginner',
    tempo_bpm: 72,
    time_signature: '4/4',
    musical_key: 'G Major',
    tuning: ['E', 'B', 'G', 'D', 'A', 'E'],
    chords: ['G', 'Em', 'C', 'D'],
    strumming_pattern: 'Bass Ostinato + Syncopated Pocket Strum',
    playback_source: 'arrangement_synth',
    is_playable: true,
    sections: makeSections(n, secRanges),
    notes: n,
  };
})();

/**
 * 4. ODE TO JOY (Beethoven, Key: D Major, 92 BPM, 4/4, ~38s full 16-bar theme A-A'-B-A')
 */
export const ODE_TO_JOY_GUITAR_ARRANGEMENT: SongArrangement = (() => {
  const n: ArrangementNote[] = [];
  // Intro (0.0 -> 2.4s): D major bass + open triad cue
  n.push(
    gNote('D', 3, 4, 0, 0.0, 0.9, 'Intro', 0, 'D', 'pluck'),
    gNote('A', 3, 3, 2, 0.8, 0.7, 'Intro', 2, 'D', 'pluck'),
    gNote('D', 4, 2, 3, 1.5, 0.8, 'Intro', 3, 'D', 'pluck')
  );

  // Melody sequence helper (step = 0.55s per quarter beat)
  type OdeStep = [string, number, number, number, number, string, string];
  const pushPhrase = (seq: OdeStep[], startSec: number, secName: string): number => {
    let cur = startSec;
    for (const [p, oct, s, f, beats, chord, art] of seq) {
      const dur = beats * 0.52;
      n.push(gNote(p, oct, s, f, cur, dur * 0.9, secName, f, chord, art));
      cur += dur;
    }
    return cur;
  };

  const PHRASE_A1: OdeStep[] = [
    ['F#', 4, 1, 2, 1, 'D', 'pluck'], ['F#', 4, 1, 2, 1, 'D', 'pluck'],
    ['G', 4, 1, 3, 1, 'G', 'pluck'], ['A', 4, 1, 5, 1, 'D', 'slide'],
    ['A', 4, 1, 5, 1, 'D', 'pluck'], ['G', 4, 1, 3, 1, 'A', 'pluck'],
    ['F#', 4, 1, 2, 1, 'D', 'pluck'], ['E', 4, 1, 0, 1, 'A', 'pluck'],
    ['D', 4, 2, 3, 1, 'D', 'pluck'], ['D', 4, 2, 3, 1, 'D', 'pluck'],
    ['E', 4, 1, 0, 1, 'A', 'pluck'], ['F#', 4, 1, 2, 1, 'D', 'pluck'],
    ['F#', 4, 1, 2, 1.5, 'D', 'pluck'], ['E', 4, 1, 0, 0.5, 'A', 'pluck'], ['E', 4, 1, 0, 2, 'A', 'strum'],
  ];

  const PHRASE_A2: OdeStep[] = [
    ['F#', 4, 1, 2, 1, 'D', 'pluck'], ['F#', 4, 1, 2, 1, 'D', 'pluck'],
    ['G', 4, 1, 3, 1, 'G', 'pluck'], ['A', 4, 1, 5, 1, 'D', 'slide'],
    ['A', 4, 1, 5, 1, 'D', 'pluck'], ['G', 4, 1, 3, 1, 'A', 'pluck'],
    ['F#', 4, 1, 2, 1, 'D', 'pluck'], ['E', 4, 1, 0, 1, 'A', 'pluck'],
    ['D', 4, 2, 3, 1, 'D', 'pluck'], ['D', 4, 2, 3, 1, 'D', 'pluck'],
    ['E', 4, 1, 0, 1, 'A', 'pluck'], ['F#', 4, 1, 2, 1, 'D', 'pluck'],
    ['E', 4, 1, 0, 1.5, 'A', 'pluck'], ['D', 4, 2, 3, 0.5, 'D', 'pluck'], ['D', 4, 2, 3, 2, 'D', 'strum'],
  ];

  const PHRASE_B: OdeStep[] = [
    ['E', 4, 1, 0, 1, 'A', 'pluck'], ['E', 4, 1, 0, 1, 'A', 'pluck'],
    ['F#', 4, 1, 2, 1, 'D', 'pluck'], ['D', 4, 2, 3, 1, 'D', 'pluck'],
    ['E', 4, 1, 0, 1, 'A', 'pluck'], ['F#', 4, 1, 2, 0.5, 'D', 'hammer_on'], ['G', 4, 1, 3, 0.5, 'G', 'pluck'],
    ['F#', 4, 1, 2, 1, 'D', 'pluck'], ['D', 4, 2, 3, 1, 'D', 'pluck'],
    ['E', 4, 1, 0, 1, 'A', 'pluck'], ['F#', 4, 1, 2, 0.5, 'D', 'hammer_on'], ['G', 4, 1, 3, 0.5, 'G', 'pluck'],
    ['F#', 4, 1, 2, 1, 'D', 'pluck'], ['E', 4, 1, 0, 1, 'A', 'pluck'],
    ['D', 4, 2, 3, 1, 'D', 'pluck'], ['E', 4, 1, 0, 1, 'A', 'pluck'], ['A', 3, 3, 2, 2, 'A', 'pluck'],
  ];

  const vStart = 2.5;
  const cStart = pushPhrase(PHRASE_A1, vStart, 'Verse');
  const bStart = pushPhrase(PHRASE_A2, cStart, 'Chorus');
  const repriseStart = pushPhrase(PHRASE_B, bStart, 'Bridge');
  const outroStart = pushPhrase(PHRASE_A2, repriseStart, 'Outro');
  addStrum(n, 'D', outroStart + 0.1, 2.0, 'Outro', undefined, 'strum', 0.9);
  const totalEnd = outroStart + 2.2;

  const secDefs = [
    { name: 'Intro', startTimeSec: 0, endTimeSec: vStart, chords: ['D'], description: 'D major tonic opening.' },
    { name: 'Verse', startTimeSec: vStart, endTimeSec: cStart, chords: ['D', 'G', 'A'], description: 'First Joy theme statement.' },
    { name: 'Chorus', startTimeSec: cStart, endTimeSec: bStart, chords: ['D', 'A'], description: 'Full tonic resolution statement.' },
    { name: 'Bridge', startTimeSec: bStart, endTimeSec: repriseStart, chords: ['A', 'D', 'G'], description: 'Contrasting middle episode.' },
    { name: 'Outro', startTimeSec: repriseStart, endTimeSec: totalEnd, chords: ['D', 'A'], description: 'Final reprise and D chord.' },
  ];

  return {
    instrument_slug: 'guitar',
    instrument: 'guitar',
    difficulty: 'Beginner',
    tempo_bpm: 92,
    time_signature: '4/4',
    musical_key: 'D Major',
    tuning: ['E', 'B', 'G', 'D', 'A', 'E'],
    chords: ['D', 'G', 'A'],
    strumming_pattern: 'Alternate Pick Melody + Bass Roots',
    playback_source: 'arrangement_synth',
    is_playable: true,
    sections: makeSections(n, secDefs),
    notes: n,
  };
})();

/**
 * 5. TWINKLE TWINKLE LITTLE STAR (Key: C Major, 92 BPM, 4/4, ~33s complete A-B-A)
 */
export const TWINKLE_GUITAR_ARRANGEMENT: SongArrangement = (() => {
  const n: ArrangementNote[] = [];
  n.push(
    gNote('C', 3, 5, 3, 0.0, 0.7, 'Intro', 3, 'C', 'pluck'),
    gNote('E', 3, 4, 2, 0.7, 0.7, 'Intro', 2, 'C', 'pluck'),
    gNote('G', 3, 3, 0, 1.4, 0.9, 'Intro', 0, 'C', 'pluck')
  );

  type Step = [string, number, number, number, number, string];
  const push = (seq: Step[], t0: number, sec: string): number => {
    let cur = t0;
    for (const [p, oct, s, f, beats, chord] of seq) {
      const dur = beats * 0.56;
      n.push(gNote(p, oct, s, f, cur, dur * 0.9, sec, f, chord, 'pluck'));
      cur += dur;
    }
    return cur;
  };

  const A_PART: Step[] = [
    ['C', 4, 2, 1, 1, 'C'], ['C', 4, 2, 1, 1, 'C'],
    ['G', 4, 1, 3, 1, 'G'], ['G', 4, 1, 3, 1, 'G'],
    ['A', 4, 1, 5, 1, 'F'], ['A', 4, 1, 5, 1, 'F'],
    ['G', 4, 1, 3, 2, 'C'],
    ['F', 4, 1, 1, 1, 'F'], ['F', 4, 1, 1, 1, 'F'],
    ['E', 4, 1, 0, 1, 'C'], ['E', 4, 1, 0, 1, 'C'],
    ['D', 4, 2, 3, 1, 'G'], ['D', 4, 2, 3, 1, 'G'],
    ['C', 4, 2, 1, 2, 'C'],
  ];

  const B_PART: Step[] = [
    ['G', 4, 1, 3, 1, 'G'], ['G', 4, 1, 3, 1, 'G'],
    ['F', 4, 1, 1, 1, 'F'], ['F', 4, 1, 1, 1, 'F'],
    ['E', 4, 1, 0, 1, 'C'], ['E', 4, 1, 0, 1, 'C'],
    ['D', 4, 2, 3, 2, 'G'],
    ['G', 4, 1, 3, 1, 'G'], ['G', 4, 1, 3, 1, 'G'],
    ['F', 4, 1, 1, 1, 'F'], ['F', 4, 1, 1, 1, 'F'],
    ['E', 4, 1, 0, 1, 'C'], ['E', 4, 1, 0, 1, 'C'],
    ['D', 4, 2, 3, 2, 'G'],
  ];

  const vStart = 2.5;
  const bStart = push(A_PART, vStart, 'Verse');
  const oStart = push(B_PART, bStart, 'Bridge');
  const oEnd = push(A_PART, oStart, 'Outro');
  addStrum(n, 'C', oEnd + 0.1, 2.0, 'Outro', undefined, 'strum', 0.88);
  const totalEnd = oEnd + 2.2;

  const secDefs = [
    { name: 'Intro', startTimeSec: 0, endTimeSec: vStart, chords: ['C'], description: 'C major triad introduction.' },
    { name: 'Verse', startTimeSec: vStart, endTimeSec: bStart, chords: ['C', 'F', 'G'], description: 'Opening A melody.' },
    { name: 'Bridge', startTimeSec: bStart, endTimeSec: oStart, chords: ['G', 'F', 'C'], description: 'Up above the world so high section.' },
    { name: 'Outro', startTimeSec: oStart, endTimeSec: totalEnd, chords: ['C', 'F', 'G'], description: 'Final A reprise and C chord.' },
  ];

  return {
    instrument_slug: 'guitar',
    instrument: 'guitar',
    difficulty: 'Beginner',
    tempo_bpm: 92,
    time_signature: '4/4',
    musical_key: 'C Major',
    tuning: ['E', 'B', 'G', 'D', 'A', 'E'],
    chords: ['C', 'F', 'G'],
    strumming_pattern: 'Fingerpicked Open / 1st Position',
    playback_source: 'arrangement_synth',
    is_playable: true,
    sections: makeSections(n, secDefs),
    notes: n,
  };
})();

/**
 * 6. RIVER FLOWS IN YOU (Easy Guitar Fingerstyle, Key: A Major, 76 BPM, ~32s)
 */
export const RIVER_FLOWS_GUITAR_ARRANGEMENT: SongArrangement = (() => {
  const n: ArrangementNote[] = [];
  let t = 0.0;

  // Signature motif A-G#-A-G#-A-E-A-D repeated with bass roots
  const addMotif = (sec: string, withHighRun: boolean) => {
    n.push(
      gNote('A', 3, 3, 2, t, 0.5, sec, 2, 'F#m', 'pluck'),
      gNote('G#', 3, 3, 1, t + 0.5, 0.5, sec, 1, 'F#m', 'pluck'),
      gNote('A', 3, 3, 2, t + 1.0, 0.5, sec, 2, 'F#m', 'pluck'),
      gNote('G#', 3, 3, 1, t + 1.5, 0.5, sec, 1, 'F#m', 'pluck'),
      gNote('A', 3, 3, 2, t + 2.0, 0.5, sec, 2, 'D', 'hammer_on'),
      gNote('E', 3, 4, 2, t + 2.5, 0.5, sec, 2, 'D', 'pluck'),
      gNote('A', 3, 3, 2, t + 3.0, 0.5, sec, 2, 'A', 'pluck'),
      gNote('D', 3, 4, 0, t + 3.5, 0.9, sec, 0, 'D', 'pluck')
    );
    t += 4.5;
    if (withHighRun) {
      n.push(
        gNote('A', 4, 1, 5, t, 0.4, sec, 1, 'A', 'slide'),
        gNote('B', 4, 1, 7, t + 0.4, 0.4, sec, 3, 'A', 'pluck'),
        gNote('C#', 5, 1, 9, t + 0.8, 0.45, sec, 4, 'F#m', 'pluck'),
        gNote('D', 5, 1, 10, t + 1.25, 0.45, sec, 4, 'D', 'slide'),
        gNote('E', 5, 1, 12, t + 1.7, 0.85, sec, 4, 'E', 'pluck'),
        gNote('C#', 5, 1, 9, t + 2.6, 0.5, sec, 4, 'F#m', 'pluck'),
        gNote('B', 4, 1, 7, t + 3.1, 0.5, sec, 2, 'E', 'pluck'),
        gNote('A', 4, 1, 5, t + 3.6, 1.0, sec, 1, 'A', 'pluck')
      );
      t += 4.7;
    }
  };

  const s1 = t; addMotif('Intro', false);
  const s2 = t; addMotif('Verse', true);
  const s3 = t; addMotif('Chorus', true);
  const s4 = t; addMotif('Bridge', false);
  const s5 = t;
  n.push(
    gNote('A', 4, 1, 5, t, 0.45, 'Outro', 1, 'A', 'pluck'),
    gNote('E', 4, 1, 0, t + 0.45, 0.45, 'Outro', 0, 'A', 'pluck'),
    gNote('C#', 4, 2, 2, t + 0.9, 0.6, 'Outro', 2, 'A', 'pluck'),
    gNote('A', 2, 5, 0, t + 1.5, 2.2, 'Outro', 0, 'A', 'strum'),
    gNote('E', 3, 4, 2, t + 1.5, 2.2, 'Outro', 2, 'A', 'strum'),
    gNote('A', 3, 3, 2, t + 1.5, 2.2, 'Outro', 3, 'A', 'strum')
  );
  t += 3.8;

  const secDefs = [
    { name: 'Intro', startTimeSec: s1, endTimeSec: s2, chords: ['F#m', 'D'], description: 'Upper-register A-G# motif.' },
    { name: 'Verse', startTimeSec: s2, endTimeSec: s3, chords: ['A', 'F#m', 'D', 'E'], description: 'Lyrical A major ascent.' },
    { name: 'Chorus', startTimeSec: s3, endTimeSec: s4, chords: ['F#m', 'D', 'E', 'A'], description: '12th-fret melodic cascade.' },
    { name: 'Bridge', startTimeSec: s4, endTimeSec: s5, chords: ['F#m', 'E'], description: 'Quiet return motif.' },
    { name: 'Outro', startTimeSec: s5, endTimeSec: t, chords: ['A'], description: 'Warm A major resolution.' },
  ];

  return {
    instrument_slug: 'guitar',
    instrument: 'guitar',
    difficulty: 'Intermediate',
    tempo_bpm: 76,
    time_signature: '4/4',
    musical_key: 'A Major',
    tuning: ['E', 'B', 'G', 'D', 'A', 'E'],
    chords: ['F#m', 'D', 'A', 'E'],
    strumming_pattern: 'Fingerstyle Melody + Bass',
    playback_source: 'arrangement_synth',
    is_playable: true,
    sections: makeSections(n, secDefs),
    notes: n,
  };
})();

/**
 * 7. SMOKE ON THE WATER (Deep Purple, G Minor, 112 BPM, ~32s)
 * Authentic two-string D+G fourth dyads (0-3-5, 0-3-6-5, 0-3-5-3-0).
 */
export const SMOKE_ON_THE_WATER_GUITAR_ARRANGEMENT: SongArrangement = (() => {
  const n: ArrangementNote[] = [];
  let t = 0.0;

  const pushDyad = (fret: number, dur: number, sec: string) => {
    const dNames = ['D', 'D#', 'E', 'F', 'F#', 'G', 'G#'];
    const gNames = ['G', 'G#', 'A', 'A#', 'B', 'C', 'C#'];
    const dPitch = dNames[fret];
    const gPitch = gNames[fret];
    const dOct = 3;
    const gOct = fret >= 5 ? 4 : 3;
    n.push(gNote(dPitch, dOct, 4, fret, t, dur * 0.9, sec, Math.min(4, fret), 'Gm', 'strum', 0.88));
    n.push(gNote(gPitch, gOct, 3, fret, t, dur * 0.9, sec, Math.min(4, fret), 'Gm', 'strum', 0.88));
    t += dur;
  };

  const addFullRiff = (sec: string) => {
    // 0 - 3 - 5
    pushDyad(0, 0.5, sec); pushDyad(3, 0.5, sec); pushDyad(5, 0.8, sec);
    // 0 - 3 - 6 - 5
    pushDyad(0, 0.5, sec); pushDyad(3, 0.5, sec); pushDyad(6, 0.35, sec); pushDyad(5, 0.85, sec);
    // 0 - 3 - 5 - 3 - 0
    pushDyad(0, 0.5, sec); pushDyad(3, 0.5, sec); pushDyad(5, 0.8, sec); pushDyad(3, 0.5, sec); pushDyad(0, 1.1, sec);
  };

  const s1 = t; addFullRiff('Intro');
  const s2 = t; addFullRiff('Verse');
  const s3 = t; addFullRiff('Chorus');
  const s4 = t;
  pushDyad(0, 0.5, 'Outro'); pushDyad(3, 0.5, 'Outro'); pushDyad(5, 0.8, 'Outro');
  pushDyad(3, 0.5, 'Outro'); pushDyad(0, 2.0, 'Outro');

  const secDefs = [
    { name: 'Intro', startTimeSec: s1, endTimeSec: s2, chords: ['Gm', 'Bb', 'C'], description: 'Iconic 0-3-5 fourth-dyad main riff.' },
    { name: 'Verse', startTimeSec: s2, endTimeSec: s3, chords: ['Gm', 'F'], description: 'Verse groove repetition.' },
    { name: 'Chorus', startTimeSec: s3, endTimeSec: s4, chords: ['Gm', 'Bb', 'Db', 'C'], description: 'Full riff chorus drive.' },
    { name: 'Outro', startTimeSec: s4, endTimeSec: t, chords: ['Gm'], description: 'Resolved open D+G cadence.' },
  ];

  return {
    instrument_slug: 'guitar',
    instrument: 'guitar',
    difficulty: 'Beginner',
    tempo_bpm: 112,
    time_signature: '4/4',
    musical_key: 'G Minor',
    tuning: ['E', 'B', 'G', 'D', 'A', 'E'],
    chords: ['Gm', 'Bb', 'C'],
    strumming_pattern: 'Two-String Dyad Pluck (Strings 4 & 3)',
    playback_source: 'arrangement_synth',
    is_playable: true,
    sections: makeSections(n, secDefs),
    notes: n,
  };
})();

/**
 * 8. NOTHING ELSE MATTERS - INTRO ARPEGGIO (Metallica, Key: Em, 70 BPM, 6/8, ~35s)
 */
export const NOTHING_ELSE_MATTERS_GUITAR_ARRANGEMENT: SongArrangement = (() => {
  const n: ArrangementNote[] = [];
  let t = 0.0;
  const s1 = t;
  addEmArp(n, t, 0.42, 'Intro'); t += 2.6;
  addEmArp(n, t, 0.42, 'Intro'); t += 2.6;
  addEmArp(n, t, 0.42, 'Intro'); t += 2.6;

  // Theme with high-E fret 7 (B4) / fret 8 (C5) melody variation
  const s2 = t;
  n.push(
    gNote('E', 2, 6, 0, t, 2.1, 'Verse', 0, 'Em', 'pluck'),
    gNote('G', 3, 3, 0, t + 0.42, 0.5, 'Verse', 0, 'Em', 'pluck'),
    gNote('B', 3, 2, 0, t + 0.84, 0.5, 'Verse', 0, 'Em', 'pluck'),
    gNote('B', 4, 1, 7, t + 1.26, 0.65, 'Verse', 1, 'Em', 'pluck'),
    gNote('C', 5, 1, 8, t + 1.72, 0.55, 'Verse', 2, 'Am', 'hammer_on'),
    gNote('B', 4, 1, 7, t + 2.15, 0.7, 'Verse', 1, 'Em', 'pluck'),
    gNote('E', 4, 1, 0, t + 2.75, 0.8, 'Verse', 0, 'Em', 'pluck'),
    gNote('A', 2, 5, 0, t + 3.6, 1.8, 'Verse', 0, 'Am', 'pluck'),
    gNote('E', 4, 1, 0, t + 4.05, 0.55, 'Verse', 0, 'Am', 'pluck'),
    gNote('F#', 4, 1, 2, t + 4.65, 0.55, 'Verse', 1, 'D', 'pluck'),
    gNote('G', 4, 1, 3, t + 5.25, 0.9, 'Verse', 2, 'C', 'pluck')
  );
  t += 6.4;

  const s3 = t;
  addAmArp(n, t, 0.44, 'Chorus'); t += 2.8;
  n.push(
    gNote('C', 3, 5, 3, t, 1.4, 'Chorus', 3, 'C', 'pluck'),
    gNote('G', 3, 3, 0, t + 0.44, 0.5, 'Chorus', 0, 'C', 'pluck'),
    gNote('C', 4, 2, 1, t + 0.88, 0.55, 'Chorus', 1, 'C', 'pluck'),
    gNote('D', 3, 4, 0, t + 1.6, 1.4, 'Chorus', 0, 'D', 'pluck'),
    gNote('A', 3, 3, 2, t + 2.05, 0.55, 'Chorus', 2, 'D', 'pluck'),
    gNote('F#', 4, 1, 2, t + 2.55, 0.9, 'Chorus', 1, 'D', 'pluck')
  );
  t += 3.6;

  const s4 = t;
  addEmArp(n, t, 0.46, 'Outro'); t += 2.8;
  addStrum(n, 'Em', t, 2.4, 'Outro', undefined, 'strum', 0.88);
  t += 2.6;

  const secDefs = [
    { name: 'Intro', startTimeSec: s1, endTimeSec: s2, chords: ['Em'], description: 'Open 6/8 E minor fingerpicking ostinato.' },
    { name: 'Verse', startTimeSec: s2, endTimeSec: s3, chords: ['Em', 'Am', 'C', 'D'], description: '7th & 8th fret high-E harmonic melody.' },
    { name: 'Chorus', startTimeSec: s3, endTimeSec: s4, chords: ['Am', 'C', 'D'], description: 'Arpeggiated C-D-Am transition.' },
    { name: 'Outro', startTimeSec: s4, endTimeSec: t, chords: ['Em'], description: 'Final E minor resolved cadence.' },
  ];

  return {
    instrument_slug: 'guitar',
    instrument: 'guitar',
    difficulty: 'Beginner',
    tempo_bpm: 70,
    time_signature: '6/8',
    musical_key: 'E Minor',
    tuning: ['E', 'B', 'G', 'D', 'A', 'E'],
    chords: ['Em', 'Am', 'C', 'D'],
    strumming_pattern: '6/8 Open Arpeggio (P - i - m - a - m - i)',
    playback_source: 'arrangement_synth',
    is_playable: true,
    sections: makeSections(n, secDefs),
    notes: n,
  };
})();

export const VERIFIED_GUITAR_ARRANGEMENTS_BY_SLUG: Record<string, SongArrangement> = {
  song_tum_hi_ho: TUM_HI_HO_GUITAR_ARRANGEMENT,
  song_knockin: KNOCKIN_GUITAR_ARRANGEMENT,
  song_stand_by_me: STAND_BY_ME_GUITAR_ARRANGEMENT,
  'kb-song-2': ODE_TO_JOY_GUITAR_ARRANGEMENT,
  song_twinkle_star: TWINKLE_GUITAR_ARRANGEMENT,
  song_river_flows: RIVER_FLOWS_GUITAR_ARRANGEMENT,
  'gtr-song-1': SMOKE_ON_THE_WATER_GUITAR_ARRANGEMENT,
  'gtr-song-2': NOTHING_ELSE_MATTERS_GUITAR_ARRANGEMENT,
};

export function getArrangementDurationSeconds(arr: SongArrangement | undefined): number | null {
  if (!arr || !arr.notes || arr.notes.length === 0) return null;
  const maxEnd = arr.notes.reduce(
    (max, note) => Math.max(max, note.startTimeSec + note.durationSec),
    0
  );
  return Math.max(1, Math.ceil(maxEnd + 0.5));
}

export const EXTRA_GUITAR_FALLBACK_RECORDS: SongRecord[] = [
  {
    id: 'gtr-song-1',
    slug: 'gtr-song-1',
    title: 'Smoke on the Water (0-3-5 Riff)',
    artist: 'Deep Purple / Ritchie Blackmore',
    instrument: 'guitar',
    instrumentLabel: 'Guitar',
    difficulty: 'Beginner',
    category: 'Rock',
    mood: 'Energetic',
    bpm: 112,
    timeSignature: '4/4',
    musicalKey: 'G Minor',
    featured: false,
    description: 'Iconic rock fourth-dyad riff across D (4th) and G (3rd) strings in full multi-section arrangement.',
    hasLicensedRecording: false,
    isPlayable: true,
    availableInstruments: ['guitar'],
    durationSeconds: getArrangementDurationSeconds(SMOKE_ON_THE_WATER_GUITAR_ARRANGEMENT) || 32,
    audioUrl: null,
    artworkUrl: null,
    gradient: getSongGradient('gtr-song-1', 'guitar'),
    emoji: '🎸',
    stars: 2,
    isFavorite: false,
    arrangements: { guitar: SMOKE_ON_THE_WATER_GUITAR_ARRANGEMENT },
  },
  {
    id: 'gtr-song-2',
    slug: 'gtr-song-2',
    title: 'Nothing Else Matters (Intro Arpeggio)',
    artist: 'Metallica / James Hetfield',
    instrument: 'guitar',
    instrumentLabel: 'Guitar',
    difficulty: 'Beginner',
    category: 'Rock Ballad',
    mood: 'Melodic',
    bpm: 70,
    timeSignature: '6/8',
    musicalKey: 'E Minor',
    featured: false,
    description: '6/8 open-string arpeggio and 7th/8th fret melody sequence in E minor.',
    hasLicensedRecording: false,
    isPlayable: true,
    availableInstruments: ['guitar'],
    durationSeconds: getArrangementDurationSeconds(NOTHING_ELSE_MATTERS_GUITAR_ARRANGEMENT) || 38,
    audioUrl: null,
    artworkUrl: null,
    gradient: getSongGradient('gtr-song-2', 'guitar'),
    emoji: '🎸',
    stars: 2,
    isFavorite: false,
    arrangements: { guitar: NOTHING_ELSE_MATTERS_GUITAR_ARRANGEMENT },
  },
];
