/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * VibexUnityWorldExplorer — Redesigned Fantasy Adventure Map Screen
 * Official 6-Colour Palette:
 * Dusty Red #F4607B | Dreamcicle #F99E85 | Dandelion #F6D781
 * Spring Green #78C681 | Blue Lagoon #5A9AD6 | Plum Purple #594EAD
 */

import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { InstrumentType } from '../../types/vibex';
import { useInstrument } from '../../contexts/InstrumentContext';
import { UnifiedKingdomProgressService } from '../../services/unifiedKingdomProgressService';
import {
  resolveMapLessonNodes,
  ResolvedMapLessonNode,
} from '../../services/mapLessonResolver';
import { MapLessonExperienceView } from './MapLessonExperienceView';
import { VibexMentorAvatar } from '../common/VibexMentorAvatar';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Clock,
  Compass,
  Lock,
  Map as MapIcon,
  Play,
  Sparkles,
  Star,
  X,
  Zap,
} from 'lucide-react';

interface VibexUnityWorldExplorerProps {
  activeInstrument: InstrumentType;
  onNavigateToPractice?: () => void;
}

interface WorldMeta {
  id: InstrumentType;
  label: string;
  worldName: string;
  mentorName: string;
  icon: string;
  tagline: string;
}

const WORLDS: WorldMeta[] = [
  {
    id: 'keyboard',
    label: 'Piano',
    worldName: 'Piano Kingdom',
    mentorName: 'Vibe',
    icon: '🎹',
    tagline: 'Cherry Blossom Castle & Ivory Path',
  },
  {
    id: 'guitar',
    label: 'Guitar',
    worldName: 'Guitar Grove',
    mentorName: 'Vibe',
    icon: '🎸',
    tagline: 'Emerald Forest & Resonant Brook',
  },
  {
    id: 'violin',
    label: 'Violin',
    worldName: 'Violin Valley',
    mentorName: 'Echo',
    icon: '🎻',
    tagline: 'Twilight Peaks & Melodic Falls',
  },
  {
    id: 'bansuri',
    label: 'Bansuri',
    worldName: 'Bansuri Bay',
    mentorName: 'Echo',
    icon: '🪈',
    tagline: 'Lotus Lagoon & Bamboo Breezes',
  },
];

const WORLD_MAP: Record<InstrumentType, WorldMeta> = WORLDS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<InstrumentType, WorldMeta>
);

const MAP_CANVAS_HEIGHT = 3480;
const MAP_PATH_VIEWBOX_W = 1000;

interface PositionedMapNode {
  node: ResolvedMapLessonNode;
  xPercent: number; // 22..78
  yPx: number;      // 500..3320 (node 1 at bottom -> node 24 at summit)
}

function computeResponsiveNodePositions(
  nodes: ResolvedMapLessonNode[]
): PositionedMapNode[] {
  const sorted = [...nodes].sort((a, b) => a.lessonNumber - b.lessonNumber);
  const count = Math.max(sorted.length - 1, 1);

  return sorted.map((node, index) => {
    const t = index / count; // 0 = Lesson 1 (bottom), 1 = Lesson 24 (top near castle)
    const normalizedOffset = (node.x - 450) / 145; // roughly -1..+1 from resolver S-curve
    const xPercent = Math.max(22, Math.min(78, 50 + normalizedOffset * 26));
    const yPx = Math.round(3320 - t * 2810);
    return { node, xPercent, yPx };
  });
}

function buildSmoothSvgPath(points: { x: number; y: number }[]): string {
  if (points.length === 0) return '';
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;

  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1];
    const curr = points[i];
    const midY = (prev.y + curr.y) / 2;
    d += ` C ${prev.x} ${midY}, ${curr.x} ${midY}, ${curr.x} ${curr.y}`;
  }
  return d;
}

/* ──────────────────────────────────────────────────────────────────────────
 * Illustrated Fantasy Background Scenes (harmonized with official 6-colour palette)
 * ────────────────────────────────────────────────────────────────────────── */

const CherryBlossomTree: React.FC<{
  x: number;
  y: number;
  scale?: number;
  tint?: 'pink' | 'coral' | 'lavender';
}> = ({ x, y, scale = 1, tint = 'pink' }) => {
  const palette =
    tint === 'coral'
      ? { main: '#F99E85', dark: '#F4607B', light: '#FFD4C6' }
      : tint === 'lavender'
      ? { main: '#E8B4E8', dark: '#C490D1', light: '#FBE4FB' }
      : { main: '#F69AB6', dark: '#F4607B', light: '#FFD6E6' };

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Soft shadow on grass */}
      <ellipse cx="0" cy="48" rx="44" ry="12" fill="#2D2654" opacity="0.22" />
      {/* Curved trunk & branches */}
      <path
        d="M-7,46 Q-4,15 -2,-8 L6,-8 Q8,15 11,46 Z"
        fill="#6D4C6E"
      />
      <path d="M-2,6 L-24,-12" stroke="#6D4C6E" strokeWidth="6" strokeLinecap="round" />
      <path d="M5,4 L26,-10" stroke="#6D4C6E" strokeWidth="5" strokeLinecap="round" />
      {/* Cherry blossom canopy (layered fluffy circles) */}
      <circle cx="-26" cy="-22" r="28" fill={palette.dark} opacity="0.88" />
      <circle cx="28" cy="-18" r="26" fill={palette.dark} opacity="0.85" />
      <circle cx="0" cy="-38" r="36" fill={palette.main} opacity="0.95" />
      <circle cx="-18" cy="-34" r="22" fill={palette.light} opacity="0.82" />
      <circle cx="18" cy="-32" r="20" fill={palette.light} opacity="0.78" />
      {/* Blossom highlight dots */}
      <circle cx="-12" cy="-46" r="5" fill="#FFFFFF" opacity="0.7" />
      <circle cx="12" cy="-44" r="4" fill="#FFFFFF" opacity="0.65" />
      <circle cx="-30" cy="-16" r="4" fill="#FFFFFF" opacity="0.6" />
      <circle cx="26" cy="-14" r="4.5" fill="#FFFFFF" opacity="0.6" />
      <circle cx="2" cy="-24" r="5" fill="#F6D781" opacity="0.45" />
    </g>
  );
};

