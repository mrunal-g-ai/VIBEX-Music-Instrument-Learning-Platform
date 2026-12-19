/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { InstrumentType } from '../../types/vibex';
import {
  ArrangementNote,
  SongArrangement,
  SongRecord,
  SongSectionData,
} from '../../types/songs';
import { TUM_HI_HO_GUITAR_ARRANGEMENT } from './guitarSongArrangements';
import { BANSURI_CATALOG_SONGS } from './bansuriSongCatalog';
import { PIANO_CATALOG_SONGS, TUM_HI_HO_VERSION_1_PARTIAL } from './pianoSongCatalog';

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
  articulation: string = 'pluck'
): ArrangementNote {
  const midi = toMidi(pitch, octave);
  return {
    pitch: `${pitch}${octave}`,
    noteName: pitch,
    octave,
    midi,
    freq: toFreq(midi),
    stringNumber,
    fret,
    finger,
    startTimeSec,
    durationSec,
    section,
    chord: chord || null,
    articulation,
    velocity: 0.85,
  };
}

function pNote(
  pitch: string,
  octave: number,
  startTimeSec: number,
  durationSec: number,
  section: string,
  hand: 'RH' | 'LH',
  finger: number,
  chord?: string
): ArrangementNote {
  const midi = toMidi(pitch, octave);
  return {
    pitch: `${pitch}${octave}`,
    noteName: pitch,
    octave,
    midi,
    freq: toFreq(midi),
    startTimeSec,
    durationSec,
    section,
    hand,
    finger,
    chord: chord || null,
    articulation: 'sustain',
    velocity: 0.84,
  };
}

function vNote(
  pitch: string,
  octave: number,
  stringName: 'G3' | 'D4' | 'A4' | 'E5',
  finger: number,
  bowDirection: 'down' | 'up',
  startTimeSec: number,
  durationSec: number,
  section: string,
  articulation: string = 'detache'
): ArrangementNote {
  const midi = toMidi(pitch, octave);
  return {
    pitch: `${pitch}${octave}`,
    noteName: pitch,
    octave,
    midi,
    freq: toFreq(midi),
    stringName,
    finger,
    bowDirection,
    startTimeSec,
    durationSec,
    section,
    articulation,
    velocity: 0.82,
  };
}

const SWARA_HOLES: Record<string, number[]> = {
  Sa: [1, 1, 1, 0, 0, 0],
  Re: [1, 1, 0, 0, 0, 0],
  Ga: [1, 0, 0, 0, 0, 0],
  Ma: [0.5, 0, 0, 0, 0, 0],
  'Ma#': [0, 0, 0, 0, 0, 0],
  Pa: [1, 1, 1, 1, 1, 1],
  Dha: [1, 1, 1, 1, 1, 0],
  Ni: [1, 1, 1, 1, 0, 0],
  "Sa'": [1, 1, 1, 0, 0, 0],
};

function bNote(
  pitch: string,
  octave: number,
  swara: string,
  holesKey: string,
  startTimeSec: number,
  durationSec: number,
  section: string,
  breathIntensity: 'soft' | 'medium' | 'strong' = 'medium',
  articulation: string = 'straight'
): ArrangementNote {
  const midi = toMidi(pitch, octave);
  return {
    pitch: `${pitch}${octave}`,
    noteName: pitch,
    octave,
    midi,
    freq: toFreq(midi),
    swara,
    holes: SWARA_HOLES[holesKey] || [1, 1, 1, 0, 0, 0],
    breathIntensity,
    startTimeSec,
    durationSec,
    section,
    articulation,
    velocity: 0.82,
  };
}

function makeSections(
  notes: ArrangementNote[],
  defs: Array<{ name: string; startTimeSec: number; endTimeSec: number; chords: string[]; description: string }>
): SongSectionData[] {
  return defs.map((d, idx) => ({
    order: idx + 1,
    name: d.name,
    startTimeSec: d.startTimeSec,
    endTimeSec: d.endTimeSec,
    chords: d.chords,
    description: d.description,
    noteCount: notes.filter((n) => n.section === d.name).length,
  }));
}

