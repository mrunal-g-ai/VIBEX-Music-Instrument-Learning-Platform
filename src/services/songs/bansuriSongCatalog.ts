/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Bansuri Bay Song Library Catalog (Traditional Public-Domain Notation + Licensed References).
 * Preserves validated 6-hole North Indian Bansuri fingerings and half-hole Ma ([0.5, 0, 0, 0, 0, 0]).
 */

import { ArrangementNote, SongRecord, SongSectionData } from '../../types/songs';
import { getSongGradient } from '../../components/songs/songUiHelpers';

const BANSURI_HOLES_TABLE: Record<string, { pitch: string; noteName: string; octave: number; midi: number; freq: number; holes: number[] }> = {
  Sa: { pitch: 'C4', noteName: 'C', octave: 4, midi: 60, freq: 261.63, holes: [1, 1, 1, 0, 0, 0] },
  'Re♭': { pitch: 'Db4', noteName: 'Db', octave: 4, midi: 61, freq: 277.18, holes: [1, 1, 0.5, 0, 0, 0] },
  Re: { pitch: 'D4', noteName: 'D', octave: 4, midi: 62, freq: 293.66, holes: [1, 1, 0, 0, 0, 0] },
  'Ga♭': { pitch: 'Eb4', noteName: 'Eb', octave: 4, midi: 63, freq: 311.13, holes: [1, 0.5, 0, 0, 0, 0] },
  Ga: { pitch: 'E4', noteName: 'E', octave: 4, midi: 64, freq: 329.63, holes: [1, 0, 0, 0, 0, 0] },
  Ma: { pitch: 'F4', noteName: 'F', octave: 4, midi: 65, freq: 349.23, holes: [0.5, 0, 0, 0, 0, 0] },
  'Ma#': { pitch: 'F#4', noteName: 'F#', octave: 4, midi: 66, freq: 369.99, holes: [0, 0, 0, 0, 0, 0] },
  Pa: { pitch: 'G4', noteName: 'G', octave: 4, midi: 67, freq: 392.0, holes: [1, 1, 1, 1, 1, 1] },
  'Dha♭': { pitch: 'Ab4', noteName: 'Ab', octave: 4, midi: 68, freq: 415.3, holes: [1, 1, 1, 1, 1, 0.5] },
  Dha: { pitch: 'A4', noteName: 'A', octave: 4, midi: 69, freq: 440.0, holes: [1, 1, 1, 1, 1, 0] },
  'Ni♭': { pitch: 'Bb4', noteName: 'Bb', octave: 4, midi: 70, freq: 466.16, holes: [1, 1, 1, 1, 0.5, 0] },
  Ni: { pitch: 'B4', noteName: 'B', octave: 4, midi: 71, freq: 493.88, holes: [1, 1, 1, 1, 0, 0] },
  "Sa'": { pitch: 'C5', noteName: 'C', octave: 5, midi: 72, freq: 523.25, holes: [1, 1, 1, 0, 0, 0] },
  "Re'": { pitch: 'D5', noteName: 'D', octave: 5, midi: 74, freq: 587.33, holes: [1, 1, 0, 0, 0, 0] },
};

function buildBansuriNotesFromSwaras(
  phrases: Array<{ section: string; swaras: string[]; noteDurSec?: number }>
): { notes: ArrangementNote[]; sections: SongSectionData[]; durationSec: number } {
  const notes: ArrangementNote[] = [];
  const sections: SongSectionData[] = [];
  let cursor = 0;

  phrases.forEach((phrase, idx) => {
    const startSec = cursor;
    const stepDur = phrase.noteDurSec ?? 0.62;
    for (let i = 0; i < phrase.swaras.length; i++) {
      const sw = phrase.swaras[i];
      const spec = BANSURI_HOLES_TABLE[sw] || BANSURI_HOLES_TABLE.Sa;
      const isLineEnd = i === phrase.swaras.length - 1;
      const dur = isLineEnd ? Number((stepDur * 1.45).toFixed(2)) : stepDur;
      notes.push({
        pitch: spec.pitch,
        noteName: spec.noteName,
        octave: spec.octave,
        midi: spec.midi,
        freq: spec.freq,
        swara: sw,
        holes: [...spec.holes],
        breathIntensity: sw.includes("'") ? 'strong' : sw === 'Ma' ? 'soft' : 'medium',
        startTimeSec: Number(cursor.toFixed(2)),
        durationSec: dur,
        section: phrase.section,
        articulation: 'straight',
        velocity: 0.84,
      });
      cursor += dur + 0.12;
    }
    sections.push({
      order: idx + 1,
      name: phrase.section,
      startTimeSec: Number(startSec.toFixed(2)),
      endTimeSec: Number(cursor.toFixed(2)),
      chords: [],
      noteCount: phrase.swaras.length,
    });
  });

  return { notes, sections, durationSec: Math.max(12, Math.round(cursor)) };
}

