/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { EmptyWorldCanvasProps } from './EmptyPianoKingdomWorld';

/**
 * MAP 2 — GUITAR GROVE (Empty Interactive 2.5D Magical Environment)
 * Official VIBEX 6-Colour Palette:
 * Dusty Red #F4607B | Dreamcicle #F99E85 | Dandelion #F6D781
 * Spring Green #78C681 | Blue Lagoon #5A9AD6 | Plum Purple #594EAD
 * Strictly ZERO lessons, ZERO numbers, ZERO progress nodes.
 */
export const EmptyGuitarGroveWorld: React.FC<EmptyWorldCanvasProps> = ({
  activeEffectLandmarkId,
  reducedMotion,
  onTapLandmark,
  children,
}) => {
  const stageActive = activeEffectLandmarkId === 'gg_stage';
  const acousticActive = activeEffectLandmarkId === 'gg_acoustic';
  const bridgeActive = activeEffectLandmarkId === 'gg_bridge';
  const mushroomsActive = activeEffectLandmarkId === 'gg_mushrooms';

  return (
    <svg
      viewBox="0 0 900 1600"
      className={`w-full h-auto block select-none ${reducedMotion ? 'reduced-motion' : ''}`}
      role="img"
      aria-label="Guitar Grove Interactive Magical Forest"
    >
      <defs>
        <linearGradient id="ggSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#594EAD" stopOpacity="0.28" />
          <stop offset="30%" stopColor="#F99E85" stopOpacity="0.34" />
          <stop offset="68%" stopColor="#F6D781" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#FFFBF7" />
        </linearGradient>

        <linearGradient id="ggCanopyHill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8ED696" />
          <stop offset="55%" stopColor="#78C681" />
          <stop offset="100%" stopColor="#539E5E" />
        </linearGradient>

        <linearGradient id="ggStream" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#77BEF0" />
          <stop offset="50%" stopColor="#5A9AD6" />
          <stop offset="100%" stopColor="#427BB3" />
        </linearGradient>

        <linearGradient id="ggWoodBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F6D781" />
          <stop offset="55%" stopColor="#F99E85" />
          <stop offset="100%" stopColor="#F4607B" />
        </linearGradient>

        <radialGradient id="ggAura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F6D781" stopOpacity="0.92" />
          <stop offset="55%" stopColor="#F99E85" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#F4607B" stopOpacity="0" />
        </radialGradient>

        <filter id="ggClayShadow" x="-15%" y="-15%" width="130%" height="140%">
          <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#594EAD" floodOpacity="0.22" />
        </filter>
      </defs>

      {/* LAYER 1: ENCHANTED SUNLIT FOREST SKY */}
      <rect x="0" y="0" width="900" height="1600" fill="url(#ggSky)" />
      <circle cx="450" cy="210" r="245" fill="url(#ggAura)" className="anim-glow" />

      {/* Distant Rolling Forest Ridges */}
      <path d="M0,380 Q180,275 420,335 Q690,395 900,290 L900,1600 L0,1600 Z" fill="#539E5E" />
      <path d="M0,535 Q250,455 520,530 Q740,590 900,495 L900,1600 L0,1600 Z" fill="url(#ggCanopyHill)" />
      <path d="M0,990 Q280,910 530,975 Q740,1030 900,945 L900,1600 L0,1600 Z" fill="#78C681" />
      <path d="M0,1340 Q270,1265 580,1335 Q765,1375 900,1310 L900,1600 L0,1600 Z" fill="#539E5E" />

      {/* LAYER 2: WINDING WOODLAND BLUE LAGOON STREAM */}
      <path
        d="M840,545 C655,610 615,745 550,860 C480,985 180,1010 155,1145 C135,1260 440,1350 475,1475 C495,1545 430,1585 395,1610"
        fill="none"
        stroke="#427BB3"
        strokeWidth="96"
        strokeLinecap="round"
        opacity="0.34"
      />
      <path
        d="M840,545 C655,610 615,745 550,860 C480,985 180,1010 155,1145 C135,1260 440,1350 475,1475 C495,1545 430,1585 395,1610"
        fill="none"
        stroke="url(#ggStream)"
        strokeWidth="76"
        strokeLinecap="round"
      />
      <path
        d="M840,545 C655,610 615,745 550,860 C480,985 180,1010 155,1145 C135,1260 440,1350 475,1475 C495,1545 430,1585 395,1610"
        fill="none"
        stroke="#FFFBF7"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeDasharray="22 36"
        opacity="0.72"
        className="anim-water-flow"
      />

      {/* LAYER 3: FRETBOARD-INSPIRED WINDING FOREST PATHWAY (EMPTY — NO NODES) */}
      <path
        d="M450,350 C445,480 340,570 390,715 C435,845 475,895 455,985 C430,1095 620,1185 570,1325 C525,1445 360,1495 340,1585"
        fill="none"
        stroke="#594EAD"
        strokeWidth="62"
        strokeLinecap="round"
        opacity="0.22"
      />
      <path
        d="M450,350 C445,480 340,570 390,715 C435,845 475,895 455,985 C430,1095 620,1185 570,1325 C525,1445 360,1495 340,1585"
        fill="none"
        stroke="#F6D781"
        strokeWidth="44"
        strokeLinecap="round"
      />
      {/* Fretboard Decorative Inlay Dots & Fret Bars */}
      <path
        d="M450,350 C445,480 340,570 390,715 C435,845 475,895 455,985 C430,1095 620,1185 570,1325 C525,1445 360,1495 340,1585"
        fill="none"
        stroke="#FFFBF7"
        strokeWidth="36"
        strokeDasharray="4 42"
        opacity="0.72"
      />

      {/* LAYER 4: DISTANT MAGICAL GUITAR PERFORMANCE STAGE (Interactive Landmark) */}
      <g
        transform="translate(270, 95)"
        onClick={() => onTapLandmark('gg_stage', 'Woodland Concert Stage', 'ConcertStagePulse')}
        className="cursor-pointer"
        filter="url(#ggClayShadow)"
      >
        {stageActive && <ellipse cx="180" cy="120" rx="195" ry="120" fill="url(#ggAura)" className="anim-glow" />}
        {/* Stage Wooden Terrace */}
        <ellipse cx="180" cy="215" rx="168" ry="38" fill="#594EAD" />
        <ellipse cx="180" cy="205" rx="154" ry="32" fill="#F99E85" />
        {/* Acoustic Shell Arch Canopy */}
        <path d="M40,200 Q180,25 320,200 Z" fill="#594EAD" />
        <path d="M62,196 Q180,52 298,196 Z" fill="#F4607B" />
        <path d="M90,196 Q180,88 270,196 Z" fill="#F6D781" opacity="0.92" />
        {/* Glowing Stage Spotlights */}
        {[95, 140, 180, 220, 265].map((lx, idx) => (
          <circle
            key={`sl-${idx}`}
            cx={lx}
            cy={125 - Math.abs(idx - 2) * 14}
            r={stageActive ? 9 : 6}
            fill="#FFFBF7"
          />
        ))}
        {/* Decorative Giant Acoustic Crest atop Stage */}
        <circle cx="180" cy="58" r="24" fill="#F6D781" stroke="#594EAD" strokeWidth="4" />
        <text x="169" y="67" fontSize="22" fill="#594EAD">♫</text>
        {stageActive && (
          <g className="anim-glow">
            <text x="72" y="65" fontSize="34" fill="#F6D781">♪</text>
            <text x="275" y="62" fontSize="34" fill="#F4607B">♬</text>
          </g>
        )}
      </g>

      {/* LAYER 5: GIANT ACOUSTIC GUITAR LANDMARK (Interactive Landmark) */}
      <g
        transform="translate(110, 495)"
        onClick={() => onTapLandmark('gg_acoustic', 'Acoustic Guitar Landmark', 'GuitarStringStrum')}
        className="cursor-pointer"
        filter="url(#ggClayShadow)"
      >
        {acousticActive && <circle cx="115" cy="140" r="145" fill="url(#ggAura)" className="anim-glow" />}
        {/* Headstock & Neck rising like a monumental tower */}
        <rect x="96" y="8" width="38" height="44" rx="10" fill="#594EAD" />
        {[18, 30, 42].map((ty, idx) => (
          <g key={`peg-${idx}`}>
            <circle cx="88" cy={ty} r="4.5" fill="#F6D781" />
            <circle cx="142" cy={ty} r="4.5" fill="#F6D781" />
          </g>
        ))}
        <rect x="102" y="48" width="26" height="82" fill="#594EAD" />
        {/* Sculpted Figure-8 Acoustic Guitar Body */}
        <path
          d="M115,112 C62,112 45,155 62,188 C36,214 38,278 115,278 C192,278 194,214 168,188 C185,155 168,112 115,112 Z"
          fill="url(#ggWoodBody)"
          stroke="#594EAD"
          strokeWidth="4"
        />
        {/* Soundhole Rosette */}
        <circle cx="115" cy="192" r="32" fill="#2D2654" stroke="#F6D781" strokeWidth="6" />
        <circle cx="115" cy="192" r="24" fill="none" stroke="#FFFBF7" strokeWidth="2" strokeDasharray="5 5" />
        {/* Bridge */}
        <rect x="86" y="236" width="58" height="14" rx="5" fill="#594EAD" />
        {/* 6 Interactive Vibrating Strings */}
        <g className={acousticActive ? 'anim-string-vibrate' : ''}>
          {[0, 1, 2, 3, 4, 5].map((s) => (
            <line
              key={`gs-${s}`}
              x1={105 + s * 4}
              y1="48"
              x2={105 + s * 4}
              y2="242"
              stroke={acousticActive ? '#FFFBF7' : '#F6D781'}
              strokeWidth={acousticActive ? 2.4 : 1.5}
            />
          ))}
        </g>
        {acousticActive && (
          <g className="anim-glow">
            <circle cx="115" cy="192" r="46" fill="none" stroke="#F6D781" strokeWidth="4" />
            <text x="176" y="130" fontSize="34" fill="#F4607B">♫</text>
            <text x="26" y="140" fontSize="30" fill="#5A9AD6">♪</text>
          </g>
        )}
      </g>

      {/* LAYER 6: MUSICAL SIX-STRING SUSPENSION BRIDGE (Interactive Landmark) */}
      <g
        transform="translate(345, 880)"
        onClick={() => onTapLandmark('gg_bridge', 'Musical String Bridge', 'GuitarStringStrum')}
        className="cursor-pointer"
        filter="url(#ggClayShadow)"
      >
        {bridgeActive && <ellipse cx="115" cy="56" rx="138" ry="62" fill="url(#ggAura)" className="anim-glow" />}
        {/* Bridge Pillars */}
        <rect x="10" y="18" width="18" height="84" rx="8" fill="#594EAD" />
        <rect x="202" y="18" width="18" height="84" rx="8" fill="#594EAD" />
        <circle cx="19" cy="16" r="8" fill="#F6D781" />
        <circle cx="211" cy="16" r="8" fill="#F6D781" />
        {/* Wooden Fret Deck Planks */}
        <path d="M18,74 Q115,44 212,74 L212,92 Q115,62 18,92 Z" fill="#F99E85" stroke="#594EAD" strokeWidth="2" />
        {/* 6 Golden Suspension Strings */}
        <g className={bridgeActive ? 'anim-string-vibrate' : ''}>
          {[0, 1, 2, 3, 4, 5].map((s) => (
            <path
              key={`bs-${s}`}
              d={`M18,${28 + s * 8} Q115,${10 + s * 8} 212,${28 + s * 8}`}
              fill="none"
              stroke={bridgeActive ? '#FFFBF7' : '#F6D781'}
              strokeWidth={bridgeActive ? 2.8 : 1.8}
            />
          ))}
        </g>
      </g>

      {/* LAYER 7: ENCHANTED WOODLAND COTTAGE & GLOWING MUSHROOM GLADE */}
      {/* Woodland Cottage (Right Upper Grove) */}
      <g transform="translate(650, 625)" filter="url(#ggClayShadow)">
        <ellipse cx="78" cy="134" rx="72" ry="18" fill="#539E5E" />
        <rect x="24" y="64" width="108" height="68" rx="20" fill="#FFFBF7" stroke="#594EAD" strokeWidth="2.5" />
        <path d="M10,72 Q78,-4 146,72 Z" fill="#594EAD" />
        <path d="M36,48 Q78,24 120,48" fill="none" stroke="#F99E85" strokeWidth="6" strokeLinecap="round" />
        <circle cx="52" cy="96" r="12" fill="#F6D781" stroke="#594EAD" strokeWidth="2" />
        <path d="M84,132 L84,96 Q102,82 118,96 L118,132 Z" fill="#F4607B" />
      </g>

      {/* Glowing Mushroom Glade (Interactive Landmark) */}
      <g
        transform="translate(610, 1175)"
        onClick={() => onTapLandmark('gg_mushrooms', 'Glowing Mushroom Glade', 'MushroomGlowChord')}
        className="cursor-pointer"
        filter="url(#ggClayShadow)"
      >
        {mushroomsActive && <circle cx="80" cy="72" r="95" fill="url(#ggAura)" className="anim-glow" />}
        {/* Tall Mushroom */}
        <rect x="64" y="56" width="24" height="64" rx="10" fill="#FFFBF7" />
        <path d="M26,64 Q76,-4 126,64 Z" fill="#F4607B" />
        <circle cx="56" cy="40" r="7" fill="#F6D781" />
        <circle cx="84" cy="30" r="8" fill="#FFFBF7" />
        <circle cx="102" cy="48" r="6" fill="#F6D781" />
        {/* Smaller Companion Mushroom */}
        <rect x="114" y="88" width="16" height="36" rx="7" fill="#FFFBF7" />
        <path d="M92,94 Q122,52 152,94 Z" fill="#F99E85" />
        <circle cx="118" cy="78" r="5" fill="#FFFBF7" />
        {mushroomsActive && <text x="64" y="8" fontSize="30" fill="#F6D781">♬</text>}
      </g>

      {/* LAYER 8: GUITAR-INSPIRED TREES, FLOWERS & FLOATING NOTES */}
      {[
        { x: 118, y: 880, scale: 1.0, dot: '#F4607B' },
        { x: 785, y: 925, scale: 0.95, dot: '#F6D781' },
        { x: 145, y: 1350, scale: 1.05, dot: '#F99E85' },
        { x: 760, y: 1435, scale: 0.92, dot: '#5A9AD6' },
      ].map((t, i) => (
        <g
          key={`gtree-${i}`}
          transform={`translate(${t.x}, ${t.y}) scale(${t.scale})`}
          className="anim-sway"
          filter="url(#ggClayShadow)"
        >
          <rect x="-10" y="34" width="20" height="58" rx="8" fill="#594EAD" opacity="0.78" />
          {/* Guitar Figure-8 Silhouette Tree Foliage */}
          <circle cx="0" cy="-28" r="34" fill="#78C681" />
          <circle cx="0" cy="14" r="46" fill="#78C681" />
          <circle cx="-16" cy="4" r="24" fill="#8ED696" opacity="0.65" />
          {/* Decorative Soundhole Blossom */}
          <circle cx="0" cy="16" r="14" fill="#539E5E" stroke={t.dot} strokeWidth="3.5" />
        </g>
      ))}

      {/* Colourful Woodland Flowers & Ambient Musical Notes */}
      {[
        { x: 305, y: 810, c: '#F4607B' },
        { x: 600, y: 845, c: '#F6D781' },
        { x: 295, y: 1180, c: '#F99E85' },
        { x: 545, y: 1455, c: '#F4607B' },
      ].map((f, idx) => (
        <g key={`gf-${idx}`} transform={`translate(${f.x}, ${f.y})`} className="anim-sway">
          <circle cx="0" cy="0" r="12" fill={f.c} opacity="0.3" className="anim-glow" />
          <circle cx="-5" cy="-3" r="5" fill={f.c} />
          <circle cx="5" cy="-3" r="5" fill={f.c} />
          <circle cx="0" cy="5" r="5" fill={f.c} />
          <circle cx="0" cy="0" r="4" fill="#F6D781" />
        </g>
      ))}

      {[
        { x: 260, y: 400, sym: '♪', c: '#F4607B' },
        { x: 645, y: 465, sym: '♫', c: '#594EAD' },
        { x: 265, y: 1030, sym: '♬', c: '#5A9AD6' },
        { x: 635, y: 1095, sym: '♪', c: '#F99E85' },
        { x: 420, y: 1365, sym: '♫', c: '#F4607B' },
      ].map((n, idx) => (
        <text key={`gn-${idx}`} x={n.x} y={n.y} fontSize="26" fill={n.c} opacity="0.72" className="anim-glow">
          {n.sym}
        </text>
      ))}
      {/* Interactive Curriculum Lesson Nodes Layer */}
      {children}
    </svg>
  );
};
