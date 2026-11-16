/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { InstrumentType } from '../../types/vibex';
import {
  KingdomId,
  KingdomLesson,
  MusicalKingdomConfig,
} from '../../types/kingdomAdventure';
import {
  ALL_MUSICAL_KINGDOMS,
  getKingdomByInstrument,
} from '../../data/kingdoms/kingdomRegistry';
import { UnifiedKingdomProgressService } from '../../services/unifiedKingdomProgressService';
import { PianoKingdomSvg } from './environments/PianoKingdomSvg';
import { GuitarGroveSvg } from './environments/GuitarGroveSvg';
import { ViolinValleySvg } from './environments/ViolinValleySvg';
import { BansuriBaySvg } from './environments/BansuriBaySvg';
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
} from 'lucide-react';

interface MusicalKingdomAdventureViewProps {
  activeInstrument: InstrumentType;
  onSelectInstrument?: (instrument: InstrumentType) => void;
  onSelectLearn: (lesson: KingdomLesson) => void;
  onSelectPractice: (lesson: KingdomLesson) => void;
}

const KINGDOM_TAB_ITEMS: {
  instrument: InstrumentType;
  label: string;
  icon: string;
  kingdomId: KingdomId;
  color: string;
}[] = [
  {
    instrument: 'keyboard',
    label: 'Piano Kingdom',
    icon: '🎹',
    kingdomId: 'piano_kingdom',
    color: '#F9C30C',
  },
  {
    instrument: 'guitar',
    label: 'Guitar Grove',
    icon: '🎸',
    kingdomId: 'guitar_grove',
    color: '#64A0F1',
  },
  {
    instrument: 'violin',
    label: 'Violin Valley',
    icon: '🎻',
    kingdomId: 'violin_valley',
    color: '#8A70C7',
  },
  {
    instrument: 'bansuri',
    label: 'Bansuri Bay',
    icon: '🎋',
    kingdomId: 'bansuri_bay',
    color: '#E7AE75',
  },
];

