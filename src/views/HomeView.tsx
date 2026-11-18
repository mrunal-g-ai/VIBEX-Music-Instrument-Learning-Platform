/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Bell, Trophy, Music2, ChevronRight, Play } from 'lucide-react';
import { useInstrument } from '../contexts/InstrumentContext';
import { useAuth } from '../contexts/AuthContext';
import { GuitarLesson } from '../types/guitarLessons';
import { UnifiedKingdomProgressService } from '../services/unifiedKingdomProgressService';
import { getKingdomByInstrument } from '../data/kingdoms/kingdomRegistry';
import { InstrumentType } from '../types/vibex';

interface HomeViewProps {
  onNavigateToLearn: () => void;
  onNavigateToPractice: () => void;
  onNavigateToSongs: () => void;
  onStartLesson: (lesson: GuitarLesson, initialStepIndex?: number) => void;
  streakCount: number;
}

/* ─── Floating Musical Note ───────────────────────────────────────────── */
const FloatingNote: React.FC<{
  note: string;
  style: React.CSSProperties;
}> = ({ note, style }) => (
  <span
    aria-hidden="true"
    className="absolute select-none pointer-events-none animate-bounce"
    style={{
      fontSize: '1.35rem',
      opacity: 0.25,
      color: '#FFFFFF',
      animationDuration: '3.2s',
      ...style,
    }}
  >
    {note}
  </span>
);

/* ─── Vibe SVG Character (male chibi: brown hair, pink/coral jacket, headphones) ─── */
const VibeCharacter: React.FC = () => (
  <svg
    width="86"
    height="122"
    viewBox="0 0 90 128"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="Vibe character"
  >
    {/* Body – Dusty Red / Coral jacket (#F4607B) */}
    <ellipse cx="45" cy="92" rx="22" ry="20" fill="#F4607B" />
    {/* Jacket highlight */}
    <path d="M31 82 Q45 96 59 82" stroke="#F99E85" strokeWidth="3" fill="none" strokeLinecap="round" />
    {/* Inner shirt collar */}
    <polygon points="38,76 45,86 52,76" fill="#FFFFFF" opacity="0.85" />
    {/* Arms */}
    <ellipse cx="22" cy="88" rx="8" ry="6" fill="#F4607B" transform="rotate(-20 22 88)" />
    <ellipse cx="68" cy="88" rx="8" ry="6" fill="#F4607B" transform="rotate(20 68 88)" />
    {/* Hands */}
    <circle cx="16" cy="92" r="5" fill="#FFDAB9" />
    <circle cx="74" cy="92" r="5" fill="#FFDAB9" />
    {/* Neck */}
    <rect x="39" y="68" width="12" height="10" rx="4" fill="#FFDAB9" />
    {/* Headphones resting around neck */}
    <path d="M31 75 Q45 84 59 75" stroke="#594EAD" strokeWidth="3.5" fill="none" strokeLinecap="round" />
    <rect x="27" y="72" width="7" height="10" rx="3.5" fill="#594EAD" />
    <rect x="56" y="72" width="7" height="10" rx="3.5" fill="#594EAD" />
    <rect x="28.5" y="74" width="4" height="6" rx="2" fill="#F6D781" />
    <rect x="57.5" y="74" width="4" height="6" rx="2" fill="#F6D781" />
    {/* Head */}
    <ellipse cx="45" cy="52" rx="22" ry="21" fill="#FFDAB9" />
    {/* Hair – brown, stylized chibi bangs */}
    <ellipse cx="45" cy="33" rx="22" ry="12" fill="#6B3A2A" />
    <ellipse cx="27" cy="40" rx="8" ry="10" fill="#6B3A2A" />
    <ellipse cx="63" cy="40" rx="8" ry="10" fill="#6B3A2A" />
    <ellipse cx="45" cy="29" rx="16" ry="8" fill="#7D4634" />
    <polygon points="34,36 40,45 45,36" fill="#6B3A2A" />
    <polygon points="46,35 52,44 57,36" fill="#6B3A2A" />
    {/* Eyes */}
    <ellipse cx="37" cy="53" rx="4" ry="4.8" fill="#2D1A0E" />
    <ellipse cx="53" cy="53" rx="4" ry="4.8" fill="#2D1A0E" />
    <circle cx="38.5" cy="51.5" r="1.5" fill="#FFFFFF" />
    <circle cx="54.5" cy="51.5" r="1.5" fill="#FFFFFF" />
    {/* Smile */}
    <path d="M39 61 Q45 66 51 61" stroke="#C0785A" strokeWidth="2" fill="none" strokeLinecap="round" />
    {/* Blush */}
    <ellipse cx="31" cy="58" rx="4.5" ry="2.5" fill="#F99E85" opacity="0.6" />
    <ellipse cx="59" cy="58" rx="4.5" ry="2.5" fill="#F99E85" opacity="0.6" />
    {/* Over-head headphone band */}
    <path d="M23 48 Q45 23 67 48" stroke="#3B317A" strokeWidth="3.5" fill="none" strokeLinecap="round" />
    <rect x="18" y="45" width="9" height="13" rx="4.5" fill="#594EAD" />
    <rect x="63" y="45" width="9" height="13" rx="4.5" fill="#594EAD" />
    <rect x="20" y="47.5" width="5" height="8" rx="2.5" fill="#F4607B" />
    <rect x="65" y="47.5" width="5" height="8" rx="2.5" fill="#F4607B" />
    {/* Legs */}
    <rect x="34" y="108" width="10" height="12" rx="4" fill="#594EAD" />
    <rect x="46" y="108" width="10" height="12" rx="4" fill="#594EAD" />
    {/* Shoes */}
    <ellipse cx="39" cy="121" rx="8" ry="4" fill="#2B235A" />
    <ellipse cx="51" cy="121" rx="8" ry="4" fill="#2B235A" />
  </svg>
);

