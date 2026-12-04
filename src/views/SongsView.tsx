/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { InstrumentType } from '../types/vibex';
import { SongArrangement, SongLearningMode, SongRecord } from '../types/songs';
import { GUITAR_SONG_LIBRARY } from '../data/guitarStructuredCurriculum';
import { INSTRUMENT_SONGS } from '../components/songs/MultiInstrumentSongStudio';
import {
  SongCatalogDto,
  getLocalFavoriteSongIds,
  getLocalRecentSongIds,
  getLocalSongProgressMap,
  toggleSongFavorite,
  vibexApiClient,
} from '../services/vibexApiClient';
import {
  FALLBACK_SONG_RECORDS,
  buildArrangementFromSimpleNotes,
} from '../services/songs/songCatalogFallback';
import { AudioAssetManager } from '../services/songs/AudioAssetManager';
import { recordSongPlayed } from '../services/recentlyPlayedService';
import { SongsLibrary, SongsCollectionTab } from '../components/songs/SongsLibrary';
import { SongDetails } from '../components/songs/SongDetails';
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

type ScreenStage = 'library' | 'details' | 'learning';

function normalizeInst(raw?: string): InstrumentType {
  const val = (raw || 'keyboard').toLowerCase();
  if (val === 'guitar') return 'guitar';
  if (val === 'violin') return 'violin';
  if (val === 'bansuri' || val === 'flute') return 'bansuri';
  return 'keyboard';
}

function buildLocalSeedRecords(): SongRecord[] {
  const map = new Map<string, SongRecord>();

  // 1. Rich multi-instrument fallback records (Tum Hi Ho etc.)
  for (const rec of FALLBACK_SONG_RECORDS) {
    map.set(rec.slug, rec);
  }

  // 2. Existing multi-instrument studio curriculum songs (Record<InstrumentType, SongItem[]>)
  for (const [rawInst, instList] of Object.entries(INSTRUMENT_SONGS)) {
    const inst = normalizeInst(rawInst);
    const meta = INSTRUMENT_UI_META[inst];
    for (const raw of instList) {
      if (map.has(raw.id)) continue;
      const arrangement = buildArrangementFromSimpleNotes(
        inst,
        raw.melodyNotes.map((n) => ({ name: n.name, freq: n.freq, durationMs: n.durationMs })),
        raw.tempoBpm
      );
      const diff = normalizeSongDifficulty(raw.difficulty);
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
        isPlayable: arrangement.is_playable,
        availableInstruments: [inst],
        durationSeconds: Math.max(45, Math.round(raw.melodyNotes.length * 1.4)),
        audioUrl: null,
        artworkUrl: null,
        gradient: getSongGradient(raw.id, inst),
        emoji: meta.emoji,
        stars: diff === 'Beginner' ? 1 : diff === 'Intermediate' ? 2 : 3,
        isFavorite: false,
        arrangements: { [inst]: arrangement },
      });
    }
  }

  // 3. Guitar curriculum songs
  const CHORD_FREQ_ROOT: Record<string, { name: string; freq: number }> = {
    G: { name: 'G3', freq: 196.0 },
    D: { name: 'D4', freq: 293.66 },
    Dsus4: { name: 'D4', freq: 293.66 },
    'D6/9': { name: 'D4', freq: 293.66 },
    Am: { name: 'A3', freq: 220.0 },
    A7sus4: { name: 'A3', freq: 220.0 },
    C: { name: 'C4', freq: 261.63 },
    Em: { name: 'E3', freq: 164.81 },
    Em7: { name: 'E3', freq: 164.81 },
    F: { name: 'F3', freq: 174.61 },
    E: { name: 'E3', freq: 164.81 },
  };

  for (const gs of GUITAR_SONG_LIBRARY) {
    if (map.has(gs.id)) continue;
    const seedNotes = gs.chords.flatMap((c) => {
      const root = CHORD_FREQ_ROOT[c] || { name: 'G3', freq: 196.0 };
      return [
        { name: root.name, freq: root.freq, durationMs: Math.round(60000 / gs.tempoBpm) },
        { name: root.name, freq: root.freq * 1.25, durationMs: Math.round(60000 / gs.tempoBpm) },
      ];
    });
    const arrangement = buildArrangementFromSimpleNotes('guitar', seedNotes, gs.tempoBpm);
    const diff = normalizeSongDifficulty(gs.difficulty);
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
      description: gs.description,
      hasLicensedRecording: false,
      isPlayable: arrangement.is_playable,
      availableInstruments: ['guitar'],
      durationSeconds: Math.max(60, Math.round(gs.chords.length * 16)),
      audioUrl: null,
      artworkUrl: null,
      gradient: getSongGradient(gs.id, 'guitar'),
      emoji: '🎸',
      stars: diff === 'Beginner' ? 1 : 2,
      isFavorite: false,
      arrangements: { guitar: arrangement },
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
    durationSeconds: dto.durationSeconds || existing?.durationSeconds || 90,
    audioUrl: dto.audioUrl ?? existing?.audioUrl ?? null,
    artworkUrl: dto.artworkUrl ?? existing?.artworkUrl ?? null,
    gradient: existing?.gradient || getSongGradient(slug, inst),
    emoji: existing?.emoji || meta.emoji,
    stars: dto.stars ?? existing?.stars ?? (diff === 'Beginner' ? 1 : diff === 'Intermediate' ? 2 : 3),
    isFavorite: Boolean(dto.isFavorite || existing?.isFavorite),
    arrangements,
    learningProgress: dto.learningProgress || existing?.learningProgress,
    recentPerformances: dto.recentPerformances || existing?.recentPerformances,
  };
}