function makeVerifiedBansuriSong(cfg: {
  id: string;
  title: string;
  artist: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  category: string;
  mood: string;
  bpm: number;
  taal: string;
  milestone: number;
  requiredSwaras: string[];
  fingeringInstructions: string;
  description: string;
  sargamDisplayLines: string[];
  phrases: Array<{ section: string; swaras: string[]; noteDurSec?: number }>;
}): SongRecord {
  const { notes, sections, durationSec } = buildBansuriNotesFromSwaras(cfg.phrases);
  return {
    id: cfg.id,
    slug: cfg.id,
    title: cfg.title,
    artist: cfg.artist,
    instrument: 'bansuri',
    instrumentLabel: 'Bansuri',
    difficulty: cfg.difficulty,
    category: cfg.category,
    mood: cfg.mood,
    bpm: cfg.bpm,
    timeSignature: cfg.taal.includes('3/4') ? '3/4' : '4/4',
    musicalKey: 'Bilawal / C Medium',
    featured: true,
    description: cfg.description,
    hasLicensedRecording: false,
    isPlayable: true,
    availableInstruments: ['bansuri'],
    durationSeconds: durationSec,
    audioUrl: null,
    artworkUrl: null,
    gradient: getSongGradient(cfg.id, 'bansuri'),
    emoji: '🪈',
    stars: cfg.difficulty === 'Beginner' ? 1 : cfg.difficulty === 'Intermediate' ? 2 : 3,
    isFavorite: false,
    requiredSwaras: cfg.requiredSwaras,
    taal: cfg.taal,
    suggestedLessonMilestone: cfg.milestone,
    fingeringInstructions: cfg.fingeringInstructions,
    notationStatus: 'verified',
    sargamDisplayLines: cfg.sargamDisplayLines,
    arrangements: {
      bansuri: {
        instrument_slug: 'bansuri',
        instrument: 'bansuri',
        difficulty: cfg.difficulty,
        tempo_bpm: cfg.bpm,
        time_signature: cfg.taal.includes('3/4') ? '3/4' : '4/4',
        musical_key: 'Bilawal (Sa = C4)',
        tuning: ['Sa=C4 (6-Hole Bansuri)'],
        chords: cfg.requiredSwaras.slice(0, 4),
        strumming_pattern: cfg.taal,
        playback_source: 'arrangement_synth',
        is_playable: true,
        sections,
        notes,
      },
    },
  };
}