/* ─── Echo SVG Character (female chibi: purple-blue hair, warm top) ─────── */
const EchoCharacter: React.FC = () => (
  <svg
    width="86"
    height="122"
    viewBox="0 0 90 128"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="Echo character"
  >
    {/* Body – Dandelion warm top (#F6D781) */}
    <ellipse cx="45" cy="92" rx="22" ry="20" fill="#F6D781" />
    {/* Skirt – Plum Purple (#594EAD) */}
    <path d="M25 100 Q35 117 45 114 Q55 117 65 100 Z" fill="#594EAD" />
    {/* Arms */}
    <ellipse cx="22" cy="88" rx="8" ry="6" fill="#F6D781" transform="rotate(-20 22 88)" />
    <ellipse cx="68" cy="88" rx="8" ry="6" fill="#F6D781" transform="rotate(20 68 88)" />
    {/* Hands */}
    <circle cx="16" cy="92" r="5" fill="#FFDAB9" />
    <circle cx="74" cy="92" r="5" fill="#FFDAB9" />
    {/* Neck */}
    <rect x="39" y="68" width="12" height="10" rx="4" fill="#FFDAB9" />
    {/* Back hair – purple-blue */}
    <rect x="21" y="38" width="11" height="32" rx="5.5" fill="#594EAD" />
    <rect x="58" y="38" width="11" height="32" rx="5.5" fill="#594EAD" />
    {/* Head */}
    <ellipse cx="45" cy="52" rx="22" ry="21" fill="#FFDAB9" />
    {/* Top hair – Plum Purple & Blue Lagoon shimmer */}
    <ellipse cx="45" cy="33" rx="22" ry="13" fill="#594EAD" />
    <ellipse cx="45" cy="28" rx="18" ry="9" fill="#6F60C7" />
    <ellipse cx="38" cy="30" rx="6" ry="3.5" fill="#5A9AD6" opacity="0.55" />
    {/* Eyes */}
    <ellipse cx="37" cy="53" rx="4" ry="4.8" fill="#2D1A0E" />
    <ellipse cx="53" cy="53" rx="4" ry="4.8" fill="#2D1A0E" />
    <circle cx="38.5" cy="51.5" r="1.5" fill="#FFFFFF" />
    <circle cx="54.5" cy="51.5" r="1.5" fill="#FFFFFF" />
    {/* Eyelashes */}
    <line x1="34" y1="49" x2="32" y2="46" stroke="#2D1A0E" strokeWidth="1.4" strokeLinecap="round" />
    <line x1="37" y1="48" x2="37" y2="45" stroke="#2D1A0E" strokeWidth="1.4" strokeLinecap="round" />
    <line x1="53" y1="48" x2="53" y2="45" stroke="#2D1A0E" strokeWidth="1.4" strokeLinecap="round" />
    <line x1="56" y1="49" x2="58" y2="46" stroke="#2D1A0E" strokeWidth="1.4" strokeLinecap="round" />
    {/* Smile */}
    <path d="M39 61 Q45 66 51 61" stroke="#C0785A" strokeWidth="2" fill="none" strokeLinecap="round" />
    {/* Blush */}
    <ellipse cx="31" cy="58" rx="4.5" ry="2.5" fill="#F99E85" opacity="0.6" />
    <ellipse cx="59" cy="58" rx="4.5" ry="2.5" fill="#F99E85" opacity="0.6" />
    {/* Hair accessory – star clip */}
    <polygon
      points="62,34 63.5,37 67,37 64.5,39.5 65.5,43 62,41 58.5,43 59.5,39.5 57,37 60.5,37"
      fill="#F6D781"
    />
    {/* Legs */}
    <rect x="34" y="110" width="10" height="10" rx="4" fill="#7D6DD8" />
    <rect x="46" y="110" width="10" height="10" rx="4" fill="#7D6DD8" />
    {/* Shoes */}
    <ellipse cx="39" cy="121" rx="8" ry="4" fill="#594EAD" />
    <ellipse cx="51" cy="121" rx="8" ry="4" fill="#594EAD" />
  </svg>
);

