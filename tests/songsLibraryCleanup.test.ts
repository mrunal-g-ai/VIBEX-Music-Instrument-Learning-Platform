import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const SONGS_LIBRARY_PATH = path.resolve(process.cwd(), 'src/components/songs/SongsLibrary.tsx');
const SONG_CARD_PATH = path.resolve(process.cwd(), 'src/components/songs/SongCard.tsx');

test('SongsLibrary keeps only essential filters, search bar, and active instrument indicator', () => {
  const src = fs.readFileSync(SONGS_LIBRARY_PATH, 'utf8');

  assert.match(src, /All Songs/);
  assert.match(src, /Favorites/);
  assert.match(src, /songs-search-input/);
  assert.match(src, /songs-active-instrument-badge/);

  assert.doesNotMatch(src, /Featured/);
  assert.doesNotMatch(src, /Recently Played/);
  assert.doesNotMatch(src, /DIFFICULTY_FILTERS/);
  assert.doesNotMatch(src, /Beginner/);
  assert.doesNotMatch(src, /Intermediate/);
  assert.doesNotMatch(src, /Advanced/);
});

test('SongCard uses minimal 5-element design (artwork, title, artist, favorite, play) without genre, duration, or progress bars', () => {
  const src = fs.readFileSync(SONG_CARD_PATH, 'utf8');

  assert.match(src, /SongCoverThumb/);
  assert.match(src, /song\.title/);
  assert.match(src, /song\.artist/);
  assert.match(src, /song-favorite-/);
  assert.match(src, /song-play-/);

  assert.doesNotMatch(src, /Arrangement/);
  assert.doesNotMatch(src, /Incomplete Tab/);
  assert.doesNotMatch(src, /<Lock/);
  assert.doesNotMatch(src, /formatSongDuration/);
  assert.doesNotMatch(src, /<Clock/);
  assert.doesNotMatch(src, /song\.category/);
  assert.doesNotMatch(src, /song\.mood/);
  assert.doesNotMatch(src, /Math\.round\(progressPct\)/);
});
