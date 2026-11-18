/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * BansuriBaySvg — Lush Spring Green Bamboo Forest, Floating Dusty Red/Pink
 * Lotus Ponds, Arched Bamboo Bridges & Tranquil Riverside Pagoda Pavilion
 * over Shimmering Blue Lagoon Water.
 * Strictly harmonised with Official 6-Colour VIBEX Palette:
 * Dusty Red #F4607B | Dreamcicle #F99E85 | Dandelion #F6D781
 * Spring Green #78C681 | Blue Lagoon #5A9AD6 | Plum Purple #594EAD
 */

import React from 'react';
import { MusicalKingdomConfig, KingdomLesson } from '../../../types/kingdomAdventure';
import { UnifiedKingdomProgressService } from '../../../services/unifiedKingdomProgressService';

interface BansuriBaySvgProps {
  kingdom: MusicalKingdomConfig;
  activeLessonNum: number;
  progressService: UnifiedKingdomProgressService;
  onSelectLesson: (lesson: KingdomLesson) => void;
}

interface BackdropProps {
  height?: number;
  className?: string;
}

const BambooForestCluster: React.FC<{ x: number; y: number; scale?: number }> = ({
  x,
  y,
  scale = 1,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <ellipse cx="0" cy="86" rx="54" ry="12" fill="#2D2654" opacity="0.2" />
    {/* Three Segmented Spring Green Bamboo Stalks */}
    {[
      { sx: -26, h: 170, w: 12, color: '#5AA866' },
      { sx: -4, h: 205, w: 14, color: '#78C681' },
      { sx: 22, h: 180, w: 11, color: '#94DB9C' },
    ].map((stalk, idx) => (
      <g key={idx}>
        <rect
          x={stalk.sx - stalk.w / 2}
          y={84 - stalk.h}
          width={stalk.w}
          height={stalk.h}
          rx={stalk.w / 2}
          fill={stalk.color}
        />
        {/* Bamboo Joint Rings */}
        {[0.22, 0.44, 0.66, 0.85].map((f, j) => (
          <line
            key={j}
            x1={stalk.sx - stalk.w / 2 - 2}
            y1={84 - stalk.h * f}
            x2={stalk.sx + stalk.w / 2 + 2}
            y2={84 - stalk.h * f}
            stroke="#FFFBF7"
            strokeWidth="2.5"
            opacity="0.72"
          />
        ))}
        {/* Bamboo Leaf Sprays */}
        <ellipse
          cx={stalk.sx - 18}
          cy={84 - stalk.h + 26}
          rx="18"
          ry="5.5"
          fill="#78C681"
          transform={`rotate(-25 ${stalk.sx - 18} ${84 - stalk.h + 26})`}
        />
        <ellipse
          cx={stalk.sx + 20}
          cy={84 - stalk.h + 44}
          rx="17"
          ry="5"
          fill="#9CE0A4"
          transform={`rotate(22 ${stalk.sx + 20} ${84 - stalk.h + 44})`}
        />
      </g>
    ))}
  </g>
);

const FloatingLotusBloom: React.FC<{ x: number; y: number; scale?: number }> = ({
  x,
  y,
  scale = 1,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {/* Shimmering Water Ring */}
    <ellipse cx="0" cy="8" rx="46" ry="16" fill="none" stroke="#FFFBF7" strokeOpacity="0.45" strokeWidth="2" />
    {/* Spring Green Lily Pad with Notch */}
    <path
      d="M0,4 L28,-6 A34,15 0 1,1 18,-10 Z"
      fill="#78C681"
      stroke="#569B5E"
      strokeWidth="1.5"
    />
    {/* Dusty Red & Dreamcicle Lotus Petals */}
    <ellipse cx="-16" cy="-4" rx="14" ry="7" fill="#F4607B" transform="rotate(-18 -16 -4)" />
    <ellipse cx="16" cy="-4" rx="14" ry="7" fill="#F4607B" transform="rotate(18 16 -4)" />
    <ellipse cx="-9" cy="-10" rx="12" ry="8" fill="#F99E85" transform="rotate(-24 -9 -10)" />
    <ellipse cx="9" cy="-10" rx="12" ry="8" fill="#F99E85" transform="rotate(24 9 -10)" />
    <ellipse cx="0" cy="-13" rx="9" ry="12" fill="#FFF0F4" />
    <circle cx="0" cy="-8" r="5" fill="#F6D781" />
  </g>
);

/**
 * Full-bleed Tranquil Bansuri Bay Backdrop for VibexUnityWorldExplorer (1000 × 3480).
 */
export const BansuriBayBackdropSvg: React.FC<BackdropProps> = ({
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
      <linearGradient id="bbb_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#F99E85" stopOpacity="0.62" />
        <stop offset="16%" stopColor="#F6D781" stopOpacity="0.48" />
        <stop offset="36%" stopColor="#5A9AD6" />
        <stop offset="76%" stopColor="#4884BF" />
        <stop offset="100%" stopColor="#594EAD" />
      </linearGradient>

      <linearGradient id="bbb_lagoon" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#9BD4FF" />
        <stop offset="48%" stopColor="#5A9AD6" />
        <stop offset="100%" stopColor="#4478B5" />
      </linearGradient>

      <linearGradient id="bbb_bankGreen" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#9CE0A4" />
        <stop offset="55%" stopColor="#78C681" />
        <stop offset="100%" stopColor="#509459" />
      </linearGradient>

      <linearGradient id="bbb_bambooWood" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#F6D781" />
        <stop offset="55%" stopColor="#F99E85" />
        <stop offset="100%" stopColor="#78C681" />
      </linearGradient>

      <linearGradient id="bbb_pagodaRoof" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#F4607B" />
        <stop offset="100%" stopColor="#594EAD" />
      </linearGradient>

      <radialGradient id="bbb_sunsetHalo" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FFFBF7" stopOpacity="0.82" />
        <stop offset="48%" stopColor="#F6D781" stopOpacity="0.4" />
        <stop offset="100%" stopColor="#5A9AD6" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* 1. Tranquil Golden-Hour to Blue Lagoon Backdrop */}
    <rect x="0" y="0" width="1000" height={height} fill="#5A9AD6" />
    <rect x="0" y="0" width="1000" height={height} fill="url(#bbb_sky)" />

    {/* Soft Pastel Sunset Clouds */}
    <g opacity="0.6">
      <ellipse cx="180" cy="118" rx="125" ry="30" fill="#FFFBF7" />
      <ellipse cx="825" cy="138" rx="135" ry="32" fill="#FFFBF7" />
    </g>

    {/* Distant Misty Mountains Across the Bay */}
    <path d="M0,490 Q200,320 420,445 Q620,310 820,435 L1000,395 L1000,720 L0,720 Z" fill="#594EAD" opacity="0.34" />

    {/* 2. TRANQUIL RIVERSIDE PAGODA PAVILION OVER SHIMMERING WATER AT SUMMIT */}
    <g transform="translate(500, 248)">
      <circle cx="0" cy="18" r="240" fill="url(#bbb_sunsetHalo)" />
      {/* Shimmering Reflection Pool beneath Pagoda */}
      <ellipse cx="0" cy="176" rx="220" ry="38" fill="#9BD4FF" opacity="0.52" />
      <ellipse cx="0" cy="176" rx="155" ry="22" fill="#FFFBF7" opacity="0.32" />

      {/* Stone Ghat Steps & Pier */}
      <rect x="-152" y="140" width="304" height="22" rx="6" fill="#FFFBF7" opacity="0.92" />
      <rect x="-126" y="122" width="252" height="20" rx="5" fill="#F6D781" />

      {/* Pavilion Pillars */}
      {[-92, -46, 46, 92].map((px, idx) => (
        <rect key={idx} x={px - 6} y="24" width="12" height="100" rx="3" fill="#F4607B" />
      ))}

      {/* Warm Glowing Inner Sanctuary & Lanterns */}
      <rect x="-56" y="42" width="112" height="82" rx="8" fill="#594EAD" opacity="0.65" />
      <circle cx="0" cy="76" r="22" fill="#F6D781" />
      <circle cx="-116" cy="54" r="9" fill="#F6D781" />
      <circle cx="116" cy="54" r="9" fill="#F6D781" />

      {/* Lower Curved Pagoda Eave Roof */}
      <path d="M-162,36 Q-90,12 0,-20 Q90,12 162,36 Q95,46 0,34 Q-95,46 -162,36 Z" fill="url(#bbb_pagodaRoof)" />
      {/* Upper Pagoda Tier & Finial */}
      <rect x="-66" y="-50" width="132" height="36" rx="5" fill="#FFFBF7" />
      <path d="M-112,-38 Q-58,-60 0,-104 Q58,-60 112,-38 Q60,-30 0,-40 Q-60,-30 -112,-38 Z" fill="#F4607B" />
      <line x1="0" y1="-104" x2="0" y2="-136" stroke="#F6D781" strokeWidth="5" />
      <circle cx="0" cy="-140" r="10" fill="#F6D781" />

      {/* Floating Swaras Around Pagoda */}
      <text x="-155" y="-20" fill="#F6D781" fontSize="24" fontWeight="bold">सा</text>
      <text x="135" y="-20" fill="#FFFBF7" fontSize="24" fontWeight="bold">रे</text>
    </g>

    {/* 3. Lush Spring Green Bamboo Riverbanks Framing the Shimmering Lagoon */}
    <path d="M0,460 Q220,410 370,560 Q430,720 260,880 Q130,1010 0,980 Z" fill="url(#bbb_bankGreen)" />
    <path d="M1000,455 Q790,420 650,590 Q595,770 760,925 Q885,1035 1000,1010 Z" fill="url(#bbb_bankGreen)" />

    <path d="M0,1280 Q210,1220 355,1395 Q420,1595 245,1780 Q120,1905 0,1870 Z" fill="url(#bbb_bankGreen)" opacity="0.92" />
    <path d="M1000,1410 Q785,1350 645,1525 Q590,1715 765,1915 Q890,2040 1000,2005 Z" fill="url(#bbb_bankGreen)" opacity="0.92" />

    <path d="M0,2210 Q230,2145 365,2335 Q430,2540 250,2730 Q120,2865 0,2835 Z" fill="url(#bbb_bankGreen)" opacity="0.94" />
    <path d="M1000,2310 Q780,2245 645,2435 Q585,2635 765,2845 Q890,2975 1000,2945 Z" fill="url(#bbb_bankGreen)" opacity="0.94" />

    <path d="M0,3080 Q270,3010 500,3120 Q760,3225 1000,3060 L1000,3480 L0,3480 Z" fill="url(#bbb_bankGreen)" opacity="0.86" />

    {/* 4. Shimmering Lagoon Water Current Highlights */}
    {[880, 1340, 1860, 2380, 2940].map((wy, idx) => (
      <g key={`wave-${idx}`} opacity="0.45">
        <path
          d={`M${idx % 2 === 0 ? 280 : 340},${wy} Q500,${wy - 22} ${idx % 2 === 0 ? 720 : 660},${wy}`}
          fill="none"
          stroke="#FFFBF7"
          strokeWidth="4"
          strokeDasharray="18 22"
          strokeLinecap="round"
        />
      </g>
    ))}

    {/* 5. TWO ARCHED BAMBOO FLUTE BRIDGES ACROSS THE LAGOON */}
    <g transform="translate(290, 1070) rotate(4)">
      {/* Curved Bamboo Arch Deck */}
      <path d="M0,74 Q210,-16 420,74 L420,118 Q210,32 0,118 Z" fill="url(#bbb_bambooWood)" stroke="#594EAD" strokeWidth="3" />
      {/* Carved Bansuri Finger-Holes Along Bridge Side */}
      {[110, 155, 200, 245, 290, 335].map((hx, idx) => {
        const arch = Math.sin((hx / 420) * Math.PI) * 40;
        return <circle key={idx} cx={hx} cy={92 - arch} r="7.5" fill="#594EAD" stroke="#FFFBF7" strokeWidth="1.8" />;
      })}
      {/* Bamboo Handrail & Glowing Lantern Posts */}
      <path d="M4,54 Q210,-34 416,54" fill="none" stroke="#78C681" strokeWidth="7" strokeLinecap="round" />
      <circle cx="16" cy="48" r="9" fill="#F6D781" />
      <circle cx="210" cy="8" r="10" fill="#F4607B" stroke="#F6D781" strokeWidth="2.5" />
      <circle cx="404" cy="48" r="9" fill="#F6D781" />
    </g>

    <g transform="translate(295, 2110) rotate(-4)">
      <path d="M0,74 Q205,-14 410,74 L410,116 Q205,30 0,116 Z" fill="url(#bbb_bambooWood)" stroke="#594EAD" strokeWidth="3" />
      {[105, 150, 195, 240, 285, 330].map((hx, idx) => {
        const arch = Math.sin((hx / 410) * Math.PI) * 38;
        return <circle key={idx} cx={hx} cy={90 - arch} r="7" fill="#594EAD" stroke="#FFFBF7" strokeWidth="1.8" />;
      })}
      <path d="M4,54 Q205,-32 406,54" fill="none" stroke="#78C681" strokeWidth="7" strokeLinecap="round" />
      <circle cx="16" cy="48" r="9" fill="#F6D781" />
      <circle cx="394" cy="48" r="9" fill="#F6D781" />
    </g>

    {/* 6. LUSH SPRING GREEN BAMBOO FOREST GROVES */}
    <BambooForestCluster x={105} y={670} scale={1.2} />
    <BambooForestCluster x={895} y={710} scale={1.18} />
    <BambooForestCluster x={108} y={1540} scale={1.25} />
    <BambooForestCluster x={892} y={1680} scale={1.22} />
    <BambooForestCluster x={110} y={2480} scale={1.25} />
    <BambooForestCluster x={890} y={2580} scale={1.2} />
    <BambooForestCluster x={125} y={3250} scale={1.15} />
    <BambooForestCluster x={875} y={3260} scale={1.15} />

    {/* 7. FLOATING DUSTY RED & PINK LOTUS PONDS */}
    <FloatingLotusBloom x={255} y={965} scale={1.15} />
    <FloatingLotusBloom x={745} y={1020} scale={1.05} />
    <FloatingLotusBloom x={735} y={1365} scale={1.18} />
    <FloatingLotusBloom x={265} y={1915} scale={1.2} />
    <FloatingLotusBloom x={755} y={2010} scale={1.1} />
    <FloatingLotusBloom x={265} y={2885} scale={1.18} />
    <FloatingLotusBloom x={740} y={2955} scale={1.15} />
    <FloatingLotusBloom x={500} y={3355} scale={1.05} />
  </svg>
);

/**
 * Interactive BansuriBaySvg (used by MusicalKingdomAdventureView).
 */
export const BansuriBaySvg: React.FC<BansuriBaySvgProps> = ({
  kingdom,
  activeLessonNum,
  progressService,
  onSelectLesson,
}) => {
  const { lessons, nodeCoordinates } = kingdom;
  const SWARAS = ['सा', 'रे', 'ग', 'म', 'प', 'ध', 'नि'];

  return (
    <svg
      viewBox="0 0 600 4200"
      className="w-full h-auto block select-none pointer-events-auto"
      style={{ maxWidth: '600px' }}
    >
      <defs>
        <linearGradient id="bb_skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F99E85" />
          <stop offset="16%" stopColor="#F6D781" />
          <stop offset="38%" stopColor="#5A9AD6" />
          <stop offset="100%" stopColor="#594EAD" />
        </linearGradient>

        <linearGradient id="bb_riverGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9BD4FF" />
          <stop offset="50%" stopColor="#5A9AD6" />
          <stop offset="100%" stopColor="#437BB5" />
        </linearGradient>

        <linearGradient id="bb_goldStar" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF0B8" />
          <stop offset="50%" stopColor="#F6D781" />
          <stop offset="100%" stopColor="#F99E85" />
        </linearGradient>

        <linearGradient id="bb_availableNode" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F4607B" />
          <stop offset="100%" stopColor="#F99E85" />
        </linearGradient>

        <linearGradient id="bb_inProgressNode" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#5A9AD6" />
          <stop offset="100%" stopColor="#594EAD" />
        </linearGradient>

        <radialGradient id="bb_sunsetAura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(244, 96, 123, 0.78)" />
          <stop offset="60%" stopColor="rgba(246, 215, 129, 0.35)" />
          <stop offset="100%" stopColor="rgba(90, 154, 214, 0)" />
        </radialGradient>

        <filter id="bb_dropShadow" x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="6" stdDeviation="5" floodColor="#2D2654" floodOpacity="0.4" />
        </filter>
        <filter id="bb_goldGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="#F6D781" floodOpacity="0.85" />
        </filter>
      </defs>

      {/* 1. Tranquil Blue Lagoon & Bamboo Forest Terraces */}
      <rect x="0" y="0" width="600" height="4200" fill="url(#bb_skyGrad)" />
      <path d="M0,4200 C150,4090 280,4150 400,4200 L0,4200 Z" fill="#78C681" />
      <path d="M0,3800 C200,3730 320,3920 440,3740 C520,3630 380,3480 230,3510 C100,3520 0,3610 0,3800 Z" fill="#78C681" opacity="0.82" />
      <path d="M0,3000 C150,2920 280,3050 420,2960 C520,2880 600,2950 600,3050 L600,3400 L0,3400 Z" fill="#78C681" opacity="0.6" />
      <path d="M0,1800 C180,1720 320,1860 480,1750 C550,1700 600,1750 600,1820 L600,2200 L0,2200 Z" fill="#78C681" opacity="0.65" />

      {/* 2. Shimmering Blue Lagoon River */}
      <path
        d="M 580,4200 C 480,4100 350,4050 350,3900 C 350,3750 500,3650 480,3500 C 460,3350 300,3350 240,3250 C 180,3150 160,2950 250,2850 C 340,2750 420,2700 420,2550 C 420,2400 300,2350 250,2250 C 200,2150 220,1950 320,1850 C 420,1750 500,1650 460,1500 C 420,1350 280,1350 250,1200 C 220,1050 350,950 380,800 C 410,650 280,550 260,400 C 240,250 320,150 300,0 L 380,0 C 400,150 320,250 340,400 C 360,550 490,650 460,800 C 430,950 300,1050 330,1200 C 360,1350 500,1350 540,1500 C 580,1650 500,1750 400,1850 C 300,1950 280,2150 330,2250 C 380,2350 500,2400 500,2550 C 500,2700 420,2750 330,2850 C 240,2950 260,3150 320,3250 C 380,3350 540,3350 560,3500 C 580,3650 430,3750 430,3900 C 430,4050 560,4100 600,4200 Z"
        fill="url(#bb_riverGrad)"
      />

      {/* 3. Bamboo Groves, Floating Lotus Ponds & Arched Bamboo Bridge */}
      <BambooForestCluster x={72} y={3920} scale={0.78} />
      <BambooForestCluster x={530} y={3560} scale={0.78} />
      <BambooForestCluster x={78} y={2240} scale={0.82} />
      <BambooForestCluster x={525} y={1380} scale={0.82} />

      <FloatingLotusBloom x={475} y={4020} scale={0.85} />
      <FloatingLotusBloom x={140} y={3350} scale={0.9} />
      <FloatingLotusBloom x={470} y={2660} scale={0.9} />
      <FloatingLotusBloom x={150} y={1820} scale={0.9} />

      <g id="bb_fluteBridge" transform="translate(355, 3525)">
        <path d="M0,36 Q58,8 116,36 L116,58 Q58,30 0,58 Z" fill="#F6D781" stroke="#594EAD" strokeWidth="2.2" />
        {[28, 48, 68, 88].map((cx, idx) => (
          <circle key={idx} cx={cx} cy={35} r="3.5" fill="#594EAD" />
        ))}
      </g>

      {/* Tranquil Riverside Pagoda Pavilion at Summit */}
      <g id="bb_sangeetMandap" transform="translate(170, 95)">
        <circle cx="130" cy="40" r="115" fill="url(#bb_sunsetAura)" />
        <rect x="35" y="92" width="190" height="14" fill="#FFFBF7" rx="3" />
        <rect x="60" y="78" width="140" height="14" fill="#F6D781" rx="3" />
        <rect x="85" y="42" width="10" height="36" fill="#F4607B" />
        <rect x="165" y="42" width="10" height="36" fill="#F4607B" />
        <path d="M55,46 Q130,0 205,46 Q130,54 55,46 Z" fill="#F4607B" />
        <circle cx="130" cy="12" r="8" fill="#F6D781" filter="url(#bb_goldGlow)" />
      </g>

      {/* 4. Golden Swara Path */}
      <path
        d="M 380,3950 C 400,3870 410,3830 420,3780 C 430,3700 440,3660 440,3600 C 440,3510 330,3490 310,3430 C 290,3370 190,3320 170,3260 C 160,3180 190,3140 200,3080 C 220,2990 330,2960 350,2900 C 380,2830 460,2800 480,2740 C 500,2660 500,2610 500,2560 C 500,2490 380,2460 360,2400 C 340,2330 210,2300 190,2240 C 180,2170 270,2140 290,2080 C 320,2010 410,1980 430,1920 C 450,1850 450,1800 450,1750 C 450,1670 290,1650 270,1590 C 250,1520 190,1490 170,1430 C 160,1360 260,1340 280,1280 C 310,1210 400,1180 420,1120 C 440,1050 440,1010 440,960 C 440,890 310,870 290,810 C 270,740 200,720 180,660 C 170,590 250,560 270,510 C 300,440 400,420 420,370 C 430,290 320,270 300,210"
        fill="none"
        stroke="url(#bb_goldStar)"
        strokeWidth="8"
        strokeDasharray="10 12"
        strokeLinecap="round"
        opacity="0.92"
      />

      {/* 5. 24 Lesson Nodes (4 states + Swara watermark) */}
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
        const swaraLabel = SWARAS[(num - 1) % SWARAS.length];

        return (
          <g
            key={lesson.id}
            id={`bb-node-${num}`}
            className="cursor-pointer transition-transform duration-200 hover:scale-105 active:scale-95"
            onClick={() => onSelectLesson(lesson)}
          >
            {(isCurrent || isAvailable || isInProgress) && (
              <circle
                cx={coord.x}
                cy={coord.y}
                r={radius + 14}
                fill={isInProgress ? 'rgba(90, 154, 214, 0.5)' : 'url(#bb_sunsetAura)'}
                className="animate-pulse"
              />
            )}
            <circle cx={coord.x} cy={coord.y + 6} r={radius} fill="#2D2654" opacity={isLocked ? 0.32 : 0.42} />
            <circle
              cx={coord.x}
              cy={coord.y}
              r={radius}
              fill={
                isCompleted
                  ? 'url(#bb_goldStar)'
                  : isInProgress
                  ? 'url(#bb_inProgressNode)'
                  : isAvailable
                  ? 'url(#bb_availableNode)'
                  : 'rgba(89, 78, 173, 0.55)'
              }
              stroke={isInProgress ? '#5A9AD6' : isLocked ? 'rgba(255,255,255,0.35)' : '#FFFFFF'}
              strokeWidth={isInProgress ? 4.5 : 3.5}
              filter={isLocked ? undefined : 'url(#bb_dropShadow)'}
            />
            {!isLocked ? (
              <>
                <text
                  x={coord.x}
                  y={coord.y - 10}
                  textAnchor="middle"
                  fill={isCompleted ? '#594EAD' : 'rgba(255,255,255,0.85)'}
                  fontSize="10"
                  fontWeight="800"
                  fontFamily="'Noto Sans Devanagari', sans-serif"
                >
                  {swaraLabel}
                </text>
                <text
                  x={coord.x}
                  y={coord.y + 11}
                  textAnchor="middle"
                  fill={isCompleted ? '#2D2654' : '#FFFFFF'}
                  fontWeight="900"
                  fontSize={isBoss ? 24 : 21}
                  fontFamily="system-ui, sans-serif"
                >
                  {num}
                </text>
              </>
            ) : (
              <g transform={`translate(${coord.x - 9}, ${coord.y - 10})`}>
                <rect x="2" y="8" width="14" height="11" rx="2.5" fill="rgba(255,255,255,0.75)" />
                <path d="M5,8 L5,5 C5,2.2 13,2.2 13,5 L13,8" fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth="2.5" />
              </g>
            )}
            {isBoss && (
              <g transform={`translate(${coord.x - 13}, ${coord.y - 46})`}>
                <text fontSize="22" filter="url(#bb_goldGlow)">👑</text>
              </g>
            )}
            {isCompleted && (
              <g id={`bb-stars-${num}`}>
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
                      filter={stars >= s ? 'url(#bb_goldGlow)' : undefined}
                    />
                  </g>
                ))}
              </g>
            )}
            {isCurrent && (
              <g id="bb-echo-mentor" transform={`translate(${coord.x + 48}, ${coord.y - 62})`}>
                <rect x="-8" y="-34" width="84" height="24" rx="8" fill="#FFFBF7" filter="url(#bb_dropShadow)" />
                <polygon points="12,-10 18,-4 22,-10" fill="#FFFBF7" />
                <text x="34" y="-18" textAnchor="middle" fill="#2D2654" fontSize="9.5" fontWeight="bold" fontFamily="sans-serif">
                  Breathe life! 🎋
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
