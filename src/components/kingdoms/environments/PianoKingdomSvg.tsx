/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * PianoKingdomSvg — Magical Pink/Plum Piano Castle, Grand Keyboard Bridge,
 * Twin Sparkling Waterfalls, Cherry Blossom Gardens & Fantasy Cottage.
 * Strictly harmonised with Official 6-Colour VIBEX Palette:
 * Dusty Red #F4607B | Dreamcicle #F99E85 | Dandelion #F6D781
 * Spring Green #78C681 | Blue Lagoon #5A9AD6 | Plum Purple #594EAD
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

interface BackdropProps {
  height?: number;
  className?: string;
}

const CherryBlossomTree: React.FC<{
  x: number;
  y: number;
  scale?: number;
  variant?: 'rose' | 'peach' | 'blush';
}> = ({ x, y, scale = 1, variant = 'rose' }) => {
  const c =
    variant === 'peach'
      ? { base: '#F99E85', deep: '#F4607B', light: '#FFE4DC' }
      : variant === 'blush'
      ? { base: '#F8A9BC', deep: '#594EAD', light: '#FFF0F4' }
      : { base: '#F4607B', deep: '#C94464', light: '#FFD4DF' };

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="52" rx="48" ry="13" fill="#2D2654" opacity="0.2" />
      <path d="M-9,50 Q-5,18 -3,-10 L6,-10 Q9,18 13,50 Z" fill="#594EAD" opacity="0.78" />
      <path d="M-2,8 L-28,-12" stroke="#594EAD" strokeWidth="6" strokeLinecap="round" opacity="0.75" />
      <path d="M6,6 L28,-10" stroke="#594EAD" strokeWidth="5.5" strokeLinecap="round" opacity="0.75" />
      <circle cx="-30" cy="-22" r="30" fill={c.deep} opacity="0.82" />
      <circle cx="30" cy="-18" r="28" fill={c.deep} opacity="0.78" />
      <circle cx="0" cy="-40" r="40" fill={c.base} opacity="0.94" />
      <circle cx="-20" cy="-36" r="24" fill={c.light} opacity="0.86" />
      <circle cx="20" cy="-34" r="22" fill={c.light} opacity="0.82" />
      <circle cx="-12" cy="-50" r="6" fill="#FFFFFF" opacity="0.75" />
      <circle cx="14" cy="-46" r="5" fill="#FFFFFF" opacity="0.7" />
      <circle cx="2" cy="-24" r="5.5" fill="#F6D781" opacity="0.55" />
      {/* Drifting fallen petals around roots */}
      <ellipse cx="-26" cy="48" rx="5" ry="2.5" fill="#F4607B" opacity="0.7" />
      <ellipse cx="22" cy="52" rx="4.5" ry="2.2" fill="#F99E85" opacity="0.75" />
      <ellipse cx="4" cy="56" rx="4" ry="2" fill="#FFFFFF" opacity="0.7" />
    </g>
  );
};

