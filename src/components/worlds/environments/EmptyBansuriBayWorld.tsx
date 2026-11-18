/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { EmptyWorldCanvasProps } from './EmptyPianoKingdomWorld';

/**
 * MAP 4 — BANSURI BAY (Empty Interactive 2.5D Magical Environment)
 * Official VIBEX 6-Colour Palette:
 * Dusty Red #F4607B | Dreamcicle #F99E85 | Dandelion #F6D781
 * Spring Green #78C681 | Blue Lagoon #5A9AD6 | Plum Purple #594EAD
 * Respectful & culturally connected to Indian classical music.
 * Strictly ZERO lessons, ZERO numbers, ZERO progress nodes.
 */
export const EmptyBansuriBayWorld: React.FC<EmptyWorldCanvasProps> = ({
  activeEffectLandmarkId,
  reducedMotion,
  onTapLandmark,
  children,
}) => {
  const pavilionActive = activeEffectLandmarkId === 'bb_pavilion';
  const waterfallActive = activeEffectLandmarkId === 'bb_waterfall';
  const bridgeActive = activeEffectLandmarkId === 'bb_bridge';
  const lotusActive = activeEffectLandmarkId === 'bb_lotus';

  return (
    <svg
      viewBox="0 0 900 1600"
      className={`w-full h-auto block select-none ${reducedMotion ? 'reduced-motion' : ''}`}
      role="img"
      aria-label="Bansuri Bay Interactive Bamboo and Lotus Sanctuary"
    >
      <defs>
        <linearGradient id="bbSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F99E85" stopOpacity="0.45" />
          <stop offset="28%" stopColor="#F6D781" stopOpacity="0.42" />
          <stop offset="65%" stopColor="#5A9AD6" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#FFFBF7" />
        </linearGradient>

        <linearGradient id="bbHills" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8FD697" />
          <stop offset="60%" stopColor="#78C681" />
          <stop offset="100%" stopColor="#4F9B5A" />
        </linearGradient>

        <linearGradient id="bbRiver" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#82C6F2" />
          <stop offset="50%" stopColor="#5A9AD6" />
          <stop offset="100%" stopColor="#487FB8" />
        </linearGradient>

        <linearGradient id="bbDome" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F99E85" />
          <stop offset="100%" stopColor="#F4607B" />
        </linearGradient>

        <radialGradient id="bbSunGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F6D781" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#F99E85" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#F4607B" stopOpacity="0" />
        </radialGradient>

        <filter id="bbClayShadow" x="-15%" y="-15%" width="130%" height="140%">
          <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#594EAD" floodOpacity="0.22" />
        </filter>
      </defs>

      {/* LAYER 1: GOLDEN SUNRISE SKY & TRANQUIL HILLS */}
      <rect x="0" y="0" width="900" height="1600" fill="url(#bbSky)" />
      <circle cx="450" cy="190" r="245" fill="url(#bbSunGlow)" className="anim-glow" />

      {/* Rolling Serene Hills */}
      <path d="M0,400 Q225,310 465,365 Q700,415 900,320 L900,1600 L0,1600 Z" fill="#4F9B5A" />
      <path d="M0,555 Q275,470 535,540 Q745,595 900,515 L900,1600 L0,1600 Z" fill="url(#bbHills)" />
      <path d="M0,1010 Q255,930 515,990 Q730,1045 900,965 L900,1600 L0,1600 Z" fill="#78C681" />
      <path d="M0,1345 Q285,1275 590,1335 Q760,1375 900,1310 L900,1600 L0,1600 Z" fill="#4F9B5A" />

      {/* LAYER 2: BAMBOO CASCADE WATERFALL (Interactive Landmark) */}
      <g
        onClick={() => onTapLandmark('bb_waterfall', 'Bamboo Cascade Falls', 'WaterfallChime')}
        className="cursor-pointer"
      >
        <path d="M72,415 Q185,375 280,425 L292,585 Q180,620 68,582 Z" fill="#594EAD" opacity="0.72" filter="url(#bbClayShadow)" />
        <path d="M110,432 Q185,412 246,440 L240,595 Q180,612 115,592 Z" fill="url(#bbRiver)" />
        <path
          d="M142,438 L138,590 M176,434 L174,596 M210,440 L208,592"
          stroke="#FFFBF7"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray="16 14"
          className="anim-waterfall"
          opacity="0.88"
        />
        <ellipse cx="182" cy="602" rx="86" ry="26" fill="#FFFBF7" opacity={waterfallActive ? 0.96 : 0.7} />
        {waterfallActive && <circle cx="182" cy="540" r="95" fill="url(#bbSunGlow)" className="anim-glow" />}
      </g>

      {/* LAYER 3: TRANQUIL FLOWING BLUE LAGOON RIVER */}
      <path
        d="M182,602 C370,645 645,675 660,795 C675,910 225,920 205,1065 C185,1205 645,1245 690,1385 C720,1480 545,1550 455,1610"
        fill="none"
        stroke="#487FB8"
        strokeWidth="104"
        strokeLinecap="round"
        opacity="0.34"
      />
      <path
        d="M182,602 C370,645 645,675 660,795 C675,910 225,920 205,1065 C185,1205 645,1245 690,1385 C720,1480 545,1550 455,1610"
        fill="none"
        stroke="url(#bbRiver)"
        strokeWidth="84"
        strokeLinecap="round"
      />
      <path
        d="M182,602 C370,645 645,675 660,795 C675,910 225,920 205,1065 C185,1205 645,1245 690,1385 C720,1480 545,1550 455,1610"
        fill="none"
        stroke="#FFFBF7"
        strokeWidth="5.5"
        strokeDasharray="24 38"
        strokeLinecap="round"
        opacity="0.72"
        className="anim-water-flow"
      />

      {/* LAYER 4: SERENE GARDEN WALKWAY & STONE GHATS (EMPTY — NO NODES) */}
      <path
        d="M450,348 C455,485 575,565 515,695 C460,815 450,860 470,955 C495,1075 520,1175 435,1315 C365,1430 335,1505 370,1585"
        fill="none"
        stroke="#FFFBF7"
        strokeWidth="60"
        strokeLinecap="round"
        opacity="0.52"
      />
      <path
        d="M450,348 C455,485 575,565 515,695 C460,815 450,860 470,955 C495,1075 520,1175 435,1315 C365,1430 335,1505 370,1585"
        fill="none"
        stroke="#F6D781"
        strokeWidth="42"
        strokeLinecap="round"
      />

      {/* LAYER 5: RIVERSIDE MUSICAL PAVILION / INDIAN SANGEET MANDAP (Interactive Landmark) */}
      <g
        transform="translate(275, 76)"
        onClick={() => onTapLandmark('bb_pavilion', 'Riverside Musical Pavilion', 'BansuriWindSwirl')}
        className="cursor-pointer"
        filter="url(#bbClayShadow)"
      >
        {pavilionActive && <circle cx="175" cy="145" r="175" fill="url(#bbSunGlow)" className="anim-glow" />}
        {/* Carved Sandstone Terrace & Ghat Steps */}
        <ellipse cx="175" cy="264" rx="164" ry="32" fill="#F99E85" />
        <rect x="65" y="226" width="220" height="32" rx="12" fill="#FFFBF7" stroke="#594EAD" strokeWidth="2.5" />
        {/* Sculpted Indian Pillars */}
        {[88, 134, 216, 262].map((px, i) => (
          <rect key={`mp-${i}`} x={px} y="132" width="14" height="96" rx="5" fill="#FFFBF7" stroke="#594EAD" strokeWidth="2" />
        ))}
        {/* Scalloped Cusped Archways */}
        <path d="M88,150 Q112,130 134,150 Q175,120 216,150 Q238,130 262,150" fill="none" stroke="#F4607B" strokeWidth="5" strokeLinecap="round" />
        {/* Lotus-Inspired Chhatri Dome & Golden Kalasha */}
        <path d="M72,136 Q175,18 278,136 Z" fill="url(#bbDome)" stroke="#594EAD" strokeWidth="2.5" />
        <path d="M120,132 Q175,45 230,132 Z" fill="#F6D781" opacity="0.88" />
        <circle cx="175" cy="34" r="10" fill="#F6D781" stroke="#594EAD" strokeWidth="2" />
        <line x1="175" y1="12" x2="175" y2="26" stroke="#F6D781" strokeWidth="4" strokeLinecap="round" />

        {/* Decorative Bansuri Bamboo Flute Crest */}
        <g transform="translate(112, 178)">
          <rect x="0" y="0" width="126" height="14" rx="7" fill="#78C681" stroke="#594EAD" strokeWidth="2" />
          {[22, 42, 58, 72, 86, 100].map((hx, idx) => (
            <circle key={`bh-${idx}`} cx={hx} cy="7" r="3" fill="#2D2654" />
          ))}
        </g>

        {/* Swirling Musical Wind Particles when Tapped */}
        {pavilionActive && (
          <g>
            <path
              d="M20,170 C95,125 180,210 270,135 C310,100 340,120 355,95"
              fill="none"
              stroke="#FFFBF7"
              strokeWidth="5"
              strokeDasharray="180"
              strokeLinecap="round"
              className="anim-wind-swirl"
            />
            <path
              d="M35,195 C120,150 200,235 285,160"
              fill="none"
              stroke="#F6D781"
              strokeWidth="4"
              strokeDasharray="180"
              strokeLinecap="round"
              className="anim-wind-swirl"
            />
            <text x="52" y="88" fontSize="30" fill="#F6D781" className="anim-glow">♫</text>
            <text x="280" y="82" fontSize="30" fill="#FFFBF7" className="anim-glow">♪</text>
          </g>
        )}
      </g>

      {/* LAYER 6: WOVEN BAMBOO BRIDGE (Interactive Landmark) */}
      <g
        transform="translate(345, 835)"
        onClick={() => onTapLandmark('bb_bridge', 'Woven Bamboo Bridge', 'PavilionBellHarmonic')}
        className="cursor-pointer"
        filter="url(#bbClayShadow)"
      >
        {bridgeActive && <ellipse cx="118" cy="54" rx="138" ry="60" fill="url(#bbSunGlow)" className="anim-glow" />}
        {/* Arched Bamboo Deck */}
        <path d="M12,72 Q118,18 224,72 L224,94 Q118,40 12,94 Z" fill="#F6D781" stroke="#594EAD" strokeWidth="2.5" />
        {/* Bamboo Railing Posts & Handrails */}
        <path d="M14,44 Q118,-6 222,44" fill="none" stroke="#78C681" strokeWidth="9" strokeLinecap="round" />
        {[24, 70, 118, 166, 212].map((bx, i) => (
          <line key={`bp-${i}`} x1={bx} y1={42 - (i === 2 ? 18 : i === 1 || i === 3 ? 10 : 0)} x2={bx} y2="76" stroke="#78C681" strokeWidth="6" strokeLinecap="round" />
        ))}
        {/* Hanging Dusty Red Festive Lanterns */}
        <circle cx="24" cy="36" r="7" fill="#F4607B" />
        <circle cx="212" cy="36" r="7" fill="#F4607B" />
      </g>

      {/* LAYER 7: SACRED LOTUS POND (Interactive Landmark) */}
      <g
        transform="translate(565, 1155)"
        onClick={() => onTapLandmark('bb_lotus', 'Sacred Lotus Pond', 'LotusPondRipple')}
        className="cursor-pointer"
        filter="url(#bbClayShadow)"
      >
        {lotusActive && <ellipse cx="110" cy="76" rx="132" ry="80" fill="url(#bbSunGlow)" className="anim-glow" />}
        <ellipse cx="110" cy="78" rx="108" ry="62" fill="url(#bbRiver)" stroke="#FFFBF7" strokeWidth="4" />
        {lotusActive && (
          <ellipse cx="110" cy="78" rx="88" ry="48" fill="none" stroke="#FFFBF7" strokeWidth="3" strokeDasharray="10 8" className="anim-glow" />
        )}
        {/* Spring Green Lily Pads */}
        <circle cx="62" cy="78" r="24" fill="#78C681" />
        <circle cx="152" cy="64" r="26" fill="#78C681" />
        <circle cx="118" cy="104" r="20" fill="#78C681" />
        {/* Blooming Dusty Red & Dreamcicle Lotus Flowers */}
        {[
          { cx: 62, cy: 72, main: '#F4607B' },
          { cx: 152, cy: 58, main: '#F99E85' },
          { cx: 118, cy: 98, main: '#F4607B' },
        ].map((l, idx) => (
          <g key={`lotus-${idx}`} transform={`translate(${l.cx}, ${l.cy})`} className="anim-sway">
            <ellipse cx="-10" cy="2" rx="10" ry="6" fill={l.main} transform="rotate(-24)" />
            <ellipse cx="10" cy="2" rx="10" ry="6" fill={l.main} transform="rotate(24)" />
            <ellipse cx="0" cy="-4" rx="8" ry="12" fill="#FFFBF7" opacity="0.88" />
            <circle cx="0" cy="0" r="4.5" fill="#F6D781" />
          </g>
        ))}
      </g>

      {/* Indian Garden Gazebo (Lower Left Bank) */}
      <g transform="translate(86, 1210)" filter="url(#bbClayShadow)">
        <ellipse cx="64" cy="112" rx="60" ry="16" fill="#4F9B5A" />
        <rect x="24" y="54" width="80" height="54" rx="12" fill="#FFFBF7" stroke="#594EAD" strokeWidth="2" />
        <path d="M12,58 Q64,8 116,58 Z" fill="#F99E85" stroke="#594EAD" strokeWidth="2" />
        <circle cx="64" cy="16" r="6" fill="#F6D781" />
      </g>

      {/* LAYER 8: TALL SWAYING BAMBOO FORESTS, FLOWERS & FLOATING DECORATIONS */}
      {[
        { x: 90, y: 760 },
        { x: 122, y: 785 },
        { x: 775, y: 540 },
        { x: 810, y: 565 },
        { x: 795, y: 890 },
        { x: 825, y: 920 },
        { x: 760, y: 1410 },
      ].map((b, idx) => (
        <g key={`bam-${idx}`} transform={`translate(${b.x}, ${b.y})`} className="anim-sway">
          <rect x="-7" y="-95" width="14" height="175" rx="6" fill="#78C681" stroke="#4F9B5A" strokeWidth="2" />
          {[-60, -25, 10, 45].map((ny) => (
            <line key={`bn-${ny}`} x1="-8" y1={ny} x2="8" y2={ny} stroke="#F6D781" strokeWidth="3" />
          ))}
          <ellipse cx="18" cy="-72" rx="18" ry="6" fill="#78C681" transform="rotate(-18 18 -72)" />
          <ellipse cx="-18" cy="-42" rx="16" ry="5.5" fill="#8FD697" transform="rotate(20 -18 -42)" />
        </g>
      ))}

      {/* Flowering Plants & Floating Wind Notes */}
      {[
        { x: 300, y: 735, c: '#F4607B' },
        { x: 610, y: 965, c: '#F99E85' },
        { x: 270, y: 1385, c: '#F6D781' },
        { x: 540, y: 1470, c: '#F4607B' },
      ].map((fl, i) => (
        <g key={`bf-${i}`} transform={`translate(${fl.x}, ${fl.y})`} className="anim-sway">
          <circle cx="0" cy="0" r="12" fill={fl.c} opacity="0.3" className="anim-glow" />
          <circle cx="-5" cy="-4" r="5" fill={fl.c} />
          <circle cx="5" cy="-4" r="5" fill={fl.c} />
          <circle cx="0" cy="5" r="5" fill={fl.c} />
          <circle cx="0" cy="0" r="4" fill="#F6D781" />
        </g>
      ))}

      {[
        { x: 290, y: 420, sym: '♪', c: '#F4607B' },
        { x: 650, y: 405, sym: '♫', c: '#594EAD' },
        { x: 275, y: 1020, sym: '♬', c: '#5A9AD6' },
        { x: 500, y: 1370, sym: '✧', c: '#F6D781' },
      ].map((n, idx) => (
        <text key={`bn-${idx}`} x={n.x} y={n.y} fontSize="26" fill={n.c} opacity="0.72" className="anim-glow">
          {n.sym}
        </text>
      ))}
      {/* Interactive Curriculum Lesson Nodes Layer */}
      {children}
    </svg>
  );
};
