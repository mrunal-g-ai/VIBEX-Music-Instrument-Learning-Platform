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
        {/* Gradients using Piano Kingdom Official Palette */}
        {/* Blue/Turquoise Stream: #6792E0 */}
        <linearGradient id="pk_streamGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6792E0" />
          <stop offset="50%" stopColor="#4377d6" />
          <stop offset="100%" stopColor="#2856ad" />
        </linearGradient>

        {/* Green Hills: #7EA758 */}
        <linearGradient id="pk_greenHill" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#96be6e" />
          <stop offset="50%" stopColor="#7EA758" />
          <stop offset="100%" stopColor="#5d823b" />
        </linearGradient>

        {/* Gold Star: #F9C30C */}
        <linearGradient id="pk_goldStar" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffea75" />
          <stop offset="40%" stopColor="#F9C30C" />
          <stop offset="100%" stopColor="#d49b00" />
        </linearGradient>

        {/* Coral/Pink Floral Gradient: #F68586 to #DE85B9 */}
        <linearGradient id="pk_coralPink" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F68586" />
          <stop offset="100%" stopColor="#DE85B9" />
        </linearGradient>

        {/* Purple Shadow / Wall: #886196 */}
        <linearGradient id="pk_purpleWall" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#9d74ad" />
          <stop offset="100%" stopColor="#886196" />
        </linearGradient>

        {/* 3D Piano Key Stone Top */}
        <linearGradient id="pk_stoneTop" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="60%" stopColor="#f8fafc" />
          <stop offset="100%" stopColor="#e2e8f0" />
        </linearGradient>

        {/* Radial Active Glow: #F9C30C */}
        <radialGradient id="pk_activeAura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(249, 195, 12, 0.7)" />
          <stop offset="70%" stopColor="rgba(249, 195, 12, 0.25)" />
          <stop offset="100%" stopColor="rgba(249, 195, 12, 0)" />
        </radialGradient>

        {/* Filters */}
        <filter id="pk_dropShadow" x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#3f5c29" floodOpacity="0.45" />
        </filter>
        <filter id="pk_starGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="#F9C30C" floodOpacity="0.8" />
        </filter>
      </defs>

      {/* 1. TERRAIN BASE & GREEN HILLS (#7EA758) */}
      <rect x="0" y="0" width="600" height="4200" fill="#5d823b" />

      {/* Layered Rolling Green Hills */}
      <path d="M0,4200 C160,4080 260,4140 380,4200 L0,4200 Z" fill="url(#pk_greenHill)" />
      <path d="M0,3800 C200,3730 300,3920 420,3740 C500,3630 360,3480 210,3510 C80,3520 0,3610 0,3800 Z" fill="#7EA758" />
      <path d="M600,4200 C510,3980 440,3870 540,3720 C600,3660 600,4200 600,4200 Z" fill="url(#pk_greenHill)" />
      <path d="M0,3000 C150,2920 280,3050 420,2960 C520,2880 600,2950 600,3050 L600,3400 L0,3400 Z" fill="#7EA758" opacity="0.6" />
      <path d="M0,1800 C180,1720 320,1860 480,1750 C550,1700 600,1750 600,1820 L600,2200 L0,2200 Z" fill="url(#pk_greenHill)" opacity="0.8" />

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

      {/* G. Grand Piano Castle at Summit (Y ~ 180) */}
      <g id="pk_castle" transform="translate(200, 100)">
        <circle cx="100" cy="30" r="100" fill="url(#pk_activeAura)" />
        <polygon points="100,-40 40,40 160,40" fill="#F9C30C" />
        <circle cx="100" cy="-45" r="8" fill="url(#pk_goldStar)" filter="url(#pk_starGlow)" />
        <rect x="50" y="40" width="100" height="60" fill="#886196" stroke="#ffffff" strokeWidth="2" />
        {/* Grand Piano Wings */}
        <path d="M10,60 Q40,10 70,40 L50,70 Z" fill="#6792E0" />
        <path d="M190,60 Q160,10 130,40 L150,70 Z" fill="#6792E0" />
        {/* Golden Grand Gate */}
        <path d="M85,70 C85,60 115,60 115,70 L115,100 L85,100 Z" fill="#F9C30C" />
        <text x="30" y="-10" fill="#F9C30C" fontSize="22" filter="url(#pk_starGlow)">✨</text>
        <text x="160" y="-15" fill="#F9C30C" fontSize="24" filter="url(#pk_starGlow)">✨</text>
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
        stroke="#F9C30C"
        strokeWidth="5"
        strokeDasharray="8 12"
        strokeLinecap="round"
        opacity="0.85"
      />

      {/* 5. THE 24 STEPPING STONES (PIANO KEY PLATFORMS) */}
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
            id={`pk-node-${num}`}
            className="cursor-pointer transition-transform duration-200 hover:scale-105 active:scale-95"
            onClick={() => onSelectLesson(lesson)}
          >
            {/* Water Ripple if node is near/in water */}
            {coord.isSpecial && (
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

            {/* Pulsing Aura if active */}
            {isCurrent && (
              <ellipse
                cx={coord.x}
                cy={coord.y}
                rx={rx + 22}
                ry={ry + 15}
                fill="url(#pk_activeAura)"
                className="animate-pulse"
              />
            )}

            {/* Drop Shadow */}
            <ellipse
              cx={coord.x}
              cy={coord.y + 12}
              rx={rx}
              ry={ry}
              fill="#3f5c29"
              opacity={isLocked ? 0.3 : 0.55}
            />

            {/* 3D Beveled Stone Extrusion */}
            <path
              d={`
                M ${coord.x - rx},${coord.y}
                C ${coord.x - rx},${coord.y + ry} ${coord.x + rx},${coord.y + ry} ${coord.x + rx},${coord.y}
                L ${coord.x + rx},${coord.y + 10}
                C ${coord.x + rx},${coord.y + ry + 10} ${coord.x - rx},${coord.y + ry + 10} ${coord.x - rx},${coord.y + 10}
                Z
              `}
              fill={isLocked ? '#94a3b8' : isBoss ? '#d49b00' : '#cbd5e1'}
            />

            {/* Top Piano Key Stone Face */}
            <ellipse
              cx={coord.x}
              cy={coord.y}
              rx={rx}
              ry={ry}
              fill={isLocked ? '#e2e8f0' : isBoss ? '#fef3c7' : 'url(#pk_stoneTop)'}
              stroke={isCurrent ? '#F9C30C' : isBoss ? '#d49b00' : '#cbd5e1'}
              strokeWidth={isCurrent ? 4 : isBoss ? 3.5 : 2}
              filter="url(#pk_dropShadow)"
            />

            {/* Piano Key Notches (Stylized Black Key inlays on top of stone) */}
            {!isLocked && (
              <g opacity="0.6">
                <rect x={coord.x - 22} y={coord.y - ry + 4} width="5" height="10" rx="1.5" fill="#886196" />
                <rect x={coord.x - 12} y={coord.y - ry + 4} width="5" height="10" rx="1.5" fill="#886196" />
                <rect x={coord.x + 8} y={coord.y - ry + 4} width="5" height="10" rx="1.5" fill="#886196" />
                <rect x={coord.x + 18} y={coord.y - ry + 4} width="5" height="10" rx="1.5" fill="#886196" />
              </g>
            )}

            {/* Number Text */}
            <text
              x={coord.x}
              y={coord.y + (isBoss ? 8 : 7)}
              textAnchor="middle"
              fill={isLocked ? '#64748b' : isBoss ? '#b45309' : '#b45309'}
              fontWeight="900"
              fontSize={isBoss ? 26 : 22}
              fontFamily="system-ui, sans-serif"
            >
              {num}
            </text>

            {/* Boss Crown Badge */}
            {isBoss && (
              <g transform={`translate(${coord.x - 14}, ${coord.y - 38})`}>
                <text fontSize="22" filter="url(#pk_starGlow)">👑</text>
              </g>
            )}

            {/* Lock Icon */}
            {isLocked && !isBoss && (
              <g transform={`translate(${coord.x - 9}, ${coord.y - 32})`}>
                <rect x="2" y="7" width="14" height="11" rx="2" fill="#F9C30C" />
                <path d="M5,7 L5,4 C5,1.8 13,1.8 13,4 L13,7" fill="none" stroke="#d49b00" strokeWidth="2.5" />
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
