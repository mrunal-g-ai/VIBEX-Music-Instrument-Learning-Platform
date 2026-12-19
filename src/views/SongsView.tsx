/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { InstrumentType } from '../types/vibex';
import { useInstrument } from '../contexts/InstrumentContext';
import { SongArrangement, SongLearningMode, SongRecord } from '../types/songs';
import { GUITAR_SONG_LIBRARY } from '../data/guitarStructuredCurriculum';
import { INSTRUMENT_SONGS } from '../components/songs/MultiInstrumentSongStudio';
import {
  SongCatalogDto,
  getLocalFavoriteSongIds,
  getLocalSongProgressMap,
  toggleSongFavorite,
  vibexApiClient,
} from '../services/vibexApiClient';
import {
  FALLBACK_SONG_RECORDS,
  buildArrangementFromSimpleNotes,
} from '../services/songs/songCatalogFallback';
import {
  EXTRA_GUITAR_FALLBACK_RECORDS,
  VERIFIED_GUITAR_ARRANGEMENTS_BY_SLUG,
  getArrangementDurationSeconds,
} from '../services/songs/guitarSongArrangements';
import { AudioAssetManager } from '../services/songs/AudioAssetManager';
import { recordSongPlayed } from '../services/recentlyPlayedService';
import { SongsLibrary, SongsCollectionTab } from '../components/songs/SongsLibrary';
import { SongLearningShell } from '../components/songs/SongLearningShell';
import {
  INSTRUMENT_UI_META,
  getSongGradient,
  normalizeSongDifficulty,
} from '../components/songs/songUiHelpers';

export interface UnifiedSongEntry {
  id: string;
  title: string;
  artist: string;
  instrument: InstrumentType;
  instrumentLabel: string;
  emoji: string;
  difficultyLabel: 'Easy' | 'Medium' | 'Advanced';
  category: string;
  stars: number;
  tempoBpm: number;
  durationSeconds: number;
  gradient: string;
  artworkUrl?: string | null;
  audioUrl?: string | null;
}

type ScreenStage = 'library' | 'learning';

function normalizeInst(raw?: string): InstrumentType {
  const val = (raw || 'keyboard').toLowerCase();
  if (val === 'guitar') return 'guitar';
  if (val === 'violin') return 'violin';
  if (val === 'bansuri' || val === 'flute') return 'bansuri';
  return 'keyboard';
}

