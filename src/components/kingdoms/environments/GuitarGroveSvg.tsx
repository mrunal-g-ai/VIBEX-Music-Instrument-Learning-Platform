/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * GuitarGroveSvg — Sunlit Spring Green & Dandelion Musical Woodland,
 * Acoustic Guitar Wood Bridges, Fretboard Stone Pathways,
 * Sound-Hole Treehouse Cottages & Glowing Musical Flowers.
 * Strictly harmonised with Official 6-Colour VIBEX Palette:
 * Dusty Red #F4607B | Dreamcicle #F99E85 | Dandelion #F6D781
 * Spring Green #78C681 | Blue Lagoon #5A9AD6 | Plum Purple #594EAD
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

interface BackdropProps {
  height?: number;
  className?: string;
}

const SoundholeTreehouse: React.FC<{ x: number; y: number; scale?: number }> = ({
  x,
  y,
  scale = 1,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <ellipse cx="0" cy="112" rx="74" ry="18" fill="#2D2654" opacity="0.22" />
    {/* Acoustic Guitar Body Shaped Treehouse Trunk */}
    <path
      d="M-38,110 C-68,108 -72,62 -46,42 C-58,18 -46,-14 -20,-22 L20,-22 C46,-14 58,18 46,42 C72,62 68,108 38,110 Z"
      fill="#F99E85"
      stroke="#594EAD"
      strokeOpacity="0.35"
      strokeWidth="3"
    />
    {/* Warm Dandelion Wood Grain Highlight */}
    <path
      d="M-28,102 C-50,98 -54,64 -32,46 C-42,24 -34,-4 -14,-12 L14,-12 C34,-4 42,24 32,46 C54,64 50,98 28,102 Z"
      fill="#F6D781"
      opacity="0.58"
    />
    {/* Rosette & Glowing Sound-Hole Doorway */}
    <circle cx="0" cy="36" r="27" fill="#594EAD" stroke="#F6D781" strokeWidth="4.5" />
    <circle cx="0" cy="36" r="19" fill="#F6D781" opacity="0.92" />
    <circle cx="0" cy="36" r="11" fill="#FFFBF7" opacity="0.7" />
    {/* Acoustic Bridge Porch */}
    <rect x="-28" y="76" width="56" height="12" rx="4" fill="#594EAD" />
    <rect x="-22" y="80" width="44" height="4" rx="2" fill="#FFFBF7" />
    {/* Lush Spring Green Canopy Roof */}
    <circle cx="-42" cy="-34" r="34" fill="#5CA965" />
    <circle cx="42" cy="-32" r="32" fill="#5CA965" />
    <circle cx="0" cy="-54" r="46" fill="#78C681" />
    <circle cx="-18" cy="-56" r="24" fill="#A6E3AC" opacity="0.78" />
    <circle cx="22" cy="-48" r="20" fill="#F6D781" opacity="0.32" />
    {/* Hanging Firefly Lantern */}
    <line x1="48" y1="-8" x2="48" y2="12" stroke="#594EAD" strokeWidth="2" />
    <circle cx="48" cy="16" r="6.5" fill="#F6D781" />
    <circle cx="48" cy="16" r="11" fill="#F6D781" opacity="0.3" />
  </g>
);

const GlowingMusicalFlower: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x}, ${y})`}>
    <circle cx="0" cy="0" r="22" fill="#F6D781" opacity="0.22" />
    <path d="M0,18 L0,0" stroke="#78C681" strokeWidth="3.5" strokeLinecap="round" />
    <ellipse cx="-8" cy="10" rx="7" ry="3.5" fill="#78C681" transform="rotate(-24 -8 10)" />
    <ellipse cx="8" cy="11" rx="7" ry="3.5" fill="#78C681" transform="rotate(24 8 11)" />
    {/* Guitar-pick shaped petals */}
    <circle cx="-7" cy="-4" r="6" fill="#F4607B" />
    <circle cx="7" cy="-4" r="6" fill="#F99E85" />
    <circle cx="0" cy="-10" r="6" fill="#F6D781" />
    <circle cx="0" cy="-3" r="4" fill="#FFFBF7" />
    <text x="12" y="-12" fontSize="16" fill="#F6D781" fontWeight="bold">♪</text>
  </g>
);

const SunlitWoodlandTree: React.FC<{ x: number; y: number; scale?: number }> = ({
  x,
  y,
  scale = 1,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <ellipse cx="0" cy="54" rx="44" ry="12" fill="#2D2654" opacity="0.2" />
    <rect x="-10" y="-8" width="20" height="60" rx="6" fill="#F99E85" />
    <rect x="-4" y="-8" width="8" height="60" fill="#594EAD" opacity="0.35" />
    {/* Fretboard lines subtly carved into trunk */}
    <line x1="-10" y1="8" x2="10" y2="8" stroke="#FFFBF7" strokeWidth="1.5" opacity="0.7" />
    <line x1="-10" y1="22" x2="10" y2="22" stroke="#FFFBF7" strokeWidth="1.5" opacity="0.7" />
    <line x1="-10" y1="36" x2="10" y2="36" stroke="#FFFBF7" strokeWidth="1.5" opacity="0.7" />
    <circle cx="-26" cy="-18" r="28" fill="#5CA965" />
    <circle cx="28" cy="-16" r="26" fill="#5CA965" />
    <circle cx="0" cy="-38" r="38" fill="#78C681" />
    <circle cx="-14" cy="-42" r="20" fill="#A6E3AC" opacity="0.82" />
    <circle cx="16" cy="-34" r="14" fill="#F6D781" opacity="0.45" />
  </g>
);

/**
 * Full-bleed Sunlit Guitar Grove Backdrop for VibexUnityWorldExplorer (1000 × 3480).
 */
export const GuitarGroveBackdropSvg: React.FC<BackdropProps> = ({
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
      <linearGradient id="ggb_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#F6D781" stopOpacity="0.88" />
        <stop offset="16%" stopColor="#F99E85" stopOpacity="0.65" />
        <stop offset="36%" stopColor="#78C681" />
        <stop offset="72%" stopColor="#5AA866" />
        <stop offset="100%" stopColor="#3F824C" />
      </linearGradient>

      <linearGradient id="ggb_meadowBright" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#A6E3AC" />
        <stop offset="55%" stopColor="#78C681" />
        <stop offset="100%" stopColor="#549E5D" />
      </linearGradient>

      <linearGradient id="ggb_meadowWarm" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#8FD492" />
        <stop offset="100%" stopColor="#569B5E" />
      </linearGradient>

      <linearGradient id="ggb_brook" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#9BD2FA" />
        <stop offset="50%" stopColor="#5A9AD6" />
        <stop offset="100%" stopColor="#4279B8" />
      </linearGradient>

      <linearGradient id="ggb_wood" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#F6D781" />
        <stop offset="55%" stopColor="#F99E85" />
        <stop offset="100%" stopColor="#D67963" />
      </linearGradient>

      <radialGradient id="ggb_sunGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FFFBF7" stopOpacity="0.85" />
        <stop offset="45%" stopColor="#F6D781" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#F99E85" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* 1. Sunlit Golden-Emerald Woodland Sky & Canopy */}
    <rect x="0" y="0" width="1000" height={height} fill="#549E5D" />
    <rect x="0" y="0" width="1000" height={height} fill="url(#ggb_sky)" />

    {/* Golden Sunburst Beams at Summit */}
    <circle cx="500" cy="190" r="290" fill="url(#ggb_sunGlow)" />
    <g opacity="0.22">
      <polygon points="500,140 160,620 270,620" fill="#F6D781" />
      <polygon points="500,140 420,640 580,640" fill="#FFFBF7" />
      <polygon points="500,140 730,620 850,620" fill="#F6D781" />
    </g>

    {/* Soft Warm Clouds */}
    <g opacity="0.58">
      <ellipse cx="170" cy="112" rx="115" ry="30" fill="#FFFBF7" />
      <ellipse cx="830" cy="128" rx="125" ry="32" fill="#FFFBF7" />
    </g>

    {/* Distant Emerald & Plum Woodland Ridges */}
    <path d="M0,490 Q180,310 380,435 Q560,295 760,425 Q890,340 1000,440 L1000,720 L0,720 Z" fill="#594EAD" opacity="0.32" />

    {/* 2. SUMMIT ACOUSTIC AMPHITHEATRE & GRAND GUITAR PAVILION */}
    <g transform="translate(500, 240)">
      {/* Headstock Arch Frame */}
      <path d="M-155,148 Q-140,-45 0,-95 Q140,-45 155,148" fill="none" stroke="url(#ggb_wood)" strokeWidth="24" strokeLinecap="round" />
      {/* 6 Tuning Peg Finials along the Arch */}
      {[-125, -90, -52, 52, 90, 125].map((px, idx) => {
        const py = -12 - Math.cos((px / 150) * (Math.PI / 2)) * 70;
        return <circle key={idx} cx={px} cy={py} r="10" fill="#F6D781" stroke="#594EAD" strokeWidth="2.5" />;
      })}
      {/* Pavilion Soundhole Sanctuary */}
      <ellipse cx="0" cy="128" rx="158" ry="44" fill="url(#ggb_wood)" stroke="#FFFBF7" strokeWidth="3" />
      <circle cx="0" cy="48" r="56" fill="#594EAD" stroke="#F6D781" strokeWidth="6" />
      <circle cx="0" cy="48" r="40" fill="#F6D781" opacity="0.92" />
      {/* 6 Gleaming Vertical Guitar Strings */}
      {[-20, -12, -4, 4, 12, 20].map((sx, idx) => (
        <line key={idx} x1={sx} y1="-82" x2={sx} y2="144" stroke="#FFFBF7" strokeWidth="2" opacity="0.82" />
      ))}
      <circle cx="0" cy="-102" r="14" fill="#F4607B" stroke="#F6D781" strokeWidth="3" />
    </g>

    {/* 3. Layered Sunlit Spring Green Terraces */}
    <path d="M0,455 Q240,385 500,445 Q760,505 1000,425 L1000,1080 L0,1080 Z" fill="url(#ggb_meadowBright)" />
    <path d="M0,890 Q280,810 540,885 Q820,960 1000,855 L1000,1680 L0,1680 Z" fill="url(#ggb_meadowWarm)" opacity="0.86" />
    <path d="M0,1520 Q230,1430 500,1505 Q770,1580 1000,1475 L1000,2340 L0,2340 Z" fill="url(#ggb_meadowBright)" opacity="0.85" />
    <path d="M0,2180 Q270,2100 540,2175 Q810,2250 1000,2145 L1000,2980 L0,2980 Z" fill="url(#ggb_meadowWarm)" opacity="0.86" />
    <path d="M0,2820 Q250,2740 520,2815 Q790,2890 1000,2785 L1000,3480 L0,3480 Z" fill="url(#ggb_meadowBright)" opacity="0.9" />

    {/* 4. Winding Blue Lagoon Woodland Brook */}
    <path
      d="M0,1240 C220,1180 390,1340 580,1320 C760,1300 880,1200 1000,1245 L1000,1375 C870,1335 745,1435 565,1455 C375,1475 210,1320 0,1375 Z"
      fill="url(#ggb_brook)"
      opacity="0.9"
    />
    <path
      d="M0,2480 C210,2400 385,2560 595,2535 C785,2510 890,2415 1000,2455 L1000,2585 C880,2550 765,2645 575,2670 C370,2695 200,2540 0,2610 Z"
      fill="url(#ggb_brook)"
      opacity="0.88"
    />
    <path
      d="M15,1305 C215,1248 385,1405 575,1385 C755,1365 875,1268 990,1310"
      fill="none"
      stroke="#FFFBF7"
      strokeWidth="4.5"
      strokeDasharray="16 20"
      strokeLinecap="round"
      opacity="0.65"
    />
    <path
      d="M15,2545 C210,2470 385,2625 585,2602 C775,2580 885,2485 990,2520"
      fill="none"
      stroke="#FFFBF7"
      strokeWidth="4.5"
      strokeDasharray="16 20"
      strokeLinecap="round"
      opacity="0.65"
    />

    {/* 5. TWO ACOUSTIC GUITAR WOOD BRIDGES WITH 6 STRINGS & FRET BARS */}
    <g transform="translate(310, 1292) rotate(5)">
      <path d="M0,44 Q190,-10 380,44 L380,104 Q190,50 0,104 Z" fill="url(#ggb_wood)" stroke="#594EAD" strokeWidth="3" />
      {/* Fretboard Stone Inlay Planks */}
      {[1, 2, 3, 4, 5, 6, 7, 8].map((idx) => {
        const x = idx * 42;
        const arch = Math.sin((idx / 9) * Math.PI) * 24;
        return (
          <g key={`fr1-${idx}`}>
            <line x1={x} y1={42 - arch} x2={x} y2={102 - arch} stroke="#FFFBF7" strokeWidth="2.5" opacity="0.85" />
            {(idx === 3 || idx === 5 || idx === 7) && (
              <circle cx={x - 21} cy={72 - arch} r="5.5" fill="#FFFBF7" opacity="0.9" />
            )}
          </g>
        );
      })}
      {/* 6 Gleaming Guitar Strings Along Bridge Rail */}
      {[0, 1, 2, 3, 4, 5].map((s) => (
        <path
          key={`st1-${s}`}
          d={`M4,${32 + s * 3.5} Q190,${-20 + s * 3.5} 376,${32 + s * 3.5}`}
          fill="none"
          stroke="#F6D781"
          strokeWidth="1.5"
          opacity="0.85"
        />
      ))}
    </g>

    <g transform="translate(305, 2505) rotate(-5)">
      <path d="M0,44 Q195,-12 390,44 L390,104 Q195,48 0,104 Z" fill="url(#ggb_wood)" stroke="#594EAD" strokeWidth="3" />
      {[1, 2, 3, 4, 5, 6, 7, 8].map((idx) => {
        const x = idx * 43;
        const arch = Math.sin((idx / 9) * Math.PI) * 24;
        return (
          <g key={`fr2-${idx}`}>
            <line x1={x} y1={42 - arch} x2={x} y2={102 - arch} stroke="#FFFBF7" strokeWidth="2.5" opacity="0.85" />
            {(idx === 3 || idx === 5) && (
              <circle cx={x - 21} cy={72 - arch} r="5.5" fill="#F6D781" />
            )}
          </g>
        );
      })}
      {[0, 1, 2, 3, 4, 5].map((s) => (
        <path
          key={`st2-${s}`}
          d={`M4,${32 + s * 3.5} Q195,${-22 + s * 3.5} 386,${32 + s * 3.5}`}
          fill="none"
          stroke="#FFFBF7"
          strokeWidth="1.5"
          opacity="0.82"
        />
      ))}
    </g>

    {/* 6. FRETBOARD STONE PATHWAY MARKERS */}
    {[
      [215, 760], [785, 1020], [185, 1740], [815, 2060], [195, 2940], [805, 3160],
    ].map(([sx, sy], idx) => (
      <g key={`fstone-${idx}`} transform={`translate(${sx}, ${sy})`}>
        <ellipse cx="0" cy="0" rx="44" ry="18" fill="#FFFBF7" opacity="0.55" stroke="#F6D781" strokeWidth="2" />
        <line x1="-22" y1="-12" x2="-22" y2="12" stroke="#594EAD" strokeOpacity="0.35" strokeWidth="2" />
        <line x1="22" y1="-12" x2="22" y2="12" stroke="#594EAD" strokeOpacity="0.35" strokeWidth="2" />
        <circle cx="0" cy="0" r="4.5" fill="#F4607B" opacity="0.7" />
      </g>
    ))}

    {/* 7. SOUND-HOLE TREEHOUSE COTTAGES & WOODLAND TREES */}
    <SoundholeTreehouse x={142} y={1940} scale={1.08} />
    <SoundholeTreehouse x={858} y={2910} scale={1.05} />
    <SoundholeTreehouse x={852} y={840} scale={0.95} />

    <SunlitWoodlandTree x={115} y={620} scale={1.25} />
    <SunlitWoodlandTree x={885} y={1620} scale={1.2} />
    <SunlitWoodlandTree x={110} y={2720} scale={1.22} />
    <SunlitWoodlandTree x={140} y={3290} scale={1.15} />
    <SunlitWoodlandTree x={865} y={3310} scale={1.18} />

    {/* 8. GLOWING MUSICAL FLOWERS */}
    <GlowingMusicalFlower x={190} y={1040} />
    <GlowingMusicalFlower x={820} y={1490} />
    <GlowingMusicalFlower x={200} y={2240} />
    <GlowingMusicalFlower x={805} y={2320} />
    <GlowingMusicalFlower x={235} y={3160} />
    <GlowingMusicalFlower x={765} y={3230} />
  </svg>
);

/**
 * Interactive GuitarGroveSvg (used by MusicalKingdomAdventureView).
 */
export const GuitarGroveSvg: React.FC<GuitarGroveSvgProps> = ({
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
        <linearGradient id="gg_skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F6D781" />
          <stop offset="18%" stopColor="#F99E85" />
          <stop offset="45%" stopColor="#78C681" />
          <stop offset="100%" stopColor="#4F9658" />
        </linearGradient>

        <linearGradient id="gg_streamGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9ED2FF" />
          <stop offset="50%" stopColor="#5A9AD6" />
          <stop offset="100%" stopColor="#3F78B5" />
        </linearGradient>

        <linearGradient id="gg_woodGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F6D781" />
          <stop offset="100%" stopColor="#F99E85" />
        </linearGradient>

        <linearGradient id="gg_goldStar" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF0B8" />
          <stop offset="50%" stopColor="#F6D781" />
          <stop offset="100%" stopColor="#F99E85" />
        </linearGradient>

        <linearGradient id="gg_availableNode" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F4607B" />
          <stop offset="100%" stopColor="#F99E85" />
        </linearGradient>

        <linearGradient id="gg_inProgressNode" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#5A9AD6" />
          <stop offset="100%" stopColor="#594EAD" />
        </linearGradient>

        <radialGradient id="gg_sunAura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(246, 215, 129, 0.85)" />
          <stop offset="60%" stopColor="rgba(249, 158, 133, 0.3)" />
          <stop offset="100%" stopColor="rgba(120, 198, 129, 0)" />
        </radialGradient>

        <filter id="gg_dropShadow" x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="6" stdDeviation="5" floodColor="#2D2654" floodOpacity="0.4" />
        </filter>
        <filter id="gg_goldGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="#F6D781" floodOpacity="0.85" />
        </filter>
      </defs>

      {/* 1. Sunlit Spring Green Woodland Terrain */}
      <rect x="0" y="0" width="600" height="4200" fill="url(#gg_skyGrad)" />
      <path d="M0,4200 C150,4090 280,4150 400,4200 L0,4200 Z" fill="#78C681" />
      <path d="M0,3800 C200,3730 320,3920 440,3740 C520,3630 380,3480 230,3510 C100,3520 0,3610 0,3800 Z" fill="#8ED696" opacity="0.82" />
      <path d="M0,3000 C150,2920 280,3050 420,2960 C520,2880 600,2950 600,3050 L600,3400 L0,3400 Z" fill="#5EA867" opacity="0.55" />
      <path d="M0,1800 C180,1720 320,1860 480,1750 C550,1700 600,1750 600,1820 L600,2200 L0,2200 Z" fill="#8ED696" opacity="0.6" />

      {/* 2. Blue Lagoon Woodland Brook */}
      <path
        d="M 580,4200 C 480,4100 350,4050 350,3900 C 350,3750 500,3650 480,3500 C 460,3350 300,3350 240,3250 C 180,3150 160,2950 250,2850 C 340,2750 420,2700 420,2550 C 420,2400 300,2350 250,2250 C 200,2150 220,1950 320,1850 C 420,1750 500,1650 460,1500 C 420,1350 280,1350 250,1200 C 220,1050 350,950 380,800 C 410,650 280,550 260,400 C 240,250 320,150 300,0 L 380,0 C 400,150 320,250 340,400 C 360,550 490,650 460,800 C 430,950 300,1050 330,1200 C 360,1350 500,1350 540,1500 C 580,1650 500,1750 400,1850 C 300,1950 280,2150 330,2250 C 380,2350 500,2400 500,2550 C 500,2700 420,2750 330,2850 C 240,2950 260,3150 320,3250 C 380,3350 540,3350 560,3500 C 580,3650 430,3750 430,3900 C 430,4050 560,4100 600,4200 Z"
        fill="url(#gg_streamGrad)"
      />

      {/* 3. Guitar Grove Landmarks */}
      <SoundholeTreehouse x={115} y={3880} scale={0.78} />
      <SoundholeTreehouse x={485} y={2720} scale={0.75} />

      {/* Acoustic Guitar Wood Bridge */}
      <g id="gg_stringBridge" transform="translate(355, 3525)">
        <path d="M0,32 Q60,0 120,32 L120,58 Q60,26 0,58 Z" fill="url(#gg_woodGrad)" stroke="#594EAD" strokeWidth="2.5" />
        {[38, 42, 46, 50].map((sy, idx) => (
          <line key={idx} x1="6" y1={sy} x2="114" y2={sy} stroke="#FFFBF7" strokeWidth="1.4" />
        ))}
      </g>

      <GlowingMusicalFlower x={110} y={3380} />
      <GlowingMusicalFlower x={495} y={1940} />
      <SunlitWoodlandTree x={95} y={2260} scale={0.95} />
      <SunlitWoodlandTree x={505} y={1220} scale={0.95} />

      {/* Summit Concert Grove Pavilion */}
      <g id="gg_concertStage" transform="translate(170, 95)">
        <circle cx="130" cy="40" r="115" fill="url(#gg_sunAura)" />
        <ellipse cx="130" cy="105" rx="118" ry="36" fill="url(#gg_woodGrad)" stroke="#FFFBF7" strokeWidth="3" />
        <path d="M55,75 Q130,-35 205,75" stroke="#F4607B" strokeWidth="9" fill="none" strokeLinecap="round" />
        <circle cx="130" cy="48" r="28" fill="#594EAD" stroke="#F6D781" strokeWidth="4" />
        <circle cx="130" cy="48" r="18" fill="#F6D781" />
      </g>

      {/* 4. Golden Fretboard Trail */}
      <path
        d="M 380,3950 C 400,3870 410,3830 420,3780 C 430,3700 440,3660 440,3600 C 440,3510 330,3490 310,3430 C 290,3370 190,3320 170,3260 C 160,3180 190,3140 200,3080 C 220,2990 330,2960 350,2900 C 380,2830 460,2800 480,2740 C 500,2660 500,2610 500,2560 C 500,2490 380,2460 360,2400 C 340,2330 210,2300 190,2240 C 180,2170 270,2140 290,2080 C 320,2010 410,1980 430,1920 C 450,1850 450,1800 450,1750 C 450,1670 290,1650 270,1590 C 250,1520 190,1490 170,1430 C 160,1360 260,1340 280,1280 C 310,1210 400,1180 420,1120 C 440,1050 440,1010 440,960 C 440,890 310,870 290,810 C 270,740 200,720 180,660 C 170,590 250,560 270,510 C 300,440 400,420 420,370 C 430,290 320,270 300,210"
        fill="none"
        stroke="url(#gg_goldStar)"
        strokeWidth="8"
        strokeDasharray="10 12"
        strokeLinecap="round"
        opacity="0.92"
      />

      {/* 5. 24 Lesson Nodes (4 states) */}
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
            id={`gg-node-${num}`}
            className="cursor-pointer transition-transform duration-200 hover:scale-105 active:scale-95"
            onClick={() => onSelectLesson(lesson)}
          >
            {(isCurrent || isAvailable || isInProgress) && (
              <circle
                cx={coord.x}
                cy={coord.y}
                r={radius + 14}
                fill={isInProgress ? 'rgba(90, 154, 214, 0.45)' : 'url(#gg_sunAura)'}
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
                  ? 'url(#gg_goldStar)'
                  : isInProgress
                  ? 'url(#gg_inProgressNode)'
                  : isAvailable
                  ? 'url(#gg_availableNode)'
                  : 'rgba(89, 78, 173, 0.55)'
              }
              stroke={isInProgress ? '#5A9AD6' : isLocked ? 'rgba(255,255,255,0.35)' : '#FFFFFF'}
              strokeWidth={isInProgress ? 4.5 : 3.5}
              filter={isLocked ? undefined : 'url(#gg_dropShadow)'}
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
                <text fontSize="22" filter="url(#gg_goldGlow)">👑</text>
              </g>
            )}
            {isCompleted && (
              <g id={`gg-stars-${num}`}>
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
                      filter={stars >= s ? 'url(#gg_goldGlow)' : undefined}
                    />
                  </g>
                ))}
              </g>
            )}
            {isCurrent && (
              <g id="gg-vibe-mentor" transform={`translate(${coord.x + 48}, ${coord.y - 62})`}>
                <rect x="-8" y="-34" width="84" height="24" rx="8" fill="#FFFBF7" filter="url(#gg_dropShadow)" />
                <polygon points="12,-10 18,-4 22,-10" fill="#FFFBF7" />
                <text x="34" y="-18" textAnchor="middle" fill="#2D2654" fontSize="10" fontWeight="bold" fontFamily="sans-serif">
                  Strum with me! 🎸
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
