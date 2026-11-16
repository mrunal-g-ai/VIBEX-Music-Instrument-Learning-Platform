/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MusicalKingdomConfig, KingdomLesson } from '../../../types/kingdomAdventure';
import { UnifiedKingdomProgressService } from '../../../services/unifiedKingdomProgressService';

interface GuitarGroveSvgProps {
  kingdom: MusicalKingdomConfig;
  activeLessonNum: number;
  progressService: UnifiedKingdomProgressService;
  onSelectLesson: (lesson: KingdomLesson) => void;
}

export const GuitarGroveSvg: React.FC<GuitarGroveSvgProps> = ({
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
        {/* Gradients using Guitar Grove Official Palette */}
        {/* Teal Stream: #4A9082 */}
        <linearGradient id="gg_streamGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4A9082" />
          <stop offset="50%" stopColor="#367064" />
          <stop offset="100%" stopColor="#21473f" />
        </linearGradient>

        {/* Deep Blue Ground: #2371BA */}
        <linearGradient id="gg_deepBlueForest" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#3385d6" />
          <stop offset="50%" stopColor="#2371BA" />
          <stop offset="100%" stopColor="#144675" />
        </linearGradient>

        {/* Purple Canopy: #987FD5 */}
        <linearGradient id="gg_purpleCanopy" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#b39eed" />
          <stop offset="100%" stopColor="#987FD5" />
        </linearGradient>

        {/* Lavender Pink Chasm: #ECB0EB */}
        <linearGradient id="gg_lavenderGlow" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f7d4f7" />
          <stop offset="50%" stopColor="#ECB0EB" />
          <stop offset="100%" stopColor="#c786c5" />
        </linearGradient>

        {/* Lime Green Plant Highlights: #C3F79F */}
        <radialGradient id="gg_limeAura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(195, 247, 159, 0.8)" />
          <stop offset="60%" stopColor="rgba(195, 247, 159, 0.25)" />
          <stop offset="100%" stopColor="rgba(195, 247, 159, 0)" />
        </radialGradient>

        {/* Golden Star for Achievements */}
        <linearGradient id="gg_goldStar" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#C3F79F" />
          <stop offset="40%" stopColor="#facc15" />
          <stop offset="100%" stopColor="#eab308" />
        </linearGradient>

        {/* Fretboard Wood Platform Surface */}
        <linearGradient id="gg_fretboardStone" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="40%" stopColor="#f3f4f6" />
          <stop offset="100%" stopColor="#d1d5db" />
        </linearGradient>

        {/* Filters */}
        <filter id="gg_dropShadow" x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#144675" floodOpacity="0.5" />
        </filter>
        <filter id="gg_limeGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="#C3F79F" floodOpacity="0.8" />
        </filter>
      </defs>

      {/* 1. TERRAIN BASE: DEEP BLUE ENCHANTED FOREST (#2371BA) */}
      <rect x="0" y="0" width="600" height="4200" fill="#144675" />

      {/* Purple & Sky Blue Forest Layers (#987FD5 & #64A0F1) */}
      <path d="M0,4200 C150,4090 280,4150 400,4200 L0,4200 Z" fill="url(#gg_deepBlueForest)" />
      <path d="M0,3800 C200,3730 320,3920 440,3740 C520,3630 380,3480 230,3510 C100,3520 0,3610 0,3800 Z" fill="#2371BA" />
      <path d="M600,4200 C520,3980 450,3870 550,3720 C600,3660 600,4200 600,4200 Z" fill="url(#gg_deepBlueForest)" />
      <path d="M0,3000 C150,2920 280,3050 420,2960 C520,2880 600,2950 600,3050 L600,3400 L0,3400 Z" fill="#987FD5" opacity="0.4" />
      <path d="M0,1800 C180,1720 320,1860 480,1750 C550,1700 600,1750 600,1820 L600,2200 L0,2200 Z" fill="#2371BA" opacity="0.6" />

      {/* 2. THE TEAL CASCADE STREAM (#4A9082) */}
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
        fill="url(#gg_streamGrad)"
      />

      {/* Stream Ripples in Teal & Lime Green */}
      <path
        d="M 570,4200 C 475,4100 345,4050 345,3900 C 345,3750 495,3650 475,3500 C 455,3350 295,3350 235,3250"
        fill="none"
        stroke="#C3F79F"
        strokeWidth="3.5"
        strokeDasharray="14 18"
        strokeLinecap="round"
        opacity="0.8"
      />
      <ellipse cx="480" cy="4020" rx="36" ry="10" fill="none" stroke="rgba(195, 247, 159, 0.5)" strokeWidth="2" />
      <ellipse cx="280" cy="3280" rx="35" ry="9" fill="none" stroke="rgba(195, 247, 159, 0.5)" strokeWidth="2" />

      {/* 3. GUITAR GROVE DISTINCTIVE LANDMARKS & ILLUSTRATIONS */}
      {/* A. Acoustic Soundhole Forest Cabin (Y ~ 3880) */}
      <g id="gg_soundholeCabin" transform="translate(70, 3830)">
        {/* Giant Acoustic Guitar Body Shape as House */}
        <path
          d="M 40,80 C 10,80 0,110 0,140 C 0,170 30,190 70,190 C 110,190 140,170 140,140 C 140,110 130,80 100,80 C 110,60 115,30 95,15 C 75,0 65,0 45,15 C 25,30 30,60 40,80 Z"
          fill="#987FD5"
          opacity="0.85"
        />
        {/* Rosette & Circular Soundhole Doorway */}
        <circle cx="70" cy="115" r="30" fill="#2371BA" stroke="#C3F79F" strokeWidth="4" />
        <circle cx="70" cy="115" r="22" fill="#144675" />
        <rect x="58" y="105" width="24" height="32" rx="4" fill="#C3F79F" opacity="0.9" />
        {/* Wooden Bridges Leading to Door */}
        <line x1="45" y1="137" x2="95" y2="137" stroke="#ECB0EB" strokeWidth="3" />
        {/* Glowing Lime Guitar Picks Growing Around Cabin */}
        <polygon points="20,180 10,195 30,195" fill="#C3F79F" filter="url(#gg_limeGlow)" />
        <polygon points="120,185 110,200 130,200" fill="#ECB0EB" />
      </g>

      {/* B. Tuning Peg Headstock Pines (Y ~ 3430) */}
      <g id="gg_tuningPegPines" transform="translate(430, 3360)">
        {/* Wooden Headstock Structure */}
        <rect x="25" y="0" width="70" height="120" rx="10" fill="#987FD5" stroke="#64A0F1" strokeWidth="3" />
        {/* 6 Tuning Pegs (3 Left, 3 Right) */}
        <circle cx="15" cy="25" r="8" fill="#C3F79F" />
        <rect x="15" y="23" width="12" height="4" fill="#64A0F1" />
        <circle cx="15" cy="60" r="8" fill="#C3F79F" />
        <rect x="15" y="58" width="12" height="4" fill="#64A0F1" />
        <circle cx="15" cy="95" r="8" fill="#C3F79F" />
        <rect x="15" y="93" width="12" height="4" fill="#64A0F1" />
        
        <circle cx="105" cy="25" r="8" fill="#C3F79F" />
        <rect x="93" y="23" width="12" height="4" fill="#64A0F1" />
        <circle cx="105" cy="60" r="8" fill="#C3F79F" />
        <rect x="93" y="58" width="12" height="4" fill="#64A0F1" />
        <circle cx="105" cy="95" r="8" fill="#C3F79F" />
        <rect x="93" y="93" width="12" height="4" fill="#64A0F1" />

        {/* Fretboard Truss Rod Logo */}
        <text x="45" y="65" fill="#ECB0EB" fontSize="16" fontWeight="bold">GROVE</text>
      </g>

      {/* C. 6-String Suspension Footbridge Across Stream (Y ~ 3540) */}
      <g id="gg_stringBridge" transform="translate(360, 3530)">
        <path d="M 0,30 Q 55,0 110,30" stroke="#ECB0EB" strokeWidth="5" fill="none" />
        <path d="M 0,55 Q 55,25 110,55" stroke="#987FD5" strokeWidth="6" fill="none" />
        {/* 6 Silver Guitar Strings Spanning the Chasm */}
        <line x1="5" y1="36" x2="105" y2="36" stroke="#ffffff" strokeWidth="1.5" />
        <line x1="5" y1="40" x2="105" y2="40" stroke="#ffffff" strokeWidth="1.5" />
        <line x1="5" y1="44" x2="105" y2="44" stroke="#ffffff" strokeWidth="1.5" />
        <line x1="5" y1="48" x2="105" y2="48" stroke="#ffffff" strokeWidth="1.5" />
        <line x1="5" y1="52" x2="105" y2="52" stroke="#ffffff" strokeWidth="1.5" />
      </g>

      {/* D. Giant Guitar Fretboard Canopy Tree (Y ~ 2700) */}
      <g id="gg_fretboardTree" transform="translate(380, 2600)">
        {/* Fretboard Trunk */}
        <rect x="40" y="40" width="45" height="150" fill="#2371BA" rx="4" />
        {/* Silver Fret Wires */}
        <line x1="40" y1="60" x2="85" y2="60" stroke="#ffffff" strokeWidth="2.5" />
        <line x1="40" y1="90" x2="85" y2="90" stroke="#ffffff" strokeWidth="2.5" />
        <line x1="40" y1="120" x2="85" y2="120" stroke="#ffffff" strokeWidth="2.5" />
        <line x1="40" y1="150" x2="85" y2="150" stroke="#ffffff" strokeWidth="2.5" />
        {/* Pearl Position Inlay Dot at Fret 5 */}
        <circle cx="62" cy="105" r="4" fill="#ECB0EB" />
        {/* Lush Lime & Lavender Canopy Cloud */}
        <ellipse cx="62" cy="30" rx="65" ry="38" fill="#C3F79F" opacity="0.9" />
        <ellipse cx="35" cy="20" rx="45" ry="30" fill="#ECB0EB" opacity="0.8" />
        <ellipse cx="90" cy="25" rx="45" ry="30" fill="#987FD5" opacity="0.8" />
      </g>

      {/* E. Chord Canopy Lodge (Y ~ 1900) */}
      <g id="gg_chordLodge" transform="translate(420, 1870)">
        <polygon points="50,0 0,60 100,60" fill="#64A0F1" />
        <rect x="15" y="60" width="70" height="45" fill="#2371BA" rx="4" />
        <circle cx="50" cy="80" r="14" fill="#C3F79F" />
        <text x="44" y="85" fill="#144675" fontSize="14" fontWeight="bold">C</text>
      </g>

      {/* F. Concert Grove Stage at Summit (Y ~ 180) */}
      <g id="gg_concertStage" transform="translate(170, 90)">
        <circle cx="130" cy="40" r="110" fill="url(#gg_limeAura)" />
        {/* Wooden Fretboard Stage Deck */}
        <ellipse cx="130" cy="100" rx="120" ry="40" fill="#2371BA" stroke="#C3F79F" strokeWidth="4" />
        {/* Amplifier Stacks (Left and Right) */}
        <rect x="25" y="30" width="35" height="65" fill="#144675" rx="3" stroke="#64A0F1" strokeWidth="2" />
        <circle cx="42" cy="50" r="10" fill="#987FD5" />
        <circle cx="42" cy="75" r="10" fill="#987FD5" />
        
        <rect x="200" y="30" width="35" height="65" fill="#144675" rx="3" stroke="#64A0F1" strokeWidth="2" />
        <circle cx="217" cy="50" r="10" fill="#987FD5" />
        <circle cx="217" cy="75" r="10" fill="#987FD5" />

        {/* Glowing Headstock Stage Backdrop Arch */}
        <path d="M 60,70 Q 130,-30 200,70" stroke="#ECB0EB" strokeWidth="8" fill="none" />
        {/* Stage Spotlights */}
        <text x="110" y="25" fill="#C3F79F" fontSize="32" filter="url(#gg_limeGlow)">🎸</text>
        <text x="60" y="0" fill="#C3F79F" fontSize="20">✨</text>
        <text x="180" y="0" fill="#ECB0EB" fontSize="20">✨</text>
      </g>

      {/* 4. DOTTED FRETBOARD PATH CONNECTING NODES */}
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
        stroke="#ECB0EB"
        strokeWidth="5"
        strokeDasharray="8 12"
        strokeLinecap="round"
        opacity="0.85"
      />

      {/* 5. THE 24 STEPPING STONES (FRETBOARD PICK PLATFORMS) */}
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
            id={`gg-node-${num}`}
            className="cursor-pointer transition-transform duration-200 hover:scale-105 active:scale-95"
            onClick={() => onSelectLesson(lesson)}
          >
            {/* Special water/chasm aura */}
            {coord.isSpecial && (
              <ellipse
                cx={coord.x}
                cy={coord.y + 12}
                rx={rx + 16}
                ry={ry + 10}
                fill="none"
                stroke="#C3F79F"
                strokeWidth="2.5"
                strokeDasharray="6 8"
                opacity="0.7"
              />
            )}

            {/* Pulsing Aura if active */}
            {isCurrent && (
              <ellipse
                cx={coord.x}
                cy={coord.y}
                rx={rx + 22}
                ry={ry + 15}
                fill="url(#gg_limeAura)"
                className="animate-pulse"
              />
            )}

            {/* Drop Shadow */}
            <ellipse
              cx={coord.x}
              cy={coord.y + 12}
              rx={rx}
              ry={ry}
              fill="#144675"
              opacity={isLocked ? 0.3 : 0.6}
            />

            {/* 3D Rosewood Bevel Extrusion */}
            <path
              d={`
                M ${coord.x - rx},${coord.y}
                C ${coord.x - rx},${coord.y + ry} ${coord.x + rx},${coord.y + ry} ${coord.x + rx},${coord.y}
                L ${coord.x + rx},${coord.y + 10}
                C ${coord.x + rx},${coord.y + ry + 10} ${coord.x - rx},${coord.y + ry + 10} ${coord.x - rx},${coord.y + 10}
                Z
              `}
              fill={isLocked ? '#64748b' : isBoss ? '#987FD5' : '#2371BA'}
            />

            {/* Top Fretboard Stone Face */}
            <ellipse
              cx={coord.x}
              cy={coord.y}
              rx={rx}
              ry={ry}
              fill={isLocked ? '#cbd5e1' : isBoss ? '#ECB0EB' : 'url(#gg_fretboardStone)'}
              stroke={isCurrent ? '#C3F79F' : isBoss ? '#987FD5' : '#64A0F1'}
              strokeWidth={isCurrent ? 4 : isBoss ? 3.5 : 2}
              filter="url(#gg_dropShadow)"
            />

            {/* Subtle Horizontal Guitar Strings on Platform */}
            {!isLocked && (
              <g opacity="0.5">
                <line x1={coord.x - rx + 10} y1={coord.y - 6} x2={coord.x + rx - 10} y2={coord.y - 6} stroke="#2371BA" strokeWidth="1" />
                <line x1={coord.x - rx + 6} y1={coord.y} x2={coord.x + rx - 6} y2={coord.y} stroke="#2371BA" strokeWidth="1.2" />
                <line x1={coord.x - rx + 10} y1={coord.y + 6} x2={coord.x + rx - 10} y2={coord.y + 6} stroke="#2371BA" strokeWidth="1.5" />
              </g>
            )}

            {/* Guitar Pick Accent Emblem */}
            {!isLocked && (
              <polygon
                points={`${coord.x},${coord.y - 14} ${coord.x - 7},${coord.y - 5} ${coord.x + 7},${coord.y - 5}`}
                fill="#64A0F1"
                opacity="0.8"
              />
            )}

            {/* Number Text */}
            <text
              x={coord.x}
              y={coord.y + (isBoss ? 8 : 7)}
              textAnchor="middle"
              fill={isLocked ? '#64748b' : isBoss ? '#144675' : '#2371BA'}
              fontWeight="900"
              fontSize={isBoss ? 26 : 22}
              fontFamily="system-ui, sans-serif"
            >
              {num}
            </text>

            {/* Boss Crown Badge */}
            {isBoss && (
              <g transform={`translate(${coord.x - 14}, ${coord.y - 38})`}>
                <text fontSize="22" filter="url(#gg_limeGlow)">👑</text>
              </g>
            )}

            {/* Lock Icon */}
            {isLocked && !isBoss && (
              <g transform={`translate(${coord.x - 9}, ${coord.y - 32})`}>
                <rect x="2" y="7" width="14" height="11" rx="2" fill="#64A0F1" />
                <path d="M5,7 L5,4 C5,1.8 13,1.8 13,4 L13,7" fill="none" stroke="#2371BA" strokeWidth="2.5" />
              </g>
            )}

            {/* 3 Golden Stars on Completed */}
            {isCompleted && (
              <g id={`gg-stars-${num}`}>
                <g transform={`translate(${coord.x - 26}, ${coord.y - 25})`}>
                  <polygon
                    points="0,-7 2,-2 7,-2 3,1 5,6 0,3 -5,6 -3,1 -7,-2 -2,-2"
                    fill={stars >= 1 ? 'url(#gg_goldStar)' : '#cbd5e1'}
                    stroke={stars >= 1 ? '#d97706' : '#94a3b8'}
                    strokeWidth="0.8"
                    filter={stars >= 1 ? 'url(#gg_limeGlow)' : undefined}
                  />
                </g>
                <g transform={`translate(${coord.x}, ${coord.y - 35}) scale(1.2)`}>
                  <polygon
                    points="0,-7 2,-2 7,-2 3,1 5,6 0,3 -5,6 -3,1 -7,-2 -2,-2"
                    fill={stars >= 2 ? 'url(#gg_goldStar)' : '#cbd5e1'}
                    stroke={stars >= 2 ? '#d97706' : '#94a3b8'}
                    strokeWidth="0.8"
                    filter={stars >= 2 ? 'url(#gg_limeGlow)' : undefined}
                  />
                </g>
                <g transform={`translate(${coord.x + 26}, ${coord.y - 25})`}>
                  <polygon
                    points="0,-7 2,-2 7,-2 3,1 5,6 0,3 -5,6 -3,1 -7,-2 -2,-2"
                    fill={stars >= 3 ? 'url(#gg_goldStar)' : '#cbd5e1'}
                    stroke={stars >= 3 ? '#d97706' : '#94a3b8'}
                    strokeWidth="0.8"
                    filter={stars >= 3 ? 'url(#gg_limeGlow)' : undefined}
                  />
                </g>
              </g>
            )}

            {/* Vibe Mentor Standing Near Active Node */}
            {isCurrent && (
              <g id="gg-vibe-mentor" transform={`translate(${coord.x + 48}, ${coord.y - 62})`}>
                <rect x="-8" y="-34" width="76" height="24" rx="8" fill="#ffffff" filter="url(#gg_dropShadow)" />
                <polygon points="12,-10 18,-4 22,-10" fill="#ffffff" />
                <text x="30" y="-18" textAnchor="middle" fill="#0f172a" fontSize="10" fontWeight="bold" fontFamily="sans-serif">
                  Strum with me! 🎸
                </text>
                <image
                  href="/assets/characters/vibe-chibi-playing.png"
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