export const SongsView: React.FC = () => {
  const seedRecords = useMemo(() => buildLocalSeedRecords(), []);
  const [songs, setSongs] = useState<SongRecord[]>(seedRecords);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [recentIds, setRecentIds] = useState<string[]>(() => getLocalRecentSongIds());

  // Library Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedInstrumentFilter, setSelectedInstrumentFilter] = useState<InstrumentType | 'all'>('all');
  const [selectedDifficultyFilter, setSelectedDifficultyFilter] = useState<
    'All' | 'Beginner' | 'Intermediate' | 'Advanced'
  >('All');
  const [collectionTab, setCollectionTab] = useState<SongsCollectionTab>('all');

  // Active Screen Flow: Library -> Details -> Learning Shell
  const [stage, setStage] = useState<ScreenStage>('library');
  const [activeSongSlug, setActiveSongSlug] = useState<string | null>(null);
  const [activeInstrument, setActiveInstrument] = useState<InstrumentType>('guitar');
  const [activeMode, setActiveMode] = useState<SongLearningMode>('practice');
  const [loadingDetail, setLoadingDetail] = useState(false);

  const loadCatalog = useCallback(async () => {
    setLoading(true);
    setError(null);
    const localFavs = new Set(getLocalFavoriteSongIds());
    const localProgress = getLocalSongProgressMap();

    const [listRes, recentRes] = await Promise.all([
      vibexApiClient.fetchSongs(),
      vibexApiClient.fetchRecentSongs(8),
    ]);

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

    // Hydrate local learning progress onto songs so progress bars reflect offline/guest work immediately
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

    if (recentRes.ok && recentRes.data && recentRes.data.length > 0) {
      const mergedRecent = Array.from(
        new Set([...recentRes.data.map((r) => r.slug || r.id), ...getLocalRecentSongIds()])
      );
      setRecentIds(mergedRecent);
    } else {
      setRecentIds(getLocalRecentSongIds());
    }

    setLoading(false);
  }, [seedRecords]);

  useEffect(() => {
    void loadCatalog();
  }, [loadCatalog]);

  const activeSong = useMemo(
    () => songs.find((s) => s.slug === activeSongSlug) || null,
    [songs, activeSongSlug]
  );

  // Hydrate full multi-instrument arrangements & section data from `/api/songs/detail/{slug}`
  const hydrateSongDetail = useCallback(async (song: SongRecord): Promise<SongRecord> => {
    setLoadingDetail(true);
    const res = await vibexApiClient.fetchSongDetail(song.slug);
    setLoadingDetail(false);
    if (res.ok && res.data) {
      const updated = mergeDtoWithBase(res.data, song);
      setSongs((prev) => prev.map((item) => (item.slug === updated.slug ? updated : item)));
      return updated;
    }
    return song;
  }, []);

  const handleOpenSongDetails = useCallback(
    async (song: SongRecord, preferredInstrument?: InstrumentType) => {
      const targetInst =
        preferredInstrument && song.availableInstruments.includes(preferredInstrument)
          ? preferredInstrument
          : song.availableInstruments[0] || song.instrument;
      setActiveSongSlug(song.slug);
      setActiveInstrument(targetInst);
      setStage('details');
      void hydrateSongDetail(song);
    },
    [hydrateSongDetail]
  );

  const handleLaunchLearning = useCallback(
    async (song: SongRecord, instrument: InstrumentType, mode: SongLearningMode) => {
      setActiveSongSlug(song.slug);
      setActiveInstrument(instrument);
      setActiveMode(mode);

      // Update Home Recently Played strip + local recent list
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
      setRecentIds((prev) => [song.slug, ...prev.filter((id) => id !== song.slug)].slice(0, 10));

      // Hydrate arrangement before entering learning shell if arrangement isn't loaded yet
      if (!song.arrangements?.[instrument]) {
        const hydrated = await hydrateSongDetail(song);
        if (!hydrated.arrangements?.[instrument]) {
          // Ensure a structured fallback arrangement always exists if backend only had another instrument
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
      }

      setStage('learning');
    },
    [hydrateSongDetail]
  );

  const handleToggleFavorite = useCallback(async (songId: string) => {
    setSongs((prev) =>
      prev.map((s) => (s.id === songId || s.slug === songId ? { ...s, isFavorite: !s.isFavorite } : s))
    );
    await toggleSongFavorite(songId);
  }, []);

  const progressBySongId = useMemo(() => {
    const out: Record<string, number> = {};
    for (const song of songs) {
      const lpMap = song.learningProgress || {};
      let bestPct = 0;
      for (const inst of song.availableInstruments) {
        const lp = lpMap[inst];
        const totalSecCount = song.arrangements?.[inst]?.sections?.length || 4;
        if (lp) {
          const pct = Math.min(100, ((lp.completed_sections?.length || 0) / totalSecCount) * 100);
          bestPct = Math.max(bestPct, pct);
        }
      }
      if (bestPct > 0) out[song.id] = bestPct;
    }
    return out;
  }, [songs]);

  return (
    <div className="min-h-full w-full" data-testid="songs-view-root">
      {stage === 'library' && (
        <SongsLibrary
          songs={songs}
          recentSongIds={recentIds}
          loading={loading}
          error={error}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedInstrument={selectedInstrumentFilter}
          onSelectInstrument={setSelectedInstrumentFilter}
          selectedDifficulty={selectedDifficultyFilter}
          onSelectDifficulty={setSelectedDifficultyFilter}
          collectionTab={collectionTab}
          onCollectionTabChange={setCollectionTab}
          progressBySongId={progressBySongId}
          onOpenSong={(song, inst) => void handleOpenSongDetails(song, inst)}
          onQuickPlay={(song, inst) => void handleLaunchLearning(song, inst, 'practice')}
          onToggleFavorite={(id) => void handleToggleFavorite(id)}
          onRetryLoad={() => void loadCatalog()}
        />
      )}

      {stage === 'details' && activeSong && (
        <SongDetails
          song={activeSong}
          selectedInstrument={activeInstrument}
          selectedMode={activeMode}
          loadingDetail={loadingDetail}
          onSelectInstrument={setActiveInstrument}
          onSelectMode={setActiveMode}
          onBack={() => setStage('library')}
          onToggleFavorite={(id) => void handleToggleFavorite(id)}
          onLaunchLearning={(inst, mode) => void handleLaunchLearning(activeSong, inst, mode)}
        />
      )}

      {stage === 'learning' && activeSong && (
        <SongLearningShell
          song={activeSong}
          initialInstrument={activeInstrument}
          initialMode={activeMode}
          onExit={() => {
            setStage('details');
            void hydrateSongDetail(activeSong);
          }}
          onSwitchInstrument={(nextInst) => setActiveInstrument(nextInst)}
        />
      )}
    </div>
  );
};
