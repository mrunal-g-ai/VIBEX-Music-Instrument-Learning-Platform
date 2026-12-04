/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { InstrumentType } from '../types/vibex';
import type {
  SongArrangement,
  SongLearningProgressRecord,
  SongPerformanceSummary,
  SongRecord,
} from '../types/songs';

const DEFAULT_API_BASE = 'http://localhost:8000';

function resolveApiBaseUrl(): string {
  try {
    const metaEnv = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;
    const configured = metaEnv?.VITE_API_BASE_URL;
    if (configured && configured.trim().length > 0) {
      return configured.trim().replace(/\/+$/, '');
    }
  } catch {
    // Non-Vite test environment fallback
  }
  return DEFAULT_API_BASE;
}

export const API_BASE_URL = resolveApiBaseUrl();

const AUTH_TOKEN_KEY = 'vibex_auth_token';
const LEGACY_AUTH_KEY = 'vibex_auth';
const FAVORITE_SONGS_KEY = 'vibex_favorite_songs_v1';
const PRACTICE_SESSIONS_KEY = 'vibex_practice_sessions_v1';
const USER_AVATAR_KEY = 'vibex_profile_avatar_v1';
const SONG_LEARNING_PROGRESS_KEY = 'vibex_song_learning_progress_v1';
const SONG_RECENT_PLAYED_KEY = 'vibex_song_recent_played_v1';

export interface ApiResult<T> {
  ok: boolean;
  data?: T;
  error?: string;
  status?: number;
  offline?: boolean;
}

export interface SongMelodyNoteDto {
  name: string;
  freq: number;
  durationMs: number;
}

export interface SongCatalogDto {
  id: string;
  backendId?: number;
  slug?: string;
  title: string;
  artist: string;
  instrument: InstrumentType | string;
  difficulty: string;
  category?: string;
  mood?: string;
  musicalKey?: string;
  featured?: boolean;
  hasLicensedRecording?: boolean;
  isPlayable?: boolean;
  availableInstruments?: InstrumentType[];
  durationSeconds?: number;
  tempoBpm?: number;
  audioUrl?: string | null;
  artworkUrl?: string | null;
  stars?: number;
  isFavorite?: boolean;
  description?: string;
  melodyNotes?: SongMelodyNoteDto[];
  arrangements?: Partial<Record<InstrumentType, SongArrangement>>;
  learningProgress?: Partial<Record<InstrumentType, SongLearningProgressRecord>>;
  recentPerformances?: SongPerformanceSummary[];
}

export interface PracticeSessionPayload {
  instrument: InstrumentType | string;
  mode: string;
  exerciseName?: string;
  category?: string;
  bpm: number;
  durationSeconds: number;
  accuracyScore?: number;
  notesPlayed?: number;
  cleanRepetitions?: number;
}

export interface PracticeSessionRecord {
  id: string;
  instrument: string;
  mode: string;
  exerciseName: string;
  bpm: number;
  durationSeconds: number;
  accuracyScore: number;
  notesPlayed: number;
  createdAt: string;
  synced: boolean;
}

export interface ProfileSummaryDto {
  id?: number;
  name: string;
  email?: string;
  role: 'learner' | 'admin';
  avatar?: string;
  activeInstrument?: string;
  level: number;
  totalXp: number;
  lessonsCompleted: number;
  starsEarned: number;
  streakDays: number;
  instrumentsExplored: number;
  favoriteSongIds: string[];
  practiceSessionsCount: number;
  totalPracticeMinutes: number;
  achievements: Array<{
    id: string;
    title: string;
    description?: string;
    unlockedAt?: string;
  }>;
}

export interface UpdateProfilePayload {
  name?: string;
  active_instrument?: string;
  avatar?: string;
  experience_level?: string;
}

export interface LessonProgressPayload {
  lessonId: string;
  instrument: InstrumentType | string;
  status: 'in_progress' | 'completed';
  stars?: number;
  accuracy?: number;
  xpEarned?: number;
}

export interface LessonProgressRecordDto {
  lesson_id: string;
  instrument?: string;
  status: string;
  stars: number;
  accuracy?: number;
  xp_earned?: number;
  completed_at?: string;
}

