/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * ViolinValleySvg — Majestic Plum Purple & Blue Lagoon Mountain Valley,
 * Violin Scroll Architectural Pavilion, Curved Bow-Shaped Bridges,
 * Orchestral Flower Gardens & Reflective Mountain River.
 * Strictly harmonised with Official 6-Colour VIBEX Palette:
 * Dusty Red #F4607B | Dreamcicle #F99E85 | Dandelion #F6D781
 * Spring Green #78C681 | Blue Lagoon #5A9AD6 | Plum Purple #594EAD
 */

import React from 'react';
import { MusicalKingdomConfig, KingdomLesson } from '../../../types/kingdomAdventure';
import { UnifiedKingdomProgressService } from '../../../services/unifiedKingdomProgressService';

interface ViolinValleySvgProps {
  kingdom: MusicalKingdomConfig;
  activeLessonNum: number;
  progressService: UnifiedKingdomProgressService;
  onSelectLesson: (lesson: KingdomLesson) => void;
}

interface BackdropProps {
  height?: number;
  className?: string;
}

const AlpinePine: React.FC<{ x: number; y: number; scale?: number; tint?: 'plum' | 'lagoon' }> = ({
  x,
  y,
  scale = 1,
  tint = 'plum',
}) => {
  const dark = tint === 'lagoon' ? '#4176B0' : '#453B8B';
  const mid = tint === 'lagoon' ? '#5A9AD6' : '#594EAD';
  const hi = tint === 'lagoon' ? '#78C681' : '#78C681';

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="64" rx="36" ry="10" fill="#2D2654" opacity="0.24" />
      <rect x="-7" y="42" width="14" height="22" rx="3" fill="#594EAD" />
      <polygon points="0,-54 -34,12 34,12" fill={dark} />
      <polygon points="0,-32 -40,34 40,34" fill={mid} />
      <polygon points="0,-8 -44,50 44,50" fill={hi} opacity="0.72" />
      <polygon points="0,-54 -14,-22 14,-22" fill="#FFFBF7" opacity="0.52" />
    </g>
  );
};

