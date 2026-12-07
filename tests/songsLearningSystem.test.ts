/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { PerformanceEvaluator } from '../src/services/songs/PerformanceEvaluator';
import { AudioAssetManager } from '../src/services/songs/AudioAssetManager';
import {
  FALLBACK_SONG_RECORDS,
  buildArrangementFromSimpleNotes,
} from '../src/services/songs/songCatalogFallback';
import {
  VERIFIED_GUITAR_ARRANGEMENTS_BY_SLUG,
  getArrangementDurationSeconds,
} from '../src/services/songs/guitarSongArrangements';

describe('Songs Library & Instrument-Specific Learning System', () => {
  test('PerformanceEvaluator never fabricates accuracy scores without real user input', () => {
    const notes = FALLBACK_SONG_RECORDS[0].arrangements!.guitar!.notes;
    const evaluator = new PerformanceEvaluator(notes);

    const idleSnap = evaluator.evaluateAt(6.0, false);
    assert.equal(idleSnap.hasRealInput, false);
    assert.equal(idleSnap.accuracyPct, 0);
    assert.equal(idleSnap.correctCount, 0);
    assert.equal(idleSnap.missedCount, 0);
  });

  test('PerformanceEvaluator scores accurate, timing-warn, and missed inputs faithfully', () => {
    const notes = buildArrangementFromSimpleNotes(
      'guitar',
      [
        { name: 'E4', freq: 329.63, durationMs: 900 },
        { name: 'G4', freq: 392.0, durationMs: 900 },
        { name: 'B4', freq: 493.88, durationMs: 900 },
      ],
      60
    ).notes.map((n, idx) => ({ ...n, startTimeSec: 1.0 + idx * 1.5, durationSec: 0.6 }));

    const evaluator = new PerformanceEvaluator(notes);

    // Exact match on Note 0
    const res1 = evaluator.submitInput({
      detectedMidi: notes[0].midi,
      centsDeviation: 4,
      timestampSec: notes[0].startTimeSec + 0.05,
      source: 'microphone',
    });
    assert.equal(res1.status, 'correct');

    // Slightly late on Note 1 (>0.24s off-beat, well within +/-0.55s window of Note 1)
    const res2 = evaluator.submitInput({
      detectedMidi: notes[1].midi,
      centsDeviation: 10,
      timestampSec: notes[1].startTimeSec + 0.34,
      source: 'interactive_tap',
    });
    assert.equal(res2.status, 'timing_warn');

    // Wrong pitch on Note 2
    const res3 = evaluator.submitInput({
      detectedMidi: notes[2].midi + 5,
      centsDeviation: 0,
      timestampSec: notes[2].startTimeSec,
      source: 'microphone',
    });
    assert.equal(res3.status, 'missed');

    const snapshot = evaluator.evaluateAt(notes[2].startTimeSec + 0.2, true);
    assert.equal(snapshot.hasRealInput, true);
    assert.equal(snapshot.correctCount, 1);
    assert.equal(snapshot.timingWarnCount, 1);
    assert.equal(snapshot.missedCount, 1);
    assert.ok(snapshot.accuracyPct > 0 && snapshot.accuracyPct < 100);
  });

  test('AudioAssetManager.checkPlayable differentiates licensed audio, arrangements, and unavailable songs', () => {
    const assets = AudioAssetManager.getInstance();
    const tumGuitar = FALLBACK_SONG_RECORDS[0].arrangements!.guitar!;

    const withArrangement = assets.checkPlayable(
      { audioUrl: null, hasLicensedRecording: false },
      tumGuitar
    );
    assert.equal(withArrangement.playable, true);
    assert.equal(withArrangement.kind, 'instrument_arrangement');

    const withAudio = assets.checkPlayable(
      { audioUrl: 'https://cdn.example.com/track.mp3', hasLicensedRecording: true },
      undefined
    );
    assert.equal(withAudio.playable, true);
    assert.equal(withAudio.kind, 'licensed_audio');

    const unavailable = assets.checkPlayable(
      { audioUrl: null, hasLicensedRecording: false },
      { ...tumGuitar, notes: [] }
    );
    assert.equal(unavailable.playable, false);
    assert.equal(unavailable.kind, 'unavailable');
  });

  test('FALLBACK_SONG_RECORDS provides distinct instrument-specific arrangements for Tum Hi Ho', () => {
    const tumHiHo = FALLBACK_SONG_RECORDS.find((s) => s.slug === 'song_tum_hi_ho');
    assert.ok(tumHiHo, 'Tum Hi Ho must be present in fallback catalog');
    assert.deepEqual(
      tumHiHo.availableInstruments.sort(),
      ['bansuri', 'guitar', 'keyboard', 'violin']
    );

    const gNotes = tumHiHo.arrangements!.guitar!.notes;
    assert.ok(gNotes.every((n) => n.stringNumber! >= 1 && n.stringNumber! <= 6));
    assert.ok(gNotes.every((n) => typeof n.fret === 'number'));

    const pNotes = tumHiHo.arrangements!.keyboard!.notes;
    assert.ok(pNotes.some((n) => n.hand === 'RH') && pNotes.some((n) => n.hand === 'LH'));

    const vNotes = tumHiHo.arrangements!.violin!.notes;
    assert.ok(vNotes.every((n) => n.bowDirection === 'up' || n.bowDirection === 'down'));
    assert.ok(vNotes.every((n) => Boolean(n.stringName)));

    const bNotes = tumHiHo.arrangements!.bansuri!.notes;
    assert.ok(bNotes.every((n) => Array.isArray(n.holes) && n.holes.length === 6));
    assert.ok(bNotes.every((n) => Boolean(n.swara)));
  });

  test('buildArrangementFromSimpleNotes creates playable structured sections for every instrument', () => {
    const simple = [
      { name: 'C4', freq: 261.63, durationMs: 450 },
      { name: 'E4', freq: 329.63, durationMs: 450 },
      { name: 'G4', freq: 392.0, durationMs: 500 },
      { name: 'C5', freq: 523.25, durationMs: 600 },
    ];
    for (const inst of ['guitar', 'keyboard', 'violin', 'bansuri'] as const) {
      const arr = buildArrangementFromSimpleNotes(inst, simple, 88);
      assert.equal(arr.is_playable, true);
      assert.equal(arr.notes.length, 4);
      assert.ok(arr.sections.length >= 1);
    }
  });

  test('Every verified Guitar song has song-specific multi-section tablature matching string+fret pitch physics', () => {
    const OPEN_MIDI: Record<number, number> = { 1: 64, 2: 59, 3: 55, 4: 50, 5: 45, 6: 40 };
    const entries = Object.entries(VERIFIED_GUITAR_ARRANGEMENTS_BY_SLUG);
    assert.ok(entries.length >= 8, 'Expected at least 8 verified Guitar songs');

    const signatures = new Set<string>();
    for (const [slug, arr] of entries) {
      assert.equal(arr.instrument_slug, 'guitar', `${slug} must target guitar`);
      assert.ok(arr.notes.length >= 40, `${slug} must contain full multi-section notes`);
      assert.ok(arr.sections.length >= 4, `${slug} must define Intro..Outro sections`);
      const dur = getArrangementDurationSeconds(arr);
      assert.ok(dur && dur >= 20, `${slug} duration should cover complete arrangement`);

      for (const n of arr.notes) {
        assert.ok(n.stringNumber && n.stringNumber >= 1 && n.stringNumber <= 6);
        assert.ok(typeof n.fret === 'number' && n.fret >= 0 && n.fret <= 22);
        const expectedMidi = OPEN_MIDI[n.stringNumber] + n.fret;
        assert.equal(
          n.midi,
          expectedMidi,
          `${slug} note ${n.pitch} mismatch on string ${n.stringNumber} fret ${n.fret}`
        );
      }

      // Verify unique tablature signature across songs (no generic reused sequence)
      const sig = arr.notes
        .slice(0, 12)
        .map((n) => `${n.stringNumber}:${n.fret}:${n.midi}`)
        .join('|');
      assert.ok(!signatures.has(sig), `${slug} must not reuse another song's tablature sequence`);
      signatures.add(sig);
    }
  });
});