const MeadowFlowerCluster: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x}, ${y})`}>
    <circle cx="0" cy="0" r="6" fill="#F4607B" opacity="0.9" />
    <circle cx="0" cy="0" r="2.2" fill="#F6D781" />
    <circle cx="15" cy="7" r="5" fill="#F6D781" opacity="0.9" />
    <circle cx="15" cy="7" r="2" fill="#FFFFFF" />
    <circle cx="-12" cy="9" r="5.5" fill="#F99E85" opacity="0.9" />
    <circle cx="-12" cy="9" r="2" fill="#FFFFFF" />
    <circle cx="6" cy="-11" r="4.5" fill="#FFFFFF" opacity="0.85" />
  </g>
);

const PianoKingdomScene: React.FC = () => (
  <svg
    viewBox={`0 0 ${MAP_PATH_VIEWBOX_W} ${MAP_CANVAS_HEIGHT}`}
    className="absolute inset-0 w-full h-full pointer-events-none"
    preserveAspectRatio="xMidYMid slice"
    aria-hidden="true"
  >
    <defs>
      {/* Pastel pink/purple magical sky gradient */}
      <linearGradient id="pkSkyGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#E8B4E8" />
        <stop offset="28%" stopColor="#C490D1" />
        <stop offset="68%" stopColor="#7B5FB8" />
        <stop offset="100%" stopColor="#594EAD" />
      </linearGradient>

      {/* Rolling green hills gradient */}
      <linearGradient id="pkHillLight" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#94D89B" />
        <stop offset="100%" stopColor="#78C681" />
      </linearGradient>
      <linearGradient id="pkHillDeep" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#78C681" />
        <stop offset="100%" stopColor="#4F9A5C" />
      </linearGradient>

      {/* Pink cherry-blossom castle gradient */}
      <linearGradient id="pkCastleWall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFD1E6" />
        <stop offset="55%" stopColor="#F8A4C4" />
        <stop offset="100%" stopColor="#D97BB0" />
      </linearGradient>
      <linearGradient id="pkCastleRoof" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#F4607B" />
        <stop offset="100%" stopColor="#B84B82" />
      </linearGradient>

      {/* Waterfall & Lagoon stream gradient */}
      <linearGradient id="pkWaterfallGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#9ED2FF" />
        <stop offset="45%" stopColor="#5A9AD6" />
        <stop offset="100%" stopColor="#4A7EC7" />
      </linearGradient>

      {/* Castle Halo */}
      <radialGradient id="pkCastleAura" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FFF0F7" stopOpacity="0.65" />
        <stop offset="60%" stopColor="#F99E85" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#E8B4E8" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* 1. Sky backdrop */}
    <rect x="0" y="0" width="1000" height={MAP_CANVAS_HEIGHT} fill="url(#pkSkyGrad)" />

    {/* 2. Dreamy clouds & twilight stars in upper sky */}
    <g opacity="0.55">
      <ellipse cx="160" cy="140" rx="115" ry="34" fill="#FFFFFF" />
      <ellipse cx="215" cy="126" rx="75" ry="26" fill="#FFFFFF" />
      <ellipse cx="835" cy="180" rx="125" ry="36" fill="#FFFFFF" />
      <ellipse cx="770" cy="165" rx="75" ry="24" fill="#FFFFFF" />
      <ellipse cx="500" cy="95" rx="150" ry="32" fill="#FFE6F4" opacity="0.6" />
    </g>
    {[
      [110, 75, 4], [260, 58, 3.5], [380, 90, 3], [650, 66, 4],
      [790, 96, 3.5], [910, 68, 4], [140, 270, 3], [880, 290, 3.5],
    ].map(([cx, cy, r], i) => (
      <circle key={`star-${i}`} cx={cx} cy={cy} r={r} fill="#F6D781" opacity="0.8" />
    ))}

    {/* 3. Distant lavender mountain silhouettes */}
    <path
      d="M0,520 Q170,320 350,470 Q510,290 690,465 Q850,330 1000,485 L1000,720 L0,720 Z"
      fill="#9F78C8"
      opacity="0.45"
    />

    {/* 4. Pink Cherry Blossom Castle at Summit */}
    <g transform="translate(500, 240)">
      <circle cx="0" cy="20" r="220" fill="url(#pkCastleAura)" />

      {/* Outer left & right tall spires */}
      <rect x="-155" y="10" width="54" height="170" rx="6" fill="url(#pkCastleWall)" />
      <polygon points="-163,12 -128,-74 -93,12" fill="url(#pkCastleRoof)" />
      <line x1="-128" y1="-74" x2="-128" y2="-104" stroke="#F6D781" strokeWidth="4" />
      <polygon points="-128,-104 -102,-94 -128,-84" fill="#F6D781" />

      <rect x="101" y="10" width="54" height="170" rx="6" fill="url(#pkCastleWall)" />
      <polygon points="93,12 128,-74 163,12" fill="url(#pkCastleRoof)" />
      <line x1="128" y1="-74" x2="128" y2="-104" stroke="#F6D781" strokeWidth="4" />
      <polygon points="128,-104 154,-94 128,-84" fill="#F6D781" />

      {/* Mid-inner turrets */}
      <rect x="-98" y="-12" width="60" height="192" rx="6" fill="#FBB3D1" />
      <polygon points="-106,-10 -68,-96 -30,-10" fill="url(#pkCastleRoof)" />
      <rect x="38" y="-12" width="60" height="192" rx="6" fill="#FBB3D1" />
      <polygon points="30,-10 68,-96 106,-10" fill="url(#pkCastleRoof)" />

      {/* Central Grand Spire */}
      <rect x="-46" y="-52" width="92" height="232" rx="8" fill="url(#pkCastleWall)" />
      <polygon points="-58,-50 0,-158 58,-50" fill="url(#pkCastleRoof)" />
      <line x1="0" y1="-158" x2="0" y2="-194" stroke="#F6D781" strokeWidth="4.5" />
      <polygon points="0,-194 34,-182 0,-170" fill="#F6D781" />

      {/* Main Castle Curtain Wall */}
      <rect x="-135" y="70" width="270" height="120" rx="10" fill="#FFD3E7" />

      {/* Piano-Key Balcony Frieze */}
      <g transform="translate(-84, 78)">
        <rect x="0" y="0" width="168" height="24" rx="4" fill="#FFFFFF" opacity="0.95" />
        {[14, 34, 74, 94, 114, 150].map((kx, idx) => (
          <rect key={idx} x={kx} y="0" width="11" height="15" rx="2" fill="#594EAD" />
        ))}
      </g>

      {/* Glowing Arched Castle Windows & Gate */}
      <path d="M-28,190 L-28,136 A28,28 0 0,1 28,136 L28,190 Z" fill="#594EAD" />
      <path d="M-20,190 L-20,142 A20,20 0 0,1 20,142 L20,190 Z" fill="#F6D781" opacity="0.92" />
      <ellipse cx="0" cy="-6" rx="14" ry="20" fill="#F6D781" opacity="0.9" />
      <ellipse cx="-68" cy="30" rx="10" ry="15" fill="#F6D781" opacity="0.85" />
      <ellipse cx="68" cy="30" rx="10" ry="15" fill="#F6D781" opacity="0.85" />
      <ellipse cx="-128" cy="52" rx="9" ry="13" fill="#F6D781" opacity="0.8" />
      <ellipse cx="128" cy="52" rx="9" ry="13" fill="#F6D781" opacity="0.8" />
    </g>

    {/* 5. Layered Rolling Green Hills descending the entire valley */}
    <path
      d="M0,455 Q230,385 500,445 Q770,505 1000,425 L1000,980 L0,980 Z"
      fill="url(#pkHillLight)"
      opacity="0.88"
    />
    <path
      d="M0,690 Q280,610 540,685 Q820,760 1000,660 L1000,1520 L0,1520 Z"
      fill="url(#pkHillDeep)"
      opacity="0.72"
    />
    <path
      d="M0,1260 Q240,1170 500,1245 Q760,1320 1000,1215 L1000,2080 L0,2080 Z"
      fill="url(#pkHillLight)"
      opacity="0.62"
    />
    <path
      d="M0,1850 Q260,1760 520,1840 Q800,1920 1000,1810 L1000,2680 L0,2680 Z"
      fill="url(#pkHillDeep)"
      opacity="0.65"
    />
    <path
      d="M0,2450 Q220,2365 500,2440 Q780,2515 1000,2410 L1000,3480 L0,3480 Z"
      fill="url(#pkHillLight)"
      opacity="0.58"
    />
    <path
      d="M0,3020 Q280,2940 540,3020 Q800,3100 1000,2990 L1000,3480 L0,3480 Z"
      fill="url(#pkHillDeep)"
      opacity="0.65"
    />

    {/* 6. Waterfall & Sparkling Blue Lagoon Stream (Right Cascade + Lower Brook) */}
    <g>
      {/* Upper Waterfall Cliff Drop */}
      <path
        d="M840,460 C855,540 830,660 850,765 L925,765 C910,655 930,545 910,460 Z"
        fill="url(#pkWaterfallGrad)"
        opacity="0.85"
      />
      {/* Wavy white waterfall lines */}
      <path
        d="M862,472 Q870,540 860,610 T868,750"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="5"
        strokeDasharray="16 14"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M892,482 Q884,555 896,625 T890,750"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="4"
        strokeDasharray="12 16"
        strokeLinecap="round"
        opacity="0.6"
      />
      {/* Splash pool */}
      <ellipse cx="885" cy="775" rx="74" ry="22" fill="#9ED2FF" opacity="0.65" />
      <ellipse cx="885" cy="775" rx="46" ry="12" fill="#FFFFFF" opacity="0.45" />

      {/* Mid-map Left Waterfall & Stream */}
      <path
        d="M65,1680 C85,1790 60,1920 82,2040 L148,2040 C130,1920 155,1790 132,1680 Z"
        fill="url(#pkWaterfallGrad)"
        opacity="0.78"
      />
      <path
        d="M90,1695 Q98,1780 88,1870 T96,2025"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="4.5"
        strokeDasharray="14 14"
        strokeLinecap="round"
        opacity="0.65"
      />
      <ellipse cx="115" cy="2048" rx="68" ry="20" fill="#9ED2FF" opacity="0.6" />

      {/* Lower-Right Lagoon Stream */}
      <path
        d="M860,2640 C810,2760 890,2900 845,3050 C815,3160 880,3310 925,3480 L1000,3480 L1000,2640 Z"
        fill="url(#pkWaterfallGrad)"
        opacity="0.52"
      />
      <path
        d="M895,2680 C860,2790 920,2920 885,3050 C860,3160 915,3300 945,3460"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="4"
        strokeDasharray="14 18"
        strokeLinecap="round"
        opacity="0.55"
      />
    </g>

    {/* 7. Cherry Blossom Trees framing the winding adventure path */}
    <CherryBlossomTree x={125} y={620} scale={1.25} tint="pink" />
    <CherryBlossomTree x={885} y={960} scale={1.15} tint="coral" />
    <CherryBlossomTree x={110} y={1180} scale={1.1} tint="lavender" />
    <CherryBlossomTree x={895} y={1480} scale={1.25} tint="pink" />
    <CherryBlossomTree x={120} y={2220} scale={1.2} tint="coral" />
    <CherryBlossomTree x={880} y={2480} scale={1.18} tint="pink" />
    <CherryBlossomTree x={115} y={2880} scale={1.28} tint="lavender" />
    <CherryBlossomTree x={875} y={3260} scale={1.2} tint="pink" />
    <CherryBlossomTree x={145} y={3360} scale={1.05} tint="coral" />

    {/* 8. Meadow Flowers & Drifting Musical Notes */}
    <MeadowFlowerCluster x={180} y={840} />
    <MeadowFlowerCluster x={820} y={1220} />
    <MeadowFlowerCluster x={170} y={1540} />
    <MeadowFlowerCluster x={810} y={1890} />
    <MeadowFlowerCluster x={190} y={2580} />
    <MeadowFlowerCluster x={810} y={2930} />
    <MeadowFlowerCluster x={230} y={3220} />
    <MeadowFlowerCluster x={760} y={3360} />

    {/* Floating magical notes */}
    {[
      [210, 320, '♪', '#F6D781'],
      [795, 340, '♫', '#FFD1E6'],
      [140, 960, '♩', '#FFFFFF'],
      [855, 1740, '♪', '#F6D781'],
      [155, 2410, '♫', '#FFD1E6'],
      [840, 3110, '♪', '#F6D781'],
    ].map(([nx, ny, glyph, color], idx) => (
      <text
        key={`note-${idx}`}
        x={nx as number}
        y={ny as number}
        fontSize="36"
        fill={color as string}
        opacity="0.48"
        fontFamily="serif"
      >
        {glyph as string}
      </text>
    ))}
  </svg>
);

const AlternateKingdomScene: React.FC<{ instrument: Exclude<InstrumentType, 'keyboard'> }> = ({
  instrument,
}) => {
  const palette =
    instrument === 'guitar'
      ? {
          skyTop: '#C5B3E6',
          skyMid: '#7B69B8',
          skyBot: '#594EAD',
          hill1: '#78C681',
          hill2: '#4F9E61',
          landmarkWall: '#F99E85',
          landmarkRoof: '#F4607B',
          water: '#5A9AD6',
          treeTint: 'coral' as const,
        }
      : instrument === 'violin'
      ? {
          skyTop: '#F0B6DA',
          skyMid: '#9B72C4',
          skyBot: '#594EAD',
          hill1: '#86B89A',
          hill2: '#5B8E76',
          landmarkWall: '#F6D781',
          landmarkRoof: '#F4607B',
          water: '#5A9AD6',
          treeTint: 'lavender' as const,
        }
      : {
          skyTop: '#B9D6F2',
          skyMid: '#7B74C4',
          skyBot: '#594EAD',
          hill1: '#78C681',
          hill2: '#5A9AD6',
          landmarkWall: '#FFD4C6',
          landmarkRoof: '#F99E85',
          water: '#5A9AD6',
          treeTint: 'pink' as const,
        };

  return (
    <svg
      viewBox={`0 0 ${MAP_PATH_VIEWBOX_W} ${MAP_CANVAS_HEIGHT}`}
      className="absolute inset-0 w-full h-full pointer-events-none"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`sky-${instrument}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={palette.skyTop} />
          <stop offset="48%" stopColor={palette.skyMid} />
          <stop offset="100%" stopColor={palette.skyBot} />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width="1000" height={MAP_CANVAS_HEIGHT} fill={`url(#sky-${instrument})`} />

      {/* Dreamy clouds */}
      <g opacity="0.45">
        <ellipse cx="180" cy="145" rx="115" ry="32" fill="#FFFFFF" />
        <ellipse cx="820" cy="175" rx="125" ry="34" fill="#FFFFFF" />
      </g>

      {/* Summit Landmark Pavilion */}
      <g transform="translate(500, 255)">
        <circle cx="0" cy="15" r="195" fill="#F6D781" opacity="0.18" />
        <rect x="-105" y="10" width="210" height="145" rx="12" fill={palette.landmarkWall} />
        <polygon points="-130,14 0,-112 130,14" fill={palette.landmarkRoof} />
        <line x1="0" y1="-112" x2="0" y2="-150" stroke="#F6D781" strokeWidth="4.5" />
        <polygon points="0,-150 32,-138 0,-126" fill="#F6D781" />
        <path d="M-30,155 L-30,96 A30,30 0 0,1 30,96 L30,155 Z" fill="#594EAD" />
        <path d="M-21,155 L-21,102 A21,21 0 0,1 21,102 L21,155 Z" fill="#F6D781" opacity="0.92" />
      </g>

      {/* Rolling hills */}
      <path d="M0,470 Q260,390 500,455 Q760,520 1000,430 L1000,1180 L0,1180 Z" fill={palette.hill1} opacity="0.82" />
      <path d="M0,980 Q280,900 540,980 Q820,1060 1000,950 L1000,2050 L0,2050 Z" fill={palette.hill2} opacity="0.65" />
      <path d="M0,1850 Q240,1760 500,1840 Q780,1920 1000,1810 L1000,2850 L0,2850 Z" fill={palette.hill1} opacity="0.6" />
      <path d="M0,2680 Q260,2600 520,2680 Q800,2760 1000,2640 L1000,3480 L0,3480 Z" fill={palette.hill2} opacity="0.68" />

      {/* Sparkling stream / waterfall */}
      <path
        d="M845,490 C860,600 835,710 860,820 L925,820 C910,705 935,595 910,490 Z"
        fill={palette.water}
        opacity="0.78"
      />
      <ellipse cx="890" cy="828" rx="68" ry="20" fill="#9ED2FF" opacity="0.55" />

      {/* Trees & flowers */}
      <CherryBlossomTree x={120} y={640} scale={1.2} tint={palette.treeTint} />
      <CherryBlossomTree x={885} y={1140} scale={1.15} tint="pink" />
      <CherryBlossomTree x={115} y={1620} scale={1.2} tint={palette.treeTint} />
      <CherryBlossomTree x={880} y={2220} scale={1.18} tint="coral" />
      <CherryBlossomTree x={125} y={2840} scale={1.22} tint="lavender" />
      <CherryBlossomTree x={875} y={3260} scale={1.15} tint={palette.treeTint} />

      <MeadowFlowerCluster x={190} y={960} />
      <MeadowFlowerCluster x={810} y={1540} />
      <MeadowFlowerCluster x={185} y={2320} />
      <MeadowFlowerCluster x={805} y={2940} />
    </svg>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
 * 3D Circular Lesson Node (72px diameter)
 * ────────────────────────────────────────────────────────────────────────── */