const TUM_HI_HO_SEC_DEFS = [
  { name: 'Intro', startTimeSec: 0, endTimeSec: 5.8, chords: ['Em', 'Am'], description: 'Gentle acoustic arpeggiated opening phrase.' },
  { name: 'Verse', startTimeSec: 5.8, endTimeSec: 12.6, chords: ['C', 'G', 'D'], description: 'Lyrical verse melody synced across strings.' },
  { name: 'Chorus', startTimeSec: 12.6, endTimeSec: 18.8, chords: ['Em', 'D', 'G', 'C'], description: 'Soaring upper-register emotional hook.' },
  { name: 'Bridge', startTimeSec: 18.8, endTimeSec: 22.9, chords: ['Am', 'D'], description: 'Ascending phrasing into climax.' },
  { name: 'Outro', startTimeSec: 22.9, endTimeSec: 26.2, chords: ['Em'], description: 'Warm tonic cadence.' },
];

const TUM_GUITAR: ArrangementNote[] = [
  gNote('E', 2, 6, 0, 0.0, 1.0, 'Intro', 0, 'Em', 'pluck'),
  gNote('B', 3, 2, 0, 0.5, 0.8, 'Intro', 0, 'Em', 'pluck'),
  gNote('G', 3, 3, 0, 1.0, 0.9, 'Intro', 0, 'Em', 'pluck'),
  gNote('E', 4, 1, 0, 1.6, 1.1, 'Intro', 0, 'Em', 'pluck'),
  gNote('A', 2, 5, 0, 2.8, 1.0, 'Intro', 0, 'Am', 'pluck'),
  gNote('E', 3, 4, 2, 3.3, 0.8, 'Intro', 2, 'Am', 'pluck'),
  gNote('C', 4, 2, 1, 3.8, 1.1, 'Intro', 1, 'Am', 'pluck'),
  gNote('E', 4, 1, 0, 4.4, 1.2, 'Intro', 0, 'Am', 'pluck'),
  gNote('C', 3, 5, 3, 6.0, 0.9, 'Verse', 3, 'C', 'pluck'),
  gNote('D', 4, 2, 3, 6.2, 0.9, 'Verse', 4, 'G', 'pluck'),
  gNote('G', 2, 6, 3, 6.5, 1.6, 'Verse', 2, 'G', 'pluck'),
  gNote('G', 3, 3, 0, 6.6, 1.5, 'Verse', 0, 'G', 'pluck'),
  gNote('D', 3, 4, 0, 8.2, 0.6, 'Verse', 0, 'D', 'pluck'),
  gNote('D', 3, 4, 0, 8.9, 0.7, 'Verse', 0, 'D', 'pluck'),
  gNote('D', 4, 2, 3, 9.7, 1.0, 'Verse', 4, 'D', 'pluck'),
  gNote('A', 3, 3, 2, 10.2, 0.9, 'Verse', 2, 'D', 'pluck'),
  gNote('C', 3, 5, 3, 11.1, 0.6, 'Verse', 3, 'C', 'pluck'),
  gNote('C', 3, 5, 3, 11.7, 0.8, 'Verse', 3, 'C', 'slide'),
  gNote('G', 3, 3, 0, 12.8, 0.8, 'Chorus', 0, 'Em', 'strum'),
  gNote('E', 4, 1, 0, 13.3, 0.8, 'Chorus', 0, 'Em', 'pluck'),
  gNote('F#', 4, 1, 2, 14.0, 0.7, 'Chorus', 2, 'D', 'pluck'),
  gNote('G', 4, 1, 3, 14.7, 1.2, 'Chorus', 3, 'G', 'pluck'),
  gNote('F#', 4, 1, 2, 16.0, 0.7, 'Chorus', 2, 'D', 'pluck'),
  gNote('E', 4, 1, 0, 16.7, 0.8, 'Chorus', 0, 'C', 'pluck'),
  gNote('D', 4, 2, 3, 17.5, 1.2, 'Chorus', 4, 'Bm', 'pluck'),
  gNote('A', 3, 3, 2, 19.0, 0.9, 'Bridge', 2, 'Am', 'pluck'),
  gNote('B', 3, 2, 0, 19.8, 0.8, 'Bridge', 0, 'Am', 'pluck'),
  gNote('C', 4, 2, 1, 20.6, 0.9, 'Bridge', 1, 'Am', 'hammer_on'),
  gNote('D', 4, 2, 3, 21.5, 1.3, 'Bridge', 4, 'D', 'slide'),
  gNote('E', 2, 6, 0, 23.0, 1.8, 'Outro', 0, 'Em', 'strum'),
  gNote('B', 3, 2, 0, 23.2, 1.6, 'Outro', 0, 'Em', 'pluck'),
  gNote('G', 3, 3, 0, 23.5, 1.6, 'Outro', 0, 'Em', 'pluck'),
  gNote('E', 4, 1, 0, 24.0, 2.0, 'Outro', 0, 'Em', 'pluck'),
];

