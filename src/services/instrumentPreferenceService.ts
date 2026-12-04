/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { InstrumentType } from '../types/vibex';
import {
  fetchCurrentAuthUser,
  fetchProfileSummary,
  getAuthToken,
  updateUserProfile,
} from './vibexApiClient';

export const INSTRUMENT_CACHE_KEY = 'vibex_active_instrument';
export const INSTRUMENT_SELECTED_FLAG_KEY = 'vibex_instrument_selected_flag';
export const INSTRUMENT_CHANGED_EVENT = 'vibex:instrument-changed';

export interface InstrumentPreferenceMeta {
  id: InstrumentType;
  label: 'Piano' | 'Guitar' | 'Violin' | 'Bansuri';
  kingdomName: string;
  mentorId: 'vibe' | 'echo';
  mentorName: 'Vibe' | 'Echo';
  emoji: string;
  accentHex: string;
  description: string;
}

export const INSTRUMENT_PREFERENCE_LIST: InstrumentPreferenceMeta[] = [
  {
    id: 'keyboard',
    label: 'Piano',
    kingdomName: 'Piano Kingdom',
    mentorId: 'vibe',
    mentorName: 'Vibe',
    emoji: '🎹',
    accentHex: '#F4607B',
    description: 'Learn keys, harmony, melodies & falling-note piano rolls.',
  },
  {
    id: 'guitar',
    label: 'Guitar',
    kingdomName: 'Guitar Grove',
    mentorId: 'vibe',
    mentorName: 'Vibe',
    emoji: '🎸',
    accentHex: '#F99E85',
    description: 'Master chords, strumming rhythms & 6-string tablature.',
  },
  {
    id: 'violin',
    label: 'Violin',
    kingdomName: 'Violin Valley',
    mentorId: 'echo',
    mentorName: 'Echo',
    emoji: '🎻',
    accentHex: '#594EAD',
    description: 'Develop bowing technique, intonation & treble notation.',
  },
  {
    id: 'bansuri',
    label: 'Bansuri',
    kingdomName: 'Bansuri Bay',
    mentorId: 'echo',
    mentorName: 'Echo',
    emoji: '🪈',
    accentHex: '#78C681',
    description: 'Explore breath control, ragas & 6-hole bamboo swaras.',
  },
];

export function parseInstrumentStrict(raw?: string | null): InstrumentType | null {
  if (!raw || typeof raw !== 'string') return null;
  const val = raw.trim().toLowerCase();
  if (val === 'piano' || val === 'keyboard') return 'keyboard';
  if (val === 'guitar') return 'guitar';
  if (val === 'violin') return 'violin';
  if (val === 'bansuri' || val === 'flute') return 'bansuri';
  return null;
}

export function normalizeInstrumentPreference(raw?: string | null): InstrumentType {
  return parseInstrumentStrict(raw) || 'keyboard';
}

export function getInstrumentPreferenceMeta(
  instrument: InstrumentType
): InstrumentPreferenceMeta {
  return (
    INSTRUMENT_PREFERENCE_LIST.find((m) => m.id === instrument) ||
    INSTRUMENT_PREFERENCE_LIST[0]
  );
}

export function getCachedInstrument(): InstrumentType | null {
  if (typeof window === 'undefined') return null;
  try {
    return parseInstrumentStrict(localStorage.getItem(INSTRUMENT_CACHE_KEY));
  } catch {
    return null;
  }
}

export function setCachedInstrument(
  instrument: InstrumentType | null,
  markSelected = true
): void {
  if (typeof window === 'undefined') return;
  try {
    if (instrument) {
      localStorage.setItem(INSTRUMENT_CACHE_KEY, instrument);
      if (markSelected) {
        localStorage.setItem(INSTRUMENT_SELECTED_FLAG_KEY, '1');
      }
    } else {
      localStorage.removeItem(INSTRUMENT_CACHE_KEY);
      localStorage.removeItem(INSTRUMENT_SELECTED_FLAG_KEY);
    }
  } catch {
    // ignore storage errors
  }
}

