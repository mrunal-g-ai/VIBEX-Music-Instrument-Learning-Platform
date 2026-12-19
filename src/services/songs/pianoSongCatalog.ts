/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Structured Piano Song Catalog built directly from user-supplied notation.
 * Preserves exact note sequences, sharps, octave numbers, rests, chords, and lyrics.
 */

import {
  ArrangementNote,
  SongArrangement,
  SongRecord,
  SongSectionData,
} from '../../types/songs';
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

function toMidi(noteName: string, octave: number): number {
  return (octave + 1) * 12 + (NOTE_INDEX[noteName] ?? 0);
}

function toFreq(midi: number): number {
  return Number((440 * Math.pow(2, (midi - 69) / 12)).toFixed(2));
}

interface RawPianoEvent {
  token: string; // e.g. 'C4', 'F#4', 'A#4', 'REST'
  beats?: number;
  hand?: 'RH' | 'LH';
  finger?: number;
  chord?: string;
  chordTones?: string[]; // Simultaneous LH chord tones aligned at same startTimeSec
  lyric?: string;
}

interface RawPianoSection {
  name: string;
  description?: string;
  chords?: string[];
  phrases: Array<{
    lyric?: string;
    chord?: string;
    chordTones?: string[];
    notes: Array<string | RawPianoEvent>;
  }>;
}

