/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  PianoLesson,
  PianoLessonId,
  PianoWorld,
} from '../../types/pianoKingdom';
import {
  PIANO_KINGDOM_WORLDS,
  getAllPianoKingdomLessons,
  getPianoKingdomLessonById,
} from '../../data/pianoKingdomCurriculum';
import { PianoProgressService } from '../../services/pianoProgressService';
import {
  Star,
  Lock,
  CheckCircle2,
  Award,
  Play,
  BookOpen,
  Zap,
  Flame,
  Clock,
  Sparkles,
  ChevronDown,
  Music2,
  X,
  Compass,
  ArrowRight,
  Volume2,
} from 'lucide-react';

interface PianoKingdomAdventureMapProps {
  onSelectLearn: (lesson: PianoLesson) => void;
  onSelectPractice: (lesson: PianoLesson) => void;
}

// 24 Node Coordinates on the 600 x 4200 Logical Adventure Map Canvas
// Lesson 1 starts at the bottom (Y ~ 3950), Lesson 24 reaches the Castle Summit (Y ~ 210)
interface NodeCoord {
  x: number;
  y: number;
  worldId: string;
  isWater?: boolean;
  isBoss?: boolean;
}

const NODE_COORDINATES: Record<number, NodeCoord> = {
  // World 1: Piano Garden (Nodes 1 - 4)
  1: { x: 380, y: 3950, worldId: 'piano_world_1_garden', isWater: true },
  2: { x: 420, y: 3780, worldId: 'piano_world_1_garden' },
  3: { x: 440, y: 3600, worldId: 'piano_world_1_garden' },
  4: { x: 310, y: 3430, worldId: 'piano_world_1_garden', isBoss: true },

  // World 2: Finger Forest (Nodes 5 - 8)
  5: { x: 170, y: 3260, worldId: 'piano_world_2_forest', isWater: true },
  6: { x: 200, y: 3080, worldId: 'piano_world_2_forest', isWater: true },
  7: { x: 350, y: 2900, worldId: 'piano_world_2_forest' },
  8: { x: 480, y: 2740, worldId: 'piano_world_2_forest', isBoss: true },

  // World 3: Melody Mountains (Nodes 9 - 12)
  9: { x: 500, y: 2560, worldId: 'piano_world_3_mountains' },
  10: { x: 360, y: 2400, worldId: 'piano_world_3_mountains', isWater: true },
  11: { x: 190, y: 2240, worldId: 'piano_world_3_mountains' },
  12: { x: 290, y: 2080, worldId: 'piano_world_3_mountains', isBoss: true },

  // World 4: Rhythm River (Nodes 13 - 16)
  13: { x: 430, y: 1920, worldId: 'piano_world_4_river' },
  14: { x: 450, y: 1750, worldId: 'piano_world_4_river', isWater: true },
  15: { x: 270, y: 1590, worldId: 'piano_world_4_river', isWater: true },
  16: { x: 170, y: 1430, worldId: 'piano_world_4_river', isBoss: true },

  // World 5: Harmony Meadows (Nodes 17 - 20)
  17: { x: 280, y: 1280, worldId: 'piano_world_5_meadows' },
  18: { x: 420, y: 1120, worldId: 'piano_world_5_meadows' },
  19: { x: 440, y: 960, worldId: 'piano_world_5_meadows' },
  20: { x: 290, y: 810, worldId: 'piano_world_5_meadows', isBoss: true },

  // World 6: Grand Piano Castle (Nodes 21 - 24)
  21: { x: 180, y: 660, worldId: 'piano_world_6_castle' },
  22: { x: 270, y: 510, worldId: 'piano_world_6_castle' },
  23: { x: 420, y: 370, worldId: 'piano_world_6_castle' },
  24: { x: 300, y: 210, worldId: 'piano_world_6_castle', isBoss: true },
};

// Target Y-height centers for World quick navigation
const WORLD_Y_OFFSETS: Record<string, number> = {
  piano_world_1_garden: 3700,
  piano_world_2_forest: 3000,
  piano_world_3_mountains: 2320,
  piano_world_4_river: 1670,
  piano_world_5_meadows: 1040,
  piano_world_6_castle: 440,
};

