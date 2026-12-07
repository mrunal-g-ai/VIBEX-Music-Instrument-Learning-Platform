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

test('SongCard uses compact design without Arrangement badges, lock icons, or Incomplete Tab labels', () => {
  const src = fs.readFileSync(SONG_CARD_PATH, 'utf8');

  assert.doesNotMatch(src, /Arrangement/);
  assert.doesNotMatch(src, /Incomplete Tab/);
  assert.doesNotMatch(src, /<Lock/);
});