const TUM_PIANO: ArrangementNote[] = [
  pNote('E', 3, 0.0, 1.4, 'Intro', 'LH', 5, 'Em'),
  pNote('B', 3, 0.4, 1.0, 'Intro', 'LH', 2, 'Em'),
  pNote('E', 4, 0.8, 1.2, 'Intro', 'RH', 1, 'Em'),
  pNote('G', 4, 1.4, 1.2, 'Intro', 'RH', 3, 'Em'),
  pNote('A', 3, 2.8, 1.4, 'Intro', 'LH', 5, 'Am'),
  pNote('C', 4, 3.2, 1.0, 'Intro', 'LH', 3, 'Am'),
  pNote('E', 4, 3.6, 1.1, 'Intro', 'RH', 1, 'Am'),
  pNote('A', 4, 4.3, 1.3, 'Intro', 'RH', 4, 'Am'),
  pNote('E', 3, 6.0, 1.8, 'Verse', 'LH', 5, 'Em'),
  pNote('B', 4, 6.1, 0.8, 'Verse', 'RH', 3, 'Em'),
  pNote('A', 4, 6.9, 0.7, 'Verse', 'RH', 2, 'Em'),
  pNote('G', 4, 7.6, 1.1, 'Verse', 'RH', 1, 'Em'),
  pNote('D', 3, 8.8, 1.6, 'Verse', 'LH', 5, 'D'),
  pNote('A', 4, 8.9, 0.8, 'Verse', 'RH', 3, 'D'),
  pNote('G', 4, 9.7, 0.8, 'Verse', 'RH', 2, 'D'),
  pNote('F#', 4, 10.5, 1.2, 'Verse', 'RH', 2, 'D'),
  pNote('C', 3, 12.8, 1.8, 'Chorus', 'LH', 5, 'C'),
  pNote('E', 5, 12.9, 0.8, 'Chorus', 'RH', 4, 'C'),
  pNote('F#', 5, 13.7, 0.8, 'Chorus', 'RH', 5, 'D'),
  pNote('G', 5, 14.5, 1.3, 'Chorus', 'RH', 5, 'G'),
  pNote('F#', 5, 15.9, 0.8, 'Chorus', 'RH', 4, 'D'),
  pNote('E', 5, 16.7, 0.9, 'Chorus', 'RH', 3, 'Em'),
  pNote('D', 5, 17.6, 1.2, 'Chorus', 'RH', 2, 'Bm'),
  pNote('A', 4, 19.0, 0.9, 'Bridge', 'RH', 2, 'Am'),
  pNote('B', 4, 19.9, 0.9, 'Bridge', 'RH', 3, 'Am'),
  pNote('C', 5, 20.8, 0.9, 'Bridge', 'RH', 4, 'Am'),
  pNote('D', 5, 21.7, 1.2, 'Bridge', 'RH', 5, 'D'),
  pNote('E', 3, 23.0, 2.5, 'Outro', 'LH', 5, 'Em'),
  pNote('B', 4, 23.2, 2.2, 'Outro', 'RH', 3, 'Em'),
  pNote('E', 5, 23.6, 2.2, 'Outro', 'RH', 5, 'Em'),
];

