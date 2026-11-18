/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useState } from 'react';
import {
  Bell,
  Trophy,
  Award,
  Music2,
  Sliders,
  ChevronRight,
  Play,
  Sparkles,
  Flame,
  Check,
  X,
  Compass,
  Star,
} from 'lucide-react';
import { useInstrument } from '../contexts/InstrumentContext';
import { useAuth } from '../contexts/AuthContext';
import { GuitarLesson } from '../types/guitarLessons';
import { UnifiedKingdomProgressService } from '../services/unifiedKingdomProgressService';
import { getKingdomByInstrument } from '../data/kingdoms/kingdomRegistry';
import { InstrumentType } from '../types/vibex';
import {
  OfficialMentorSprite,
  getMentorForInstrument,
} from '../components/common/OfficialMentorSprite';

interface HomeViewProps {
  onNavigateToLearn: () => void;
  onNavigateToPractice: () => void;
  onNavigateToSongs: () => void;
  onStartLesson: (lesson: GuitarLesson, initialStepIndex?: number) => void;
  streakCount: number;
}

/* ─── Floating Musical Note Decoration ───────────────────────────────────── */
const FloatingNote: React.FC<{
  note: string;
  style: React.CSSProperties;
}> = ({ note, style }) => (
  <span
    aria-hidden="true"
    className="absolute select-none pointer-events-none animate-bounce"
    style={{
      fontSize: '1.35rem',
      opacity: 0.24,
      color: '#FFFFFF',
      animationDuration: '3.6s',
      ...style,
    }}
  >
    {note}
  </span>
);

/* ─── Instrument Tile Metadata (Official 6-Colour VIBEX Palette) ─────────── */
interface InstrumentTileMeta {
  id: InstrumentType;
  label: string;
  kingdomName: string;
  emoji: string;
  accentHex: string;
  surfaceBg: string;
  iconBg: string;
  badgeTextHex: string;
  ringColor: string;
  mentorName: 'Vibe' | 'Echo';
}

const INSTRUMENT_TILES: InstrumentTileMeta[] = [
  {
    id: 'keyboard',
    label: 'Piano',
    kingdomName: 'Piano Kingdom',
    emoji: '🎹',
    accentHex: '#F4607B',
    surfaceBg:
      'linear-gradient(155deg, #FFF5F8 0%, #FFE4EC 100%)',
    iconBg: 'linear-gradient(135deg, #F4607B 0%, #F99E85 100%)',
    badgeTextHex: '#B62D4B',
    ringColor: '#F4607B',
    mentorName: 'Vibe',
  },
  {
    id: 'guitar',
    label: 'Guitar',
    kingdomName: 'Guitar Grove',
    emoji: '🎸',
    accentHex: '#F99E85',
    surfaceBg:
      'linear-gradient(155deg, #FFF8F4 0%, #FFEBD9 100%)',
    iconBg: 'linear-gradient(135deg, #F99E85 0%, #F6D781 100%)',
    badgeTextHex: '#A64D2B',
    ringColor: '#F99E85',
    mentorName: 'Vibe',
  },
  {
    id: 'violin',
    label: 'Violin',
    kingdomName: 'Violin Valley',
    emoji: '🎻',
    accentHex: '#594EAD',
    surfaceBg:
      'linear-gradient(155deg, #F7F5FF 0%, #E7E2FF 100%)',
    iconBg: 'linear-gradient(135deg, #594EAD 0%, #8375D8 100%)',
    badgeTextHex: '#43388E',
    ringColor: '#594EAD',
    mentorName: 'Echo',
  },
  {
    id: 'bansuri',
    label: 'Bansuri',
    kingdomName: 'Bansuri Bay',
    emoji: '🪈',
    accentHex: '#78C681',
    surfaceBg:
      'linear-gradient(155deg, #F4FBF5 0%, #DEF4E2 100%)',
    iconBg: 'linear-gradient(135deg, #78C681 0%, #5A9AD6 100%)',
    badgeTextHex: '#256934',
    ringColor: '#78C681',
    mentorName: 'Echo',
  },
];

const ALL_INSTRUMENTS: InstrumentType[] = [
  'keyboard',
  'guitar',
  'violin',
  'bansuri',
];

