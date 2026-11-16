/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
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

export const ViolinValleySvg: React.FC<ViolinValleySvgProps> = ({
  kingdom,
  activeLessonNum,
  progressService,
  onSelectLesson,
}) => {
  const { palette, lessons, nodeCoordinates } = kingdom;

  return (
    <svg
      viewBox="0 0 600 4200"
      className="w-full h-auto block select-none pointer-events-auto"
      style={{ maxWidth: '600px' }}
    >
      <defs>
        {/* Gradients using Violin Valley Official Palette */}
        {/* Silvery Lavender River: #8A70C7 */}
        <linearGradient id="vv_streamGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8A70C7" />
          <stop offset="50%" stopColor="#674ea7" />
          <stop offset="100%" stopColor="#432c7a" />
        </linearGradient>

        {/* Dark Indigo Mountain & Terrain: #3A3472 */}
        <linearGradient id="vv_indigoTerrain" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#4e4694" />
          <stop offset="50%" stopColor="#3A3472" />
          <stop offset="100%" stopColor="#221e4a" />
        </linearGradient>

        {/* Deep Olive Pine Shading: #3B4029 */}
        <linearGradient id="vv_olivePine" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#555c3c" />
          <stop offset="100%" stopColor="#3B4029" />
        </linearGradient>

        {/* Rose Pink Twilight Glow: #E687B1 & Light Pink: #FDCFEA */}
        <linearGradient id="vv_twilightRose" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FDCFEA" />
          <stop offset="50%" stopColor="#E687B1" />
          <stop offset="100%" stopColor="#B368A9" />
        </linearGradient>

        {/* Golden Star for Achievements */}
        <linearGradient id="vv_goldStar" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FDCFEA" />
          <stop offset="40%" stopColor="#facc15" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>

        {/* Marble Violin Platform Face */}
        <linearGradient id="vv_marbleStone" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="45%" stopColor="#fdf2f8" />
          <stop offset="100%" stopColor="#fce7f3" />
        </linearGradient>

        {/* Radial Lavender Aura */}
        <radialGradient id="vv_lavenderAura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(230, 135, 177, 0.8)" />
          <stop offset="60%" stopColor="rgba(138, 112, 199, 0.3)" />
          <stop offset="100%" stopColor="rgba(58, 52, 114, 0)" />
        </radialGradient>

        {/* Filters */}
        <filter id="vv_dropShadow" x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#221e4a" floodOpacity="0.6" />
        </filter>
        <filter id="vv_roseGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="#E687B1" floodOpacity="0.8" />
        </filter>
      </defs>

      {/* 1. TERRAIN BASE: DARK INDIGO TWILIGHT VALLEY (#3A3472) */}
      <rect x="0" y="0" width="600" height="4200" fill="#221e4a" />

      {/* Alpine Ridges & Deep Olive Pine Forests (#3B4029 & #8A70C7) */}
      <path d="M0,4200 C150,4090 280,4150 400,4200 L0,4200 Z" fill="url(#vv_indigoTerrain)" />
      <path d="M0,3800 C200,3730 320,3920 440,3740 C520,3630 380,3480 230,3510 C100,3520 0,3610 0,3800 Z" fill="#3A3472" />
      <path d="M600,4200 C520,3980 450,3870 550,3720 C600,3660 600,4200 600,4200 Z" fill="url(#vv_indigoTerrain)" />
      <path d="M0,3000 C150,2920 280,3050 420,2960 C520,2880 600,2950 600,3050 L600,3400 L0,3400 Z" fill="#3B4029" opacity="0.6" />
      <path d="M0,1800 C180,1720 320,1860 480,1750 C550,1700 600,1750 600,1820 L600,2200 L0,2200 Z" fill="#3A3472" opacity="0.7" />

      {/* Deep Olive Evergreen Pine Clusters */}
      <g id="vv_pineCluster1" transform="translate(40, 3960)">
        <polygon points="20,0 5,35 35,35" fill="url(#vv_olivePine)" />
        <polygon points="20,15 0,55 40,55" fill="url(#vv_olivePine)" />
      </g>
      <g id="vv_pineCluster2" transform="translate(520, 3600)">
        <polygon points="20,0 5,35 35,35" fill="url(#vv_olivePine)" />
        <polygon points="20,15 0,55 40,55" fill="url(#vv_olivePine)" />
      </g>

      {/* 2. THE REFLECTIVE SILVERY LAVENDER RIVER (#8A70C7) */}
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
        fill="url(#vv_streamGrad)"
      />

      {/* Stream Ripples in Rose Pink & Light Pink (#E687B1 & #FDCFEA) */}
      <path
        d="M 570,4200 C 475,4100 345,4050 345,3900 C 345,3750 495,3650 475,3500 C 455,3350 295,3350 235,3250"
        fill="none"
        stroke="#FDCFEA"
        strokeWidth="3.5"
        strokeDasharray="14 18"
        strokeLinecap="round"
        opacity="0.8"
      />
      <ellipse cx="480" cy="4020" rx="36" ry="10" fill="none" stroke="rgba(253, 207, 234, 0.5)" strokeWidth="2" />
      <ellipse cx="280" cy="3280" rx="35" ry="9" fill="none" stroke="rgba(253, 207, 234, 0.5)" strokeWidth="2" />

      {/* 3. VIOLIN VALLEY DISTINCTIVE LANDMARKS & ILLUSTRATIONS */}
      {/* A. Violin Scroll Lookout Cabin (Y ~ 3880) */}
      <g id="vv_scrollCabin" transform="translate(70, 3840)">
        {/* Curving Violin Scroll Carved Wooden Roof */}
        <path
          d="M 70,20 C 40,20 20,40 20,65 C 20,90 40,110 70,110 C 95,110 115,90 115,65 C 115,45 100,35 85,35 C 75,35 70,40 70,45"
          fill="none"
          stroke="#E687B1"
          strokeWidth="10"
          strokeLinecap="round"
        />
        {/* Cabin Walls */}
        <rect x="35" y="70" width="70" height="50" rx="6" fill="#3A3472" stroke="#8A70C7" strokeWidth="2" />
        {/* Door and F-Hole Carved Windows */}
        <path d="M50,85 C52,90 48,95 50,100" stroke="#FDCFEA" strokeWidth="2" fill="none" />
        <path d="M90,85 C92,90 88,95 90,100" stroke="#FDCFEA" strokeWidth="2" fill="none" />
        <rect x="62" y="90" width="16" height="30" rx="3" fill="#E687B1" />
        {/* Glowing Amber Lantern */}
        <circle cx="28" cy="95" r="6" fill="#facc15" filter="url(#vv_roseGlow)" />
      </g>

      {/* B. Arched Horsehair Bow Footbridge (Y ~ 3540) */}
      <g id="vv_bowBridge" transform="translate(360, 3530)">
        {/* Elegant Arch of the Pernambuco Bow Stick */}
        <path d="M 0,35 Q 55,5 110,35" stroke="#E687B1" strokeWidth="6" fill="none" />
        {/* White Horsehair Band Underneath */}
        <path d="M 0,48 Q 55,25 110,48" stroke="#ffffff" strokeWidth="3" fill="none" opacity="0.9" />
        {/* Ebony Frog and Pearl Eye at Bridge End */}
        <rect x="-4" y="30" width="12" height="22" rx="2" fill="#3A3472" />
        <circle cx="2" cy="41" r="3" fill="#FDCFEA" />
      </g>

      {/* C. F-Hole Cleft Rock Formation (Y ~ 2720) */}
      <g id="vv_fHoleRock" transform="translate(380, 2620)">
        <polygon points="30,0 0,140 120,140" fill="#3A3472" opacity="0.9" />
        {/* Graceful Glowing F-Hole Inscription */}
        <path
          d="M 60,30 C 50,30 45,45 55,60 C 65,75 55,90 45,100"
          stroke="#E687B1"
          strokeWidth="6"
          fill="none"
          strokeLinecap="round"
          filter="url(#vv_roseGlow)"
        />
        <circle cx="61" cy="30" r="4" fill="#FDCFEA" />
        <circle cx="44" cy="100" r="4" fill="#FDCFEA" />
        {/* Hanging Lanterns */}
        <circle cx="15" cy="80" r="5" fill="#facc15" filter="url(#vv_roseGlow)" />
      </g>

      {/* D. Cantabile Waterfalls with Floating Staves (Y ~ 1900) */}
      <g id="vv_cantabileCascade" transform="translate(420, 1870)">
        <polygon points="50,0 10,70 90,70" fill="#8A70C7" opacity="0.8" />
        {/* 5 Waving Musical Staves */}
        <line x1="20" y1="25" x2="80" y2="25" stroke="#FDCFEA" strokeWidth="1.2" opacity="0.7" />
        <line x1="20" y1="31" x2="80" y2="31" stroke="#FDCFEA" strokeWidth="1.2" opacity="0.7" />
        <line x1="20" y1="37" x2="80" y2="37" stroke="#FDCFEA" strokeWidth="1.2" opacity="0.7" />
        <line x1="20" y1="43" x2="80" y2="43" stroke="#FDCFEA" strokeWidth="1.2" opacity="0.7" />
        <line x1="20" y1="49" x2="80" y2="49" stroke="#FDCFEA" strokeWidth="1.2" opacity="0.7" />
        <text x="25" y="47" fill="#E687B1" fontSize="18" fontWeight="bold">𝄞</text>
      </g>

      {/* E. Grand Philharmonic Performance Hall at Summit (Y ~ 180) */}
      <g id="vv_symphonyHall" transform="translate(170, 90)">
        <circle cx="130" cy="40" r="110" fill="url(#vv_lavenderAura)" />
        {/* Grand Acoustic Orchestra Shell */}
        <path d="M 30,100 C 30,10 230,10 230,100 Z" fill="#3A3472" stroke="#E687B1" strokeWidth="3" />
        <path d="M 60,100 C 60,35 200,35 200,100 Z" fill="#8A70C7" opacity="0.5" />
        {/* Stained Glass Twin F-Holes */}
        <path d="M 100,50 C 95,50 90,60 98,70 C 105,80 98,90 92,95" stroke="#FDCFEA" strokeWidth="3.5" fill="none" />
        <path d="M 160,50 C 165,50 170,60 162,70 C 155,80 162,90 168,95" stroke="#FDCFEA" strokeWidth="3.5" fill="none" />
        {/* Golden Chandelier & Sparkles */}
        <circle cx="130" cy="30" r="8" fill="#facc15" filter="url(#vv_roseGlow)" />
        <text x="65" y="10" fill="#FDCFEA" fontSize="22">✨</text>
        <text x="185" y="10" fill="#E687B1" fontSize="22">✨</text>
      </g>

      {/* 4. DOTTED MUSICAL STAVE TRAIL CONNECTING NODES */}
      <path
        d="
          M 380,3950 C 400,3870 410,3830 420,3780
          C 430,3700 440,3660 440,3600 C 440,3510 330,3490 310,3430
          C 290,3370 190,3320 170,3260 C 160,3180 190,3140 200,3080
          C 220,2990 330,2960 350,2900 C 380,2830 460,2800 480,2740
          C 500,2660 500,2610 500,2560 C 500,2490 380,2460 360,2400
          C 340,2330 210,2300 190,2240 C 180,2170 270,2140 290,2080
          C 320,2010 410,1980 430,1920 C 450,1850 450,1800 450,1750
          C 450,1670 290,1650 270,1590 C 250,1520 190,1490 170,1430
          C 160,1360 260,1340 280,1280 C 310,1210 400,1180 420,1120
          C 440,1050 440,1010 440,960 C 440,890 310,870 290,810
          C 270,740 200,720 180,660 C 170,590 250,560 270,510
          C 300,440 400,420 420,370 C 430,290 320,270 300,210
        "
        fill="none"
        stroke="#FDCFEA"
        strokeWidth="5"
        strokeDasharray="8 12"
        strokeLinecap="round"
        opacity="0.85"
      />

      {/* 5. THE 24 STEPPING STONES (VIOLIN F-HOLE MARBLE PLATFORMS) */}
      {lessons.map((lesson) => {
        const num = lesson.lessonNumber;
        const coord = nodeCoordinates[num];
        if (!coord) return null;

        const status = progressService.getLessonStatus(kingdom.instrument, lesson.id);
        const stars = progressService.getLessonStars(lesson.id);
        const isCompleted = status === 'completed';
        const isCurrent = num === activeLessonNum;
        const isLocked = status === 'locked';
        const isBoss = lesson.isBoss;

        const rx = isBoss ? 52 : 44;
        const ry = isBoss ? 26 : 22;

        return (
          <g
            key={lesson.id}
            id={`vv-node-${num}`}
            className="cursor-pointer transition-transform duration-200 hover:scale-105 active:scale-95"
            onClick={() => onSelectLesson(lesson)}
          >
            {/* Special water/mist aura */}
            {coord.isSpecial && (
              <ellipse
                cx={coord.x}
                cy={coord.y + 12}
                rx={rx + 16}
                ry={ry + 10}
                fill="none"
                stroke="#FDCFEA"
                strokeWidth="2.5"
                strokeDasharray="6 8"
                opacity="0.75"
              />
            )}

            {/* Pulsing Aura if active */}
            {isCurrent && (
              <ellipse
                cx={coord.x}
                cy={coord.y}
                rx={rx + 22}
                ry={ry + 15}
                fill="url(#vv_lavenderAura)"
                className="animate-pulse"
              />
            )}

            {/* Drop Shadow */}
            <ellipse
              cx={coord.x}
              cy={coord.y + 12}
              rx={rx}
              ry={ry}
              fill="#221e4a"
              opacity={isLocked ? 0.35 : 0.65}
            />

            {/* 3D Indigo Bevel Extrusion */}
            <path
              d={`
                M ${coord.x - rx},${coord.y}
                C ${coord.x - rx},${coord.y + ry} ${coord.x + rx},${coord.y + ry} ${coord.x + rx},${coord.y}
                L ${coord.x + rx},${coord.y + 10}
                C ${coord.x + rx},${coord.y + ry + 10} ${coord.x - rx},${coord.y + ry + 10} ${coord.x - rx},${coord.y + 10}
                Z
              `}
              fill={isLocked ? '#475569' : isBoss ? '#8A70C7' : '#3A3472'}
            />

            {/* Top Marble Stone Face */}
            <ellipse
              cx={coord.x}
              cy={coord.y}
              rx={rx}
              ry={ry}
              fill={isLocked ? '#cbd5e1' : isBoss ? '#FDCFEA' : 'url(#vv_marbleStone)'}
              stroke={isCurrent ? '#E687B1' : isBoss ? '#8A70C7' : '#B368A9'}
              strokeWidth={isCurrent ? 4 : isBoss ? 3.5 : 2}
              filter="url(#vv_dropShadow)"
            />

            {/* Violin F-Hole Carved Flourishes on Platform */}
            {!isLocked && (
              <g opacity="0.6">
                <path
                  d={`M ${coord.x - 22},${coord.y - 8} Q ${coord.x - 26},${coord.y} ${coord.x - 20},${coord.y + 8}`}
                  stroke="#8A70C7"
                  strokeWidth="2"
                  fill="none"
                />
                <path
                  d={`M ${coord.x + 22},${coord.y - 8} Q ${coord.x + 26},${coord.y} ${coord.x + 20},${coord.y + 8}`}
                  stroke="#8A70C7"
                  strokeWidth="2"
                  fill="none"
                />
              </g>
            )}

            {/* Number Text */}
            <text
              x={coord.x}
              y={coord.y + (isBoss ? 8 : 7)}
              textAnchor="middle"
              fill={isLocked ? '#64748b' : isBoss ? '#3A3472' : '#3A3472'}
              fontWeight="900"
              fontSize={isBoss ? 26 : 22}
              fontFamily="system-ui, sans-serif"
            >
              {num}
            </text>

            {/* Boss Crown Badge */}
            {isBoss && (
              <g transform={`translate(${coord.x - 14}, ${coord.y - 38})`}>
                <text fontSize="22" filter="url(#vv_roseGlow)">👑</text>
              </g>
            )}

            {/* Lock Icon */}
            {isLocked && !isBoss && (
              <g transform={`translate(${coord.x - 9}, ${coord.y - 32})`}>
                <rect x="2" y="7" width="14" height="11" rx="2" fill="#E687B1" />
                <path d="M5,7 L5,4 C5,1.8 13,1.8 13,4 L13,7" fill="none" stroke="#B368A9" strokeWidth="2.5" />
              </g>
            )}

            {/* 3 Golden Stars on Completed */}
            {isCompleted && (
              <g id={`vv-stars-${num}`}>
                <g transform={`translate(${coord.x - 26}, ${coord.y - 25})`}>
                  <polygon
                    points="0,-7 2,-2 7,-2 3,1 5,6 0,3 -5,6 -3,1 -7,-2 -2,-2"
                    fill={stars >= 1 ? 'url(#vv_goldStar)' : '#cbd5e1'}
                    stroke={stars >= 1 ? '#d97706' : '#94a3b8'}
                    strokeWidth="0.8"
                    filter={stars >= 1 ? 'url(#vv_roseGlow)' : undefined}
                  />
                </g>
                <g transform={`translate(${coord.x}, ${coord.y - 35}) scale(1.2)`}>
                  <polygon
                    points="0,-7 2,-2 7,-2 3,1 5,6 0,3 -5,6 -3,1 -7,-2 -2,-2"
                    fill={stars >= 2 ? 'url(#vv_goldStar)' : '#cbd5e1'}
                    stroke={stars >= 2 ? '#d97706' : '#94a3b8'}
                    strokeWidth="0.8"
                    filter={stars >= 2 ? 'url(#vv_roseGlow)' : undefined}
                  />
                </g>
                <g transform={`translate(${coord.x + 26}, ${coord.y - 25})`}>
                  <polygon
                    points="0,-7 2,-2 7,-2 3,1 5,6 0,3 -5,6 -3,1 -7,-2 -2,-2"
                    fill={stars >= 3 ? 'url(#vv_goldStar)' : '#cbd5e1'}
                    stroke={stars >= 3 ? '#d97706' : '#94a3b8'}
                    strokeWidth="0.8"
                    filter={stars >= 3 ? 'url(#vv_roseGlow)' : undefined}
                  />
                </g>
              </g>
            )}

            {/* Echo Mentor Standing Near Active Node */}
            {isCurrent && (
              <g id="vv-echo-mentor" transform={`translate(${coord.x + 48}, ${coord.y - 62})`}>
                <rect x="-8" y="-34" width="80" height="24" rx="8" fill="#ffffff" filter="url(#vv_dropShadow)" />
                <polygon points="12,-10 18,-4 22,-10" fill="#ffffff" />
                <text x="32" y="-18" textAnchor="middle" fill="#0f172a" fontSize="9.5" fontWeight="bold" fontFamily="sans-serif">
                  Let it sing! 🎻
                </text>
                <image
                  href="/assets/characters/echo-chibi-playing.png"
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