const TUM_VIOLIN: ArrangementNote[] = [
  vNote('E', 4, 'D4', 1, 'down', 0.0, 1.4, 'Intro', 'legato'),
  vNote('G', 4, 'D4', 3, 'up', 1.5, 1.2, 'Intro', 'vibrato'),
  vNote('A', 4, 'A4', 0, 'down', 2.8, 1.4, 'Intro', 'legato'),
  vNote('B', 4, 'A4', 1, 'up', 4.3, 1.3, 'Intro', 'vibrato'),
  vNote('B', 4, 'A4', 1, 'down', 6.0, 1.1, 'Verse', 'legato'),
  vNote('A', 4, 'A4', 0, 'up', 7.2, 0.9, 'Verse', 'detache'),
  vNote('G', 4, 'D4', 3, 'down', 8.2, 1.2, 'Verse', 'legato'),
  vNote('F#', 4, 'D4', 2, 'up', 9.6, 1.3, 'Verse', 'vibrato'),
  vNote('E', 5, 'E5', 0, 'down', 12.8, 1.0, 'Chorus', 'vibrato'),
  vNote('F#', 5, 'E5', 1, 'up', 13.9, 0.9, 'Chorus', 'legato'),
  vNote('G', 5, 'E5', 2, 'down', 14.9, 1.5, 'Chorus', 'vibrato'),
  vNote('F#', 5, 'E5', 1, 'up', 16.5, 0.9, 'Chorus', 'detache'),
  vNote('E', 5, 'E5', 0, 'down', 17.5, 1.3, 'Chorus', 'legato'),
  vNote('A', 4, 'A4', 0, 'down', 19.0, 1.1, 'Bridge', 'legato'),
  vNote('B', 4, 'A4', 1, 'up', 20.2, 1.1, 'Bridge', 'legato'),
  vNote('C', 5, 'A4', 2, 'down', 21.4, 1.3, 'Bridge', 'vibrato'),
  vNote('E', 5, 'E5', 0, 'down', 23.0, 2.6, 'Outro', 'vibrato'),
];

const TUM_BANSURI: ArrangementNote[] = [
  bNote('E', 4, 'Ga', 'Ga', 0.0, 1.3, 'Intro', 'soft', 'meend'),
  bNote('G', 4, 'Pa', 'Pa', 1.4, 1.3, 'Intro', 'medium', 'straight'),
  bNote('A', 4, 'Dha', 'Dha', 2.8, 1.4, 'Intro', 'medium', 'meend'),
  bNote('B', 4, 'Ni', 'Ni', 4.3, 1.3, 'Intro', 'soft', 'straight'),
  bNote('B', 4, 'Ni', 'Ni', 6.0, 1.1, 'Verse', 'medium', 'straight'),
  bNote('A', 4, 'Dha', 'Dha', 7.2, 0.9, 'Verse', 'medium', 'meend'),
  bNote('G', 4, 'Pa', 'Pa', 8.2, 1.2, 'Verse', 'soft', 'straight'),
  bNote('F#', 4, 'Ma#', 'Ma#', 9.6, 1.3, 'Verse', 'medium', 'straight'),
  bNote('E', 5, "Ga'", 'Ga', 12.8, 1.0, 'Chorus', 'strong', 'meend'),
  bNote('F#', 5, "Ma#'", 'Ma#', 13.9, 0.9, 'Chorus', 'strong', 'straight'),
  bNote('G', 5, "Pa'", 'Pa', 14.9, 1.5, 'Chorus', 'strong', 'meend'),
  bNote('F#', 5, "Ma#'", 'Ma#', 16.5, 0.9, 'Chorus', 'medium', 'straight'),
  bNote('E', 5, "Ga'", 'Ga', 17.5, 1.3, 'Chorus', 'medium', 'meend'),
  bNote('A', 4, 'Dha', 'Dha', 19.0, 1.1, 'Bridge', 'soft', 'straight'),
  bNote('B', 4, 'Ni', 'Ni', 20.2, 1.1, 'Bridge', 'medium', 'straight'),
  bNote('C', 5, "Sa'", "Sa'", 21.4, 1.3, 'Bridge', 'medium', 'meend'),
  bNote('E', 5, "Ga'", 'Ga', 23.0, 2.5, 'Outro', 'soft', 'meend'),
];