export const MusicalKingdomAdventureView: React.FC<MusicalKingdomAdventureViewProps> = ({
  activeInstrument,
  onSelectInstrument,
  onSelectLearn,
  onSelectPractice,
}) => {
  const [selectedInstrument, setSelectedInstrument] = useState<InstrumentType>(activeInstrument);
  const [selectedLesson, setSelectedLesson] = useState<KingdomLesson | null>(null);
  const [isRegionMenuOpen, setIsRegionMenuOpen] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const progressService = useRef(UnifiedKingdomProgressService.getInstance());

  // Keep internal instrument synced with props
  useEffect(() => {
    setSelectedInstrument(activeInstrument);
  }, [activeInstrument]);

  const currentKingdom: MusicalKingdomConfig = getKingdomByInstrument(selectedInstrument);
  const stats = progressService.current.getInstrumentStats(selectedInstrument);
  const activeLesson = progressService.current.getActiveLesson(selectedInstrument);
  const activeLessonNum = activeLesson ? activeLesson.lessonNumber : 1;

  // Auto-scroll to active node on mount or instrument switch
  useEffect(() => {
    const timer = setTimeout(() => {
      const activeCoord = currentKingdom.nodeCoordinates[activeLessonNum] || currentKingdom.nodeCoordinates[1];
      if (containerRef.current && activeCoord) {
        const mapTotalHeight = 4200;
        const containerHeight = containerRef.current.clientHeight;
        const scrollTarget =
          (activeCoord.y / mapTotalHeight) * containerRef.current.scrollHeight - containerHeight / 2;
        containerRef.current.scrollTo({
          top: Math.max(0, scrollTarget),
          behavior: 'smooth',
        });
      }
    }, 200);
    return () => clearTimeout(timer);
  }, [selectedInstrument, activeLessonNum, currentKingdom]);

  // Jump to region smoothly
  const handleScrollToRegion = (targetY: number) => {
    setIsRegionMenuOpen(false);
    if (containerRef.current) {
      const containerHeight = containerRef.current.clientHeight;
      const scrollTarget = (targetY / 4200) * containerRef.current.scrollHeight - containerHeight / 2;
      containerRef.current.scrollTo({
        top: Math.max(0, scrollTarget),
        behavior: 'smooth',
      });
    }
  };

  const handleSwitchInstrument = (inst: InstrumentType) => {
    setSelectedInstrument(inst);
    if (onSelectInstrument) {
      onSelectInstrument(inst);
    }
  };

  // Select dedicated environment SVG
  const renderKingdomEnvironment = () => {
    switch (selectedInstrument) {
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

  const mentorAvatarSrc =
    currentKingdom.mentor === 'vibe'
      ? '/assets/characters/vibe-portrait.png'
      : '/assets/characters/echo-portrait.png';

  return (
    <div className="relative w-full min-h-screen bg-[#070b14] text-slate-100 flex flex-col items-center select-none overflow-x-hidden">
      {/* 1. TOP INSTRUMENT KINGDOM SWITCHER TABS */}
      <div className="w-full max-w-2xl px-3 pt-2 pb-1 flex items-center justify-between gap-1.5 sm:gap-2 z-30">
        {KINGDOM_TAB_ITEMS.map((item) => {
          const isSelected = selectedInstrument === item.instrument;
          return (
            <button
              key={item.instrument}
              onClick={() => handleSwitchInstrument(item.instrument)}
              className={`flex-1 py-2 px-1.5 sm:px-3 rounded-2xl flex items-center justify-center gap-1.5 text-xs font-extrabold transition-all duration-200 border ${
                isSelected
                  ? 'bg-slate-800/90 text-white shadow-lg shadow-black/40 scale-[1.02]'
                  : 'bg-slate-950/60 text-slate-400 hover:text-slate-200 hover:bg-slate-900/60 border-slate-800'
              }`}
              style={{
                borderColor: isSelected ? item.color : undefined,
                boxShadow: isSelected ? `0 0 16px ${item.color}33` : undefined,
              }}
            >
              <span className="text-base sm:text-lg">{item.icon}</span>
              <span className="hidden xs:inline truncate text-[11px] sm:text-xs">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* 2. STICKY TOP GLASSMORPHIC HUD */}
      <header className="sticky top-0 z-40 w-full max-w-3xl px-3 sm:px-6 py-2.5 bg-[#0b1120]/90 backdrop-blur-xl border-b border-indigo-500/20 shadow-2xl flex items-center justify-between gap-3">
        {/* Left: Region Quick Selector Dropdown */}
        <div className="relative">
          <button
            onClick={() => setIsRegionMenuOpen(!isRegionMenuOpen)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-xs font-bold text-white transition-colors"
          >
            <Compass className="w-4 h-4" style={{ color: currentKingdom.palette.primary }} />
            <span className="truncate max-w-[110px] sm:max-w-[150px]">
              {currentKingdom.name}
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {/* Region Selection Dropdown */}
          {isRegionMenuOpen && (
            <div className="absolute left-0 mt-2 w-64 rounded-2xl bg-slate-900/95 border border-indigo-500/30 p-2 shadow-2xl backdrop-blur-2xl z-50 flex flex-col gap-1 animate-in fade-in zoom-in-95 duration-150">
              <div className="px-3 py-1.5 text-[10px] font-mono font-bold tracking-wider text-slate-400 uppercase">
                Jump to {currentKingdom.name} Region
              </div>
              {currentKingdom.regions.map((region) => (
                <button
                  key={region.id}
                  onClick={() => handleScrollToRegion(region.targetY)}
                  className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <span>{region.icon}</span>
                    <span className="truncate">{region.name}</span>
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">
                    R{region.regionNumber}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Center: Mentor Profile Tag */}
        <div className="hidden sm:flex items-center gap-2 bg-slate-950/80 px-3 py-1 rounded-xl border border-slate-800">
          <img
            src={mentorAvatarSrc}
            alt={currentKingdom.mentorName}
            className="w-6 h-6 rounded-full object-cover border border-indigo-400/50"
          />
          <span className="text-xs font-bold text-white">
            Mentor {currentKingdom.mentorName}
          </span>
        </div>

        {/* Right: Gamified Stats HUD */}
        <div className="flex items-center gap-2 sm:gap-4 bg-slate-950/80 px-3 py-1.5 rounded-xl border border-slate-800 text-xs font-mono">
          {/* Stars */}
          <div className="flex items-center gap-1.5" title="Total Stars Earned">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span className="font-bold text-white">
              {stats.totalStars}/{stats.totalPossibleStars}
            </span>
          </div>

          <div className="h-3 w-[1px] bg-slate-800" />

          {/* XP */}
          <div className="flex items-center gap-1.5" title="Musical XP">
            <Zap className="w-3.5 h-3.5 text-indigo-400" />
            <span className="font-bold text-white">{stats.totalXp} XP</span>
          </div>

          <div className="h-3 w-[1px] bg-slate-800 hidden xs:block" />

          {/* Streak */}
          <div className="hidden xs:flex items-center gap-1.5" title="Streak Days">
            <Flame className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
            <span className="font-bold text-white">{stats.streakDays}d</span>
          </div>
        </div>
      </header>

      {/* 3. SCROLLABLE ADVENTURE MAP VIEWPORT */}
      <div
        ref={containerRef}
        className="w-full max-w-xl flex-1 overflow-y-auto overflow-x-hidden relative flex flex-col items-center pb-32"
        style={{ minHeight: 'calc(100vh - 100px)' }}
      >
        {renderKingdomEnvironment()}
      </div>

      {/* 4. FROSTED-GLASS LESSON PREVIEW POPUP (MODAL / BOTTOM SHEET) */}
      {selectedLesson && (() => {
        const region = currentKingdom.regions.find(
          (r) => r.regionNumber === selectedLesson.regionNumber
        );
        const regionIcon = region?.icon || '🎵';
        const regionName = region?.name || currentKingdom.name;
        const stars = progressService.current.getLessonStars(selectedLesson.id);
        const isUnlocked = progressService.current.isLessonUnlocked(
          currentKingdom.instrument,
          selectedLesson.id
        );

        return (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-200">
            <div
              className="w-full max-w-lg bg-slate-900/95 border border-indigo-500/30 rounded-t-3xl sm:rounded-3xl p-6 shadow-2xl backdrop-blur-2xl text-slate-100 flex flex-col gap-5 animate-in slide-in-from-bottom duration-250"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header: Region Tag, Close Button */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{regionIcon}</span>
                  <div>
                    <span
                      className="text-[10px] font-mono font-bold uppercase tracking-wider"
                      style={{ color: currentKingdom.palette.primary }}
                    >
                      {currentKingdom.name} • Region {selectedLesson.regionNumber}
                    </span>
                    <div className="text-xs font-semibold text-slate-400">
                      Lesson {selectedLesson.lessonNumber} of 24
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedLesson(null)}
                  className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Lesson Title & Mentor Dialogue */}
              <div className="flex items-start gap-4">
                <img
                  src={mentorAvatarSrc}
                  alt={currentKingdom.mentorName}
                  className="w-16 h-16 rounded-2xl object-cover border-2 shadow-lg shrink-0"
                  style={{
                    borderColor: currentKingdom.palette.primary,
                    boxShadow: `0 4px 14px ${currentKingdom.palette.primary}40`,
                  }}
                />
                <div className="flex flex-col gap-1">
                  <h3 className="text-lg font-black text-white leading-tight">
                    {selectedLesson.title}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {selectedLesson.subtitle}
                  </p>
                </div>
              </div>

              {/* Mentor Tip Card */}
              <div className="bg-slate-950/70 p-3 rounded-2xl border border-slate-800 flex items-start gap-2.5 text-xs">
                <Sparkles
                  className="w-4 h-4 shrink-0 mt-0.5"
                  style={{ color: currentKingdom.palette.primary }}
                />
                <p className="text-slate-300 leading-relaxed italic">
                  "{selectedLesson.mentorDialogue}"
                </p>
              </div>

              {/* Lesson Specs Pill Grid */}
              <div className="grid grid-cols-3 gap-2 py-2 border-y border-slate-800 text-center">
                <div className="flex flex-col items-center">
                  <span className="text-[10px] font-mono text-slate-400">DURATION</span>
                  <span className="text-xs font-bold text-white flex items-center gap-1 mt-0.5">
                    <Clock className="w-3.5 h-3.5 text-indigo-400" />
                    {selectedLesson.durationMinutes}m
                  </span>
                </div>

                <div className="flex flex-col items-center">
                  <span className="text-[10px] font-mono text-slate-400">REWARD</span>
                  <span className="text-xs font-bold text-amber-400 flex items-center gap-1 mt-0.5">
                    <Zap className="w-3.5 h-3.5" />
                    +{selectedLesson.xpReward} XP
                  </span>
                </div>

                <div className="flex flex-col items-center">
                  <span className="text-[10px] font-mono text-slate-400">BEST STARS</span>
                  <div className="flex items-center gap-0.5 mt-0.5">
                    {[1, 2, 3].map((starIdx) => (
                      <Star
                        key={starIdx}
                        className={`w-3.5 h-3.5 ${
                          starIdx <= stars
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-slate-600'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* DUAL ACTION BUTTONS: LEARN vs PRACTICE */}
              {isUnlocked ? (
                <div className="grid grid-cols-2 gap-3 pt-1">
                  {/* LEARN BUTTON */}
                  <button
                    onClick={() => {
                      const target = selectedLesson;
                      setSelectedLesson(null);
                      onSelectLearn(target);
                    }}
                    className="px-4 py-3.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/30 transition-all hover:scale-[1.02] active:scale-95"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>LEARN</span>
                  </button>

                  {/* PRACTICE BUTTON */}
                  <button
                    onClick={() => {
                      const target = selectedLesson;
                      setSelectedLesson(null);
                      onSelectPractice(target);
                    }}
                    className="px-4 py-3.5 rounded-2xl text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg transition-all hover:scale-[1.02] active:scale-95"
                    style={{
                      background: `linear-gradient(135deg, ${currentKingdom.palette.primary}, ${currentKingdom.palette.dark})`,
                    }}
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>PRACTICE</span>
                  </button>
                </div>
              ) : (
                <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-amber-500/30 text-amber-300 text-xs flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Lock className="w-4 h-4 shrink-0 text-amber-400" />
                    <span>Complete Lesson {selectedLesson.lessonNumber - 1} to unlock this adventure node!</span>
                  </div>
                  <button
                    onClick={() => {
                      const prev = currentKingdom.lessons[selectedLesson.lessonNumber - 2];
                      if (prev) setSelectedLesson(prev);
                    }}
                    className="px-3 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 font-bold shrink-0 text-[11px]"
                  >
                    Go to Prev
                  </button>
                </div>
              )}
            </div>
          </div>
        );
      })()}
    </div>
  );
};