export const PianoKingdomAdventureMap: React.FC<PianoKingdomAdventureMapProps> = ({
  onSelectLearn,
  onSelectPractice,
}) => {
  const progressService = useRef(PianoProgressService.getInstance());
  const [selectedLesson, setSelectedLesson] = useState<PianoLesson | null>(null);
  const [activeWorldId, setActiveWorldId] = useState<string>(PIANO_KINGDOM_WORLDS[0].id);
  const [isWorldMenuOpen, setIsWorldMenuOpen] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapSvgRef = useRef<SVGSVGElement | null>(null);

  const allLessons = getAllPianoKingdomLessons();
  const overallStats = progressService.current.getOverallStats();
  const userProgress = progressService.current.getUserProgress();

  // Find the active/current lesson node number (defaults to pk_01 -> 1)
  const currentLessonId = userProgress.currentLessonId || 'pk_01';
  const currentLesson = getPianoKingdomLessonById(currentLessonId) || allLessons[0];
  const activeLessonNum = currentLesson.lessonNumber;

  // Auto-scroll to active lesson node on initial mount
  useEffect(() => {
    const timer = setTimeout(() => {
      const activeCoord = NODE_COORDINATES[activeLessonNum] || NODE_COORDINATES[1];
      if (containerRef.current) {
        // Calculate the scroll position so active node is comfortably centered
        const mapTotalHeight = 4200;
        const containerHeight = containerRef.current.clientHeight;
        const scrollTarget = (activeCoord.y / mapTotalHeight) * (containerRef.current.scrollHeight) - (containerHeight / 2);
        containerRef.current.scrollTo({
          top: Math.max(0, scrollTarget),
          behavior: 'smooth',
        });
      }
    }, 250);
    return () => clearTimeout(timer);
  }, [activeLessonNum]);

  // Handle smooth scroll to selected world
  const handleScrollToWorld = (worldId: string) => {
    setActiveWorldId(worldId);
    setIsWorldMenuOpen(false);
    const targetY = WORLD_Y_OFFSETS[worldId] || 3700;
    if (containerRef.current) {
      const containerHeight = containerRef.current.clientHeight;
      const scrollTarget = (targetY / 4200) * (containerRef.current.scrollHeight) - (containerHeight / 2);
      containerRef.current.scrollTo({
        top: Math.max(0, scrollTarget),
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="relative w-full min-h-screen bg-[#070b14] text-slate-100 flex flex-col items-center select-none overflow-x-hidden">
      {/* 1. STICKY TOP HUD - GLASSMORPHIC CONTROLS & STATS */}
      <header className="sticky top-0 z-40 w-full max-w-3xl px-3 sm:px-6 py-2.5 bg-[#0b1120]/90 backdrop-blur-xl border-b border-indigo-500/20 shadow-2xl flex items-center justify-between gap-3">
        {/* Left: World Quick Selector Dropdown */}
        <div className="relative">
          <button
            onClick={() => setIsWorldMenuOpen(!isWorldMenuOpen)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-xs font-bold text-white transition-colors"
          >
            <Compass className="w-4 h-4 text-emerald-400" />
            <span className="truncate max-w-[120px] sm:max-w-[160px]">
              {PIANO_KINGDOM_WORLDS.find((w) => w.id === activeWorldId)?.name || 'Piano Garden'}
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {/* World Selection Dropdown */}
          {isWorldMenuOpen && (
            <div className="absolute left-0 mt-2 w-64 rounded-2xl bg-slate-900/95 border border-indigo-500/30 p-2 shadow-2xl backdrop-blur-2xl z-50 flex flex-col gap-1 animate-in fade-in zoom-in-95 duration-150">
              <div className="px-3 py-1.5 text-[10px] font-mono font-bold tracking-wider text-slate-400 uppercase">
                Jump to Musical World
              </div>
              {PIANO_KINGDOM_WORLDS.map((world) => {
                const isActive = world.id === activeWorldId;
                return (
                  <button
                    key={world.id}
                    onClick={() => handleScrollToWorld(world.id)}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors ${
                      isActive
                        ? 'bg-indigo-600/30 text-white border border-indigo-500/40'
                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span>{world.icon}</span>
                      <span>{world.name}</span>
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">
                      W{world.worldNumber}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Center: Title */}
        <div className="hidden sm:flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-indigo-500 to-emerald-400 flex items-center justify-center text-white shadow-md">
            <Music2 className="w-4 h-4" />
          </div>
          <span className="font-extrabold text-sm tracking-tight text-white uppercase font-sans">
            Piano Kingdom
          </span>
        </div>

        {/* Right: Gamified Stats HUD */}
        <div className="flex items-center gap-2 sm:gap-4 bg-slate-950/80 px-3 py-1.5 rounded-xl border border-slate-800 text-xs font-mono">
          {/* Stars */}
          <div className="flex items-center gap-1.5" title="Total Stars Earned">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span className="font-bold text-white">
              {overallStats.totalStars}/{overallStats.totalPossibleStars}
            </span>
          </div>

          <div className="h-3 w-[1px] bg-slate-800" />

          {/* XP */}
          <div className="flex items-center gap-1.5" title="Total Musical XP">
            <Zap className="w-3.5 h-3.5 text-indigo-400" />
            <span className="font-bold text-white">{overallStats.totalXp} XP</span>
          </div>

          <div className="h-3 w-[1px] bg-slate-800 hidden xs:block" />

          {/* Streak */}
          <div className="hidden xs:flex items-center gap-1.5" title="Practice Streak">
            <Flame className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
            <span className="font-bold text-white">{userProgress.streakDays}d</span>
          </div>
        </div>
      </header>

      {/* 2. SCROLLABLE ADVENTURE MAP VIEWPORT */}
      <div
        ref={containerRef}
        className="w-full max-w-xl flex-1 overflow-y-auto overflow-x-hidden relative flex flex-col items-center pb-32"
        style={{ minHeight: 'calc(100vh - 60px)' }}
      >
        {/* SVG ILLUSTRATED ADVENTURE MAP CANVAS (600 x 4200) */}
        <svg
          ref={mapSvgRef}
          viewBox="0 0 600 4200"
          className="w-full h-auto block select-none pointer-events-auto"
          style={{ maxWidth: '600px' }}
        >
          <defs>
            {/* Gradients */}
            {/* 1. Turquoise River Gradient */}
            <linearGradient id="riverGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="50%" stopColor="#06b6d4" />
              <stop offset="100%" stopColor="#0891b2" />
            </linearGradient>

            {/* 2. Lush Meadow Green Gradient */}
            <linearGradient id="meadowGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#84cc16" />
              <stop offset="50%" stopColor="#65a30d" />
              <stop offset="100%" stopColor="#4d7c0f" />
            </linearGradient>

            {/* 3. Hilltop Highlight Gradient */}
            <linearGradient id="hillHighlight" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#a3e635" />
              <stop offset="100%" stopColor="#84cc16" />
            </linearGradient>

            {/* 4. Stone Platform 3D Top Gradient */}
            <linearGradient id="stoneTopGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="50%" stopColor="#f1f5f9" />
              <stop offset="100%" stopColor="#cbd5e1" />
            </linearGradient>

            {/* 5. Golden Star Gradient */}
            <linearGradient id="goldStarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="40%" stopColor="#facc15" />
              <stop offset="100%" stopColor="#d97706" />
            </linearGradient>

            {/* 6. Active Pulsing Ring Gradient */}
            <radialGradient id="activeRingGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(52, 211, 153, 0.6)" />
              <stop offset="80%" stopColor="rgba(16, 185, 129, 0.2)" />
              <stop offset="100%" stopColor="rgba(16, 185, 129, 0)" />
            </radialGradient>

            {/* Drop Shadows */}
            <filter id="stoneShadow" x="-20%" y="-20%" width="140%" height="150%">
              <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#0f172a" floodOpacity="0.45" />
            </filter>
            <filter id="starGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="#facc15" floodOpacity="0.7" />
            </filter>
            <filter id="softGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="8" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* ======================================================== */}
          {/* LAYER 1: BASE TERRAIN & CURVING RIVER (BOTTOM TO TOP)    */}
          {/* ======================================================== */}
          
          {/* Base lush green ground */}
          <rect x="0" y="0" width="600" height="4200" fill="#4d7c0f" />

          {/* Grassy Layer Outlines & Topographical Curves */}
          {/* World 1 & 2 Grass Layers */}
          <path
            d="M0,4200 C150,4100 250,4150 350,4200 L0,4200 Z"
            fill="url(#hillHighlight)"
          />
          <path
            d="M0,3800 C180,3750 280,3900 400,3750 C480,3650 350,3500 200,3520 C80,3530 0,3600 0,3800 Z"
            fill="#65a30d"
          />
          <path
            d="M600,4200 C520,4000 460,3900 550,3750 C600,3680 600,4200 600,4200 Z"
            fill="#84cc16"
          />

          {/* ======================================================== */}
          {/* THE WINDING TURQUOISE RIVER                              */}
          {/* Snakes from bottom right up through the map to summit   */}
          {/* ======================================================== */}
          <path
            d="
              M 580,4200 
              C 480,4100 350,4050 350,3900
              C 350,3750 500,3650 480,3500
              C 460,3350 300,3350 240,3250
              C 180,3150 160,2950 250,2850
              C 340,2750 420,2700 420,2550
              C 420,2400 300,2350 250,2250
              C 200,2150 220,1950 320,1850
              C 420,1750 500,1650 460,1500
              C 420,1350 280,1350 250,1200
              C 220,1050 350,950 380,800
              C 410,650 280,550 260,400
              C 240,250 320,150 300,0
              L 380,0
              C 400,150 320,250 340,400
              C 360,550 490,650 460,800
              C 430,950 300,1050 330,1200
              C 360,1350 500,1350 540,1500
              C 580,1650 500,1750 400,1850
              C 300,1950 280,2150 330,2250
              C 380,2350 500,2400 500,2550
              C 500,2700 420,2750 330,2850
              C 240,2950 260,3150 320,3250
              C 380,3350 540,3350 560,3500
              C 580,3650 430,3750 430,3900
              C 430,4050 560,4100 600,4200
              Z
            "
            fill="url(#riverGradient)"
            opacity="0.95"
          />

          {/* River Water Edge Foam / Shallows */}
          <path
            d="
              M 570,4200 
              C 475,4100 345,4050 345,3900
              C 345,3750 495,3650 475,3500
              C 455,3350 295,3350 235,3250
              C 175,3150 155,2950 245,2850
              C 335,2750 415,2700 415,2550
            "
            fill="none"
            stroke="rgba(255, 255, 255, 0.6)"
            strokeWidth="3.5"
            strokeDasharray="12 18"
            strokeLinecap="round"
          />
          <path
            d="
              M 425,3900 
              C 425,4050 555,4100 595,4200
            "
            fill="none"
            stroke="rgba(255, 255, 255, 0.65)"
            strokeWidth="3.5"
            strokeDasharray="14 14"
            strokeLinecap="round"
          />

          {/* Delicate Water Ripples in River */}
          <ellipse cx="480" cy="4020" rx="36" ry="10" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2" />
          <ellipse cx="380" cy="3840" rx="28" ry="7" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2" />
          <ellipse cx="280" cy="3280" rx="35" ry="9" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2" />
          <ellipse cx="220" cy="3050" rx="32" ry="8" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2" />
          <ellipse cx="400" cy="2650" rx="26" ry="7" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2" />
          <ellipse cx="360" cy="2380" rx="34" ry="9" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2" />
          <ellipse cx="430" cy="1720" rx="30" ry="8" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2" />
          <ellipse cx="270" cy="1560" rx="32" ry="8" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2" />

          {/* ======================================================== */}
          {/* LAYER 2: WHIMSICAL ILLUSTRATED COTTAGES & LANDMARKS      */}
          {/* From Reference Image:                                    */}
          {/* 1. Red Petal Roof Piano Cottage with wooden ladder dock  */}
          {/* 2. Fairy Leaf-Roof Cottage with snap pea vines           */}
          {/* 3. Water Lily Log Cabin                                  */}
          {/* 4. Ancient Hollow Music Tree & Giant Blossoming Lotus    */}
          {/* 5. Melody Mountain Lookout & Crystalline Peaks           */}
          {/* 6. Metronome Rhythm Watermill                            */}
          {/* 7. Harmony Meadow Flower Conservatory                    */}
          {/* 8. Grand Piano Castle at Summit                          */}
          {/* ======================================================== */}

          {/* --- LANDMARK 1: RED PETAL ROOF PIANO COTTAGE (Bottom Left, Y ~ 3880) --- */}
          <g id="pianoPetalCottage">
            {/* Pine Trees behind cottage */}
            <polygon points="60,3780 40,3830 80,3830" fill="#14532d" />
            <polygon points="60,3810 35,3860 85,3860" fill="#166534" />
            <polygon points="100,3770 85,3820 115,3820" fill="#14532d" />
            
            {/* Cottage Base / Cylindrical Wall */}
            <ellipse cx="140" cy="3920" rx="48" ry="24" fill="#fed7aa" />
            <rect x="92" y="3860" width="96" height="60" fill="#fef3c7" />
            <ellipse cx="140" cy="3860" rx="48" ry="18" fill="#fef08a" />
            
            {/* Round Door with Wooden Steps */}
            <path d="M142,3880 C142,3870 158,3870 158,3880 L158,3920 L142,3920 Z" fill="#92400e" />
            {/* Wooden ladder / dock down into water */}
            <rect x="146" y="3915" width="28" height="40" rx="4" fill="#b45309" transform="rotate(18 146 3915)" />
            <line x1="148" y1="3925" x2="172" y2="3933" stroke="#fef08a" strokeWidth="2.5" />
            <line x1="151" y1="3935" x2="175" y2="3943" stroke="#fef08a" strokeWidth="2.5" />
            <line x1="154" y1="3945" x2="178" y2="3953" stroke="#fef08a" strokeWidth="2.5" />

            {/* Cute Round Blue Window */}
            <circle cx="118" cy="3888" r="9" fill="#0284c7" stroke="#ffffff" strokeWidth="2" />
            <line x1="109" y1="3888" x2="127" y2="3888" stroke="#ffffff" strokeWidth="1.5" />
            <line x1="118" y1="3879" x2="118" y2="3897" stroke="#ffffff" strokeWidth="1.5" />

            {/* Red Layered Petal Pagoda Roof */}
            {/* Lower petal skirt */}
            <path
              d="M80,3865 C95,3880 120,3880 135,3865 C150,3880 175,3880 190,3865 C205,3880 215,3860 200,3835 C175,3800 105,3800 80,3835 C65,3860 75,3880 80,3865 Z"
              fill="#be123c"
            />
            {/* Mid petal layer */}
            <path
              d="M95,3835 C110,3848 130,3848 140,3835 C150,3848 170,3848 185,3835 C195,3810 170,3780 140,3770 C110,3780 85,3810 95,3835 Z"
              fill="#e11d48"
            />
            {/* Top pointed cap with Gold finial ball */}
            <path d="M125,3785 C140,3750 140,3750 155,3785 Z" fill="#fb7185" />
            <circle cx="140" cy="3745" r="9" fill="url(#goldStarGrad)" filter="url(#starGlow)" />
            {/* Golden hanging decorative cords */}
            <path d="M120,3800 C130,3815 150,3815 160,3800" fill="none" stroke="#facc15" strokeWidth="1.5" />
            <path d="M110,3830 C125,3848 155,3848 170,3830" fill="none" stroke="#facc15" strokeWidth="1.5" />

            {/* Little Wooden Picket Fence */}
            <path d="M60,3920 L105,3920" stroke="#78350f" strokeWidth="3" />
            <rect x="68" y="3910" width="4" height="15" fill="#92400e" />
            <rect x="80" y="3910" width="4" height="15" fill="#92400e" />
            <rect x="92" y="3910" width="4" height="15" fill="#92400e" />
          </g>

          {/* --- CUTE RIVER ALLIGATOR (Bottom Right in river near node 1, Y ~ 4080) --- */}
          <g id="riverAlligator" transform="translate(470, 4070)">
            {/* Water ripples around alligator */}
            <ellipse cx="40" cy="30" rx="55" ry="16" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="2.5" />
            <ellipse cx="40" cy="30" rx="70" ry="22" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
            
            {/* Alligator snout & head */}
            <ellipse cx="38" cy="22" rx="42" ry="18" fill="#15803d" />
            <ellipse cx="38" cy="18" rx="36" ry="13" fill="#22c55e" />
            {/* Cute Little Nostrils */}
            <circle cx="68" cy="20" r="2.5" fill="#14532d" />
            <circle cx="68" cy="26" r="2.5" fill="#14532d" />
            {/* Friendly Big Cartoon Eyes */}
            <circle cx="22" cy="8" r="11" fill="#ffffff" stroke="#15803d" strokeWidth="2" />
            <circle cx="24" cy="8" r="6" fill="#0f172a" />
            <circle cx="26" cy="6" r="2.5" fill="#ffffff" />
            
            <circle cx="44" cy="6" r="11" fill="#ffffff" stroke="#15803d" strokeWidth="2" />
            <circle cx="46" cy="6" r="6" fill="#0f172a" />
            <circle cx="48" cy="4" r="2.5" fill="#ffffff" />
          </g>

          {/* --- WOODEN ARCHED FOOTBRIDGE (Crossing river near node 3-4, Y ~ 3540) --- */}
          <g id="woodenBridge1">
            <path
              d="M 435,3570 Q 405,3540 375,3570 L 375,3595 Q 405,3565 435,3595 Z"
              fill="#b45309"
              filter="url(#stoneShadow)"
            />
            {/* Planks */}
            <path d="M435,3570 Q405,3540 375,3570" stroke="#fef08a" strokeWidth="2" fill="none" />
            <path d="M435,3595 Q405,3565 375,3595" stroke="#78350f" strokeWidth="3" fill="none" />
            {/* Posts with golden ball finials */}
            <rect x="432" y="3560" width="5" height="38" fill="#78350f" rx="1" />
            <circle cx="434" cy="3558" r="4" fill="#facc15" />
            <rect x="373" y="3560" width="5" height="38" fill="#78350f" rx="1" />
            <circle cx="375" cy="3558" r="4" fill="#facc15" />
          </g>

          {/* --- LANDMARK 2: FAIRY LEAF-ROOF COTTAGE (Right bank near node 4-5, Y ~ 3430) --- */}
          <g id="fairyLeafCottage">
            {/* Cottage Round Plaster Base */}
            <ellipse cx="480" cy="3470" rx="46" ry="24" fill="#fef08a" />
            <rect x="434" y="3410" width="92" height="60" fill="#fef9c3" />
            <ellipse cx="480" cy="3410" rx="46" ry="18" fill="#fef08a" />

            {/* Arched Turquoise Door & Windows */}
            <path d="M472,3435 C472,3422 492,3422 492,3435 L492,3470 L472,3470 Z" fill="#0d9488" />
            <circle cx="510" cy="3435" r="7" fill="#fb923c" stroke="#ffffff" strokeWidth="1.5" />

            {/* Pink Scalloped Cloth Awning */}
            <path
              d="M430,3410 C440,3422 455,3422 465,3410 C475,3422 490,3422 500,3410 C510,3422 525,3422 535,3410"
              stroke="#f43f5e"
              strokeWidth="5"
              fill="none"
              strokeLinecap="round"
            />

            {/* Bulbous Purple/Indigo Pumpkin Segmented Roof */}
            <ellipse cx="480" cy="3385" rx="52" ry="34" fill="#6366f1" />
            <ellipse cx="480" cy="3380" rx="42" ry="28" fill="#818cf8" />
            <path d="M480,3350 Q460,3385 440,3405" stroke="#4338ca" strokeWidth="3" fill="none" />
            <path d="M480,3350 Q500,3385 520,3405" stroke="#4338ca" strokeWidth="3" fill="none" />

            {/* Green Snap-Pea Vine & Leaf Tendrils */}
            <path
              d="M480,3350 C465,3320 485,3300 500,3315 C515,3330 495,3355 480,3350 Z"
              fill="#22c55e"
            />
            <path d="M480,3350 Q520,3360 535,3410" stroke="#16a34a" strokeWidth="4" fill="none" />
            <circle cx="538" cy="3415" r="5" fill="#4ade80" />

            {/* Wooden Sun Signpost */}
            <rect x="548" y="3440" width="4" height="28" fill="#78350f" />
            <rect x="540" y="3432" width="20" height="14" rx="2" fill="#d97706" />
            <circle cx="550" cy="3439" r="3.5" fill="#fef08a" />

            {/* Colorful Mushrooms (Red, Blue, Yellow) */}
            <ellipse cx="435" cy="3465" rx="6" ry="4" fill="#ef4444" />
            <rect x="434" y="3465" width="2" height="6" fill="#f8fafc" />
            <ellipse cx="530" cy="3475" rx="7" ry="5" fill="#0284c7" />
            <rect x="529" y="3475" width="2" height="7" fill="#f8fafc" />
          </g>

          {/* --- CUTE PURPLE WIZARD GHOST (Left bank near node 5, Y ~ 3260) --- */}
          <g id="wizardGhost" transform="translate(65, 3230)">
            {/* Little Floating Body */}
            <path
              d="M20,35 C10,35 10,18 20,18 C30,18 30,35 20,35 Z"
              fill="#f1f5f9"
              filter="url(#softGlow)"
            />
            {/* Cute Blush & Smile */}
            <circle cx="16" cy="24" r="1.5" fill="#0f172a" />
            <circle cx="24" cy="24" r="1.5" fill="#0f172a" />
            <circle cx="13" cy="26" r="2" fill="#f43f5e" opacity="0.6" />
            <circle cx="27" cy="26" r="2" fill="#f43f5e" opacity="0.6" />
            
            {/* Purple Pointy Wizard Hat with Yellow Band */}
            <polygon points="20,2 10,18 30,18" fill="#7e22ce" />
            <rect x="8" y="16" width="24" height="3" rx="1" fill="#facc15" />
          </g>

          {/* --- LANDMARK 3: WATER LILY LOG CABIN (Left bank near node 6, Y ~ 3080) --- */}
          <g id="waterLilyLogCabin">
            {/* Rocks by water */}
            <ellipse cx="70" cy="3120" rx="28" ry="14" fill="#64748b" />
            <ellipse cx="110" cy="3130" rx="20" ry="10" fill="#475569" />

            {/* Log Cabin Oval Structure */}
            <ellipse cx="90" cy="3100" rx="42" ry="24" fill="#d97706" />
            <rect x="52" y="3060" width="76" height="40" fill="#b45309" rx="6" />
            {/* Log lines */}
            <line x1="55" y1="3070" x2="125" y2="3070" stroke="#78350f" strokeWidth="2" />
            <line x1="55" y1="3085" x2="125" y2="3085" stroke="#78350f" strokeWidth="2" />

            {/* Giant Overlapping Bright Green Water Lily Pad Roofs */}
            <ellipse cx="85" cy="3055" rx="55" ry="24" fill="#15803d" />
            <ellipse cx="85" cy="3050" rx="50" ry="20" fill="#22c55e" />
            <ellipse cx="115" cy="3035" rx="42" ry="18" fill="#16a34a" />
            <ellipse cx="115" cy="3030" rx="38" ry="15" fill="#4ade80" />

            {/* Floating Pink Blossoming Lotus Flowers */}
            <circle cx="45" cy="3115" r="7" fill="#ec4899" />
            <circle cx="45" cy="3115" r="3" fill="#fef08a" />
            <circle cx="130" cy="3125" r="8" fill="#f43f5e" />
          </g>

          {/* --- WOODEN ARCHED FOOTBRIDGE (Crossing river near node 7, Y ~ 2960) --- */}
          <g id="woodenBridge2">
            <path
              d="M 230,2970 Q 285,2940 340,2970 L 340,2995 Q 285,2965 230,2995 Z"
              fill="#b45309"
              filter="url(#stoneShadow)"
            />
            <path d="M230,2970 Q285,2940 340,2970" stroke="#fef08a" strokeWidth="2.5" fill="none" />
            <path d="M230,2995 Q285,2965 340,2995" stroke="#78350f" strokeWidth="3" fill="none" />
            <rect x="228" y="2962" width="5" height="36" fill="#78350f" rx="1" />
            <circle cx="230" cy="2960" r="4" fill="#facc15" />
            <rect x="338" y="2962" width="5" height="36" fill="#78350f" rx="1" />
            <circle cx="340" cy="2960" r="4" fill="#facc15" />
          </g>

          {/* --- LANDMARK 4: ANCIENT HOLLOW TREE & GIANT LOTUS (Right bank near node 8, Y ~ 2720) --- */}
          <g id="ancientMusicTree">
            {/* Trunk */}
            <path
              d="M 370,2780 C 390,2660 380,2600 450,2520 L 520,2540 C 470,2650 490,2700 470,2780 Z"
              fill="#78350f"
            />
            {/* Glowing Golden Knothole Window */}
            <ellipse cx="440" cy="2650" rx="12" ry="16" fill="#fef08a" filter="url(#starGlow)" />
            <ellipse cx="440" cy="2650" rx="9" ry="13" fill="#ea580c" />
            <circle cx="438" cy="2647" r="3" fill="#fef08a" />

            {/* Giant Pink Blossoming Lotus Flower */}
            <g transform="translate(370, 2690)">
              <ellipse cx="25" cy="20" rx="18" ry="32" fill="#db2777" transform="rotate(-30 25 20)" />
              <ellipse cx="45" cy="20" rx="18" ry="32" fill="#db2777" transform="rotate(30 45 20)" />
              <ellipse cx="35" cy="15" rx="16" ry="28" fill="#f472b6" />
              <ellipse cx="35" cy="18" rx="12" ry="22" fill="#fbcfe8" />
              <circle cx="35" cy="22" r="5" fill="#fef08a" />
            </g>
          </g>

          {/* --- LANDMARK 5: MELODY MOUNTAINS & CRYSTAL STAVES (Y ~ 2200 - 2400) --- */}
          <g id="melodyMountains">
            {/* Alpine Mountain Peaks */}
            <polygon points="120,2340 50,2480 190,2480" fill="#3b82f6" opacity="0.6" />
            <polygon points="120,2340 90,2385 150,2385" fill="#ffffff" />
            <polygon points="220,2220 140,2380 300,2380" fill="#1d4ed8" opacity="0.7" />
            <polygon points="220,2220 180,2270 260,2270" fill="#ffffff" />

            {/* Floating Luminous Musical Stave Lines */}
            <line x1="80" y1="2280" x2="240" y2="2280" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" />
            <line x1="80" y1="2288" x2="240" y2="2288" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" />
            <line x1="80" y1="2296" x2="240" y2="2296" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" />
            <line x1="80" y1="2304" x2="240" y2="2304" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" />
            <line x1="80" y1="2312" x2="240" y2="2312" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" />
            <text x="90" y="2308" fill="#facc15" fontSize="28" fontWeight="bold" filter="url(#starGlow)">𝄞</text>
            <text x="160" y="2298" fill="#38bdf8" fontSize="20" fontWeight="bold">♪</text>
            <text x="210" y="2290" fill="#e0e7ff" fontSize="22" fontWeight="bold">♫</text>
          </g>

          {/* --- LANDMARK 6: METRONOME RHYTHM WATERMILL (World 4, Y ~ 1840) --- */}
          <g id="metronomeWatermill">
            {/* Metronome Tower Structure */}
            <polygon points="490,1780 470,1870 510,1870" fill="#0f766e" />
            <line x1="490" y1="1860" x2="496" y2="1800" stroke="#facc15" strokeWidth="2.5" />
            <circle cx="495" cy="1815" r="4" fill="#fb7185" />
            {/* Rotating Watermill Wheel */}
            <circle cx="450" cy="1860" r="22" fill="#134e4a" stroke="#2dd4bf" strokeWidth="3" />
            <line x1="428" y1="1860" x2="472" y2="1860" stroke="#2dd4bf" strokeWidth="2.5" />
            <line x1="450" y1="1838" x2="450" y2="1882" stroke="#2dd4bf" strokeWidth="2.5" />
            <line x1="434" y1="1844" x2="466" y2="1876" stroke="#2dd4bf" strokeWidth="2.5" />
            <line x1="434" y1="1876" x2="466" y2="1844" stroke="#2dd4bf" strokeWidth="2.5" />
          </g>

          {/* --- LANDMARK 7: HARMONY MEADOW CONSERVATORY (World 5, Y ~ 1180) --- */}
          <g id="harmonyMeadowConservatory">
            {/* Glasshouse Conservatory */}
            <ellipse cx="120" cy="1200" rx="42" ry="24" fill="#a7f3d0" opacity="0.4" />
            <path d="M80,1200 C80,1150 160,1150 160,1200 Z" fill="#6ee7b7" opacity="0.5" stroke="#10b981" strokeWidth="2" />
            <line x1="120" y1="1150" x2="120" y2="1200" stroke="#10b981" strokeWidth="1.5" />
            <line x1="85" y1="1175" x2="155" y2="1175" stroke="#10b981" strokeWidth="1.5" />
            {/* Floating Piano Key Bridge */}
            <g transform="translate(85, 1205)">
              <rect x="0" y="0" width="10" height="22" fill="#ffffff" stroke="#334155" strokeWidth="1" />
              <rect x="10" y="0" width="10" height="22" fill="#ffffff" stroke="#334155" strokeWidth="1" />
              <rect x="20" y="0" width="10" height="22" fill="#ffffff" stroke="#334155" strokeWidth="1" />
              <rect x="30" y="0" width="10" height="22" fill="#ffffff" stroke="#334155" strokeWidth="1" />
              <rect x="40" y="0" width="10" height="22" fill="#ffffff" stroke="#334155" strokeWidth="1" />
              <rect x="50" y="0" width="10" height="22" fill="#ffffff" stroke="#334155" strokeWidth="1" />
              <rect x="60" y="0" width="10" height="22" fill="#ffffff" stroke="#334155" strokeWidth="1" />
              {/* Black keys */}
              <rect x="7" y="0" width="6" height="13" fill="#0f172a" />
              <rect x="17" y="0" width="6" height="13" fill="#0f172a" />
              <rect x="37" y="0" width="6" height="13" fill="#0f172a" />
              <rect x="47" y="0" width="6" height="13" fill="#0f172a" />
              <rect x="57" y="0" width="6" height="13" fill="#0f172a" />
            </g>
          </g>

          {/* --- LANDMARK 8: GRAND PIANO CASTLE AT THE SUMMIT (World 6, Y ~ 80 - 240) --- */}
          <g id="grandPianoCastle">
            {/* Royal Glow Backdrop */}
            <circle cx="300" cy="110" r="100" fill="url(#activeRingGrad)" />
            
            {/* Castle Central Keep & Piano Wings */}
            <polygon points="300,30 240,110 360,110" fill="#f59e0b" />
            <circle cx="300" cy="25" r="7" fill="url(#goldStarGrad)" filter="url(#starGlow)" />
            <rect x="250" y="110" width="100" height="60" fill="#1e1b4b" stroke="#e0e7ff" strokeWidth="2" />
            {/* Castle Piano-Wing Curving Roofs */}
            <path d="M210,130 Q240,80 270,110 L250,140 Z" fill="#4338ca" />
            <path d="M390,130 Q360,80 330,110 L350,140 Z" fill="#4338ca" />
            {/* Spire Flags */}
            <polygon points="215,80 215,100 195,90" fill="#ef4444" />
            <polygon points="385,80 385,100 405,90" fill="#ef4444" />
            {/* Golden Royal Gate */}
            <path d="M285,140 C285,130 315,130 315,140 L315,170 L285,170 Z" fill="#facc15" filter="url(#starGlow)" />
            {/* Fireworks / Golden Sparkles */}
            <text x="220" y="60" fill="#fef08a" fontSize="20" filter="url(#starGlow)">✨</text>
            <text x="360" y="55" fill="#fef08a" fontSize="22" filter="url(#starGlow)">✨</text>
          </g>

          {/* ======================================================== */}
          {/* LAYER 3: DOTTED GOLDEN JOURNEY TRAIL CONNECTING NODES    */}
          {/* ======================================================== */}
          <path
            d="
              M 380,3950 
              C 400,3870 410,3830 420,3780
              C 430,3700 440,3660 440,3600
              C 440,3510 330,3490 310,3430
              C 290,3370 190,3320 170,3260
              C 160,3180 190,3140 200,3080
              C 220,2990 330,2960 350,2900
              C 380,2830 460,2800 480,2740
              C 500,2660 500,2610 500,2560
              C 500,2490 380,2460 360,2400
              C 340,2330 210,2300 190,2240
              C 180,2170 270,2140 290,2080
              C 320,2010 410,1980 430,1920
              C 450,1850 450,1800 450,1750
              C 450,1670 290,1650 270,1590
              C 250,1520 190,1490 170,1430
              C 160,1360 260,1340 280,1280
              C 310,1210 400,1180 420,1120
              C 440,1050 440,1010 440,960
              C 440,890 310,870 290,810
              C 270,740 200,720 180,660
              C 170,590 250,560 270,510
              C 300,440 400,420 420,370
              C 430,290 320,270 300,210
            "
            fill="none"
            stroke="#fef08a"
            strokeWidth="5"
            strokeDasharray="8 12"
            strokeLinecap="round"
            opacity="0.8"
          />

          {/* ======================================================== */}
          {/* LAYER 4: THE 24 STEPPING STONE PLATFORMS (1 TO 24)       */}
          {/* ======================================================== */}
          {allLessons.map((lesson) => {
            const num = lesson.lessonNumber;
            const coord = NODE_COORDINATES[num];
            if (!coord) return null;

            const status = progressService.current.getLessonStatus(lesson.id);
            const stars = progressService.current.getLessonStars(lesson.id);
            const isCompleted = status === 'completed';
            const isCurrent = num === activeLessonNum;
            const isLocked = status === 'locked';
            const isBoss = coord.isBoss;

            // Dimensions
            const rx = isBoss ? 52 : 44;
            const ry = isBoss ? 26 : 22;

            return (
              <g
                key={lesson.id}
                id={`node-${num}`}
                className="cursor-pointer transition-transform duration-200 hover:scale-105 active:scale-95"
                onClick={() => setSelectedLesson(lesson)}
              >
                {/* 1. Ripples if node is placed in water */}
                {coord.isWater && (
                  <ellipse
                    cx={coord.x}
                    cy={coord.y + 12}
                    rx={rx + 16}
                    ry={ry + 10}
                    fill="none"
                    stroke="rgba(255,255,255,0.7)"
                    strokeWidth="2.5"
                    strokeDasharray="6 8"
                  />
                )}

                {/* 2. Pulsing Glow Ring on Current Active Node */}
                {isCurrent && (
                  <ellipse
                    cx={coord.x}
                    cy={coord.y}
                    rx={rx + 20}
                    ry={ry + 14}
                    fill="url(#activeRingGrad)"
                    className="animate-pulse"
                  />
                )}

                {/* 3. Deep Drop Shadow */}
                <ellipse
                  cx={coord.x}
                  cy={coord.y + 12}
                  rx={rx}
                  ry={ry}
                  fill="#0f172a"
                  opacity={isLocked ? 0.25 : 0.45}
                />

                {/* 4. 3D Beveled Stone Base (Extrusion) */}
                <path
                  d={`
                    M ${coord.x - rx},${coord.y}
                    C ${coord.x - rx},${coord.y + ry} ${coord.x + rx},${coord.y + ry} ${coord.x + rx},${coord.y}
                    L ${coord.x + rx},${coord.y + 10}
                    C ${coord.x + rx},${coord.y + ry + 10} ${coord.x - rx},${coord.y + ry + 10} ${coord.x - rx},${coord.y + 10}
                    Z
                  `}
                  fill={isLocked ? '#64748b' : isBoss ? '#b45309' : '#94a3b8'}
                />

                {/* 5. Top Stone Face */}
                <ellipse
                  cx={coord.x}
                  cy={coord.y}
                  rx={rx}
                  ry={ry}
                  fill={
                    isLocked
                      ? '#cbd5e1'
                      : isBoss
                      ? '#fef3c7'
                      : 'url(#stoneTopGradient)'
                  }
                  stroke={
                    isCurrent
                      ? '#10b981'
                      : isBoss
                      ? '#f59e0b'
                      : '#cbd5e1'
                  }
                  strokeWidth={isCurrent ? 4 : isBoss ? 3.5 : 2}
                  filter="url(#stoneShadow)"
                />

                {/* 6. Stepping Stone Level Number */}
                <text
                  x={coord.x}
                  y={coord.y + (isBoss ? 8 : 7)}
                  textAnchor="middle"
                  fill={
                    isLocked
                      ? '#64748b'
                      : isBoss
                      ? '#b45309'
                      : '#b45309'
                  }
                  fontWeight="900"
                  fontSize={isBoss ? 26 : 22}
                  fontFamily="system-ui, -apple-system, sans-serif"
                >
                  {num}
                </text>

                {/* 7. Boss Crown Badge if milestone node */}
                {isBoss && (
                  <g transform={`translate(${coord.x - 14}, ${coord.y - 38})`}>
                    <text fontSize="22" filter="url(#starGlow)">👑</text>
                  </g>
                )}

                {/* 8. Lock Icon if locked */}
                {isLocked && !isBoss && (
                  <g transform={`translate(${coord.x - 9}, ${coord.y - 32})`}>
                    <rect x="2" y="7" width="14" height="11" rx="2" fill="#eab308" />
                    <path
                      d="M5,7 L5,4 C5,1.8 13,1.8 13,4 L13,7"
                      fill="none"
                      stroke="#ca8a04"
                      strokeWidth="2.5"
                    />
                  </g>
                )}

                {/* 9. THREE GOLDEN STARS FLOATING ABOVE COMPLETED NODE (Left, Center-Higher, Right) */}
                {isCompleted && (
                  <g id={`stars-${num}`}>
                    {/* Left Star */}
                    <g transform={`translate(${coord.x - 26}, ${coord.y - 25})`}>
                      <polygon
                        points="0,-7 2,-2 7,-2 3,1 5,6 0,3 -5,6 -3,1 -7,-2 -2,-2"
                        fill={stars >= 1 ? 'url(#goldStarGrad)' : '#cbd5e1'}
                        stroke={stars >= 1 ? '#d97706' : '#94a3b8'}
                        strokeWidth="0.8"
                        filter={stars >= 1 ? 'url(#starGlow)' : undefined}
                      />
                    </g>
                    {/* Center Star (Higher!) */}
                    <g transform={`translate(${coord.x}, ${coord.y - 35}) scale(1.2)`}>
                      <polygon
                        points="0,-7 2,-2 7,-2 3,1 5,6 0,3 -5,6 -3,1 -7,-2 -2,-2"
                        fill={stars >= 2 ? 'url(#goldStarGrad)' : '#cbd5e1'}
                        stroke={stars >= 2 ? '#d97706' : '#94a3b8'}
                        strokeWidth="0.8"
                        filter={stars >= 2 ? 'url(#starGlow)' : undefined}
                      />
                    </g>
                    {/* Right Star */}
                    <g transform={`translate(${coord.x + 26}, ${coord.y - 25})`}>
                      <polygon
                        points="0,-7 2,-2 7,-2 3,1 5,6 0,3 -5,6 -3,1 -7,-2 -2,-2"
                        fill={stars >= 3 ? 'url(#goldStarGrad)' : '#cbd5e1'}
                        stroke={stars >= 3 ? '#d97706' : '#94a3b8'}
                        strokeWidth="0.8"
                        filter={stars >= 3 ? 'url(#starGlow)' : undefined}
                      />
                    </g>
                  </g>
                )}

                {/* 10. VIBE STANDING NEAR THE ACTIVE NODE WITH A SPEECH BUBBLE */}
                {isCurrent && (
                  <g id="vibe-mentor-avatar" transform={`translate(${coord.x + 48}, ${coord.y - 62})`}>
                    {/* Encouraging Speech Bubble */}
                    <rect x="-8" y="-34" width="76" height="24" rx="8" fill="#ffffff" filter="url(#stoneShadow)" />
                    <polygon points="12,-10 18,-4 22,-10" fill="#ffffff" />
                    <text x="30" y="-18" textAnchor="middle" fill="#0f172a" fontSize="10" fontWeight="bold" fontFamily="sans-serif">
                      Let's play! ♫
                    </text>

                    {/* Vibe Chibi Avatar Image / Cel */}
                    <image
                      href="/assets/characters/vibe-chibi-encouraging.png"
                      x="-14"
                      y="-12"
                      width="58"
                      height="58"
                      preserveAspectRatio="xMidYMid meet"
                    />
                  </g>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* 3. FROSTED-GLASS LESSON PREVIEW POPUP (MODAL / BOTTOM SHEET) */}
      {selectedLesson && (() => {
        const world = PIANO_KINGDOM_WORLDS.find((w) => w.id === selectedLesson.worldId);
        const worldIcon = world?.icon || '🌸';
        const worldNum = world?.worldNumber || 1;
        const worldName = world?.name || 'Piano Garden';
        const stars = progressService.current.getLessonStars(selectedLesson.id);
        const concept = selectedLesson.importantConcepts?.[0]
          ? `${selectedLesson.importantConcepts[0].term}: ${selectedLesson.importantConcepts[0].definition}`
          : selectedLesson.learningObjectives?.[0] || 'Core Piano Fundamentals';

        return (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-200">
            <div
              className="w-full max-w-lg bg-slate-900/95 border border-indigo-500/30 rounded-t-3xl sm:rounded-3xl p-6 shadow-2xl backdrop-blur-2xl text-slate-100 flex flex-col gap-5 animate-in slide-in-from-bottom duration-250"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header: World Tag, Close Button */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{worldIcon}</span>
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400">
                      World {worldNum} • {worldName}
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

              {/* Lesson Title & Vibe Mentor Intro */}
              <div className="flex items-start gap-4">
                <img
                  src="/assets/characters/vibe-portrait.png"
                  alt="Vibe AI Mentor"
                  className="w-16 h-16 rounded-2xl object-cover border-2 border-indigo-500/40 shadow-lg shadow-indigo-500/20 shrink-0"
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

              {/* Lesson Specs Pill Grid */}
              <div className="grid grid-cols-3 gap-2 py-2 border-y border-slate-800 text-center">
                <div className="flex flex-col items-center">
                  <span className="text-[10px] font-mono text-slate-400">DURATION</span>
                  <span className="text-xs font-bold text-white flex items-center gap-1 mt-0.5">
                    <Clock className="w-3.5 h-3.5 text-indigo-400" />
                    {selectedLesson.estimatedMinutes}m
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

              {/* Key Musical Skill Concept */}
              <div className="bg-slate-950/70 p-3 rounded-2xl border border-slate-800 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="text-slate-300 font-medium">
                    {concept}
                  </span>
                </div>
              </div>

              {/* DUAL ACTION BUTTONS: LEARN vs PRACTICE */}
              {progressService.current.isLessonUnlocked(selectedLesson.id) ? (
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
                    className="px-4 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/30 transition-all hover:scale-[1.02] active:scale-95"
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
                      const prev = allLessons[selectedLesson.lessonNumber - 2];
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
