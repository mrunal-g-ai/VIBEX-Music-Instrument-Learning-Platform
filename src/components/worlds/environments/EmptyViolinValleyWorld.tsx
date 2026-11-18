/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { EmptyWorldCanvasProps } from './EmptyPianoKingdomWorld';

/**
 * MAP 3 — VIOLIN VALLEY (Empty Interactive 2.5D Magical Environment)
 * Official VIBEX 6-Colour Palette:
 * Dusty Red #F4607B | Dreamcicle #F99E85 | Dandelion #F6D781
 * Spring Green #78C681 | Blue Lagoon #5A9AD6 | Plum Purple #594EAD
 * Strictly ZERO lessons, ZERO numbers, ZERO progress nodes.
 */
export const EmptyViolinValleyWorld: React.FC<EmptyWorldCanvasProps> = ({
  activeEffectLandmarkId,
  reducedMotion,
  onTapLandmark,
  children,
}) => {
  const hallActive = activeEffectLandmarkId === 'vv_hall';
  const bowBridgeActive = activeEffectLandmarkId === 'vv_bow_bridge';
  const spireActive = activeEffectLandmarkId === 'vv_spire';
  const riverActive = activeEffectLandmarkId === 'vv_river';

  return (
    <svg
      viewBox="0 0 900 1600"
      className={`w-full h-auto block select-none ${reducedMotion ? 'reduced-motion' : ''}`}
      role="img"
      aria-label="Violin Valley Interactive Orchestral World"
    >
      <defs>
        <linearGradient id="vvSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#594EAD" stopOpacity="0.58" />
          <stop offset="32%" stopColor="#F4607B" stopOpacity="0.28" />
          <stop offset="68%" stopColor="#F6D781" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#FFFBF7" />
        </linearGradient>

        <linearGradient id="vvMountainFar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#594EAD" />
          <stop offset="100%" stopColor="#7C71C9" />
        </linearGradient>

        <linearGradient id="vvMountainMid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7A6EC4" />
          <stop offset="60%" stopColor="#5A9AD6" />
          <stop offset="100%" stopColor="#78C681" />
        </linearGradient>

        <linearGradient id="vvRiver" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8CC7F5" />
          <stop offset="48%" stopColor="#5A9AD6" />
          <stop offset="100%" stopColor="#594EAD" />
        </linearGradient>

        <radialGradient id="vvGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F6D781" stopOpacity="0.92" />
          <stop offset="55%" stopColor="#F4607B" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#594EAD" stopOpacity="0" />
        </radialGradient>

        <filter id="vvClayShadow" x="-15%" y="-15%" width="130%" height="140%">
          <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#594EAD" floodOpacity="0.26" />
        </filter>
      </defs>

      {/* LAYER 1: ATMOSPHERIC VALLEY SKY & PURPLE MOUNTAIN PEAKS */}
      <rect x="0" y="0" width="900" height="1600" fill="url(#vvSky)" />
      <circle cx="450" cy="195" r="245" fill="url(#vvGlow)" className="anim-glow" />

      {/* Distant Plum Purple & Dreamcicle Mountain Ranges */}
      <path d="M-20,420 L135,175 L295,365 L455,150 L625,355 L775,185 L920,415 L920,620 L-20,620 Z" fill="url(#vvMountainFar)" opacity="0.86" />
      {/* Sunlit Dreamcicle Mountain Ridges */}
      <path d="M135,175 L185,290 L135,270 Z M455,150 L520,285 L455,255 Z M775,185 L830,305 L775,280 Z" fill="#F99E85" opacity="0.55" />
      <path d="M-20,520 Q220,380 460,460 Q710,535 920,425 L920,1600 L-20,1600 Z" fill="url(#vvMountainMid)" />

      {/* Rolling Valley Meadows */}
      <path d="M0,620 Q250,545 500,610 Q730,665 900,585 L900,1600 L0,1600 Z" fill="#78C681" />
      <path d="M0,1040 Q270,965 550,1030 Q760,1085 900,1005 L900,1600 L0,1600 Z" fill="#63B46D" />
      <path d="M0,1360 Q310,1290 610,1350 Q780,1390 900,1325 L900,1600 L0,1600 Z" fill="#594EAD" opacity="0.22" />

      {/* LAYER 2: REFLECTIVE BLUE LAGOON RIVER (Interactive Landmark Region) */}
      <g
        onClick={() => onTapLandmark('vv_river', 'Reflective Staff River', 'StaffRiverShimmer')}
        className="cursor-pointer"
      >
        <path
          d="M115,525 C285,610 660,620 670,745 C680,875 235,895 210,1045 C185,1195 660,1215 695,1375 C715,1470 570,1545 505,1610"
          fill="none"
          stroke="#594EAD"
          strokeWidth="104"
          strokeLinecap="round"
          opacity="0.32"
        />
        <path
          d="M115,525 C285,610 660,620 670,745 C680,875 235,895 210,1045 C185,1195 660,1215 695,1375 C715,1470 570,1545 505,1610"
          fill="none"
          stroke="url(#vvRiver)"
          strokeWidth="84"
          strokeLinecap="round"
        />
        <path
          d="M115,525 C285,610 660,620 670,745 C680,875 235,895 210,1045 C185,1195 660,1215 695,1375 C715,1470 570,1545 505,1610"
          fill="none"
          stroke="#FFFBF7"
          strokeWidth="5"
          strokeDasharray="28 34"
          strokeLinecap="round"
          opacity={riverActive ? 0.98 : 0.72}
          className="anim-water-flow"
        />
        {riverActive && (
          <g className="anim-glow">
            <circle cx="655" cy="1305" r="95" fill="url(#vvGlow)" />
            <text x="635" y="1285" fontSize="34" fill="#FFFBF7">𝄞</text>
          </g>
        )}
      </g>

      {/* LAYER 3: MUSICAL STAFF-INSPIRED DECORATIVE PATHWAY (EMPTY — NO NODES) */}
      <path
        d="M450,350 C455,495 570,585 480,715 C415,810 470,925 540,1055 C605,1175 340,1295 365,1575"
        fill="none"
        stroke="#FFFBF7"
        strokeWidth="62"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M450,350 C455,495 570,585 480,715 C415,810 470,925 540,1055 C605,1175 340,1295 365,1575"
        fill="none"
        stroke="#F6D781"
        strokeWidth="44"
        strokeLinecap="round"
      />
      {/* Delicate Staff Ribbons along Pathway */}
      {[-12, 0, 12].map((offset, idx) => (
        <path
          key={`staff-${idx}`}
          d={`M${450 + offset},355 C${455 + offset},495 ${570 + offset},585 ${480 + offset},715 C${415 + offset},810 ${470 + offset},925 ${540 + offset},1055 C${605 + offset},1175 ${340 + offset},1295 ${365 + offset},1570`}
          fill="none"
          stroke="#594EAD"
          strokeWidth="1.4"
          opacity="0.45"
        />
      ))}

      {/* LAYER 4: DISTANT VIOLIN PERFORMANCE HALL (Interactive Landmark) */}
      <g
        transform="translate(275, 76)"
        onClick={() => onTapLandmark('vv_hall', 'Violin Performance Hall', 'OrchestralHallResonance')}
        className="cursor-pointer"
        filter="url(#vvClayShadow)"
      >
        {hallActive && <circle cx="175" cy="145" r="175" fill="url(#vvGlow)" className="anim-glow" />}
        <ellipse cx="175" cy="256" rx="164" ry="34" fill="#594EAD" opacity="0.45" />
        {/* Classical Hall Dome */}
        <path d="M85,135 Q175,18 265,135 Z" fill="#594EAD" />
        <path d="M110,135 Q175,45 240,135 Z" fill="#F4607B" opacity="0.88" />
        <circle cx="175" cy="36" r="10" fill="#F6D781" />
        {/* Marble Colonnade Facade */}
        <rect x="64" y="132" width="222" height="114" rx="18" fill="#FFFBF7" stroke="#594EAD" strokeWidth="3" />
        {[88, 124, 226, 262].map((cx, i) => (
          <rect key={`col-${i}`} x={cx} y="144" width="14" height="92" rx="6" fill="#F6F4FC" stroke="#594EAD" strokeWidth="1.5" />
        ))}
        {/* Center Glowing Violin Arch & F-Holes */}
        <path d="M148,246 L148,170 Q175,144 202,170 L202,246 Z" fill="#F6D781" stroke="#594EAD" strokeWidth="2.5" />
        <text x="163" y="216" fontSize="34" fill="#594EAD">𝄞</text>
        {hallActive && (
          <g className="anim-glow">
            <text x="58" y="65" fontSize="32" fill="#F6D781">♫</text>
            <text x="275" y="62" fontSize="32" fill="#F4607B">♬</text>
          </g>
        )}
      </g>

      {/* LAYER 5: BOW-SHAPED ARCH BRIDGE (Interactive Landmark with Bow-Glide Effect) */}
      <g
        transform="translate(330, 705)"
        onClick={() => onTapLandmark('vv_bow_bridge', 'Bow-Shaped Arch Bridge', 'ViolinBowGlide')}
        className="cursor-pointer"
        filter="url(#vvClayShadow)"
      >
        {bowBridgeActive && <ellipse cx="120" cy="60" rx="145" ry="64" fill="url(#vvGlow)" className="anim-glow" />}
        {/* Graceful Violin Bow Stick Arch */}
        <path d="M8,88 Q120,10 232,88" fill="none" stroke="#F99E85" strokeWidth="16" strokeLinecap="round" />
        <path d="M8,88 Q120,10 232,88" fill="none" stroke="#594EAD" strokeWidth="3" strokeLinecap="round" />
        {/* Tensioned Ivory Bow Horsehair Deck */}
        <path d="M14,96 Q120,42 226,96" fill="none" stroke="#FFFBF7" strokeWidth="10" strokeLinecap="round" />
        {/* Decorative Frog & Screw End Caps */}
        <rect x="6" y="76" width="22" height="26" rx="5" fill="#594EAD" />
        <circle cx="17" cy="89" r="5" fill="#F6D781" />
        <circle cx="232" cy="88" r="9" fill="#F6D781" stroke="#594EAD" strokeWidth="2.5" />

        {/* Animated Gliding Violin Bow Overlay when Tapped */}
        {bowBridgeActive && (
          <g className="anim-bow-glide">
            <line x1="45" y1="30" x2="205" y2="12" stroke="#F4607B" strokeWidth="6" strokeLinecap="round" />
            <line x1="48" y1="36" x2="205" y2="18" stroke="#FFFBF7" strokeWidth="2.5" />
            <text x="112" y="10" fontSize="28" fill="#F6D781">♫</text>
          </g>
        )}
      </g>

      {/* LAYER 6: VIOLIN SCROLL ARCHITECTURE / PAVILION (Interactive Landmark) */}
      <g
        transform="translate(110, 965)"
        onClick={() => onTapLandmark('vv_spire', 'Violin Scroll Pavilion', 'ViolinBowGlide')}
        className="cursor-pointer"
        filter="url(#vvClayShadow)"
      >
        {spireActive && <circle cx="95" cy="95" r="115" fill="url(#vvGlow)" className="anim-glow" />}
        <ellipse cx="95" cy="186" rx="86" ry="22" fill="#594EAD" opacity="0.32" />
        {/* Violin-shaped Pavilion Body */}
        <path
          d="M95,48 C54,48 42,84 58,110 C34,132 38,184 95,184 C152,184 156,132 132,110 C148,84 136,48 95,48 Z"
          fill="#F99E85"
          stroke="#594EAD"
          strokeWidth="3.5"
        />
        {/* Sculpted Violin Scroll Finial */}
        <circle cx="95" cy="24" r="18" fill="#594EAD" />
        <circle cx="95" cy="24" r="9" fill="#F6D781" />
        {/* Glowing F-Hole Windows */}
        <path d="M72,95 C64,112 76,126 68,144" fill="none" stroke="#FFFBF7" strokeWidth="5" strokeLinecap="round" />
        <path d="M118,95 C126,112 114,126 122,144" fill="none" stroke="#FFFBF7" strokeWidth="5" strokeLinecap="round" />
        {/* Arch Entrance */}
        <path d="M82,184 L82,150 Q95,138 108,150 L108,184 Z" fill="#594EAD" />
        {spireActive && <text x="144" y="54" fontSize="32" fill="#F4607B">♬</text>}
      </g>

      {/* LAYER 7: ENCHANTED CYPRESS/PINE FORESTS, FLOWERS & FLOATING SHEET MUSIC */}
      {[
        { x: 118, y: 720, h: 112, c: '#78C681' },
        { x: 775, y: 650, h: 120, c: '#594EAD' },
        { x: 760, y: 985, h: 110, c: '#78C681' },
        { x: 135, y: 1360, h: 118, c: '#594EAD' },
        { x: 785, y: 1445, h: 114, c: '#78C681' },
      ].map((pine, idx) => (
        <g key={`vp-${idx}`} transform={`translate(${pine.x}, ${pine.y})`} className="anim-sway" filter="url(#vvClayShadow)">
          <rect x="-8" y="34" width="16" height="42" rx="6" fill="#594EAD" opacity="0.72" />
          <path d={`M0,${-pine.h / 2} L38,40 L-38,40 Z`} fill={pine.c} opacity="0.92" />
          <path d={`M0,${-pine.h / 2 - 22} L28,14 L-28,14 Z`} fill="#78C681" />
        </g>
      ))}

      {/* Floating Sheet-Music Ribbons & Flowers */}
      {[
        { x: 255, y: 465, rot: -12 },
        { x: 675, y: 430, rot: 14 },
        { x: 650, y: 900, rot: -8 },
      ].map((sheet, idx) => (
        <g key={`sh-${idx}`} transform={`translate(${sheet.x}, ${sheet.y}) rotate(${sheet.rot})`} className="anim-glow" opacity="0.88">
          <rect x="0" y="0" width="46" height="32" rx="6" fill="#FFFBF7" stroke="#594EAD" strokeWidth="1.5" />
          <line x1="6" y1="10" x2="40" y2="10" stroke="#5A9AD6" strokeWidth="1.5" />
          <line x1="6" y1="16" x2="40" y2="16" stroke="#5A9AD6" strokeWidth="1.5" />
          <line x1="6" y1="22" x2="40" y2="22" stroke="#5A9AD6" strokeWidth="1.5" />
          <circle cx="18" cy="19" r="3.5" fill="#F4607B" />
          <circle cx="31" cy="13" r="3.5" fill="#594EAD" />
        </g>
      ))}

      {[
        { x: 315, y: 865, c: '#F4607B' },
        { x: 590, y: 1125, c: '#F6D781' },
        { x: 295, y: 1350, c: '#F99E85' },
        { x: 525, y: 1475, c: '#F4607B' },
      ].map((fl, i) => (
        <g key={`vf-${i}`} transform={`translate(${fl.x}, ${fl.y})`} className="anim-sway">
          <circle cx="0" cy="0" r="12" fill={fl.c} opacity="0.3" className="anim-glow" />
          <circle cx="-5" cy="-4" r="5" fill={fl.c} />
          <circle cx="5" cy="-4" r="5" fill={fl.c} />
          <circle cx="0" cy="5" r="5" fill={fl.c} />
          <circle cx="0" cy="0" r="4" fill="#F6D781" />
        </g>
      ))}
      {/* Interactive Curriculum Lesson Nodes Layer */}
      {children}
    </svg>
  );
};