export interface AdminCreateLessonPayload {
  instrument_slug: string;
  title: string;
  subtitle?: string;
  region_number?: number;
  lesson_number?: number;
  concept?: string;
  video_url?: string;
  target_bpm?: number;
  xp_reward?: number;
  is_boss?: boolean;
}

export interface AdminCreateSongPayload {
  title: string;
  artist: string;
  instrument_slug: string;
  difficulty: string;
  category?: string;
  tempo_bpm?: number;
  duration_seconds?: number;
  audio_url?: string;
  artwork_url?: string;
  description?: string;
}

export interface AdminCreateMediaPayload {
  title: string;
  media_type: 'video' | 'audio' | 'image' | 'sheet';
  url: string;
  instrument_slug: string;
  description?: string;
}

export interface AdminLoginPayload {
  email: string;
  password: string;
}

export function getAuthToken(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    const direct = localStorage.getItem(AUTH_TOKEN_KEY);
    if (direct && direct.trim()) return direct.trim();

    const legacy = localStorage.getItem(LEGACY_AUTH_KEY);
    if (legacy) {
      const parsed = JSON.parse(legacy) as { token?: string; access_token?: string };
      if (parsed.token) return parsed.token;
      if (parsed.access_token) return parsed.access_token;
    }
  } catch {
    // ignore storage errors
  }
  return null;
}

export function setAuthToken(token: string | null): void {
  if (typeof window === 'undefined') return;
  try {
    if (token && token.trim()) {
      localStorage.setItem(AUTH_TOKEN_KEY, token.trim());
    } else {
      localStorage.removeItem(AUTH_TOKEN_KEY);
    }
  } catch {
    // ignore storage errors
  }
}

export function getLocalFavoriteSongIds(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(FAVORITE_SONGS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

export function setLocalFavoriteSongIds(ids: string[]): void {
  if (typeof window === 'undefined') return;
  try {
    const unique = Array.from(new Set(ids));
    localStorage.setItem(FAVORITE_SONGS_KEY, JSON.stringify(unique));
    window.dispatchEvent(new CustomEvent('vibex:favorites-updated', { detail: unique }));
  } catch {
    // ignore storage errors
  }
}

export function getLocalPracticeSessions(): PracticeSessionRecord[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(PRACTICE_SESSIONS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as PracticeSessionRecord[]) : [];
  } catch {
    return [];
  }
}

function saveLocalPracticeSession(record: PracticeSessionRecord): void {
  if (typeof window === 'undefined') return;
  try {
    const existing = getLocalPracticeSessions();
    const updated = [record, ...existing].slice(0, 50);
    localStorage.setItem(PRACTICE_SESSIONS_KEY, JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent('vibex:practice-updated', { detail: updated }));
  } catch {
    // ignore storage errors
  }
}

export function getSavedProfileAvatar(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    return localStorage.getItem(USER_AVATAR_KEY);
  } catch {
    return null;
  }
}

export function setSavedProfileAvatar(avatarUrl: string): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(USER_AVATAR_KEY, avatarUrl);
  } catch {
    // ignore storage errors
  }
}

function normalizeInstrumentSlug(raw: string | undefined): InstrumentType {
  const val = (raw || 'keyboard').toLowerCase();
  if (val === 'piano' || val === 'keyboard') return 'keyboard';
  if (val === 'guitar') return 'guitar';
  if (val === 'violin') return 'violin';
  if (val === 'bansuri' || val === 'flute') return 'bansuri';
  return 'keyboard';
}

function toBackendInstrumentSlug(inst: string): string {
  const val = inst.toLowerCase();
  if (val === 'keyboard' || val === 'piano') return 'piano';
  return val;
}

