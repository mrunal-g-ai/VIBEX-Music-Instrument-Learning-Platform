/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { InstrumentType } from '../../types/vibex';
import {
  KingdomId,
  KingdomLesson,
  MusicalKingdomConfig,
} from '../../types/kingdomAdventure';
import { PIANO_KINGDOM_CONFIG } from './pianoKingdomData';
import { GUITAR_GROVE_CONFIG } from './guitarGroveData';
import { VIOLIN_VALLEY_CONFIG } from './violinValleyData';
import { BANSURI_BAY_CONFIG } from './bansuriBayData';

export const ALL_MUSICAL_KINGDOMS: Record<InstrumentType, MusicalKingdomConfig> = {
  keyboard: PIANO_KINGDOM_CONFIG,
  guitar: GUITAR_GROVE_CONFIG,
  violin: VIOLIN_VALLEY_CONFIG,
  bansuri: BANSURI_BAY_CONFIG,
};

export function getKingdomByInstrument(instrument: InstrumentType): MusicalKingdomConfig {
  return ALL_MUSICAL_KINGDOMS[instrument] || ALL_MUSICAL_KINGDOMS.keyboard;
}

export function getKingdomById(kingdomId: KingdomId): MusicalKingdomConfig | undefined {
  return Object.values(ALL_MUSICAL_KINGDOMS).find((k) => k.id === kingdomId);
}

export function getAllKingdoms(): MusicalKingdomConfig[] {
  return Object.values(ALL_MUSICAL_KINGDOMS);
}

export function getLessonInKingdom(
  instrument: InstrumentType,
  lessonNumberOrId: number | string
): KingdomLesson | undefined {
  const kingdom = getKingdomByInstrument(instrument);
  if (typeof lessonNumberOrId === 'number') {
    return kingdom.lessons.find((l) => l.lessonNumber === lessonNumberOrId);
  }
  return kingdom.lessons.find((l) => l.id === lessonNumberOrId);
}
