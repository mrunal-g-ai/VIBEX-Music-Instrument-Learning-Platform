/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { InstrumentType } from '../../types/vibex';
import {
  KingdomLesson,
  MusicalKingdomConfig,
} from '../../types/kingdomAdventure';
import { getKingdomByInstrument } from '../../data/kingdoms/kingdomRegistry';
import { UnifiedKingdomProgressService } from '../../services/unifiedKingdomProgressService';
import { PianoKingdomSvg } from './environments/PianoKingdomSvg';
import { GuitarGroveSvg } from './environments/GuitarGroveSvg';
import { ViolinValleySvg } from './environments/ViolinValleySvg';
import { BansuriBaySvg } from './environments/BansuriBaySvg';
import { VibexMentorAvatar } from '../common/VibexMentorAvatar';
import { InstrumentSwitcherModal } from '../theme/InstrumentSwitcherModal';
import { useInstrument } from '../../contexts/InstrumentContext';
import {
  Star,
  Lock,
  Play,
  BookOpen,
  Zap,
  Flame,
  Clock,
  Compass,
  ChevronDown,
  X,
  Music2,
  Sparkles,
  Repeat,
} from 'lucide-react';

interface MusicalKingdomAdventureViewProps {
  activeInstrument: InstrumentType;
  onSelectInstrument?: (instrument: InstrumentType) => void;
  onSelectLearn: (lesson: KingdomLesson) => void;
  onSelectPractice: (lesson: KingdomLesson) => void;
}

