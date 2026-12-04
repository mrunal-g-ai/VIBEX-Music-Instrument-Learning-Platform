/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useInstrument } from '../contexts/InstrumentContext';
import { UnifiedKingdomProgressService } from '../services/unifiedKingdomProgressService';
import { getAllKingdoms } from '../data/kingdoms/kingdomRegistry';
import { getAllInstrumentThemes, VIBEX_SIX_COLOR_SWATCHES } from '../theme/instrumentThemes';
import { GUITAR_SONG_LIBRARY } from '../data/guitarStructuredCurriculum';
import { INSTRUMENT_SONGS } from '../components/songs/MultiInstrumentSongStudio';
import { InstrumentType } from '../types/vibex';
import {
  vibexApiClient,
  ProfileSummaryDto,
  PracticeSessionRecord,
} from '../services/vibexApiClient';
import {
  INSTRUMENT_PREFERENCE_LIST,
  getInstrumentPreferenceMeta,
} from '../services/instrumentPreferenceService';
import { OfficialMentorSprite } from '../components/common/OfficialMentorSprite';
import { AdminContentModal } from '../components/admin/AdminContentModal';
import {
  Settings,
  Star,
  Award,
  Flame,
  BookOpen,
  Music,
  LogOut,
  CheckCircle2,
  Shield,
  ShieldCheck,
  Heart,
  Clock,
  Save,
  Sparkles,
  Lock,
  User as UserIcon,
  ArrowRight,
  AlertCircle,
  RefreshCw,
  X,
} from 'lucide-react';

interface ProfileViewProps {
  streakCount: number;
}

const CREAM_CARD_STYLE: React.CSSProperties = {
  background: 'rgba(255, 249, 253, 0.96)',
  color: '#2D2654',
  borderRadius: '26px',
  border: '1px solid rgba(255, 255, 255, 0.92)',
  boxShadow: '0 12px 28px rgba(34, 22, 88, 0.22), inset 0 2px 0 rgba(255, 255, 255, 0.95)',
};

const INSTRUMENT_PROGRESS_META: Array<{
  id: InstrumentType;
  label: string;
  emoji: string;
  barColor: string;
}> = [
  { id: 'keyboard', label: 'Piano', emoji: '🎹', barColor: '#F4607B' },
  { id: 'guitar', label: 'Guitar', emoji: '🎸', barColor: '#F99E85' },
  { id: 'violin', label: 'Violin', emoji: '🎻', barColor: '#594EAD' },
  { id: 'bansuri', label: 'Bansuri', emoji: '🪈', barColor: '#78C681' },
];

const AVATAR_OPTIONS = [
  { id: 'vibe-portrait', label: 'Vibe Portrait', src: '/assets/characters/vibe-portrait.png' },
  { id: 'echo-portrait', label: 'Echo Portrait', src: '/assets/characters/echo-portrait.png' },
  { id: 'vibe-chibi', label: 'Vibe Chibi', src: '/assets/characters/vibe-chibi-playing.png' },
  { id: 'echo-chibi', label: 'Echo Chibi', src: '/assets/characters/echo-chibi-playing.png' },
];

const FEATURED_SONG_LOOKUP: Record<string, { title: string; artist: string; instrument: string }> = {
  'featured-twinkle': { title: 'Twinkle Twinkle Little Star', artist: 'Traditional Lullaby', instrument: 'Piano' },
  'featured-happy-birthday': { title: 'Happy Birthday', artist: 'Classic Celebration', instrument: 'Piano' },
  'featured-fur-elise': { title: 'Fur Elise (Simplified)', artist: 'Ludwig van Beethoven', instrument: 'Piano' },
  'featured-morning-sunrise': { title: 'Morning Sunrise (Raga Bhupali)', artist: 'Bansuri Raga Dawn', instrument: 'Bansuri' },
  'featured-river-flows': { title: 'River Flows in You (Easy)', artist: 'Yiruma Arrangement', instrument: 'Violin' },
};

