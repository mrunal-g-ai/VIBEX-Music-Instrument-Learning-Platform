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
      className="relative w-full min-h-screen text-slate-100 flex flex-col items-center select-none overflow-x-hidden"
      style={{ backgroundColor: theme.palette.bgMain }}
    >
      {/* 1. KINGDOM HERO BANNER (Strictly isolated to active kingdom) */}
      <div
        className="w-full max-w-3xl px-4 pt-3 pb-2 flex items-center justify-between gap-3 z-30 border-b"
        style={{
          borderColor: theme.palette.borderSubtle,
          backgroundColor: `${theme.palette.bgCard}B3`,
        }}
      >
        <div className="flex items-center gap-2.5">
          <span className="text-2xl p-1.5 rounded-xl" style={{ backgroundColor: theme.palette.bgSurface }}>
            {theme.icon}
          </span>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base sm:text-lg font-black tracking-tight text-white uppercase">
                {currentKingdom.name}
              </h1>
              <span
                className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider"
                style={{
                  backgroundColor: `${theme.palette.primary}26`,
                  color: theme.palette.primary,
                  borderColor: `${theme.palette.primary}4D`,
                }}
              >
                {currentKingdom.regions.length} Regions
              </span>
            </div>
            <p className="text-[11px] truncate max-w-xs sm:max-w-md" style={{ color: theme.palette.textMuted }}>
              {currentKingdom.tagline}
            </p>
          </div>
        </div>

        {/* Discrete Instrument Switcher button */}
        <button
          onClick={() => setIsSwitcherModalOpen(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-mono font-bold transition-all hover:scale-105 shrink-0"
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

      {/* 2. STICKY TOP GLASSMORPHIC HUD */}
      <header
        className="sticky top-0 z-40 w-full max-w-3xl px-3 sm:px-6 py-2.5 backdrop-blur-xl border-b shadow-2xl flex items-center justify-between gap-3"
        style={{
          backgroundColor: `${theme.palette.bgCard}E6`,
          borderColor: theme.palette.borderSubtle,
        }}
      >
        {/* Left: Region Quick Selector Dropdown */}
        <div className="relative">
          <button
            onClick={() => setIsRegionMenuOpen(!isRegionMenuOpen)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-bold text-white transition-colors"
            style={{
              backgroundColor: theme.palette.bgSurface,
              borderColor: theme.palette.borderMedium,
            }}
          >
            <Compass className="w-4 h-4" style={{ color: theme.palette.primary }} />
            <span className="truncate max-w-[110px] sm:max-w-[150px]">
              {currentKingdom.name}
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {/* Region Selection Dropdown */}
          {isRegionMenuOpen && (
            <div
              className="absolute left-0 mt-2 w-64 rounded-2xl border p-2 shadow-2xl backdrop-blur-2xl z-50 flex flex-col gap-1 animate-in fade-in zoom-in-95 duration-150"
              style={{
                backgroundColor: `${theme.palette.bgCard}FA`,
                borderColor: theme.palette.borderFocus,
              }}
            >
              <div className="px-3 py-1.5 text-[10px] font-mono font-bold tracking-wider text-slate-400 uppercase">
                Jump to {currentKingdom.name} Region
              </div>
              {currentKingdom.regions.map((region) => (
                <button
                  key={region.id}
                  onClick={() => handleJumpToRegion(region.id)}
                  className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between text-slate-300 hover:text-white transition-colors"
                  style={{
                    backgroundColor: 'transparent',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.backgroundColor = `${theme.palette.primary}20`;
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent';
                  }}
                >
                  <span className="truncate">{region.name}</span>
                  <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-md text-slate-400 bg-white/5">
                    Region {region.regionNumber}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Center: Mentor Avatar Badge */}
        <div
          className="flex items-center gap-2 px-3 py-1 rounded-2xl border shadow-inner"
          style={{
            backgroundColor: theme.palette.bgSurface,
            borderColor: theme.palette.borderSubtle,
          }}
        >
          <VibexMentorAvatar size="sm" expression="happy" />
          <div className="flex flex-col">
            <span className="text-[11px] font-black leading-none text-white">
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
          {/* Stars */}
          <div
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl border text-xs font-mono font-black"
            style={{
              backgroundColor: `${theme.palette.primary}1A`,
              borderColor: `${theme.palette.primary}4D`,
              color: theme.palette.primary,
            }}
          >
            <Star className="w-3.5 h-3.5 fill-current" />
            <span>{stats.totalStars}/72</span>
          </div>

          {/* XP */}
          <div
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-xl border text-xs font-mono font-black text-amber-300"
            style={{
              backgroundColor: '#F59E0B1A',
              borderColor: '#F59E0B4D',
            }}
          >
            <Sparkles className="w-3.5 h-3.5 fill-current" />
            <span>{stats.totalXp} XP</span>
          </div>

          {/* Streak */}
          <div
            className="flex items-center gap-1 px-2.5 py-1 rounded-xl border text-xs font-mono font-black text-orange-400"
            style={{
              backgroundColor: '#FB923C1A',
              borderColor: '#FB923C4D',
            }}
          >
            <Flame className="w-3.5 h-3.5 fill-current" />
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

      {/* 4. FROSTED-GLASS LESSON PREVIEW POPUP */}
      {selectedLesson && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-200">
          <div
            className="relative w-full max-w-md rounded-3xl border p-6 flex flex-col gap-5 shadow-2xl animate-in zoom-in-95 duration-200"
            style={{
              backgroundColor: theme.palette.bgCard,
              borderColor: theme.palette.borderFocus,
              boxShadow: `0 20px 50px -10px ${theme.palette.glow}`,
            }}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedLesson(null)}
              className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-white transition-colors"
              style={{ backgroundColor: `${theme.palette.bgSurface}80` }}
            >
              <X className="w-4 h-4" />
            </button>

            {/* Header: Node Number & Kingdom Badge */}
            <div className="flex items-center gap-3">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl font-black shadow-lg"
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
                    className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-md"
                    style={{
                      backgroundColor: `${theme.palette.primary}20`,
                      color: theme.palette.primary,
                    }}
                  >
                    Level {selectedLesson.lessonNumber} • {currentKingdom.name}
                  </span>
                  {selectedLesson.isBoss && (
                    <span className="text-[10px] font-mono font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 border border-amber-500/40">
                      ★ Boss Milestone
                    </span>
                  )}
                </div>
                <h3 className="text-lg font-black text-white mt-1 leading-snug">
                  {selectedLesson.title}
                </h3>
              </div>
            </div>

            {/* Description & Objective */}
            <p className="text-xs leading-relaxed text-slate-300">
              {selectedLesson.subtitle}
            </p>

            {/* Lesson Metadata Pills */}
            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div
                className="p-2.5 rounded-xl border flex flex-col items-center gap-1"
                style={{
                  backgroundColor: theme.palette.bgSurface,
                  borderColor: theme.palette.borderSubtle,
                }}
              >
                <Clock className="w-4 h-4" style={{ color: theme.palette.primary }} />
                <span className="font-mono text-[11px] text-slate-300 font-bold">
                  {selectedLesson.durationMinutes} min
                </span>
              </div>
              <div
                className="p-2.5 rounded-xl border flex flex-col items-center gap-1"
                style={{
                  backgroundColor: theme.palette.bgSurface,
                  borderColor: theme.palette.borderSubtle,
                }}
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span className="font-mono text-[11px] text-slate-300 font-bold">
                  +{selectedLesson.xpReward} XP
                </span>
              </div>
              <div
                className="p-2.5 rounded-xl border flex flex-col items-center gap-1"
                style={{
                  backgroundColor: theme.palette.bgSurface,
                  borderColor: theme.palette.borderSubtle,
                }}
              >
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                <span className="font-mono text-[11px] text-slate-300 font-bold">
                  {progressService.current.getLessonStars(activeInstrument, selectedLesson.id)} / 3 Stars
                </span>
              </div>
            </div>

            {/* Mentor Guidance Tip */}
            <div
              className="p-3.5 rounded-2xl border flex items-start gap-3"
              style={{
                backgroundColor: theme.palette.bgSurface,
                borderColor: theme.palette.borderSubtle,
              }}
            >
              <VibexMentorAvatar size="sm" expression="encouraging" />
              <div className="text-xs leading-relaxed">
                <span className="font-bold text-white block mb-0.5">
                  {theme.mentorName} says:
                </span>
                <span className="text-slate-300">
                  {selectedLesson.isBoss
                    ? `This is a milestone recital challenge for ${currentKingdom.name}! Give it your all!`
                    : `Focus on clean tone and steady rhythm. You'll master this in no time!`}
                </span>
              </div>
            </div>

            {/* Action Buttons: Dual LEARN & PRACTICE */}
            <div className="flex items-center gap-3 pt-1">
              <button
                onClick={() => {
                  const lesson = selectedLesson;
                  setSelectedLesson(null);
                  onSelectLearn(lesson);
                }}
                className="flex-1 py-3 px-4 rounded-xl font-black text-xs flex items-center justify-center gap-2 border transition-all hover:scale-105"
                style={{
                  backgroundColor: theme.palette.bgSurface,
                  borderColor: theme.palette.borderMedium,
                  color: theme.palette.primary,
                }}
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
                className="flex-1 py-3 px-4 rounded-xl font-black text-xs flex items-center justify-center gap-2 shadow-lg transition-all hover:scale-105"
                style={{
                  backgroundColor: theme.buttons.primaryBg,
                  color: theme.buttons.primaryText,
                  boxShadow: theme.buttons.primaryShadow,
                }}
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
