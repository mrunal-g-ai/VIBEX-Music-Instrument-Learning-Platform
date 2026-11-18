/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MusicalKingdomConfig, KingdomLesson } from '../../../types/kingdomAdventure';
import { UnifiedKingdomProgressService } from '../../../services/unifiedKingdomProgressService';

interface PianoKingdomSvgProps {
  kingdom: MusicalKingdomConfig;
  activeLessonNum: number;
  progressService: UnifiedKingdomProgressService;
  onSelectLesson: (lesson: KingdomLesson) => void;
}

export const PianoKingdomSvg: React.FC<PianoKingdomSvgProps> = ({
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
        {/* Magical Pastel Pink/Purple Sky Gradient */}
        <linearGradient id="pk_skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#E8B4E8" />
          <stop offset="35%" stopColor="#C490D1" />
          <stop offset="75%" stopColor="#7B5FB8" />
          <stop offset="100%" stopColor="#594EAD" />
        </linearGradient>

        {/* Blue Lagoon Stream: #5A9AD6 */}
        <linearGradient id="pk_streamGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8BC2F2" />
          <stop offset="50%" stopColor="#5A9AD6" />
          <stop offset="100%" stopColor="#3E7AB3" />
        </linearGradient>

        {/* Spring Green Hills: #78C681 */}
        <linearGradient id="pk_greenHill" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#94D89B" />
          <stop offset="55%" stopColor="#78C681" />
          <stop offset="100%" stopColor="#549E5D" />
        </linearGradient>

        {/* Dandelion Gold Star / Completed Node: #FFC653 -> #F6D781 */}
        <linearGradient id="pk_goldStar" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFC653" />
          <stop offset="100%" stopColor="#F6D781" />
        </linearGradient>

        {/* Dusty Red -> Dreamcicle Available Node: #F4607B -> #F99E85 */}
        <linearGradient id="pk_coralPink" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F4607B" />
          <stop offset="100%" stopColor="#F99E85" />
        </linearGradient>

        {/* Plum Purple Shadow / Wall: #594EAD */}
        <linearGradient id="pk_purpleWall" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#7B5FB8" />
          <stop offset="100%" stopColor="#594EAD" />
        </linearGradient>

        {/* Pastel Pink Castle Wall */}
        <linearGradient id="pk_stoneTop" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFD4E8" />
          <stop offset="60%" stopColor="#F8A8C8" />
          <stop offset="100%" stopColor="#DE85B9" />
        </linearGradient>

        {/* Radial Active Glow: #F4607B */}
        <radialGradient id="pk_activeAura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(244, 96, 123, 0.72)" />
          <stop offset="65%" stopColor="rgba(249, 158, 133, 0.3)" />
          <stop offset="100%" stopColor="rgba(244, 96, 123, 0)" />
        </radialGradient>

        {/* Filters */}
        <filter id="pk_dropShadow" x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#2D2654" floodOpacity="0.4" />
        </filter>
        <filter id="pk_starGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="#FFC653" floodOpacity="0.85" />
        </filter>
      </defs>

      {/* 1. MAGICAL PURPLE/PINK SKY BACKDROP & ROLLING GREEN HILLS */}
      <rect x="0" y="0" width="600" height="4200" fill="url(#pk_skyGrad)" />

      {/* Layered Rolling Spring Green Hills */}
      <path d="M0,4200 C160,4080 260,4140 380,4200 L0,4200 Z" fill="url(#pk_greenHill)" opacity="0.85" />
      <path d="M0,3800 C200,3730 300,3920 420,3740 C500,3630 360,3480 210,3510 C80,3520 0,3610 0,3800 Z" fill="url(#pk_greenHill)" opacity="0.72" />
      <path d="M600,4200 C510,3980 440,3870 540,3720 C600,3660 600,4200 600,4200 Z" fill="url(#pk_greenHill)" opacity="0.82" />
      <path d="M0,3000 C150,2920 280,3050 420,2960 C520,2880 600,2950 600,3050 L600,3400 L0,3400 Z" fill="url(#pk_greenHill)" opacity="0.6" />
      <path d="M0,1800 C180,1720 320,1860 480,1750 C550,1700 600,1750 600,1820 L600,2200 L0,2200 Z" fill="url(#pk_greenHill)" opacity="0.65" />
      <path d="M0,620 C160,540 340,660 520,560 C560,535 600,555 600,590 L600,1120 L0,1120 Z" fill="url(#pk_greenHill)" opacity="0.58" />

      {/* 2. THE WINDING BLUE STREAM (#6792E0) */}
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
        fill="url(#pk_streamGrad)"
      />

      {/* Stream White Foam Lines */}
      <path
        d="M 570,4200 C 475,4100 345,4050 345,3900 C 345,3750 495,3650 475,3500 C 455,3350 295,3350 235,3250 C 175,3150 155,2950 245,2850 C 335,2750 415,2700 415,2550"
        fill="none"
        stroke="rgba(255,255,255,0.7)"
        strokeWidth="3.5"
        strokeDasharray="14 18"
        strokeLinecap="round"
      />
      <path
        d="M 425,3900 C 425,4050 555,4100 595,4200"
        fill="none"
        stroke="rgba(255,255,255,0.7)"
        strokeWidth="3.5"
        strokeDasharray="12 14"
        strokeLinecap="round"
      />

      {/* Water Ripples */}
      <ellipse cx="480" cy="4020" rx="36" ry="10" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2" />
      <ellipse cx="380" cy="3840" rx="28" ry="7" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2" />
      <ellipse cx="280" cy="3280" rx="35" ry="9" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2" />
      <ellipse cx="220" cy="3050" rx="32" ry="8" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2" />

      {/* 3. PIANO KINGDOM LANDMARKS & ILLUSTRATIONS */}
      {/* A. Red/Coral Petal Pagoda Piano Cottage (Y ~ 3880) */}
      <g id="pk_petalCottage">
        {/* Cottage Base with Piano Keys on Porch */}
        <ellipse cx="140" cy="3920" rx="48" ry="24" fill="#F68586" opacity="0.4" />
        <rect x="92" y="3860" width="96" height="60" fill="#fef9c3" />
        <ellipse cx="140" cy="3860" rx="48" ry="18" fill="#F9C30C" opacity="0.3" />
        
        {/* Porch Steps Styled Like Piano Keys */}
        <g transform="translate(130, 3910)">
          <rect x="0" y="0" width="8" height="24" fill="#ffffff" stroke="#886196" strokeWidth="1" />
          <rect x="8" y="0" width="8" height="24" fill="#ffffff" stroke="#886196" strokeWidth="1" />
          <rect x="16" y="0" width="8" height="24" fill="#ffffff" stroke="#886196" strokeWidth="1" />
          <rect x="24" y="0" width="8" height="24" fill="#ffffff" stroke="#886196" strokeWidth="1" />
          <rect x="5" y="0" width="5" height="14" fill="#886196" />
          <rect x="13" y="0" width="5" height="14" fill="#886196" />
        </g>

        {/* Coral/Pink Petal Roof (#F68586 & #DE85B9) */}
        <path
          d="M80,3865 C95,3880 120,3880 135,3865 C150,3880 175,3880 190,3865 C205,3880 215,3860 200,3835 C175,3800 105,3800 80,3835 C65,3860 75,3880 80,3865 Z"
          fill="#DE85B9"
        />
        <path
          d="M95,3835 C110,3848 130,3848 140,3835 C150,3848 170,3848 185,3835 C195,3810 170,3780 140,3770 C110,3780 85,3810 95,3835 Z"
          fill="#F68586"
        />
        <circle cx="140" cy="3745" r="9" fill="url(#pk_goldStar)" filter="url(#pk_starGlow)" />
        {/* Floating musical notes */}
        <text x="75" y="3800" fill="#F9C30C" fontSize="18" fontWeight="bold">♪</text>
        <text x="195" y="3790" fill="#DE85B9" fontSize="20" fontWeight="bold">♫</text>
      </g>

      {/* B. Cute River Alligator in Stream (Y ~ 4080) */}
      <g id="pk_alligator" transform="translate(470, 4070)">
        <ellipse cx="40" cy="30" rx="55" ry="16" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="2.5" />
        <ellipse cx="38" cy="22" rx="42" ry="18" fill="#7EA758" />
        <ellipse cx="38" cy="18" rx="36" ry="13" fill="#96be6e" />
        <circle cx="68" cy="20" r="2.5" fill="#3f5c29" />
        <circle cx="68" cy="26" r="2.5" fill="#3f5c29" />
        <circle cx="22" cy="8" r="11" fill="#ffffff" stroke="#7EA758" strokeWidth="2" />
        <circle cx="24" cy="8" r="6" fill="#0f172a" />
        <circle cx="44" cy="6" r="11" fill="#ffffff" stroke="#7EA758" strokeWidth="2" />
        <circle cx="46" cy="6" r="6" fill="#0f172a" />
      </g>

      {/* C. Fairy Leaf-Roof Cottage (#886196 & #DE85B9, Y ~ 3430) */}
      <g id="pk_fairyCottage" transform="translate(420, 3350)">
        <ellipse cx="60" cy="110" rx="46" ry="24" fill="#F9C30C" opacity="0.3" />
        <rect x="14" y="50" width="92" height="60" fill="#fef9c3" rx="10" />
        <ellipse cx="60" cy="25" rx="52" ry="34" fill="#886196" />
        <ellipse cx="60" cy="20" rx="42" ry="26" fill="#DE85B9" />
        {/* Curving green leaf tendril */}
        <path d="M60,-5 C45,-35 65,-55 80,-40 C95,-25 75,0 60,-5 Z" fill="#7EA758" />
        <path d="M10,50 Q30,62 50,50 Q70,62 90,50 Q110,62 120,50" stroke="#F68586" strokeWidth="4" fill="none" />
        {/* Colorful flowers */}
        <circle cx="10" cy="100" r="6" fill="#F68586" />
        <circle cx="115" cy="105" r="7" fill="#F9C30C" />
      </g>

      {/* D. Cute Purple Wizard Hat Ghost (Y ~ 3260) */}
      <g id="pk_wizardGhost" transform="translate(65, 3230)">
        <path d="M20,35 C10,35 10,18 20,18 C30,18 30,35 20,35 Z" fill="#f1f5f9" />
        <circle cx="16" cy="24" r="1.5" fill="#0f172a" />
        <circle cx="24" cy="24" r="1.5" fill="#0f172a" />
        <circle cx="13" cy="26" r="2" fill="#F68586" opacity="0.7" />
        <circle cx="27" cy="26" r="2" fill="#F68586" opacity="0.7" />
        <polygon points="20,2 10,18 30,18" fill="#886196" />
        <rect x="8" y="16" width="24" height="3" rx="1" fill="#F9C30C" />
      </g>

      {/* E. Ancient Tree with Giant Blooming Lotus (Y ~ 2720) */}
      <g id="pk_ancientTree" transform="translate(370, 2600)">
        <path d="M 0,180 C 20,60 10,0 80,-80 L 150,-60 C 100,50 120,100 100,180 Z" fill="#886196" opacity="0.8" />
        <ellipse cx="70" cy="50" rx="12" ry="16" fill="#F9C30C" filter="url(#pk_starGlow)" />
        {/* Giant Lotus Petals */}
        <g transform="translate(0, 90)">
          <ellipse cx="25" cy="20" rx="18" ry="32" fill="#DE85B9" transform="rotate(-30 25 20)" />
          <ellipse cx="45" cy="20" rx="18" ry="32" fill="#DE85B9" transform="rotate(30 45 20)" />
          <ellipse cx="35" cy="15" rx="16" ry="28" fill="#F68586" />
          <circle cx="35" cy="22" r="6" fill="#F9C30C" />
        </g>
      </g>

      {/* F. Melody Mountain Crystal Treble Clef Peak (Y ~ 2240) */}
      <g id="pk_melodyPeak" transform="translate(80, 2220)">
        <polygon points="120,0 50,140 190,140" fill="#6792E0" opacity="0.7" />
        <polygon points="120,0 90,45 150,45" fill="#ffffff" />
        <text x="95" y="90" fill="#F9C30C" fontSize="38" fontWeight="bold" filter="url(#pk_starGlow)">𝄞</text>
      </g>

      {/* G. Pink Cherry Blossom Castle at Summit (Y ~ 180) */}
      <g id="pk_castle" transform="translate(200, 100)">
        <circle cx="100" cy="30" r="118" fill="url(#pk_activeAura)" opacity="0.55" />
        {/* Side Towers */}
        <rect x="20" y="38" width="32" height="72" rx="4" fill="url(#pk_stoneTop)" />
        <polygon points="15,40 36,-4 57,40" fill="#F4607B" />
        <rect x="148" y="38" width="32" height="72" rx="4" fill="url(#pk_stoneTop)" />
        <polygon points="143,40 164,-4 185,40" fill="#F4607B" />
        {/* Main Central Keep */}
        <rect x="52" y="20" width="96" height="90" rx="6" fill="url(#pk_stoneTop)" stroke="#FFFFFF" strokeWidth="2" />
        <polygon points="44,22 100,-52 156,22" fill="#F4607B" />
        <circle cx="100" cy="-56" r="8" fill="url(#pk_goldStar)" filter="url(#pk_starGlow)" />
        {/* Golden Grand Gate */}
        <path d="M84,74 C84,60 116,60 116,74 L116,110 L84,110 Z" fill="url(#pk_goldStar)" />
        <text x="26" y="-12" fill="#F6D781" fontSize="22" filter="url(#pk_starGlow)">✨</text>
        <text x="160" y="-16" fill="#F6D781" fontSize="24" filter="url(#pk_starGlow)">✨</text>
      </g>

      {/* 4. DOTTED GOLDEN JOURNEY TRAIL */}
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
        stroke="url(#pk_goldStar)"
        strokeWidth="8"
        strokeDasharray="10 12"
        strokeLinecap="round"
        opacity="0.9"
      />

      {/* 5. THE 24 CIRCULAR 3D LESSON NODES */}
      {lessons.map((lesson) => {
        const num = lesson.lessonNumber;
        const coord = nodeCoordinates[num];
        if (!coord) return null;

        const status = progressService.getLessonStatus(kingdom.instrument, lesson.id);
        const stars = progressService.getLessonStars(lesson.id);
        const isCompleted = status === 'completed';
        const isCurrent = num === activeLessonNum;
        const isAvailable = status === 'unlocked' || status === 'in_progress';
        const isLocked = status === 'locked';
        const isBoss = lesson.isBoss;

        const radius = isBoss ? 40 : 36;

        return (
          <g
            key={lesson.id}
            id={`pk-node-${num}`}
            className="cursor-pointer transition-transform duration-200 hover:scale-105 active:scale-95"
            onClick={() => onSelectLesson(lesson)}
          >
            {/* Pulsing Aura if active/available */}
            {(isCurrent || isAvailable) && (
              <circle
                cx={coord.x}
                cy={coord.y}
                r={radius + 14}
                fill="url(#pk_activeAura)"
                className="animate-pulse"
              />
            )}

            {/* 3D Drop Shadow */}
            <circle
              cx={coord.x}
              cy={coord.y + 6}
              r={radius}
              fill="#2D2654"
              opacity={isLocked ? 0.28 : 0.4}
            />

            {/* Main Circular 3D Node */}
            <circle
              cx={coord.x}
              cy={coord.y}
              r={radius}
              fill={
                isCompleted
                  ? 'url(#pk_goldStar)'
                  : isAvailable
                  ? 'url(#pk_coralPink)'
                  : 'rgba(255,255,255,0.2)'
              }
              stroke={isLocked ? 'rgba(255,255,255,0.35)' : '#FFFFFF'}
              strokeWidth={3.5}
              filter={isLocked ? undefined : 'url(#pk_dropShadow)'}
            />

            {/* Number Text or Lock Icon */}
            {!isLocked ? (
              <text
                x={coord.x}
                y={coord.y + 8}
                textAnchor="middle"
                fill={isCompleted ? '#593700' : '#FFFFFF'}
                fontWeight="900"
                fontSize={isBoss ? 25 : 22}
                fontFamily="system-ui, sans-serif"
              >
                {num}
              </text>
            ) : (
              <g transform={`translate(${coord.x - 9}, ${coord.y - 10})`}>
                <rect x="2" y="8" width="14" height="11" rx="2.5" fill="rgba(255,255,255,0.75)" />
                <path
                  d="M5,8 L5,5 C5,2.2 13,2.2 13,5 L13,8"
                  fill="none"
                  stroke="rgba(255,255,255,0.75)"
                  strokeWidth="2.5"
                />
              </g>
            )}

            {/* Boss Crown Badge */}
            {isBoss && (
              <g transform={`translate(${coord.x - 13}, ${coord.y - 46})`}>
                <text fontSize="22" filter="url(#pk_starGlow)">👑</text>
              </g>
            )}

            {/* 3 Golden Stars on Completed */}
            {isCompleted && (
              <g id={`pk-stars-${num}`}>
                <g transform={`translate(${coord.x - 26}, ${coord.y - 25})`}>
                  <polygon
                    points="0,-7 2,-2 7,-2 3,1 5,6 0,3 -5,6 -3,1 -7,-2 -2,-2"
                    fill={stars >= 1 ? 'url(#pk_goldStar)' : '#cbd5e1'}
                    stroke={stars >= 1 ? '#d49b00' : '#94a3b8'}
                    strokeWidth="0.8"
                    filter={stars >= 1 ? 'url(#pk_starGlow)' : undefined}
                  />
                </g>
                <g transform={`translate(${coord.x}, ${coord.y - 35}) scale(1.2)`}>
                  <polygon
                    points="0,-7 2,-2 7,-2 3,1 5,6 0,3 -5,6 -3,1 -7,-2 -2,-2"
                    fill={stars >= 2 ? 'url(#pk_goldStar)' : '#cbd5e1'}
                    stroke={stars >= 2 ? '#d49b00' : '#94a3b8'}
                    strokeWidth="0.8"
                    filter={stars >= 2 ? 'url(#pk_starGlow)' : undefined}
                  />
                </g>
                <g transform={`translate(${coord.x + 26}, ${coord.y - 25})`}>
                  <polygon
                    points="0,-7 2,-2 7,-2 3,1 5,6 0,3 -5,6 -3,1 -7,-2 -2,-2"
                    fill={stars >= 3 ? 'url(#pk_goldStar)' : '#cbd5e1'}
                    stroke={stars >= 3 ? '#d49b00' : '#94a3b8'}
                    strokeWidth="0.8"
                    filter={stars >= 3 ? 'url(#pk_starGlow)' : undefined}
                  />
                </g>
              </g>
            )}

            {/* Vibe Mentor Standing Near Active Node */}
            {isCurrent && (
              <g id="pk-vibe-mentor" transform={`translate(${coord.x + 48}, ${coord.y - 62})`}>
                <rect x="-8" y="-34" width="76" height="24" rx="8" fill="#ffffff" filter="url(#pk_dropShadow)" />
                <polygon points="12,-10 18,-4 22,-10" fill="#ffffff" />
                <text x="30" y="-18" textAnchor="middle" fill="#0f172a" fontSize="10" fontWeight="bold" fontFamily="sans-serif">
                  Let's play! ♫
                </text>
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
  );
};
