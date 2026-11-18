/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { LandmarkEffectType } from '../../../services/unityWorldBridge';

export interface EmptyWorldCanvasProps {
  activeEffectLandmarkId: string | null;
  reducedMotion: boolean;
  onTapLandmark: (landmarkId: string, name: string, effectType: LandmarkEffectType) => void;
  children?: React.ReactNode;
}

/**
 * MAP 1 — PIANO KINGDOM (Interactive 2.5D Magical Environment)
 * Official VIBEX 6-Colour Palette:
 * Dusty Red #F4607B | Dreamcicle #F99E85 | Dandelion #F6D781
 * Spring Green #78C681 | Blue Lagoon #5A9AD6 | Plum Purple #594EAD
 */
export const EmptyPianoKingdomWorld: React.FC<EmptyWorldCanvasProps> = ({
  activeEffectLandmarkId,
  reducedMotion,
  onTapLandmark,
  children,
}) => {
  const castleActive = activeEffectLandmarkId === 'pk_castle';
  const waterfallActive = activeEffectLandmarkId === 'pk_waterfall';
  const bridgeActive = activeEffectLandmarkId === 'pk_bridge';
  const cottageActive = activeEffectLandmarkId === 'pk_cottage';

  return (
    <svg
      viewBox="0 0 900 1600"
      className={`w-full h-auto block select-none ${reducedMotion ? 'reduced-motion' : ''}`}
      role="img"
      aria-label="Piano Kingdom Interactive Magical World"
    >
      <defs>
        {/* Atmospheric Sky Gradient */}
        <linearGradient id="pkSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#594EAD" stopOpacity="0.32" />
          <stop offset="28%" stopColor="#5A9AD6" stopOpacity="0.28" />
          <stop offset="65%" stopColor="#F6D781" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#FFFBF7" />
        </linearGradient>

        {/* Lush Spring Green Hills */}
        <linearGradient id="pkHillLight" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#94D99B" />
          <stop offset="60%" stopColor="#78C681" />
          <stop offset="100%" stopColor="#5AA963" />
        </linearGradient>
        <linearGradient id="pkHillDeep" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#78C681" />
          <stop offset="100%" stopColor="#4F965A" />
        </linearGradient>

        {/* Blue Lagoon River */}
        <linearGradient id="pkRiver" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7BC0F0" />
          <stop offset="48%" stopColor="#5A9AD6" />
          <stop offset="100%" stopColor="#467EBA" />
        </linearGradient>

        {/* Warm Sunlit Pathway */}
        <linearGradient id="pkPath" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFBF7" />
          <stop offset="50%" stopColor="#F6D781" />
          <stop offset="100%" stopColor="#F99E85" />
        </linearGradient>

        {/* Castle Spire Gradient */}
        <linearGradient id="pkPlumRoof" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#776CC9" />
          <stop offset="100%" stopColor="#594EAD" />
        </linearGradient>
        <linearGradient id="pkDustyRoof" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FF8298" />
          <stop offset="100%" stopColor="#F4607B" />
        </linearGradient>

        {/* Magical Aura */}
        <radialGradient id="pkMagicGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F6D781" stopOpacity="0.88" />
          <stop offset="60%" stopColor="#F99E85" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#F4607B" stopOpacity="0" />
        </radialGradient>

        {/* Soft Clay 3D Drop Shadow */}
        <filter id="pkClayShadow" x="-15%" y="-15%" width="130%" height="140%">
          <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#594EAD" floodOpacity="0.22" />
        </filter>
      </defs>

      {/* LAYER 1: MAGICAL SKY, CLOUDS & FLOATING ISLANDS */}
      <rect x="0" y="0" width="900" height="1600" fill="url(#pkSky)" />
      <circle cx="450" cy="200" r="240" fill="url(#pkMagicGlow)" className="anim-glow" />

      {/* Soft Floating Clouds */}
      <g opacity="0.82" fill="#FFFBF7">
        <ellipse cx="140" cy="115" rx="75" ry="28" />
        <ellipse cx="185" cy="105" rx="52" ry="24" />
        <ellipse cx="750" cy="145" rx="82" ry="30" />
        <ellipse cx="705" cy="135" rx="50" ry="22" />
      </g>

      {/* Distant Floating Musical Islands */}
      <g filter="url(#pkClayShadow)" className="anim-glow">
        <path d="M95,210 Q140,185 185,210 Q165,250 140,262 Q112,248 95,210 Z" fill="#594EAD" opacity="0.72" />
        <ellipse cx="140" cy="208" rx="48" ry="16" fill="#78C681" />
        <circle cx="132" cy="192" r="14" fill="#F4607B" />
        <circle cx="152" cy="196" r="10" fill="#F6D781" />

        <path d="M720,255 Q768,232 815,255 Q792,292 768,305 Q740,290 720,255 Z" fill="#594EAD" opacity="0.72" />
        <ellipse cx="768" cy="252" rx="50" ry="15" fill="#78C681" />
        <circle cx="760" cy="238" r="13" fill="#F99E85" />
      </g>

      {/* LAYER 2: LAYERED ROLLING FANTASY HILLS */}
      <path d="M0,410 Q220,315 450,355 Q680,395 900,320 L900,1600 L0,1600 Z" fill="url(#pkHillDeep)" />
      <path d="M0,560 Q250,475 510,545 Q730,605 900,520 L900,1600 L0,1600 Z" fill="url(#pkHillLight)" />
      <path d="M0,980 Q210,900 460,965 Q700,1025 900,930 L900,1600 L0,1600 Z" fill="#78C681" />
      <path d="M0,1320 Q300,1240 600,1310 Q780,1350 900,1290 L900,1600 L0,1600 Z" fill="url(#pkHillDeep)" />

      {/* LAYER 3: MUSICAL WATERFALL & FLOWING BLUE LAGOON STREAM */}
      {/* Waterfall Cliff & Cascade (Interactive Landmark) */}
      <g
        onClick={() => onTapLandmark('pk_waterfall', 'Harmony Waterfall', 'WaterfallChime')}
        className="cursor-pointer"
      >
        <path d="M60,390 Q175,355 275,405 L290,565 Q175,605 55,560 Z" fill="#594EAD" opacity="0.82" filter="url(#pkClayShadow)" />
        <path d="M95,410 Q175,390 240,420 L232,575 Q165,595 100,572 Z" fill="url(#pkRiver)" />
        {/* Animated Falling Water Ribbons */}
        <path
          d="M128,418 L122,570 M162,414 L158,578 M196,420 L194,574"
          stroke="#FFFBF7"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray="18 14"
          className="anim-waterfall"
          opacity="0.88"
        />
        {/* Splash Foam Pool */}
        <ellipse cx="168" cy="584" rx="84" ry="26" fill="#FFFBF7" opacity={waterfallActive ? 0.95 : 0.72} />
        {waterfallActive && (
          <g className="anim-glow">
            <circle cx="168" cy="520" r="95" fill="url(#pkMagicGlow)" />
            <text x="140" y="475" fontSize="34" fill="#FFFBF7">♫</text>
            <text x="195" y="455" fontSize="28" fill="#F6D781">♪</text>
          </g>
        )}
      </g>

      {/* Winding Blue Lagoon River */}
      <path
        d="M168,582 C360,625 650,650 675,775 C695,880 220,900 205,1040 C190,1175 685,1220 715,1375 C735,1475 520,1545 430,1605"
        fill="none"
        stroke="#467EBA"
        strokeWidth="104"
        strokeLinecap="round"
        opacity="0.38"
      />
      <path
        d="M168,582 C360,625 650,650 675,775 C695,880 220,900 205,1040 C190,1175 685,1220 715,1375 C735,1475 520,1545 430,1605"
        fill="none"
        stroke="url(#pkRiver)"
        strokeWidth="84"
        strokeLinecap="round"
      />
      {/* Flowing Water Shimmer Strokes */}
      <path
        d="M168,582 C360,625 650,650 675,775 C695,880 220,900 205,1040 C190,1175 685,1220 715,1375 C735,1475 520,1545 430,1605"
        fill="none"
        stroke="#FFFBF7"
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray="24 38"
        opacity="0.72"
        className="anim-water-flow"
      />

      {/* LAYER 4: WINDING GARDEN PATHWAY (COMPLETELY EMPTY — NO LESSON NODES!) */}
      <path
        d="M450,350 C450,470 595,520 555,650 C520,765 440,815 455,895 C475,995 575,1085 520,1205 C465,1325 320,1410 390,1575"
        fill="none"
        stroke="#FFFBF7"
        strokeWidth="64"
        strokeLinecap="round"
        opacity="0.5"
      />
      <path
        d="M450,350 C450,470 595,520 555,650 C520,765 440,815 455,895 C475,995 575,1085 520,1205 C465,1325 320,1410 390,1575"
        fill="none"
        stroke="url(#pkPath)"
        strokeWidth="44"
        strokeLinecap="round"
      />
      <path
        d="M450,350 C450,470 595,520 555,650 C520,765 440,815 455,895 C475,995 575,1085 520,1205 C465,1325 320,1410 390,1575"
        fill="none"
        stroke="#FFFBF7"
        strokeWidth="4"
        strokeDasharray="10 18"
        strokeLinecap="round"
        opacity="0.85"
      />

      {/* LAYER 5: KEYBOARD-SHAPED ARCH BRIDGE (Interactive Landmark) */}
      <g
        transform="translate(340, 825)"
        onClick={() => onTapLandmark('pk_bridge', 'Keyboard Arch Bridge', 'KeyboardBridgeGlow')}
        className="cursor-pointer"
        filter="url(#pkClayShadow)"
      >
        {bridgeActive && <ellipse cx="115" cy="58" rx="135" ry="62" fill="url(#pkMagicGlow)" className="anim-glow" />}
        {/* Bridge Arch Support */}
        <path d="M5,75 Q115,10 225,75 L225,98 Q115,38 5,98 Z" fill="#594EAD" />
        {/* 9 White Ivory Piano Key Planks */}
        {Array.from({ length: 9 }).map((_, idx) => (
          <rect
            key={`wk-${idx}`}
            x={16 + idx * 22}
            y={32 + Math.abs(idx - 4) * 5}
            width="19"
            height="42"
            rx="5"
            fill={bridgeActive && idx % 2 === 0 ? '#F6D781' : '#FFFBF7'}
            stroke="#594EAD"
            strokeWidth="1.5"
          />
        ))}
        {/* Black / Plum Sharp Keys */}
        {[0, 1, 3, 4, 5, 7].map((idx) => (
          <rect
            key={`bk-${idx}`}
            x={29 + idx * 22}
            y={30 + Math.abs(idx - 4) * 5}
            width="12"
            height="24"
            rx="3"
            fill={bridgeActive ? '#F4607B' : '#2D2654'}
          />
        ))}
        {/* Curved Golden Handrails */}
        <path d="M10,48 Q115,-8 220,48" fill="none" stroke="#F6D781" strokeWidth="6" strokeLinecap="round" />
      </g>

      {/* LAYER 6: GIANT PIANO-INSPIRED CASTLE (Interactive Landmark) */}
      <g
        transform="translate(275, 72)"
        onClick={() => onTapLandmark('pk_castle', 'Grand Piano Castle', 'PianoKeysCascade')}
        className="cursor-pointer"
        filter="url(#pkClayShadow)"
      >
        {castleActive && <circle cx="175" cy="145" r="175" fill="url(#pkMagicGlow)" className="anim-glow" />}

        {/* Castle Foundation Terrace */}
        <ellipse cx="175" cy="272" rx="158" ry="34" fill="#78C681" />
        <rect x="42" y="160" width="266" height="108" rx="22" fill="#FFFBF7" stroke="#594EAD" strokeWidth="3" />

        {/* Left & Right Castle Towers */}
        <rect x="48" y="88" width="56" height="162" rx="16" fill="#F6F4FC" stroke="#594EAD" strokeWidth="2.5" />
        <path d="M38,94 L76,22 L114,94 Z" fill="url(#pkDustyRoof)" />
        <path d="M76,22 L76,4 L104,13 L76,22 Z" fill="#F6D781" />

        <rect x="246" y="88" width="56" height="162" rx="16" fill="#F6F4FC" stroke="#594EAD" strokeWidth="2.5" />
        <path d="M236,94 L274,22 L312,94 Z" fill="url(#pkDustyRoof)" />
        <path d="M274,22 L274,4 L302,13 L274,22 Z" fill="#F6D781" />

        {/* Center Grand Piano Cathedral Spire */}
        <rect x="122" y="58" width="106" height="198" rx="20" fill="#FFFBF7" stroke="#594EAD" strokeWidth="3" />
        <path d="M112,64 L175,-12 L238,64 Z" fill="url(#pkPlumRoof)" />
        <circle cx="175" cy="-12" r="9" fill="#F6D781" />

        {/* Glowing Stained Glass Treble Window */}
        <circle cx="175" cy="116" r="24" fill="#5A9AD6" stroke="#F6D781" strokeWidth="4" />
        <text x="166" y="126" fontSize="26" fill="#FFFBF7" fontWeight="bold">𝄞</text>

        {/* Sculpted Piano Keyboard Balustrade across Castle Front */}
        <g transform="translate(80, 174)">
          <rect x="0" y="0" width="190" height="46" rx="10" fill="#594EAD" />
          {Array.from({ length: 10 }).map((_, k) => (
            <rect
              key={`ck-${k}`}
              x={8 + k * 17.5}
              y={5}
              width="15"
              height="36"
              rx="3"
              fill={castleActive && (k === 1 || k === 3 || k === 5 || k === 7) ? '#F6D781' : '#FFFBF7'}
            />
          ))}
          {[0, 1, 3, 4, 5, 7, 8].map((k) => (
            <rect
              key={`cbk-${k}`}
              x={18 + k * 17.5}
              y={5}
              width="9"
              height="22"
              rx="2"
              fill={castleActive ? '#F4607B' : '#2D2654'}
            />
          ))}
        </g>

        {/* Grand Arched Entrance Door */}
        <path d="M148,268 L148,236 Q175,214 202,236 L202,268 Z" fill="#F99E85" stroke="#594EAD" strokeWidth="2.5" />

        {/* Decorative Floating Musical Burst when Tapped */}
        {castleActive && (
          <g className="anim-glow">
            <text x="58" y="42" fontSize="34" fill="#F4607B">♫</text>
            <text x="268" y="38" fontSize="32" fill="#F6D781">♪</text>
            <text x="165" y="-26" fontSize="30" fill="#5A9AD6">♬</text>
          </g>
        )}
      </g>

      {/* LAYER 7: MAGICAL GARDEN COTTAGES & DECORATIVE PIANO STRUCTURES */}
      {/* Melody Garden Cottage (Interactive Landmark) */}
      <g
        transform="translate(625, 1110)"
        onClick={() => onTapLandmark('pk_cottage', 'Melody Garden Cottage', 'PianoKeysCascade')}
        className="cursor-pointer"
        filter="url(#pkClayShadow)"
      >
        {cottageActive && <circle cx="80" cy="85" r="95" fill="url(#pkMagicGlow)" className="anim-glow" />}
        <ellipse cx="80" cy="148" rx="76" ry="20" fill="#5AA963" />
        <rect x="24" y="70" width="112" height="76" rx="22" fill="#FFFBF7" stroke="#594EAD" strokeWidth="2.5" />
        {/* Dreamcicle + Dusty Red Scalloped Fantasy Roof */}
        <path d="M8,82 Q80,-6 152,82 Q115,96 80,82 Q45,96 8,82 Z" fill="url(#pkDustyRoof)" />
        <path d="M40,56 Q80,30 120,56" fill="none" stroke="#F6D781" strokeWidth="5" strokeLinecap="round" />
        {/* Glowing Round Windows & Door */}
        <circle cx="52" cy="105" r="13" fill="#F6D781" stroke="#594EAD" strokeWidth="2.5" />
        <path d="M84,146 L84,108 Q102,94 120,108 L120,146 Z" fill="#F99E85" stroke="#594EAD" strokeWidth="2.5" />
        {cottageActive && <text x="68" y="14" fontSize="30" fill="#F4607B">♫</text>}
      </g>

      {/* Left Valley Musical Gazebo / Decorative Piano Pavilion */}
      <g transform="translate(88, 1215)" filter="url(#pkClayShadow)">
        <ellipse cx="64" cy="116" rx="64" ry="18" fill="#5AA963" />
        <rect x="22" y="54" width="84" height="58" rx="14" fill="#F6F4FC" stroke="#594EAD" strokeWidth="2" />
        <path d="M12,58 Q64,8 116,58 Z" fill="#594EAD" />
        <circle cx="64" cy="18" r="7" fill="#F6D781" />
        {/* Mini Decorative Keys */}
        {[0, 1, 2, 3, 4].map((k) => (
          <rect key={`gk-${k}`} x={30 + k * 14} y={76} width="11" height="24" rx="2" fill="#FFFBF7" stroke="#594EAD" strokeWidth="1" />
        ))}
      </g>

      {/* LAYER 8: COLOURFUL TREES, GLOWING FLOWER GARDENS & FLOATING NOTES */}
      {/* Swaying Trees */}
      {[
        { x: 110, y: 740, r: 44, c: '#78C681', accent: '#F4607B' },
        { x: 765, y: 545, r: 52, c: '#78C681', accent: '#F99E85' },
        { x: 780, y: 865, r: 46, c: '#5AA963', accent: '#F6D781' },
        { x: 135, y: 1050, r: 48, c: '#78C681', accent: '#F4607B' },
        { x: 770, y: 1410, r: 50, c: '#5AA963', accent: '#F99E85' },
      ].map((tree, i) => (
        <g key={`tree-${i}`} transform={`translate(${tree.x}, ${tree.y})`} className="anim-sway">
          <rect x="-10" y="18" width="20" height="52" rx="8" fill="#594EAD" opacity="0.72" />
          <circle cx="0" cy="0" r={tree.r} fill={tree.c} filter="url(#pkClayShadow)" />
          <circle cx="-18" cy="-14" r={tree.r * 0.55} fill="#94D99B" opacity="0.65" />
          <circle cx="14" cy="8" r="8" fill={tree.accent} />
          <circle cx="-12" cy="14" r="6" fill="#F6D781" />
        </g>
      ))}

      {/* Colourful Glowing Flower Clusters */}
      {[
        { x: 295, y: 695, c: '#F4607B' },
        { x: 335, y: 720, c: '#F6D781' },
        { x: 605, y: 970, c: '#F99E85' },
        { x: 645, y: 995, c: '#F4607B' },
        { x: 270, y: 1385, c: '#F6D781' },
        { x: 315, y: 1415, c: '#F4607B' },
        { x: 565, y: 1475, c: '#F99E85' },
        { x: 615, y: 1455, c: '#5A9AD6' },
      ].map((fl, idx) => (
        <g key={`fl-${idx}`} transform={`translate(${fl.x}, ${fl.y})`} className="anim-sway">
          <circle cx="0" cy="0" r="14" fill={fl.c} opacity="0.28" className="anim-glow" />
          <circle cx="-6" cy="-4" r="6" fill={fl.c} />
          <circle cx="6" cy="-4" r="6" fill={fl.c} />
          <circle cx="0" cy="5" r="6" fill={fl.c} />
          <circle cx="0" cy="0" r="4.5" fill="#F6D781" />
        </g>
      ))}

      {/* Floating Ambient Musical Notes & Glowing Fireflies */}
      {[
        { x: 310, y: 420, sym: '♪', c: '#F4607B', s: 26 },
        { x: 645, y: 380, sym: '♫', c: '#594EAD', s: 28 },
        { x: 255, y: 840, sym: '♬', c: '#5A9AD6', s: 24 },
        { x: 690, y: 1020, sym: '♪', c: '#F99E85', s: 26 },
        { x: 335, y: 1270, sym: '♫', c: '#F4607B', s: 28 },
        { x: 540, y: 1380, sym: '✧', c: '#F6D781', s: 22 },
      ].map((n, idx) => (
        <text
          key={`note-${idx}`}
          x={n.x}
          y={n.y}
          fontSize={n.s}
          fill={n.c}
          opacity="0.72"
          className="anim-glow"
        >
          {n.sym}
        </text>
      ))}
      {/* Interactive Curriculum Lesson Nodes Layer */}
      {children}
    </svg>
  );
};