const CLAY_WHITE_CARD_STYLE: React.CSSProperties = {
  boxShadow:
    '0 14px 32px rgba(45, 30, 98, 0.26), inset 0 2px 0 rgba(255, 255, 255, 0.96)',
};

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigateToLearn,
  onNavigateToPractice,
  onNavigateToSongs,
  streakCount,
}) => {
  const { activeInstrument, setActiveInstrument } = useInstrument();
  const { onboardingData } = useAuth();

  const [showNotifications, setShowNotifications] = useState(false);
  const [activeQuickModal, setActiveQuickModal] = useState<
    null | 'progress' | 'achievements'
  >(null);
  const [progressTick, setProgressTick] = useState(0);

  useEffect(() => {
    const onProgressUpdate = () => setProgressTick((t) => t + 1);
    window.addEventListener('vibex:progress-updated', onProgressUpdate);
    window.addEventListener('storage', onProgressUpdate);
    return () => {
      window.removeEventListener('vibex:progress-updated', onProgressUpdate);
      window.removeEventListener('storage', onProgressUpdate);
    };
  }, []);

  const progressService = UnifiedKingdomProgressService.getInstance();

  // Compute real, honest stats across all 4 musical kingdoms
  const kingdomData = useMemo(() => {
    const byInstrument = ALL_INSTRUMENTS.reduce((acc, inst) => {
      acc[inst] = progressService.getInstrumentStats(inst);
      return acc;
    }, {} as Record<InstrumentType, ReturnType<typeof progressService.getInstrumentStats>>);

    const overallCompleted = ALL_INSTRUMENTS.reduce(
      (sum, inst) => sum + byInstrument[inst].completedCount,
      0
    );
    const overallTotal = ALL_INSTRUMENTS.reduce(
      (sum, inst) => sum + byInstrument[inst].totalCount,
      0
    );
    const overallStars = ALL_INSTRUMENTS.reduce(
      (sum, inst) => sum + byInstrument[inst].totalStars,
      0
    );
    const overallProgressPct =
      overallTotal > 0 ? Math.round((overallCompleted / overallTotal) * 100) : 0;

    const exploredKingdoms = ALL_INSTRUMENTS.filter(
      (inst) => byInstrument[inst].completedCount > 0
    ).length;

    const bossBadges = ALL_INSTRUMENTS.flatMap(
      (inst) => byInstrument[inst].bossBadges
    );

    const milestoneAchievements = [
      {
        id: 'first_lesson',
        title: 'First Note Played',
        desc: 'Complete your first guided lesson in any kingdom',
        unlocked: overallCompleted >= 1,
      },
      {
        id: 'five_lessons',
        title: 'Rising Musician',
        desc: 'Complete 5 lessons across VIBEX kingdoms',
        unlocked: overallCompleted >= 5,
      },
      {
        id: 'star_collector',
        title: 'Star Collector',
        desc: 'Earn at least 10 mastery stars',
        unlocked: overallStars >= 10,
      },
      {
        id: 'multi_instrument',
        title: 'Multi-Instrumentalist',
        desc: 'Complete a lesson in 2 or more instrument worlds',
        unlocked: exploredKingdoms >= 2,
      },
    ];

    const unlockedCount =
      milestoneAchievements.filter((a) => a.unlocked).length +
      bossBadges.length;

    return {
      byInstrument,
      overallCompleted,
      overallTotal,
      overallStars,
      overallProgressPct,
      bossBadges,
      milestoneAchievements,
      unlockedCount,
    };
  }, [progressService, activeInstrument, progressTick]);

  const activeStats = kingdomData.byInstrument[activeInstrument];
  const activeKingdom = getKingdomByInstrument(activeInstrument);
  const activeTile =
    INSTRUMENT_TILES.find((t) => t.id === activeInstrument) ||
    INSTRUMENT_TILES[0];
  const activeMentor = getMentorForInstrument(activeInstrument);
  const currentLessonNum = progressService.getCurrentLessonNumber(activeInstrument);

  const userName = onboardingData?.name?.trim().split(' ')[0] || 'Learner';
  const userInitial = userName[0]?.toUpperCase() || 'L';
  const displayStreak = Math.max(0, streakCount);

  const notifications = [
    {
      id: 'next-lesson',
      title: `Up next in ${activeKingdom.name}`,
      body: `Lesson ${currentLessonNum}: ${activeStats.currentLesson.title}`,
      accent: '#F4607B',
      actionLabel: 'Continue',
      onAction: () => {
        setShowNotifications(false);
        onNavigateToLearn();
      },
    },
    {
      id: 'mentor-tip',
      title: `${activeMentor === 'vibe' ? 'Vibe' : 'Echo'}'s Practice Tip`,
      body:
        activeStats.completedCount === 0
          ? `Start Lesson 1 in ${activeKingdom.name} to earn your first stars and XP.`
          : `You've completed ${activeStats.completedCount}/${activeStats.totalCount} lessons in ${activeKingdom.name} (${activeStats.progressPercent}%).`,
      accent: '#78C681',
      actionLabel: 'Practice',
      onAction: () => {
        setShowNotifications(false);
        onNavigateToPractice();
      },
    },
    {
      id: 'streak-status',
      title: `${displayStreak}-Day Musical Streak`,
      body: `${kingdomData.overallStars} stars & ${activeStats.totalXp} XP earned across all worlds.`,
      accent: '#F6D781',
    },
  ];

  return (
    <div className="w-full max-w-[480px] lg:max-w-6xl mx-auto pb-24 lg:pb-10 relative">
      {/* Background Ambient Notes */}
      <FloatingNote note="♩" style={{ top: '4%', left: '2%', animationDelay: '0s' }} />
      <FloatingNote note="♪" style={{ top: '14%', right: '3%', animationDelay: '0.8s' }} />
      <FloatingNote note="♫" style={{ top: '52%', left: '1%', animationDelay: '1.6s' }} />
      <FloatingNote note="♬" style={{ top: '76%', right: '2%', animationDelay: '2.2s' }} />

      {/* ═══════════════════════════════════════════════════════════════════
          MOBILE HERO HEADER (< lg) — Reference-Exact Purple Sky + Vibe & Echo
         ═══════════════════════════════════════════════════════════════════ */}
      <section className="lg:hidden relative z-20">
        {/* Top Bar: VIBEX Logo + Bell + Avatar (shown on mobile; tablet/desktop uses Navbar) */}
        <header className="md:hidden flex items-center justify-between px-1 pt-1 pb-3">
          <div className="flex items-center gap-2">
            <span
              className="w-8 h-8 rounded-xl flex items-center justify-center shadow-md"
              style={{
                background: 'linear-gradient(135deg, #F4607B 0%, #F99E85 100%)',
                boxShadow:
                  '0 4px 12px rgba(244, 96, 123, 0.45), inset 0 1.5px 0 rgba(255,255,255,0.55)',
              }}
            >
              <Music2 className="w-4 h-4 text-white" strokeWidth={2.6} />
            </span>
            <span className="text-xl font-black tracking-tight text-white drop-shadow-sm">
              VIBEX
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="relative">
              <button
                type="button"
                aria-label="Notifications"
                aria-expanded={showNotifications}
                onClick={() => setShowNotifications((prev) => !prev)}
                className="w-10 h-10 rounded-full flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
                style={{
                  background: 'rgba(255, 255, 255, 0.2)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(255, 255, 255, 0.35)',
                  boxShadow: '0 4px 12px rgba(42, 28, 96, 0.2)',
                }}
              >
                <Bell size={18} className="text-white" />
              </button>
              <span
                className="absolute top-0.5 right-0.5 w-2.5 h-2.5 rounded-full"
                style={{
                  background: '#F4607B',
                  border: '2px solid #594EAD',
                }}
              />
            </div>

            <button
              type="button"
              aria-label="View Progress Summary"
              onClick={() => setActiveQuickModal('progress')}
              className="w-10 h-10 rounded-full flex items-center justify-center font-black text-sm text-white cursor-pointer transition-transform active:scale-95"
              style={{
                background: 'linear-gradient(135deg, #F4607B 0%, #594EAD 100%)',
                border: '2px solid rgba(255, 255, 255, 0.8)',
                boxShadow: '0 4px 14px rgba(42, 28, 96, 0.32)',
              }}
            >
              {userInitial}
            </button>
          </div>
        </header>

        {/* Interactive Notification Popover */}
        {showNotifications && (
          <div
            className="mb-3 rounded-[24px] bg-[#FFF9FD]/98 text-[#2D2654] p-4 border border-white/95 relative z-30"
            style={CLAY_WHITE_CARD_STYLE}
          >
            <div className="flex items-center justify-between mb-2.5">
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#F4607B]" />
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#594EAD]">
                  Updates & Tips
                </span>
              </div>
              <button
                type="button"
                aria-label="Close notifications"
                onClick={() => setShowNotifications(false)}
                className="w-6 h-6 rounded-full bg-[#594EAD]/10 flex items-center justify-center text-[#594EAD] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="flex flex-col gap-2">
              {notifications.map((n) => (
                <div
                  key={n.id}
                  className="flex items-start justify-between gap-2.5 p-2.5 rounded-2xl bg-[#F6F4FC]"
                >
                  <div className="flex items-start gap-2 min-w-0">
                    <span
                      className="w-2 h-2 rounded-full mt-1.5 shrink-0"
                      style={{ backgroundColor: n.accent }}
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-extrabold text-[#2D2654] leading-snug">
                        {n.title}
                      </p>
                      <p className="text-[11px] font-medium text-[#625B84] leading-snug mt-0.5">
                        {n.body}
                      </p>
                    </div>
                  </div>
                  {n.onAction && n.actionLabel && (
                    <button
                      type="button"
                      onClick={n.onAction}
                      className="text-[11px] font-extrabold text-[#F4607B] hover:underline shrink-0 cursor-pointer pt-0.5"
                    >
                      {n.actionLabel}
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Mobile Greeting Row flanked by Official Vibe (Left) & Echo (Right) */}
        <div className="relative pt-2 pb-4 flex items-center justify-between gap-2">
          {/* Official Vibe Medallion (Left) */}
          <div className="flex flex-col items-center shrink-0">
            <div
              className="rounded-full overflow-hidden border-[3px] border-white bg-[#FFF9FD] shadow-[0_10px_24px_rgba(45,30,98,0.28)]"
              title="Vibe — Piano & Guitar AI Mentor"
            >
              <OfficialMentorSprite
                mentor="vibe"
                variant="chibi"
                expression="encouraging"
                size={72}
                shape="circle"
              />
            </div>
            <span className="mt-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold text-white bg-white/20 backdrop-blur-md border border-white/30">
              Vibe
            </span>
          </div>

          {/* Center Greeting */}
          <div className="flex-1 text-center min-w-0 px-1">
            <h1 className="text-[26px] sm:text-3xl font-black text-white leading-tight tracking-tight drop-shadow-sm">
              Hi, {userName}! 👋
            </h1>
            <p className="text-xs sm:text-sm text-white/90 font-semibold mt-1 leading-snug">
              Continue your musical adventure!
            </p>
            <div
              className="inline-flex items-center gap-1.5 mt-2.5 px-3 py-1 rounded-full text-xs font-extrabold text-white"
              style={{
                background: 'rgba(255, 255, 255, 0.2)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(255, 255, 255, 0.35)',
              }}
            >
              <Flame className="w-3.5 h-3.5 text-[#F6D781] fill-current" />
              <span>{displayStreak} day streak</span>
            </div>
          </div>

          {/* Official Echo Medallion (Right) */}
          <div className="flex flex-col items-center shrink-0">
            <div
              className="rounded-full overflow-hidden border-[3px] border-white bg-[#FFF9FD] shadow-[0_10px_24px_rgba(45,30,98,0.28)]"
              title="Echo — Violin & Bansuri AI Mentor"
            >
              <OfficialMentorSprite
                mentor="echo"
                variant="chibi"
                expression="encouraging"
                size={72}
                shape="circle"
              />
            </div>
            <span className="mt-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold text-white bg-white/20 backdrop-blur-md border border-white/30">
              Echo
            </span>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          DESKTOP HERO BANNER (lg+) — Reference-Exact Grand Magical Stage
         ═══════════════════════════════════════════════════════════════════ */}
      <section
        className="hidden lg:block relative rounded-[32px] p-8 mb-7 overflow-hidden border border-white/30"
        style={{
          background:
            'linear-gradient(135deg, rgba(89, 78, 173, 0.72) 0%, rgba(139, 102, 198, 0.62) 52%, rgba(244, 96, 123, 0.44) 100%)',
          backdropFilter: 'blur(20px)',
          boxShadow:
            '0 20px 46px rgba(42, 28, 96, 0.30), inset 0 2px 0 rgba(255, 255, 255, 0.35)',
        }}
      >
        {/* Subtle Bell trigger in desktop hero top-right */}
        <div className="absolute top-5 right-5 z-30">
          <button
            type="button"
            aria-label="Notifications"
            aria-expanded={showNotifications}
            onClick={() => setShowNotifications((prev) => !prev)}
            className="relative w-10 h-10 rounded-full flex items-center justify-center bg-white/20 hover:bg-white/30 border border-white/35 text-white transition-all cursor-pointer"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#F4607B] ring-2 ring-[#594EAD]" />
          </button>

          {showNotifications && (
            <div
              className="absolute right-0 mt-2.5 w-80 rounded-[24px] bg-[#FFF9FD]/98 text-[#2D2654] p-4 border border-white/95 z-40"
              style={CLAY_WHITE_CARD_STYLE}
            >
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#594EAD]">
                  Updates & Tips
                </span>
                <button
                  type="button"
                  onClick={() => setShowNotifications(false)}
                  className="w-6 h-6 rounded-full bg-[#594EAD]/10 flex items-center justify-center text-[#594EAD] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="flex flex-col gap-2">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className="flex items-start justify-between gap-2 p-2.5 rounded-2xl bg-[#F6F4FC]"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-extrabold text-[#2D2654]">
                        {n.title}
                      </p>
                      <p className="text-[11px] font-medium text-[#625B84] mt-0.5">
                        {n.body}
                      </p>
                    </div>
                    {n.onAction && n.actionLabel && (
                      <button
                        type="button"
                        onClick={n.onAction}
                        className="text-[11px] font-extrabold text-[#F4607B] hover:underline shrink-0 cursor-pointer"
                      >
                        {n.actionLabel}
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="relative z-10 grid grid-cols-[180px_1fr_180px] items-center gap-6">
          {/* Left Mentor: Official Vibe Portrait Medallion */}
          <div className="flex flex-col items-center">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-2 rounded-full opacity-55 blur-md"
                style={{
                  background:
                    'linear-gradient(135deg, #F4607B 0%, #F99E85 100%)',
                }}
              />
              <div className="relative w-40 h-40 rounded-full overflow-hidden border-4 border-white bg-[#FFF9FD] shadow-[0_14px_30px_rgba(45,30,98,0.34)] flex items-center justify-center">
                <OfficialMentorSprite
                  mentor="vibe"
                  variant="portrait"
                  size={160}
                  shape="circle"
                />
              </div>
            </div>
            <span className="mt-3 px-3 py-0.5 rounded-full text-xs font-extrabold text-white bg-[#F4607B]/85 border border-white/40 shadow-sm">
              Vibe · Piano & Guitar
            </span>
          </div>

          {/* Center Welcome Headline, CTA & 3 Raised Clay Stat Pills */}
          <div className="text-center flex flex-col items-center">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/20 border border-white/35 text-xs font-extrabold text-white mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#F6D781]" />
              Hi, {userName}! Ready to play?
            </span>

            <h1 className="text-4xl xl:text-5xl font-black text-white tracking-tight leading-tight drop-shadow-sm">
              Welcome to VIBEX!
            </h1>
            <p className="text-sm xl:text-base text-white/90 font-semibold mt-2 max-w-lg">
              Continue your musical adventure in{' '}
              <span className="font-extrabold text-[#F6D781]">
                {activeKingdom.name}
              </span>{' '}
              with interactive lessons, real-time audio feedback & songs.
            </p>

            {/* Glossy Continue Journey CTA */}
            <button
              type="button"
              onClick={onNavigateToLearn}
              className="mt-5 inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-black text-white transition-all hover:-translate-y-0.5 active:translate-y-0.5 cursor-pointer"
              style={{
                background:
                  'linear-gradient(135deg, #F4607B 0%, #F99E85 100%)',
                border: '2px solid rgba(255, 255, 255, 0.72)',
                boxShadow:
                  '0 8px 0 #C83E59, 0 14px 28px rgba(244, 96, 123, 0.48), inset 0 2px 3px rgba(255, 255, 255, 0.55)',
              }}
            >
              <span>Continue Journey</span>
              <ChevronRight className="w-4 h-4" strokeWidth={3} />
            </button>

            {/* 3 Raised Creamy-White Clay Stat Pills */}
            <div className="grid grid-cols-3 gap-3 mt-7 w-full max-w-xl">
              <button
                type="button"
                onClick={() => setActiveQuickModal('progress')}
                className="rounded-[22px] bg-[#FFF9FD]/95 text-[#2D2654] px-4 py-3 border border-white/95 text-left transition-transform hover:-translate-y-0.5 cursor-pointer"
                style={CLAY_WHITE_CARD_STYLE}
              >
                <div className="text-[11px] font-bold text-[#625B84]">
                  Your Progress
                </div>
                <div className="text-xl font-black text-[#594EAD] mt-0.5">
                  {kingdomData.overallProgressPct}%
                </div>
                <div className="text-[10px] font-bold text-[#78C681]">
                  {kingdomData.overallCompleted}/{kingdomData.overallTotal} lessons
                </div>
              </button>

              <button
                type="button"
                onClick={() => setActiveQuickModal('achievements')}
                className="rounded-[22px] bg-[#FFF9FD]/95 text-[#2D2654] px-4 py-3 border border-white/95 text-left transition-transform hover:-translate-y-0.5 cursor-pointer"
                style={CLAY_WHITE_CARD_STYLE}
              >
                <div className="text-[11px] font-bold text-[#625B84]">
                  Achievements
                </div>
                <div className="text-xl font-black text-[#F4607B] mt-0.5">
                  {kingdomData.unlockedCount}
                </div>
                <div className="text-[10px] font-bold text-[#625B84]">
                  {kingdomData.overallStars} ⭐ earned
                </div>
              </button>

              <div
                className="rounded-[22px] bg-[#FFF9FD]/95 text-[#2D2654] px-4 py-3 border border-white/95 text-left"
                style={CLAY_WHITE_CARD_STYLE}
              >
                <div className="text-[11px] font-bold text-[#625B84]">
                  Your Instruments
                </div>
                <div className="text-xl font-black text-[#5A9AD6] mt-0.5">
                  4
                </div>
                <div className="text-[10px] font-bold text-[#625B84]">
                  4 Musical Worlds
                </div>
              </div>
            </div>
          </div>

          {/* Right Mentor: Official Echo Portrait Medallion */}
          <div className="flex flex-col items-center">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-2 rounded-full opacity-55 blur-md"
                style={{
                  background:
                    'linear-gradient(135deg, #5A9AD6 0%, #594EAD 100%)',
                }}
              />
              <div className="relative w-40 h-40 rounded-full overflow-hidden border-4 border-white bg-[#FFF9FD] shadow-[0_14px_30px_rgba(45,30,98,0.34)] flex items-center justify-center">
                <OfficialMentorSprite
                  mentor="echo"
                  variant="portrait"
                  size={160}
                  shape="circle"
                />
              </div>
            </div>
            <span className="mt-3 px-3 py-0.5 rounded-full text-xs font-extrabold text-white bg-[#594EAD]/90 border border-white/40 shadow-sm">
              Echo · Violin & Bansuri
            </span>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          CONTINUE YOUR JOURNEY — Raised Creamy-White Claymorphic Hero Card
         ═══════════════════════════════════════════════════════════════════ */}
      <section className="relative z-10 mt-1">
        <div
          role="button"
          tabIndex={0}
          onClick={onNavigateToLearn}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onNavigateToLearn();
            }
          }}
          className="w-full bg-[#FFF9FD]/95 text-[#2D2654] rounded-[26px] border border-white/95 p-4 sm:p-5 flex items-center gap-3.5 sm:gap-5 cursor-pointer transition-transform hover:-translate-y-0.5 active:scale-[0.99]"
          style={CLAY_WHITE_CARD_STYLE}
        >
          {/* Miniature Colorful Kingdom Badge */}
          <div className="relative shrink-0">
            <div
              className="w-16 h-16 sm:w-[70px] sm:h-[70px] rounded-[20px] flex flex-col items-center justify-center shadow-md"
              style={{
                background: activeTile.iconBg,
                boxShadow:
                  '0 8px 18px rgba(89, 78, 173, 0.22), inset 0 2px 0 rgba(255, 255, 255, 0.55)',
              }}
            >
              <span className="text-3xl leading-none" aria-hidden="true">
                {activeTile.emoji}
              </span>
            </div>
            {/* Mini Mentor Portrait Badge */}
            <div className="absolute -bottom-1.5 -right-1.5 w-7 h-7 rounded-full overflow-hidden bg-[#FFF9FD] border-2 border-white shadow-md flex items-center justify-center">
              <OfficialMentorSprite
                mentor={activeMentor}
                variant="portrait"
                size={28}
                shape="circle"
              />
            </div>
          </div>

          {/* Kingdom Info, Real Lesson Title & Honest Progress Bar */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#F4607B]">
                Continue Your Journey
              </span>
              <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#594EAD]/10 text-[#594EAD]">
                {activeMentor === 'vibe' ? 'Vibe' : 'Echo'} Guides
              </span>
            </div>

            <h2 className="text-lg sm:text-xl font-black text-[#2D2654] truncate leading-snug mt-0.5">
              {activeKingdom.name}
            </h2>

            <p className="text-xs sm:text-sm font-semibold text-[#625B84] truncate">
              Lesson {currentLessonNum}: {activeStats.currentLesson.title}
            </p>

            {/* Honest Progress Bar */}
            <div className="mt-2.5">
              <div className="h-2.5 w-full rounded-full bg-[#EAE5F9] overflow-hidden shadow-inner">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${Math.max(0, Math.min(100, activeStats.progressPercent))}%`,
                    background:
                      activeStats.progressPercent >= 50
                        ? 'linear-gradient(90deg, #78C681 0%, #5A9AD6 100%)'
                        : 'linear-gradient(90deg, #F4607B 0%, #78C681 100%)',
                  }}
                />
              </div>
              <div className="flex items-center justify-between text-[11px] font-bold text-[#625B84] mt-1">
                <span className="text-[#594EAD]">
                  {activeStats.progressPercent}% complete
                </span>
                <span>
                  {activeStats.completedCount}/{activeStats.totalCount} lessons
                </span>
              </div>
            </div>
          </div>

          {/* Glossy Circular #F4607B Play Button */}
          <button
            type="button"
            aria-label={`Resume ${activeKingdom.name} Lesson ${currentLessonNum}`}
            onClick={(e) => {
              e.stopPropagation();
              onNavigateToLearn();
            }}
            className="w-13 h-13 sm:w-14 sm:h-14 rounded-full flex items-center justify-center shrink-0 cursor-pointer transition-transform hover:scale-105 active:scale-95"
            style={{
              background: 'linear-gradient(135deg, #F4607B 0%, #F99E85 100%)',
              border: '3px solid #FFFFFF',
              boxShadow:
                '0 8px 20px rgba(244, 96, 123, 0.48), inset 0 2px 3px rgba(255, 255, 255, 0.55)',
            }}
          >
            <Play
              size={22}
              color="#FFFFFF"
              fill="#FFFFFF"
              className="ml-0.5"
            />
          </button>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          CHOOSE AN INSTRUMENT — 2×2 Mobile / 4-Col Desktop Pastel Clay Tiles
         ═══════════════════════════════════════════════════════════════════ */}
      <section className="mt-6 relative z-10">
        <div className="flex items-center justify-between mb-3 px-0.5">
          <h2 className="text-base sm:text-lg font-black text-white tracking-tight drop-shadow-sm">
            Choose an Instrument
          </h2>
          <button
            type="button"
            onClick={onNavigateToLearn}
            className="text-xs font-extrabold text-white/90 hover:text-white flex items-center gap-1 px-3 py-1 rounded-full bg-white/15 border border-white/25 transition-colors cursor-pointer"
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Explore Map</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          {INSTRUMENT_TILES.map((tile) => {
            const isActive = activeInstrument === tile.id;
            const instStats = kingdomData.byInstrument[tile.id];

            return (
              <button
                key={tile.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveInstrument(tile.id)}
                className={`relative rounded-[26px] p-4 flex flex-col items-center text-center transition-all duration-200 cursor-pointer hover:-translate-y-1 active:scale-[0.98] ${
                  isActive ? 'scale-[1.01]' : ''
                }`}
                style={{
                  background: tile.surfaceBg,
                  border: isActive
                    ? `2.5px solid ${tile.ringColor}`
                    : '2px solid rgba(255, 255, 255, 0.92)',
                  boxShadow: isActive
                    ? `0 0 0 4px rgba(255, 255, 255, 0.45), 0 14px 30px rgba(45, 30, 98, 0.30), inset 0 2px 0 rgba(255,255,255,0.95)`
                    : '0 10px 24px rgba(45, 30, 98, 0.22), inset 0 2px 0 rgba(255,255,255,0.95)',
                }}
              >
                {/* Active Indicator Pill */}
                {isActive && (
                  <span
                    className="absolute top-2.5 right-2.5 inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[10px] font-extrabold text-white shadow-sm"
                    style={{ background: tile.accentHex }}
                  >
                    <Check className="w-2.5 h-2.5" strokeWidth={3} />
                    Active
                  </span>
                )}

                {/* Tactile 3D Medallion */}
                <div
                  className="w-14 h-14 rounded-[20px] flex items-center justify-center text-3xl mb-2.5"
                  style={{
                    background: tile.iconBg,
                    boxShadow:
                      '0 8px 16px rgba(45, 30, 98, 0.18), inset 0 2px 2px rgba(255, 255, 255, 0.55)',
                  }}
                >
                  <span aria-hidden="true">{tile.emoji}</span>
                </div>

                <span className="text-base font-black text-[#2D2654] leading-tight">
                  {tile.label}
                </span>
                <span
                  className="text-[11px] font-bold mt-0.5"
                  style={{ color: tile.badgeTextHex }}
                >
                  {tile.kingdomName}
                </span>

                {/* Honest per-instrument mini progress row */}
                <div className="mt-2.5 w-full pt-2 border-t border-[#2D2654]/8 flex items-center justify-between text-[10px] font-bold text-[#625B84]">
                  <span>
                    {instStats.completedCount}/{instStats.totalCount} lessons
                  </span>
                  <span style={{ color: tile.badgeTextHex }}>
                    {instStats.progressPercent}%
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          QUICK ACTION CARDS — Dandelion, Spring Green, Blue Lagoon, Dreamcicle
         ═══════════════════════════════════════════════════════════════════ */}
      <section className="mt-6 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          {/* My Progress — Dandelion (#F6D781) Clay Card */}
          <button
            type="button"
            onClick={() => setActiveQuickModal('progress')}
            className="rounded-[26px] p-4 text-left flex flex-col justify-between gap-3 transition-transform hover:-translate-y-1 active:scale-[0.98] cursor-pointer"
            style={{
              background: 'linear-gradient(145deg, #FFF7DC 0%, #F6D781 100%)',
              border: '2px solid rgba(255, 255, 255, 0.88)',
              boxShadow:
                '0 12px 26px rgba(45, 30, 98, 0.24), inset 0 2px 0 rgba(255, 255, 255, 0.9)',
            }}
          >
            <div className="flex items-center justify-between w-full">
              <div className="w-11 h-11 rounded-2xl bg-white/80 flex items-center justify-center shadow-sm">
                <Trophy className="w-5 h-5 text-[#9C6500]" />
              </div>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-black bg-white/75 text-[#6E4700]">
                {kingdomData.overallProgressPct}%
              </span>
            </div>
            <div>
              <div className="text-sm font-black text-[#3B2600] leading-snug">
                My Progress
              </div>
              <div className="text-[11px] font-bold text-[#6E4700]/85 mt-0.5">
                {activeStats.totalXp} XP · {kingdomData.overallStars} ⭐
              </div>
            </div>
          </button>

          {/* Achievements — Spring Green (#78C681) Clay Card */}
          <button
            type="button"
            onClick={() => setActiveQuickModal('achievements')}
            className="rounded-[26px] p-4 text-left flex flex-col justify-between gap-3 transition-transform hover:-translate-y-1 active:scale-[0.98] cursor-pointer"
            style={{
              background: 'linear-gradient(145deg, #E8FAEA 0%, #78C681 100%)',
              border: '2px solid rgba(255, 255, 255, 0.88)',
              boxShadow:
                '0 12px 26px rgba(45, 30, 98, 0.24), inset 0 2px 0 rgba(255, 255, 255, 0.9)',
            }}
          >
            <div className="flex items-center justify-between w-full">
              <div className="w-11 h-11 rounded-2xl bg-white/80 flex items-center justify-center shadow-sm">
                <Award className="w-5 h-5 text-[#1E6B2B]" />
              </div>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-black bg-white/75 text-[#175422]">
                {kingdomData.unlockedCount}
              </span>
            </div>
            <div>
              <div className="text-sm font-black text-[#123D1A] leading-snug">
                Achievements
              </div>
              <div className="text-[11px] font-bold text-[#175422]/85 mt-0.5">
                {kingdomData.unlockedCount === 0
                  ? 'Start unlocking badges'
                  : `${kingdomData.unlockedCount} badges unlocked`}
              </div>
            </div>
          </button>

          {/* Songs — Blue Lagoon (#5A9AD6) Clay Card */}
          <button
            type="button"
            onClick={onNavigateToSongs}
            className="rounded-[26px] p-4 text-left flex flex-col justify-between gap-3 transition-transform hover:-translate-y-1 active:scale-[0.98] cursor-pointer"
            style={{
              background: 'linear-gradient(145deg, #E2F1FF 0%, #5A9AD6 100%)',
              border: '2px solid rgba(255, 255, 255, 0.88)',
              boxShadow:
                '0 12px 26px rgba(45, 30, 98, 0.24), inset 0 2px 0 rgba(255, 255, 255, 0.9)',
            }}
          >
            <div className="flex items-center justify-between w-full">
              <div className="w-11 h-11 rounded-2xl bg-white/85 flex items-center justify-center shadow-sm">
                <Music2 className="w-5 h-5 text-[#235A8C]" />
              </div>
              <ChevronRight className="w-4 h-4 text-[#163D63]" strokeWidth={2.8} />
            </div>
            <div>
              <div className="text-sm font-black text-[#102E4D] leading-snug">
                Songs
              </div>
              <div className="text-[11px] font-bold text-[#163D63]/85 mt-0.5">
                Play real melodies
              </div>
            </div>
          </button>

          {/* Practice — Dreamcicle (#F99E85) Clay Card */}
          <button
            type="button"
            onClick={onNavigateToPractice}
            className="rounded-[26px] p-4 text-left flex flex-col justify-between gap-3 transition-transform hover:-translate-y-1 active:scale-[0.98] cursor-pointer"
            style={{
              background: 'linear-gradient(145deg, #FFF1EA 0%, #F99E85 100%)',
              border: '2px solid rgba(255, 255, 255, 0.88)',
              boxShadow:
                '0 12px 26px rgba(45, 30, 98, 0.24), inset 0 2px 0 rgba(255, 255, 255, 0.9)',
            }}
          >
            <div className="flex items-center justify-between w-full">
              <div className="w-11 h-11 rounded-2xl bg-white/85 flex items-center justify-center shadow-sm">
                <Sliders className="w-5 h-5 text-[#A63D24]" />
              </div>
              <ChevronRight className="w-4 h-4 text-[#6B2514]" strokeWidth={2.8} />
            </div>
            <div>
              <div className="text-sm font-black text-[#4A190C] leading-snug">
                Practice
              </div>
              <div className="text-[11px] font-bold text-[#6B2514]/85 mt-0.5">
                Tuner, BPM & Free Play
              </div>
            </div>
          </button>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          HONEST PROGRESS / ACHIEVEMENTS QUICK MODAL
         ═══════════════════════════════════════════════════════════════════ */}
      {activeQuickModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1E1642]/60 backdrop-blur-sm"
          onClick={() => setActiveQuickModal(null)}
        >
          <div
            className="w-full max-w-md rounded-[28px] bg-[#FFF9FD] text-[#2D2654] p-5 sm:p-6 border border-white"
            style={CLAY_WHITE_CARD_STYLE}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                {activeQuickModal === 'progress' ? (
                  <Trophy className="w-5 h-5 text-[#F4607B]" />
                ) : (
                  <Award className="w-5 h-5 text-[#78C681]" />
                )}
                <h3 className="text-lg font-black text-[#2D2654]">
                  {activeQuickModal === 'progress'
                    ? 'Your Real Progress'
                    : 'Your Achievements'}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setActiveQuickModal(null)}
                className="w-8 h-8 rounded-full bg-[#594EAD]/10 flex items-center justify-center text-[#594EAD] hover:bg-[#594EAD]/20 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {activeQuickModal === 'progress' ? (
              <div className="space-y-3">
                <div className="grid grid-cols-3 gap-2.5 text-center">
                  <div className="p-3 rounded-2xl bg-[#F6F4FC]">
                    <div className="text-lg font-black text-[#594EAD]">
                      {kingdomData.overallProgressPct}%
                    </div>
                    <div className="text-[10px] font-bold uppercase text-[#625B84]">
                      Overall
                    </div>
                  </div>
                  <div className="p-3 rounded-2xl bg-[#F6F4FC]">
                    <div className="text-lg font-black text-[#F4607B]">
                      {activeStats.totalXp}
                    </div>
                    <div className="text-[10px] font-bold uppercase text-[#625B84]">
                      Total XP
                    </div>
                  </div>
                  <div className="p-3 rounded-2xl bg-[#F6F4FC]">
                    <div className="text-lg font-black text-[#78C681]">
                      {kingdomData.overallStars}
                    </div>
                    <div className="text-[10px] font-bold uppercase text-[#625B84]">
                      Stars
                    </div>
                  </div>
                </div>

                <div className="space-y-2.5 pt-1">
                  {INSTRUMENT_TILES.map((tile) => {
                    const st = kingdomData.byInstrument[tile.id];
                    return (
                      <div
                        key={tile.id}
                        className="p-3 rounded-2xl bg-[#F6F4FC] flex items-center gap-3"
                      >
                        <span className="text-2xl">{tile.emoji}</span>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between text-xs font-extrabold text-[#2D2654]">
                            <span>{tile.kingdomName}</span>
                            <span>{st.progressPercent}%</span>
                          </div>
                          <div className="h-2 w-full rounded-full bg-white mt-1.5 overflow-hidden">
                            <div
                              className="h-full rounded-full"
                              style={{
                                width: `${st.progressPercent}%`,
                                background: tile.accentHex,
                              }}
                            />
                          </div>
                          <div className="text-[10px] font-semibold text-[#625B84] mt-1">
                            {st.completedCount}/{st.totalCount} lessons · {st.totalStars} ⭐
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="space-y-2.5">
                {kingdomData.milestoneAchievements.map((ach) => (
                  <div
                    key={ach.id}
                    className={`p-3 rounded-2xl border flex items-center gap-3 ${
                      ach.unlocked
                        ? 'bg-[#E8FAEA] border-[#78C681]'
                        : 'bg-[#F6F4FC] border-transparent opacity-80'
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        ach.unlocked
                          ? 'bg-[#78C681] text-white'
                          : 'bg-white text-[#625B84]'
                      }`}
                    >
                      <Star className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-black text-[#2D2654]">
                        {ach.title}
                      </div>
                      <div className="text-[11px] font-medium text-[#625B84]">
                        {ach.desc}
                      </div>
                    </div>
                    <span
                      className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                        ach.unlocked
                          ? 'bg-[#78C681] text-white'
                          : 'bg-white text-[#625B84]'
                      }`}
                    >
                      {ach.unlocked ? 'Unlocked' : 'Locked'}
                    </span>
                  </div>
                ))}

                {kingdomData.bossBadges.length > 0 && (
                  <div className="pt-2">
                    <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#594EAD] mb-2">
                      Kingdom Boss Badges
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {kingdomData.bossBadges.map((b) => (
                        <span
                          key={b.id}
                          className="px-3 py-1 rounded-full text-xs font-extrabold bg-[#F6D781]/60 text-[#4A2B00]"
                        >
                          🏆 {b.title}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                setActiveQuickModal(null);
                onNavigateToLearn();
              }}
              className="mt-5 w-full py-3 rounded-2xl text-sm font-black text-white cursor-pointer transition-transform active:scale-[0.98]"
              style={{
                background:
                  'linear-gradient(135deg, #F4607B 0%, #F99E85 100%)',
                boxShadow: '0 6px 16px rgba(244, 96, 123, 0.36)',
              }}
            >
              Go to {activeKingdom.name} Map
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
