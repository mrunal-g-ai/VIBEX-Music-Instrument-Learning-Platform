/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useInstrument } from '../contexts/InstrumentContext';
import { UnifiedKingdomProgressService } from '../services/unifiedKingdomProgressService';
import { getAllKingdoms } from '../data/kingdoms/kingdomRegistry';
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
import {
  Settings,
  Star,
  Award,
  Flame,
  BookOpen,
  LogOut,
  CheckCircle2,
  Shield,
  Heart,
  Clock,
  Save,
  Sparkles,
  Lock,
  User as UserIcon,
  ArrowRight,
  AlertCircle,
  RefreshCw,
  ChevronDown,
  ChevronRight,
  X,
} from 'lucide-react';

interface ProfileViewProps {
  streakCount: number;
}

const CREAM_CARD_STYLE: React.CSSProperties = {
  background: 'rgba(255, 249, 253, 0.96)',
  color: '#2D2654',
  borderRadius: '24px',
  border: '1px solid rgba(255, 255, 255, 0.92)',
  boxShadow: '0 10px 26px rgba(34, 22, 88, 0.2), inset 0 2px 0 rgba(255, 255, 255, 0.95)',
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
  const [showSignOutConfirm, setShowSignOutConfirm] = useState<boolean>(false);
  const [showOtherInstruments, setShowOtherInstruments] = useState<boolean>(false);
  const [showAchievementsModal, setShowAchievementsModal] = useState<boolean>(false);
  const [showChangeInstrumentModal, setShowChangeInstrumentModal] = useState<boolean>(false);
  const [pendingInstrument, setPendingInstrument] = useState<InstrumentType | null>(null);
  const [instrumentSwitchNotice, setInstrumentSwitchNotice] = useState<string | null>(null);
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

  // Honest Day Streak: zero when no lessons/practice exist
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
      .slice(0, 5);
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

  // Honest Achievements (real unlock checks preserved)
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

  const activeMeta = getInstrumentPreferenceMeta(activeInstrument);
  const currentInstrumentMeta =
    INSTRUMENT_PROGRESS_META.find((item) => item.id === activeInstrument) ||
    INSTRUMENT_PROGRESS_META[0];
  const otherInstrumentMetas = INSTRUMENT_PROGRESS_META.filter(
    (item) => item.id !== activeInstrument
  );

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

  const handleConfirmSignOut = () => {
    setShowSignOutConfirm(false);
    setShowSettings(false);
    vibexApiClient.setAuthToken(null);
    logout();
  };

  // Three concise progress stats (Lessons Completed, Stars Earned, Day Streak)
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
  ];

  const activeInstStats = statsByInstrument[currentInstrumentMeta.id];

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col gap-4 pb-28 text-white animate-in fade-in duration-300">
      {/* 1. COMPACT PROFILE HEADER */}
      <div
        data-testid="profile-header-card"
        className="relative p-4 sm:p-5 rounded-[26px] flex flex-col sm:flex-row sm:items-center gap-4 shadow-xl"
        style={{
          background:
            'linear-gradient(145deg, rgba(78, 63, 165, 0.86) 0%, rgba(136, 94, 194, 0.68) 100%)',
          backdropFilter: 'blur(18px)',
          border: '1.5px solid rgba(255, 255, 255, 0.28)',
        }}
      >
        {/* Top-Right Settings Gear Button */}
        <button
          type="button"
          data-testid="profile-settings-btn"
          onClick={() => {
            setShowSettings((prev) => !prev);
            setShowSignOutConfirm(false);
          }}
          aria-label="Toggle Account Settings"
          className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-105 cursor-pointer"
          style={{
            background: showSettings ? '#F4607B' : 'rgba(255, 255, 255, 0.2)',
            border: '1px solid rgba(255, 255, 255, 0.32)',
          }}
        >
          <Settings className="w-4 h-4 text-white" />
        </button>

        {/* Avatar */}
        <div className="flex items-center gap-3.5 sm:shrink-0 pr-10 sm:pr-0">
          <div
            className="p-1 rounded-full shadow-lg shrink-0"
            style={{
              background: 'linear-gradient(135deg, #F4607B 0%, #F6D781 100%)',
            }}
          >
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden bg-[#3B2E80] flex items-center justify-center">
              {!avatarLoadError ? (
                <img
                  src={avatarUrl}
                  alt={`${displayName} avatar`}
                  onError={() => setAvatarLoadError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <UserIcon className="w-8 h-8 text-white/85" />
              )}
            </div>
          </div>

          <div className="sm:hidden">
            <h1 className="text-lg font-black tracking-tight text-white leading-tight">
              {displayName}
            </h1>
            <p className="text-[11px] font-semibold text-white/80">{subtitle}</p>
            <div
              className="mt-1.5 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-black shadow-sm"
              style={{ background: '#F6D781', color: '#3C2F7D' }}
            >
              <span>Level {currentLevel}</span>
            </div>
          </div>
        </div>

        {/* Identity + Level + XP Bar */}
        <div className="flex-1 min-w-0 flex flex-col gap-2 sm:pr-10">
          <div className="hidden sm:flex items-center justify-between gap-3">
            <div className="min-w-0">
              <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white truncate">
                {displayName}
              </h1>
              <p className="text-xs font-semibold text-white/80 truncate">{subtitle}</p>
            </div>
            <div
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-black shadow-sm shrink-0"
              style={{ background: '#F6D781', color: '#3C2F7D' }}
            >
              <span>Level {currentLevel}</span>
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <div className="flex items-center justify-between text-[11px] font-bold text-white/90">
              <span>Experience Points</span>
              <span>
                {currentLevelXp.toLocaleString()} / {xpPerLevel.toLocaleString()} XP
              </span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-white/20 overflow-hidden p-0.5">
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
      </div>

      {/* Account Settings Panel (Preferences, Account Actions & Sign Out Confirmation) */}
      {showSettings && (
        <div
          data-testid="profile-settings-panel"
          style={CREAM_CARD_STYLE}
          className="p-4 sm:p-5 flex flex-col gap-4 animate-in fade-in duration-150"
        >
          <div className="flex items-center justify-between border-b border-[#594EAD]/12 pb-2.5">
            <h2 className="text-sm sm:text-base font-black text-[#2D2654] flex items-center gap-2">
              <Settings className="w-4 h-4 text-[#594EAD]" />
              <span>Account Settings</span>
            </h2>
            <button
              type="button"
              onClick={() => {
                setShowSettings(false);
                setShowSignOutConfirm(false);
              }}
              className="text-xs font-extrabold text-[#594EAD] hover:underline cursor-pointer"
            >
              Done
            </button>
          </div>

          {/* Account Display Name */}
          <form onSubmit={handleSaveProfileName} className="flex flex-col sm:flex-row gap-2.5">
            <div className="flex-1">
              <label
                htmlFor="profile-display-name"
                className="block text-xs font-extrabold text-[#4B3F84] mb-1"
              >
                Display Name
              </label>
              <input
                id="profile-display-name"
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="w-full px-3.5 py-2 rounded-2xl text-sm font-bold text-[#2D2654] bg-white border border-[#594EAD]/25 focus:outline-none focus:border-[#F4607B]"
                placeholder="Your musician name"
              />
            </div>
            <button
              type="submit"
              className="self-end px-4 py-2 rounded-2xl text-xs sm:text-sm font-black text-white flex items-center justify-center gap-1.5 cursor-pointer"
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

          {/* Avatar Preferences */}
          <div>
            <p className="text-xs font-extrabold text-[#4B3F84] mb-2">Avatar Preference</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {AVATAR_OPTIONS.map((opt) => {
                const selected = avatarUrl === opt.src;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleChooseAvatar(opt.src)}
                    className="p-2 rounded-2xl flex items-center gap-2 transition-all cursor-pointer"
                    style={{
                      background: selected ? '#FFF0F3' : '#F4F0FA',
                      border: selected ? '2px solid #F4607B' : '1px solid rgba(89,78,173,0.15)',
                    }}
                  >
                    <img
                      src={opt.src}
                      alt={opt.label}
                      className="w-8 h-8 rounded-full object-cover bg-[#45388C]"
                    />
                    <span className="text-xs font-extrabold text-[#2D2654] truncate">
                      {opt.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sign Out inside Settings (with confirmation) */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2.5 border-t border-[#594EAD]/12">
            {!showSignOutConfirm ? (
              <button
                type="button"
                data-testid="settings-signout-btn"
                onClick={() => setShowSignOutConfirm(true)}
                className="ml-auto px-4 py-2 rounded-full text-xs font-black flex items-center gap-1.5 cursor-pointer transition-colors hover:brightness-95"
                style={{
                  background: '#FFF0F3',
                  color: '#C93B58',
                  border: '1px solid #F4607B',
                }}
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            ) : (
              <div
                data-testid="settings-signout-confirm-box"
                className="w-full flex flex-wrap items-center justify-between gap-2.5 rounded-2xl bg-[#FFF0F3] border border-[#F4607B]/50 px-3.5 py-2.5"
              >
                <span className="text-xs font-extrabold text-[#9D223D]">
                  Sign out of your VIBEX session?
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    data-testid="settings-signout-cancel-btn"
                    onClick={() => setShowSignOutConfirm(false)}
                    className="px-3 py-1.5 rounded-full text-xs font-bold bg-white text-[#4B3F84] border border-[#594EAD]/20 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    data-testid="settings-signout-confirm-btn"
                    onClick={handleConfirmSignOut}
                    className="px-3.5 py-1.5 rounded-full text-xs font-black text-white bg-[#D83E5C] cursor-pointer"
                  >
                    Confirm Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 2. COMPACT 3-STAT PROGRESS SUMMARY ROW */}
      <div
        data-testid="profile-progress-summary"
        className="grid grid-cols-3 gap-2.5 sm:gap-3"
      >
        {statBoxes.map((box) => (
          <div
            key={box.label}
            style={CREAM_CARD_STYLE}
            className="p-3 sm:p-3.5 flex flex-col items-center text-center gap-1"
          >
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{ background: box.tint }}
            >
              {box.icon}
            </div>
            <span className="text-xl sm:text-2xl font-black text-[#2D2654] leading-none">
              {box.value}
            </span>
            <span className="text-[11px] font-bold text-[#6A5D9C] leading-tight">
              {box.label}
            </span>
          </div>
        ))}
      </div>

      {/* 3. PRIMARY LEARNING INSTRUMENT CARD */}
      <div
        style={CREAM_CARD_STYLE}
        data-testid="profile-learning-preferences"
        className="p-4 sm:p-5 flex flex-col gap-3"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <div
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center text-2xl sm:text-3xl shadow-md text-white shrink-0"
              style={{
                background: `linear-gradient(135deg, ${activeMeta.accentHex} 0%, #594EAD 100%)`,
              }}
            >
              {activeMeta.emoji}
            </div>
            <div>
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#594EAD]/75">
                Primary Instrument
              </div>
              <h2
                data-testid="profile-current-instrument-label"
                className="text-lg sm:text-xl font-black text-[#2D2654] leading-tight"
              >
                {activeMeta.label}
              </h2>
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#6A5D9C] mt-0.5">
                <OfficialMentorSprite
                  mentor={activeMeta.mentorId}
                  variant="chibi"
                  expression="encouraging"
                  size={18}
                  shape="circle"
                />
                <span>Mentor: {activeMeta.mentorName}</span>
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
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-black text-white shadow-md hover:brightness-105 active:scale-95 transition-all cursor-pointer shrink-0"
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
            className="rounded-2xl bg-[#EBF8EE] border border-[#78C681] px-3.5 py-2 flex items-center gap-2 text-xs font-bold text-[#1F6A2D]"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{instrumentSwitchNotice}</span>
          </div>
        )}
      </div>

      {/* 4. SIMPLIFIED INSTRUMENT PROGRESS (SELECTED PROMINENT + EXPANDABLE OTHER INSTRUMENTS) */}
      <div style={CREAM_CARD_STYLE} className="p-4 sm:p-5 flex flex-col gap-3">
        <h2 className="text-sm sm:text-base font-black text-[#2D2654]">Instrument Progress</h2>

        {/* Selected Instrument Progress Prominent */}
        <div
          data-testid={`profile-progress-row-${currentInstrumentMeta.id}`}
          className="w-full flex flex-col gap-1.5 p-3 rounded-2xl"
          style={{
            background: '#F3EEFB',
            border: `1.5px solid ${currentInstrumentMeta.barColor}`,
          }}
        >
          <div className="flex items-center justify-between text-sm font-extrabold">
            <div className="flex items-center gap-2">
              <span className="text-lg">{currentInstrumentMeta.emoji}</span>
              <span className="text-[#2D2654]">{currentInstrumentMeta.label}</span>
              <span
                className="px-2 py-0.5 rounded-full text-[10px] font-black text-white"
                style={{ background: currentInstrumentMeta.barColor }}
              >
                Active
              </span>
            </div>
            <span className="font-mono text-xs font-black text-[#4B3F84]">
              {activeInstStats.completedCount}/{activeInstStats.totalCount} ·{' '}
              {activeInstStats.progressPercent}%
            </span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-[#E8E1F5] overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${activeInstStats.progressPercent}%`,
                background: currentInstrumentMeta.barColor,
              }}
            />
          </div>
        </div>

        {/* Compact Expandable Section for Other Instruments */}
        <button
          type="button"
          data-testid="profile-other-instruments-toggle"
          aria-expanded={showOtherInstruments}
          onClick={() => setShowOtherInstruments((prev) => !prev)}
          className="flex items-center justify-between w-full px-3 py-2 rounded-xl bg-[#F6F2FC] hover:bg-[#EEE7FA] text-xs font-extrabold text-[#4B3F84] cursor-pointer transition-colors"
        >
          <span>Other Instruments ({otherInstrumentMetas.length})</span>
          <ChevronDown
            className={`w-4 h-4 text-[#594EAD] transition-transform duration-200 ${
              showOtherInstruments ? 'rotate-180' : ''
            }`}
          />
        </button>

        {showOtherInstruments && (
          <div
            data-testid="profile-other-instruments-list"
            className="flex flex-col gap-2 animate-in fade-in duration-150"
          >
            {otherInstrumentMetas.map((item) => {
              const instStats = statsByInstrument[item.id];
              return (
                <div
                  key={item.id}
                  data-testid={`profile-progress-row-${item.id}`}
                  className="w-full flex flex-col gap-1 p-2.5 rounded-2xl bg-[#FAF7FD] border border-[#594EAD]/10"
                >
                  <div className="flex items-center justify-between text-xs font-extrabold">
                    <div className="flex items-center gap-2">
                      <span className="text-base">{item.emoji}</span>
                      <span className="text-[#2D2654]">{item.label}</span>
                    </div>
                    <span className="font-mono text-[11px] font-black text-[#4B3F84]">
                      {instStats.completedCount}/{instStats.totalCount} · {instStats.progressPercent}%
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-[#E8E1F5] overflow-hidden">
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
        )}
      </div>

      {/* 5. COMPACT RECENTLY COMPLETED & FAVOURITE SONGS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {/* Recently Completed */}
        <div style={CREAM_CARD_STYLE} className="p-4 sm:p-5 flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm sm:text-base font-black text-[#2D2654] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#78C681]" />
              <span>Recently Completed</span>
            </h2>
            {(recentlyCompletedLessons.length > 0 || practiceSessions.length > 0) && (
              <span className="text-xs font-bold text-[#6A5D9C]">
                {recentlyCompletedLessons.length} lessons
              </span>
            )}
          </div>

          {recentlyCompletedLessons.length === 0 && practiceSessions.length === 0 ? (
            <p className="text-xs font-semibold text-[#7568A6] py-2 px-3 rounded-2xl bg-[#F6F2FC]">
              No completed activity yet.
            </p>
          ) : (
            <div className="flex flex-col gap-2">
              {recentlyCompletedLessons.map((item) => (
                <div
                  key={item.id}
                  className="p-2.5 rounded-2xl bg-[#F6F2FC] flex items-center justify-between gap-2"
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
                  className="p-2.5 rounded-2xl bg-[#EEF8F0] flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-black text-[#1E4F29] truncate">
                      {ps.exerciseName}
                    </p>
                    <p className="text-[10px] font-bold text-[#3D784B]">
                      {ps.bpm} BPM · {ps.notesPlayed} notes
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

        {/* Favourite Songs */}
        <div style={CREAM_CARD_STYLE} className="p-4 sm:p-5 flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm sm:text-base font-black text-[#2D2654] flex items-center gap-2">
              <Heart className="w-4 h-4 text-[#F4607B] fill-[#F4607B]" />
              <span>Favourite Songs</span>
            </h2>
            {favoriteSongEntries.length > 0 && (
              <span className="text-xs font-bold text-[#6A5D9C]">
                {favoriteSongEntries.length} saved
              </span>
            )}
          </div>

          {favoriteSongEntries.length === 0 ? (
            <p className="text-xs font-semibold text-[#7568A6] py-2 px-3 rounded-2xl bg-[#F6F2FC]">
              No favourite songs saved yet.
            </p>
          ) : (
            <div className="flex flex-col gap-2">
              {favoriteSongEntries.map((song) => (
                <div
                  key={song.id}
                  className="p-2.5 rounded-2xl bg-[#FFF3F6] flex items-center justify-between gap-2"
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

      {/* 6. COMPACT ACHIEVEMENTS SUMMARY WITH VIEW ALL */}
      <div
        data-testid="profile-achievements-summary"
        style={CREAM_CARD_STYLE}
        className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="w-10 h-10 rounded-2xl flex items-center justify-center shrink-0"
            style={{ background: '#FFF8E2', color: '#D99B00' }}
          >
            <Award className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-sm sm:text-base font-black text-[#2D2654]">Achievements</h2>
              <span
                data-testid="profile-achievements-count"
                className="px-2.5 py-0.5 rounded-full text-[11px] font-black bg-[#EFEAF9] text-[#4B3F84]"
              >
                {unlockedAchievementsCount} / {achievements.length} unlocked
              </span>
            </div>
            <p className="text-xs font-semibold text-[#6A5D9C] mt-0.5 truncate">
              {unlockedAchievementsCount === 0
                ? 'Unlock milestones as you complete lessons and practice.'
                : `${unlockedAchievementsCount} milestone${unlockedAchievementsCount === 1 ? '' : 's'} earned across your instruments.`}
            </p>
          </div>
        </div>

        <button
          type="button"
          data-testid="profile-achievements-view-all-btn"
          onClick={() => setShowAchievementsModal(true)}
          className="inline-flex items-center gap-1 px-4 py-2 rounded-full text-xs font-black bg-[#F4F0FA] hover:bg-[#E7E0F6] text-[#4B3F84] cursor-pointer transition-colors shrink-0"
        >
          <span>View All</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Full Achievements Modal (opened only on request) */}
      {showAchievementsModal && (
        <div
          data-testid="profile-achievements-modal"
          className="fixed inset-0 z-[75] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            style={CREAM_CARD_STYLE}
            className="w-full max-w-lg p-5 sm:p-6 flex flex-col gap-4 max-h-[85vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-[#D99B00]" />
                <h3 className="text-base sm:text-lg font-black text-[#2D2654]">
                  Achievements ({unlockedAchievementsCount} / {achievements.length})
                </h3>
              </div>
              <button
                type="button"
                data-testid="profile-achievements-close-btn"
                aria-label="Close achievements"
                onClick={() => setShowAchievementsModal(false)}
                className="w-8 h-8 rounded-full bg-[#F4F0FA] text-[#594EAD] flex items-center justify-center hover:bg-[#E7E0F6] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              {achievements.map((ach) => (
                <div
                  key={ach.id}
                  className="p-3.5 rounded-2xl flex items-start gap-3"
                  style={{
                    background: ach.unlocked ? '#FFF8E2' : '#F4F0FA',
                    border: ach.unlocked
                      ? '1.5px solid #F6D781'
                      : '1px solid rgba(89, 78, 173, 0.1)',
                    opacity: ach.unlocked ? 1 : 0.8,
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
        </div>
      )}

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
    </div>
  );
};
