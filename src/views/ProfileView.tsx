/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useInstrument } from '../contexts/InstrumentContext';
import { UnifiedKingdomProgressService } from '../services/unifiedKingdomProgressService';
import { getAllInstrumentThemes, VIBEX_SIX_COLOR_SWATCHES } from '../theme/instrumentThemes';
import { CURRICULA } from '../data/curriculumData';
import { InstrumentType } from '../types/vibex';
import {
  Settings,
  Star,
  ChevronRight,
  Award,
  TrendingUp,
  Info,
  Flame,
  BookOpen,
  Music,
  LogOut,
  CheckCircle2,
  Shield,
  X,
} from 'lucide-react';

interface ProfileViewProps {
  streakCount: number;
}

type ActivePanel = 'none' | 'progress' | 'achievements' | 'settings' | 'about';

const GLASS_CARD_STYLE: React.CSSProperties = {
  background: 'rgba(255, 255, 255, 0.15)',
  backdropFilter: 'blur(16px)',
  WebkitBackdropFilter: 'blur(16px)',
  borderRadius: '24px',
  border: '1px solid rgba(255, 255, 255, 0.25)',
  boxShadow: '0 10px 28px rgba(34, 24, 86, 0.2)',
};

const INSTRUMENT_PROGRESS_META: Array<{
  id: InstrumentType;
  label: string;
  emoji: string;
  barColor: string;
}> = [
  { id: 'keyboard', label: 'Piano', emoji: '🎹', barColor: '#F4607B' },
  { id: 'guitar', label: 'Guitar', emoji: '🎸', barColor: '#F99E85' },
  { id: 'violin', label: 'Violin', emoji: '🎻', barColor: '#5A9AD6' },
  { id: 'bansuri', label: 'Bansuri', emoji: '🪈', barColor: '#78C681' },
];