const BlossomGardenBed: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x}, ${y})`}>
    <ellipse cx="0" cy="8" rx="34" ry="12" fill="#78C681" opacity="0.55" />
    <circle cx="-14" cy="2" r="7" fill="#F4607B" />
    <circle cx="-14" cy="2" r="2.6" fill="#F6D781" />
    <circle cx="4" cy="-5" r="6" fill="#F99E85" />
    <circle cx="4" cy="-5" r="2.2" fill="#FFFFFF" />
    <circle cx="18" cy="4" r="6.5" fill="#F6D781" />
    <circle cx="18" cy="4" r="2.4" fill="#FFFFFF" />
    <circle cx="-2" cy="9" r="5" fill="#FFFFFF" opacity="0.9" />
    <circle cx="-2" cy="9" r="2" fill="#F4607B" />
  </g>
);

/**
 * Full-bleed Storybook Piano Kingdom Backdrop for VibexUnityWorldExplorer (1000 × 3480).
 */
export const PianoKingdomBackdropSvg: React.FC<BackdropProps> = ({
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
      <linearGradient id="pkb_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#F99E85" stopOpacity="0.45" />
        <stop offset="14%" stopColor="#F4607B" stopOpacity="0.42" />
        <stop offset="42%" stopColor="#7C6EC4" />
        <stop offset="78%" stopColor="#594EAD" />
        <stop offset="100%" stopColor="#463D8E" />
      </linearGradient>

      <linearGradient id="pkb_hillLight" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#9CE0A4" />
        <stop offset="55%" stopColor="#78C681" />
        <stop offset="100%" stopColor="#5BA864" />
      </linearGradient>

      <linearGradient id="pkb_hillMid" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#78C681" />
        <stop offset="100%" stopColor="#4C9256" />
      </linearGradient>

      <linearGradient id="pkb_river" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#9ED2FF" />
        <stop offset="48%" stopColor="#5A9AD6" />
        <stop offset="100%" stopColor="#457EC0" />
      </linearGradient>

      <linearGradient id="pkb_castleWall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFF5F8" />
        <stop offset="52%" stopColor="#FBB8C9" />
        <stop offset="100%" stopColor="#F4607B" stopOpacity="0.82" />
      </linearGradient>

      <linearGradient id="pkb_castleRoof" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#F4607B" />
        <stop offset="100%" stopColor="#594EAD" />
      </linearGradient>

      <linearGradient id="pkb_gold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFF0B8" />
        <stop offset="50%" stopColor="#F6D781" />
        <stop offset="100%" stopColor="#F99E85" />
      </linearGradient>

      <radialGradient id="pkb_castleHalo" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FFFBF7" stopOpacity="0.72" />
        <stop offset="48%" stopColor="#F6D781" stopOpacity="0.3" />
        <stop offset="100%" stopColor="#594EAD" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* 1. Magical Plum-to-Rose Sky */}
    <rect x="0" y="0" width="1000" height={height} fill="#594EAD" />
    <rect x="0" y="0" width="1000" height={height} fill="url(#pkb_sky)" />

    {/* Soft Pastel Sky Clouds & Dandelion Stars */}
    <g opacity="0.62">
      <ellipse cx="165" cy="128" rx="120" ry="32" fill="#FFFBF7" />
      <ellipse cx="220" cy="112" rx="74" ry="24" fill="#FFFFFF" />
      <ellipse cx="835" cy="155" rx="130" ry="34" fill="#FFFBF7" />
      <ellipse cx="775" cy="140" rx="76" ry="24" fill="#FFFFFF" />
      <ellipse cx="500" cy="82" rx="160" ry="28" fill="#FFE6EE" opacity="0.65" />
    </g>
    {[
      [95, 65, 4.5], [240, 52, 3.5], [370, 82, 3], [645, 58, 4],
      [785, 86, 3.5], [915, 62, 4.5], [130, 250, 3.5], [885, 275, 4],
    ].map(([cx, cy, r], i) => (
      <circle key={i} cx={cx} cy={cy} r={r} fill="#F6D781" opacity="0.88" />
    ))}

    {/* Distant Plum & Blue Lagoon Peaks */}
    <path
      d="M0,510 Q165,305 340,455 Q510,270 685,448 Q845,310 1000,470 L1000,740 L0,740 Z"
      fill="#594EAD"
      opacity="0.48"
    />
    <path
      d="M0,545 Q210,395 410,490 Q625,365 830,485 L1000,440 L1000,760 L0,760 Z"
      fill="#5A9AD6"
      opacity="0.26"
    />

    {/* 2. MAGICAL PINK & PLUM PIANO CASTLE AT SUMMIT */}
    <g transform="translate(500, 232)">
      <circle cx="0" cy="12" r="245" fill="url(#pkb_castleHalo)" />

      {/* Outer Left & Right Tall Fairy Towers */}
      <rect x="-175" y="4" width="58" height="178" rx="8" fill="url(#pkb_castleWall)" />
      <polygon points="-185,6 -146,-88 -107,6" fill="url(#pkb_castleRoof)" />
      <line x1="-146" y1="-88" x2="-146" y2="-122" stroke="#F6D781" strokeWidth="4" />
      <polygon points="-146,-122 -114,-110 -146,-98" fill="#F6D781" />

      <rect x="117" y="4" width="58" height="178" rx="8" fill="url(#pkb_castleWall)" />
      <polygon points="107,6 146,-88 185,6" fill="url(#pkb_castleRoof)" />
      <line x1="146" y1="-88" x2="146" y2="-122" stroke="#F6D781" strokeWidth="4" />
      <polygon points="146,-122 178,-110 146,-98" fill="#F6D781" />

      {/* Mid Turrets */}
      <rect x="-108" y="-22" width="64" height="204" rx="8" fill="#FCD1DD" />
      <polygon points="-118,-20 -76,-112 -34,-20" fill="url(#pkb_castleRoof)" />
      <rect x="44" y="-22" width="64" height="204" rx="8" fill="#FCD1DD" />
      <polygon points="34,-20 76,-112 118,-20" fill="url(#pkb_castleRoof)" />

      {/* Central Grand Spire with Treble Finial */}
      <rect x="-50" y="-62" width="100" height="244" rx="10" fill="url(#pkb_castleWall)" />
      <polygon points="-64,-60 0,-176 64,-60" fill="url(#pkb_castleRoof)" />
      <line x1="0" y1="-176" x2="0" y2="-212" stroke="#F6D781" strokeWidth="4.5" />
      <polygon points="0,-212 38,-198 0,-184" fill="#F6D781" />

      {/* Curtain Wall & Battlements */}
      <rect x="-150" y="64" width="300" height="126" rx="12" fill="#FFE6EE" />
      <rect x="-150" y="64" width="300" height="12" rx="4" fill="#F4607B" opacity="0.45" />

      {/* Grand Piano Keyboard Balcony Frieze */}
      <g transform="translate(-104, 80)">
        <rect x="0" y="0" width="208" height="28" rx="5" fill="#FFFFFF" stroke="#594EAD" strokeWidth="2" />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((idx) => (
          <line
            key={`wk-${idx}`}
            x1={idx * 17.3}
            y1="0"
            x2={idx * 17.3}
            y2="28"
            stroke="#594EAD"
            strokeOpacity="0.25"
            strokeWidth="1"
          />
        ))}
        {[12, 30, 65, 82, 100, 134, 152, 186].map((kx, idx) => (
          <rect key={`bk-${idx}`} x={kx} y="0" width="11" height="17" rx="2" fill="#594EAD" />
        ))}
      </g>

      {/* Glowing Golden Arch Gate & Lit Windows */}
      <path d="M-32,190 L-32,134 A32,32 0 0,1 32,134 L32,190 Z" fill="#594EAD" />
      <path d="M-23,190 L-23,140 A23,23 0 0,1 23,140 L23,190 Z" fill="url(#pkb_gold)" />
      <ellipse cx="0" cy="-14" rx="15" ry="22" fill="#F6D781" opacity="0.95" />
      <ellipse cx="-76" cy="24" rx="11" ry="16" fill="#F6D781" opacity="0.9" />
      <ellipse cx="76" cy="24" rx="11" ry="16" fill="#F6D781" opacity="0.9" />
      <ellipse cx="-146" cy="48" rx="9" ry="14" fill="#F6D781" opacity="0.85" />
      <ellipse cx="146" cy="48" rx="9" ry="14" fill="#F6D781" opacity="0.85" />
    </g>

    {/* 3. Layered Rolling Spring Green Meadows */}
    <path d="M0,450 Q230,382 500,442 Q770,502 1000,420 L1000,1040 L0,1040 Z" fill="url(#pkb_hillLight)" opacity="0.9" />
    <path d="M0,740 Q280,660 540,735 Q820,810 1000,700 L1000,1580 L0,1580 Z" fill="url(#pkb_hillMid)" opacity="0.78" />
    <path d="M0,1320 Q240,1220 500,1295 Q760,1370 1000,1260 L1000,2140 L0,2140 Z" fill="url(#pkb_hillLight)" opacity="0.74" />
    <path d="M0,1920 Q260,1830 520,1910 Q800,1990 1000,1880 L1000,2760 L0,2760 Z" fill="url(#pkb_hillMid)" opacity="0.72" />
    <path d="M0,2520 Q220,2430 500,2505 Q780,2580 1000,2475 L1000,3480 L0,3480 Z" fill="url(#pkb_hillLight)" opacity="0.7" />
    <path d="M0,3050 Q280,2965 540,3045 Q800,3125 1000,3010 L1000,3480 L0,3480 Z" fill="url(#pkb_hillMid)" opacity="0.75" />

    {/* 4. TWIN SPARKLING WATERFALLS & WINDING BLUE LAGOON RIVER */}
    <g>
      {/* Twin Waterfall #1 (Upper Right Cliff) */}
      <path
        d="M828,452 C846,548 820,665 845,785 L936,785 C918,662 940,548 916,452 Z"
        fill="url(#pkb_river)"
        opacity="0.92"
      />
      <path d="M856,466 Q866,548 854,625 T862,772" fill="none" stroke="#FFFFFF" strokeWidth="5.5" strokeDasharray="16 14" strokeLinecap="round" opacity="0.78" />
      <path d="M894,476 Q884,562 898,638 T890,772" fill="none" stroke="#FFFFFF" strokeWidth="4.5" strokeDasharray="12 16" strokeLinecap="round" opacity="0.68" />
      <ellipse cx="890" cy="792" rx="82" ry="24" fill="#9ED2FF" opacity="0.72" />
      <ellipse cx="890" cy="792" rx="50" ry="13" fill="#FFFFFF" opacity="0.55" />

      {/* Twin Waterfall #2 (Upper Left Cliff) */}
      <path
        d="M62,520 C82,615 58,725 80,835 L154,835 C136,722 160,618 136,520 Z"
        fill="url(#pkb_river)"
        opacity="0.88"
      />
      <path d="M90,536 Q98,620 88,700 T96,820" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeDasharray="14 14" strokeLinecap="round" opacity="0.74" />
      <path d="M120,548 Q112,630 124,710 T118,820" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeDasharray="10 15" strokeLinecap="round" opacity="0.6" />
      <ellipse cx="118" cy="842" rx="70" ry="20" fill="#9ED2FF" opacity="0.68" />
      <ellipse cx="118" cy="842" rx="40" ry="10" fill="#FFFFFF" opacity="0.5" />

      {/* Winding Blue Lagoon River Cutting Across Mid & Lower Valley */}
      <path
        d="M1000,1540 C820,1620 670,1740 500,1780 C320,1820 140,1750 0,1855 L0,1985 C160,1885 340,1950 520,1905 C710,1860 850,1735 1000,1665 Z"
        fill="url(#pkb_river)"
        opacity="0.86"
      />
      <path
        d="M990,1595 C825,1672 675,1790 510,1835 C330,1878 150,1815 10,1915"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="4.5"
        strokeDasharray="18 20"
        strokeLinecap="round"
        opacity="0.65"
      />

      {/* Lower-Right Lagoon Stream */}
      <path
        d="M850,2640 C800,2770 885,2910 835,3060 C805,3170 870,3315 920,3480 L1000,3480 L1000,2640 Z"
        fill="url(#pkb_river)"
        opacity="0.68"
      />
      <path
        d="M892,2680 C855,2795 918,2925 880,3055 C855,3170 910,3300 942,3460"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="4"
        strokeDasharray="14 18"
        strokeLinecap="round"
        opacity="0.58"
      />
    </g>

    {/* 5. GRAND KEYBOARD BRIDGE OVER THE BLUE LAGOON RIVER */}
    <g transform="translate(305, 1745) rotate(-7)">
      {/* Stone Bridge Arch Piers */}
      <path d="M10,115 Q195,55 380,115 L380,145 Q195,88 10,145 Z" fill="#594EAD" opacity="0.82" />
      {/* Ivory Keyboard Deck */}
      <path d="M0,76 Q195,22 390,76 L390,122 Q195,68 0,122 Z" fill="#FFFBF7" stroke="#594EAD" strokeWidth="3" />
      {/* White Key Dividers */}
      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map((idx) => {
        const x = idx * 26;
        const archOffset = Math.sin((idx / 15) * Math.PI) * 26;
        return (
          <line
            key={`br-w-${idx}`}
            x1={x}
            y1={76 - archOffset}
            x2={x}
            y2={122 - archOffset}
            stroke="#594EAD"
            strokeOpacity="0.32"
            strokeWidth="1.5"
          />
        );
      })}
      {/* Plum Black Keys on Bridge Deck */}
      {[1, 2, 4, 5, 6, 8, 9, 11, 12, 13].map((idx) => {
        const x = idx * 26 - 7;
        const archOffset = Math.sin((idx / 15) * Math.PI) * 26;
        return (
          <rect
            key={`br-b-${idx}`}
            x={x}
            y={74 - archOffset}
            width="14"
            height="27"
            rx="3"
            fill="#594EAD"
          />
        );
      })}
      {/* Golden Bridge Handrails & Lantern Posts */}
      <path d="M0,62 Q195,8 390,62" fill="none" stroke="#F6D781" strokeWidth="5" strokeLinecap="round" />
      <circle cx="12" cy="58" r="8" fill="#F6D781" />
      <circle cx="195" cy="24" r="9" fill="#F4607B" stroke="#F6D781" strokeWidth="2.5" />
      <circle cx="378" cy="58" r="8" fill="#F6D781" />
    </g>

    {/* 6. FANTASY PIANO COTTAGE WITH PETAL ROOF (Lower Left Meadow) */}
    <g transform="translate(88, 2940)">
      <ellipse cx="95" cy="146" rx="88" ry="22" fill="#2D2654" opacity="0.22" />
      {/* Warm Cream Walls */}
      <rect x="26" y="64" width="138" height="80" rx="14" fill="#FFFBF7" stroke="#F99E85" strokeWidth="3" />
      {/* Petal-Shaped Rose/Dreamcicle Roof */}
      <path
        d="M6,74 Q48,8 95,-12 Q142,8 184,74 Q145,86 95,74 Q45,86 6,74 Z"
        fill="#F4607B"
      />
      <path
        d="M28,60 Q62,10 95,-4 Q128,10 162,60 Q128,68 95,58 Q62,68 28,60 Z"
        fill="#F99E85"
      />
      {/* Golden Spire & Chimney */}
      <circle cx="95" cy="-16" r="10" fill="#F6D781" />
      {/* Arched Door + Piano Key Porch Steps */}
      <path d="M74,144 L74,100 A21,21 0 0,1 116,100 L116,144 Z" fill="#594EAD" />
      <path d="M80,144 L80,104 A15,15 0 0,1 110,104 L110,144 Z" fill="#F6D781" />
      <circle cx="48" cy="102" r="13" fill="#5A9AD6" stroke="#FFFFFF" strokeWidth="3" />
      <circle cx="142" cy="102" r="13" fill="#5A9AD6" stroke="#FFFFFF" strokeWidth="3" />
      {/* Mini Keyboard Porch */}
      <g transform="translate(65, 140)">
        <rect x="0" y="0" width="60" height="18" rx="3" fill="#FFFFFF" stroke="#594EAD" strokeWidth="1.5" />
        {[8, 18, 34, 44].map((kx, idx) => (
          <rect key={idx} x={kx} y="0" width="6" height="11" rx="1" fill="#594EAD" />
        ))}
      </g>
    </g>

    {/* 7. CHERRY BLOSSOM GARDENS FRAMING THE S-PATH */}
    <CherryBlossomTree x={135} y={960} scale={1.25} variant="rose" />
    <CherryBlossomTree x={880} y={1020} scale={1.2} variant="peach" />
    <CherryBlossomTree x={115} y={1420} scale={1.15} variant="blush" />
    <CherryBlossomTree x={885} y={1440} scale={1.22} variant="rose" />
    <CherryBlossomTree x={125} y={2180} scale={1.22} variant="peach" />
    <CherryBlossomTree x={875} y={2320} scale={1.25} variant="rose" />
    <CherryBlossomTree x={870} y={2860} scale={1.18} variant="blush" />
    <CherryBlossomTree x={145} y={3310} scale={1.1} variant="rose" />
    <CherryBlossomTree x={865} y={3320} scale={1.18} variant="peach" />

    <BlossomGardenBed x={195} y={1180} />
    <BlossomGardenBed x={810} y={1260} />
    <BlossomGardenBed x={185} y={2480} />
    <BlossomGardenBed x={795} y={2610} />
    <BlossomGardenBed x={240} y={3220} />
    <BlossomGardenBed x={765} y={3280} />
  </svg>
);

/**
 * Interactive PianoKingdomSvg (used by MusicalKingdomAdventureView).
 */
export const PianoKingdomSvg: React.FC<PianoKingdomSvgProps> = ({
  kingdom,
  activeLessonNum,
  progressService,
  onSelectLesson,
}) => {
  const { lessons, nodeCoordinates } = kingdom;

  return (
    <svg
      viewBox="0 0 600 4200"
      className="w-full h-auto block select-none pointer-events-auto"
      style={{ maxWidth: '600px' }}
    >
      <defs>
        <linearGradient id="pk_skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F99E85" stopOpacity="0.55" />
          <stop offset="22%" stopColor="#F4607B" stopOpacity="0.45" />
          <stop offset="60%" stopColor="#7C6EC4" />
          <stop offset="100%" stopColor="#594EAD" />
        </linearGradient>

        <linearGradient id="pk_streamGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9ED2FF" />
          <stop offset="50%" stopColor="#5A9AD6" />
          <stop offset="100%" stopColor="#437BB8" />
        </linearGradient>

        <linearGradient id="pk_greenHill" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#9CE0A4" />
          <stop offset="55%" stopColor="#78C681" />
          <stop offset="100%" stopColor="#549E5D" />
        </linearGradient>

        <linearGradient id="pk_goldStar" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF0B8" />
          <stop offset="48%" stopColor="#F6D781" />
          <stop offset="100%" stopColor="#F99E85" />
        </linearGradient>

        <linearGradient id="pk_coralPink" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F4607B" />
          <stop offset="100%" stopColor="#F99E85" />
        </linearGradient>

        <linearGradient id="pk_inProgressGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#5A9AD6" />
          <stop offset="100%" stopColor="#594EAD" />
        </linearGradient>

        <linearGradient id="pk_stoneTop" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFF5F8" />
          <stop offset="58%" stopColor="#FBB8C9" />
          <stop offset="100%" stopColor="#F4607B" />
        </linearGradient>

        <radialGradient id="pk_activeAura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(244, 96, 123, 0.72)" />
          <stop offset="65%" stopColor="rgba(249, 158, 133, 0.3)" />
          <stop offset="100%" stopColor="rgba(244, 96, 123, 0)" />
        </radialGradient>

        <filter id="pk_dropShadow" x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#2D2654" floodOpacity="0.4" />
        </filter>
        <filter id="pk_starGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="#F6D781" floodOpacity="0.85" />
        </filter>
      </defs>

      {/* 1. Magical Plum/Rose Sky & Rolling Spring Green Hills */}
      <rect x="0" y="0" width="600" height="4200" fill="#594EAD" />
      <rect x="0" y="0" width="600" height="4200" fill="url(#pk_skyGrad)" />

      <path d="M0,4200 C160,4080 260,4140 380,4200 L0,4200 Z" fill="url(#pk_greenHill)" opacity="0.88" />
      <path d="M0,3800 C200,3730 300,3920 420,3740 C500,3630 360,3480 210,3510 C80,3520 0,3610 0,3800 Z" fill="url(#pk_greenHill)" opacity="0.78" />
      <path d="M600,4200 C510,3980 440,3870 540,3720 C600,3660 600,4200 600,4200 Z" fill="url(#pk_greenHill)" opacity="0.84" />
      <path d="M0,3000 C150,2920 280,3050 420,2960 C520,2880 600,2950 600,3050 L600,3400 L0,3400 Z" fill="url(#pk_greenHill)" opacity="0.68" />
      <path d="M0,1800 C180,1720 320,1860 480,1750 C550,1700 600,1750 600,1820 L600,2200 L0,2200 Z" fill="url(#pk_greenHill)" opacity="0.7" />
      <path d="M0,620 C160,540 340,660 520,560 C560,535 600,555 600,590 L600,1120 L0,1120 Z" fill="url(#pk_greenHill)" opacity="0.64" />

      {/* 2. Winding Blue Lagoon River & Twin Waterfalls */}
      <path
        d="M 580,4200 C 480,4100 350,4050 350,3900 C 350,3750 500,3650 480,3500 C 460,3350 300,3350 240,3250 C 180,3150 160,2950 250,2850 C 340,2750 420,2700 420,2550 C 420,2400 300,2350 250,2250 C 200,2150 220,1950 320,1850 C 420,1750 500,1650 460,1500 C 420,1350 280,1350 250,1200 C 220,1050 350,950 380,800 C 410,650 280,550 260,400 C 240,250 320,150 300,0 L 380,0 C 400,150 320,250 340,400 C 360,550 490,650 460,800 C 430,950 300,1050 330,1200 C 360,1350 500,1350 540,1500 C 580,1650 500,1750 400,1850 C 300,1950 280,2150 330,2250 C 380,2350 500,2400 500,2550 C 500,2700 420,2750 330,2850 C 240,2950 260,3150 320,3250 C 380,3350 540,3350 560,3500 C 580,3650 430,3750 430,3900 C 430,4050 560,4100 600,4200 Z"
        fill="url(#pk_streamGrad)"
      />

      {/* Grand Keyboard Bridge Over River */}
      <g transform="translate(225, 2210) rotate(-8)">
        <path d="M0,34 Q80,6 160,34 L160,64 Q80,36 0,64 Z" fill="#FFFBF7" stroke="#594EAD" strokeWidth="2.5" />
        {[18, 36, 68, 86, 104, 134].map((kx, idx) => (
          <rect key={idx} x={kx} y="22" width="9" height="20" rx="2" fill="#594EAD" />
        ))}
        <path d="M0,26 Q80,-2 160,26" fill="none" stroke="#F6D781" strokeWidth="3.5" />
      </g>

      {/* Fantasy Piano Cottage */}
      <g id="pk_petalCottage" transform="translate(55, 3810)">
        <rect x="20" y="54" width="98" height="58" rx="10" fill="#FFFBF7" stroke="#F99E85" strokeWidth="2" />
        <path d="M8,58 Q40,14 69,2 Q98,14 130,58 Z" fill="#F4607B" />
        <path d="M24,48 Q48,18 69,10 Q90,18 114,48 Z" fill="#F99E85" />
        <circle cx="69" cy="0" r="7" fill="#F6D781" filter="url(#pk_starGlow)" />
        <g transform="translate(48, 102)">
          <rect x="0" y="0" width="42" height="16" rx="2" fill="#FFFFFF" stroke="#594EAD" strokeWidth="1" />
          <rect x="7" y="0" width="5" height="10" fill="#594EAD" />
          <rect x="17" y="0" width="5" height="10" fill="#594EAD" />
          <rect x="30" y="0" width="5" height="10" fill="#594EAD" />
        </g>
      </g>

      {/* Cherry Blossom Trees */}
      <CherryBlossomTree x={85} y={3320} scale={0.95} variant="rose" />
      <CherryBlossomTree x={515} y={2880} scale={1} variant="peach" />
      <CherryBlossomTree x={90} y={1750} scale={0.95} variant="blush" />
      <CherryBlossomTree x={515} y={1180} scale={1} variant="rose" />

      {/* Pink & Plum Piano Castle at Summit */}
      <g id="pk_castle" transform="translate(190, 95)">
        <circle cx="110" cy="36" r="125" fill="url(#pk_activeAura)" opacity="0.55" />
        <rect x="18" y="38" width="34" height="74" rx="5" fill="url(#pk_stoneTop)" />
        <polygon points="12,40 35,-6 58,40" fill="#F4607B" />
        <rect x="168" y="38" width="34" height="74" rx="5" fill="url(#pk_stoneTop)" />
        <polygon points="162,40 185,-6 208,40" fill="#F4607B" />
        <rect x="52" y="18" width="116" height="94" rx="8" fill="url(#pk_stoneTop)" stroke="#FFFFFF" strokeWidth="2" />
        <polygon points="42,20 110,-58 178,20" fill="#594EAD" />
        <circle cx="110" cy="-62" r="8" fill="url(#pk_goldStar)" filter="url(#pk_starGlow)" />
        {/* Piano Key Balcony */}
        <rect x="70" y="36" width="80" height="16" rx="3" fill="#FFFFFF" />
        {[80, 92, 114, 126, 138].map((kx, idx) => (
          <rect key={idx} x={kx} y="36" width="6" height="10" fill="#594EAD" />
        ))}
        <path d="M92,74 C92,58 128,58 128,74 L128,112 L92,112 Z" fill="url(#pk_goldStar)" />
      </g>

      {/* Golden Journey Trail */}
      <path
        d="M 380,3950 C 400,3870 410,3830 420,3780 C 430,3700 440,3660 440,3600 C 440,3510 330,3490 310,3430 C 290,3370 190,3320 170,3260 C 160,3180 190,3140 200,3080 C 220,2990 330,2960 350,2900 C 380,2830 460,2800 480,2740 C 500,2660 500,2610 500,2560 C 500,2490 380,2460 360,2400 C 340,2330 210,2300 190,2240 C 180,2170 270,2140 290,2080 C 320,2010 410,1980 430,1920 C 450,1850 450,1800 450,1750 C 450,1670 290,1650 270,1590 C 250,1520 190,1490 170,1430 C 160,1360 260,1340 280,1280 C 310,1210 400,1180 420,1120 C 440,1050 440,1010 440,960 C 440,890 310,870 290,810 C 270,740 200,720 180,660 C 170,590 250,560 270,510 C 300,440 400,420 420,370 C 430,290 320,270 300,210"
        fill="none"
        stroke="url(#pk_goldStar)"
        strokeWidth="8"
        strokeDasharray="10 12"
        strokeLinecap="round"
        opacity="0.92"
      />

      {/* 24 Circular 3D Lesson Nodes (4 states: locked, available, in_progress, completed) */}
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

        return (
          <g
            key={lesson.id}
            id={`pk-node-${num}`}
            className="cursor-pointer transition-transform duration-200 hover:scale-105 active:scale-95"
            onClick={() => onSelectLesson(lesson)}
          >
            {(isCurrent || isAvailable || isInProgress) && (
              <circle
                cx={coord.x}
                cy={coord.y}
                r={radius + 14}
                fill={isInProgress ? 'rgba(90, 154, 214, 0.45)' : 'url(#pk_activeAura)'}
                className="animate-pulse"
              />
            )}

            <circle cx={coord.x} cy={coord.y + 6} r={radius} fill="#2D2654" opacity={isLocked ? 0.3 : 0.42} />

            <circle
              cx={coord.x}
              cy={coord.y}
              r={radius}
              fill={
                isCompleted
                  ? 'url(#pk_goldStar)'
                  : isInProgress
                  ? 'url(#pk_inProgressGrad)'
                  : isAvailable
                  ? 'url(#pk_coralPink)'
                  : 'rgba(89, 78, 173, 0.55)'
              }
              stroke={isInProgress ? '#5A9AD6' : isLocked ? 'rgba(255,255,255,0.35)' : '#FFFFFF'}
              strokeWidth={isInProgress ? 4.5 : 3.5}
              filter={isLocked ? undefined : 'url(#pk_dropShadow)'}
            />

            {!isLocked ? (
              <text
                x={coord.x}
                y={coord.y + 8}
                textAnchor="middle"
                fill={isCompleted ? '#2D2654' : '#FFFFFF'}
                fontWeight="900"
                fontSize={isBoss ? 25 : 22}
                fontFamily="system-ui, sans-serif"
              >
                {num}
              </text>
            ) : (
              <g transform={`translate(${coord.x - 9}, ${coord.y - 10})`}>
                <rect x="2" y="8" width="14" height="11" rx="2.5" fill="rgba(255,255,255,0.75)" />
                <path d="M5,8 L5,5 C5,2.2 13,2.2 13,5 L13,8" fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth="2.5" />
              </g>
            )}

            {isBoss && (
              <g transform={`translate(${coord.x - 13}, ${coord.y - 46})`}>
                <text fontSize="22" filter="url(#pk_starGlow)">👑</text>
              </g>
            )}

            {isCompleted && (
              <g id={`pk-stars-${num}`}>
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
                      filter={stars >= s ? 'url(#pk_starGlow)' : undefined}
                    />
                  </g>
                ))}
              </g>
            )}

            {isCurrent && (
              <g id="pk-vibe-mentor" transform={`translate(${coord.x + 48}, ${coord.y - 62})`}>
                <rect x="-8" y="-34" width="76" height="24" rx="8" fill="#FFFBF7" filter="url(#pk_dropShadow)" />
                <polygon points="12,-10 18,-4 22,-10" fill="#FFFBF7" />
                <text x="30" y="-18" textAnchor="middle" fill="#2D2654" fontSize="10" fontWeight="bold" fontFamily="sans-serif">
                  Let&apos;s play! ♫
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