interface MapLessonNodeButtonProps {
  node: ResolvedMapLessonNode;
  isCurrentActive: boolean;
  isSelected: boolean;
  onSelect: () => void;
}

const MapLessonNodeButton: React.FC<MapLessonNodeButtonProps> = ({
  node,
  isCurrentActive,
  isSelected,
  onSelect,
}) => {
  const isCompleted = node.status === 'completed';
  const isAvailable = node.status === 'unlocked' || node.status === 'in_progress';
  const isLocked = node.status === 'locked';

  const circleStyle: React.CSSProperties = isCompleted
    ? {
        width: '72px',
        height: '72px',
        background: 'linear-gradient(135deg, #FFC653, #F6D781)',
        boxShadow: isSelected
          ? '0 0 0 5px rgba(255,255,255,0.55), 0 4px 18px rgba(255,198,83,0.65)'
          : '0 4px 16px rgba(255,198,83,0.5), 0 5px 0 rgba(196,142,28,0.45), inset 0 2px 4px rgba(255,255,255,0.65)',
        border: '3px solid #FFF',
      }
    : isAvailable
    ? {
        width: '72px',
        height: '72px',
        background: 'linear-gradient(135deg, #F4607B, #F99E85)',
        boxShadow: isSelected
          ? '0 0 0 5px rgba(255,255,255,0.55), 0 4px 24px rgba(244,96,123,0.75)'
          : '0 4px 20px rgba(244,96,123,0.6), 0 5px 0 rgba(186,52,78,0.45), inset 0 2px 4px rgba(255,255,255,0.55)',
        border: '3px solid #FFF',
      }
    : {
        width: '72px',
        height: '72px',
        background: 'rgba(255,255,255,0.15)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        border: '3px solid rgba(255,255,255,0.3)',
        boxShadow: '0 4px 12px rgba(45,38,84,0.28)',
      };

  return (
    <button
      type="button"
      onClick={onSelect}
      className="group relative flex flex-col items-center focus:outline-none cursor-pointer"
      aria-label={`Lesson ${node.lessonNumber}: ${node.lesson.title} (${node.status})`}
    >
      {/* Above-node indicator: 3 gold stars (completed) OR PLAY pill (current active) OR Boss crown */}
      <div className="h-6 flex items-center justify-center mb-1">
        {isCompleted ? (
          <div className="flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-[#2D2654]/45 backdrop-blur-sm border border-white/20">
            {[1, 2, 3].map((s) => (
              <Star
                key={s}
                className={`w-3.5 h-3.5 ${
                  s <= node.stars
                    ? 'fill-[#FFC653] text-[#FFC653] drop-shadow-[0_0_4px_rgba(255,198,83,0.8)]'
                    : 'text-white/30'
                }`}
              />
            ))}
          </div>
        ) : isCurrentActive ? (
          <span
            className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider text-white shadow-md animate-bounce"
            style={{
              background: 'linear-gradient(135deg, #F4607B, #F99E85)',
              border: '1.5px solid rgba(255,255,255,0.75)',
            }}
          >
            Play
          </span>
        ) : node.isBoss ? (
          <span className="text-base drop-shadow-md" aria-hidden="true">
            👑
          </span>
        ) : null}
      </div>

      {/* 72px 3D Circular Node */}
      <div
        className={`relative rounded-full flex items-center justify-center transition-transform duration-200 ${
          isAvailable ? 'vibex-map-node-pulse' : ''
        } ${isSelected ? 'scale-110' : 'group-hover:scale-105 group-active:scale-95'}`}
        style={circleStyle}
      >
        {/* Expanding pulse ring on available/current nodes */}
        {isAvailable && (
          <span
            className="pointer-events-none absolute -inset-2 rounded-full border-2 border-[#F99E85]/70 animate-ping"
            style={{ animationDuration: '2.2s' }}
          />
        )}

        {/* Inner specular sheen */}
        {!isLocked && (
          <span
            className="pointer-events-none absolute top-1.5 left-3 right-3 h-3 rounded-full"
            style={{
              background:
                'linear-gradient(180deg, rgba(255,255,255,0.52) 0%, rgba(255,255,255,0) 100%)',
            }}
          />
        )}

        {isLocked ? (
          <Lock className="w-6 h-6 text-white/70" />
        ) : (
          <span
            className={`text-2xl font-black tracking-tight leading-none drop-shadow-sm ${
              isCompleted ? 'text-[#593700]' : 'text-white'
            }`}
          >
            {node.lessonNumber}
          </span>
        )}
      </div>

      {/* Compact lesson title chip beneath node */}
      <span
        className={`mt-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold max-w-[116px] truncate transition-colors ${
          isLocked
            ? 'bg-[#2D2654]/35 text-white/55 border border-white/10'
            : 'bg-[#2D2654]/55 text-white border border-white/25 shadow-sm backdrop-blur-sm'
        }`}
      >
        {isLocked ? `Lesson ${node.lessonNumber}` : node.lesson.title}
      </span>
    </button>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
 * Main Component: VibexUnityWorldExplorer
 * ────────────────────────────────────────────────────────────────────────── */

export const VibexUnityWorldExplorer: React.FC<VibexUnityWorldExplorerProps> = ({
  activeInstrument,
  onNavigateToPractice,
}) => {
  const { setActiveInstrument } = useInstrument();
  const progressService = useRef(UnifiedKingdomProgressService.getInstance());
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const [progressTick, setProgressTick] = useState(0);
  const [isWorldMenuOpen, setIsWorldMenuOpen] = useState(false);
  const [previewNode, setPreviewNode] = useState<ResolvedMapLessonNode | null>(null);
  const [activeLessonNode, setActiveLessonNode] = useState<ResolvedMapLessonNode | null>(null);
  const [statusToast, setStatusToast] = useState<string | null>(null);
  const toastTimeoutRef = useRef<number | null>(null);

  const activeWorld = WORLD_MAP[activeInstrument] || WORLD_MAP.keyboard;

  // Real 24-node curriculum & completion state from UnifiedKingdomProgressService
  const lessonNodes = useMemo(
    () => resolveMapLessonNodes(activeInstrument, progressService.current),
    [activeInstrument, progressTick]
  );

  const positionedNodes = useMemo(
    () => computeResponsiveNodePositions(lessonNodes),
    [lessonNodes]
  );

  const instrumentStats = useMemo(
    () => progressService.current.getInstrumentStats(activeInstrument),
    [activeInstrument, progressTick]
  );

  const currentActiveLessonNum = useMemo(
    () => progressService.current.getCurrentLessonNumber(activeInstrument),
    [activeInstrument, progressTick]
  );

  // Build SVG path data for the full golden winding path & completed progress trail
  const { fullPathD, completedPathD } = useMemo(() => {
    const allPts = positionedNodes.map((p) => ({
      x: Math.round(p.xPercent * 10),
      y: p.yPx,
    }));

    let highestUnlockedIdx = 0;
    positionedNodes.forEach((p, idx) => {
      if (p.node.status !== 'locked') {
        highestUnlockedIdx = idx;
      }
    });

    return {
      fullPathD: buildSmoothSvgPath(allPts),
      completedPathD: buildSmoothSvgPath(allPts.slice(0, highestUnlockedIdx + 1)),
    };
  }, [positionedNodes]);

  const showToast = useCallback((message: string) => {
    setStatusToast(message);
    if (toastTimeoutRef.current) {
      window.clearTimeout(toastTimeoutRef.current);
    }
    toastTimeoutRef.current = window.setTimeout(() => {
      setStatusToast(null);
    }, 2600);
  }, []);

  const scrollToActiveLesson = useCallback(
    (behavior: ScrollBehavior = 'smooth') => {
      const container = scrollContainerRef.current;
      if (!container) return;
      const target =
        positionedNodes.find((p) => p.node.lessonNumber === currentActiveLessonNum) ||
        positionedNodes[0];
      if (!target) return;
      const desiredTop = Math.max(0, target.yPx - container.clientHeight * 0.55);
      container.scrollTo({ top: desiredTop, behavior });
    },
    [positionedNodes, currentActiveLessonNum]
  );

  // Center map on the learner's active node on mount & when switching instruments
  useEffect(() => {
    setPreviewNode(null);
    setActiveLessonNode(null);
    setIsWorldMenuOpen(false);
    const timer = window.setTimeout(() => {
      scrollToActiveLesson('smooth');
    }, 120);
    return () => window.clearTimeout(timer);
  }, [activeInstrument, scrollToActiveLesson]);

  useEffect(() => {
    return () => {
      if (toastTimeoutRef.current) {
        window.clearTimeout(toastTimeoutRef.current);
      }
    };
  }, []);

  const handleSelectInstrument = (nextInstrument: InstrumentType) => {
    setIsWorldMenuOpen(false);
    if (nextInstrument !== activeInstrument) {
      setActiveInstrument(nextInstrument);
    }
  };

  const handleNodeTap = (node: ResolvedMapLessonNode) => {
    if (node.status === 'locked') {
      showToast(`Complete Lesson ${node.lessonNumber - 1} to unlock Lesson ${node.lessonNumber}`);
    }
    setPreviewNode(node);
  };

  const handleOpenLesson = (node: ResolvedMapLessonNode) => {
    if (node.status === 'locked') return;
    progressService.current.markLessonStarted(activeInstrument, node.lesson.id);
    setProgressTick((t) => t + 1);
    setPreviewNode(null);
    setActiveLessonNode(node);
  };

  const handleCompleteLesson = (lessonId: string, accuracyScore: number) => {
    const result = progressService.current.recordLessonCompletion(
      activeInstrument,
      lessonId,
      accuracyScore,
      activeLessonNode?.lesson.xpReward || 50
    );
    setActiveLessonNode(null);
    setProgressTick((t) => t + 1);
    showToast(
      `Lesson Completed! +${result.stars} ★${
        result.unlockedNextLessonId ? ' · Next Lesson Unlocked!' : ''
      }`
    );
  };

  // Full-screen Map Lesson Experience when learner starts an available/completed lesson
  if (activeLessonNode) {
    return (
      <MapLessonExperienceView
        node={activeLessonNode}
        onCompleteLesson={handleCompleteLesson}
        onBackToMap={() => {
          setActiveLessonNode(null);
          setProgressTick((t) => t + 1);
        }}
        onNavigateToPractice={() => {
          setActiveLessonNode(null);
          if (onNavigateToPractice) onNavigateToPractice();
        }}
      />
    );
  }

  return (
    <section
      className="relative w-full max-w-3xl mx-auto flex flex-col gap-3 pb-24 safe-area-bottom select-none animate-in fade-in duration-300"
      aria-label={`${activeWorld.worldName} Learning Adventure Map`}
    >
      {/* Local pulse-glow keyframes for available lesson nodes */}
      <style>{`
        @keyframes vibexMapNodePulse {
          0%, 100% {
            box-shadow: 0 4px 20px rgba(244,96,123,0.6), 0 5px 0 rgba(186,52,78,0.45), inset 0 2px 4px rgba(255,255,255,0.55);
          }
          50% {
            box-shadow: 0 0 28px rgba(249,158,133,0.92), 0 4px 24px rgba(244,96,123,0.85), 0 5px 0 rgba(186,52,78,0.45), inset 0 2px 4px rgba(255,255,255,0.75);
          }
        }
        .vibex-map-node-pulse {
          animation: vibexMapNodePulse 2.2s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .vibex-map-node-pulse {
            animation: none;
          }
        }
      `}</style>

      {/* ═══════════════════════════════════════════════════════════════
          HEADER — Frosted Glass World Selector Pill + Instrument Tabs
         ═══════════════════════════════════════════════════════════════ */}
      <div
        className="relative z-30 rounded-3xl px-3.5 py-3 flex flex-col gap-2.5"
        style={{
          background: 'rgba(255, 255, 255, 0.16)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.28)',
          boxShadow: '0 8px 28px rgba(45, 38, 84, 0.26)',
        }}
      >
        {/* Top Row: Back/Center Arrow + World Dropdown Pill + Progress Summary */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => scrollToActiveLesson('smooth')}
              className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 text-white transition-transform hover:scale-105 active:scale-95"
              style={{
                background: 'rgba(255, 255, 255, 0.18)',
                border: '1px solid rgba(255, 255, 255, 0.28)',
              }}
              aria-label="Center on current lesson"
              title="Jump to active lesson"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setIsWorldMenuOpen((prev) => !prev)}
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-full text-white transition-all hover:bg-white/25 min-w-0"
              style={{
                background: 'rgba(89, 78, 173, 0.45)',
                border: '1px solid rgba(255, 255, 255, 0.28)',
              }}
              aria-expanded={isWorldMenuOpen}
              aria-haspopup="listbox"
            >
              <MapIcon className="w-4 h-4 text-[#F6D781] shrink-0" />
              <span className="text-sm sm:text-base font-black tracking-tight truncate">
                {activeWorld.worldName}
              </span>
              <ChevronDown
                className={`w-4 h-4 text-white/80 shrink-0 transition-transform duration-200 ${
                  isWorldMenuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
          </div>

          {/* Honest Progress Counter Pill */}
          <div
            className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono font-bold text-white shrink-0"
            style={{
              background: 'rgba(45, 38, 84, 0.36)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
            }}
          >
            <span className="text-[#78C681]">
              {instrumentStats.completedCount}/{instrumentStats.totalCount}
            </span>
            <span className="text-white/35">·</span>
            <span className="flex items-center gap-1 text-[#F6D781]">
              <Star className="w-3.5 h-3.5 fill-[#F6D781] text-[#F6D781]" />
              {instrumentStats.totalStars}
            </span>
          </div>
        </div>

        {/* World Selector Dropdown Menu */}
        {isWorldMenuOpen && (
          <div
            role="listbox"
            aria-label="Select Musical Kingdom"
            className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 animate-in fade-in slide-in-from-top-1 duration-150"
          >
            {WORLDS.map((world) => {
              const stats = progressService.current.getInstrumentStats(world.id);
              const selected = world.id === activeInstrument;
              return (
                <button
                  key={world.id}
                  type="button"
                  onClick={() => handleSelectInstrument(world.id)}
                  className="flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-2xl text-left transition-all hover:scale-[1.01]"
                  style={{
                    background: selected
                      ? 'linear-gradient(135deg, rgba(244,96,123,0.92), rgba(249,158,133,0.92))'
                      : 'rgba(45, 38, 84, 0.45)',
                    border: selected
                      ? '1px solid rgba(255,255,255,0.55)'
                      : '1px solid rgba(255,255,255,0.18)',
                  }}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="text-xl shrink-0">{world.icon}</span>
                    <div className="min-w-0">
                      <div className="text-xs font-black text-white truncate">
                        {world.worldName}
                      </div>
                      <div className="text-[10px] text-white/75 truncate">
                        {world.tagline}
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-[#F6D781] shrink-0">
                    {stats.completedCount}/{stats.totalCount}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Instrument Filter Tabs */}
        <div className="grid grid-cols-4 gap-2" role="tablist" aria-label="Instrument Kingdoms">
          {WORLDS.map((world) => {
            const isActive = world.id === activeInstrument;
            return (
              <button
                key={world.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectInstrument(world.id)}
                className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-2xl text-xs font-extrabold transition-all duration-200 ${
                  isActive
                    ? 'text-white scale-[1.02]'
                    : 'text-white/80 hover:text-white hover:bg-white/15'
                }`}
                style={
                  isActive
                    ? {
                        background: 'linear-gradient(135deg, #F4607B, #F99E85)',
                        boxShadow: '0 4px 14px rgba(244, 96, 123, 0.45)',
                        border: '1px solid rgba(255, 255, 255, 0.45)',
                      }
                    : {
                        background: 'rgba(255, 255, 255, 0.12)',
                        border: '1px solid rgba(255, 255, 255, 0.16)',
                      }
                }
              >
                <span className="text-base leading-none" aria-hidden="true">
                  {world.icon}
                </span>
                <span className="truncate">{world.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════
          SCROLLABLE FANTASY ADVENTURE MAP VIEWPORT
         ═══════════════════════════════════════════════════════════════ */}
      <div
        className="relative w-full rounded-3xl overflow-hidden"
        style={{
          height: 'clamp(440px, calc(100dvh - 265px), 740px)',
          border: '1.5px solid rgba(255, 255, 255, 0.26)',
          boxShadow: '0 14px 40px rgba(45, 38, 84, 0.42)',
        }}
      >
        <div
          ref={scrollContainerRef}
          className="relative w-full h-full overflow-y-auto overflow-x-hidden scroll-smooth"
          aria-label="Scrollable Adventure Map Path"
        >
          {/* Fixed-height world canvas so all 24 circular 72px nodes have generous vertical spacing */}
          <div
            className="relative w-full"
            style={{ height: `${MAP_CANVAS_HEIGHT}px` }}
          >
            {/* 1. Illustrated Landscape SVG Background */}
            {activeInstrument === 'keyboard' ? (
              <PianoKingdomScene />
            ) : (
              <AlternateKingdomScene instrument={activeInstrument} />
            )}

            {/* 2. Winding Golden Stepping-Stone Path SVG (exact node center alignment) */}
            <svg
              viewBox={`0 0 ${MAP_PATH_VIEWBOX_W} ${MAP_CANVAS_HEIGHT}`}
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="vibexGoldenPath" x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0%" stopColor="#FFC653" />
                  <stop offset="50%" stopColor="#F6D781" />
                  <stop offset="100%" stopColor="#F99E85" />
                </linearGradient>
              </defs>

              {/* Soft outer path border / stepping stone road base */}
              <path
                d={fullPathD}
                fill="none"
                stroke="rgba(45, 38, 84, 0.28)"
                strokeWidth="26"
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />

              {/* Main winding golden dashed stepping-stone trail */}
              <path
                d={fullPathD}
                fill="none"
                stroke="url(#vibexGoldenPath)"
                strokeWidth="14"
                strokeDasharray="18 14"
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
                opacity="0.88"
              />

              {/* Bright solid golden glow up to the current unlocked frontier */}
              {completedPathD && (
                <path
                  d={completedPathD}
                  fill="none"
                  stroke="#FFC653"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                  opacity="0.95"
                />
              )}

              {/* Subtle white shimmer dashes along path center */}
              <path
                d={fullPathD}
                fill="none"
                stroke="rgba(255, 255, 255, 0.55)"
                strokeWidth="3"
                strokeDasharray="6 20"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            {/* 3. Summit Kingdom Banner near Castle Gates */}
            <div
              className="pointer-events-none absolute left-1/2 -translate-x-1/2 z-10 px-4 py-1.5 rounded-full text-xs font-black tracking-wide text-white shadow-lg whitespace-nowrap"
              style={{
                top: '410px',
                background: 'rgba(89, 78, 173, 0.72)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(255, 255, 255, 0.35)',
              }}
            >
              ✨ {activeWorld.worldName} Castle Summit ✨
            </div>

            {/* 4. 24 Circular 3D Lesson Nodes positioned along S-path */}
            {positionedNodes.map(({ node, xPercent, yPx }) => (
              <div
                key={node.lesson.id}
                className="absolute z-10"
                style={{
                  left: `${xPercent}%`,
                  top: `${yPx}px`,
                  transform: 'translate(-50%, -50%)',
                }}
              >
                <MapLessonNodeButton
                  node={node}
                  isCurrentActive={node.lessonNumber === currentActiveLessonNum}
                  isSelected={previewNode?.lesson.id === node.lesson.id}
                  onSelect={() => handleNodeTap(node)}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Floating Status Toast inside Map */}
        {statusToast && (
          <div
            className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 z-20 px-4 py-2 rounded-full flex items-center gap-2 shadow-xl animate-in fade-in zoom-in-95 duration-200"
            style={{
              background: 'rgba(89, 78, 173, 0.92)',
              backdropFilter: 'blur(14px)',
              border: '1px solid rgba(255, 255, 255, 0.35)',
              color: '#FFFFFF',
            }}
          >
            <Sparkles className="w-4 h-4 text-[#F6D781] shrink-0" />
            <span className="text-xs font-black whitespace-nowrap">{statusToast}</span>
          </div>
        )}

        {/* Bottom-Left Scroll Hint */}
        <div
          className="pointer-events-none absolute bottom-3 left-3 z-20 px-3 py-1.5 rounded-full text-[11px] font-bold text-white/90 flex items-center gap-1.5"
          style={{
            background: 'rgba(45, 38, 84, 0.55)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
          }}
        >
          <Sparkles className="w-3.5 h-3.5 text-[#F6D781] shrink-0" />
          <span>Lesson {currentActiveLessonNum} active · Scroll to explore</span>
        </div>

        {/* Bottom-Right Jump-to-Current Floating Action Button */}
        <button
          type="button"
          onClick={() => scrollToActiveLesson('smooth')}
          className="absolute bottom-3 right-3 z-20 px-3 py-2 rounded-full text-xs font-black text-white flex items-center gap-1.5 transition-transform hover:scale-105 active:scale-95"
          style={{
            background: 'linear-gradient(135deg, #F4607B, #F99E85)',
            boxShadow: '0 4px 16px rgba(244, 96, 123, 0.5)',
            border: '1.5px solid rgba(255, 255, 255, 0.55)',
          }}
          title="Center on current lesson"
        >
          <Compass className="w-4 h-4" />
          <span className="hidden sm:inline">Current</span>
        </button>
      </div>

      {/* ═══════════════════════════════════════════════════════════════
          FROSTED GLASS LESSON PREVIEW MODAL
         ═══════════════════════════════════════════════════════════════ */}
      {previewNode && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-200"
          style={{
            background: 'rgba(45, 38, 84, 0.62)',
            backdropFilter: 'blur(8px)',
          }}
          onClick={() => setPreviewNode(null)}
        >
          <div
            className="relative w-full max-w-md rounded-3xl p-6 flex flex-col gap-4 shadow-2xl animate-in zoom-in-95 duration-200"
            style={{
              background: 'linear-gradient(160deg, rgba(105,86,192,0.96), rgba(75,58,150,0.96))',
              backdropFilter: 'blur(24px)',
              border: '1.5px solid rgba(255, 255, 255, 0.28)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPreviewNode(null)}
              className="absolute top-4 right-4 p-2 rounded-full text-white transition-transform hover:scale-105"
              style={{
                background: 'rgba(255, 255, 255, 0.16)',
                border: '1px solid rgba(255, 255, 255, 0.24)',
              }}
              aria-label="Close lesson preview"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Header */}
            <div className="flex items-center gap-3.5 pr-9">
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center text-xl font-black shrink-0"
                style={
                  previewNode.status === 'locked'
                    ? {
                        background: 'rgba(255,255,255,0.15)',
                        border: '3px solid rgba(255,255,255,0.3)',
                        color: 'rgba(255,255,255,0.75)',
                      }
                    : previewNode.status === 'completed'
                    ? {
                        background: 'linear-gradient(135deg, #FFC653, #F6D781)',
                        border: '3px solid #FFF',
                        color: '#593700',
                      }
                    : {
                        background: 'linear-gradient(135deg, #F4607B, #F99E85)',
                        border: '3px solid #FFF',
                        color: '#FFFFFF',
                      }
                }
              >
                {previewNode.status === 'locked' ? (
                  <Lock className="w-6 h-6" />
                ) : (
                  previewNode.lessonNumber
                )}
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-[10px] font-mono font-black uppercase px-2 py-0.5 rounded-full bg-white/15 text-white">
                    Lesson {previewNode.lessonNumber} · {activeWorld.worldName}
                  </span>
                  {previewNode.status === 'completed' && (
                    <span className="text-[10px] font-mono font-black uppercase px-2 py-0.5 rounded-full bg-[#78C681]/25 text-[#C6F6CA] flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-[#78C681]" />
                      Completed
                    </span>
                  )}
                  {previewNode.status === 'in_progress' && (
                    <span className="text-[10px] font-mono font-black uppercase px-2 py-0.5 rounded-full bg-[#F99E85]/30 text-white">
                      In Progress
                    </span>
                  )}
                  {previewNode.isBoss && (
                    <span className="text-[10px] font-mono font-black uppercase px-2 py-0.5 rounded-full bg-[#F6D781]/25 text-[#F6D781]">
                      ★ Milestone
                    </span>
                  )}
                </div>
                <h2 className="text-lg font-black text-white mt-1 leading-snug">
                  {previewNode.lesson.title}
                </h2>
              </div>
            </div>

            <p className="text-xs font-medium leading-relaxed text-white/80">
              {previewNode.lesson.subtitle}
            </p>

            {/* Metadata Pills */}
            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div
                className="p-2.5 rounded-2xl flex flex-col items-center gap-1"
                style={{
                  background: 'rgba(255, 255, 255, 0.12)',
                  border: '1px solid rgba(255, 255, 255, 0.18)',
                }}
              >
                <Clock className="w-4 h-4 text-[#5A9AD6]" />
                <span className="font-mono text-[11px] font-bold text-white">
                  {previewNode.lesson.durationMinutes} min
                </span>
              </div>
              <div
                className="p-2.5 rounded-2xl flex flex-col items-center gap-1"
                style={{
                  background: 'rgba(255, 255, 255, 0.12)',
                  border: '1px solid rgba(255, 255, 255, 0.18)',
                }}
              >
                <Sparkles className="w-4 h-4 text-[#78C681]" />
                <span className="font-mono text-[11px] font-bold text-white">
                  +{previewNode.lesson.xpReward} XP
                </span>
              </div>
              <div
                className="p-2.5 rounded-2xl flex flex-col items-center gap-1"
                style={{
                  background: 'rgba(255, 255, 255, 0.12)',
                  border: '1px solid rgba(255, 255, 255, 0.18)',
                }}
              >
                <Star className="w-4 h-4 fill-[#F6D781] text-[#F6D781]" />
                <span className="font-mono text-[11px] font-bold text-white">
                  {previewNode.stars}/3 Stars
                </span>
              </div>
            </div>

            {/* Mentor Tip */}
            <div
              className="p-3.5 rounded-2xl flex items-start gap-3"
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
              }}
            >
              <VibexMentorAvatar size="sm" expression="encouraging" />
              <div className="text-xs leading-relaxed">
                <span className="font-black block text-white">
                  {activeWorld.mentorName} ({activeWorld.label} Mentor)
                </span>
                <span className="text-white/75">
                  {previewNode.lesson.mentorDialogue ||
                    `Focus on ${previewNode.lesson.concept} at a relaxed tempo.`}
                </span>
              </div>
            </div>

            {/* Locked Notice vs Start / Resume / Revisit */}
            {previewNode.status === 'locked' ? (
              <div
                className="p-3.5 rounded-2xl flex items-center gap-2.5 text-xs font-bold text-white/85"
                style={{
                  background: 'rgba(45, 38, 84, 0.45)',
                  border: '1px solid rgba(255, 255, 255, 0.18)',
                }}
                data-locked-notice="true"
              >
                <Lock className="w-4 h-4 shrink-0 text-[#F6D781]" />
                <span>
                  Complete Lesson {previewNode.lessonNumber - 1} first to unlock this lesson.
                </span>
              </div>
            ) : (
              <div className="flex items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => handleOpenLesson(previewNode)}
                  className="flex-1 py-3.5 px-4 rounded-2xl font-black text-xs text-white flex items-center justify-center gap-2 transition-transform hover:scale-[1.02] active:scale-95"
                  style={{
                    background: 'linear-gradient(135deg, #F4607B, #F99E85)',
                    boxShadow: '0 6px 20px rgba(244, 96, 123, 0.48)',
                    border: '1px solid rgba(255, 255, 255, 0.35)',
                  }}
                >
                  {previewNode.status === 'completed' ? (
                    <>
                      <BookOpen className="w-4 h-4" />
                      <span>Revisit Lesson</span>
                    </>
                  ) : previewNode.status === 'in_progress' ? (
                    <>
                      <Play className="w-4 h-4 fill-current" />
                      <span>Resume Lesson</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-current" />
                      <span>Start Lesson</span>
                    </>
                  )}
                </button>

                {onNavigateToPractice && (
                  <button
                    type="button"
                    onClick={() => {
                      setPreviewNode(null);
                      onNavigateToPractice();
                    }}
                    className="py-3.5 px-4 rounded-2xl font-bold text-xs text-white flex items-center justify-center gap-1.5 transition-transform hover:scale-[1.02] active:scale-95"
                    style={{
                      background: 'rgba(255, 255, 255, 0.16)',
                      border: '1px solid rgba(255, 255, 255, 0.25)',
                    }}
                    title="Practice independently in Practice Studio"
                  >
                    <Zap className="w-4 h-4 text-[#F6D781]" />
                    <span>Practice</span>
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
