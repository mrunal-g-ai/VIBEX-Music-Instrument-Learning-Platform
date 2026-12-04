/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import {
  INSTRUMENT_PREFERENCE_LIST,
  getInstrumentPreferenceMeta,
  normalizeInstrumentPreference,
  parseInstrumentStrict,
} from '../src/services/instrumentPreferenceService';

describe('Global Single-Instrument Preference Service', () => {
  test('offers all 4 primary instruments with strict single-mentor mapping', () => {
    assert.equal(INSTRUMENT_PREFERENCE_LIST.length, 4);
    assert.deepEqual(
      INSTRUMENT_PREFERENCE_LIST.map((i) => i.id),
      ['keyboard', 'guitar', 'violin', 'bansuri']
    );

    assert.equal(getInstrumentPreferenceMeta('keyboard').mentorId, 'vibe');
    assert.equal(getInstrumentPreferenceMeta('guitar').mentorId, 'vibe');
    assert.equal(getInstrumentPreferenceMeta('violin').mentorId, 'echo');
    assert.equal(getInstrumentPreferenceMeta('bansuri').mentorId, 'echo');
  });

  test('normalizes piano/keyboard and rejects unknown slugs in strict mode', () => {
    assert.equal(parseInstrumentStrict('piano'), 'keyboard');
    assert.equal(parseInstrumentStrict('Keyboard'), 'keyboard');
    assert.equal(parseInstrumentStrict('GUITAR'), 'guitar');
    assert.equal(parseInstrumentStrict('violin'), 'violin');
    assert.equal(parseInstrumentStrict('flute'), 'bansuri');
    assert.equal(parseInstrumentStrict(''), null);
    assert.equal(parseInstrumentStrict('drums'), null);
    assert.equal(normalizeInstrumentPreference('piano'), 'keyboard');
    assert.equal(normalizeInstrumentPreference(undefined), 'keyboard');
  });
});
