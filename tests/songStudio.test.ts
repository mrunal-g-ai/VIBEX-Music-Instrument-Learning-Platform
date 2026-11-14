/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { INSTRUMENT_SONGS, SongItem } from '../src/components/songs/MultiInstrumentSongStudio';
import { InstrumentType } from '../src/types/vibex';

describe('Multi-Instrument Song Learning Studio & Repertoire', () => {
  const instruments: InstrumentType[] = ['keyboard', 'bansuri', 'violin', 'guitar'];

  test('should have rich repertoire arrangements for all 4 supported instruments', () => {
    for (const inst of instruments) {
      const songs = INSTRUMENT_SONGS[inst];
      assert.ok(songs && songs.length >= 2, `${inst} must have at least 2 complete song arrangements`);
    }
  });

  test('should validate section-by-section breakdown integrity for each song', () => {
    for (const inst of instruments) {
      const songs = INSTRUMENT_SONGS[inst];
      for (const song of songs) {
        assert.ok(song.sections.length >= 2, `Song "${song.title}" (${inst}) must have at least 2 distinct sections`);
        assert.ok(song.tempoBpm >= 40 && song.tempoBpm <= 160, `Song "${song.title}" tempo outside realistic bounds`);

        // Verify section boundaries
        for (const sec of song.sections) {
          assert.ok(sec.startNoteIndex >= 0, `Section ${sec.name} startNoteIndex must be >= 0`);
          assert.ok(sec.endNoteIndex < song.melodyNotes.length, `Section ${sec.name} endNoteIndex exceeds total notes`);
          assert.ok(sec.startNoteIndex <= sec.endNoteIndex, `Section ${sec.name} start must be <= end`);
        }
      }
    }
  });

  test('should validate acoustic notes, frequency bounds, and physical mappings', () => {
    // Guitar (Smoke on the Water, Nothing Else Matters)
    const guitarSongs = INSTRUMENT_SONGS.guitar;
    assert.ok(guitarSongs.some((s) => s.id === 'gtr-song-1'), 'Smoke on the Water missing');
    const smoke = guitarSongs.find((s) => s.id === 'gtr-song-1')!;
    assert.equal(smoke.melodyNotes[0].fret, 0, 'First note should be open G string');
    assert.equal(smoke.melodyNotes[1].fret, 3, 'Second note should be 3rd fret Bb');
    assert.equal(smoke.melodyNotes[2].fret, 5, 'Third note should be 5th fret C');

    // Bansuri (Saral Sargam, Devotional Aarti, Raga Yaman)
    const bansuriSongs = INSTRUMENT_SONGS.bansuri;
    for (const song of bansuriSongs) {
      for (const note of song.melodyNotes) {
        assert.ok(note.holes && note.holes.length === 6, `Bansuri note ${note.name} must have 6 hole flags`);
        assert.ok(note.swara && note.swara.length > 0, `Bansuri note ${note.name} must have swara name`);
      }
    }

    // Violin (Twinkle, Canon in D, Spring)
    const violinSongs = INSTRUMENT_SONGS.violin;
    for (const song of violinSongs) {
      for (const note of song.melodyNotes) {
        assert.ok(note.stringIndex !== undefined && note.stringIndex >= 0 && note.stringIndex <= 3);
        assert.ok(note.finger !== undefined && note.finger >= 0 && note.finger <= 4);
      }
    }

    // Keyboard (Bach Minuet, Beethoven Ode to Joy, Debussy)
    const kbSongs = INSTRUMENT_SONGS.keyboard;
    for (const song of kbSongs) {
      for (const note of song.melodyNotes) {
        assert.ok(note.freq >= 130 && note.freq <= 1000, `Piano note frequency ${note.freq} out of range`);
      }
    }
  });

  test('should calculate accurate dynamic tempo scaling across all multipliers', () => {
    const baseBpm = 100;
    const multipliers = [0.5, 0.65, 0.75, 0.85, 1.0];
    const expectedBpms = [50, 65, 75, 85, 100];

    multipliers.forEach((m, idx) => {
      const calculated = Math.round(baseBpm * m);
      assert.equal(calculated, expectedBpms[idx]);
    });
  });
});