async function requestJson<T>(
  path: string,
  options: {
    method?: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';
    body?: unknown;
    timeoutMs?: number;
  } = {}
): Promise<ApiResult<T>> {
  const { method = 'GET', body, timeoutMs = 4500 } = options;
  const headers: Record<string, string> = {
    Accept: 'application/json',
  };
  if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }
  const token = getAuthToken();
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });
    clearTimeout(timer);

    const text = await response.text();
    let parsed: unknown = undefined;
    if (text) {
      try {
        parsed = JSON.parse(text);
      } catch {
        parsed = text;
      }
    }

    if (!response.ok) {
      const detail =
        typeof parsed === 'object' && parsed !== null && 'detail' in parsed
          ? String((parsed as { detail: unknown }).detail)
          : response.statusText || `HTTP ${response.status}`;
      return {
        ok: false,
        status: response.status,
        error: detail,
      };
    }

    return {
      ok: true,
      status: response.status,
      data: parsed as T,
    };
  } catch (err: unknown) {
    clearTimeout(timer);
    const message = err instanceof Error ? err.message : 'Backend service unavailable';
    return {
      ok: false,
      offline: true,
      error: message,
    };
  }
}

export async function loginBackendAccount(
  payload: AdminLoginPayload
): Promise<ApiResult<{ access_token: string; user?: { role?: string; name?: string; email?: string } }>> {
  const res = await requestJson<{
    access_token?: string;
    token?: string;
    user?: { role?: string; name?: string; email?: string };
  }>('/api/auth/login', {
    method: 'POST',
    body: payload,
  });

  if (res.ok && res.data) {
    const token = res.data.access_token || res.data.token;
    if (token) {
      setAuthToken(token);
      return {
        ok: true,
        status: res.status,
        data: { access_token: token, user: res.data.user },
      };
    }
  }
  return {
    ok: false,
    status: res.status,
    offline: res.offline,
    error: res.error || 'Login failed',
  };
}

export async function fetchSongs(params?: {
  instrument?: string;
  difficulty?: string;
  category?: string;
  mood?: string;
  featured?: boolean;
  playableOnly?: boolean;
  q?: string;
}): Promise<ApiResult<SongCatalogDto[]>> {
  const search = new URLSearchParams();
  if (params?.instrument && params.instrument !== 'all') {
    search.set('instrument', params.instrument);
  }
  if (params?.difficulty && params.difficulty !== 'All') {
    search.set('difficulty', params.difficulty);
  }
  if (params?.category && params.category !== 'All') {
    search.set('category', params.category);
  }
  if (params?.mood && params.mood !== 'All') {
    search.set('mood', params.mood);
  }
  if (params?.featured) {
    search.set('featured', 'true');
  }
  if (params?.playableOnly) {
    search.set('playable_only', 'true');
  }
  if (params?.q && params.q.trim()) {
    search.set('q', params.q.trim());
  }

  const qs = search.toString();
  const res = await requestJson<unknown>(`/api/songs${qs ? `?${qs}` : ''}`);
  if (!res.ok || !res.data) {
    return {
      ok: false,
      status: res.status,
      offline: res.offline,
      error: res.error,
      data: [],
    };
  }

  const rawList: Array<Record<string, unknown>> = Array.isArray(res.data)
    ? (res.data as Array<Record<string, unknown>>)
    : typeof res.data === 'object' && res.data !== null && 'songs' in res.data && Array.isArray((res.data as { songs: unknown[] }).songs)
    ? ((res.data as { songs: Array<Record<string, unknown>> }).songs)
    : [];

  const normalized: SongCatalogDto[] = rawList.map((item) => {
    const rawAvail = Array.isArray(item.available_instruments)
      ? (item.available_instruments as string[]).map((s) => normalizeInstrumentSlug(s))
      : [normalizeInstrumentSlug(String(item.instrument_slug ?? item.instrument ?? 'keyboard'))];
    const uniqueAvail = Array.from(new Set(rawAvail));
    const numericId = typeof item.id === 'number' ? item.id : undefined;

    return {
      id: String(item.slug ?? item.id ?? ''),
      backendId: numericId,
      slug: item.slug ? String(item.slug) : String(item.id ?? ''),
      title: String(item.title ?? 'Untitled Song'),
      artist: String(item.artist ?? item.composer ?? 'Traditional'),
      instrument: normalizeInstrumentSlug(
        String(item.instrument_slug ?? item.instrument ?? 'keyboard')
      ),
      difficulty: String(item.difficulty ?? 'Easy'),
      category: item.category ? String(item.category) : item.genre ? String(item.genre) : 'Practice',
      mood: item.mood ? String(item.mood) : undefined,
      musicalKey: item.musicalKey ? String(item.musicalKey) : item.musical_key ? String(item.musical_key) : undefined,
      featured: Boolean(item.featured),
      hasLicensedRecording: Boolean(item.has_licensed_recording ?? item.audio_url),
      isPlayable: typeof item.is_playable === 'boolean' ? item.is_playable : true,
      availableInstruments: uniqueAvail,
      durationSeconds:
        typeof item.duration_sec === 'number'
          ? item.duration_sec
          : typeof item.duration_seconds === 'number'
          ? item.duration_seconds
          : typeof item.durationSeconds === 'number'
          ? item.durationSeconds
          : undefined,
      tempoBpm:
        typeof item.bpm === 'number'
          ? item.bpm
          : typeof item.tempo_bpm === 'number'
          ? item.tempo_bpm
          : typeof item.tempoBpm === 'number'
          ? item.tempoBpm
          : 90,
      audioUrl:
        typeof item.audio_url === 'string' && item.audio_url.trim()
          ? item.audio_url.trim()
          : typeof item.audioUrl === 'string' && item.audioUrl.trim()
          ? item.audioUrl.trim()
          : null,
      artworkUrl:
        typeof item.artwork_url === 'string' && item.artwork_url.trim()
          ? item.artwork_url.trim()
          : typeof item.artworkUrl === 'string' && item.artworkUrl.trim()
          ? item.artworkUrl.trim()
          : null,
      stars: typeof item.stars === 'number' ? item.stars : undefined,
      isFavorite: Boolean(item.is_favorite ?? item.isFavorite ?? false),
      description: item.description ? String(item.description) : undefined,
      melodyNotes: Array.isArray(item.melody_notes)
        ? (item.melody_notes as SongMelodyNoteDto[])
        : Array.isArray(item.melodyNotes)
        ? (item.melodyNotes as SongMelodyNoteDto[])
        : undefined,
    };
  });

  return {
    ok: true,
    status: res.status,
    data: normalized,
  };
}