export const FALLBACK_SONG_RECORDS: SongRecord[] = [
  {
    id: 'song_tum_hi_ho',
    slug: 'song_tum_hi_ho',
    title: 'Tum Hi Ho',
    artist: 'Arijit Singh',
    instrument: 'guitar',
    instrumentLabel: 'Guitar',
    difficulty: 'Intermediate',
    category: 'Popular',
    mood: 'Romantic',
    bpm: 78,
    timeSignature: '4/4',
    musicalKey: 'Em',
    featured: true,
    description:
      'Soulful acoustic ballad in E minor with expressive arpeggiated Intro, lyrical Verse, soaring Chorus, Bridge, and Outro across all 4 instruments.',
    hasLicensedRecording: false,
    isPlayable: true,
    availableInstruments: ['guitar', 'keyboard', 'violin', 'bansuri'],
    durationSeconds: 262,
    audioUrl: null,
    artworkUrl: null,
    gradient: 'linear-gradient(135deg, #F4607B 0%, #594EAD 100%)',
    emoji: '🌅',
    stars: 3,
    isFavorite: false,
    requiredSwaras: ['Ga', 'Ma#', 'Pa', 'Dha', 'Ni', "Sa'", "Ga'"],
    taal: '4/4 (Slow Keherwa)',
    suggestedLessonMilestone: 20,
    fingeringInstructions:
      'Use smooth meend slides into Dha and Ni, lifting all fingers cleanly for Tivra Ma#.',
    authorizedNotationUrl: 'https://flutesangam.com/notations/tum-hi-ho-flute-notes',
    authorizedNotationLabel: 'FluteSangam Sargam Reference',
    notationStatus: 'verified',
    notationWarning:
      'Version 1 contains only the supplied partial vocal phrase ("Khud Ko Jo Yun De Diya Hai..."); the full Version 1 & Version 2 notation text/image was not provided.',
    pianoVersions: [
      {
        id: 'v1',
        label: 'Version 1 (Supplied Partial)',
        arrangement: TUM_HI_HO_VERSION_1_PARTIAL,
      },
      {
        id: 'v2',
        label: 'Version 2 (Full E-Minor)',
        arrangement: {
          instrument_slug: 'keyboard',
          instrument: 'piano',
          difficulty: 'Intermediate',
          tempo_bpm: 78,
          time_signature: '4/4',
          musical_key: 'Em',
          tuning: ['Grand Piano E Minor'],
          chords: ['Em', 'Am', 'D', 'C', 'G'],
          strumming_pattern: 'Broken Arpeggio LH + Lyrical RH',
          playback_source: 'arrangement_synth',
          is_playable: true,
          versionId: 'v2',
          versionLabel: 'Version 2 (Full E-Minor)',
          sections: makeSections(TUM_PIANO, TUM_HI_HO_SEC_DEFS),
          notes: TUM_PIANO,
        },
      },
    ],
    arrangements: {
      guitar: TUM_HI_HO_GUITAR_ARRANGEMENT,
      keyboard: {
        instrument_slug: 'keyboard',
        instrument: 'piano',
        difficulty: 'Intermediate',
        tempo_bpm: 78,
        time_signature: '4/4',
        musical_key: 'Em',
        tuning: ['Grand Piano E Minor'],
        chords: ['Em', 'Am', 'D', 'C', 'G'],
        strumming_pattern: 'Broken Arpeggio LH + Lyrical RH',
        playback_source: 'arrangement_synth',
        is_playable: true,
        versionId: 'v2',
        versionLabel: 'Version 2 (Full E-Minor)',
        sections: makeSections(TUM_PIANO, TUM_HI_HO_SEC_DEFS),
        notes: TUM_PIANO,
      },
      violin: {
        instrument_slug: 'violin',
        instrument: 'violin',
        difficulty: 'Intermediate',
        tempo_bpm: 78,
        time_signature: '4/4',
        musical_key: 'Em',
        tuning: ['G3', 'D4', 'A4', 'E5'],
        chords: ['Em', 'Am', 'D', 'G'],
        strumming_pattern: 'Sustained Legato Vibrato',
        playback_source: 'arrangement_synth',
        is_playable: true,
        sections: makeSections(TUM_VIOLIN, TUM_HI_HO_SEC_DEFS),
        notes: TUM_VIOLIN,
      },
      bansuri: {
        instrument_slug: 'bansuri',
        instrument: 'bansuri',
        difficulty: 'Intermediate',
        tempo_bpm: 78,
        time_signature: '4/4',
        musical_key: 'Em / Kalyan Blend',
        tuning: ['Sa=C4 (Bansuri)'],
        chords: ['Ga', 'Pa', 'Dha', 'Ni'],
        strumming_pattern: 'Meend & Kan Swara Legato',
        playback_source: 'arrangement_synth',
        is_playable: true,
        sections: makeSections(TUM_BANSURI, TUM_HI_HO_SEC_DEFS),
        notes: TUM_BANSURI,
      },
    },
  },
  ...BANSURI_CATALOG_SONGS,
  ...PIANO_CATALOG_SONGS,
];

/**
 * Generates an authentic instrument-specific fallback arrangement if backend detail wasn't loaded yet,
 * deriving notes strictly from real pitched note sequences rather than empty shells.
 */