/* ─── Instrument tile data (Official 6-colour palette) ─────────────────── */
interface InstrumentTile {
  id: InstrumentType;
  label: string;
  subtitle: string;
  emoji: string;
  bg: string;
  textColor: string;
  subTextColor: string;
}

const INSTRUMENT_TILES: InstrumentTile[] = [
  {
    id: 'keyboard',
    label: 'Piano',
    subtitle: 'Piano Kingdom',
    emoji: '🎹',
    bg: 'linear-gradient(135deg, #F4607B 0%, #F99E85 100%)',
    textColor: '#FFFFFF',
    subTextColor: 'rgba(255,255,255,0.85)',
  },
  {
    id: 'guitar',
    label: 'Guitar',
    subtitle: 'Guitar Grove',
    emoji: '🎸',
    bg: 'linear-gradient(135deg, #F99E85 0%, #F6D781 100%)',
    textColor: '#4A2B00',
    subTextColor: 'rgba(74,43,0,0.75)',
  },
  {
    id: 'violin',
    label: 'Violin',
    subtitle: 'Violin Valley',
    emoji: '🎻',
    bg: 'linear-gradient(135deg, #78C681 0%, #A4DFAB 100%)',
    textColor: '#123D1A',
    subTextColor: 'rgba(18,61,26,0.75)',
  },
  {
    id: 'bansuri',
    label: 'Bansuri',
    subtitle: 'Bansuri Bay',
    emoji: '🪈',
    bg: 'linear-gradient(135deg, #5A9AD6 0%, #594EAD 100%)',
    textColor: '#FFFFFF',
    subTextColor: 'rgba(255,255,255,0.85)',
  },
];

const INSTRUMENT_EMOJI: Record<InstrumentType, string> = {
  keyboard: '🎹',
  guitar: '🎸',
  violin: '🎻',
  bansuri: '🪈',
};

/* ─── Progress bar ──────────────────────────────────────────────────────── */
const ProgressBar: React.FC<{ pct: number }> = ({ pct }) => (
  <div
    style={{
      height: 7,
      borderRadius: 99,
      background: 'rgba(255,255,255,0.32)',
      overflow: 'hidden',
    }}
  >
    <div
      style={{
        height: '100%',
        width: `${Math.max(0, Math.min(100, pct))}%`,
        borderRadius: 99,
        background: '#FFFFFF',
        transition: 'width 0.35s ease',
      }}
    />
  </div>
);

/* ─── Glass card helper ─────────────────────────────────────────────────── */
const GlassCard: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
  className?: string;
  onClick?: () => void;
}> = ({ children, style, className = '', onClick }) => (
  <div
    onClick={onClick}
    className={className}
    style={{
      background: 'rgba(255,255,255,0.18)',
      backdropFilter: 'blur(16px)',
      WebkitBackdropFilter: 'blur(16px)',
      borderRadius: 24,
      border: '1px solid rgba(255,255,255,0.3)',
      boxShadow: '0 8px 24px rgba(34, 24, 78, 0.2)',
      ...style,
    }}
  >
    {children}
  </div>
);