export const ProfileView: React.FC<ProfileViewProps> = ({ streakCount }) => {
  const { onboardingData, logout } = useAuth();
  const { activeInstrument, setActiveInstrument, theme } = useInstrument();
  const [activePanel, setActivePanel] = useState<ActivePanel>('none');

  // Honest real progress directly from UnifiedKingdomProgressService
  const progressService = UnifiedKingdomProgressService.getInstance();
  const pianoStats = progressService.getInstrumentStats('keyboard');
  const guitarStats = progressService.getInstrumentStats('guitar');
  const violinStats = progressService.getInstrumentStats('violin');
  const bansuriStats = progressService.getInstrumentStats('bansuri');

  const statsByInstrument: Record<InstrumentType, ReturnType<typeof progressService.getInstrumentStats>> = {
    keyboard: pianoStats,
    guitar: guitarStats,
    violin: violinStats,
    bansuri: bansuriStats,
  };

  const totalLessonsCompleted =
    pianoStats.completedCount +
    guitarStats.completedCount +
    violinStats.completedCount +
    bansuriStats.completedCount;

  const totalStarsEarned =
    pianoStats.totalStars +
    guitarStats.totalStars +
    violinStats.totalStars +
    bansuriStats.totalStars;

  const instrumentsExplored = (['keyboard', 'guitar', 'violin', 'bansuri'] as InstrumentType[]).filter(
    (inst) => statsByInstrument[inst].completedCount > 0 || inst === activeInstrument
  ).length;

  const totalXp = pianoStats.totalXp;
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

  const allThemes = getAllInstrumentThemes();
  const activeCurriculum = CURRICULA[activeInstrument] || CURRICULA.keyboard;
  const displayName = onboardingData?.name?.trim() || 'Music Explorer';
  const subtitle = onboardingData?.experienceLevel
    ? `${onboardingData.experienceLevel} · Music Explorer`
    : 'Music Explorer';

  const statBoxes = [
    {
      label: 'Lessons Completed',
      value: totalLessonsCompleted,
      icon: <BookOpen className="w-4 h-4 text-[#F4607B]" />,
    },
    {
      label: 'Stars Earned',
      value: totalStarsEarned,
      icon: <Star className="w-4 h-4 text-[#F6D781] fill-[#F6D781]" />,
    },
    {
      label: 'Day Streak',
      value: streakCount,
      icon: <Flame className="w-4 h-4 text-[#F99E85] fill-[#F99E85]" />,
    },
    {
      label: 'Instruments Explored',
      value: instrumentsExplored,
      icon: <Music className="w-4 h-4 text-[#78C681]" />,
    },
  ];

  const menuItems: Array<{
    key: ActivePanel;
    label: string;
    detail: string;
    icon: React.ReactNode;
  }> = [
    {
      key: 'progress',
      label: 'My Progress',
      detail: `${totalLessonsCompleted} lessons completed across 4 kingdoms`,
      icon: <TrendingUp className="w-5 h-5 text-[#78C681]" />,
    },
    {
      key: 'achievements',
      label: 'Achievements',
      detail: `${allBossBadges.length} boss badges earned`,
      icon: <Award className="w-5 h-5 text-[#F6D781]" />,
    },
    {
      key: 'settings',
      label: 'Settings',
      detail: `Active: ${theme.name} (${theme.kingdomName})`,
      icon: <Settings className="w-5 h-5 text-[#5A9AD6]" />,
    },
    {
      key: 'about',
      label: 'About VIBEX',
      detail: 'AI Music Instrument Learning Platform',
      icon: <Info className="w-5 h-5 text-[#F99E85]" />,
    },
  ];

  return (
    <div className="w-full max-w-3xl mx-auto flex flex-col gap-5 pb-28 text-white animate-in fade-in duration-300">
      {/* 1. Purple Glass Header Card with Avatar, Level Badge, XP Bar & Settings Gear */}
      <div
        style={{
          ...GLASS_CARD_STYLE,
          background:
            'linear-gradient(145deg, rgba(89, 78, 173, 0.72) 0%, rgba(140, 102, 198, 0.52) 100%)',
        }}
        className="relative p-6 flex flex-col items-center text-center gap-3.5"
      >
        {/* Top-Right Gear Icon */}
        <button
          type="button"
          onClick={() =>
            setActivePanel((prev) => (prev === 'settings' ? 'none' : 'settings'))
          }
          aria-label="Open Settings"
          className="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-105 cursor-pointer"
          style={{
            background: 'rgba(255, 255, 255, 0.18)',
            border: '1px solid rgba(255, 255, 255, 0.28)',
          }}
        >
          <Settings className="w-5 h-5 text-white" />
        </button>

        {/* Circular Avatar with Gradient Ring */}
        <div
          className="p-1 rounded-full shadow-lg"
          style={{
            background:
              'linear-gradient(135deg, #F4607B 0%, #F6D781 50%, #5A9AD6 100%)',
          }}
        >
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center text-4xl"
            style={{ background: '#42358A' }}
          >
            <span>{theme.icon}</span>
          </div>
        </div>

        {/* Username & Subtitle */}
        <div>
          <h1 className="text-2xl font-black tracking-tight text-white">
            {displayName}
          </h1>
          <p className="text-xs font-semibold text-white/75 mt-0.5">{subtitle}</p>
        </div>

        {/* Yellow Level Badge Pill */}
        <div
          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-black shadow-md"
          style={{
            background: '#F6D781',
            color: '#46378C',
          }}
        >
          <span>⭐</span>
          <span>Level {currentLevel}</span>
        </div>

        {/* XP Progress Bar */}
        <div className="w-full max-w-md flex flex-col gap-1.5 mt-1">
          <div className="flex items-center justify-between text-xs font-bold text-white/85">
            <span>Experience</span>
            <span>
              {currentLevelXp.toLocaleString()} / {xpPerLevel.toLocaleString()} XP
            </span>
          </div>
          <div className="w-full h-3 rounded-full bg-white/20 overflow-hidden p-0.5">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${Math.max(xpPercent, totalXp > 0 ? 6 : 0)}%`,
                background: 'linear-gradient(90deg, #F4607B 0%, #F6D781 100%)',
              }}
            />
          </div>
        </div>
      </div>

      {/* 2. Stats Row (4 Boxes) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {statBoxes.map((box) => (
          <div
            key={box.label}
            style={GLASS_CARD_STYLE}
            className="p-4 flex flex-col items-center text-center gap-1.5"
          >
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{ background: 'rgba(255, 255, 255, 0.16)' }}
            >
              {box.icon}
            </div>
            <span className="text-2xl font-black text-white leading-none">
              {box.value}
            </span>
            <span className="text-[11px] font-semibold text-white/75 leading-tight">
              {box.label}
            </span>
          </div>
        ))}
      </div>

      {/* 3. My Progress Section (4 Instrument Bars with Icons) */}
      <div style={GLASS_CARD_STYLE} className="p-5 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-extrabold text-white">My Progress</h2>
          <span className="text-xs font-semibold text-white/70">
            Tap an instrument to switch
          </span>
        </div>

        <div className="flex flex-col gap-3.5">
          {INSTRUMENT_PROGRESS_META.map((item) => {
            const instStats = statsByInstrument[item.id];
            const isSelected = activeInstrument === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveInstrument(item.id)}
                className="w-full text-left flex flex-col gap-1.5 p-2.5 rounded-2xl transition-all hover:bg-white/10 cursor-pointer"
                style={{
                  background: isSelected ? 'rgba(255, 255, 255, 0.12)' : 'transparent',
                }}
              >
                <div className="flex items-center justify-between text-sm font-bold">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{item.emoji}</span>
                    <span className="text-white">{item.label}</span>
                    {isSelected && (
                      <span
                        className="px-2 py-0.5 rounded-full text-[10px] font-extrabold"
                        style={{ background: '#F4607B', color: '#FFFFFF' }}
                      >
                        Active
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-xs font-extrabold text-white">
                    {instStats.progressPercent}%
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-white/20 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${instStats.progressPercent}%`,
                      background: item.barColor,
                    }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Menu Items (Rounded Glassmorphic Cards) */}
      <div className="flex flex-col gap-2.5">
        {menuItems.map((item) => {
          const isOpen = activePanel === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => setActivePanel(isOpen ? 'none' : item.key)}
              style={{
                ...GLASS_CARD_STYLE,
                border: isOpen
                  ? '1.5px solid #F4607B'
                  : '1px solid rgba(255, 255, 255, 0.25)',
              }}
              className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left transition-all hover:scale-[1.01] cursor-pointer"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div
                  className="w-10 h-10 rounded-2xl flex items-center justify-center shrink-0"
                  style={{ background: 'rgba(255, 255, 255, 0.16)' }}
                >
                  {item.icon}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-extrabold text-white">{item.label}</p>
                  <p className="text-xs text-white/70 truncate">{item.detail}</p>
                </div>
              </div>
              <ChevronRight
                className={`w-5 h-5 text-white/75 shrink-0 transition-transform ${
                  isOpen ? 'rotate-90 text-[#F4607B]' : ''
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* 5. Expandable Detail Panel for Menu Items */}
      {activePanel !== 'none' && (
        <div
          style={GLASS_CARD_STYLE}
          className="p-5 flex flex-col gap-4 animate-in fade-in duration-200"
        >
          <div className="flex items-center justify-between border-b border-white/20 pb-3">
            <h3 className="text-base font-extrabold text-white capitalize">
              {activePanel === 'about' ? 'About VIBEX' : activePanel}
            </h3>
            <button
              type="button"
              onClick={() => setActivePanel('none')}
              className="p-1.5 rounded-full bg-white/15 hover:bg-white/25 cursor-pointer"
              aria-label="Close panel"
            >
              <X className="w-4 h-4 text-white" />
            </button>
          </div>

          {activePanel === 'progress' && (
            <div className="flex flex-col gap-3">
              <p className="text-xs font-bold text-white/80 uppercase tracking-wider">
                {theme.name} Core Disciplines
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {activeCurriculum.focusAreas?.map((area, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 p-3 rounded-2xl text-xs font-semibold"
                    style={{ background: 'rgba(255, 255, 255, 0.12)' }}
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#78C681] shrink-0 mt-0.5" />
                    <span>{area}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activePanel === 'achievements' && (
            <div className="flex flex-col gap-3">
              {allBossBadges.length === 0 ? (
                <p className="text-xs text-white/80">
                  Complete kingdom boss lessons on the Adventure Map to unlock your first VIBEX achievement badges!
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {allBossBadges.map((badge) => (
                    <div
                      key={badge.id}
                      className="flex items-center gap-3 p-3 rounded-2xl"
                      style={{ background: 'rgba(255, 255, 255, 0.14)' }}
                    >
                      <Shield className="w-5 h-5 text-[#F6D781] shrink-0" />
                      <span className="text-xs font-bold text-white">{badge.title}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activePanel === 'settings' && (
            <div className="flex flex-col gap-4">
              <div>
                <p className="text-xs font-bold text-white/80 mb-2">
                  Switch Active Instrument Kingdom
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  {allThemes.map((t) => {
                    const isSelected = t.id === activeInstrument;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setActiveInstrument(t.id)}
                        className="p-3 rounded-2xl text-left flex items-center gap-2.5 transition-all cursor-pointer"
                        style={{
                          background: isSelected
                            ? 'rgba(244, 96, 123, 0.35)'
                            : 'rgba(255, 255, 255, 0.12)',
                          border: isSelected
                            ? '1.5px solid #F4607B'
                            : '1px solid rgba(255, 255, 255, 0.2)',
                        }}
                      >
                        <span className="text-2xl">{t.icon}</span>
                        <div className="min-w-0">
                          <p className="text-xs font-extrabold text-white truncate">
                            {t.name}
                          </p>
                          <p className="text-[10px] text-white/75 truncate">
                            {t.kingdomName}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={logout}
                className="self-start px-4 py-2.5 rounded-full text-xs font-bold flex items-center gap-2 transition-all hover:opacity-90 cursor-pointer"
                style={{
                  background: 'rgba(244, 96, 123, 0.28)',
                  border: '1px solid rgba(244, 96, 123, 0.65)',
                  color: '#FFFFFF',
                }}
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out &amp; Reset Onboarding</span>
              </button>
            </div>
          )}

          {activePanel === 'about' && (
            <div className="flex flex-col gap-3 text-xs text-white/85 leading-relaxed">
              <p>
                <strong>VIBEX</strong> is an AI-powered music instrument learning platform for Piano, Guitar, Violin, and Bansuri — combining interactive visualizers, real-time audio synthesis, and adventure-based mastery.
              </p>
              <div className="flex items-center gap-2 pt-1">
                <span className="text-[11px] font-bold text-white/70">VIBEX Palette:</span>
                {VIBEX_SIX_COLOR_SWATCHES.map((swatch) => (
                  <span
                    key={swatch.name}
                    className="w-4 h-4 rounded-full border border-white/40"
                    style={{ backgroundColor: swatch.hex }}
                    title={swatch.name}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