export async function toggleSongFavorite(
  songId: string
): Promise<ApiResult<{ songId: string; isFavorite: boolean }>> {
  const current = getLocalFavoriteSongIds();
  const exists = current.includes(songId);
  const optimisticNext = exists
    ? current.filter((id) => id !== songId)
    : [...current, songId];
  setLocalFavoriteSongIds(optimisticNext);

  const res = await requestJson<{ is_favorite?: boolean; favorited?: boolean }>(
    `/api/songs/${encodeURIComponent(songId)}/favorite`,
    { method: 'POST', body: {} }
  );

  if (res.ok && res.data) {
    const serverFav =
      typeof res.data.is_favorite === 'boolean'
        ? res.data.is_favorite
        : typeof res.data.favorited === 'boolean'
        ? res.data.favorited
        : !exists;
    const synced = serverFav
      ? Array.from(new Set([...current, songId]))
      : current.filter((id) => id !== songId);
    setLocalFavoriteSongIds(synced);
    return {
      ok: true,
      status: res.status,
      data: { songId, isFavorite: serverFav },
    };
  }

  return {
    ok: false,
    status: res.status,
    offline: res.offline,
    error: res.error,
    data: { songId, isFavorite: !exists },
  };
}

export async function logPracticeSession(
  payload: PracticeSessionPayload
): Promise<ApiResult<PracticeSessionRecord>> {
  const durationSeconds = Math.max(1, Math.round(payload.durationSeconds));
  const durationMinutes = Math.max(1, Math.round(durationSeconds / 60));
  const exerciseName = payload.exerciseName || `${payload.mode} Practice`;

  const body = {
    instrument: payload.instrument,
    instrument_slug: toBackendInstrumentSlug(String(payload.instrument)),
    mode: payload.mode,
    exercise_name: exerciseName,
    category: payload.category || 'Practice Studio',
    bpm: Math.round(payload.bpm),
    duration_seconds: durationSeconds,
    duration_minutes: durationMinutes,
    accuracy_score: payload.accuracyScore ?? 0,
    notes_played: payload.notesPlayed ?? 0,
    clean_repetitions: payload.cleanRepetitions ?? payload.notesPlayed ?? 0,
  };

  const res = await requestJson<Record<string, unknown>>('/api/practice/sessions', {
    method: 'POST',
    body,
  });

  const record: PracticeSessionRecord = {
    id:
      res.ok && res.data && res.data.id !== undefined
        ? String(res.data.id)
        : `local_ps_${Date.now()}`,
    instrument: String(payload.instrument),
    mode: payload.mode,
    exerciseName,
    bpm: Math.round(payload.bpm),
    durationSeconds,
    accuracyScore: payload.accuracyScore ?? 0,
    notesPlayed: payload.notesPlayed ?? 0,
    createdAt: new Date().toISOString(),
    synced: res.ok,
  };

  saveLocalPracticeSession(record);

  return {
    ok: res.ok,
    status: res.status,
    offline: res.offline,
    error: res.error,
    data: record,
  };
}