export function buildArrangementFromSimpleNotes(
  instrument: InstrumentType,
  notes: Array<{ name: string; freq: number; durationMs: number }>,
  tempoBpm: number = 90
): SongArrangement {
  const mapped: ArrangementNote[] = [];
  let cursor = 0;
  notes.forEach((n, idx) => {
    const durSec = Math.max(0.35, (n.durationMs || 450) / 1000);
    const midi = Math.round(69 + 12 * Math.log2(Math.max(55, n.freq) / 440));
    const octave = Math.floor(midi / 12) - 1;
    const section = idx < 2 ? 'Intro' : idx < Math.ceil(notes.length * 0.6) ? 'Verse' : 'Chorus';
    const noteName = n.name.replace(/[0-9']/g, '') || 'C';
    if (instrument === 'guitar') {
      const stringNum = midi >= 64 ? 1 : midi >= 59 ? 2 : midi >= 55 ? 3 : 4;
      const openMidis: Record<number, number> = { 1: 64, 2: 59, 3: 55, 4: 50, 5: 45, 6: 40 };
      const fret = Math.max(0, Math.min(12, midi - openMidis[stringNum]));
      mapped.push({
        pitch: `${noteName}${octave}`,
        noteName,
        octave,
        midi,
        freq: n.freq,
        stringNumber: stringNum,
        fret,
        finger: Math.min(4, fret),
        startTimeSec: Number(cursor.toFixed(3)),
        durationSec: durSec,
        section,
        articulation: 'pluck',
        velocity: 0.84,
      });
    } else if (instrument === 'violin') {
      const strName: 'G3' | 'D4' | 'A4' | 'E5' =
        midi >= 76 ? 'E5' : midi >= 69 ? 'A4' : midi >= 62 ? 'D4' : 'G3';
      const baseMidi = strName === 'E5' ? 76 : strName === 'A4' ? 69 : strName === 'D4' ? 62 : 55;
      const finger = Math.max(0, Math.min(4, Math.round((midi - baseMidi) / 2)));
      mapped.push({
        pitch: `${noteName}${octave}`,
        noteName,
        octave,
        midi,
        freq: n.freq,
        stringName: strName,
        finger,
        bowDirection: idx % 2 === 0 ? 'down' : 'up',
        startTimeSec: Number(cursor.toFixed(3)),
        durationSec: durSec,
        section,
        articulation: 'detache',
        velocity: 0.82,
      });
    } else if (instrument === 'bansuri') {
      const swaraMap = ['Sa', 'Re', 'Re', 'Ga', 'Ga', 'Ma', 'Ma#', 'Pa', 'Dha', 'Dha', 'Ni', 'Ni'];
      const swara = swaraMap[((midi % 12) + 12) % 12] || 'Sa';
      mapped.push({
        pitch: `${noteName}${octave}`,
        noteName,
        octave,
        midi,
        freq: n.freq,
        swara,
        holes: SWARA_HOLES[swara] || [1, 1, 1, 0, 0, 0],
        breathIntensity: 'medium',
        startTimeSec: Number(cursor.toFixed(3)),
        durationSec: durSec,
        section,
        articulation: 'straight',
        velocity: 0.82,
      });
    } else {
      mapped.push({
        pitch: `${noteName}${octave}`,
        noteName,
        octave,
        midi,
        freq: n.freq,
        hand: midi < 57 ? 'LH' : 'RH',
        finger: ((idx % 5) + 1),
        startTimeSec: Number(cursor.toFixed(3)),
        durationSec: durSec,
        section,
        articulation: 'sustain',
        velocity: 0.84,
      });
    }
    cursor += durSec + 0.08;
  });

  const secNames = Array.from(new Set(mapped.map((m) => m.section)));
  const sections: SongSectionData[] = secNames.map((name, idx) => {
    const sNotes = mapped.filter((m) => m.section === name);
    return {
      order: idx + 1,
      name,
      startTimeSec: sNotes[0]?.startTimeSec ?? 0,
      endTimeSec: Math.max(...sNotes.map((s) => s.startTimeSec + s.durationSec), 1),
      chords: [],
      noteCount: sNotes.length,
    };
  });

  return {
    instrument_slug: instrument,
    instrument: instrument === 'keyboard' ? 'piano' : instrument,
    difficulty: 'Beginner',
    tempo_bpm: tempoBpm,
    time_signature: '4/4',
    musical_key: 'C Major',
    tuning: instrument === 'guitar' ? ['E', 'B', 'G', 'D', 'A', 'E'] : [],
    chords: [],
    playback_source: 'arrangement_synth',
    is_playable: mapped.length > 0,
    sections,
    notes: mapped,
  };
}