function parsePitchToken(token: string): { noteName: string; octave: number; midi: number; freq: number } {
  const m = token.trim().match(/^([A-G](?:#|b)?)(\d)$/);
  if (!m) {
    const midi = 60;
    return { noteName: 'C', octave: 4, midi, freq: toFreq(midi) };
  }
  const [, noteName, octStr] = m;
  const octave = Number(octStr);
  const midi = toMidi(noteName, octave);
  return { noteName, octave, midi, freq: toFreq(midi) };
}

function buildStructuredPianoArrangement(params: {
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  tempoBpm: number;
  timeSignature: string;
  musicalKey: string;
  chords: string[];
  sectionsInput: RawPianoSection[];
  versionId?: string;
  versionLabel?: string;
  notationSource?: string;
  sargamLines?: string[];
}): SongArrangement {
  const beatSec = 60 / Math.max(40, params.tempoBpm);
  const notes: ArrangementNote[] = [];
  const sections: SongSectionData[] = [];
  let cursor = 0;

  params.sectionsInput.forEach((sec, secIdx) => {
    const secStart = Number(cursor.toFixed(3));
    const secChords = new Set<string>(sec.chords || []);
    let secNoteCount = 0;

    sec.phrases.forEach((phrase) => {
      const phraseStart = cursor;
      if (phrase.chord) secChords.add(phrase.chord);

      // Optional Left-Hand sustained chord on beat 1 of phrase
      if (phrase.chordTones && phrase.chordTones.length > 0) {
        const phraseBeats = phrase.notes.reduce((sum, item) => {
          const b = typeof item === 'string' ? 1 : item.beats ?? 1;
          return sum + b;
        }, 0);
        const chordDur = Number(Math.max(1.2, phraseBeats * beatSec * 0.92).toFixed(3));
        phrase.chordTones.forEach((tone, tIdx) => {
          const parsed = parsePitchToken(tone);
          notes.push({
            pitch: `${parsed.noteName}${parsed.octave}`,
            noteName: parsed.noteName,
            octave: parsed.octave,
            midi: parsed.midi,
            freq: parsed.freq,
            startTimeSec: Number(phraseStart.toFixed(3)),
            durationSec: chordDur,
            section: sec.name,
            hand: 'LH',
            finger: tIdx === 0 ? 5 : tIdx === 1 ? 3 : 1,
            chord: phrase.chord || null,
            lyric: phrase.lyric,
            velocity: 0.68,
          });
          secNoteCount += 1;
        });
      }

      phrase.notes.forEach((item) => {
        const ev: RawPianoEvent = typeof item === 'string' ? { token: item } : item;
        const beats = ev.beats ?? 1;
        const durSec = Number(Math.max(0.22, beats * beatSec).toFixed(3));

        if (ev.token === 'REST' || ev.token === '–') {
          cursor += durSec;
          return;
        }

        const parsed = parsePitchToken(ev.token);
        notes.push({
          pitch: `${parsed.noteName}${parsed.octave}`,
          noteName: parsed.noteName,
          octave: parsed.octave,
          midi: parsed.midi,
          freq: parsed.freq,
          startTimeSec: Number(cursor.toFixed(3)),
          durationSec: Number((durSec * 0.92).toFixed(3)),
          section: sec.name,
          hand: ev.hand ?? 'RH',
          finger: ev.finger,
          chord: ev.chord || phrase.chord || null,
          lyric: ev.lyric ?? phrase.lyric,
          velocity: 0.85,
        });
        secNoteCount += 1;
        cursor += durSec;
      });
    });

    sections.push({
      order: secIdx + 1,
      name: sec.name,
      startTimeSec: secStart,
      endTimeSec: Number(cursor.toFixed(3)),
      chords: Array.from(secChords),
      description: sec.description,
      noteCount: secNoteCount,
    });
  });

  notes.sort((a, b) => a.startTimeSec - b.startTimeSec || a.midi - b.midi);

  return {
    instrument_slug: 'keyboard',
    instrument: 'piano',
    difficulty: params.difficulty,
    tempo_bpm: params.tempoBpm,
    time_signature: params.timeSignature,
    musical_key: params.musicalKey,
    tuning: ['Acoustic Grand Piano'],
    chords: params.chords,
    playback_source: 'arrangement_synth',
    is_playable: notes.length > 0,
    versionId: params.versionId,
    versionLabel: params.versionLabel,
    notation_source: params.notationSource,
    sargamLines: params.sargamLines,
    sections,
    notes,
  };
}

function tokens(line: string, defaultLastBeats = 1): Array<string | RawPianoEvent> {
  const raw = line
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  const out: Array<string | RawPianoEvent> = [];
  for (let i = 0; i < raw.length; i++) {
    const tok = raw[i];
    if (tok === '-' || tok === '–' || tok === '—') {
      if (out.length > 0) {
        const prev = out[out.length - 1];
        if (typeof prev === 'string') {
          out[out.length - 1] = { token: prev, beats: 2 };
        } else {
          prev.beats = (prev.beats ?? 1) + 1;
        }
      } else {
        out.push({ token: 'REST', beats: 1 });
      }
      continue;
    }
    if (i === raw.length - 1 && defaultLastBeats !== 1) {
      out.push({ token: tok, beats: defaultLastBeats });
    } else {
      out.push(tok);
    }
  }
  return out;
}

function makePianoSongRecord(params: {
  id: string;
  title: string;
  artist: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  category: string;
  mood: string;
  bpm: number;
  timeSignature: string;
  musicalKey: string;
  description: string;
  emoji: string;
  arrangement: SongArrangement;
  featured?: boolean;
  notationWarning?: string;
  pianoVersions?: Array<{ id: string; label: string; arrangement: SongArrangement }>;
}): SongRecord {
  const lastEnd = params.arrangement.notes.reduce(
    (m, n) => Math.max(m, n.startTimeSec + n.durationSec),
    0
  );
  return {
    id: params.id,
    slug: params.id,
    title: params.title,
    artist: params.artist,
    instrument: 'keyboard',
    instrumentLabel: 'Piano',
    difficulty: params.difficulty,
    category: params.category,
    mood: params.mood,
    bpm: params.bpm,
    timeSignature: params.timeSignature,
    musicalKey: params.musicalKey,
    featured: Boolean(params.featured),
    description: params.description,
    hasLicensedRecording: false,
    isPlayable: true,
    availableInstruments: ['keyboard'],
    durationSeconds: Math.max(8, Math.ceil(lastEnd)),
    audioUrl: null,
    artworkUrl: null,
    gradient: getSongGradient(params.id, 'keyboard'),
    emoji: params.emoji,
    stars: params.difficulty === 'Beginner' ? 1 : params.difficulty === 'Intermediate' ? 2 : 3,
    isFavorite: false,
    notationStatus: 'verified',
    notationWarning: params.notationWarning,
    pianoVersions: params.pianoVersions,
    arrangements: { keyboard: params.arrangement },
  };
}

// 1. Twinkle Twinkle Little Star
const TWINKLE_ARRANGEMENT = buildStructuredPianoArrangement({
  difficulty: 'Beginner',
  tempoBpm: 92,
  timeSignature: '4/4',
  musicalKey: 'C Major',
  chords: ['C', 'F', 'G'],
  notationSource: 'Supplied C-Major Melody & Sargam',
  sargamLines: [
    'Sa Sa Pa Pa Dha Dha Pa',
    'Ma Ma Ga Ga Re Re Sa',
    'Pa Pa Ma Ma Ga Ga Re',
    'Pa Pa Ma Ma Ga Ga Re',
    'Sa Sa Pa Pa Dha Dha Pa',
    'Ma Ma Ga Ga Re Re Sa',
  ],
  sectionsInput: [
    {
      name: 'Verse 1',
      description: 'Opening theme in C Major',
      phrases: [
        { lyric: 'Twinkle Twinkle Little Star', notes: tokens('C4 C4 G4 G4 A4 A4 G4', 2) },
        { lyric: 'How I Wonder What You Are', notes: tokens('F4 F4 E4 E4 D4 D4 C4', 2) },
      ],
    },
    {
      name: 'Bridge',
      description: 'Middle phrase',
      phrases: [
        { lyric: 'Up Above The World So High', notes: tokens('G4 G4 F4 F4 E4 E4 D4', 2) },
        { lyric: 'Like A Diamond In The Sky', notes: tokens('G4 G4 F4 F4 E4 E4 C4', 2) },
      ],
    },
    {
      name: 'Reprise',
      description: 'Return to opening theme',
      phrases: [
        { lyric: 'Twinkle Twinkle Little Star', notes: tokens('C4 C4 G4 G4 A4 A4 G4', 2) },
        { lyric: 'How I Wonder What You Are', notes: tokens('F4 F4 E4 E4 D4 D4 C4', 2) },
      ],
    },
  ],
});

// 2. Happy Birthday (Right-Hand C Major starting on G3 below Middle C, with [Name] placeholder)
const HAPPY_BIRTHDAY_ARRANGEMENT = buildStructuredPianoArrangement({
  difficulty: 'Beginner',
  tempoBpm: 96,
  timeSignature: '3/4',
  musicalKey: 'C Major',
  chords: ['C', 'G', 'F'],
  notationSource: 'Supplied C-Major Right-Hand Melody (G3–G4)',
  sectionsInput: [
    {
      name: 'Lines 1–2',
      description: 'Start on G below Middle C (G3)',
      phrases: [
        { lyric: 'Happy birthday to you', notes: tokens('G3 G3 A3 G3 C4 B3', 2) },
        { lyric: 'Happy birthday to you', notes: tokens('G3 G3 A3 G3 D4 C4', 2) },
      ],
    },
    {
      name: 'Lines 3–4',
      description: 'Octave jump to G4 and walk down from F4',
      phrases: [
        { lyric: 'Happy birthday dear [Name]', notes: tokens('G3 G3 G4 E4 C4 B3 A3', 2) },
        { lyric: 'Happy birthday to you!', notes: tokens('F4 F4 E4 C4 D4 C4', 2) },
      ],
    },
  ],
});

// 3. Jingle Bells (Chorus)
const JINGLE_BELLS_ARRANGEMENT = buildStructuredPianoArrangement({
  difficulty: 'Beginner',
  tempoBpm: 108,
  timeSignature: '4/4',
  musicalKey: 'C Major',
  chords: ['C', 'F', 'G'],
  notationSource: 'Supplied Chorus Notation with Rests & Holds',
  sectionsInput: [
    {
      name: 'Chorus Pt 1',
      description: 'E E E – | E E E – | E G C D | E – – –',
      phrases: [
        { lyric: 'Jingle bells, jingle bells', notes: tokens('E4 E4 E4 – E4 E4 E4 –') },
        { lyric: 'Jingle all the way', notes: tokens('E4 G4 C4 D4 E4 – – –') },
      ],
    },
    {
      name: 'Chorus Pt 2',
      description: 'F F F F | F E E E | E D D E | D – G –',
      phrases: [
        { lyric: 'Oh what fun it is to ride', notes: tokens('F4 F4 F4 F4 F4 E4 E4 E4') },
        { lyric: 'In a one-horse open sleigh', notes: tokens('E4 D4 D4 E4 D4 – G4 –') },
      ],
    },
  ],
});

// 4. Sare Jahan Se Accha (E Major RH Melody + LH E, B, A Chords)
const SARE_JAHAN_ARRANGEMENT = buildStructuredPianoArrangement({
  difficulty: 'Intermediate',
  tempoBpm: 72,
  timeSignature: '4/4',
  musicalKey: 'E Major',
  chords: ['E', 'B', 'A'],
  notationSource: 'Supplied E-Major Melody & LH Chords',
  sectionsInput: [
    {
      name: 'Phrase 1 · Sare Jahan',
      description: 'E Major chord (E–G♯–B) in LH',
      phrases: [
        {
          lyric: 'Sare jahan se accha',
          chord: 'E',
          chordTones: ['E3', 'G#3', 'B3'],
          notes: tokens('G4 G4 F#4 E4 F#4 D#4 E4 E4'),
        },
      ],
    },
    {
      name: 'Phrase 2 · Hindostan',
      description: 'B Major chord (B–D♯–F♯) in LH',
      phrases: [
        {
          lyric: 'Hindostan hamara hamara',
          chord: 'B',
          chordTones: ['B3', 'D#4', 'F#4'],
          notes: tokens('B3 C#4 E4 F#4 G#4 A4 G#4 G#4 F#4 A4 G#4 F#4 E4'),
        },
      ],
    },
    {
      name: 'Phrase 3 · Hum Bulbulein',
      description: 'A Major chord (A–C♯–E) in LH',
      phrases: [
        {
          lyric: 'Hum bulbulein hain iski',
          chord: 'A',
          chordTones: ['A3', 'C#4', 'E4'],
          notes: tokens('G#4 A4 B4 B4 B4 G#4 A4 C#5 B4'),
        },
      ],
    },
    {
      name: 'Phrase 4 · Ye Gulsitan',
      description: 'E Major chord (E–G♯–B) in LH',
      phrases: [
        {
          lyric: 'Ye gulsitan hamara',
          chord: 'E',
          chordTones: ['E3', 'G#3', 'B3'],
          notes: tokens('G#4 A4 B4 A4 G4 F#4 E4 E4 E4 D#4 C#4 B3'),
        },
      ],
    },
  ],
});

// 5. Tum Hi Ho — Supplied Partial Version 1 (preserving exact supplied lines without inventing cut-off notes)
export const TUM_HI_HO_VERSION_1_PARTIAL = buildStructuredPianoArrangement({
  difficulty: 'Intermediate',
  tempoBpm: 76,
  timeSignature: '4/4',
  musicalKey: 'F Minor / G#',
  chords: ['Fm', 'Bbm', 'Eb', 'Ab'],
  versionId: 'v1',
  versionLabel: 'Version 1 (Supplied Partial)',
  notationSource: 'User-supplied Version 1 (partial — awaiting remaining lines)',
  sectionsInput: [
    {
      name: 'Verse Opening',
      phrases: [
        { lyric: 'Koi lamha mera na ho tere bina', notes: tokens('D#4 F4 F4 G4 G4 F4 G4 C#4 C#4 C4 C4 A#3 C4') },
        { lyric: 'Har saans pe naam tera', notes: tokens('C4 E4 E4 F4 F4 C4 C4 A#3 A#3 G#3 A#3 G#3') },
      ],
    },
    {
      name: 'Chorus Hook',
      phrases: [
        { lyric: 'Kyunki tum hi ho', notes: tokens('G#4 A#4 C5 G#4 A#4', 2) },
        { lyric: 'Ab tum hi ho', notes: tokens('G#4 A#4 C5 G#4 A#4', 2) },
        { lyric: 'Zindagi ab tum hi ho', notes: tokens('G4 A#4 G#4 G#4 F#4 D#4 F4', 2) },
        { lyric: 'Tere liye hi jiya main', notes: tokens('F4 F4 D#4 D#4 F4 F4 G4 G4 D#4 D#4 C4', 2) },
        { lyric: 'Khud ko jo yun de diya hai', notes: tokens('C4 C4 C#4 C#4 F4 F4', 2) },
      ],
    },
  ],
});

// 6. Kesariya
const KESARIYA_ARRANGEMENT = buildStructuredPianoArrangement({
  difficulty: 'Intermediate',
  tempoBpm: 94,
  timeSignature: '4/4',
  musicalKey: 'C Major',
  chords: ['C', 'G', 'F', 'Dm'],
  notationSource: 'Supplied Explicit-Octave Piano Notation',
  sectionsInput: [
    {
      name: 'Starting Music',
      phrases: [
        { lyric: 'Opening Motif', notes: tokens('E5 C5 E5 C5 E5 C5 G4 C5 D5 C5 D5 C5 G5 C5 D5') },
        { lyric: 'Motif Repeat', notes: tokens('E5 C5 E5 C5 E5 C5 G4 C5 D5 C5 D5 C5 G5', 2) },
      ],
    },
    {
      name: 'Vocal Verse 1',
      phrases: [
        { lyric: 'Mujhko itna bataaye koi', notes: tokens('G5 G5 E5 D5 E5 F5 E5 D5 C5 B4 C5 G4') },
        { lyric: 'Kaise tujhse dil na lagaye koi', notes: tokens('G4 A4 G5 G5 E5 – F5 E5 D5 C5 D5 E5 F5 E5 D5 C5 B4 C5 G4') },
        { lyric: 'Rabba ne tujhko banane mein', notes: tokens('C5 D5 E5 G5 F5 E5 D5 C5 E5') },
        { lyric: 'Kar di hai husan ki khali tijoriya', notes: tokens('G5 F5 E5 D5 C5 E5 G5 F5 E5 D5 C5 D5 B4') },
        { lyric: 'Kajal ki siyahi se likhi hai tune jaane', notes: tokens('C5 D5 E5 G5 F5 E5 D5 C5 E5 G5 F5 E5 D5 C5') },
        { lyric: 'Kitno ki love storiyan', notes: tokens('G4 A4 C5 C5 E5 E5 F5 E5 D5', 2) },
      ],
    },
    {
      name: 'Main Chorus',
      phrases: [
        { lyric: 'Kesariya tera ishq hai piya', notes: tokens('C5 E5 D5 E5 C5 B4 G5 G5 G5 A5 F5 E5 D5') },
        { lyric: 'Rang jaaun jo main haath lagaaun', notes: tokens('D5 D5 B4 B4 D5 D5 D5 B4 D5 E5 F5 E5 C5') },
        { lyric: 'Din beete saara teri fikr mein', notes: tokens('C5 E5 D5 E5 C5 B4 G5 G5 G5 A5 F5 E5 D5') },
        { lyric: 'Rain saari teri khair manaaun', notes: tokens('D5 D5 B4 B4 D5 D5 D5 B4 D5 E5 F5 E5 D5 C5 B4 D5') },
      ],
    },
    {
      name: 'Instrumental',
      phrases: [
        { lyric: '[Music Interlude]', notes: tokens('E5 C5 E5 C5 E5 C5 G4 C5 D5 C5 D5 C5 G5 C5 D5') },
      ],
    },
    {
      name: 'Vocal Verse 2',
      phrases: [
        { lyric: 'O... Patjhad ke mausam mein bhi', notes: tokens('E5 E5 E5 G5 C5 D5 D5 D5') },
        { lyric: 'Rangeen chanaro jaisi, jhanke sannato mein tu', notes: tokens('D5 D5 F5 E5 D5 E5 E5 E5 E5 E5 G5 C5 D5 D5 D5') },
        { lyric: 'Veena ke taaron jaisi', notes: tokens('D5 D5 F5 E5 D5 E5 E5 E5 E5 F5 E5 D5 E5 G5 E5 D5 C5 D5 C5 B4 A4') },
        { lyric: 'Sadiyo se bhi lambi ye mann ki amawase hai', notes: tokens('E5 E5 E5 G5 C5 D5 D5 D5 D5 D5 F5 E5 D5 E5 E5 E5') },
        { lyric: 'Aur tu phuljhadiyo wale tayoharo jaisi', notes: tokens('E5 E5 G5 C5 D5 D5 D5 D5 D5 F5 E5 D5 E5') },
        { lyric: 'Chanda bhi deewana hai tera jalti hai tujhse saari chakoriyan', notes: tokens('C5 D5 E5 G5 F5 E5 D5 C5 E5 G5 F5 E5 D5 C5 E5 G5 F5 E5 D5 C5 D5 B4') },
        { lyric: 'Kajal ki siyaahi se likhi hai tune jaane kitno ki love storiyan', notes: tokens('C5 D5 E5 E5 G5 F5 E5 D5 C5 E5 E5 G5 F5 E5 D5 C5 G4 A4 C5 C5 E5 E5 F5 E5 D5', 2) },
      ],
    },
    {
      name: 'Chorus Repeat & Outro',
      phrases: [
        { lyric: 'Kesariya tera ishq hai piya', notes: tokens('C5 E5 D5 E5 C5 B4 G5 G5 G5 A5 F5 E5 D5') },
        { lyric: 'Rang jaaun jo main haath lagaaun', notes: tokens('D5 D5 B4 B4 D5 D5 D5 B4 D5 E5 F5 E5 C5') },
        { lyric: 'Final [Music] & Slow Outro', notes: tokens('C5 E5 C5 E5 C5 E5 C5 G4 C5 D5 C5 D5 C5 G5 C5 D5 E5 E5 E5 E5 E5 F5 F5 F5 E5 D5 C5 B4 D5 E5', 2) },
      ],
    },
  ],
});

// 7. Channa Mereya
const CHANNA_MEREYA_ARRANGEMENT = buildStructuredPianoArrangement({
  difficulty: 'Intermediate',
  tempoBpm: 82,
  timeSignature: '4/4',
  musicalKey: 'A Minor',
  chords: ['Am', 'G', 'F', 'C'],
  notationSource: 'Supplied Explicit-Octave Piano Notation',
  sectionsInput: [
    {
      name: 'Starting Music',
      phrases: [
        { lyric: 'Accha chalta hoon duaaon mein yaad rakhna', notes: tokens('C5 D5 E5 E5 E5 E5 D5 C5 B4 C4 A4 A4 A4') },
        { lyric: 'Mere zikr ka zubaan pe swaad rakhna', notes: tokens('A4 B4 C5 C5 C5 C5 C5 B4 A4 G4 A4 G4 G4 G4') },
        { lyric: 'Opening Hook', notes: tokens('B4 C5 B4 C5 – C5 C5 – C5 D5 C5 D5 – D5 C5') },
      ],
    },
    {
      name: 'Vocal Verse 1',
      phrases: [
        { lyric: 'Accha chalta hoon duaaon mein yaad rakhna', notes: tokens('C5 D5 E5 E5 E5 E5 D5 C5 A4 B4 A4 A4 A4') },
        { lyric: 'Mere zikr ka zubaan pe swaad rakhna', notes: tokens('A4 B4 C5 C5 C5 C5 C5 B4 A4 G4 A4 G4 G4 G4') },
        { lyric: 'Dil ke sandookon mein mere acche kaam rakhna', notes: tokens('C5 D5 E5 E5 E5 G5 E5 D5 C5 A4 B4 A4 A4 A4') },
        { lyric: 'Chitthi taaron mein bhi mera tu salaam rakhna', notes: tokens('A4 B4 C5 C5 C5 C5 D5 C5 B4 A4 G4 A4 G4 G4 G4') },
        { lyric: 'Andhera tera maine le liya', notes: tokens('G4 A4 C5 D5 C5 D5 C5 A4 A4 C5 D5 E5 F5 G5 G5 G5') },
        { lyric: 'Mera ujla sitaara tere naam kiya', notes: tokens('F5 A5 G5 F5 E5 D5 D5 F5 E5 D5 C5 B4 C5', 2) },
      ],
    },
    {
      name: 'Main Chorus',
      phrases: [
        { lyric: 'Channa mereya mereya', notes: tokens('B4 B4 D5 C5 C5 B4 B4 D5 C5') },
        { lyric: 'Channa mereya mereya', notes: tokens('G4 G4 A4 A4 A4 C5 B4 A4 A4') },
        { lyric: 'Channa mereya mereya beliya, O piya...', notes: tokens('E4 E4 F4 F4 F4 F4 G4 A4 B4 A4 G4 G4 E5 D5 C5', 2) },
      ],
    },
    {
      name: 'Vocal Verse 2',
      phrases: [
        { lyric: 'Mehfil mein teri hum naa rahe jo', notes: tokens('E5 D5 D5 D5 D5 D5 C5 B4 A4 E5 D5 D5 D5 D5 D5 C5 B4 A4') },
        { lyric: 'Gham toh nahi hai', notes: tokens('B4 B4 C5 B4 A4 G4 G4 B4 C5 B4 A4 G4 G4 G4 – E5') },
        { lyric: 'Qisse humaare nazdeeqiyon ke kam toh nahi hai', notes: tokens('E5 D5 D5 D5 D5 C5 B4 A4 E5 D5 D5 D5 D5 C5 B4 A4 B4 B4 C5 B4 A4 G4 G4 B4 C5 B4 A4 G4 G4') },
      ],
    },
    {
      name: 'Chorus Repeat',
      phrases: [
        { lyric: 'Kitni dafaa subah ko meri tere aangan me baithe maine shaam kiya', notes: tokens('G4 A4 C5 D5 C5 D5 C5 A4 A4 C5 D5 E5 F5 G5 G5 G5 F5 A5 G5 F5 E5 D5 D5 F5 E5 D5 C5 B4 C5') },
        { lyric: 'Channa mereya mereya beliya, O piya...', notes: tokens('B4 B4 D5 C5 C5 B4 B4 D5 C5 G4 G4 A4 A4 A4 C5 B4 A4 A4 E4 E4 F4 F4 F4 F4 G4 A4 B4 A4 G4 G4 E5 D5 C5', 2) },
      ],
    },
  ],
});

// 8. Raataan Lambiyan
const RAATAAN_LAMBIYAN_ARRANGEMENT = buildStructuredPianoArrangement({
  difficulty: 'Intermediate',
  tempoBpm: 98,
  timeSignature: '4/4',
  musicalKey: 'G Minor',
  chords: ['Gm', 'F', 'Eb', 'Bb'],
  notationSource: 'Supplied Explicit-Octave Piano Notation',
  sectionsInput: [
    {
      name: 'Starting Music',
      phrases: [
        { lyric: 'Intro Motif', notes: tokens('A#4 C5 C5 A#4 A#4 C5 C5 A#4 A#4 C5 C5 A#4 A#4 C5 C5 A#4 A#4 A#4') },
      ],
    },
    {
      name: 'Vocal Verse 1',
      phrases: [
        { lyric: 'Teri meri gallan ho gayi mashhoor', notes: tokens('C5 D5 D5 C5 C5 D5 D5 C5 C5 D5 D5 C5 D5 C5 A#4') },
        { lyric: 'Kar na kabhi tu mujhe nazron se door', notes: tokens('A#4 C5 C5 A#4 A#4 C5 C5 A#4 A#4 C5 C5 A#4 C5 A#4 G4') },
        { lyric: 'Kithe chali ae tu kithe chali ae tu', notes: tokens('G4 A#4 A#4 C5 C5 D5 D5 G4 A#4 A#4 C5 C5 D5 D5') },
        { lyric: 'Kithe chali ae kithe chali ae', notes: tokens('G4 G4 G4 A#4 A#4 G4 G4 G4 A#4 A#4') },
      ],
    },
    {
      name: 'Main Chorus',
      phrases: [
        { lyric: 'Kaatun kaise raatan oh saawre', notes: tokens('D5 F5 F5 G5 F5 G5 F5 D#5 D5 C5 A#4 A#4 G4 A#4 D5 D5 C5') },
        { lyric: 'Jiya nahi jaata sun baawre', notes: tokens('D5 F5 F5 G5 F5 G5 F5 D#5 D5 C5 A#4 A#4 G4 A#4 D5 D5') },
        { lyric: 'Ke raatan lambiyan lambiyan re', notes: tokens('C5 A#4 A4 F4 G4 G4 G4 G4 A#4 G4 G4 G4 A#4 G4 G4') },
        { lyric: 'Kate tere sangeyan sangeyan re', notes: tokens('A#4 A4 D#4 F4 F4 F4 G4 F4 F4 F4 G4 F4 F4') },
      ],
    },
    {
      name: 'Instrumental',
      phrases: [
        { lyric: 'Hook Interlude', notes: tokens('A#4 C5 C5 A#4 A#4 C5 C5 A#4 A#4 A#4') },
      ],
    },
    {
      name: 'Vocal Verse 2',
      phrases: [
        { lyric: 'Cham cham cham ambran de taare kehnde ne sajna', notes: tokens('D5 D5 D5 D5 D5 D5 C5 D5 C5 A#4 A#4 A#4 C5 C5 F5 D#5 D5 C5') },
        { lyric: 'Tu hi chan mere is dil da mann le ve sajjna', notes: tokens('F5 D5 D5 D5 D5 C5 D5 C5 A#4 A#4 A#4 C5 C5 F5 D#5 D5 C5') },
        { lyric: 'Tere bina mera howe na guzara chhad ke na jawin mainu tu hi hai sahara', notes: tokens('F5 D5 F5 F5 F5 F5 F5 F5 F5 G5 D#5 F5 F5 F5 D5 D5 F5 F5 F5 F5 F5 A#5 F5 F5 G5 F5 D#5 D5 C5 D5 C5 A#4') },
      ],
    },
    {
      name: 'Chorus Repeat & Ending',
      phrases: [
        { lyric: 'Kaatun kaise raatan oh saawre / Jiya nahi jaata', notes: tokens('D5 F5 F5 G5 F5 G5 F5 D#5 D5 C5 A#4 A#4 G4 A#4 D5 D5 C5 D5 F5 F5 G5 F5 G5 F5 D#5 D5 C5 A#4 A#4 G4 A#4 D5 D5') },
        { lyric: 'Ke raatan lambiyan / Kate tere sangeyan', notes: tokens('C5 A#4 A4 F4 G4 G4 G4 G4 A#4 G4 G4 G4 A#4 G4 G4 A#4 A4 D#4 F4 F4 F4 G4 F4 F4 F4 G4 F4 F4', 2) },
      ],
    },
  ],
});

export const PIANO_CATALOG_SONGS: SongRecord[] = [
  makePianoSongRecord({
    id: 'song_twinkle_star',
    title: 'Twinkle Twinkle Little Star',
    artist: 'Traditional · C Major & Sargam',
    difficulty: 'Beginner',
    category: 'Kids & Classics',
    mood: 'Gentle',
    bpm: 92,
    timeSignature: '4/4',
    musicalKey: 'C Major',
    featured: true,
    emoji: '⭐',
    description: 'Classic beginner C-major melody with aligned lyrics and North Indian Sargam notation.',
    notationWarning: 'Line 4 preserves supplied C ending ("E E C"); standard C-major / sargam uses D ("Re").',
    arrangement: TWINKLE_ARRANGEMENT,
  }),
  makePianoSongRecord({
    id: 'song_happy_birthday',
    title: 'Happy Birthday',
    artist: 'Traditional · C Major',
    difficulty: 'Beginner',
    category: 'Celebration',
    mood: 'Joyful',
    bpm: 96,
    timeSignature: '3/4',
    musicalKey: 'C Major',
    featured: true,
    emoji: '🎂',
    description: 'Right-hand C-major melody starting on G below Middle C with custom [Name] lyric support.',
    arrangement: HAPPY_BIRTHDAY_ARRANGEMENT,
  }),
  makePianoSongRecord({
    id: 'song_jingle_bells',
    title: 'Jingle Bells',
    artist: 'James Lord Pierpont · Chorus',
    difficulty: 'Beginner',
    category: 'Holiday',
    mood: 'Cheerful',
    bpm: 108,
    timeSignature: '4/4',
    musicalKey: 'C Major',
    emoji: '🔔',
    description: 'Chorus melody with repeated notes, rest holds (–), and crisp 4/4 phrase timing.',
    arrangement: JINGLE_BELLS_ARRANGEMENT,
  }),
  makePianoSongRecord({
    id: 'song_sare_jahan',
    title: 'Sare Jahan Se Accha',
    artist: 'Allama Iqbal (1904 Public Domain)',
    difficulty: 'Intermediate',
    category: 'Patriotic · Level 2–3',
    mood: 'Inspiring',
    bpm: 72,
    timeSignature: '4/4',
    musicalKey: 'E Major',
    emoji: '🎹',
    description: 'E-major right-hand melody paired with sustained left-hand E, B, and A major chords.',
    notationWarning: 'Preserves supplied G natural on Lines 1 & 4; verify vs E-major G♯ if preferred.',
    arrangement: SARE_JAHAN_ARRANGEMENT,
  }),
  makePianoSongRecord({
    id: 'song_kesariya',
    title: 'Kesariya',
    artist: 'Arijit Singh · Pritam',
    difficulty: 'Intermediate',
    category: 'Bollywood',
    mood: 'Romantic',
    bpm: 94,
    timeSignature: '4/4',
    musicalKey: 'C Major',
    emoji: '🧡',
    description: 'Multi-section piano melody with explicit octaves across Intro, Verses, Chorus, and Outro.',
    arrangement: KESARIYA_ARRANGEMENT,
  }),
  makePianoSongRecord({
    id: 'song_channa_mereya',
    title: 'Channa Mereya',
    artist: 'Arijit Singh · Pritam',
    difficulty: 'Intermediate',
    category: 'Bollywood',
    mood: 'Emotional',
    bpm: 82,
    timeSignature: '4/4',
    musicalKey: 'A Minor',
    emoji: '🌙',
    description: 'Expressive multi-section melody arranged into Intro, Verses, and repeated Chorus phrases.',
    arrangement: CHANNA_MEREYA_ARRANGEMENT,
  }),
  makePianoSongRecord({
    id: 'song_raataan_lambiyan',
    title: 'Raataan Lambiyan',
    artist: 'Jubin Nautiyal & Asees Kaur',
    difficulty: 'Intermediate',
    category: 'Bollywood',
    mood: 'Warm',
    bpm: 98,
    timeSignature: '4/4',
    musicalKey: 'G Minor',
    emoji: '✨',
    description: 'Structured G-minor melody featuring B♭/E♭ black-key phrases across Intro, Verses, and Chorus.',
    arrangement: RAATAAN_LAMBIYAN_ARRANGEMENT,
  }),
];