const OrchestralFlowerGarden: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x}, ${y})`}>
    <ellipse cx="0" cy="10" rx="44" ry="15" fill="#78C681" opacity="0.45" />
    <circle cx="-20" cy="4" r="7.5" fill="#F4607B" />
    <circle cx="-20" cy="4" r="2.8" fill="#F6D781" />
    <circle cx="-4" cy="-6" r="7" fill="#F6D781" />
    <circle cx="-4" cy="-6" r="2.6" fill="#FFFFFF" />
    <circle cx="14" cy="-2" r="7.5" fill="#F99E85" />
    <circle cx="14" cy="-2" r="2.8" fill="#594EAD" />
    <circle cx="24" cy="10" r="6" fill="#5A9AD6" />
    <circle cx="24" cy="10" r="2.4" fill="#FFFFFF" />
    <circle cx="2" cy="12" r="5.5" fill="#FFFFFF" opacity="0.9" />
  </g>
);

const ViolinScrollGazebo: React.FC<{ x: number; y: number; scale?: number }> = ({
  x,
  y,
  scale = 1,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <ellipse cx="0" cy="112" rx="74" ry="18" fill="#2D2654" opacity="0.28" />
    {/* Stone Base Pedestal */}
    <rect x="-56" y="72" width="112" height="36" rx="8" fill="#FFFBF7" stroke="#594EAD" strokeWidth="2.5" />
    {/* Graceful Arched F-Hole Pillars */}
    <rect x="-44" y="16" width="12" height="58" rx="4" fill="#5A9AD6" />
    <rect x="32" y="16" width="12" height="58" rx="4" fill="#5A9AD6" />
    {/* Glowing Golden Lantern in Center */}
    <circle cx="0" cy="46" r="14" fill="#F6D781" />
    <circle cx="0" cy="46" r="24" fill="#F6D781" opacity="0.28" />
    {/* Carved Violin Scroll Spiral Roof */}
    <path
      d="M-64,22 Q-64,-36 0,-48 Q64,-36 64,22 Z"
      fill="#594EAD"
      stroke="#F99E85"
      strokeWidth="3"
    />
    <path
      d="M0,-48 C-26,-48 -36,-78 -12,-92 C8,-102 28,-86 20,-68 C14,-54 -4,-56 -4,-66 C-4,-74 6,-76 10,-70"
      fill="none"
      stroke="#F6D781"
      strokeWidth="7.5"
      strokeLinecap="round"
    />
    <circle cx="10" cy="-70" r="5" fill="#F4607B" />
  </g>
);

/**
 * Full-bleed Majestic Violin Valley Backdrop for VibexUnityWorldExplorer (1000 × 3480).
 */
export const ViolinValleyBackdropSvg: React.FC<BackdropProps> = ({
  height = 3480,
  className = 'absolute inset-0 w-full h-full pointer-events-none',
}) => (
  <svg
    viewBox={`0 0 1000 ${height}`}
    className={className}
    preserveAspectRatio="xMidYMid slice"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="vvb_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#5A9AD6" />
        <stop offset="20%" stopColor="#594EAD" />
        <stop offset="56%" stopColor="#4A4296" />
        <stop offset="100%" stopColor="#3B357A" />
      </linearGradient>

      <linearGradient id="vvb_mountainFar" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#8CC2F0" />
        <stop offset="45%" stopColor="#5A9AD6" />
        <stop offset="100%" stopColor="#594EAD" />
      </linearGradient>

      <linearGradient id="vvb_mountainNear" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#6D62C2" />
        <stop offset="60%" stopColor="#594EAD" />
        <stop offset="100%" stopColor="#3E377D" />
      </linearGradient>

      <linearGradient id="vvb_valleyMeadow" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#78C681" stopOpacity="0.88" />
        <stop offset="100%" stopColor="#5A9AD6" stopOpacity="0.72" />
      </linearGradient>

      <linearGradient id="vvb_river" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#A6D6FF" />
        <stop offset="42%" stopColor="#5A9AD6" />
        <stop offset="100%" stopColor="#594EAD" />
      </linearGradient>

      <linearGradient id="vvb_pavilionGold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFF0B8" />
        <stop offset="55%" stopColor="#F6D781" />
        <stop offset="100%" stopColor="#F99E85" />
      </linearGradient>

      <radialGradient id="vvb_auroraGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FFFBF7" stopOpacity="0.7" />
        <stop offset="45%" stopColor="#5A9AD6" stopOpacity="0.35" />
        <stop offset="100%" stopColor="#594EAD" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* 1. Starlit Plum Purple & Blue Lagoon Alpine Sky */}
    <rect x="0" y="0" width="1000" height={height} fill="url(#vvb_sky)" />

    {/* Sweeping Aurora Musical Stave Ribbons in Sky */}
    <g opacity="0.28">
      {[0, 12, 24, 36, 48].map((dy, idx) => (
        <path
          key={idx}
          d={`M0,${120 + dy} Q260,${50 + dy} 500,${115 + dy} T1000,${90 + dy}`}
          fill="none"
          stroke={idx % 2 === 0 ? '#F6D781' : '#F4607B'}
          strokeWidth="2.5"
        />
      ))}
    </g>

    {/* Twinkling Dandelion & White Stars */}
    {[
      [85, 58, 4], [210, 46, 3.5], [330, 74, 3], [670, 52, 4],
      [810, 82, 3.5], [920, 48, 4.5], [140, 215, 3], [875, 225, 3.5],
    ].map(([cx, cy, r], i) => (
      <circle key={i} cx={cx} cy={cy} r={r} fill="#F6D781" opacity="0.88" />
    ))}

    {/* 2. MAJESTIC MOUNTAIN VALLEY PEAKS */}
    <path
      d="M0,560 L155,285 L315,490 L500,225 L695,480 L845,270 L1000,520 L1000,780 L0,780 Z"
      fill="url(#vvb_mountainFar)"
      opacity="0.82"
    />
    {/* Snow-lit Peak Caps */}
    <polygon points="155,285 112,358 155,342 198,358" fill="#FFFBF7" opacity="0.82" />
    <polygon points="845,270 802,342 845,326 888,342" fill="#FFFBF7" opacity="0.82" />
    <path
      d="M0,620 Q180,445 365,535 Q540,420 740,540 Q885,465 1000,555 L1000,880 L0,880 Z"
      fill="url(#vvb_mountainNear)"
      opacity="0.88"
    />

    {/* 3. VIOLIN SCROLL ARCHITECTURAL PAVILION AT SUMMIT */}
    <g transform="translate(500, 250)">
      <circle cx="0" cy="18" r="235" fill="url(#vvb_auroraGlow)" />
      {/* Grand Acoustic Orchestra Arch */}
      <path d="M-168,162 C-168,-8 168,-8 168,162 Z" fill="#594EAD" stroke="#F6D781" strokeWidth="4" />
      <path d="M-130,162 C-130,30 130,30 130,162 Z" fill="#5A9AD6" opacity="0.58" />
      {/* Twin Glowing F-Hole Stained Glass Windows */}
      <path d="M-56,74 C-68,74 -72,94 -58,110 C-44,126 -56,144 -68,150" stroke="#F6D781" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M56,74 C68,74 72,94 58,110 C44,126 56,144 68,150" stroke="#F6D781" strokeWidth="6" fill="none" strokeLinecap="round" />
      {/* Giant Sculpted Violin Scroll Crown Finial */}
      <path
        d="M0,-2 C-40,-2 -56,-54 -18,-78 C16,-98 50,-70 36,-38 C24,-12 -8,-16 -8,-34 C-8,-48 8,-52 16,-40"
        fill="none"
        stroke="url(#vvb_pavilionGold)"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <circle cx="16" cy="-40" r="8" fill="#F4607B" />
      {/* Classical Columns & Golden Steps */}
      {[-124, -84, 84, 124].map((cx, idx) => (
        <rect key={idx} x={cx - 7} y="92" width="14" height="72" rx="3" fill="#FFFBF7" opacity="0.88" />
      ))}
      <rect x="-180" y="160" width="360" height="18" rx="6" fill="#F6D781" />
      {/* Central Warm Chandelier */}
      <circle cx="0" cy="54" r="14" fill="#F6D781" />
      <circle cx="0" cy="54" r="24" fill="#F4607B" opacity="0.32" />
    </g>

    {/* 4. Layered Valley Slopes & Emerald-Lagoon Terraces */}
    <path d="M0,690 Q240,610 500,680 Q760,750 1000,655 L1000,1360 L0,1360 Z" fill="url(#vvb_valleyMeadow)" opacity="0.65" />
    <path d="M0,1240 Q270,1150 540,1235 Q810,1320 1000,1205 L1000,2040 L0,2040 Z" fill="url(#vvb_mountainNear)" opacity="0.68" />
    <path d="M0,1880 Q240,1790 500,1870 Q780,1950 1000,1840 L1000,2720 L0,2720 Z" fill="url(#vvb_valleyMeadow)" opacity="0.6" />
    <path d="M0,2560 Q270,2475 540,2555 Q810,2635 1000,2520 L1000,3480 L0,3480 Z" fill="url(#vvb_mountainNear)" opacity="0.72" />
    <path d="M0,3080 Q250,2995 520,3075 Q790,3155 1000,3040 L1000,3480 L0,3480 Z" fill="#594EAD" opacity="0.82" />

    {/* 5. REFLECTIVE MOUNTAIN RIVER WINDING THROUGH VALLEY */}
    <path
      d="M840,560 C890,740 760,920 620,1080 C480,1240 220,1320 180,1520 C140,1720 340,1860 540,1980 C740,2100 880,2240 820,2460 C760,2680 480,2780 340,2960 C220,3115 260,3300 320,3480 L455,3480 C395,3310 355,3145 460,3015 C590,2855 865,2745 935,2495 C1000,2250 845,2075 635,1945 C445,1825 275,1695 310,1535 C345,1375 585,1295 725,1135 C875,965 985,775 935,560 Z"
      fill="url(#vvb_river)"
      opacity="0.88"
    />
    {/* Reflective Starlight Shimmer Lines on River */}
    <path
      d="M888,610 C925,775 805,945 668,1105 C530,1265 280,1350 245,1528 C210,1708 395,1842 588,1962 C785,2082 918,2245 868,2475 C815,2705 535,2815 400,2988 C290,3135 325,3300 385,3460"
      fill="none"
      stroke="#FFFBF7"
      strokeWidth="4.5"
      strokeDasharray="20 22"
      strokeLinecap="round"
      opacity="0.65"
    />

    {/* 6. TWO CURVED BOW-SHAPED BRIDGES OVER REFLECTIVE MOUNTAIN RIVER */}
    <g transform="translate(275, 1315) rotate(-14)">
      {/* Pernambuco Curved Bow Arch */}
      <path d="M0,70 Q190,-18 380,70" fill="none" stroke="#F4607B" strokeWidth="14" strokeLinecap="round" />
      <path d="M0,74 Q190,-10 380,74 L380,104 Q190,28 0,104 Z" fill="#F99E85" opacity="0.92" />
      {/* Gleaming White Horsehair Ribbon Band */}
      <path d="M8,96 Q190,26 372,96" fill="none" stroke="#FFFBF7" strokeWidth="5.5" opacity="0.95" />
      {/* Ebony Frog & Dandelion Pearl Eye */}
      <rect x="-12" y="64" width="28" height="44" rx="5" fill="#594EAD" stroke="#F6D781" strokeWidth="2.5" />
      <circle cx="2" cy="86" r="6" fill="#F6D781" />
      {/* Bow Tip */}
      <path d="M372,64 L394,76 L378,104 Z" fill="#FFFBF7" />
    </g>

    <g transform="translate(425, 2740) rotate(12)">
      <path d="M0,70 Q180,-16 360,70" fill="none" stroke="#F4607B" strokeWidth="13" strokeLinecap="round" />
      <path d="M0,74 Q180,-8 360,74 L360,102 Q180,26 0,102 Z" fill="#F99E85" opacity="0.92" />
      <path d="M8,94 Q180,26 352,94" fill="none" stroke="#FFFBF7" strokeWidth="5" opacity="0.95" />
      <rect x="-10" y="64" width="26" height="42" rx="5" fill="#594EAD" stroke="#F6D781" strokeWidth="2.5" />
      <circle cx="3" cy="85" r="5.5" fill="#F6D781" />
    </g>

    {/* 7. VIOLIN SCROLL GAZEBOS, ALPINE PINES & ORCHESTRAL FLOWER GARDENS */}
    <ViolinScrollGazebo x={148} y={2080} scale={1.05} />
    <ViolinScrollGazebo x={858} y={1460} scale={0.95} />

    <AlpinePine x={112} y={760} scale={1.3} tint="plum" />
    <AlpinePine x={182} y={810} scale={1.05} tint="lagoon" />
    <AlpinePine x={885} y={960} scale={1.25} tint="lagoon" />
    <AlpinePine x={115} y={1620} scale={1.22} tint="plum" />
    <AlpinePine x={885} y={2140} scale={1.28} tint="plum" />
    <AlpinePine x={118} y={2880} scale={1.25} tint="lagoon" />
    <AlpinePine x={875} y={3240} scale={1.2} tint="plum" />
    <AlpinePine x={145} y={3310} scale={1.15} tint="plum" />

    <OrchestralFlowerGarden x={205} y={1090} />
    <OrchestralFlowerGarden x={810} y={1760} />
    <OrchestralFlowerGarden x={190} y={2480} />
    <OrchestralFlowerGarden x={815} y={2980} />
    <OrchestralFlowerGarden x={235} y={3220} />
    <OrchestralFlowerGarden x={765} y={3320} />
  </svg>
);

/**
 * Interactive ViolinValleySvg (used by MusicalKingdomAdventureView).
 */
export const ViolinValleySvg: React.FC<ViolinValleySvgProps> = ({
  kingdom,
  activeLessonNum,
  progressService,
  onSelectLesson,
}) => {
  const { lessons, nodeCoordinates } = kingdom;

  return (
    <svg
      viewBox="0 0 600 4200"
      className="w-full h-auto block select-none pointer-events-auto"
      style={{ maxWidth: '600px' }}
    >
      <defs>
        <linearGradient id="vv_skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#5A9AD6" />
          <stop offset="28%" stopColor="#594EAD" />
          <stop offset="100%" stopColor="#3B357A" />
        </linearGradient>

        <linearGradient id="vv_streamGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A6D6FF" />
          <stop offset="50%" stopColor="#5A9AD6" />
          <stop offset="100%" stopColor="#594EAD" />
        </linearGradient>

        <linearGradient id="vv_goldStar" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF0B8" />
          <stop offset="50%" stopColor="#F6D781" />
          <stop offset="100%" stopColor="#F99E85" />
        </linearGradient>

        <linearGradient id="vv_availableNode" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F4607B" />
          <stop offset="100%" stopColor="#F99E85" />
        </linearGradient>

        <linearGradient id="vv_inProgressNode" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#5A9AD6" />
          <stop offset="100%" stopColor="#594EAD" />
        </linearGradient>

        <radialGradient id="vv_lavenderAura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(90, 154, 214, 0.78)" />
          <stop offset="60%" stopColor="rgba(89, 78, 173, 0.35)" />
          <stop offset="100%" stopColor="rgba(89, 78, 173, 0)" />
        </radialGradient>

        <filter id="vv_dropShadow" x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="6" stdDeviation="5" floodColor="#2D2654" floodOpacity="0.45" />
        </filter>
        <filter id="vv_roseGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="#F6D781" floodOpacity="0.85" />
        </filter>
      </defs>

      {/* 1. Majestic Plum Purple & Blue Lagoon Mountain Valley */}
      <rect x="0" y="0" width="600" height="4200" fill="url(#vv_skyGrad)" />
      <path d="M0,4200 C150,4090 280,4150 400,4200 L0,4200 Z" fill="#594EAD" />
      <path d="M0,3800 C200,3730 320,3920 440,3740 C520,3630 380,3480 230,3510 C100,3520 0,3610 0,3800 Z" fill="#78C681" opacity="0.32" />
      <path d="M0,3000 C150,2920 280,3050 420,2960 C520,2880 600,2950 600,3050 L600,3400 L0,3400 Z" fill="#5A9AD6" opacity="0.32" />
      <path d="M0,1800 C180,1720 320,1860 480,1750 C550,1700 600,1750 600,1820 L600,2200 L0,2200 Z" fill="#78C681" opacity="0.3" />

      {/* 2. Reflective Mountain River */}
      <path
        d="M 580,4200 C 480,4100 350,4050 350,3900 C 350,3750 500,3650 480,3500 C 460,3350 300,3350 240,3250 C 180,3150 160,2950 250,2850 C 340,2750 420,2700 420,2550 C 420,2400 300,2350 250,2250 C 200,2150 220,1950 320,1850 C 420,1750 500,1650 460,1500 C 420,1350 280,1350 250,1200 C 220,1050 350,950 380,800 C 410,650 280,550 260,400 C 240,250 320,150 300,0 L 380,0 C 400,150 320,250 340,400 C 360,550 490,650 460,800 C 430,950 300,1050 330,1200 C 360,1350 500,1350 540,1500 C 580,1650 500,1750 400,1850 C 300,1950 280,2150 330,2250 C 380,2350 500,2400 500,2550 C 500,2700 420,2750 330,2850 C 240,2950 260,3150 320,3250 C 380,3350 540,3350 560,3500 C 580,3650 430,3750 430,3900 C 430,4050 560,4100 600,4200 Z"
        fill="url(#vv_streamGrad)"
      />

      {/* 3. Violin Valley Landmarks */}
      <ViolinScrollGazebo x={112} y={3880} scale={0.75} />

      {/* Curved Bow-Shaped Bridge */}
      <g id="vv_bowBridge" transform="translate(355, 3530)">
        <path d="M0,34 Q58,2 116,34" stroke="#F4607B" strokeWidth="7" fill="none" strokeLinecap="round" />
        <path d="M0,48 Q58,22 116,48" stroke="#FFFBF7" strokeWidth="3.5" fill="none" />
        <rect x="-4" y="30" width="12" height="22" rx="2" fill="#594EAD" />
        <circle cx="2" cy="41" r="3" fill="#F6D781" />
      </g>

      <OrchestralFlowerGarden x={115} y={3350} />
      <OrchestralFlowerGarden x={485} y={2660} />
      <AlpinePine x={85} y={2240} scale={0.95} tint="lagoon" />
      <AlpinePine x={515} y={1380} scale={1} tint="plum" />

      {/* Summit Violin Scroll Pavilion */}
      <g id="vv_symphonyHall" transform="translate(170, 95)">
        <circle cx="130" cy="45" r="115" fill="url(#vv_lavenderAura)" />
        <path d="M30,105 C30,15 230,15 230,105 Z" fill="#594EAD" stroke="#F6D781" strokeWidth="3.5" />
        <path d="M60,105 C60,40 200,40 200,105 Z" fill="#5A9AD6" opacity="0.6" />
        <path d="M100,52 C94,52 90,62 98,72 C106,82 98,92 92,96" stroke="#F6D781" strokeWidth="3.5" fill="none" />
        <path d="M160,52 C166,52 170,62 162,72 C154,82 162,92 168,96" stroke="#F6D781" strokeWidth="3.5" fill="none" />
        <circle cx="130" cy="30" r="9" fill="#F6D781" filter="url(#vv_roseGlow)" />
      </g>

      {/* 4. Golden Musical Path */}
      <path
        d="M 380,3950 C 400,3870 410,3830 420,3780 C 430,3700 440,3660 440,3600 C 440,3510 330,3490 310,3430 C 290,3370 190,3320 170,3260 C 160,3180 190,3140 200,3080 C 220,2990 330,2960 350,2900 C 380,2830 460,2800 480,2740 C 500,2660 500,2610 500,2560 C 500,2490 380,2460 360,2400 C 340,2330 210,2300 190,2240 C 180,2170 270,2140 290,2080 C 320,2010 410,1980 430,1920 C 450,1850 450,1800 450,1750 C 450,1670 290,1650 270,1590 C 250,1520 190,1490 170,1430 C 160,1360 260,1340 280,1280 C 310,1210 400,1180 420,1120 C 440,1050 440,1010 440,960 C 440,890 310,870 290,810 C 270,740 200,720 180,660 C 170,590 250,560 270,510 C 300,440 400,420 420,370 C 430,290 320,270 300,210"
        fill="none"
        stroke="url(#vv_goldStar)"
        strokeWidth="8"
        strokeDasharray="10 12"
        strokeLinecap="round"
        opacity="0.92"
      />

      {/* 5. 24 Lesson Nodes (4 states) */}
      {lessons.map((lesson) => {
        const num = lesson.lessonNumber;
        const coord = nodeCoordinates[num];
        if (!coord) return null;

        const status = progressService.getLessonStatus(kingdom.instrument, lesson.id);
        const stars = progressService.getLessonStars(lesson.id);
        const isCompleted = status === 'completed';
        const isInProgress = status === 'in_progress';
        const isAvailable = status === 'unlocked';
        const isCurrent = num === activeLessonNum;
        const isLocked = status === 'locked';
        const isBoss = lesson.isBoss;
        const radius = isBoss ? 40 : 36;

        return (
          <g
            key={lesson.id}
            id={`vv-node-${num}`}
            className="cursor-pointer transition-transform duration-200 hover:scale-105 active:scale-95"
            onClick={() => onSelectLesson(lesson)}
          >
            {(isCurrent || isAvailable || isInProgress) && (
              <circle
                cx={coord.x}
                cy={coord.y}
                r={radius + 14}
                fill={isInProgress ? 'rgba(90, 154, 214, 0.5)' : 'url(#vv_lavenderAura)'}
                className="animate-pulse"
              />
            )}
            <circle cx={coord.x} cy={coord.y + 6} r={radius} fill="#2D2654" opacity={isLocked ? 0.35 : 0.45} />
            <circle
              cx={coord.x}
              cy={coord.y}
              r={radius}
              fill={
                isCompleted
                  ? 'url(#vv_goldStar)'
                  : isInProgress
                  ? 'url(#vv_inProgressNode)'
                  : isAvailable
                  ? 'url(#vv_availableNode)'
                  : 'rgba(89, 78, 173, 0.55)'
              }
              stroke={isInProgress ? '#5A9AD6' : isLocked ? 'rgba(255,255,255,0.35)' : '#FFFFFF'}
              strokeWidth={isInProgress ? 4.5 : 3.5}
              filter={isLocked ? undefined : 'url(#vv_dropShadow)'}
            />
            {!isLocked ? (
              <text
                x={coord.x}
                y={coord.y + 8}
                textAnchor="middle"
                fill={isCompleted ? '#2D2654' : '#FFFFFF'}
                fontWeight="900"
                fontSize={isBoss ? 25 : 22}
                fontFamily="system-ui, sans-serif"
              >
                {num}
              </text>
            ) : (
              <g transform={`translate(${coord.x - 9}, ${coord.y - 10})`}>
                <rect x="2" y="8" width="14" height="11" rx="2.5" fill="rgba(255,255,255,0.75)" />
                <path d="M5,8 L5,5 C5,2.2 13,2.2 13,5 L13,8" fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth="2.5" />
              </g>
            )}
            {isBoss && (
              <g transform={`translate(${coord.x - 13}, ${coord.y - 46})`}>
                <text fontSize="22" filter="url(#vv_roseGlow)">👑</text>
              </g>
            )}
            {isCompleted && (
              <g id={`vv-stars-${num}`}>
                {[
                  { dx: -26, dy: -25, s: 1, sc: 1 },
                  { dx: 0, dy: -35, s: 2, sc: 1.2 },
                  { dx: 26, dy: -25, s: 3, sc: 1 },
                ].map(({ dx, dy, s, sc }) => (
                  <g key={s} transform={`translate(${coord.x + dx}, ${coord.y + dy}) scale(${sc})`}>
                    <polygon
                      points="0,-7 2,-2 7,-2 3,1 5,6 0,3 -5,6 -3,1 -7,-2 -2,-2"
                      fill={stars >= s ? '#F6D781' : 'rgba(255,255,255,0.35)'}
                      stroke={stars >= s ? '#F99E85' : 'rgba(255,255,255,0.4)'}
                      strokeWidth="0.9"
                      filter={stars >= s ? 'url(#vv_roseGlow)' : undefined}
                    />
                  </g>
                ))}
              </g>
            )}
            {isCurrent && (
              <g id="vv-echo-mentor" transform={`translate(${coord.x + 48}, ${coord.y - 62})`}>
                <rect x="-8" y="-34" width="80" height="24" rx="8" fill="#FFFBF7" filter="url(#vv_dropShadow)" />
                <polygon points="12,-10 18,-4 22,-10" fill="#FFFBF7" />
                <text x="32" y="-18" textAnchor="middle" fill="#2D2654" fontSize="9.5" fontWeight="bold" fontFamily="sans-serif">
                  Let it sing! 🎻
                </text>
                <image
                  href="/assets/characters/echo-chibi-explaining.png"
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
  );
};