export async function fetchProfileSummary(): Promise<ApiResult<ProfileSummaryDto>> {
  const res = await requestJson<Record<string, unknown>>('/api/profile');
  if (!res.ok || !res.data) {
    return {
      ok: false,
      status: res.status,
      offline: res.offline,
      error: res.error,
    };
  }

  const d = res.data;
  const favIds = Array.isArray(d.favorite_song_ids)
    ? d.favorite_song_ids.map(String)
    : Array.isArray(d.favoriteSongIds)
    ? d.favoriteSongIds.map(String)
    : getLocalFavoriteSongIds();

  if (favIds.length > 0) {
    setLocalFavoriteSongIds(favIds);
  }

  const rawRole = String(d.role ?? 'learner').toLowerCase();

  return {
    ok: true,
    status: res.status,
    data: {
      id: typeof d.id === 'number' ? d.id : undefined,
      name: String(d.name ?? d.display_name ?? 'Music Explorer'),
      email: d.email ? String(d.email) : undefined,
      role: rawRole === 'admin' ? 'admin' : 'learner',
      avatar: d.avatar ? String(d.avatar) : undefined,
      activeInstrument: d.active_instrument ? String(d.active_instrument) : undefined,
      level: typeof d.level === 'number' ? d.level : 1,
      totalXp: typeof d.total_xp === 'number' ? d.total_xp : 0,
      lessonsCompleted: typeof d.lessons_completed === 'number' ? d.lessons_completed : 0,
      starsEarned: typeof d.stars_earned === 'number' ? d.stars_earned : 0,
      streakDays: typeof d.streak_days === 'number' ? d.streak_days : 0,
      instrumentsExplored:
        typeof d.instruments_explored === 'number' ? d.instruments_explored : 0,
      favoriteSongIds: favIds,
      practiceSessionsCount:
        typeof d.practice_sessions_count === 'number' ? d.practice_sessions_count : 0,
      totalPracticeMinutes:
        typeof d.total_practice_minutes === 'number' ? d.total_practice_minutes : 0,
      achievements: Array.isArray(d.achievements)
        ? (d.achievements as ProfileSummaryDto['achievements'])
        : [],
    },
  };
}

export async function updateUserProfile(
  payload: UpdateProfilePayload
): Promise<ApiResult<Record<string, unknown>>> {
  return requestJson<Record<string, unknown>>('/api/profile', {
    method: 'PATCH',
    body: payload,
  });
}

export async function fetchProgress(): Promise<ApiResult<LessonProgressRecordDto[]>> {
  const res = await requestJson<unknown>('/api/progress');
  if (!res.ok || !res.data) {
    return {
      ok: false,
      status: res.status,
      offline: res.offline,
      error: res.error,
      data: [],
    };
  }

  const list = Array.isArray(res.data)
    ? (res.data as LessonProgressRecordDto[])
    : typeof res.data === 'object' &&
      res.data !== null &&
      'lessons' in res.data &&
      Array.isArray((res.data as { lessons: unknown[] }).lessons)
    ? ((res.data as { lessons: LessonProgressRecordDto[] }).lessons)
    : [];

  return {
    ok: true,
    status: res.status,
    data: list,
  };
}

