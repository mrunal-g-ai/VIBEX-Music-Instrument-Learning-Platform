/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useInstrument } from '../contexts/InstrumentContext';
import { UnifiedKingdomProgressService } from '../services/unifiedKingdomProgressService';
import { InstrumentType } from '../types/vibex';
import {
  vibexApiClient,
  ProfileSummaryDto,
} from '../services/vibexApiClient';
import {
  INSTRUMENT_PREFERENCE_LIST,
  getInstrumentPreferenceMeta,
} from '../services/instrumentPreferenceService';
import {
  DEFAULT_PROFILE_AVATAR,
} from '../data/profileAvatars';
import { AvatarGalleryModal } from '../components/profile/AvatarGalleryModal';
import {
  Settings,
  Star,
  Flame,
  BookOpen,
  LogOut,
  CheckCircle2,
  Shield,
  Pencil,
  Camera,
  User as UserIcon,
  ArrowRight,
  AlertCircle,
  RefreshCw,
  ChevronRight,
  Clock,
  Calendar,
  Hourglass,
  Layers,
  Target,
  Headphones,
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

const DURATION_OPTIONS = [
  '10 – 15 minutes',
  '15 – 30 minutes',
  '30 – 45 minutes',
  '45 – 60 minutes',
] as const;

const INSTRUMENT_ARTWORK: Record<InstrumentType, { src?: string; emoji: string }> = {
  keyboard: { emoji: '🎹' },
  guitar: { src: '/assets/instruments/guitar-3d.png', emoji: '🎸' },
  violin: { src: '/assets/instruments/violin-3d.png', emoji: '🎻' },
  bansuri: { src: '/assets/instruments/bansuri-3d.png', emoji: '🪈' },
};

export const ProfileView: React.FC<ProfileViewProps> = ({ streakCount }) => {
  const { onboardingData, login, logout } = useAuth();
  const {
    activeInstrument,
    changeInstrumentFromProfile,
    isSwitchingInstrument,
    switchError,
  } = useInstrument();

  const [backendProfile, setBackendProfile] = useState<ProfileSummaryDto | null>(null);
  const [practiceSessions, setPracticeSessions] = useState(() =>
    vibexApiClient.getLocalPracticeSessions()
  );

  // Avatar state (persisted across DB, refresh, logout/login, and instrument changes)
  const [savedAvatarUrl, setSavedAvatarUrl] = useState<string>(
    () => vibexApiClient.getSavedProfileAvatar() || DEFAULT_PROFILE_AVATAR
  );
  const [previewAvatarUrl, setPreviewAvatarUrl] = useState<string | null>(null);
  const [showAvatarGallery, setShowAvatarGallery] = useState<boolean>(false);
  const [isSavingAvatar, setIsSavingAvatar] = useState<boolean>(false);
  const [avatarLoadError, setAvatarLoadError] = useState<boolean>(false);

  // Inline Edit Username state
  const initialName = onboardingData?.name?.trim() || 'Music Explorer';
  const [isEditingName, setIsEditingName] = useState<boolean>(false);
  const [editName, setEditName] = useState<string>(initialName);
  const [isSavingName, setIsSavingName] = useState<boolean>(false);

  // Instrument switcher modal
  const [showChangeInstrumentModal, setShowChangeInstrumentModal] = useState<boolean>(false);
  const [pendingInstrument, setPendingInstrument] = useState<InstrumentType | null>(null);
  const [instrumentSwitchNotice, setInstrumentSwitchNotice] = useState<string | null>(null);

  // My Learning Goal state (persisted locally & in DB)
  const initialGoals = vibexApiClient.getSavedLearningGoals();
  const [dailyTarget, setDailyTarget] = useState<number>(initialGoals.dailyPracticeTarget);
  const [weeklyGoalDays, setWeeklyGoalDays] = useState<number>(initialGoals.weeklyGoalDays);
  const [preferredDuration, setPreferredDuration] = useState<string>(
    initialGoals.preferredPracticeDuration
  );
  const [isEditingGoals, setIsEditingGoals] = useState<boolean>(false);
  const [draftDailyTarget, setDraftDailyTarget] = useState<number>(initialGoals.dailyPracticeTarget);
  const [draftWeeklyDays, setDraftWeeklyDays] = useState<number>(initialGoals.weeklyGoalDays);
  const [draftDuration, setDraftDuration] = useState<string>(
    initialGoals.preferredPracticeDuration
  );
  const [isSavingGoals, setIsSavingGoals] = useState<boolean>(false);

  // Account & Security modals
  const [showPrivacyModal, setShowPrivacyModal] = useState<boolean>(false);
  const [showSignOutConfirm, setShowSignOutConfirm] = useState<boolean>(false);

  // Sync practice sessions & avatar updates
  useEffect(() => {
    const syncSessions = () => setPracticeSessions(vibexApiClient.getLocalPracticeSessions());
    const syncAvatar = () => {
      const next = vibexApiClient.getSavedProfileAvatar();
      if (next) {
        setAvatarLoadError(false);
        setSavedAvatarUrl(next);
      }
    };
    window.addEventListener('vibex:practice-updated', syncSessions);
    window.addEventListener('vibex:avatar-updated', syncAvatar);
    return () => {
      window.removeEventListener('vibex:practice-updated', syncSessions);
      window.removeEventListener('vibex:avatar-updated', syncAvatar);
    };
  }, []);

  // Load persisted profile data from backend (username, avatar, XP, level, goals)
  useEffect(() => {
    let active = true;
    (async () => {
      const res = await vibexApiClient.fetchProfileSummary();
      if (!active || !res.ok || !res.data) return;
      const data = res.data;
      setBackendProfile(data);

      if (data.name && !onboardingData?.name) {
        setEditName(data.name);
      }
      if (data.avatar) {
        setAvatarLoadError(false);
        setSavedAvatarUrl(data.avatar);
        vibexApiClient.setSavedProfileAvatar(data.avatar);
      }
      if (
        typeof data.dailyPracticeTarget === 'number' ||
        typeof data.weeklyGoalDays === 'number' ||
        typeof data.preferredPracticeDuration === 'string'
      ) {
        const nextDaily = data.dailyPracticeTarget ?? dailyTarget;
        const nextWeekly = data.weeklyGoalDays ?? weeklyGoalDays;
        const nextDur = data.preferredPracticeDuration ?? preferredDuration;
        setDailyTarget(nextDaily);
        setWeeklyGoalDays(nextWeekly);
        setPreferredDuration(nextDur);
        vibexApiClient.setSavedLearningGoals({
          dailyPracticeTarget: nextDaily,
          weeklyGoalDays: nextWeekly,
          preferredPracticeDuration: nextDur,
        });
      }
    })();
    return () => {
      active = false;
    };
  }, [onboardingData?.name]);

  // Real learning stats from UnifiedKingdomProgressService & backend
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

  const totalLessonsCompleted = Math.max(
    localLessonsCompleted,
    backendProfile?.lessonsCompleted ?? 0
  );
  const totalStarsEarned = Math.max(localStarsEarned, backendProfile?.starsEarned ?? 0);

  const hasRealActivity = totalLessonsCompleted > 0 || practiceSessions.length > 0;
  const honestDayStreak =
    backendProfile !== null
      ? backendProfile.streakDays
      : hasRealActivity
      ? Math.max(1, Math.min(streakCount || 1, pianoStats.streakDays || 1))
      : 0;

  const totalXp = Math.max(
    pianoStats.totalXp + guitarStats.totalXp + violinStats.totalXp + bansuriStats.totalXp,
    backendProfile?.totalXp ?? 0
  );
  const xpPerLevel = 500;
  const currentLevel = Math.floor(totalXp / xpPerLevel) + 1;
  const currentLevelXp = totalXp % xpPerLevel;
  const xpPercent = Math.min(100, Math.round((currentLevelXp / xpPerLevel) * 100));

  const displayName = onboardingData?.name?.trim() || backendProfile?.name || 'Music Explorer';
  const skillLevel =
    onboardingData?.experienceLevel || backendProfile?.experienceLevel || 'Beginner';
  const activeMeta = getInstrumentPreferenceMeta(activeInstrument);
  const activeArt = INSTRUMENT_ARTWORK[activeInstrument];

  const displayedAvatarSrc = previewAvatarUrl ?? savedAvatarUrl;

  const handleOpenAvatarGallery = () => {
    setPreviewAvatarUrl(savedAvatarUrl);
    setShowAvatarGallery(true);
  };

  const handleCancelAvatarGallery = () => {
    setShowAvatarGallery(false);
    setPreviewAvatarUrl(null);
  };

  const handleSaveAvatar = async () => {
    const chosen = previewAvatarUrl || savedAvatarUrl;
    setIsSavingAvatar(true);
    setAvatarLoadError(false);
    setSavedAvatarUrl(chosen);
    vibexApiClient.setSavedProfileAvatar(chosen);

    const res = await vibexApiClient.updateUserProfile({
      avatar_url: chosen,
      avatar: chosen,
    });
    if (res.ok && res.data) {
      setBackendProfile(res.data);
    }

    setIsSavingAvatar(false);
    setShowAvatarGallery(false);
    setPreviewAvatarUrl(null);
  };

  const handleSaveUsername = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = editName.trim();
    if (!cleaned) return;
    setIsSavingName(true);

    login({
      name: cleaned,
      email: onboardingData?.email,
      experienceLevel: skillLevel,
      primaryGoal: onboardingData?.primaryGoal || 'Play Songs',
      practiceDuration: preferredDuration,
      selectedInstrument: activeInstrument,
    });

    const res = await vibexApiClient.updateUserProfile({
      username: cleaned,
      name: cleaned,
    });
    if (res.ok && res.data) {
      setBackendProfile(res.data);
    }

    setIsSavingName(false);
    setIsEditingName(false);
  };

  const handleSaveLearningGoals = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingGoals(true);

    const cleanDaily = Math.max(5, Math.min(240, Number(draftDailyTarget) || 20));
    const cleanWeekly = Math.max(1, Math.min(7, Number(draftWeeklyDays) || 5));
    const cleanDuration = draftDuration.trim() || '15 – 30 minutes';

    setDailyTarget(cleanDaily);
    setWeeklyGoalDays(cleanWeekly);
    setPreferredDuration(cleanDuration);

    vibexApiClient.setSavedLearningGoals({
      dailyPracticeTarget: cleanDaily,
      weeklyGoalDays: cleanWeekly,
      preferredPracticeDuration: cleanDuration,
    });

    const res = await vibexApiClient.updateUserProfile({
      daily_practice_target: cleanDaily,
      weekly_goal_days: cleanWeekly,
      preferred_practice_duration: cleanDuration,
    });
    if (res.ok && res.data) {
      setBackendProfile(res.data);
    }

    setIsSavingGoals(false);
    setIsEditingGoals(false);
  };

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

  const handleConfirmSignOut = () => {
    setShowSignOutConfirm(false);
    vibexApiClient.setAuthToken(null);
    logout();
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
  ];

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col gap-4 pb-28 text-white animate-in fade-in duration-300">
      {/* 1. PERSONAL PROFILE CARD */}
      <div
        data-testid="profile-header-card"
        className="relative p-5 sm:p-6 rounded-[28px] flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 shadow-xl overflow-hidden"
        style={{
          background:
            'linear-gradient(145deg, rgba(78, 63, 165, 0.9) 0%, rgba(136, 94, 194, 0.72) 100%)',
          backdropFilter: 'blur(18px)',
          border: '1.5px solid rgba(255, 255, 255, 0.28)',
        }}
      >
        {/* Subtle decorative headphones watermark matching reference */}
        <Headphones
          aria-hidden="true"
          className="hidden sm:block absolute right-16 top-5 w-14 h-14 text-white/10 pointer-events-none rotate-12"
        />

        {/* Top-Right Settings Gear Icon */}
        <button
          type="button"
          data-testid="profile-settings-btn"
          onClick={() => setShowPrivacyModal(true)}
          aria-label="Open Account Settings"
          className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-105 cursor-pointer z-10"
          style={{
            background: 'rgba(255, 255, 255, 0.18)',
            border: '1px solid rgba(255, 255, 255, 0.32)',
          }}
        >
          <Settings className="w-4 h-4 text-white" />
        </button>

        {/* Clickable Profile Avatar + Camera Edit Badge */}
        <div className="relative self-start sm:self-center shrink-0">
          <button
            type="button"
            data-testid="profile-avatar-trigger"
            onClick={handleOpenAvatarGallery}
            aria-label="Change profile picture"
            className="group relative p-1 rounded-full shadow-lg cursor-pointer transition-transform hover:scale-[1.03] active:scale-[0.98]"
            style={{
              background: 'linear-gradient(135deg, #F4607B 0%, #F6D781 100%)',
            }}
          >
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden bg-[#3B2E80] flex items-center justify-center">
              {!avatarLoadError ? (
                <img
                  src={displayedAvatarSrc}
                  alt={`${displayName} profile avatar`}
                  data-testid="profile-main-avatar-img"
                  onError={() => setAvatarLoadError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <UserIcon className="w-9 h-9 text-white/85" />
              )}
            </div>

            <span
              data-testid="profile-avatar-camera-badge"
              className="absolute bottom-0.5 right-0.5 w-7 h-7 rounded-full bg-white text-[#594EAD] flex items-center justify-center shadow-md border-2 border-[#E9DDFB] group-hover:bg-[#FFF0F3] group-hover:text-[#F4607B] transition-colors"
            >
              <Camera className="w-3.5 h-3.5" />
            </span>
          </button>
        </div>

        {/* Username + Level + XP Earned + XP Bar */}
        <div className="flex-1 min-w-0 flex flex-col gap-2.5 sm:pr-10">
          {!isEditingName ? (
            <div className="flex items-center gap-2 flex-wrap">
              <h1
                data-testid="profile-username-text"
                className="text-xl sm:text-2xl font-black tracking-tight text-white truncate"
              >
                {displayName}
              </h1>
              <button
                type="button"
                data-testid="profile-edit-username-btn"
                aria-label="Edit username"
                onClick={() => {
                  setEditName(displayName);
                  setIsEditingName(true);
                }}
                className="w-7 h-7 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer transition-colors"
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSaveUsername}
              className="flex flex-wrap items-center gap-2"
            >
              <input
                type="text"
                data-testid="profile-username-input"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="px-3 py-1.5 rounded-xl text-sm font-bold text-[#2D2654] bg-white border border-white focus:outline-none min-w-[160px]"
                placeholder="Enter username"
                autoFocus
              />
              <button
                type="submit"
                data-testid="profile-username-save-btn"
                disabled={isSavingName}
                className="px-3.5 py-1.5 rounded-xl text-xs font-black bg-[#F4607B] text-white cursor-pointer"
              >
                {isSavingName ? 'Saving...' : 'Save'}
              </button>
              <button
                type="button"
                onClick={() => setIsEditingName(false)}
                className="px-3 py-1.5 rounded-xl text-xs font-bold bg-white/18 text-white cursor-pointer"
              >
                Cancel
              </button>
            </form>
          )}

          {/* Level & XP Earned Pill */}
          <div className="flex items-center flex-wrap gap-2.5 text-xs font-bold text-white/90">
            <span className="inline-flex items-center gap-1.5">
              <span>{skillLevel}</span>
              <span>·</span>
              <span>Level {currentLevel}</span>
            </span>
            <span
              className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full text-xs font-black shadow-sm"
              style={{ background: '#F6D781', color: '#3C2F7D' }}
            >
              <Star className="w-3 h-3 fill-[#D99B00] text-[#D99B00]" />
              <span>{totalXp.toLocaleString()} XP</span>
            </span>
          </div>

          {/* XP Progress Bar */}
          <div className="flex flex-col gap-1">
            <div className="flex items-center justify-end text-[11px] font-bold text-white/85">
              <span>
                {currentLevelXp.toLocaleString()} / {xpPerLevel.toLocaleString()} XP
              </span>
            </div>
            <div className="w-full h-3 rounded-full bg-white/20 overflow-hidden p-0.5">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${xpPercent}%`,
                  background: 'linear-gradient(90deg, #E8B5F8 0%, #C69EF8 55%, #F4607B 100%)',
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* 2. LEARNING STATISTICS (3 COMPACT CARDS) */}
      <div
        data-testid="profile-progress-summary"
        className="grid grid-cols-3 gap-2.5 sm:gap-3.5"
      >
        {statBoxes.map((box) => (
          <div
            key={box.label}
            style={CREAM_CARD_STYLE}
            className="p-3 sm:p-4 flex flex-col sm:flex-row items-center justify-center text-center sm:text-left gap-1.5 sm:gap-3.5"
          >
            <div
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center shrink-0"
              style={{ background: box.tint }}
            >
              {box.icon}
            </div>
            <div className="min-w-0">
              <div className="text-lg sm:text-2xl font-black text-[#2D2654] leading-none">
                {box.value}
              </div>
              <div className="text-[10px] sm:text-xs font-bold text-[#6A5D9C] mt-1 leading-tight">
                {box.label}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 3. MY LEARNING SETUP */}
      <div
        style={CREAM_CARD_STYLE}
        data-testid="profile-learning-preferences"
        className="p-4 sm:p-5 flex flex-col gap-3.5"
      >
        <h2 className="text-sm sm:text-base font-black text-[#2D2654] flex items-center gap-2">
          <Layers className="w-4 h-4 text-[#7C5EC2]" />
          <span>My Learning Setup</span>
        </h2>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div
              className="w-20 h-20 rounded-2xl flex items-center justify-center shrink-0 overflow-hidden"
              style={{
                background: 'linear-gradient(145deg, #F3EEFC 0%, #E8E0FA 100%)',
                border: '1px solid rgba(89, 78, 173, 0.12)',
              }}
            >
              {activeArt.src ? (
                <img
                  src={activeArt.src}
                  alt={activeMeta.label}
                  className="w-16 h-16 object-contain drop-shadow-sm"
                />
              ) : (
                <span className="text-4xl">{activeArt.emoji}</span>
              )}
            </div>

            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h3
                  data-testid="profile-current-instrument-label"
                  className="text-lg sm:text-xl font-black text-[#2D2654] leading-tight"
                >
                  {activeMeta.label}
                </h3>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-[#E5F7E8] text-[#247A37]">
                  Selected
                </span>
              </div>
              <div className="text-xs font-bold text-[#5F538E] flex items-center gap-1.5">
                <UserIcon className="w-3.5 h-3.5 text-[#7C5EC2]" />
                <span>Mentor: {activeMeta.mentorName}</span>
              </div>
              <div className="text-xs font-bold text-[#5F538E] flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-[#7C5EC2]" />
                <span>Level: {skillLevel}</span>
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
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-black text-white shadow-md hover:brightness-105 active:scale-95 transition-all cursor-pointer shrink-0"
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

      {/* 4. MY LEARNING GOAL */}
      <div
        style={CREAM_CARD_STYLE}
        data-testid="profile-learning-goal-card"
        className="p-4 sm:p-5 flex flex-col gap-3.5"
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm sm:text-base font-black text-[#2D2654] flex items-center gap-2">
            <Target className="w-4 h-4 text-[#D83E5C]" />
            <span>My Learning Goal</span>
          </h2>

          {!isEditingGoals && (
            <button
              type="button"
              data-testid="profile-edit-goals-btn"
              onClick={() => {
                setDraftDailyTarget(dailyTarget);
                setDraftWeeklyDays(weeklyGoalDays);
                setDraftDuration(preferredDuration);
                setIsEditingGoals(true);
              }}
              className="inline-flex items-center gap-1 text-xs font-extrabold text-[#594EAD] hover:text-[#F4607B] cursor-pointer transition-colors"
            >
              <Pencil className="w-3.5 h-3.5" />
              <span>Edit Goals</span>
            </button>
          )}
        </div>

        {!isEditingGoals ? (
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            {/* Subtle goal illustration card */}
            <div
              className="hidden sm:flex w-20 h-20 rounded-2xl items-center justify-center shrink-0"
              style={{
                background: 'linear-gradient(145deg, #F3EEFC 0%, #FFEFF3 100%)',
                border: '1px solid rgba(89, 78, 173, 0.12)',
              }}
            >
              <Target className="w-9 h-9 text-[#F4607B]" />
            </div>

            <div className="flex-1 flex flex-col gap-2.5 text-xs sm:text-sm">
              <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 font-bold text-[#4B3F84]">
                  <Clock className="w-4 h-4 text-[#7C5EC2]" />
                  Daily Practice Target
                </span>
                <span
                  data-testid="goal-daily-value"
                  className="px-3 py-1 rounded-full text-xs font-black bg-[#F0EBFA] text-[#3B2E80]"
                >
                  {dailyTarget} minutes
                </span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 font-bold text-[#4B3F84]">
                  <Calendar className="w-4 h-4 text-[#7C5EC2]" />
                  Weekly Goal
                </span>
                <span
                  data-testid="goal-weekly-value"
                  className="px-3 py-1 rounded-full text-xs font-black bg-[#F0EBFA] text-[#3B2E80]"
                >
                  {weeklyGoalDays} {weeklyGoalDays === 1 ? 'day' : 'days'}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 font-bold text-[#4B3F84]">
                  <Hourglass className="w-4 h-4 text-[#7C5EC2]" />
                  Preferred Practice Duration
                </span>
                <span
                  data-testid="goal-duration-value"
                  className="px-3 py-1 rounded-full text-xs font-black bg-[#F0EBFA] text-[#3B2E80]"
                >
                  {preferredDuration}
                </span>
              </div>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSaveLearningGoals}
            data-testid="profile-edit-goals-form"
            className="flex flex-col gap-3 pt-1"
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label
                  htmlFor="goal-daily-input"
                  className="block text-[11px] font-extrabold text-[#4B3F84] mb-1"
                >
                  Daily Practice Target (min)
                </label>
                <input
                  id="goal-daily-input"
                  data-testid="goal-daily-input"
                  type="number"
                  min={5}
                  max={240}
                  step={5}
                  value={draftDailyTarget}
                  onChange={(e) => setDraftDailyTarget(Number(e.target.value))}
                  className="w-full px-3.5 py-2 rounded-xl text-xs font-bold bg-white border border-[#594EAD]/25 text-[#2D2654] focus:outline-none focus:border-[#F4607B]"
                />
              </div>

              <div>
                <label
                  htmlFor="goal-weekly-input"
                  className="block text-[11px] font-extrabold text-[#4B3F84] mb-1"
                >
                  Weekly Goal (days)
                </label>
                <select
                  id="goal-weekly-input"
                  data-testid="goal-weekly-input"
                  value={draftWeeklyDays}
                  onChange={(e) => setDraftWeeklyDays(Number(e.target.value))}
                  className="w-full px-3.5 py-2 rounded-xl text-xs font-bold bg-white border border-[#594EAD]/25 text-[#2D2654] focus:outline-none focus:border-[#F4607B]"
                >
                  {[1, 2, 3, 4, 5, 6, 7].map((d) => (
                    <option key={d} value={d}>
                      {d} {d === 1 ? 'day' : 'days'}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="goal-duration-input"
                  className="block text-[11px] font-extrabold text-[#4B3F84] mb-1"
                >
                  Preferred Practice Duration
                </label>
                <select
                  id="goal-duration-input"
                  data-testid="goal-duration-input"
                  value={draftDuration}
                  onChange={(e) => setDraftDuration(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl text-xs font-bold bg-white border border-[#594EAD]/25 text-[#2D2654] focus:outline-none focus:border-[#F4607B]"
                >
                  {DURATION_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsEditingGoals(false)}
                className="px-4 py-2 rounded-full text-xs font-bold bg-[#F4F0FA] text-[#4B3F84] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                data-testid="goal-save-btn"
                disabled={isSavingGoals}
                className="px-5 py-2 rounded-full text-xs font-black text-white bg-[#F4607B] cursor-pointer"
              >
                {isSavingGoals ? 'Saving...' : 'Save Goals'}
              </button>
            </div>
          </form>
        )}
      </div>

      {/* 5. ACCOUNT & SECURITY (ONLY PRIVACY & SECURITY + SIGN OUT) */}
      <div
        style={CREAM_CARD_STYLE}
        data-testid="profile-account-security-card"
        className="p-4 sm:p-5 flex flex-col gap-3"
      >
        <h2 className="text-sm sm:text-base font-black text-[#2D2654] flex items-center gap-2">
          <Settings className="w-4 h-4 text-[#7C5EC2]" />
          <span>Account & Security</span>
        </h2>

        <div className="flex flex-col divide-y divide-[#594EAD]/10 rounded-2xl bg-[#FAF7FE] border border-[#594EAD]/10 overflow-hidden">
          <button
            type="button"
            data-testid="profile-privacy-btn"
            onClick={() => setShowPrivacyModal(true)}
            className="w-full px-4 py-3 flex items-center justify-between gap-3 hover:bg-[#F2ECFC] transition-colors cursor-pointer text-left"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#EFEAF9] text-[#594EAD] flex items-center justify-center shrink-0">
                <Shield className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs sm:text-sm font-black text-[#2D2654]">
                  Privacy & Security
                </div>
                <div className="text-[11px] font-semibold text-[#6A5D9C]">
                  Account, password and data settings
                </div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#7C6FA8] shrink-0" />
          </button>

          <button
            type="button"
            data-testid="profile-signout-btn"
            onClick={() => setShowSignOutConfirm(true)}
            className="w-full px-4 py-3 flex items-center justify-between gap-3 hover:bg-[#FFF0F3] transition-colors cursor-pointer text-left"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#FFF0F3] text-[#F4607B] flex items-center justify-center shrink-0">
                <LogOut className="w-4 h-4" />
              </div>
              <span className="text-xs sm:text-sm font-black text-[#2D2654]">Sign Out</span>
            </div>
            <ChevronRight className="w-4 h-4 text-[#7C6FA8] shrink-0" />
          </button>
        </div>
      </div>

      {/* Avatar Gallery Modal */}
      <AvatarGalleryModal
        isOpen={showAvatarGallery}
        selectedSrc={displayedAvatarSrc}
        onSelectPreview={(avatar) => {
          setAvatarLoadError(false);
          setPreviewAvatarUrl(avatar.src);
        }}
        onSave={() => void handleSaveAvatar()}
        onCancel={handleCancelAvatarGallery}
        isSaving={isSavingAvatar}
      />

      {/* Privacy & Security Modal */}
      {showPrivacyModal && (
        <div
          data-testid="profile-privacy-modal"
          className="fixed inset-0 z-[75] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            style={CREAM_CARD_STYLE}
            className="w-full max-w-md p-5 sm:p-6 flex flex-col gap-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base sm:text-lg font-black text-[#2D2654] flex items-center gap-2">
                <Shield className="w-5 h-5 text-[#594EAD]" />
                <span>Privacy & Security</span>
              </h3>
              <button
                type="button"
                aria-label="Close Privacy & Security"
                onClick={() => setShowPrivacyModal(false)}
                className="w-8 h-8 rounded-full bg-[#F4F0FA] text-[#594EAD] flex items-center justify-center hover:bg-[#E7E0F6] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-2xl bg-[#F4F0FA] p-4 space-y-2 text-xs text-[#2D2654]">
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#6A5D9C]">Signed-in Name</span>
                <span className="font-black">{displayName}</span>
              </div>
              { (onboardingData?.email || backendProfile?.email) && (
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#6A5D9C]">Account Email</span>
                  <span className="font-black">
                    {onboardingData?.email || backendProfile?.email}
                  </span>
                </div>
              )}
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#6A5D9C]">Progress Protection</span>
                <span className="font-black text-[#247A37]">Per-Instrument Saved</span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setShowPrivacyModal(false);
                  setShowSignOutConfirm(true);
                }}
                className="px-4 py-2 rounded-full text-xs font-black text-[#C93B58] bg-[#FFF0F3] border border-[#F4607B]/50 cursor-pointer"
              >
                Sign Out
              </button>
              <button
                type="button"
                onClick={() => setShowPrivacyModal(false)}
                className="px-5 py-2 rounded-full text-xs font-black text-white bg-[#594EAD] cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Sign Out Confirmation Modal */}
      {showSignOutConfirm && (
        <div
          data-testid="profile-signout-confirm-modal"
          className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            style={CREAM_CARD_STYLE}
            className="w-full max-w-sm p-5 sm:p-6 flex flex-col gap-4 text-center"
          >
            <div className="w-11 h-11 rounded-full bg-[#FFF0F3] text-[#F4607B] mx-auto flex items-center justify-center">
              <LogOut className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black text-[#2D2654]">Sign Out?</h3>
              <p className="text-xs font-semibold text-[#6A5D9C] mt-1">
                Your progress, avatar, and learning goals stay safely saved.
              </p>
            </div>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                data-testid="profile-signout-cancel-btn"
                onClick={() => setShowSignOutConfirm(false)}
                className="flex-1 py-2.5 rounded-full text-xs font-bold bg-[#F4F0FA] text-[#4B3F84] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                data-testid="profile-signout-confirm-btn"
                onClick={handleConfirmSignOut}
                className="flex-1 py-2.5 rounded-full text-xs font-black text-white bg-[#F4607B] cursor-pointer"
              >
                Confirm Sign Out
              </button>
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