function buildLocalSeedRecords(): SongRecord[] {
  const map = new Map<string, SongRecord>();

  // 1. Rich multi-instrument fallback records (Tum Hi Ho etc.) & verified extra Guitar songs
  for (const rec of FALLBACK_SONG_RECORDS) {
    map.set(rec.slug, {
      ...rec,
      guitarDurationSeconds:
        rec.guitarDurationSeconds ?? getArrangementDurationSeconds(rec.arrangements?.guitar) ?? undefined,
    });
  }
  for (const rec of EXTRA_GUITAR_FALLBACK_RECORDS) {
    map.set(rec.slug, rec);
  }

  // 2. Existing multi-instrument studio curriculum songs (Record<InstrumentType, SongItem[]>)
  for (const [rawInst, instList] of Object.entries(INSTRUMENT_SONGS)) {
    const inst = normalizeInst(rawInst);
    const meta = INSTRUMENT_UI_META[inst];
    for (const raw of instList) {
      if (map.has(raw.id)) continue;
      // Strictly avoid building approximate guitar tablature when verified guitar data isn't defined
      const verifiedGuitar =
        inst === 'guitar' ? VERIFIED_GUITAR_ARRANGEMENTS_BY_SLUG[raw.id] : undefined;
      const arrangement =
        inst === 'guitar'
          ? verifiedGuitar
          : buildArrangementFromSimpleNotes(
              inst,
              raw.melodyNotes.map((n) => ({ name: n.name, freq: n.freq, durationMs: n.durationMs })),
              raw.tempoBpm
            );
      const diff = normalizeSongDifficulty(raw.difficulty);
      const guitarDur = inst === 'guitar' ? getArrangementDurationSeconds(arrangement) : null;
      map.set(raw.id, {
        id: raw.id,
        slug: raw.id,
        title: raw.title,
        artist: raw.composer,
        instrument: inst,
        instrumentLabel: meta.label,
        difficulty: diff,
        category: inst === 'bansuri' ? 'Classical' : 'Practice',
        mood: 'Inspiring',
        bpm: raw.tempoBpm,
        timeSignature: '4/4',
        musicalKey: raw.keyOrScale || 'C Major',
        featured: raw.id === 'kb-song-2' || raw.id === 'ban-song-1',
        description: raw.description,
        hasLicensedRecording: false,
        isPlayable: Boolean(arrangement?.is_playable),
        availableInstruments: arrangement?.is_playable ? [inst] : [],
        durationSeconds: guitarDur ?? Math.max(45, Math.round(raw.melodyNotes.length * 1.4)),
        guitarDurationSeconds: guitarDur ?? undefined,
        audioUrl: null,
        artworkUrl: null,
        gradient: getSongGradient(raw.id, inst),
        emoji: meta.emoji,
        stars: diff === 'Beginner' ? 1 : diff === 'Intermediate' ? 2 : 3,
        isFavorite: false,
        arrangements: arrangement ? { [inst]: arrangement } : {},
      });
    }
  }

  // 3. Guitar curriculum library metadata (honestly mark unarranged songs as incomplete — zero fake fabrication)
  for (const gs of GUITAR_SONG_LIBRARY) {
    if (map.has(gs.id)) continue;
    const verifiedGuitar = VERIFIED_GUITAR_ARRANGEMENTS_BY_SLUG[gs.id];
    const diff = normalizeSongDifficulty(gs.difficulty);
    const guitarDur = getArrangementDurationSeconds(verifiedGuitar);
    const hasVerified = Boolean(verifiedGuitar && verifiedGuitar.notes.length > 0);
    map.set(gs.id, {
      id: gs.id,
      slug: gs.id,
      title: gs.title,
      artist: gs.artist,
      instrument: 'guitar',
      instrumentLabel: 'Guitar',
      difficulty: diff,
      category: 'Practice',
      mood: 'Acoustic',
      bpm: gs.tempoBpm,
      timeSignature: gs.timeSignature || '4/4',
      musicalKey: gs.chords?.[0] || 'G Major',
      featured: gs.id === 'song_knockin',
      description: hasVerified
        ? gs.description
        : `${gs.description} (Guitar tablature arrangement incomplete — awaiting verified full-song notes.)`,
      hasLicensedRecording: false,
      isPlayable: hasVerified,
      availableInstruments: hasVerified ? ['guitar'] : [],
      durationSeconds: guitarDur ?? 0,
      guitarDurationSeconds: guitarDur ?? undefined,
      audioUrl: null,
      artworkUrl: null,
      gradient: getSongGradient(gs.id, 'guitar'),
      emoji: '🎸',
      stars: diff === 'Beginner' ? 1 : 2,
      isFavorite: false,
      arrangements: verifiedGuitar ? { guitar: verifiedGuitar } : {},
    });
  }

  return Array.from(map.values());
}

function mergeDtoWithBase(
  dto: SongCatalogDto,
  existing?: SongRecord
): SongRecord {
  const inst = normalizeInst(String(dto.instrument));
  const meta = INSTRUMENT_UI_META[inst];
  const slug = dto.slug || dto.id || existing?.slug || `song_${dto.title.toLowerCase().replace(/\s+/g, '_')}`;
  const diff = normalizeSongDifficulty(dto.difficulty || existing?.difficulty);
  const avail =
    dto.availableInstruments && dto.availableInstruments.length > 0
      ? dto.availableInstruments
      : existing?.availableInstruments || [inst];

  let arrangements = existing?.arrangements || {};
  if (dto.arrangements && Object.keys(dto.arrangements).length > 0) {
    arrangements = { ...arrangements, ...dto.arrangements };
  } else if (dto.melodyNotes && dto.melodyNotes.length > 0 && !arrangements[inst]) {
    arrangements = {
      ...arrangements,
      [inst]: buildArrangementFromSimpleNotes(inst, dto.melodyNotes, dto.tempoBpm || 90),
    };
  }

  const primaryArr = arrangements[inst];
  const playCheck = AudioAssetManager.getInstance().checkPlayable(
    {
      audioUrl: dto.audioUrl ?? existing?.audioUrl,
      hasLicensedRecording: Boolean(dto.hasLicensedRecording ?? existing?.hasLicensedRecording),
    },
    primaryArr
  );

  const isPlayable =
    typeof dto.isPlayable === 'boolean'
      ? dto.isPlayable
      : playCheck.playable || avail.length > 0;

  return {
    id: slug,
    backendId: dto.backendId ?? existing?.backendId,
    slug,
    title: dto.title || existing?.title || 'Untitled Song',
    artist: dto.artist || existing?.artist || 'Traditional',
    instrument: inst,
    instrumentLabel: meta.label,
    difficulty: diff,
    category: dto.category || existing?.category || 'Practice',
    mood: dto.mood || existing?.mood || 'Inspiring',
    bpm: dto.tempoBpm || existing?.bpm || 90,
    timeSignature: existing?.timeSignature || '4/4',
    musicalKey: dto.musicalKey || existing?.musicalKey || 'C Major',
    featured: Boolean(dto.featured || existing?.featured),
    description: dto.description || existing?.description || '',
    hasLicensedRecording: Boolean(dto.hasLicensedRecording ?? existing?.hasLicensedRecording),
    isPlayable,
    availableInstruments: Array.from(new Set(avail)),
    durationSeconds: dto.durationSeconds ?? existing?.durationSeconds ?? 90,
    guitarDurationSeconds:
      dto.guitarDurationSeconds ??
      existing?.guitarDurationSeconds ??
      getArrangementDurationSeconds(arrangements.guitar) ??
      undefined,
    audioUrl: dto.audioUrl ?? existing?.audioUrl ?? null,
    artworkUrl: dto.artworkUrl ?? existing?.artworkUrl ?? null,
    gradient: existing?.gradient || getSongGradient(slug, inst),
    emoji: existing?.emoji || meta.emoji,
    stars: dto.stars ?? existing?.stars ?? (diff === 'Beginner' ? 1 : diff === 'Intermediate' ? 2 : 3),
    isFavorite: Boolean(dto.isFavorite || existing?.isFavorite),
    requiredSwaras: existing?.requiredSwaras,
    taal: existing?.taal,
    suggestedLessonMilestone: existing?.suggestedLessonMilestone,
    fingeringInstructions: existing?.fingeringInstructions,
    authorizedNotationUrl: existing?.authorizedNotationUrl,
    authorizedNotationLabel: existing?.authorizedNotationLabel,
    notationStatus: existing?.notationStatus,
    notationWarning: existing?.notationWarning,
    pianoVersions: existing?.pianoVersions,
    sargamDisplayLines: existing?.sargamDisplayLines,
    arrangements,
    learningProgress: dto.learningProgress || existing?.learningProgress,
    recentPerformances: dto.recentPerformances || existing?.recentPerformances,
  };
}