export async function saveLessonProgress(
  payload: LessonProgressPayload
): Promise<ApiResult<LessonProgressRecordDto>> {
  return requestJson<LessonProgressRecordDto>(
    `/api/progress/lessons/${encodeURIComponent(payload.lessonId)}`,
    {
      method: 'POST',
      body: {
        lesson_id: payload.lessonId,
        instrument: payload.instrument,
        instrument_slug: toBackendInstrumentSlug(String(payload.instrument)),
        status: payload.status,
        stars: payload.stars ?? 0,
        accuracy: payload.accuracy ?? 0,
        xp_earned: payload.xpEarned ?? 0,
      },
    }
  );
}

export function getLocalSongProgressMap(): Record<string, SongLearningProgressRecord> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(SONG_LEARNING_PROGRESS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return typeof parsed === 'object' && parsed !== null ? parsed : {};
  } catch {
    return {};
  }
}

export function saveLocalSongProgress(
  songId: string,
  instrument: InstrumentType,
  record: SongLearningProgressRecord
): void {
  if (typeof window === 'undefined') return;
  try {
    const map = getLocalSongProgressMap();
    const key = `${songId}:${instrument}`;
    const prev = map[key];
    const completedSections = Array.from(
      new Set([...(prev?.completed_sections ?? []), ...(record.completed_sections ?? [])])
    );
    map[key] = {
      ...prev,
      ...record,
      completed_sections: completedSections,
      best_accuracy: Math.max(prev?.best_accuracy ?? 0, record.best_accuracy ?? 0),
      attempts: (prev?.attempts ?? 0) + 1,
      last_played_at: new Date().toISOString(),
    };
    localStorage.setItem(SONG_LEARNING_PROGRESS_KEY, JSON.stringify(map));

    // Also update local recent list (most recent first, max 10)
    const recentRaw = localStorage.getItem(SONG_RECENT_PLAYED_KEY);
    const recent: string[] = recentRaw ? JSON.parse(recentRaw) : [];
    const nextRecent = [songId, ...recent.filter((id) => id !== songId)].slice(0, 10);
    localStorage.setItem(SONG_RECENT_PLAYED_KEY, JSON.stringify(nextRecent));
  } catch {
    // ignore storage errors
  }
}