export function hasExplicitInstrumentSelection(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const hasFlag = localStorage.getItem(INSTRUMENT_SELECTED_FLAG_KEY) === '1';
    const hasVal = Boolean(parseInstrumentStrict(localStorage.getItem(INSTRUMENT_CACHE_KEY)));
    return hasFlag && hasVal;
  } catch {
    return false;
  }
}

/**
 * Queries the authoritative backend profile (if authenticated) for the user's
 * persisted `selected_instrument`. Updates temporary local cache when received.
 */
export async function fetchAuthoritativeInstrument(): Promise<{
  instrument: InstrumentType | null;
  fromBackend: boolean;
  offline?: boolean;
  error?: string;
}> {
  const token = getAuthToken();
  if (!token) {
    return {
      instrument: hasExplicitInstrumentSelection() ? getCachedInstrument() : null,
      fromBackend: false,
    };
  }

  const profRes = await fetchProfileSummary();
  if (profRes.ok && profRes.data?.selectedInstrument) {
    const inst = normalizeInstrumentPreference(profRes.data.selectedInstrument);
    setCachedInstrument(inst, true);
    return { instrument: inst, fromBackend: true };
  }

  const meRes = await fetchCurrentAuthUser();
  if (meRes.ok && meRes.data?.selected_instrument) {
    const inst = normalizeInstrumentPreference(meRes.data.selected_instrument);
    setCachedInstrument(inst, true);
    return { instrument: inst, fromBackend: true };
  }

  return {
    instrument: getCachedInstrument(),
    fromBackend: false,
    offline: profRes.offline || meRes.offline,
    error: profRes.error || meRes.error,
  };
}

/**
 * Authoritatively switches the authenticated user's `selected_instrument` on the backend,
 * updates local temporary cache, and dispatches cross-view invalidation events so Home,
 * Map, Practice, Songs, Progress & Recommendations refresh without stale data.
 */
export async function updateAuthoritativeInstrument(
  nextInstrument: InstrumentType
): Promise<{
  ok: boolean;
  instrument: InstrumentType;
  offline?: boolean;
  error?: string;
}> {
  const normalized = normalizeInstrumentPreference(nextInstrument);
  const token = getAuthToken();

  if (token) {
    const res = await updateUserProfile({ selected_instrument: normalized });
    if (!res.ok) {
      if (res.offline) {
        // Temporary offline resilience while preserving API error metadata
        setCachedInstrument(normalized, true);
        dispatchInstrumentInvalidation(normalized);
        return {
          ok: true,
          instrument: normalized,
          offline: true,
        };
      }
      return {
        ok: false,
        instrument: getCachedInstrument() || normalized,
        error: res.error || 'Failed to update instrument preference on server.',
      };
    }

    const serverInst = normalizeInstrumentPreference(
      res.data?.selectedInstrument || normalized
    );
    setCachedInstrument(serverInst, true);
    dispatchInstrumentInvalidation(serverInst);
    return {
      ok: true,
      instrument: serverInst,
    };
  }

  // Local / non-token session
  setCachedInstrument(normalized, true);
  dispatchInstrumentInvalidation(normalized);
  return {
    ok: true,
    instrument: normalized,
  };
}

export function dispatchInstrumentInvalidation(instrument: InstrumentType): void {
  if (typeof window === 'undefined') return;
  try {
    window.dispatchEvent(
      new CustomEvent(INSTRUMENT_CHANGED_EVENT, { detail: { instrument } })
    );
    window.dispatchEvent(new CustomEvent('vibex:progress-updated'));
    window.dispatchEvent(new CustomEvent('vibex:practice-updated'));
  } catch {
    // ignore event dispatch errors
  }
}

export function clearInstrumentPreferenceCache(): void {
  setCachedInstrument(null, false);
}