export const ProfileView: React.FC<ProfileViewProps> = ({ streakCount }) => {
  const { onboardingData, login, logout } = useAuth();
  const {
    activeInstrument,
    changeInstrumentFromProfile,
    isSwitchingInstrument,
    switchError,
    theme,
  } = useInstrument();

  const [showSettings, setShowSettings] = useState<boolean>(false);
  const [showChangeInstrumentModal, setShowChangeInstrumentModal] = useState<boolean>(false);
  const [pendingInstrument, setPendingInstrument] = useState<InstrumentType | null>(null);
  const [instrumentSwitchNotice, setInstrumentSwitchNotice] = useState<string | null>(null);
  const [showAdminModal, setShowAdminModal] = useState<boolean>(false);
  const [backendProfile, setBackendProfile] = useState<ProfileSummaryDto | null>(null);
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() =>
    vibexApiClient.getLocalFavoriteSongIds()
  );
  const [practiceSessions, setPracticeSessions] = useState<PracticeSessionRecord[]>(() =>
    vibexApiClient.getLocalPracticeSessions()
  );

  // Avatar choice (defaults to Vibe for piano/guitar, Echo for violin/bansuri)
  const defaultAvatar =
    activeInstrument === 'violin' || activeInstrument === 'bansuri'
      ? '/assets/characters/echo-portrait.png'
      : '/assets/characters/vibe-portrait.png';
  const [avatarUrl, setAvatarUrl] = useState<string>(
    () => vibexApiClient.getSavedProfileAvatar() || defaultAvatar
  );
  const [avatarLoadError, setAvatarLoadError] = useState<boolean>(false);

  // Edit Display Name State
  const initialName = onboardingData?.name?.trim() || 'Music Explorer';
  const [editName, setEditName] = useState<string>(initialName);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  // Sync favourites & practice sessions live
  useEffect(() => {
    const syncFavs = () => setFavoriteIds(vibexApiClient.getLocalFavoriteSongIds());
    const syncSessions = () => setPracticeSessions(vibexApiClient.getLocalPracticeSessions());
    window.addEventListener('vibex:favorites-updated', syncFavs);
    window.addEventListener('vibex:practice-updated', syncSessions);
    return () => {
      window.removeEventListener('vibex:favorites-updated', syncFavs);
      window.removeEventListener('vibex:practice-updated', syncSessions);
    };
  }, []);

  // Load backend profile summary (graceful offline fallback)
  useEffect(() => {
    let active = true;
    (async () => {
      const res = await vibexApiClient.fetchProfileSummary();
      if (!active) return;
      if (res.ok && res.data) {
        setBackendProfile(res.data);
        if (res.data.name && !onboardingData?.name) {
          setEditName(res.data.name);
        }
      }
    })();
    return () => {
      active = false;
    };
  }, [onboardingData?.name]);

  // Honest real progress directly from UnifiedKingdomProgressService
  const progressService = UnifiedKingdomProgressService.getInstance();
  const pianoStats = progressService.getInstrumentStats('keyboard');
  const guitarStats = progressService.getInstrumentStats('guitar');
  const violinStats = progressService.getInstrumentStats('violin');
  const bansuriStats = progressService.getInstrumentStats('bansuri');

  const statsByInstrument: Record<
    InstrumentType,
    ReturnType<typeof progressService.getInstrumentStats>
  > = {
    keyboard: pianoStats,
    guitar: guitarStats,
    violin: violinStats,
    bansuri: bansuriStats,
  };

  const localLessonsCompleted =
    pianoStats.completedCount +
    guitarStats.completedCount +
    violinStats.completedCount +
    bansuriStats.completedCount;

  const localStarsEarned =
    pianoStats.totalStars +
    guitarStats.totalStars +
    violinStats.totalStars +
    bansuriStats.totalStars;

  const practicedInstrumentSet = new Set<string>(practiceSessions.map((s) => s.instrument));
  const localInstrumentsExplored = (
    ['keyboard', 'guitar', 'violin', 'bansuri'] as InstrumentType[]
  ).filter(
    (inst) => statsByInstrument[inst].completedCount > 0 || practicedInstrumentSet.has(inst)
  ).length;

  const totalLessonsCompleted = Math.max(
    localLessonsCompleted,
    backendProfile?.lessonsCompleted ?? 0
  );
  const totalStarsEarned = Math.max(localStarsEarned, backendProfile?.starsEarned ?? 0);
  const instrumentsExplored = Math.max(
    localInstrumentsExplored,
    backendProfile?.instrumentsExplored ?? 0
  );

  // Honest Day Streak: zero when no lessons/practice exist (never display fake demo streak!)
  const hasRealActivity = totalLessonsCompleted > 0 || practiceSessions.length > 0;
  const honestDayStreak =
    backendProfile !== null
      ? backendProfile.streakDays
      : hasRealActivity
      ? Math.max(1, Math.min(streakCount || 1, pianoStats.streakDays || 1))
      : 0;

  const totalXp = Math.max(pianoStats.totalXp, backendProfile?.totalXp ?? 0);
  const xpPerLevel = 500;
  const currentLevel = Math.floor(totalXp / xpPerLevel) + 1;
  const currentLevelXp = totalXp % xpPerLevel;
  const xpPercent = Math.min(100, Math.round((currentLevelXp / xpPerLevel) * 100));

  const allBossBadges = [
    ...pianoStats.bossBadges,
    ...guitarStats.bossBadges,
    ...violinStats.bossBadges,
    ...bansuriStats.bossBadges,
  ];

  // Collect real recently completed lessons across all 4 kingdoms
  const recentlyCompletedLessons = useMemo(() => {
    const items: Array<{
      id: string;
      title: string;
      instrumentLabel: string;
      stars: number;
      accuracy: number;
      completedAt: string;
    }> = [];

    const kingdoms = getAllKingdoms();
    kingdoms.forEach((k) => {
      k.lessons.forEach((lesson) => {
        const entry = progressService.getLessonProgress(lesson.id);
        if (entry) {
          items.push({
            id: lesson.id,
            title: lesson.title,
            instrumentLabel: k.name,
            stars: entry.stars,
            accuracy: entry.bestAccuracy,
            completedAt: entry.completedAt,
          });
        }
      });
    });

    return items
      .sort((a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime())
      .slice(0, 6);
  }, [progressService, totalLessonsCompleted]);

  // Resolve favourite song metadata from all local catalogs
  const favoriteSongEntries = useMemo(() => {
    const lookup = new Map<string, { id: string; title: string; artist: string; instrument: string }>();
    Object.entries(FEATURED_SONG_LOOKUP).forEach(([id, info]) => {
      lookup.set(id, { id, ...info });
    });
    GUITAR_SONG_LIBRARY.forEach((s) => {
      lookup.set(s.id, { id: s.id, title: s.title, artist: s.artist, instrument: 'Guitar' });
    });
    (['keyboard', 'guitar', 'violin', 'bansuri'] as InstrumentType[]).forEach((inst) => {
      const label =
        inst === 'keyboard'
          ? 'Piano'
          : inst === 'guitar'
          ? 'Guitar'
          : inst === 'violin'
          ? 'Violin'
          : 'Bansuri';
      (INSTRUMENT_SONGS[inst] || []).forEach((s) => {
        lookup.set(s.id, { id: s.id, title: s.title, artist: s.composer, instrument: label });
      });
    });

    return favoriteIds.map((id) => {
      return (
        lookup.get(id) || {
          id,
          title: id,
          artist: 'VIBEX Song Catalog',
          instrument: 'Music',
        }
      );
    });
  }, [favoriteIds]);

  // Honest Achievements (real unlock checks — zero fake unlocked demos)
  const achievements = useMemo(() => {
    return [
      {
        id: 'ach_first_lesson',
        title: 'First Melody Complete',
        description: 'Complete your first interactive lesson on any instrument map.',
        unlocked: totalLessonsCompleted >= 1,
      },
      {
        id: 'ach_practice_starter',
        title: 'Studio Dedicated',
        description: 'Log a timed practice session in the Practice Studio.',
        unlocked: practiceSessions.length >= 1,
      },
      {
        id: 'ach_star_collector',
        title: 'Rising Star (10+ Stars)',
        description: 'Earn 10 or more mastery stars across lessons.',
        unlocked: totalStarsEarned >= 10,
      },
      {
        id: 'ach_multi_explorer',
        title: 'Multi-Instrument Explorer',
        description: 'Practice or complete lessons across 2 or more instruments.',
        unlocked: instrumentsExplored >= 2,
      },
      ...allBossBadges.map((b) => ({
        id: b.id,
        title: b.title,
        description: 'Kingdom Boss Challenge mastered!',
        unlocked: true,
      })),
    ];
  }, [
    totalLessonsCompleted,
    practiceSessions.length,
    totalStarsEarned,
    instrumentsExplored,
    allBossBadges,
  ]);

  const unlockedAchievementsCount = achievements.filter((a) => a.unlocked).length;

  const displayName = onboardingData?.name?.trim() || backendProfile?.name || 'Music Explorer';
  const subtitle = onboardingData?.experienceLevel
    ? `${onboardingData.experienceLevel} · ${theme.kingdomName}`
    : theme.kingdomName;

  const isAdminUser = backendProfile?.role === 'admin';
  const activeMeta = getInstrumentPreferenceMeta(activeInstrument);

  const handleConfirmInstrumentSwitch = async () => {
    if (!pendingInstrument || pendingInstrument === activeInstrument) return;
    const prevLabel = activeMeta.label;
    const nextMeta = getInstrumentPreferenceMeta(pendingInstrument);
    const res = await changeInstrumentFromProfile(pendingInstrument);
    if (res.ok) {
      setShowChangeInstrumentModal(false);
      setPendingInstrument(null);
      setInstrumentSwitchNotice(
        `Switched primary instrument to ${nextMeta.label} (${nextMeta.mentorName}). Your ${prevLabel} progress remains saved.`
      );
      const refreshed = await vibexApiClient.fetchProfileSummary();
      if (refreshed.ok && refreshed.data) {
        setBackendProfile(refreshed.data);
      }
      window.setTimeout(() => setInstrumentSwitchNotice(null), 5000);
    }
  };

  const handleSaveProfileName = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = editName.trim();
    if (!cleaned) return;

    login({
      name: cleaned,
      experienceLevel: onboardingData?.experienceLevel || 'Beginner',
      primaryGoal: onboardingData?.primaryGoal || 'Play Songs',
      practiceDuration: onboardingData?.practiceDuration || '15 min/day',
    });

    const res = await vibexApiClient.updateUserProfile({
      name: cleaned,
      avatar: avatarUrl,
      active_instrument: activeInstrument,
    });

    setSaveMessage(
      res.ok
        ? 'Profile name updated & synced with server.'
        : 'Profile name updated locally.'
    );
    window.setTimeout(() => setSaveMessage(null), 3500);
  };

  const handleChooseAvatar = (src: string) => {
    setAvatarLoadError(false);
    setAvatarUrl(src);
    vibexApiClient.setSavedProfileAvatar(src);
  };

  const handleRemoveFavorite = async (songId: string) => {
    await vibexApiClient.toggleSongFavorite(songId);
    setFavoriteIds(vibexApiClient.getLocalFavoriteSongIds());
  };

  const statBoxes = [
    {
      label: 'Lessons Completed',
      value: totalLessonsCompleted,
      icon: <BookOpen className="w-4 h-4 text-[#F4607B]" />,
      tint: '#FFF0F3',
    },
    {
      label: 'Stars Earned',
      value: totalStarsEarned,
      icon: <Star className="w-4 h-4 text-[#D99B00] fill-[#F6D781]" />,
      tint: '#FFF8E2',
    },
    {
      label: 'Day Streak',
      value: honestDayStreak,
      icon: <Flame className="w-4 h-4 text-[#E86D4A] fill-[#F99E85]" />,
      tint: '#FFF1EC',
    },
    {
      label: 'Instruments Explored',
      value: instrumentsExplored,
      icon: <Music className="w-4 h-4 text-[#2E8540]" />,
      tint: '#EBF8EE',
    },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col gap-5 pb-28 text-white animate-in fade-in duration-300">
      {/* 1. Purple Sky Profile Header Card with Settings Gear + Vibe/Echo Avatar + Gold Level + Real XP */}
      <div
        className="relative p-6 rounded-[28px] flex flex-col items-center text-center gap-3.5 shadow-xl"
        style={{
          background:
            'linear-gradient(145deg, rgba(78, 63, 165, 0.85) 0%, rgba(136, 94, 194, 0.65) 100%)',
          backdropFilter: 'blur(18px)',
          border: '1.5px solid rgba(255, 255, 255, 0.28)',
        }}
      >
        {/* Top-Right Settings Gear Button */}
        <button
          type="button"
          onClick={() => setShowSettings((prev) => !prev)}
          aria-label="Toggle Account Settings"
          className="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-105 cursor-pointer"
          style={{
            background: showSettings ? '#F4607B' : 'rgba(255, 255, 255, 0.2)',
            border: '1px solid rgba(255, 255, 255, 0.32)',
          }}
        >
          <Settings className="w-5 h-5 text-white" />
        </button>

        {/* Circular Avatar with #F4607B -> #F6D781 Gradient Ring */}
        <div
          className="p-1.5 rounded-full shadow-lg"
          style={{
            background: 'linear-gradient(135deg, #F4607B 0%, #F6D781 100%)',
          }}
        >
          <div className="w-24 h-24 rounded-full overflow-hidden bg-[#3B2E80] flex items-center justify-center">
            {!avatarLoadError ? (
              <img
                src={avatarUrl}
                alt={`${displayName} avatar`}
                onError={() => setAvatarLoadError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <UserIcon className="w-10 h-10 text-white/85" />
            )}
          </div>
        </div>

        {/* Real Authenticated Name & Role */}
        <div>
          <div className="flex items-center justify-center gap-2">
            <h1 className="text-2xl font-black tracking-tight text-white">{displayName}</h1>
            {isAdminUser && (
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-[#78C681] text-[#17301C]">
                ADMIN
              </span>
            )}
          </div>
          <p className="text-xs font-semibold text-white/80 mt-0.5">{subtitle}</p>
        </div>

        {/* Gold Level Pill */}
        <div
          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-black shadow-md"
          style={{ background: '#F6D781', color: '#3C2F7D' }}
        >
          <span>⭐</span>
          <span>Level {currentLevel}</span>
        </div>

        {/* Real XP Progress Bar */}
        <div className="w-full max-w-md flex flex-col gap-1.5 mt-1">
          <div className="flex items-center justify-between text-xs font-bold text-white/90">
            <span>Experience Points</span>
            <span>
              {currentLevelXp.toLocaleString()} / {xpPerLevel.toLocaleString()} XP
            </span>
          </div>
          <div className="w-full h-3 rounded-full bg-white/20 overflow-hidden p-0.5">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${xpPercent}%`,
                background: 'linear-gradient(90deg, #F4607B 0%, #F6D781 100%)',
              }}
            />
          </div>
        </div>
      </div>

      {/* 2. Bright Creamy-White Clay 4-Stat Row (ZERO fake demo numbers!) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {statBoxes.map((box) => (
          <div
            key={box.label}
            style={CREAM_CARD_STYLE}
            className="p-4 flex flex-col items-center text-center gap-1.5"
          >
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center"
              style={{ background: box.tint }}
            >
              {box.icon}
            </div>
            <span className="text-2xl font-black text-[#2D2654] leading-none">{box.value}</span>
            <span className="text-[11px] font-bold text-[#6A5D9C] leading-tight">{box.label}</span>
          </div>
        ))}
      </div>

      {/* 2B. Learning Preferences Card (Authoritative Instrument Switcher) */}
      <div
        style={CREAM_CARD_STYLE}
        data-testid="profile-learning-preferences"
        className="p-5 flex flex-col gap-4"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shadow-md text-white shrink-0"
              style={{
                background: `linear-gradient(135deg, ${activeMeta.accentHex} 0%, #594EAD 100%)`,
              }}
            >
              {activeMeta.emoji}
            </div>
            <div>
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#594EAD]/75">
                Learning Preferences · Primary Instrument
              </div>
              <h2
                data-testid="profile-current-instrument-label"
                className="text-xl font-black text-[#2D2654] leading-tight mt-0.5"
              >
                {activeMeta.label}
              </h2>
              <div className="flex items-center gap-2 text-xs font-bold text-[#6A5D9C] mt-1">
                <span>{activeMeta.kingdomName}</span>
                <span>·</span>
                <span className="inline-flex items-center gap-1">
                  <OfficialMentorSprite
                    mentor={activeMeta.mentorId}
                    variant="chibi"
                    expression="encouraging"
                    size={18}
                    shape="circle"
                  />
                  Mentor: {activeMeta.mentorName}
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            data-testid="profile-change-instrument-btn"
            onClick={() => {
              setPendingInstrument(null);
              setShowChangeInstrumentModal(true);
            }}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl text-xs sm:text-sm font-black text-white shadow-md hover:brightness-105 active:scale-95 transition-all cursor-pointer shrink-0"
            style={{
              background: 'linear-gradient(135deg, #594EAD 0%, #F4607B 100%)',
            }}
          >
            <RefreshCw className="w-4 h-4" />
            <span>Change Instrument</span>
          </button>
        </div>

        {instrumentSwitchNotice && (
          <div
            data-testid="instrument-switch-success-banner"
            className="rounded-2xl bg-[#EBF8EE] border border-[#78C681] px-4 py-2.5 flex items-center gap-2 text-xs font-bold text-[#1F6A2D]"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{instrumentSwitchNotice}</span>
          </div>
        )}
      </div>

      {/* 3. Account Settings Drawer (Edit Display Name, Avatar, Sign Out) */}
      {showSettings && (
        <div style={CREAM_CARD_STYLE} className="p-5 flex flex-col gap-5 animate-in fade-in duration-150">
          <div className="flex items-center justify-between border-b border-[#594EAD]/15 pb-3">
            <h2 className="text-base font-black text-[#2D2654] flex items-center gap-2">
              <Settings className="w-4 h-4 text-[#594EAD]" />
              <span>Account Settings</span>
            </h2>
            <button
              type="button"
              onClick={() => setShowSettings(false)}
              className="text-xs font-extrabold text-[#594EAD] hover:underline cursor-pointer"
            >
              Done
            </button>
          </div>

          {/* Edit Display Name */}
          <form onSubmit={handleSaveProfileName} className="flex flex-col sm:flex-row gap-2.5">
            <div className="flex-1">
              <label htmlFor="profile-display-name" className="block text-xs font-extrabold text-[#4B3F84] mb-1">
                Display Name
              </label>
              <input
                id="profile-display-name"
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-2xl text-sm font-bold text-[#2D2654] bg-white border border-[#594EAD]/25 focus:outline-none focus:border-[#F4607B]"
                placeholder="Your musician name"
              />
            </div>
            <button
              type="submit"
              className="self-end px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-black text-white flex items-center justify-center gap-1.5 cursor-pointer"
              style={{ background: '#F4607B' }}
            >
              <Save className="w-4 h-4" />
              <span>Save Name</span>
            </button>
          </form>

          {saveMessage && (
            <p className="text-xs font-bold text-[#2E8540] flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              {saveMessage}
            </p>
          )}

          {/* Choose Official Vibe/Echo Avatar */}
          <div>
            <p className="text-xs font-extrabold text-[#4B3F84] mb-2">Choose Profile Avatar</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {AVATAR_OPTIONS.map((opt) => {
                const selected = avatarUrl === opt.src;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleChooseAvatar(opt.src)}
                    className="p-2.5 rounded-2xl flex items-center gap-2.5 transition-all cursor-pointer"
                    style={{
                      background: selected ? '#FFF0F3' : '#F4F0FA',
                      border: selected ? '2px solid #F4607B' : '1px solid rgba(89,78,173,0.15)',
                    }}
                  >
                    <img
                      src={opt.src}
                      alt={opt.label}
                      className="w-9 h-9 rounded-full object-cover bg-[#45388C]"
                    />
                    <span className="text-xs font-extrabold text-[#2D2654] truncate">
                      {opt.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sign Out */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#594EAD]/15">
            <div className="flex items-center gap-1.5">
              {VIBEX_SIX_COLOR_SWATCHES.map((swatch) => (
                <span
                  key={swatch.name}
                  className="w-3.5 h-3.5 rounded-full border border-black/10"
                  style={{ backgroundColor: swatch.hex }}
                  title={swatch.name}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                vibexApiClient.setAuthToken(null);
                logout();
              }}
              className="px-4 py-2 rounded-full text-xs font-black flex items-center gap-1.5 cursor-pointer"
              style={{
                background: '#FFF0F3',
                color: '#C93B58',
                border: '1px solid #F4607B',
              }}
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      )}

      {/* 4. Historical Progress Across Instruments (Isolated Per Instrument) */}
      <div style={CREAM_CARD_STYLE} className="p-5 flex flex-col gap-3.5">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-black text-[#2D2654]">Instrument Progress History</h2>
          <span className="text-xs font-bold text-[#6A5D9C]">Preserved independently per instrument</span>
        </div>

        <div className="flex flex-col gap-3">
          {INSTRUMENT_PROGRESS_META.map((item) => {
            const instStats = statsByInstrument[item.id];
            const isSelected = activeInstrument === item.id;
            return (
              <div
                key={item.id}
                data-testid={`profile-progress-row-${item.id}`}
                className="w-full text-left flex flex-col gap-1.5 p-3 rounded-2xl transition-all"
                style={{
                  background: isSelected ? '#F3EEFB' : '#FAF7FD',
                  border: isSelected
                    ? `1.5px solid ${item.barColor}`
                    : '1px solid rgba(89, 78, 173, 0.1)',
                }}
              >
                <div className="flex items-center justify-between text-sm font-extrabold">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{item.emoji}</span>
                    <span className="text-[#2D2654]">{item.label}</span>
                    {isSelected && (
                      <span
                        className="px-2 py-0.5 rounded-full text-[10px] font-black text-white"
                        style={{ background: item.barColor }}
                      >
                        Active
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-xs font-black text-[#4B3F84]">
                    {instStats.completedCount}/{instStats.totalCount} · {instStats.progressPercent}%
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-[#E8E1F5] overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${instStats.progressPercent}%`,
                      background: item.barColor,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Dedicated Sign Out Bar for quick session access */}
      <div className="flex justify-end">
        <button
          type="button"
          data-testid="profile-signout-btn"
          onClick={() => {
            vibexApiClient.setAuthToken(null);
            logout();
          }}
          className="px-4 py-2 rounded-full text-xs font-black flex items-center gap-1.5 cursor-pointer shadow-sm"
          style={{
            background: '#FFF0F3',
            color: '#C93B58',
            border: '1px solid #F4607B',
          }}
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign Out</span>
        </button>
      </div>

      {/* Change Instrument Modal with Explicit Confirmation */}
      {showChangeInstrumentModal && (
        <div
          data-testid="change-instrument-modal"
          className="fixed inset-0 z-[75] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            style={CREAM_CARD_STYLE}
            className="w-full max-w-lg p-6 flex flex-col gap-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-black text-[#2D2654]">
                {pendingInstrument ? 'Confirm Instrument Switch' : 'Change Primary Instrument'}
              </h3>
              <button
                type="button"
                onClick={() => {
                  setShowChangeInstrumentModal(false);
                  setPendingInstrument(null);
                }}
                className="w-8 h-8 rounded-full bg-[#F4F0FA] text-[#594EAD] flex items-center justify-center hover:bg-[#E7E0F6] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {switchError && (
              <div className="rounded-2xl bg-[#FFF0F3] border border-[#F4607B] p-3 flex items-center gap-2 text-xs font-bold text-[#A6233E]">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{switchError}</span>
              </div>
            )}

            {!pendingInstrument ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {INSTRUMENT_PREFERENCE_LIST.map((inst) => {
                  const isCurrent = inst.id === activeInstrument;
                  const instStats = statsByInstrument[inst.id];
                  return (
                    <button
                      key={inst.id}
                      type="button"
                      disabled={isCurrent}
                      data-testid={`choose-instrument-${inst.id}`}
                      onClick={() => setPendingInstrument(inst.id)}
                      className={`p-4 rounded-2xl border-2 text-left flex flex-col gap-2 transition-all ${
                        isCurrent
                          ? 'bg-[#F4F0FA] border-[#594EAD]/35 opacity-75 cursor-default'
                          : 'bg-white border-[#594EAD]/20 hover:border-[#F4607B] hover:shadow-md cursor-pointer'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-3xl">{inst.emoji}</span>
                        {isCurrent ? (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-[#594EAD] text-white">
                            Current
                          </span>
                        ) : (
                          <span className="text-[11px] font-bold text-[#6A5D9C]">
                            {instStats.progressPercent}% saved
                          </span>
                        )}
                      </div>
                      <div>
                        <div className="font-black text-sm text-[#2D2654]">{inst.label}</div>
                        <div className="text-[11px] font-semibold text-[#6A5D9C]">
                          Mentor: {inst.mentorName} · {inst.kingdomName}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : (
              (() => {
                const targetMeta = getInstrumentPreferenceMeta(pendingInstrument);
                const currentStats = statsByInstrument[activeInstrument];
                const targetStats = statsByInstrument[pendingInstrument];
                return (
                  <div className="space-y-4">
                    <div className="rounded-2xl bg-[#F4F0FA] border border-[#594EAD]/20 p-4 space-y-2.5 text-xs text-[#2D2654]">
                      <div className="flex items-center justify-center gap-3 text-base font-black">
                        <span>
                          {activeMeta.emoji} {activeMeta.label}
                        </span>
                        <ArrowRight className="w-4 h-4 text-[#F4607B]" />
                        <span style={{ color: targetMeta.accentHex }}>
                          {targetMeta.emoji} {targetMeta.label}
                        </span>
                      </div>
                      <p className="leading-relaxed">
                        Your entire VIBEX learning experience—<strong>Home, Map, Lessons, Practice, and Songs</strong>—will switch to <strong>{targetMeta.label}</strong> with mentor <strong>{targetMeta.mentorName}</strong>.
                      </p>
                      <p className="leading-relaxed text-[#2E8540] font-bold">
                        Your existing {activeMeta.label} progress ({currentStats.completedCount} lessons · {currentStats.progressPercent}%) stays safely saved ({targetMeta.label} currently {targetStats.progressPercent}%).
                      </p>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setPendingInstrument(null)}
                        disabled={isSwitchingInstrument}
                        className="flex-1 py-2.5 px-4 rounded-xl bg-[#F4F0FA] text-[#594EAD] font-bold text-xs hover:bg-[#E7E0F6] cursor-pointer"
                      >
                        Back
                      </button>
                      <button
                        type="button"
                        data-testid="confirm-instrument-switch-btn"
                        disabled={isSwitchingInstrument}
                        onClick={() => void handleConfirmInstrumentSwitch()}
                        className="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#F4607B] to-[#594EAD] text-white font-black text-xs shadow-md hover:brightness-105 disabled:opacity-60 cursor-pointer"
                      >
                        {isSwitchingInstrument
                          ? 'Switching...'
                          : `Confirm Switch to ${targetMeta.label}`}
                      </button>
                    </div>
                  </div>
                );
              })()
            )}
          </div>
        </div>
      )}

      {/* 5. Two-Column Grid: Recently Completed Lessons & Favourite Songs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Recently Completed Lessons + Practice Logs */}
        <div style={CREAM_CARD_STYLE} className="p-5 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-black text-[#2D2654] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#78C681]" />
              <span>Recently Completed</span>
            </h2>
            <span className="text-xs font-bold text-[#6A5D9C]">
              {recentlyCompletedLessons.length} lessons
            </span>
          </div>

          {recentlyCompletedLessons.length === 0 && practiceSessions.length === 0 ? (
            <div className="p-4 rounded-2xl bg-[#F4F0FA] text-center">
              <p className="text-xs font-extrabold text-[#4B3F84]">No lessons completed yet</p>
              <p className="text-[11px] font-semibold text-[#7568A6] mt-1">
                Complete your first lesson on the Adventure Map or log a timed Practice Studio
                session to see real history here.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              {recentlyCompletedLessons.map((item) => (
                <div
                  key={item.id}
                  className="p-3 rounded-2xl bg-[#F6F2FC] flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-black text-[#2D2654] truncate">{item.title}</p>
                    <p className="text-[10px] font-bold text-[#6A5D9C]">
                      {item.instrumentLabel} · {item.accuracy}% accuracy
                    </p>
                  </div>
                  <div className="flex items-center gap-0.5 shrink-0">
                    {[1, 2, 3].map((s) => (
                      <Star
                        key={s}
                        className="w-3.5 h-3.5"
                        style={{
                          color: '#D99B00',
                          fill: s <= item.stars ? '#F6D781' : 'transparent',
                        }}
                      />
                    ))}
                  </div>
                </div>
              ))}

              {practiceSessions.slice(0, 3).map((ps) => (
                <div
                  key={ps.id}
                  className="p-3 rounded-2xl bg-[#EEF8F0] flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-black text-[#1E4F29] truncate">
                      {ps.exerciseName}
                    </p>
                    <p className="text-[10px] font-bold text-[#3D784B]">
                      Practice · {ps.bpm} BPM · {ps.notesPlayed} notes
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10px] font-black text-[#2E8540] shrink-0">
                    <Clock className="w-3 h-3" />
                    {Math.floor(ps.durationSeconds / 60)}m {ps.durationSeconds % 60}s
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Favourite Songs (Synced with SongsView) */}
        <div style={CREAM_CARD_STYLE} className="p-5 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-black text-[#2D2654] flex items-center gap-2">
              <Heart className="w-4 h-4 text-[#F4607B] fill-[#F4607B]" />
              <span>Favourite Songs</span>
            </h2>
            <span className="text-xs font-bold text-[#6A5D9C]">
              {favoriteSongEntries.length} saved
            </span>
          </div>

          {favoriteSongEntries.length === 0 ? (
            <div className="p-4 rounded-2xl bg-[#F4F0FA] text-center">
              <p className="text-xs font-extrabold text-[#4B3F84]">No favourite songs yet</p>
              <p className="text-[11px] font-semibold text-[#7568A6] mt-1">
                Tap the heart icon on any song in the Songs tab to pin your favourites here.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              {favoriteSongEntries.map((song) => (
                <div
                  key={song.id}
                  className="p-3 rounded-2xl bg-[#FFF3F6] flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-black text-[#2D2654] truncate">{song.title}</p>
                    <p className="text-[10px] font-bold text-[#6A5D9C] truncate">
                      {song.artist} · {song.instrument}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveFavorite(song.id)}
                    aria-label={`Remove ${song.title} from favourites`}
                    className="p-1.5 rounded-full hover:bg-[#F4607B]/15 cursor-pointer shrink-0"
                  >
                    <Heart className="w-4 h-4 text-[#F4607B] fill-[#F4607B]" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 6. Achievements Panel */}
      <div style={CREAM_CARD_STYLE} className="p-5 flex flex-col gap-3.5">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-black text-[#2D2654] flex items-center gap-2">
            <Award className="w-4 h-4 text-[#D99B00]" />
            <span>Achievements</span>
          </h2>
          <span className="text-xs font-extrabold text-[#594EAD]">
            {unlockedAchievementsCount} / {achievements.length} unlocked
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {achievements.map((ach) => (
            <div
              key={ach.id}
              className="p-3.5 rounded-2xl flex items-start gap-3"
              style={{
                background: ach.unlocked ? '#FFF8E2' : '#F4F0FA',
                border: ach.unlocked
                  ? '1.5px solid #F6D781'
                  : '1px solid rgba(89, 78, 173, 0.1)',
                opacity: ach.unlocked ? 1 : 0.78,
              }}
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                style={{
                  background: ach.unlocked ? '#F6D781' : '#E5DDF5',
                  color: ach.unlocked ? '#46378C' : '#7C6FA8',
                }}
              >
                {ach.unlocked ? <Shield className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-black text-[#2D2654] flex items-center gap-1.5">
                  <span>{ach.title}</span>
                  {ach.unlocked && <Sparkles className="w-3 h-3 text-[#D99B00]" />}
                </p>
                <p className="text-[11px] font-semibold text-[#6A5D9C] mt-0.5">
                  {ach.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 7. Admin Content Management Entry (Part 12) */}
      <div style={CREAM_CARD_STYLE} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div
            className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 text-white"
            style={{ background: 'linear-gradient(135deg, #594EAD 0%, #F4607B 100%)' }}
          >
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm sm:text-base font-black text-[#2D2654]">
              Admin Content Management
            </h2>
            <p className="text-xs font-semibold text-[#6A5D9C] mt-0.5">
              {isAdminUser
                ? 'Verified admin session — publish new lessons, video URLs, songs & artwork.'
                : 'Restricted to admin accounts (enforced via FastAPI RBAC on /api/admin/*).'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowAdminModal(true)}
          className="px-5 py-2.5 rounded-full text-xs sm:text-sm font-black text-white shrink-0 transition-transform hover:scale-[1.02] cursor-pointer"
          style={{
            background: 'linear-gradient(135deg, #594EAD 0%, #7C5EC2 100%)',
            boxShadow: '0 6px 16px rgba(89, 78, 173, 0.32)',
          }}
        >
          Open Admin Studio
        </button>
      </div>

      {/* Admin CMS Modal */}
      <AdminContentModal
        isOpen={showAdminModal}
        onClose={() => setShowAdminModal(false)}
        userRole={isAdminUser ? 'admin' : 'learner'}
      />
    </div>
  );
};