interface SongsViewProps {
  initialSongId?: string | null;
  onConsumedInitialSong?: () => void;
}

export const SongsView: React.FC<SongsViewProps> = ({
  initialSongId = null,
  onConsumedInitialSong,
}) => {
  const { activeInstrument } = useInstrument();
  const seedRecords = useMemo(() => buildLocalSeedRecords(), []);
  const [songs, setSongs] = useState<SongRecord[]>(seedRecords);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const prevInstrumentRef = useRef<InstrumentType>(activeInstrument);

  // Library Filters (All Songs & Favorites + Search; never switch primary instrument here)
  const [searchQuery, setSearchQuery] = useState('');
  const [collectionTab, setCollectionTab] = useState<SongsCollectionTab>('all');

  // Active Screen Flow: Library -> Direct Instrument Song Learning (no intermediate details screen)
  const [stage, setStage] = useState<ScreenStage>('library');
  const [activeSongSlug, setActiveSongSlug] = useState<string | null>(null);
  const [activeMode] = useState<SongLearningMode>('practice');

  const loadCatalog = useCallback(async () => {
    setLoading(true);
    setError(null);
    const localFavs = new Set(getLocalFavoriteSongIds());
    const localProgress = getLocalSongProgressMap();

    const listRes = await vibexApiClient.fetchSongs({ instrument: activeInstrument });

    const bySlug = new Map<string, SongRecord>();
    for (const s of seedRecords) {
      bySlug.set(s.slug, {
        ...s,
        isFavorite: localFavs.has(s.slug) || localFavs.has(s.id),
      });
    }

    if (listRes.ok && listRes.data) {
      for (const dto of listRes.data) {
        const key = dto.slug || dto.id;
        const merged = mergeDtoWithBase(dto, bySlug.get(key));
        merged.isFavorite =
          Boolean(dto.isFavorite) || localFavs.has(merged.slug) || localFavs.has(String(merged.backendId ?? ''));
        bySlug.set(merged.slug, merged);
      }
    } else if (listRes.error && !listRes.offline) {
      setError(`Showing built-in arrangements (${listRes.error})`);
    }

    // Hydrate local learning progress onto songs scoped per instrument
    for (const song of bySlug.values()) {
      const lp: SongRecord['learningProgress'] = { ...song.learningProgress };
      (['guitar', 'keyboard', 'violin', 'bansuri'] as InstrumentType[]).forEach((inst) => {
        const stored = localProgress[`${song.slug}:${inst}`];
        if (stored && !lp[inst]) {
          lp[inst] = stored;
        }
      });
      song.learningProgress = lp;
    }

    setSongs(Array.from(bySlug.values()));
    setLoading(false);
  }, [seedRecords, activeInstrument]);

  // Reset active detail/learning state ONLY when primary instrument switches
  useEffect(() => {
    if (prevInstrumentRef.current !== activeInstrument) {
      prevInstrumentRef.current = activeInstrument;
      setStage('library');
      setActiveSongSlug(null);
    }
    void loadCatalog();
  }, [loadCatalog, activeInstrument]);

  const activeSong = useMemo(
    () => songs.find((s) => s.slug === activeSongSlug) || null,
    [songs, activeSongSlug]
  );

  // Hydrate full arrangement & section data from `/api/songs/detail/{slug}`
  const hydrateSongDetail = useCallback(async (song: SongRecord): Promise<SongRecord> => {
    const res = await vibexApiClient.fetchSongDetail(song.slug);
    if (res.ok && res.data) {
      const updated = mergeDtoWithBase(res.data, song);
      setSongs((prev) => prev.map((item) => (item.slug === updated.slug ? updated : item)));
      return updated;
    }
    return song;
  }, []);

  const handleLaunchLearning = useCallback(
    async (song: SongRecord, mode: SongLearningMode = 'practice') => {
      const instrument = activeInstrument;
      setActiveSongSlug(song.slug);

      // Update Home Recently Played strip + local recent list scoped to activeInstrument
      const meta = INSTRUMENT_UI_META[instrument];
      recordSongPlayed({
        id: song.slug,
        title: song.title,
        artist: song.artist,
        instrument,
        difficulty: song.difficulty,
        artworkGradient: song.gradient,
        artworkEmoji: song.emoji || meta.emoji,
      });

      // Open song learning immediately when arrangement is already available or song uses an authorized external notation reference
      if (song.arrangements?.[instrument] || song.notationStatus === 'external_reference') {
        setStage('learning');
        void hydrateSongDetail(song);
        return;
      }

      const hydrated = await hydrateSongDetail(song);
      if (instrument !== 'guitar' && !hydrated.arrangements?.[instrument]) {
        const anyArr = Object.values(hydrated.arrangements || {})[0] as SongArrangement | undefined;
        if (anyArr?.notes?.length) {
          const synthesized = buildArrangementFromSimpleNotes(
            instrument,
            anyArr.notes.map((n) => ({
              name: n.pitch,
              freq: n.freq,
              durationMs: Math.round(n.durationSec * 1000),
            })),
            anyArr.tempo_bpm
          );
          setSongs((prev) =>
            prev.map((item) =>
              item.slug === hydrated.slug
                ? { ...item, arrangements: { ...item.arrangements, [instrument]: synthesized } }
                : item
            )
          );
        }
      }

      setStage('learning');
    },
    [hydrateSongDetail, activeInstrument]
  );

  // Automatically open an exact recommended song when navigated from a milestone lesson
  useEffect(() => {
    if (!initialSongId) return;
    const match =
      songs.find((s) => s.id === initialSongId || s.slug === initialSongId) ||
      seedRecords.find((s) => s.id === initialSongId || s.slug === initialSongId);
    if (match) {
      onConsumedInitialSong?.();
      void handleLaunchLearning(match, 'practice');
    }
  }, [initialSongId, songs, seedRecords, handleLaunchLearning, onConsumedInitialSong]);

  const handleToggleFavorite = useCallback(async (songId: string) => {
    setSongs((prev) =>
      prev.map((s) => (s.id === songId || s.slug === songId ? { ...s, isFavorite: !s.isFavorite } : s))
    );
    await toggleSongFavorite(songId);
  }, []);

  const progressBySongId = useMemo(() => {
    const out: Record<string, number> = {};
    for (const song of songs) {
      const lp = song.learningProgress?.[activeInstrument];
      const totalSecCount = song.arrangements?.[activeInstrument]?.sections?.length || 4;
      if (lp) {
        const pct = Math.min(100, ((lp.completed_sections?.length || 0) / totalSecCount) * 100);
        if (pct > 0) out[song.id] = pct;
      }
    }
    return out;
  }, [songs, activeInstrument]);

  return (
    <div className="min-h-full w-full" data-testid="songs-view-root">
      {stage === 'library' && (
        <SongsLibrary
          songs={songs}
          activeInstrument={activeInstrument}
          loading={loading}
          error={error}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          collectionTab={collectionTab}
          onCollectionTabChange={setCollectionTab}
          progressBySongId={progressBySongId}
          onOpenSong={(song) => void handleLaunchLearning(song, 'practice')}
          onToggleFavorite={(id) => void handleToggleFavorite(id)}
          onRetryLoad={() => void loadCatalog()}
        />
      )}

      {stage === 'learning' && activeSong && (
        <SongLearningShell
          song={activeSong}
          initialInstrument={activeInstrument}
          initialMode={activeMode}
          onExit={() => {
            setStage('library');
            void loadCatalog();
          }}
        />
      )}
    </div>
  );
};
