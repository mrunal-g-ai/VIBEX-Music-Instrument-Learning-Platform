/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { PROCEDURAL_LESSONS } from '../src/data/proceduralLessonsData';
import { VibexApiClient } from '../src/services/apiClient';

describe('Procedural Animated Lessons Engine & Curriculum', () => {
  test('should have procedural animated lessons for all 4 supported instruments', () => {
    const keys = Object.keys(PROCEDURAL_LESSONS);
    assert.ok(keys.includes('guitar_c_major'), 'Guitar lesson missing');
    assert.ok(keys.includes('piano_c_triad'), 'Piano lesson missing');
    assert.ok(keys.includes('violin_open_strings'), 'Violin lesson missing');
    assert.ok(keys.includes('bansuri_holy_sa'), 'Bansuri lesson missing');
  });

  test('should validate timeline continuity and cue structure for each script', () => {
    for (const [key, script] of Object.entries(PROCEDURAL_LESSONS)) {
      assert.ok(script.title.length > 5, `${key} title too short`);
      assert.ok(script.durationSeconds >= 20, `${key} duration should be at least 20s`);
      assert.ok(script.cues.length >= 4, `${key} should have at least 4 cues`);

      // Verify cues are time-ordered and fit in total duration
      let lastTime = -1;
      for (const cue of script.cues) {
        assert.ok(cue.time >= lastTime, `Cue ${cue.id} in ${key} is out of chronological order`);
        assert.ok(cue.time + cue.duration <= script.durationSeconds + 1, `Cue ${cue.id} exceeds total script duration`);
        assert.ok(cue.dialogue.length > 10, `Cue ${cue.id} dialogue too short`);
        lastTime = cue.time;
      }
    }
  });

  test('should validate instrument-specific animations and audio parameters', () => {
    // Guitar C Major
    const guitarScript = PROCEDURAL_LESSONS.guitar_c_major;
    const guitarFretCue = guitarScript.cues.find((c) => c.instrumentState.guitarFrets);
    assert.ok(guitarFretCue, 'Guitar lesson must have frets demonstration cue');
    assert.ok(guitarFretCue.instrumentState.guitarFrets!.length >= 1);
    assert.ok(guitarScript.cues.some((c) => c.instrumentState.strumDirection === 'down'));

    // Piano C Triad
    const pianoScript = PROCEDURAL_LESSONS.piano_c_triad;
    const pianoChordCue = pianoScript.cues.find((c) => c.instrumentState.pianoKeys && c.instrumentState.pianoKeys.length === 3);
    assert.ok(pianoChordCue, 'Piano lesson must demonstrate 3-note triad');
    assert.deepEqual(pianoChordCue.instrumentState.pianoKeys, ['C4', 'E4', 'G4']);

    // Violin Open Strings
    const violinScript = PROCEDURAL_LESSONS.violin_open_strings;
    const downBowCue = violinScript.cues.find((c) => c.instrumentState.violinBowDirection === 'down');
    const upBowCue = violinScript.cues.find((c) => c.instrumentState.violinBowDirection === 'up');
    assert.ok(downBowCue, 'Violin lesson must include down-bow demonstration');
    assert.ok(upBowCue, 'Violin lesson must include up-bow demonstration');

    // Bansuri Holy Sa
    const bansuriScript = PROCEDURAL_LESSONS.bansuri_holy_sa;
    const saCue = bansuriScript.cues.find((c) => c.instrumentState.bansuriSwara === 'Sa');
    assert.ok(saCue, 'Bansuri lesson must include Sa swara demonstration');
    assert.deepEqual(saCue.instrumentState.bansuriHoles, [true, true, true, false, false, false]);
  });

  test('should validate interactive checkpoints have valid pitch targets and tolerance thresholds', () => {
    for (const [key, script] of Object.entries(PROCEDURAL_LESSONS)) {
      const checkpointCue = script.cues.find((c) => c.interactiveCheckpoint);
      assert.ok(checkpointCue, `${key} must have at least one interactive checkpoint`);
      const cp = checkpointCue.interactiveCheckpoint!;
      assert.ok(cp.prompt.length > 5, `${key} checkpoint prompt missing`);
      assert.ok(cp.guidanceTip.length > 10, `${key} checkpoint guidance tip missing`);
      if (cp.targetFrequency) {
        assert.ok(cp.targetFrequency >= 60 && cp.targetFrequency <= 1200, `${key} frequency out of range: ${cp.targetFrequency}`);
      }
      if (cp.toleranceCents) {
        assert.ok(cp.toleranceCents >= 20 && cp.toleranceCents <= 60, `${key} tolerance outside 20-60 cents`);
      }
    }
  });

  test('should validate VibexApiClient token handling and offline safety', async () => {
    const client = VibexApiClient.getInstance();
    assert.ok(client, 'VibexApiClient instance should exist');

    // Test token set/get
    client.setToken('test_auth_token_xyz');
    assert.equal(client.getToken(), 'test_auth_token_xyz');
    client.setToken(null);
    assert.equal(client.getToken(), null);

    // Test offline fallback on unavailable endpoint
    const res = await client.get('/nonexistent-test-endpoint');
    assert.ok(res.error || res.isOfflineFallback !== undefined);
  });
});