export function getLocalRecentSongIds(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(SONG_RECENT_PLAYED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
}

function normalizeArrangementMap(
  rawMap: unknown
): Partial<Record<InstrumentType, SongArrangement>> {
  if (!rawMap || typeof rawMap !== 'object') return {};
  const result: Partial<Record<InstrumentType, SongArrangement>> = {};
  for (const [key, val] of Object.entries(rawMap as Record<string, Record<string, unknown>>)) {
    if (!val || typeof val !== 'object') continue;
    const inst = normalizeInstrumentSlug(key);
    result[inst] = {
      ...(val as unknown as SongArrangement),
      instrument_slug: inst,
    };
  }
  return result;
}

function normalizeProgressMap(
  rawMap: unknown
): Partial<Record<InstrumentType, SongLearningProgressRecord>> {
  if (!rawMap || typeof rawMap !== 'object') return {};
  const result: Partial<Record<InstrumentType, SongLearningProgressRecord>> = {};
  for (const [key, val] of Object.entries(rawMap as Record<string, SongLearningProgressRecord>)) {
    if (!val || typeof val !== 'object') continue;
    const inst = normalizeInstrumentSlug(key);
    result[inst] = { ...val, instrument_slug: inst };
  }
  return result;
}

export async function fetchSongDetail(
  songRef: string
): Promise<ApiResult<SongCatalogDto>> {
  const res = await requestJson<Record<string, unknown>>(
    `/api/songs/detail/${encodeURIComponent(songRef)}`
  );
  if (!res.ok || !res.data) {
    return {
      ok: false,
      status: res.status,
      offline: res.offline,
      error: res.error,
    };
  }
  const item = res.data;
  const rawAvail = Array.isArray(item.available_instruments)
    ? (item.available_instruments as string[]).map((s) => normalizeInstrumentSlug(s))
    : [normalizeInstrumentSlug(String(item.instrument_slug ?? item.instrument ?? 'keyboard'))];

  return {
    ok: true,
    status: res.status,
    data: {
      id: String(item.slug ?? item.id ?? songRef),
      backendId: typeof item.id === 'number' ? item.id : undefined,
      slug: item.slug ? String(item.slug) : String(item.id ?? songRef),
      title: String(item.title ?? 'Untitled Song'),
      artist: String(item.artist ?? 'Traditional'),
      instrument: normalizeInstrumentSlug(String(item.instrument_slug ?? item.instrument ?? 'keyboard')),
      difficulty: String(item.difficulty ?? 'Intermediate'),
      category: item.category ? String(item.category) : 'Practice',
      mood: item.mood ? String(item.mood) : undefined,
      musicalKey: item.musicalKey ? String(item.musicalKey) : undefined,
      featured: Boolean(item.featured),
      hasLicensedRecording: Boolean(item.has_licensed_recording ?? item.audio_url),
      isPlayable: typeof item.is_playable === 'boolean' ? item.is_playable : true,
      availableInstruments: Array.from(new Set(rawAvail)),
      durationSeconds: typeof item.duration_sec === 'number' ? item.duration_sec : 90,
      tempoBpm: typeof item.bpm === 'number' ? item.bpm : 90,
      audioUrl: typeof item.audio_url === 'string' ? item.audio_url : null,
      artworkUrl: typeof item.artwork_url === 'string' ? item.artwork_url : null,
      isFavorite: Boolean(item.is_favorite),
      description: item.description ? String(item.description) : undefined,
      arrangements: normalizeArrangementMap(item.arrangements),
      learningProgress: normalizeProgressMap(item.learning_progress),
      recentPerformances: Array.isArray(item.recent_performances)
        ? (item.recent_performances as SongPerformanceSummary[])
        : [],
    },
  };
}

export async function fetchRecentSongs(
  limit = 6
): Promise<ApiResult<SongCatalogDto[]>> {
  if (!getAuthToken()) {
    return { ok: true, status: 200, data: [] };
  }
  const res = await requestJson<Array<Record<string, unknown>>>(
    `/api/songs/recent?limit=${limit}`
  );
  if (!res.ok || !Array.isArray(res.data)) {
    return {
      ok: false,
      status: res.status,
      offline: res.offline,
      error: res.error,
      data: [],
    };
  }
  const normalized: SongCatalogDto[] = res.data.map((item) => ({
    id: String(item.slug ?? item.id ?? ''),
    backendId: typeof item.id === 'number' ? item.id : undefined,
    slug: item.slug ? String(item.slug) : String(item.id ?? ''),
    title: String(item.title ?? 'Untitled Song'),
    artist: String(item.artist ?? 'Traditional'),
    instrument: normalizeInstrumentSlug(String(item.last_instrument ?? item.instrument_slug ?? 'guitar')),
    difficulty: String(item.difficulty ?? 'Intermediate'),
    category: item.category ? String(item.category) : 'Practice',
    mood: item.mood ? String(item.mood) : undefined,
    featured: Boolean(item.featured),
    hasLicensedRecording: Boolean(item.has_licensed_recording ?? item.audio_url),
    isPlayable: typeof item.is_playable === 'boolean' ? item.is_playable : true,
    availableInstruments: Array.isArray(item.available_instruments)
      ? Array.from(new Set((item.available_instruments as string[]).map((s) => normalizeInstrumentSlug(s))))
      : ['guitar'],
    durationSeconds: typeof item.duration_sec === 'number' ? item.duration_sec : 90,
    tempoBpm: typeof item.bpm === 'number' ? item.bpm : 90,
    audioUrl: typeof item.audio_url === 'string' ? item.audio_url : null,
    artworkUrl: typeof item.artwork_url === 'string' ? item.artwork_url : null,
    isFavorite: Boolean(item.is_favorite),
  }));
  return { ok: true, status: res.status, data: normalized };
}

export async function saveSongProgress(
  songRef: string,
  payload: {
    instrument: InstrumentType;
    lastMode: 'learn' | 'practice' | 'performance';
    completedSections: string[];
    currentSectionName?: string | null;
    currentTimeSec: number;
    bestAccuracy?: number;
  }
): Promise<ApiResult<SongLearningProgressRecord>> {
  const localRecord: SongLearningProgressRecord = {
    song_id: songRef,
    instrument_slug: payload.instrument,
    last_mode: payload.lastMode,
    completed_sections: payload.completedSections,
    current_section_name: payload.currentSectionName ?? null,
    current_time_sec: payload.currentTimeSec,
    best_accuracy: payload.bestAccuracy ?? 0,
    attempts: 1,
  };
  saveLocalSongProgress(songRef, payload.instrument, localRecord);

  if (!getAuthToken()) {
    return { ok: true, status: 200, data: localRecord };
  }

  const res = await requestJson<SongLearningProgressRecord>(
    `/api/songs/${encodeURIComponent(songRef)}/progress`,
    {
      method: 'POST',
      body: {
        instrument_slug: toBackendInstrumentSlug(payload.instrument),
        last_mode: payload.lastMode,
        completed_sections: payload.completedSections,
        current_section_name: payload.currentSectionName ?? null,
        current_time_sec: payload.currentTimeSec,
        best_accuracy: payload.bestAccuracy ?? 0,
      },
    }
  );
  return res.ok && res.data
    ? { ok: true, status: res.status, data: res.data }
    : { ok: false, status: res.status, offline: res.offline, error: res.error, data: localRecord };
}

export async function recordSongPerformance(
  songRef: string,
  payload: {
    instrument: InstrumentType;
    mode: 'learn' | 'practice' | 'performance';
    sectionName?: string | null;
    accuracyPct: number;
    correctNotes: number;
    timingIssues: number;
    missedNotes: number;
    durationSeconds: number;
    usedMicrophone: boolean;
  }
): Promise<ApiResult<SongPerformanceSummary>> {
  if (!getAuthToken()) {
    return { ok: false, status: 401, error: 'Guest session stored locally' };
  }
  const res = await requestJson<SongPerformanceSummary>(
    `/api/songs/${encodeURIComponent(songRef)}/performance`,
    {
      method: 'POST',
      body: {
        instrument_slug: toBackendInstrumentSlug(payload.instrument),
        mode: payload.mode,
        section_name: payload.sectionName ?? null,
        accuracy_pct: Math.round(payload.accuracyPct * 10) / 10,
        correct_notes: payload.correctNotes,
        timing_issues: payload.timingIssues,
        missed_notes: payload.missedNotes,
        duration_seconds: Math.max(0, Math.round(payload.durationSeconds)),
        used_microphone: payload.usedMicrophone,
      },
    }
  );
  return res;
}

export async function adminCreateLesson(
  payload: AdminCreateLessonPayload
): Promise<ApiResult<Record<string, unknown>>> {
  return requestJson<Record<string, unknown>>('/api/admin/lessons', {
    method: 'POST',
    body: payload,
  });
}

export async function adminCreateSong(
  payload: AdminCreateSongPayload
): Promise<ApiResult<Record<string, unknown>>> {
  return requestJson<Record<string, unknown>>('/api/admin/songs', {
    method: 'POST',
    body: payload,
  });
}

export async function adminCreateMedia(
  payload: AdminCreateMediaPayload
): Promise<ApiResult<Record<string, unknown>>> {
  return requestJson<Record<string, unknown>>('/api/admin/media', {
    method: 'POST',
    body: payload,
  });
}

export const vibexApiClient = {
  API_BASE_URL,
  getAuthToken,
  setAuthToken,
  loginBackendAccount,
  fetchSongs,
  fetchSongDetail,
  fetchRecentSongs,
  toggleSongFavorite,
  saveSongProgress,
  recordSongPerformance,
  getLocalSongProgressMap,
  saveLocalSongProgress,
  getLocalRecentSongIds,
  logPracticeSession,
  fetchProfileSummary,
  updateUserProfile,
  fetchProgress,
  saveLessonProgress,
  adminCreateLesson,
  adminCreateSong,
  adminCreateMedia,
  getLocalFavoriteSongIds,
  setLocalFavoriteSongIds,
  getLocalPracticeSessions,
  getSavedProfileAvatar,
  setSavedProfileAvatar,
};