export const BANSURI_CATALOG_SONGS: SongRecord[] = [
  makeVerifiedBansuriSong({
    id: 'song_twinkle_star',
    title: 'Twinkle Twinkle Little Star',
    artist: 'Traditional Lullaby',
    difficulty: 'Beginner',
    category: 'Traditional',
    mood: 'Cheerful',
    bpm: 84,
    taal: '4/4 (Keherwa)',
    milestone: 10,
    requiredSwaras: ['Sa', 'Re', 'Ga', 'Ma', 'Pa', 'Dha'],
    fingeringInstructions: 'Uses natural shuddha Swaras within one octave; cover Hole 1 strictly halfway for Ma.',
    description: 'Classic first melody using pure Shuddha Swaras to strengthen finger control across Sa–Dha.',
    sargamDisplayLines: [
      'Sa Sa Pa Pa Dha Dha Pa',
      'Ma Ma Ga Ga Re Re Sa',
      'Pa Pa Ma Ma Ga Ga Re',
      'Pa Pa Ma Ma Ga Ga Re',
      'Sa Sa Pa Pa Dha Dha Pa',
      'Ma Ma Ga Ga Re Re Sa',
    ],
    phrases: [
      { section: 'Line 1', swaras: ['Sa', 'Sa', 'Pa', 'Pa', 'Dha', 'Dha', 'Pa'] },
      { section: 'Line 2', swaras: ['Ma', 'Ma', 'Ga', 'Ga', 'Re', 'Re', 'Sa'] },
      { section: 'Line 3', swaras: ['Pa', 'Pa', 'Ma', 'Ma', 'Ga', 'Ga', 'Re'] },
      { section: 'Line 4', swaras: ['Pa', 'Pa', 'Ma', 'Ma', 'Ga', 'Ga', 'Re'] },
      { section: 'Line 5', swaras: ['Sa', 'Sa', 'Pa', 'Pa', 'Dha', 'Dha', 'Pa'] },
      { section: 'Line 6', swaras: ['Ma', 'Ma', 'Ga', 'Ga', 'Re', 'Re', 'Sa'] },
    ],
  }),

  makeVerifiedBansuriSong({
    id: 'song_happy_birthday',
    title: 'Happy Birthday',
    artist: 'Traditional Public Domain',
    difficulty: 'Beginner',
    category: 'Traditional',
    mood: 'Celebratory',
    bpm: 78,
    taal: '3/4 Waltz',
    milestone: 10,
    requiredSwaras: ['Sa', 'Re', 'Ma', 'Pa', 'Dha', "Sa'"],
    fingeringInstructions: 'Keep half-hole Ma smooth and focus breath speed when leaping up to Taar Sa\'.',
    description: 'Short melodic phrases training breath control and the clean jump into upper Sa\'.',
    sargamDisplayLines: [
      'Sa Sa Re Sa Ma Dha',
      'Sa Sa Re Sa Pa Ma',
      "Sa Sa Sa' Ma Dha Re",
      'Pa Pa Ma Dha Ma',
    ],
    phrases: [
      { section: 'Phrase 1', swaras: ['Sa', 'Sa', 'Re', 'Sa', 'Ma', 'Dha'] },
      { section: 'Phrase 2', swaras: ['Sa', 'Sa', 'Re', 'Sa', 'Pa', 'Ma'] },
      { section: 'Phrase 3', swaras: ['Sa', 'Sa', "Sa'", 'Ma', 'Dha', 'Re'] },
      { section: 'Phrase 4', swaras: ['Pa', 'Pa', 'Ma', 'Dha', 'Ma'] },
    ],
  }),

  makeVerifiedBansuriSong({
    id: 'song_jingle_bells',
    title: 'Jingle Bells',
    artist: 'James Lord Pierpont',
    difficulty: 'Beginner',
    category: 'Traditional',
    mood: 'Joyful',
    bpm: 96,
    taal: '4/4',
    milestone: 10,
    requiredSwaras: ['Sa', 'Re', 'Ga', 'Ma', 'Pa'],
    fingeringInstructions: 'Use clean light tonguing on repeated Sa & Pa notes while maintaining half-hole Ma.',
    description: 'Repetitive rhythmic phrasing designed to steady breath support and tongue articulation.',
    sargamDisplayLines: [
      'Sa Sa Sa – Sa Sa Sa – Sa Ma Re Ga Sa',
      'Pa Pa Pa – Pa Pa Pa – Pa Ga Re Ma Ga Sa',
    ],
    phrases: [
      { section: 'Phrase A', swaras: ['Sa', 'Sa', 'Sa', 'Sa', 'Sa', 'Sa', 'Sa', 'Ma', 'Re', 'Ga', 'Sa'], noteDurSec: 0.45 },
      { section: 'Phrase B', swaras: ['Pa', 'Pa', 'Pa', 'Pa', 'Pa', 'Pa', 'Pa', 'Ga', 'Re', 'Ma', 'Ga', 'Sa'], noteDurSec: 0.45 },
    ],
  }),

  makeVerifiedBansuriSong({
    id: 'song_mary_had_a_little_lamb',
    title: 'Mary Had a Little Lamb',
    artist: 'Traditional Nursery Song',
    difficulty: 'Beginner',
    category: 'Traditional',
    mood: 'Warm',
    bpm: 84,
    taal: '4/4',
    milestone: 10,
    requiredSwaras: ['Sa', 'Re', 'Ga'],
    fingeringInstructions: 'Reinforce smooth Sa–Re–Ga transitions with airtight left-hand finger pad sealing.',
    description: 'Three-swara ascending and descending tune ideal for locking clean Sa–Re–Ga intonation.',
    sargamDisplayLines: [
      'Re Ga Sa Re Re Ga Sa',
      'Sa Re Ga Ga Re Re Sa',
    ],
    phrases: [
      { section: 'Line 1', swaras: ['Re', 'Ga', 'Sa', 'Re', 'Re', 'Ga', 'Sa'] },
      { section: 'Line 2', swaras: ['Sa', 'Re', 'Ga', 'Ga', 'Re', 'Re', 'Sa'] },
    ],
  }),

  makeVerifiedBansuriSong({
    id: 'song_jana_gana_mana',
    title: 'Jana Gana Mana',
    artist: 'Rabindranath Tagore (Public Domain)',
    difficulty: 'Beginner',
    category: 'Patriotic',
    mood: 'Dignified',
    bpm: 76,
    taal: '4/4',
    milestone: 12,
    requiredSwaras: ['Sa', 'Re', 'Ga', 'Ma', 'Pa'],
    fingeringInstructions: 'Articulate smooth stepwise phrases and steady half-hole Ma transitions cleanly.',
    description: 'Stepwise anthem melody reinforcing pure Bilawal sargam phrasing and steady breath sustain.',
    sargamDisplayLines: [
      'Sa Re Ga Ga – Ga Re Ga Ma – Ga Re Sa – Re Ga',
      'Ga Ma Pa – Ma Ga Re – Sa Re Ga – Re Sa',
    ],
    phrases: [
      { section: 'Opening', swaras: ['Sa', 'Re', 'Ga', 'Ga', 'Ga', 'Re', 'Ga', 'Ma', 'Ga', 'Re', 'Sa', 'Re', 'Ga'] },
      { section: 'Cadence', swaras: ['Ga', 'Ma', 'Pa', 'Ma', 'Ga', 'Re', 'Sa', 'Re', 'Ga', 'Re', 'Sa'] },
    ],
  }),

  makeVerifiedBansuriSong({
    id: 'song_achyutam_keshavam',
    title: 'Achyutam Keshavam',
    artist: 'Traditional Bhajan',
    difficulty: 'Beginner',
    category: 'Devotional',
    mood: 'Peaceful',
    bpm: 72,
    taal: 'Keherwa (8)',
    milestone: 10,
    requiredSwaras: ['Sa', 'Re', 'Ga', 'Ma', 'Pa'],
    fingeringInstructions: 'Hold phrase endings calmly; roll gently off Hole 1 for half-covered Ma.',
    description: 'Calm devotional bhajan melody well suited to sustained-tone and gentle meend control.',
    sargamDisplayLines: [
      'Ga Ma Ga Re – Sa Re Ga – Ma Ga Re Sa',
      'Ga Ma Pa – Ma Ga Re – Sa Re Ga Re Sa',
    ],
    phrases: [
      { section: 'Sthayi 1', swaras: ['Ga', 'Ma', 'Ga', 'Re', 'Sa', 'Re', 'Ga', 'Ma', 'Ga', 'Re', 'Sa'] },
      { section: 'Sthayi 2', swaras: ['Ga', 'Ma', 'Pa', 'Ma', 'Ga', 'Re', 'Sa', 'Re', 'Ga', 'Re', 'Sa'] },
    ],
  }),

  makeVerifiedBansuriSong({
    id: 'song_om_jai_jagdish',
    title: 'Om Jai Jagdish',
    artist: 'Traditional Aarti',
    difficulty: 'Beginner',
    category: 'Devotional',
    mood: 'Serene',
    bpm: 68,
    taal: 'Slow 4/4 / Dadra',
    milestone: 10,
    requiredSwaras: ['Sa', 'Re', 'Ga', 'Ma', 'Pa'],
    fingeringInstructions: 'Breathe quietly between lines and hold final notes steadily with warm tone.',
    description: 'Slow devotional melody specifically helpful for sustaining steady breath and open resonance.',
    sargamDisplayLines: [
      'Sa Re Ga Ga – Re Sa Re Ga',
      'Ga Ma Pa Ma Ga Re Sa',
    ],
    phrases: [
      { section: 'Opening', swaras: ['Sa', 'Re', 'Ga', 'Ga', 'Re', 'Sa', 'Re', 'Ga'], noteDurSec: 0.72 },
      { section: 'Resolution', swaras: ['Ga', 'Ma', 'Pa', 'Ma', 'Ga', 'Re', 'Sa'], noteDurSec: 0.72 },
    ],
  }),

  {
    id: 'song_pal_pal_dil_ke_paas',
    slug: 'song_pal_pal_dil_ke_paas',
    title: 'Pal Pal Dil Ke Paas',
    artist: 'Kalyanji–Anandji / Kishore Kumar',
    instrument: 'bansuri',
    instrumentLabel: 'Bansuri',
    difficulty: 'Intermediate',
    category: 'Film Classic',
    mood: 'Expressive',
    bpm: 76,
    timeSignature: '4/4',
    musicalKey: 'Bilawal / C Medium',
    featured: false,
    description:
      'Gentle, meend-friendly classic recommended after Lesson 30. Follow the authorized external notation guide below while practising smooth glides and half-hole Ma.',
    hasLicensedRecording: false,
    isPlayable: true,
    availableInstruments: ['bansuri'],
    durationSeconds: 180,
    audioUrl: null,
    artworkUrl: null,
    gradient: getSongGradient('song_pal_pal_dil_ke_paas', 'bansuri'),
    emoji: '🌸',
    stars: 2,
    isFavorite: false,
    requiredSwaras: ['Sa', 'Re', 'Ga', 'Ma', 'Pa', 'Dha', 'Ni'],
    taal: 'Keherwa (8) / Slow 4/4',
    suggestedLessonMilestone: 30,
    fingeringInstructions:
      'Use light kan grace notes and unhurried meend glides between Ga–Re–Sa and Pa–Dha; keep Hole 1 half-covered for Ma.',
    authorizedNotationUrl: 'https://himanshunanda.com/blog/7-easy-songs-for-bansuri-beginners/',
    authorizedNotationLabel: 'Authorized Bansuri Song Notation Reference',
    notationStatus: 'external_reference',
    arrangements: {},
  },

  {
    id: 'song_titanic_theme',
    slug: 'song_titanic_theme',
    title: 'Titanic Theme (My Heart Will Go On)',
    artist: 'James Horner (Reference Practice)',
    instrument: 'bansuri',
    instrumentLabel: 'Bansuri',
    difficulty: 'Intermediate',
    category: 'Western Melody',
    mood: 'Lyrical',
    bpm: 99,
    timeSignature: '4/4',
    musicalKey: 'E Major / Bilawal Study',
    featured: false,
    description:
      'Lyrical Western melody ideal after Lesson 40 for practicing sustained breath control, long tones, and smooth upper-register transitions via authorized notation.',
    hasLicensedRecording: false,
    isPlayable: true,
    availableInstruments: ['bansuri'],
    durationSeconds: 210,
    audioUrl: null,
    artworkUrl: null,
    gradient: getSongGradient('song_titanic_theme', 'bansuri'),
    emoji: '🌊',
    stars: 2,
    isFavorite: false,
    requiredSwaras: ['Sa', 'Re', 'Ga', 'Ma', 'Pa', 'Dha', 'Ni', "Sa'"],
    taal: '4/4 Common Time',
    suggestedLessonMilestone: 40,
    fingeringInstructions:
      'Focus on unbroken diaphragmatic breath sustain across long phrases and smooth half-hole Ma finger-pad rolling.',
    authorizedNotationUrl: 'https://flutesangam.com/notations',
    authorizedNotationLabel: 'FluteSangam Authorized Notation Index',
    notationStatus: 'external_reference',
    arrangements: {},
  },

  makeVerifiedBansuriSong({
    id: 'song_bhajan_thumri_collection',
    title: 'Bhajan, Thumri & Classical Theme Collection',
    artist: 'Pahadi / Bhairavi Repertoire',
    difficulty: 'Advanced',
    category: 'Semi-Classical',
    mood: 'Expressive',
    bpm: 74,
    taal: 'Keherwa (8) / Teentaal (16)',
    milestone: 60,
    requiredSwaras: ['Sa', 'Re♭', 'Re', 'Ga♭', 'Ga', 'Ma', 'Pa', 'Dha♭', 'Dha'],
    fingeringInstructions:
      'Blend soulful Pahadi dhun phrasing with devotional Bhairavi komal expressions and delicate murki turns.',
    description:
      'Repertoire showcase after Lesson 60 pairing Pahadi dhun, light classical Thumri ornaments, devotional Bhairavi bhajan phrases, and melodic theme control.',
    sargamDisplayLines: [
      'Pahadi Dhun: Sa Re Ga Pa – Ma Ga Re Sa',
      'Thumri Flow: Ga Pa Dha Pa – Ma Ga Re Sa',
      'Bhairavi Bhajan: Sa Ga♭ Ma Pa Dha♭ Pa – Ma Ga♭ Re♭ Sa',
    ],
    phrases: [
      { section: 'Pahadi Dhun', swaras: ['Sa', 'Re', 'Ga', 'Pa', 'Ma', 'Ga', 'Re', 'Sa'], noteDurSec: 0.65 },
      { section: 'Thumri Flow', swaras: ['Ga', 'Pa', 'Dha', 'Pa', 'Ma', 'Ga', 'Re', 'Sa'], noteDurSec: 0.65 },
      { section: 'Bhairavi Bhajan', swaras: ['Sa', 'Ga♭', 'Ma', 'Pa', 'Dha♭', 'Pa', 'Ma', 'Ga♭', 'Re♭', 'Sa'], noteDurSec: 0.7 },
    ],
  }),

  makeVerifiedBansuriSong({
    id: 'song_concert_raga_collection',
    title: 'Concert Ragas & Original Compositions',
    artist: 'Yaman & Tilak Kamod Concert Suite',
    difficulty: 'Advanced',
    category: 'Concert Classical',
    mood: 'Majestic',
    bpm: 84,
    taal: 'Teentaal (16)',
    milestone: 80,
    requiredSwaras: ['Sa', 'Re', 'Ga', 'Ma', 'Ma#', 'Pa', 'Dha', 'Ni', "Sa'"],
    fingeringInstructions:
      'Contrast Raga Yaman’s luminous Tivra Ma# with Tilak Kamod’s relaxed half-hole Ma phrases across Alap, Taans & Jhala.',
    description:
      'Culminating concert repertoire pairing classic Raga Yaman bandish & Tilak Kamod phrasing alongside your original Lesson 74 compositions.',
    sargamDisplayLines: [
      "Yaman Alap & Ascent: Ni Re Ga Ma# Pa Dha Ni Sa'",
      'Yaman Taan Descent: Sa\' Ni Dha Pa Ma# Ga Re Sa',
      "Tilak Kamod Bandish: Sa Re Ga Sa Re Ma Pa Dha Ma Pa Sa' Ni Pa Dha Ma Ga Re Sa",
    ],
    phrases: [
      { section: 'Yaman Alap', swaras: ['Ni', 'Re', 'Ga', 'Ma#', 'Pa', 'Dha', 'Ni', "Sa'"], noteDurSec: 0.75 },
      { section: 'Yaman Taans', swaras: ["Sa'", 'Ni', 'Dha', 'Pa', 'Ma#', 'Ga', 'Re', 'Sa'], noteDurSec: 0.45 },
      { section: 'Tilak Kamod Bandish', swaras: ['Sa', 'Re', 'Ga', 'Sa', 'Re', 'Ma', 'Pa', 'Dha', 'Ma', 'Pa', "Sa'", 'Ni', 'Pa', 'Dha', 'Ma', 'Ga', 'Re', 'Sa'], noteDurSec: 0.55 },
    ],
  }),
];