/* ═══════════════════════════════════════════════════════════════════════════
   HomeView
   ═══════════════════════════════════════════════════════════════════════════ */
export const HomeView: React.FC<HomeViewProps> = ({
  onNavigateToLearn,
  onNavigateToPractice,
  onNavigateToSongs,
  streakCount,
}) => {
  const { activeInstrument, setActiveInstrument } = useInstrument();
  const { onboardingData } = useAuth();

  const progressService = UnifiedKingdomProgressService.getInstance();
  const stats = progressService.getInstrumentStats(activeInstrument);
  const kingdom = getKingdomByInstrument(activeInstrument);
  const currentLessonNum = progressService.getCurrentLessonNumber(activeInstrument);

  const userName = onboardingData?.name?.split(' ')[0] || 'Learner';
  const progressPct = stats.progressPercent;
  const displayStreak = stats.streakDays > 0 ? stats.streakDays : streakCount;

  const [showNotifToast, setShowNotifToast] = useState(false);

  return (
    <div
      className="w-full max-w-[460px] mx-auto pb-24 relative overflow-x-hidden"
    >
      {/* ── Floating musical notes in background ──────────────────────── */}
      <FloatingNote note="♩" style={{ top: '10%', left: '4%', animationDelay: '0s' }} />
      <FloatingNote note="♪" style={{ top: '19%', right: '5%', animationDelay: '0.7s' }} />
      <FloatingNote note="♫" style={{ top: '48%', left: '3%', animationDelay: '1.5s' }} />
      <FloatingNote note="♬" style={{ top: '67%', right: '4%', animationDelay: '2.1s' }} />
      <FloatingNote note="♪" style={{ top: '84%', left: '7%', animationDelay: '1.1s' }} />

      {/* ── Top Header Bar ────────────────────────────────────────────── */}
      <header className="flex items-center justify-between px-4 pt-2 pb-3 relative z-10">
        {/* Left: VIBEX Logo */}
        <div className="flex items-center gap-2">
          <span className="text-2xl leading-none" aria-hidden="true">
            🎵
          </span>
          <span className="text-xl font-black tracking-tight text-white leading-none">
            VIBEX
          </span>
        </div>

        {/* Right: Notification Bell + Avatar Circle */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <button
              type="button"
              aria-label="Notifications"
              onClick={() => setShowNotifToast((prev) => !prev)}
              className="w-10 h-10 rounded-full flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
              style={{
                background: 'rgba(255,255,255,0.18)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(255,255,255,0.3)',
              }}
            >
              <Bell size={18} color="#FFFFFF" />
            </button>
            <span
              className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full"
              style={{
                background: '#F4607B',
                border: '2px solid #594EAD',
              }}
            />
          </div>

          <button
            type="button"
            aria-label="Learner profile"
            onClick={onNavigateToPractice}
            className="w-10 h-10 rounded-full flex items-center justify-center font-extrabold text-sm text-white cursor-pointer transition-transform active:scale-95"
            style={{
              background: 'linear-gradient(135deg, #F4607B 0%, #594EAD 100%)',
              border: '2px solid rgba(255,255,255,0.65)',
              boxShadow: '0 4px 12px rgba(89, 78, 173, 0.4)',
            }}
          >
            {userName[0]?.toUpperCase() ?? 'L'}
          </button>
        </div>
      </header>

      {/* Optional lightweight notification popover */}
      {showNotifToast && (
        <div className="px-4 mb-2 relative z-20">
          <GlassCard
            style={{ padding: '10px 14px', borderRadius: 16 }}
            onClick={() => setShowNotifToast(false)}
          >
            <p className="text-xs text-white/90 font-medium">
              ✨ Ready for Lesson {currentLessonNum} in {kingdom.name}? Keep your {displayStreak}-day streak glowing!
            </p>
          </GlassCard>
        </div>
      )}

      {/* ── Greeting + Vibe (Left) & Echo (Right) Characters ──────────── */}
      <section className="relative px-4 pt-3 pb-5 min-h-[158px] flex flex-col justify-center">
        {/* Vibe – LEFT */}
        <div
          className="absolute left-0 bottom-0 pointer-events-none select-none z-10"
          style={{ filter: 'drop-shadow(0 8px 16px rgba(24, 16, 62, 0.32))' }}
        >
          <VibeCharacter />
        </div>

        {/* Center Greeting */}
        <div className="text-center px-[76px] relative z-10">
          <h1 className="text-3xl font-bold text-white leading-tight tracking-tight">
            Hi, {userName}! 👋
          </h1>
          <p className="text-sm text-white/80 font-medium mt-1">
            Continue your musical adventure!
          </p>

          {/* Streak pill */}
          <div
            className="inline-flex items-center gap-1.5 mt-3 px-3.5 py-1 rounded-full"
            style={{
              background: 'rgba(255,255,255,0.18)',
              backdropFilter: 'blur(12px)',
              border: '1px solid rgba(255,255,255,0.3)',
            }}
          >
            <span className="text-sm leading-none" aria-hidden="true">
              🔥
            </span>
            <span className="text-xs font-bold text-white">
              {displayStreak} day streak
            </span>
          </div>
        </div>

        {/* Echo – RIGHT */}
        <div
          className="absolute right-0 bottom-0 pointer-events-none select-none z-10"
          style={{ filter: 'drop-shadow(0 8px 16px rgba(24, 16, 62, 0.32))' }}
        >
          <EchoCharacter />
        </div>
      </section>

      {/* ── Continue Your Journey (Pink/Coral Hero Card) ──────────────── */}
      <section className="px-4 mt-2 relative z-10">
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
          className="w-full text-left flex items-center gap-3.5 p-5 cursor-pointer transition-transform active:scale-[0.99]"
          style={{
            background: 'linear-gradient(135deg, #F4607B 0%, #F99E85 100%)',
            borderRadius: 24,
            border: '1px solid rgba(255,255,255,0.38)',
            boxShadow: '0 12px 28px rgba(244, 96, 123, 0.42)',
          }}
        >
          {/* Instrument icon badge */}
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shrink-0"
            style={{
              background: 'rgba(255,255,255,0.24)',
              border: '1px solid rgba(255,255,255,0.35)',
            }}
          >
            {INSTRUMENT_EMOJI[activeInstrument]}
          </div>

          {/* Kingdom name, next lesson, progress bar */}
          <div className="flex-1 min-w-0">
            <div className="text-[11px] font-bold uppercase tracking-wider text-white/85">
              Continue Your Journey
            </div>
            <div className="text-lg font-extrabold text-white truncate leading-snug">
              {kingdom.name}
            </div>
            <div className="text-xs font-semibold text-white/90 mb-2">
              Next: Lesson {currentLessonNum}
            </div>
            <ProgressBar pct={progressPct} />
            <div className="flex items-center justify-between text-[11px] font-semibold text-white/85 mt-1">
              <span>{progressPct}%</span>
              <span>
                {stats.completedCount}/{stats.totalCount} lessons
              </span>
            </div>
          </div>

          {/* Pink play button circle */}
          <button
            type="button"
            aria-label={`Play Lesson ${currentLessonNum}`}
            onClick={(e) => {
              e.stopPropagation();
              onNavigateToLearn();
            }}
            className="w-12 h-12 rounded-full flex items-center justify-center shrink-0 cursor-pointer transition-transform hover:scale-105 active:scale-95"
            style={{
              background: 'linear-gradient(135deg, #FF3E6C 0%, #F4607B 100%)',
              border: '2.5px solid #FFFFFF',
              boxShadow: '0 6px 16px rgba(154, 24, 58, 0.35)',
            }}
          >
            <Play size={20} color="#FFFFFF" fill="#FFFFFF" className="ml-0.5" />
          </button>
        </div>
      </section>

      {/* ── Choose an Instrument (2×2 Grid) ───────────────────────────── */}
      <section className="px-4 mt-6 relative z-10">
        <div className="flex items-center justify-between mb-3.5">
          <h2 className="text-base font-extrabold text-white tracking-tight">
            Choose an Instrument
          </h2>
          <button
            type="button"
            onClick={onNavigateToLearn}
            className="text-xs font-semibold text-white/80 hover:text-white flex items-center gap-0.5 cursor-pointer bg-transparent border-0"
          >
            <span>Explore Map</span>
            <ChevronRight size={14} />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3.5">
          {INSTRUMENT_TILES.map((tile) => {
            const isActive = activeInstrument === tile.id;
            return (
              <button
                key={tile.id}
                type="button"
                onClick={() => {
                  setActiveInstrument(tile.id);
                  onNavigateToLearn();
                }}
                className="flex flex-col items-center justify-center gap-1.5 py-5 px-4 cursor-pointer transition-transform hover:-translate-y-0.5 active:scale-[0.98]"
                style={{
                  background: tile.bg,
                  borderRadius: 24,
                  border: isActive
                    ? '2.5px solid #FFFFFF'
                    : '1.5px solid rgba(255,255,255,0.35)',
                  boxShadow: isActive
                    ? '0 0 0 3px rgba(255,255,255,0.28), 0 10px 22px rgba(28, 18, 70, 0.28)'
                    : '0 8px 18px rgba(28, 18, 70, 0.22)',
                }}
              >
                <span className="text-4xl leading-none mb-1" aria-hidden="true">
                  {tile.emoji}
                </span>
                <span
                  className="text-sm font-extrabold tracking-tight"
                  style={{ color: tile.textColor }}
                >
                  {tile.label}
                </span>
                <span
                  className="text-[11px] font-semibold"
                  style={{ color: tile.subTextColor }}
                >
                  {tile.subtitle}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* ── My Progress & Songs Shortcut Cards (2-Column Grid) ────────── */}
      <section className="px-4 mt-5 relative z-10">
        <div className="grid grid-cols-2 gap-3.5">
          {/* My Progress */}
          <GlassCard
            className="p-4 cursor-pointer transition-transform hover:-translate-y-0.5 active:scale-[0.98]"
            onClick={onNavigateToPractice}
          >
            <div className="flex flex-col gap-2.5">
              <div
                className="w-11 h-11 rounded-2xl flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, #F6D781 0%, #F99E85 100%)',
                  boxShadow: '0 4px 12px rgba(246, 215, 129, 0.35)',
                }}
              >
                <Trophy size={22} color="#5A3200" />
              </div>
              <div>
                <div className="text-sm font-extrabold text-white leading-snug">
                  My Progress
                </div>
                <div className="text-xs text-white/80 font-medium mt-0.5">
                  {stats.totalXp} XP · {stats.totalStars} ⭐
                </div>
              </div>
            </div>
          </GlassCard>

          {/* Songs Shortcut */}
          <GlassCard
            className="p-4 cursor-pointer transition-transform hover:-translate-y-0.5 active:scale-[0.98]"
            onClick={onNavigateToSongs}
          >
            <div className="flex flex-col gap-2.5">
              <div
                className="w-11 h-11 rounded-2xl flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, #5A9AD6 0%, #594EAD 100%)',
                  boxShadow: '0 4px 12px rgba(90, 154, 214, 0.35)',
                }}
              >
                <Music2 size={22} color="#FFFFFF" />
              </div>
              <div>
                <div className="text-sm font-extrabold text-white leading-snug">
                  Songs
                </div>
                <div className="text-xs text-white/80 font-medium mt-0.5">
                  Play real melodies
                </div>
              </div>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* ── Quick Stats Glass Strip (Honest UnifiedKingdomProgressService data) ── */}
      <section className="px-4 mt-4 relative z-10">
        <GlassCard className="px-4 py-3.5">
          <div className="grid grid-cols-3 divide-x divide-white/20 text-center">
            <div>
              <div className="text-xl font-black" style={{ color: '#F6D781' }}>
                {stats.totalXp}
              </div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-white/75">
                Total XP
              </div>
            </div>
            <div>
              <div className="text-xl font-black" style={{ color: '#F99E85' }}>
                {displayStreak}
              </div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-white/75">
                Day Streak
              </div>
            </div>
            <div>
              <div className="text-xl font-black" style={{ color: '#78C681' }}>
                {stats.totalStars}
              </div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-white/75">
                Stars
              </div>
            </div>
          </div>
        </GlassCard>
      </section>
    </div>
  );
};
