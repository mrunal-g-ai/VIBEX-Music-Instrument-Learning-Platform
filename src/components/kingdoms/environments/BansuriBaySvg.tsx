/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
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

export const BansuriBaySvg: React.FC<BansuriBaySvgProps> = ({
  kingdom,
  activeLessonNum,
  progressService,
  onSelectLesson,
}) => {
  const { palette, lessons, nodeCoordinates } = kingdom;

  // Swara sequence mapping for nodes
  const SWARAS = ['सा', 'रे', 'ग', 'म', 'प', 'ध', 'नि'];

  return (
    <svg
      viewBox="0 0 600 4200"
      className="w-full h-auto block select-none pointer-events-auto"
      style={{ maxWidth: '600px' }}
    >
      <defs>
        {/* Gradients using Bansuri Bay Official Palette */}
        {/* Warm Peach & Wheat Sacred River: #E7AE75 & #F6DFB3 */}
        <linearGradient id="bb_riverGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F6DFB3" />
          <stop offset="50%" stopColor="#E7AE75" />
          <stop offset="100%" stopColor="#c78c54" />
        </linearGradient>

        {/* Terracotta / Brown Ground: #83513E */}
        <linearGradient id="bb_earthGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#a36b55" />
          <stop offset="50%" stopColor="#83513E" />
          <stop offset="100%" stopColor="#543022" />
        </linearGradient>

        {/* Salmon Pink Lotus: #F28AA1 & Misty Rose: #FAD6D3 */}
        <linearGradient id="bb_lotusGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FAD6D3" />
          <stop offset="60%" stopColor="#F28AA1" />
          <stop offset="100%" stopColor="#c7546e" />
        </linearGradient>

        {/* Bamboo Wood Platform Disc */}
        <linearGradient id="bb_bambooDisc" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="40%" stopColor="#F6DFB3" />
          <stop offset="100%" stopColor="#E7AE75" />
        </linearGradient>

        {/* Golden Star for Achievements */}
        <linearGradient id="bb_goldStar" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fff2be" />
          <stop offset="40%" stopColor="#facc15" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>

        {/* Radial Sunset Aura: #F28AA1 & #E7AE75 */}
        <radialGradient id="bb_sunsetAura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(242, 138, 161, 0.85)" />
          <stop offset="60%" stopColor="rgba(231, 174, 117, 0.35)" />
          <stop offset="100%" stopColor="rgba(131, 81, 62, 0)" />
        </radialGradient>

        {/* Filters */}
        <filter id="bb_dropShadow" x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#543022" floodOpacity="0.55" />
        </filter>
        <filter id="bb_goldGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="#E7AE75" floodOpacity="0.8" />
        </filter>
      </defs>

      {/* 1. TERRAIN BASE: WARM TERRACOTTA & WHEAT LANDSCAPE (#83513E) */}
      <rect x="0" y="0" width="600" height="4200" fill="#543022" />

      {/* Warm Peach & Terracotta Terraces (#E7AE75 & #83513E) */}
      <path d="M0,4200 C150,4090 280,4150 400,4200 L0,4200 Z" fill="url(#bb_earthGrad)" />
      <path d="M0,3800 C200,3730 320,3920 440,3740 C520,3630 380,3480 230,3510 C100,3520 0,3610 0,3800 Z" fill="#83513E" />
      <path d="M600,4200 C520,3980 450,3870 550,3720 C600,3660 600,4200 600,4200 Z" fill="url(#bb_earthGrad)" />
      <path d="M0,3000 C150,2920 280,3050 420,2960 C520,2880 600,2950 600,3050 L600,3400 L0,3400 Z" fill="#E7AE75" opacity="0.3" />
      <path d="M0,1800 C180,1720 320,1860 480,1750 C550,1700 600,1750 600,1820 L600,2200 L0,2200 Z" fill="#83513E" opacity="0.7" />

      {/* Bamboo Stalk Groves (Left and Right Margins) */}
      <g id="bb_bambooGrove1" transform="translate(35, 3950)">
        <line x1="10" y1="0" x2="10" y2="90" stroke="#E7AE75" strokeWidth="4" />
        <line x1="22" y1="10" x2="22" y2="100" stroke="#F6DFB3" strokeWidth="3" />
        <line x1="34" y1="5" x2="34" y2="95" stroke="#E7AE75" strokeWidth="3.5" />
        {/* Bamboo node rings */}
        <line x1="8" y1="30" x2="12" y2="30" stroke="#83513E" strokeWidth="2" />
        <line x1="8" y1="60" x2="12" y2="60" stroke="#83513E" strokeWidth="2" />
      </g>
      <g id="bb_bambooGrove2" transform="translate(525, 3620)">
        <line x1="10" y1="0" x2="10" y2="90" stroke="#E7AE75" strokeWidth="4" />
        <line x1="22" y1="10" x2="22" y2="100" stroke="#F6DFB3" strokeWidth="3" />
        <line x1="34" y1="5" x2="34" y2="95" stroke="#E7AE75" strokeWidth="3.5" />
      </g>

      {/* 2. SACRED WHEAT & PEACH RIVERSIDE (#E7AE75 & #F6DFB3) */}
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
        fill="url(#bb_riverGrad)"
      />

      {/* River Ripples in Salmon Pink & Wheat */}
      <path
        d="M 570,4200 C 475,4100 345,4050 345,3900 C 345,3750 495,3650 475,3500 C 455,3350 295,3350 235,3250"
        fill="none"
        stroke="#FAD6D3"
        strokeWidth="3.5"
        strokeDasharray="14 18"
        strokeLinecap="round"
        opacity="0.85"
      />
      <ellipse cx="480" cy="4020" rx="36" ry="10" fill="none" stroke="rgba(242, 138, 161, 0.5)" strokeWidth="2" />
      <ellipse cx="280" cy="3280" rx="35" ry="9" fill="none" stroke="rgba(242, 138, 161, 0.5)" strokeWidth="2" />

      {/* 3. BANSURI BAY DISTINCTIVE LANDMARKS & ILLUSTRATIONS */}
      {/* A. Traditional Indian Riverside Cottage with Terracotta Roof (Y ~ 3880) */}
      <g id="bb_terracottaCottage" transform="translate(70, 3840)">
        {/* Sloping Terracotta Clay Roof */}
        <polygon points="65,0 15,45 115,45" fill="#83513E" stroke="#E7AE75" strokeWidth="2" />
        {/* Warm Clay Walls */}
        <rect x="25" y="45" width="80" height="50" rx="4" fill="#F6DFB3" />
        {/* Wooden Veranda Posts */}
        <rect x="30" y="45" width="4" height="50" fill="#83513E" />
        <rect x="96" y="45" width="4" height="50" fill="#83513E" />
        <rect x="55" y="55" width="20" height="40" rx="3" fill="#83513E" />
        {/* Floating Pink Lotus Blossoms */}
        <circle cx="15" cy="110" r="8" fill="#F28AA1" />
        <circle cx="15" cy="110" r="3" fill="#F6DFB3" />
        <circle cx="115" cy="105" r="9" fill="#F28AA1" />
        <circle cx="115" cy="105" r="3" fill="#F6DFB3" />
      </g>

      {/* B. Bamboo Flute Footbridge Across River (Y ~ 3540) */}
      <g id="bb_fluteBridge" transform="translate(360, 3530)">
        {/* Bamboo Cylinder Footbridge */}
        <path d="M 0,35 Q 55,10 110,35" stroke="#E7AE75" strokeWidth="8" fill="none" />
        <path d="M 0,55 Q 55,30 110,55" stroke="#83513E" strokeWidth="6" fill="none" />
        {/* Carved Flute Holes on Bridge */}
        <circle cx="30" cy="30" r="3.5" fill="#83513E" />
        <circle cx="48" cy="27" r="3.5" fill="#83513E" />
        <circle cx="66" cy="27" r="3.5" fill="#83513E" />
        <circle cx="84" cy="30" r="3.5" fill="#83513E" />
      </g>

      {/* C. Swara Shrine & Giant Lotus Pond (Y ~ 2720) */}
      <g id="bb_swaraShrine" transform="translate(380, 2620)">
        {/* Indian Stone Chhatri Pavilion */}
        <polygon points="50,0 20,40 80,40" fill="#E7AE75" />
        <rect x="30" y="40" width="5" height="45" fill="#83513E" />
        <rect x="65" y="40" width="5" height="45" fill="#83513E" />
        {/* Giant Lotus Blossoms Floating on Water */}
        <ellipse cx="50" cy="110" rx="35" ry="18" fill="#F28AA1" opacity="0.9" />
        <circle cx="50" cy="108" r="8" fill="#F6DFB3" />
        {/* Musical Swara Symbol floating */}
        <text x="42" y="30" fill="#83513E" fontSize="16" fontWeight="bold">सा</text>
      </g>

      {/* D. Sacred Bamboo Flute Landmark with Peacock Motif (Y ~ 1900) */}
      <g id="bb_bansuriLandmark" transform="translate(420, 1870)">
        {/* Diagonal Bamboo Bansuri */}
        <line x1="20" y1="80" x2="85" y2="10" stroke="#E7AE75" strokeWidth="7" strokeLinecap="round" />
        <circle cx="35" cy="65" r="2.5" fill="#83513E" />
        <circle cx="45" cy="55" r="2.5" fill="#83513E" />
        <circle cx="55" cy="45" r="2.5" fill="#83513E" />
        <circle cx="65" cy="35" r="2.5" fill="#83513E" />
        {/* Sacred Peacock Feather Motif at Top */}
        <circle cx="85" cy="10" r="10" fill="#F28AA1" opacity="0.8" />
        <circle cx="85" cy="10" r="5" fill="#F6DFB3" />
      </g>

      {/* E. Sangeet Mandap on Ancient Stone Ghat Steps at Summit (Y ~ 180) */}
      <g id="bb_sangeetMandap" transform="translate(170, 90)">
        <circle cx="130" cy="40" r="110" fill="url(#bb_sunsetAura)" />
        {/* Stone Ghat Steps */}
        <rect x="30" y="90" width="200" height="15" fill="#83513E" rx="2" />
        <rect x="50" y="75" width="160" height="15" fill="#a36b55" rx="2" />
        <rect x="70" y="60" width="120" height="15" fill="#E7AE75" rx="2" />
        {/* Traditional Chhatri Dome */}
        <path d="M 85,60 C 85,15 175,15 175,60 Z" fill="#F6DFB3" stroke="#83513E" strokeWidth="2.5" />
        <circle cx="130" cy="12" r="6" fill="#F28AA1" filter="url(#bb_goldGlow)" />
        {/* Swara Symbols Floating Around Sunset Mandap */}
        <text x="50" y="25" fill="#F28AA1" fontSize="18" fontWeight="bold">सा</text>
        <text x="95" y="0" fill="#E7AE75" fontSize="18" fontWeight="bold">रे</text>
        <text x="145" y="0" fill="#F6DFB3" fontSize="18" fontWeight="bold">ग</text>
        <text x="195" y="25" fill="#F28AA1" fontSize="18" fontWeight="bold">म</text>
      </g>

      {/* 4. DOTTED WHEAT SWARA PATH CONNECTING NODES */}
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
        stroke="#F6DFB3"
        strokeWidth="5"
        strokeDasharray="8 12"
        strokeLinecap="round"
        opacity="0.85"
      />

      {/* 5. THE 24 STEPPING STONES (BAMBOO DISC PLATFORMS WITH SWARAS) */}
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
        const swaraLabel = SWARAS[(num - 1) % SWARAS.length];

        return (
          <g
            key={lesson.id}
            id={`bb-node-${num}`}
            className="cursor-pointer transition-transform duration-200 hover:scale-105 active:scale-95"
            onClick={() => onSelectLesson(lesson)}
          >
            {/* Special water/pond aura */}
            {coord.isSpecial && (
              <ellipse
                cx={coord.x}
                cy={coord.y + 12}
                rx={rx + 16}
                ry={ry + 10}
                fill="none"
                stroke="#F28AA1"
                strokeWidth="2.5"
                strokeDasharray="6 8"
                opacity="0.8"
              />
            )}

            {/* Pulsing Aura if active */}
            {isCurrent && (
              <ellipse
                cx={coord.x}
                cy={coord.y}
                rx={rx + 22}
                ry={ry + 15}
                fill="url(#bb_sunsetAura)"
                className="animate-pulse"
              />
            )}

            {/* Drop Shadow */}
            <ellipse
              cx={coord.x}
              cy={coord.y + 12}
              rx={rx}
              ry={ry}
              fill="#543022"
              opacity={isLocked ? 0.35 : 0.65}
            />

            {/* 3D Bamboo Cut Extrusion */}
            <path
              d={`
                M ${coord.x - rx},${coord.y}
                C ${coord.x - rx},${coord.y + ry} ${coord.x + rx},${coord.y + ry} ${coord.x + rx},${coord.y}
                L ${coord.x + rx},${coord.y + 10}
                C ${coord.x + rx},${coord.y + ry + 10} ${coord.x - rx},${coord.y + ry + 10} ${coord.x - rx},${coord.y + 10}
                Z
              `}
              fill={isLocked ? '#64748b' : isBoss ? '#83513E' : '#c78c54'}
            />

            {/* Top Bamboo Disc Face */}
            <ellipse
              cx={coord.x}
              cy={coord.y}
              rx={rx}
              ry={ry}
              fill={isLocked ? '#cbd5e1' : isBoss ? '#FAD6D3' : 'url(#bb_bambooDisc)'}
              stroke={isCurrent ? '#F28AA1' : isBoss ? '#83513E' : '#E7AE75'}
              strokeWidth={isCurrent ? 4 : isBoss ? 3.5 : 2}
              filter="url(#bb_dropShadow)"
            />

            {/* Bamboo Growth Ring & Flute Hole Detailing on Platform */}
            {!isLocked && (
              <g opacity="0.6">
                <circle cx={coord.x - 24} cy={coord.y} r="3" fill="#83513E" />
                <circle cx={coord.x + 24} cy={coord.y} r="3" fill="#83513E" />
                {/* Devanagari Swara Symbol Top Watermark */}
                <text
                  x={coord.x}
                  y={coord.y - 8}
                  textAnchor="middle"
                  fill="#83513E"
                  fontSize="12"
                  fontWeight="bold"
                  fontFamily="'Noto Sans Devanagari', 'Segoe UI', sans-serif"
                >
                  {swaraLabel}
                </text>
              </g>
            )}

            {/* Number Text */}
            <text
              x={coord.x}
              y={coord.y + (isBoss ? 9 : 8)}
              textAnchor="middle"
              fill={isLocked ? '#64748b' : isBoss ? '#83513E' : '#83513E'}
              fontWeight="900"
              fontSize={isBoss ? 26 : 22}
              fontFamily="system-ui, sans-serif"
            >
              {num}
            </text>

            {/* Boss Crown Badge */}
            {isBoss && (
              <g transform={`translate(${coord.x - 14}, ${coord.y - 38})`}>
                <text fontSize="22" filter="url(#bb_goldGlow)">👑</text>
              </g>
            )}

            {/* Lock Icon */}
            {isLocked && !isBoss && (
              <g transform={`translate(${coord.x - 9}, ${coord.y - 32})`}>
                <rect x="2" y="7" width="14" height="11" rx="2" fill="#E7AE75" />
                <path d="M5,7 L5,4 C5,1.8 13,1.8 13,4 L13,7" fill="none" stroke="#83513E" strokeWidth="2.5" />
              </g>
            )}

            {/* 3 Golden Stars on Completed */}
            {isCompleted && (
              <g id={`bb-stars-${num}`}>
                <g transform={`translate(${coord.x - 26}, ${coord.y - 25})`}>
                  <polygon
                    points="0,-7 2,-2 7,-2 3,1 5,6 0,3 -5,6 -3,1 -7,-2 -2,-2"
                    fill={stars >= 1 ? 'url(#bb_goldStar)' : '#cbd5e1'}
                    stroke={stars >= 1 ? '#d97706' : '#94a3b8'}
                    strokeWidth="0.8"
                    filter={stars >= 1 ? 'url(#bb_goldGlow)' : undefined}
                  />
                </g>
                <g transform={`translate(${coord.x}, ${coord.y - 35}) scale(1.2)`}>
                  <polygon
                    points="0,-7 2,-2 7,-2 3,1 5,6 0,3 -5,6 -3,1 -7,-2 -2,-2"
                    fill={stars >= 2 ? 'url(#bb_goldStar)' : '#cbd5e1'}
                    stroke={stars >= 2 ? '#d97706' : '#94a3b8'}
                    strokeWidth="0.8"
                    filter={stars >= 2 ? 'url(#bb_goldGlow)' : undefined}
                  />
                </g>
                <g transform={`translate(${coord.x + 26}, ${coord.y - 25})`}>
                  <polygon
                    points="0,-7 2,-2 7,-2 3,1 5,6 0,3 -5,6 -3,1 -7,-2 -2,-2"
                    fill={stars >= 3 ? 'url(#bb_goldStar)' : '#cbd5e1'}
                    stroke={stars >= 3 ? '#d97706' : '#94a3b8'}
                    strokeWidth="0.8"
                    filter={stars >= 3 ? 'url(#bb_goldGlow)' : undefined}
                  />
                </g>
              </g>
            )}

            {/* Echo Mentor Standing Near Active Node */}
            {isCurrent && (
              <g id="bb-echo-mentor" transform={`translate(${coord.x + 48}, ${coord.y - 62})`}>
                <rect x="-8" y="-34" width="84" height="24" rx="8" fill="#ffffff" filter="url(#bb_dropShadow)" />
                <polygon points="12,-10 18,-4 22,-10" fill="#ffffff" />
                <text x="34" y="-18" textAnchor="middle" fill="#0f172a" fontSize="9.5" fontWeight="bold" fontFamily="sans-serif">
                  Breathe life! 🎋
                </text>
                <image
                  href="/assets/characters/echo-chibi-listening.png"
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