export const MusicalKingdomAdventureView: React.FC<MusicalKingdomAdventureViewProps> = ({
  activeInstrument,
  onSelectInstrument,
  onSelectLearn,
  onSelectPractice,
}) => {
  const { theme } = useInstrument();
  const [selectedLesson, setSelectedLesson] = useState<KingdomLesson | null>(null);
  const [isRegionMenuOpen, setIsRegionMenuOpen] = useState(false);
  const [isSwitcherModalOpen, setIsSwitcherModalOpen] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const progressService = useRef(UnifiedKingdomProgressService.getInstance());

  // Strictly enforce content isolation: map displays ONLY the active instrument's kingdom!
  const currentKingdom: MusicalKingdomConfig = getKingdomByInstrument(activeInstrument);
  const stats = progressService.current.getInstrumentStats(activeInstrument);
  const activeLessonNum = progressService.current.getCurrentLessonNumber(activeInstrument);

  // Auto scroll to active lesson node
  useEffect(() => {
    if (!containerRef.current) return;
    const activeNode = currentKingdom.lessons.find((l) => l.lessonNumber === activeLessonNum);
    if (activeNode) {
      const coord = currentKingdom.nodeCoordinates[activeNode.lessonNumber];
      const targetY = coord ? coord.y - 400 : 0;
      containerRef.current.scrollTo({
        top: Math.max(0, targetY),
        behavior: 'smooth',
      });
    }
  }, [activeInstrument, activeLessonNum, currentKingdom]);

  const handleJumpToRegion = (regionId: string) => {
    setIsRegionMenuOpen(false);
    const region = currentKingdom.regions.find((r) => r.id === regionId);
    if (region && containerRef.current) {
      containerRef.current.scrollTo({
        top: Math.max(0, region.targetY - 200),
        behavior: 'smooth',
      });
    }
  };

  // Render environment strictly based on active instrument
  const renderKingdomEnvironment = () => {
    switch (activeInstrument) {
      case 'keyboard':
        return (
          <PianoKingdomSvg
            kingdom={currentKingdom}
            activeLessonNum={activeLessonNum}
            progressService={progressService.current}
            onSelectLesson={setSelectedLesson}
          />
        );
      case 'guitar':
        return (
          <GuitarGroveSvg
            kingdom={currentKingdom}
            activeLessonNum={activeLessonNum}
            progressService={progressService.current}
            onSelectLesson={setSelectedLesson}
          />
        );
      case 'violin':
        return (
          <ViolinValleySvg
            kingdom={currentKingdom}
            activeLessonNum={activeLessonNum}
            progressService={progressService.current}
            onSelectLesson={setSelectedLesson}
          />
        );
      case 'bansuri':
        return (
          <BansuriBaySvg
            kingdom={currentKingdom}
            activeLessonNum={activeLessonNum}
            progressService={progressService.current}
            onSelectLesson={setSelectedLesson}
          />
        );
      default:
        return (
          <PianoKingdomSvg
            kingdom={currentKingdom}
            activeLessonNum={activeLessonNum}
            progressService={progressService.current}
            onSelectLesson={setSelectedLesson}
          />
        );
    }
  };

  const p = currentKingdom.palette.officialHexes;

  return (
    <div
      className="relative w-full min-h-screen flex flex-col items-center select-none overflow-x-hidden animate-in fade-in duration-300"
      style={{
        backgroundColor: theme.palette.bgMain,
        color: theme.palette.textPrimary,
      }}
    >
      {/* 1. KINGDOM HERO BANNER (Strictly isolated to active kingdom) */}
      <div
        className="w-full max-w-3xl px-4 pt-3 pb-2 flex items-center justify-between gap-3 z-30 border-b backdrop-blur-md"
        style={{
          borderColor: theme.palette.borderSubtle,
          backgroundColor: `${theme.palette.bgCard}E6`,
        }}
      >
        <div className="flex items-center gap-2.5">
          <span
            className="text-2xl p-1.5 rounded-2xl border clay-pill"
            style={{
              backgroundColor: theme.palette.bgSurface,
              borderColor: theme.palette.borderSubtle,
            }}
          >
            {theme.icon}
          </span>
          <div>
            <div className="flex items-center gap-2">
              <h1
                className="text-base sm:text-lg font-black tracking-tight uppercase"
                style={{ color: theme.palette.textPrimary }}
              >
                {currentKingdom.name}
              </h1>
              <span
                className="clay-pill px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider border"
                style={{
                  backgroundColor: `${theme.palette.primary}20`,
                  color: theme.palette.primary,
                  borderColor: `${theme.palette.primary}4D`,
                }}
              >
                {currentKingdom.regions.length} Regions
              </span>
            </div>
            <p className="text-[11px] font-medium truncate max-w-xs sm:max-w-md" style={{ color: theme.palette.textMuted }}>
              {currentKingdom.tagline}
            </p>
          </div>
        </div>

        {/* Discrete Instrument Switcher button - Clay Pill */}
        <button
          onClick={() => setIsSwitcherModalOpen(true)}
          className="clay-pill flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-mono font-bold transition-transform hover:scale-105 shrink-0"
          style={{
            backgroundColor: theme.palette.bgSurface,
            borderColor: theme.palette.borderMedium,
            color: theme.palette.primary,
          }}
          title="Switch to another musical kingdom"
        >
          <Repeat className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Switch Instrument</span>
        </button>
      </div>

      {/* 2. STICKY TOP CLAYMORPHIC HUD */}
      <header
        className="sticky top-0 z-40 w-full max-w-3xl px-3 sm:px-6 py-2.5 backdrop-blur-xl border-b shadow-md flex items-center justify-between gap-3"
        style={{
          backgroundColor: `${theme.palette.bgCard}F2`,
          borderColor: theme.palette.borderSubtle,
        }}
      >
        {/* Left: Region Quick Selector Dropdown */}
        <div className="relative">
          <button
            onClick={() => setIsRegionMenuOpen(!isRegionMenuOpen)}
            className="clay-pill flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-bold transition-transform hover:scale-105"
            style={{
              backgroundColor: theme.palette.bgSurface,
              borderColor: theme.palette.borderMedium,
              color: theme.palette.textPrimary,
            }}
          >
            <Compass className="w-4 h-4" style={{ color: theme.palette.primary }} />
            <span className="truncate max-w-[110px] sm:max-w-[150px]">
              {currentKingdom.name}
            </span>
            <ChevronDown className="w-3.5 h-3.5" style={{ color: theme.palette.textMuted }} />
          </button>

          {/* Region Selection Dropdown - Clay Card */}
          {isRegionMenuOpen && (
            <div
              className="clay-card absolute left-0 mt-2 w-64 rounded-3xl border p-2 shadow-2xl backdrop-blur-2xl z-50 flex flex-col gap-1 animate-in fade-in zoom-in-95 duration-150"
              style={{
                backgroundColor: theme.palette.bgCard,
                borderColor: theme.palette.borderFocus,
              }}
            >
              <div
                className="px-3 py-1.5 text-[10px] font-mono font-bold tracking-wider uppercase"
                style={{ color: theme.palette.textMuted }}
              >
                Jump to {currentKingdom.name} Region
              </div>
              {currentKingdom.regions.map((region) => (
                <button
                  key={region.id}
                  onClick={() => handleJumpToRegion(region.id)}
                  className="w-full text-left px-3 py-2 rounded-2xl text-xs font-bold flex items-center justify-between transition-colors hover:bg-white/60"
                  style={{
                    color: theme.palette.textPrimary,
                  }}
                >
                  <span className="truncate">{region.name}</span>
                  <span
                    className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border"
                    style={{
                      backgroundColor: theme.palette.bgSurface,
                      borderColor: theme.palette.borderSubtle,
                      color: theme.palette.primary,
                    }}
                  >
                    Region {region.regionNumber}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Center: Mentor Avatar Badge - Clay Pill */}
        <div
          className="clay-pill flex items-center gap-2 px-3 py-1 rounded-full border shadow-sm"
          style={{
            backgroundColor: theme.palette.bgSurface,
            borderColor: theme.palette.borderSubtle,
          }}
        >
          <VibexMentorAvatar size="sm" expression="happy" />
          <div className="flex flex-col">
            <span
              className="text-[11px] font-black leading-none"
              style={{ color: theme.palette.textPrimary }}
            >
              {theme.mentorName}
            </span>
            <span
              className="text-[9px] font-mono font-bold leading-tight"
              style={{ color: theme.palette.primary }}
            >
              {theme.name} Guide
            </span>
          </div>
        </div>

        {/* Right: Gamified Stats (Stars, XP, Streak) */}
        <div className="flex items-center gap-2">
          {/* Stars - Clay Pill */}
          <div
            className="clay-pill flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-mono font-black"
            style={{
              backgroundColor: theme.palette.bgSurface,
              borderColor: 'rgba(255, 198, 83, 0.4)',
              color: theme.palette.textPrimary,
            }}
          >
            <Star className="w-3.5 h-3.5 fill-current text-[#FFC653] star-shimmer" />
            <span>{stats.totalStars}/72</span>
          </div>

          {/* XP - Clay Pill */}
          <div
            className="clay-pill hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-mono font-black"
            style={{
              backgroundColor: theme.palette.bgSurface,
              borderColor: 'rgba(53, 208, 208, 0.4)',
              color: theme.palette.textPrimary,
            }}
          >
            <Sparkles className="w-3.5 h-3.5 fill-current text-[#35D0D0]" />
            <span>{stats.totalXp} XP</span>
          </div>

          {/* Streak - Clay Pill */}
          <div
            className="clay-pill flex items-center gap-1 px-2.5 py-1 rounded-full border text-xs font-mono font-black"
            style={{
              backgroundColor: theme.palette.bgSurface,
              borderColor: 'rgba(255, 153, 92, 0.4)',
              color: theme.palette.textPrimary,
            }}
          >
            <Flame className="w-3.5 h-3.5 fill-current text-[#FF995C]" />
            <span>{stats.streakDays}d</span>
          </div>
        </div>
      </header>

      {/* 3. VERTICAL ADVENTURE MAP CONTAINER */}
      <div
        ref={containerRef}
        className="w-full flex-1 overflow-y-auto overflow-x-hidden flex justify-center py-4 px-2"
        style={{ maxHeight: 'calc(100vh - 120px)' }}
      >
        <div className="w-full max-w-[600px] flex flex-col items-center">
          {renderKingdomEnvironment()}
        </div>
      </div>

      {/* 4. CLAYMORPHIC LESSON PREVIEW POPUP */}
      {selectedLesson && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div
            className="clay-card relative w-full max-w-md rounded-3xl border p-6 sm:p-7 flex flex-col gap-5 shadow-2xl animate-in zoom-in-95 duration-200"
            style={{
              backgroundColor: theme.palette.bgCard,
              borderColor: theme.palette.borderMedium,
            }}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedLesson(null)}
              className="clay-pill absolute top-4 right-4 p-2 rounded-full border text-slate-500 hover:text-black transition-transform hover:scale-110"
              style={{
                backgroundColor: theme.palette.bgSurface,
                borderColor: theme.palette.borderSubtle,
              }}
            >
              <X className="w-4 h-4" />
            </button>

            {/* Header: Node Number & Kingdom Badge */}
            <div className="flex items-center gap-3">
              <div
                className="clay-node w-12 h-12 rounded-2xl flex items-center justify-center text-xl font-black shrink-0"
                style={{
                  backgroundColor: theme.palette.primary,
                  color: theme.palette.textInverse,
                }}
              >
                {selectedLesson.lessonNumber}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span
                    className="clay-pill text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border"
                    style={{
                      backgroundColor: `${theme.palette.primary}20`,
                      color: theme.palette.primary,
                      borderColor: `${theme.palette.primary}4D`,
                    }}
                  >
                    Level {selectedLesson.lessonNumber} • {currentKingdom.name}
                  </span>
                  {selectedLesson.isBoss && (
                    <span
                      className="clay-pill text-[10px] font-mono font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full border"
                      style={{
                        backgroundColor: '#CA2D6420',
                        color: theme.palette.primary,
                        borderColor: theme.palette.primary,
                      }}
                    >
                      ★ Boss Recital
                    </span>
                  )}
                </div>
                <h3
                  className="text-lg font-black mt-1 leading-snug"
                  style={{ color: theme.palette.textPrimary }}
                >
                  {selectedLesson.title}
                </h3>
              </div>
            </div>

            {/* Description & Objective */}
            <p
              className="text-xs leading-relaxed font-medium"
              style={{ color: theme.palette.textMuted }}
            >
              {selectedLesson.subtitle}
            </p>

            {/* Lesson Metadata Pills */}
            <div className="grid grid-cols-3 gap-2.5 text-center text-xs">
              <div
                className="clay-pill p-2.5 rounded-2xl border flex flex-col items-center gap-1"
                style={{
                  backgroundColor: theme.palette.bgSurface,
                  borderColor: theme.palette.borderSubtle,
                }}
              >
                <Clock className="w-4 h-4 text-[#28C9F2]" />
                <span
                  className="font-mono text-[11px] font-bold"
                  style={{ color: theme.palette.textPrimary }}
                >
                  {selectedLesson.durationMinutes} min
                </span>
              </div>
              <div
                className="clay-pill p-2.5 rounded-2xl border flex flex-col items-center gap-1"
                style={{
                  backgroundColor: theme.palette.bgSurface,
                  borderColor: theme.palette.borderSubtle,
                }}
              >
                <Sparkles className="w-4 h-4 text-[#35D0D0]" />
                <span
                  className="font-mono text-[11px] font-bold"
                  style={{ color: theme.palette.textPrimary }}
                >
                  +{selectedLesson.xpReward} XP
                </span>
              </div>
              <div
                className="clay-pill p-2.5 rounded-2xl border flex flex-col items-center gap-1"
                style={{
                  backgroundColor: theme.palette.bgSurface,
                  borderColor: theme.palette.borderSubtle,
                }}
              >
                <Star className="w-4 h-4 fill-current text-[#FFC653] star-shimmer" />
                <span
                  className="font-mono text-[11px] font-bold"
                  style={{ color: theme.palette.textPrimary }}
                >
                  {progressService.current.getLessonStars(activeInstrument, selectedLesson.id)} / 3 Stars
                </span>
              </div>
            </div>

            {/* Mentor Guidance Tip */}
            <div
              className="clay-inset p-3.5 rounded-2xl flex items-start gap-3"
              style={{
                backgroundColor: theme.palette.bgSurface,
              }}
            >
              <VibexMentorAvatar size="sm" expression="encouraging" />
              <div className="text-xs leading-relaxed">
                <span
                  className="font-black block mb-0.5"
                  style={{ color: theme.palette.textPrimary }}
                >
                  {theme.mentorName} says:
                </span>
                <span style={{ color: theme.palette.textMuted }}>
                  {selectedLesson.isBoss
                    ? `This is a milestone recital challenge for ${currentKingdom.name}! Give it your all!`
                    : `Focus on clean tone and steady rhythm. You'll master this in no time!`}
                </span>
              </div>
            </div>

            {/* Action Buttons: Dual LEARN & PRACTICE */}
            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => {
                  const lesson = selectedLesson;
                  setSelectedLesson(null);
                  onSelectLearn(lesson);
                }}
                className="clay-btn-secondary flex-1 py-3.5 px-4 rounded-2xl font-black text-xs flex items-center justify-center gap-2 transition-transform"
              >
                <BookOpen className="w-4 h-4" />
                <span>LEARN</span>
              </button>

              <button
                onClick={() => {
                  const lesson = selectedLesson;
                  setSelectedLesson(null);
                  onSelectPractice(lesson);
                }}
                className="clay-btn-primary flex-1 py-3.5 px-4 rounded-2xl font-black text-xs flex items-center justify-center gap-2 transition-transform"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>PRACTICE</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Global Instrument Switcher Modal */}
      <InstrumentSwitcherModal
        isOpen={isSwitcherModalOpen}
        onClose={() => setIsSwitcherModalOpen(false)}
      />
    </div>
  );
};
