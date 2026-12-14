import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  BANSURI_LESSON_SONG_RECOMMENDATIONS,
  getLessonSongRecommendation,
  getRecommendedSongRecord,
} from '../src/services/songs/lessonSongRecommendations.ts';
import { BANSURI_CATALOG_SONGS } from '../src/services/songs/bansuriSongCatalog.ts';
import { FALLBACK_SONG_RECORDS } from '../src/services/songs/songCatalogFallback.ts';
import { BansuriInteractiveLessonView } from '../src/components/lessons/BansuriInteractiveLessonView.tsx';
import { EchoSongRecommendationPopup } from '../src/components/lessons/EchoSongRecommendationPopup.tsx';

test('Milestone Bansuri lessons 10, 20, 30, 40, 60, 80 map to exact song IDs', () => {
  const expected: Array<[string, number, string]> = [
    ['bb_10', 10, 'song_twinkle_star'],
    ['bb_20', 20, 'song_tum_hi_ho'],
    ['bb_30', 30, 'song_pal_pal_dil_ke_paas'],
    ['bb_40', 40, 'song_titanic_theme'],
    ['bb_60', 60, 'song_bhajan_thumri_collection'],
    ['bb_80', 80, 'song_concert_raga_collection'],
  ];

  assert.equal(BANSURI_LESSON_SONG_RECOMMENDATIONS.length, 6);

  for (const [lessonId, lessonNum, songId] of expected) {
    const byId = getLessonSongRecommendation('bansuri', lessonId, lessonNum);
    assert.ok(byId, `Recommendation must exist for ${lessonId}`);
    assert.equal(byId.songId, songId);

    const record = getRecommendedSongRecord(songId);
    assert.ok(record, `SongRecord must resolve in catalog for ${songId}`);
    assert.ok(record.requiredSwaras && record.requiredSwaras.length > 0, `${songId} must list requiredSwaras`);
    assert.ok(record.taal, `${songId} must specify taal`);
    assert.ok(record.fingeringInstructions, `${songId} must include fingeringInstructions`);
  }

  // Non-milestone lessons return null
  assert.equal(getLessonSongRecommendation('bansuri', 'bb_09', 9), null);
  assert.equal(getLessonSongRecommendation('bansuri', 'bb_15', 15), null);
});

test('Traditional/public-domain Bansuri songs provide verified Swara notation & preserve half-hole Ma', () => {
  const expectedTraditionalIds = [
    'song_twinkle_star',
    'song_happy_birthday',
    'song_jingle_bells',
    'song_mary_had_a_little_lamb',
    'song_jana_gana_mana',
    'song_achyutam_keshavam',
    'song_om_jai_jagdish',
    'song_bhajan_thumri_collection',
    'song_concert_raga_collection',
  ];

  for (const id of expectedTraditionalIds) {
    const song = BANSURI_CATALOG_SONGS.find((s) => s.id === id);
    assert.ok(song, `Traditional song ${id} must be present in Bansuri catalog`);
    assert.equal(song.notationStatus, 'verified');
    assert.equal(song.isPlayable, true);
    const notes = song.arrangements?.bansuri?.notes || [];
    assert.ok(notes.length >= 10, `${id} must have verified playable Bansuri notes`);

    for (const n of notes) {
      if (n.swara === 'Ma') {
        assert.deepEqual(n.holes, [0.5, 0, 0, 0, 0, 0], `${id} must use half-hole [0.5,0,0,0,0,0] for Ma`);
      }
    }
  }

  // Copyrighted reference songs must not fabricate guessed notes
  for (const extId of ['song_pal_pal_dil_ke_paas', 'song_titanic_theme']) {
    const song = FALLBACK_SONG_RECORDS.find((s) => s.id === extId);
    assert.ok(song, `${extId} must exist in catalog`);
    assert.equal(song.notationStatus, 'external_reference');
    assert.ok(song.authorizedNotationUrl?.startsWith('https://'), `${extId} must provide authorized notation URL`);
    assert.equal(Object.keys(song.arrangements || {}).length, 0, `${extId} must not include fabricated notes`);
  }
});

test('BansuriInteractiveLessonView gates Next button behind completion and Echo popup shows exact message & CTA', () => {
  const noop = () => {};
  const uncompletedHtml = renderToStaticMarkup(
    React.createElement(BansuriInteractiveLessonView, {
      lessonNumber: 10,
      lessonId: 'bb_10',
      isAlreadyCompleted: false,
      onBackToMap: noop,
      onCompleteLesson: noop,
      onNavigateToSong: noop,
    })
  );
  assert.ok(!uncompletedHtml.includes('lesson-song-next-btn'), 'Next button must NOT show before lesson completion');
  assert.ok(!uncompletedHtml.includes('echo-song-recommendation-popup'), 'Echo popup must NOT show before completion');

  const completedMilestoneHtml = renderToStaticMarkup(
    React.createElement(BansuriInteractiveLessonView, {
      lessonNumber: 10,
      lessonId: 'bb_10',
      isAlreadyCompleted: true,
      onBackToMap: noop,
      onCompleteLesson: noop,
      onNavigateToSong: noop,
    })
  );
  assert.ok(completedMilestoneHtml.includes('lesson-song-next-btn'), 'Next button must appear after milestone lesson completion');

  const nonMilestoneCompletedHtml = renderToStaticMarkup(
    React.createElement(BansuriInteractiveLessonView, {
      lessonNumber: 9,
      lessonId: 'bb_09',
      isAlreadyCompleted: true,
      onBackToMap: noop,
      onCompleteLesson: noop,
      onNavigateToSong: noop,
    })
  );
  assert.ok(!nonMilestoneCompletedHtml.includes('lesson-song-next-btn'), 'Non-milestone lesson 9 must not show song Next button');

  const rec = getLessonSongRecommendation('bansuri', 'bb_10', 10)!;
  const popupHtml = renderToStaticMarkup(
    React.createElement(EchoSongRecommendationPopup, {
      recommendation: rec,
      onLearnSong: noop,
      onBackToMap: noop,
      onClose: noop,
    })
  );
  assert.ok(popupHtml.includes('echo-chibi-celebrating.png'), 'Echo popup must reuse official Echo character asset');
  assert.ok(
    popupHtml.includes("Great job! Now let&#x27;s put what you&#x27;ve learned into music. Learn this song next!") ||
      popupHtml.includes("Great job! Now let's put what you've learned into music. Learn this song next!"),
    'Echo popup must show exact speech prompt'
  );
  assert.ok(popupHtml.includes('Twinkle Twinkle Little Star'));
  assert.ok(popupHtml.includes('Learn This Song'));
});
