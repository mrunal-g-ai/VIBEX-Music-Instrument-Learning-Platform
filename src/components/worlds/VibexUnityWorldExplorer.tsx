/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * VibexUnityWorldExplorer — PixiJS Interactive 4-World Adventure Map Explorer
 * Official 6-Colour VIBEX Palette:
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
import { PixiAdventureCanvas, instrumentToWorldKey } from './PixiAdventureCanvas';
import { PianoKingdomBackdropSvg } from '../kingdoms/environments/PianoKingdomSvg';
import { GuitarGroveBackdropSvg } from '../kingdoms/environments/GuitarGroveSvg';
import { ViolinValleyBackdropSvg } from '../kingdoms/environments/ViolinValleySvg';
import { BansuriBayBackdropSvg } from '../kingdoms/environments/BansuriBaySvg';
import {
  OfficialMentorId,
  OfficialMentorSprite,
} from '../common/OfficialMentorSprite';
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
  Target,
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
  summitTitle: string;
  mentorName: 'Vibe' | 'Echo';
  mentorChibiSprite: string;
  mentorExprSprite: string;
  mentorCheer: string;
  icon: string;
  tagline: string;
  ribbonGradient: string;
}

const WORLDS: WorldMeta[] = [
  {
    id: 'keyboard',
    label: 'Piano',
    worldName: 'Piano Kingdom',
    summitTitle: 'Piano Castle Summit',
    mentorName: 'Vibe',
    mentorChibiSprite: '/assets/characters/vibe-chibi-encouraging.png',
    mentorExprSprite: '/assets/characters/vibe-expr-happy.png',
    mentorCheer: "Let's play! ♫",
    icon: '🎹',
    tagline: 'Piano Castle, Keyboard Bridge & Cherry Blossoms',
    ribbonGradient: 'linear-gradient(135deg, #F4607B 0%, #594EAD 100%)',
  },
  {
    id: 'guitar',
    label: 'Guitar',
    worldName: 'Guitar Grove',
    summitTitle: 'Acoustic Amphitheatre Summit',
    mentorName: 'Vibe',
    mentorChibiSprite: '/assets/characters/vibe-chibi-encouraging.png',
    mentorExprSprite: '/assets/characters/vibe-expr-happy.png',
    mentorCheer: 'Strum along! 🎸',
    icon: '🎸',
    tagline: 'Sunlit Woodland, Fretboard Paths & Treehouses',
    ribbonGradient: 'linear-gradient(135deg, #78C681 0%, #5A9AD6 100%)',
  },
  {
    id: 'violin',
    label: 'Violin',
    worldName: 'Violin Valley',
    summitTitle: 'Violin Scroll Pavilion Summit',
    mentorName: 'Echo',
    mentorChibiSprite: '/assets/characters/echo-chibi-explaining.png',
    mentorExprSprite: '/assets/characters/echo-expr-confident.png',
    mentorCheer: 'Let it sing! 🎻',
    icon: '🎻',
    tagline: 'Plum Peaks, Bow Bridges & Reflective River',
    ribbonGradient: 'linear-gradient(135deg, #594EAD 0%, #5A9AD6 100%)',
  },
  {
    id: 'bansuri',
    label: 'Bansuri',
    worldName: 'Bansuri Bay',
    summitTitle: 'Riverside Pagoda Summit',
    mentorName: 'Echo',
    mentorChibiSprite: '/assets/characters/echo-chibi-explaining.png',
    mentorExprSprite: '/assets/characters/echo-expr-confident.png',
    mentorCheer: 'Breathe & flow! 🎋',
    icon: '🪈',
    tagline: 'Bamboo Forest, Lotus Ponds & Arched Bridges',
    ribbonGradient: 'linear-gradient(135deg, #5A9AD6 0%, #78C681 100%)',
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
  xPercent: number; // 24..76 (safe margin on 390px mobile)
  yPx: number;      // 510..3320 (Lesson 1 at bottom -> Lesson 24 at summit)
}

function computeResponsiveNodePositions(
  nodes: ResolvedMapLessonNode[]
): PositionedMapNode[] {
  const sorted = [...nodes].sort((a, b) => a.lessonNumber - b.lessonNumber);
  const count = Math.max(sorted.length - 1, 1);

  return sorted.map((node, index) => {
    const t = index / count; // 0 = Lesson 1 (bottom), 1 = Lesson 24 (summit)
    const normalizedOffset = (node.x - 450) / 145; // roughly -1..+1 from resolver S-curve
    const xPercent = Math.max(24, Math.min(76, 50 + normalizedOffset * 24));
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
 * 3D Circular Lesson Node supporting ALL 4 Official States:
 * locked | available (unlocked) | in_progress | completed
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
  const isInProgress = node.status === 'in_progress';
  const isAvailable = node.status === 'unlocked';
  const isLocked = node.status === 'locked';

  const circleStyle: React.CSSProperties = isCompleted
    ? {
        width: '70px',
        height: '70px',
        background: 'linear-gradient(135deg, #F6D781 0%, #FFE8A3 48%, #F99E85 100%)',
        boxShadow: isSelected
          ? '0 0 0 5px rgba(255,255,255,0.65), 0 6px 22px rgba(246,215,129,0.75)'
          : '0 4px 18px rgba(246,215,129,0.58), 0 5px 0 rgba(178,128,44,0.48), inset 0 2px 5px rgba(255,255,255,0.75)',
        border: '3.5px solid #FFFFFF',
      }
    : isInProgress
    ? {
        width: '72px',
        height: '72px',
        background: 'linear-gradient(135deg, #5A9AD6 0%, #594EAD 100%)',
        boxShadow: isSelected
          ? '0 0 0 6px rgba(90,154,214,0.75), 0 6px 26px rgba(90,154,214,0.85)'
          : '0 0 0 4px rgba(90,154,214,0.65), 0 4px 22px rgba(90,154,214,0.72), 0 5px 0 rgba(45,38,84,0.5), inset 0 2px 5px rgba(255,255,255,0.6)',
        border: '3.5px solid #FFFFFF',
      }
    : isAvailable
    ? {
        width: '70px',
        height: '70px',
        background: 'linear-gradient(135deg, #F4607B 0%, #F99E85 100%)',
        boxShadow: isSelected
          ? '0 0 0 5px rgba(255,255,255,0.62), 0 6px 26px rgba(244,96,123,0.82)'
          : '0 4px 20px rgba(244,96,123,0.62), 0 5px 0 rgba(168,48,74,0.48), inset 0 2px 5px rgba(255,255,255,0.6)',
        border: '3.5px solid #FFFFFF',
      }
    : {
        width: '66px',
        height: '66px',
        background: 'rgba(89, 78, 173, 0.52)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        border: '3px solid rgba(255, 255, 255, 0.32)',
        boxShadow: '0 4px 14px rgba(45, 38, 84, 0.35), inset 0 1px 3px rgba(255,255,255,0.22)',
      };

  const stateLabel = isCompleted
    ? 'completed'
    : isInProgress
    ? 'in_progress'
    : isAvailable
    ? 'available'
    : 'locked';

  return (
    <button
      type="button"
      onClick={onSelect}
      data-node-status={stateLabel}
      data-lesson-number={node.lessonNumber}
      className="group relative flex flex-col items-center focus:outline-none cursor-pointer"
      aria-label={`Lesson ${node.lessonNumber}: ${node.lesson.title} (${stateLabel})`}
    >
      {/* Above-node indicator: 3 stars (completed) | Resume pill (in_progress) | Play pill (active) | Boss crown */}
      <div className="h-6 flex items-center justify-center mb-1">
        {isCompleted ? (
          <div className="flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-[#2D2654]/60 backdrop-blur-sm border border-[#F6D781]/50 shadow-sm">
            {[1, 2, 3].map((s) => (
              <Star
                key={s}
                className={`w-3.5 h-3.5 ${
                  s <= node.stars
                    ? 'fill-[#F6D781] text-[#F6D781] drop-shadow-[0_0_4px_rgba(246,215,129,0.85)]'
                    : 'text-white/30'
                }`}
              />
            ))}
          </div>
        ) : isInProgress ? (
          <span
            className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider text-white shadow-md animate-bounce"
            style={{
              background: 'linear-gradient(135deg, #5A9AD6, #594EAD)',
              border: '1.5px solid rgba(255,255,255,0.85)',
            }}
          >
            Active
          </span>
        ) : isCurrentActive && isAvailable ? (
          <span
            className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider text-white shadow-md animate-bounce"
            style={{
              background: 'linear-gradient(135deg, #F4607B, #F99E85)',
              border: '1.5px solid rgba(255,255,255,0.85)',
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

      {/* 3D Circular Medallion */}
      <div
        className={`relative rounded-full flex items-center justify-center transition-transform duration-200 ${
          isInProgress
            ? 'vibex-map-node-inprogress'
            : isAvailable
            ? 'vibex-map-node-pulse'
            : ''
        } ${isSelected ? 'scale-110' : 'group-hover:scale-105 group-active:scale-95'}`}
        style={circleStyle}
      >
        {/* Expanding pulse ring on available & in_progress nodes */}
        {isAvailable && (
          <span
            className="pointer-events-none absolute -inset-2 rounded-full border-2 border-[#F99E85]/80 animate-ping"
            style={{ animationDuration: '2.3s' }}
          />
        )}
        {isInProgress && (
          <span
            className="pointer-events-none absolute -inset-2.5 rounded-full border-[3px] border-[#5A9AD6] animate-ping"
            style={{ animationDuration: '1.9s' }}
          />
        )}

        {/* Inner specular sheen */}
        {!isLocked && (
          <span
            className="pointer-events-none absolute top-1.5 left-3 right-3 h-3 rounded-full"
            style={{
              background:
                'linear-gradient(180deg, rgba(255,255,255,0.58) 0%, rgba(255,255,255,0) 100%)',
            }}
          />
        )}

        {isLocked ? (
          <Lock className="w-6 h-6 text-white/75" />
        ) : (
          <span
            className={`text-2xl font-black tracking-tight leading-none drop-shadow-sm ${
              isCompleted ? 'text-[#2D2654]' : 'text-white'
            }`}
          >
            {node.lessonNumber}
          </span>
        )}
      </div>

      {/* Compact lesson title chip beneath node */}
      <span
        className={`mt-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold max-w-[114px] truncate transition-colors ${
          isLocked
            ? 'bg-[#2D2654]/45 text-white/65 border border-white/15'
            : isInProgress
            ? 'bg-[#5A9AD6]/90 text-white border border-white/50 shadow-sm'
            : 'bg-[#2D2654]/65 text-white border border-white/30 shadow-sm backdrop-blur-sm'
        }`}
      >
        {isLocked ? `Lesson ${node.lessonNumber}` : node.lesson.title}
      </span>
    </button>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
 * Official Mentor Sprite Companion on the Map (Crisp Circular Medallion)
 * ────────────────────────────────────────────────────────────────────────── */

const MapMentorCompanion: React.FC<{
  world: WorldMeta;
  placeOnLeft: boolean;
}> = ({ world, placeOnLeft }) => {
  const mentorId: OfficialMentorId =
    world.mentorName.toLowerCase() === 'echo' ? 'echo' : 'vibe';

  return (
    <div
      className={`pointer-events-none absolute top-1/2 -translate-y-1/2 flex flex-col items-center z-20 ${
        placeOnLeft ? 'right-[78px] sm:right-[88px]' : 'left-[78px] sm:left-[88px]'
      }`}
      data-map-mentor={mentorId}
    >
      <div
        className="px-2.5 py-1 rounded-2xl text-[10px] font-black whitespace-nowrap shadow-md mb-1.5"
        style={{
          background: '#FFFBF7',
          color: '#2D2654',
          border: '1.5px solid #F6D781',
        }}
      >
        {world.mentorCheer}
      </div>
      <div className="w-14 h-14 rounded-full overflow-hidden border-[3px] border-white shadow-lg bg-[#FFF9FD] flex items-center justify-center vibex-mentor-float">
        <OfficialMentorSprite
          mentor={mentorId}
          variant="portrait"
          size={56}
          shape="circle"
          alt={`${world.mentorName} — ${world.worldName} Mentor`}
        />
      </div>
    </div>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
 * Illustrated World Skyline Header Banner (Pinned at Top of Map Viewport)
 * Ensures Castle / Treehouse / Pavilion / Pagoda landmarks are IMMEDIATELY
 * visible above the winding golden S-path & Lesson Nodes 1, 2, 3 on first paint.
 * ────────────────────────────────────────────────────────────────────────── */

const WorldSkylineHeaderBanner: React.FC<{
  instrument: InstrumentType;
  world: WorldMeta;
  onJumpToSummit: () => void;
}> = ({ instrument, world, onJumpToSummit }) => {
  const bottomFadeColor =
    instrument === 'guitar'
      ? 'rgba(63, 130, 76, 0.92)'
      : instrument === 'violin'
      ? 'rgba(59, 53, 122, 0.92)'
      : instrument === 'bansuri'
      ? 'rgba(72, 132, 191, 0.92)'
      : 'rgba(89, 78, 173, 0.92)';

  return (
    <div
      className="relative w-full h-[126px] sm:h-[138px] shrink-0 overflow-hidden z-[18]"
      data-world-skyline={instrument}
      aria-label={`${world.worldName} Landmark Skyline`}
    >
      {instrument === 'keyboard' && (
        <svg
          viewBox="0 0 800 175"
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full block"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="sky_pk_bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F99E85" />
              <stop offset="32%" stopColor="#F4607B" />
              <stop offset="76%" stopColor="#7C6EC4" />
              <stop offset="100%" stopColor="#594EAD" />
            </linearGradient>
            <linearGradient id="sky_pk_wall" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFF7FA" />
              <stop offset="55%" stopColor="#FBC3D2" />
              <stop offset="100%" stopColor="#F4607B" />
            </linearGradient>
            <linearGradient id="sky_pk_roof" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F4607B" />
              <stop offset="100%" stopColor="#594EAD" />
            </linearGradient>
            <linearGradient id="sky_pk_water" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#B8E0FF" />
              <stop offset="55%" stopColor="#5A9AD6" />
              <stop offset="100%" stopColor="#467EC0" />
            </linearGradient>
            <radialGradient id="sky_pk_halo" cx="50%" cy="48%" r="48%">
              <stop offset="0%" stopColor="#FFFBF7" stopOpacity="0.82" />
              <stop offset="48%" stopColor="#F6D781" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#F4607B" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Pastel sunset sky & soft clouds */}
          <rect width="800" height="175" fill="url(#sky_pk_bg)" />
          <ellipse cx="400" cy="78" rx="190" ry="76" fill="url(#sky_pk_halo)" />
          <g opacity="0.68">
            <ellipse cx="122" cy="44" rx="74" ry="18" fill="#FFFBF7" />
            <ellipse cx="158" cy="36" rx="46" ry="14" fill="#FFFFFF" />
            <ellipse cx="678" cy="48" rx="78" ry="18" fill="#FFFBF7" />
            <ellipse cx="642" cy="38" rx="48" ry="14" fill="#FFFFFF" />
          </g>
          {/* Twinkling dandelion stars */}
          {[
            [70, 26, 3], [225, 22, 2.5], [312, 34, 2.8],
            [495, 26, 3], [585, 20, 2.5], [735, 30, 3],
          ].map(([cx, cy, r], idx) => (
            <circle key={idx} cx={cx} cy={cy} r={r} fill="#F6D781" opacity="0.92" />
          ))}

          {/* Distant plum mountain silhouettes */}
          <path
            d="M0,132 Q115,62 245,108 Q365,68 485,102 Q625,52 800,118 L800,175 L0,175 Z"
            fill="#594EAD"
            opacity="0.55"
          />

          {/* Lush Spring Green hills framing the castle */}
          <path
            d="M0,130 Q140,95 290,134 Q400,112 520,134 Q670,96 800,126 L800,175 L0,175 Z"
            fill="#78C681"
          />
          <path
            d="M0,152 Q185,126 400,150 Q620,126 800,150 L800,175 L0,175 Z"
            fill="#5AA866"
          />

          {/* Twin Sparkling Blue Lagoon Waterfalls */}
          <path
            d="M174,116 Q165,142 152,175 L206,175 Q196,142 192,116 Z"
            fill="url(#sky_pk_water)"
          />
          <path d="M180,120 L170,172" stroke="#FFFFFF" strokeWidth="2.5" strokeOpacity="0.68" strokeDasharray="8 6" />
          <ellipse cx="179" cy="170" rx="34" ry="8" fill="#FFFFFF" opacity="0.55" />

          <path
            d="M608,116 Q616,142 628,175 L574,175 Q584,142 588,116 Z"
            fill="url(#sky_pk_water)"
          />
          <path d="M600,120 L610,172" stroke="#FFFFFF" strokeWidth="2.5" strokeOpacity="0.68" strokeDasharray="8 6" />
          <ellipse cx="601" cy="170" rx="34" ry="8" fill="#FFFFFF" opacity="0.55" />

          {/* Storybook Musical Cottage on Left Slope */}
          <g transform="translate(88, 114)">
            <rect x="-20" y="6" width="40" height="24" rx="4" fill="#FFF7FA" stroke="#594EAD" strokeWidth="1.5" />
            <polygon points="-26,8 0,-12 26,8" fill="#F4607B" />
            <rect x="-6" y="15" width="12" height="15" rx="5" fill="#F6D781" />
            <circle cx="11" cy="15" r="3.5" fill="#5A9AD6" />
          </g>

          {/* Grand Piano Kingdom Castle (Center) */}
          <g transform="translate(400, 128)">
            {/* Outer Towers */}
            <rect x="-102" y="-56" width="32" height="66" rx="4" fill="url(#sky_pk_wall)" stroke="#594EAD" strokeWidth="1.5" strokeOpacity="0.35" />
            <polygon points="-108,-55 -86,-96 -64,-55" fill="url(#sky_pk_roof)" />
            <line x1="-86" y1="-96" x2="-86" y2="-110" stroke="#F6D781" strokeWidth="2" />
            <polygon points="-86,-110 -70,-105 -86,-100" fill="#F6D781" />

            <rect x="70" y="-56" width="32" height="66" rx="4" fill="url(#sky_pk_wall)" stroke="#594EAD" strokeWidth="1.5" strokeOpacity="0.35" />
            <polygon points="64,-55 86,-96 108,-55" fill="url(#sky_pk_roof)" />
            <line x1="86" y1="-96" x2="86" y2="-110" stroke="#F6D781" strokeWidth="2" />
            <polygon points="86,-110 102,-105 86,-100" fill="#F6D781" />

            {/* Main Castle Keep */}
            <rect x="-74" y="-66" width="148" height="76" rx="6" fill="url(#sky_pk_wall)" stroke="#594EAD" strokeWidth="1.5" strokeOpacity="0.35" />
            {/* Central Royal Spire */}
            <rect x="-24" y="-92" width="48" height="36" rx="4" fill="#FFF7FA" />
            <polygon points="-32,-90 0,-124 32,-90" fill="url(#sky_pk_roof)" />
            <circle cx="0" cy="-124" r="4.5" fill="#F6D781" />

            {/* Glowing Golden Arched Castle Windows & Gate */}
            <path d="M-18,10 L-18,-22 A18,18 0 0,1 18,-22 L18,10 Z" fill="#594EAD" />
            <path d="M-13,10 L-13,-20 A13,13 0 0,1 13,-20 L13,10 Z" fill="#F6D781" opacity="0.95" />
            <rect x="-54" y="-44" width="12" height="18" rx="6" fill="#F6D781" />
            <rect x="42" y="-44" width="12" height="18" rx="6" fill="#F6D781" />
            <circle cx="0" cy="-72" r="8" fill="#F6D781" stroke="#F4607B" strokeWidth="2" />

            {/* Grand Ivory & Ebony Piano Keyboard Terrace Bridge */}
            <rect x="-118" y="8" width="236" height="24" rx="8" fill="#FFFBF7" stroke="#594EAD" strokeWidth="2" />
            {[-98, -78, -58, -38, -18, 2, 22, 42, 62, 82, 102].map((kx) => (
              <line key={kx} x1={kx} y1="8" x2={kx} y2="32" stroke="#594EAD" strokeOpacity="0.32" strokeWidth="1.2" />
            ))}
            {[-90, -70, -30, -10, 10, 50, 70, 90].map((bx) => (
              <rect key={bx} x={bx} y="8" width="10" height="14" rx="2" fill="#2D2654" />
            ))}
          </g>

          {/* Cherry Blossom Trees flanking the vista */}
          <g transform="translate(248, 128)">
            <rect x="-4" y="0" width="8" height="24" rx="3" fill="#594EAD" />
            <circle cx="-14" cy="-8" r="16" fill="#F4607B" />
            <circle cx="14" cy="-6" r="15" fill="#F99E85" />
            <circle cx="0" cy="-18" r="20" fill="#FFD4DF" />
          </g>
          <g transform="translate(694, 122)">
            <rect x="-4" y="0" width="8" height="26" rx="3" fill="#594EAD" />
            <circle cx="-15" cy="-8" r="17" fill="#F4607B" />
            <circle cx="15" cy="-6" r="16" fill="#F99E85" />
            <circle cx="0" cy="-18" r="21" fill="#FFD4DF" />
          </g>
        </svg>
      )}

      {instrument === 'guitar' && (
        <svg
          viewBox="0 0 800 175"
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full block"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="sky_gg_bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F6D781" />
              <stop offset="36%" stopColor="#F99E85" />
              <stop offset="76%" stopColor="#78C681" />
              <stop offset="100%" stopColor="#3F824C" />
            </linearGradient>
            <radialGradient id="sky_gg_sun" cx="50%" cy="32%" r="48%">
              <stop offset="0%" stopColor="#FFFBF7" stopOpacity="0.9" />
              <stop offset="48%" stopColor="#F6D781" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#F99E85" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect width="800" height="175" fill="url(#sky_gg_bg)" />
          <ellipse cx="400" cy="56" rx="220" ry="74" fill="url(#sky_gg_sun)" />

          {/* Sunlit rolling emerald woodland hills */}
          <path d="M0,124 Q180,76 370,118 Q560,72 800,118 L800,175 L0,175 Z" fill="#5CA965" />
          <path d="M0,142 Q220,110 420,138 Q620,108 800,136 L800,175 L0,175 Z" fill="#78C681" />

          {/* Sparkling Blue Lagoon Woodland Brook */}
          <path d="M250,175 Q395,134 550,175 Z" fill="#5A9AD6" opacity="0.88" />
          <path d="M315,166 Q400,148 485,166" stroke="#FFFFFF" strokeWidth="2.5" strokeOpacity="0.65" fill="none" />

          {/* Sunlit Acoustic Guitar Treehouse (Center) */}
          <g transform="translate(400, 108)">
            {/* Guitar-Body Wooden Trunk */}
            <path
              d="M-32,46 C-56,42 -58,12 -36,-2 C-46,-20 -36,-40 -16,-46 L16,-46 C36,-40 46,-20 36,-2 C58,12 56,42 32,46 Z"
              fill="#F99E85"
              stroke="#594EAD"
              strokeWidth="2.2"
              strokeOpacity="0.45"
            />
            <path
              d="M-24,40 C-42,36 -44,14 -26,2 C-34,-14 -26,-32 -10,-38 L10,-38 C26,-32 34,-14 26,2 C44,14 42,36 24,40 Z"
              fill="#F6D781"
              opacity="0.65"
            />
            {/* Glowing Sound-Hole Doorway */}
            <circle cx="0" cy="4" r="19" fill="#594EAD" stroke="#F6D781" strokeWidth="3.5" />
            <circle cx="0" cy="4" r="13" fill="#F6D781" />
            <circle cx="0" cy="4" r="7" fill="#FFFBF7" opacity="0.8" />
            {/* Lush Canopy Roof */}
            <circle cx="-38" cy="-48" r="28" fill="#5CA965" />
            <circle cx="38" cy="-46" r="27" fill="#5CA965" />
            <circle cx="0" cy="-64" r="38" fill="#78C681" />
            <circle cx="-14" cy="-68" r="18" fill="#A6E3AC" opacity="0.85" />
            {/* Hanging Firefly Lantern */}
            <line x1="42" y1="-26" x2="42" y2="-10" stroke="#594EAD" strokeWidth="2" />
            <circle cx="42" cy="-6" r="5.5" fill="#F6D781" />
          </g>

          {/* Arched Wooden Fretboard Bridge */}
          <path
            d="M248,154 Q400,126 552,154 L548,166 Q400,140 252,166 Z"
            fill="#F6D781"
            stroke="#594EAD"
            strokeWidth="1.8"
          />
          {[286, 324, 362, 400, 438, 476, 514].map((fx) => (
            <line key={fx} x1={fx} y1="142" x2={fx} y2="160" stroke="#594EAD" strokeWidth="1.5" strokeOpacity="0.45" />
          ))}

          {/* Flanking Woodland Trees & Firefly Sparkles */}
          {[
            [110, 120, 0.9], [202, 128, 0.72], [608, 128, 0.75], [705, 118, 0.92],
          ].map(([tx, ty, sc], i) => (
            <g key={i} transform={`translate(${tx}, ${ty}) scale(${sc})`}>
              <rect x="-7" y="0" width="14" height="36" rx="4" fill="#F99E85" />
              <circle cx="-18" cy="-8" r="20" fill="#5CA965" />
              <circle cx="18" cy="-6" r="18" fill="#5CA965" />
              <circle cx="0" cy="-22" r="26" fill="#78C681" />
            </g>
          ))}
        </svg>
      )}

      {instrument === 'violin' && (
        <svg
          viewBox="0 0 800 175"
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full block"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="sky_vv_bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#5A9AD6" />
              <stop offset="48%" stopColor="#594EAD" />
              <stop offset="100%" stopColor="#3B357A" />
            </linearGradient>
            <linearGradient id="sky_vv_mtn" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8CC2F0" />
              <stop offset="55%" stopColor="#5A9AD6" />
              <stop offset="100%" stopColor="#594EAD" />
            </linearGradient>
          </defs>

          <rect width="800" height="175" fill="url(#sky_vv_bg)" />
          {/* Sweeping Aurora Stave Ribbons */}
          <path d="M0,44 Q220,16 420,46 T800,32" fill="none" stroke="#F6D781" strokeWidth="2.5" opacity="0.45" />
          <path d="M0,56 Q220,28 420,58 T800,44" fill="none" stroke="#9ED2FF" strokeWidth="2" opacity="0.4" />

          {/* Snow-Dusted Alpine Peaks */}
          <polygon points="0,152 135,44 275,152" fill="url(#sky_vv_mtn)" />
          <polygon points="135,44 102,72 168,72" fill="#FFFBF7" opacity="0.72" />
          <polygon points="525,152 665,38 800,152" fill="url(#sky_vv_mtn)" />
          <polygon points="665,38 630,68 700,68" fill="#FFFBF7" opacity="0.72" />
          <polygon points="210,158 400,56 590,158" fill="#6D62C2" />

          {/* Reflective Alpine River */}
          <path d="M0,156 Q220,136 400,154 Q580,136 800,156 L800,175 L0,175 Z" fill="#5A9AD6" />
          <path d="M120,164 L260,164 M470,162 L650,162" stroke="#FFFBF7" strokeWidth="2" strokeOpacity="0.6" strokeLinecap="round" />

          {/* Alpine Violin Scroll Pavilion (Center) */}
          <g transform="translate(400, 128)">
            <rect x="-56" y="4" width="112" height="22" rx="6" fill="#FFFBF7" stroke="#594EAD" strokeWidth="2" />
            <rect x="-42" y="-36" width="10" height="42" rx="3" fill="#5A9AD6" />
            <rect x="32" y="-36" width="10" height="42" rx="3" fill="#5A9AD6" />
            {/* Glowing Golden Lantern */}
            <circle cx="0" cy="-14" r="12" fill="#F6D781" />
            <circle cx="0" cy="-14" r="22" fill="#F6D781" opacity="0.28" />
            {/* Carved Dome & Golden Violin Scroll Spiral */}
            <path d="M-60,-32 Q-60,-76 0,-84 Q60,-76 60,-32 Z" fill="#594EAD" stroke="#F99E85" strokeWidth="2.5" />
            <path
              d="M0,-84 C-20,-84 -28,-106 -10,-116 C6,-124 22,-112 16,-98 C10,-88 -4,-90 -4,-98 C-4,-104 4,-105 8,-100"
              fill="none"
              stroke="#F6D781"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <circle cx="8" cy="-100" r="4" fill="#F4607B" />
          </g>

          {/* Curved Bow-Shaped Bridge */}
          <path d="M235,152 Q400,126 565,152" fill="none" stroke="#F99E85" strokeWidth="6" strokeLinecap="round" />
          <path d="M242,155 Q400,136 558,155" fill="none" stroke="#FFFBF7" strokeWidth="2" opacity="0.85" />

          {/* Flanking Alpine Pines */}
          {[
            [92, 134], [182, 140], [622, 140], [712, 134],
          ].map(([px, py], i) => (
            <g key={i} transform={`translate(${px}, ${py})`}>
              <polygon points="0,-46 -24,6 24,6" fill="#453B8B" />
              <polygon points="0,-24 -28,22 28,22" fill="#78C681" opacity="0.78" />
            </g>
          ))}
        </svg>
      )}

      {instrument === 'bansuri' && (
        <svg
          viewBox="0 0 800 175"
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full block"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="sky_bb_bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F99E85" />
              <stop offset="32%" stopColor="#F6D781" />
              <stop offset="68%" stopColor="#5A9AD6" />
              <stop offset="100%" stopColor="#4884BF" />
            </linearGradient>
            <linearGradient id="sky_bb_roof" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F4607B" />
              <stop offset="100%" stopColor="#594EAD" />
            </linearGradient>
            <radialGradient id="sky_bb_sun" cx="50%" cy="38%" r="44%">
              <stop offset="0%" stopColor="#FFFBF7" stopOpacity="0.92" />
              <stop offset="48%" stopColor="#F6D781" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#5A9AD6" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect width="800" height="175" fill="url(#sky_bb_bg)" />
          <ellipse cx="400" cy="68" rx="190" ry="70" fill="url(#sky_bb_sun)" />

          {/* Shimmering Blue Lagoon Lotus Pond */}
          <rect x="0" y="122" width="800" height="53" fill="#5A9AD6" />
          <path d="M80,144 L230,144 M560,140 L720,140 M310,164 L490,164" stroke="#FFFBF7" strokeWidth="2" strokeOpacity="0.52" strokeLinecap="round" />

          {/* Lush Spring Green Bamboo Forest Clusters on Both Sides */}
          {[74, 96, 122, 678, 704, 728].map((bx, i) => (
            <g key={i}>
              <rect x={bx} y={24 + (i % 2) * 16} width="10" height="128" rx="5" fill={i % 2 === 0 ? '#78C681' : '#5AA866'} />
              <line x1={bx - 1} y1="62" x2={bx + 11} y2="62" stroke="#FFFBF7" strokeWidth="2" opacity="0.7" />
              <line x1={bx - 1} y1="98" x2={bx + 11} y2="98" stroke="#FFFBF7" strokeWidth="2" opacity="0.7" />
              <ellipse cx={bx + (i < 3 ? 16 : -10)} cy={52 + (i % 2) * 12} rx="14" ry="4.5" fill="#9CE0A4" />
            </g>
          ))}

          {/* Tranquil Multi-Tiered Riverside Pagoda (Center) */}
          <g transform="translate(400, 122)">
            {/* Island Stone Base */}
            <ellipse cx="0" cy="12" rx="94" ry="16" fill="#78C681" />
            <rect x="-52" y="-12" width="104" height="22" rx="4" fill="#FFFBF7" stroke="#594EAD" strokeWidth="1.5" />
            {/* Glowing Lantern Archway */}
            <path d="M-16,10 L-16,-6 A16,16 0 0,1 16,-6 L16,10 Z" fill="#F6D781" />
            {/* Lower Curved Roof */}
            <path d="M-76,-10 Q-56,-22 -42,-30 L42,-30 Q56,-22 76,-10 Z" fill="url(#sky_bb_roof)" />
            {/* Upper Tier */}
            <rect x="-34" y="-54" width="68" height="26" rx="3" fill="#FFFBF7" />
            <rect x="-10" y="-48" width="20" height="14" rx="4" fill="#F6D781" />
            {/* Upper Curved Roof & Golden Spire */}
            <path d="M-56,-52 Q-38,-66 0,-78 Q38,-66 56,-52 Z" fill="url(#sky_bb_roof)" />
            <line x1="0" y1="-78" x2="0" y2="-100" stroke="#F6D781" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="0" cy="-102" r="5" fill="#F6D781" />
          </g>

          {/* Floating Pink Lotus Blooms on Lily Pads */}
          {[
            [218, 152], [584, 150], [312, 162], [492, 162],
          ].map(([lx, ly], i) => (
            <g key={i} transform={`translate(${lx}, ${ly})`}>
              <ellipse cx="0" cy="4" rx="22" ry="8" fill="#78C681" />
              <ellipse cx="-8" cy="-1" rx="8" ry="4.5" fill="#F4607B" />
              <ellipse cx="8" cy="-1" rx="8" ry="4.5" fill="#F4607B" />
              <ellipse cx="0" cy="-4" rx="6" ry="7" fill="#FFF0F4" />
              <circle cx="0" cy="-2" r="3" fill="#F6D781" />
            </g>
          ))}
        </svg>
      )}

      {/* Seamless Bottom Gradient Blend into Scrollable Golden Path */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-10"
        style={{
          background: `linear-gradient(to bottom, transparent 0%, ${bottomFadeColor} 100%)`,
        }}
      />

      {/* Compact Landmark Vista Pill (click to glide up to Summit) */}
      <button
        type="button"
        onClick={onJumpToSummit}
        className="absolute top-2.5 right-2.5 z-10 px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-black text-white flex items-center gap-1 shadow-md transition-transform hover:scale-105 active:scale-95 cursor-pointer"
        style={{
          background: 'rgba(45, 38, 84, 0.56)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(246, 215, 129, 0.55)',
        }}
        title={`View ${world.summitTitle}`}
      >
        <Sparkles className="w-3 h-3 text-[#F6D781]" />
        <span>{world.summitTitle}</span>
      </button>
    </div>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
 * Active World Illustrated SVG Switcher (4 completely distinct worlds)
 * ────────────────────────────────────────────────────────────────────────── */

const ActiveWorldBackdrop: React.FC<{ instrument: InstrumentType }> = ({ instrument }) => {
  switch (instrument) {
    case 'guitar':
      return <GuitarGroveBackdropSvg height={MAP_CANVAS_HEIGHT} />;
    case 'violin':
      return <ViolinValleyBackdropSvg height={MAP_CANVAS_HEIGHT} />;
    case 'bansuri':
      return <BansuriBayBackdropSvg height={MAP_CANVAS_HEIGHT} />;
    case 'keyboard':
    default:
      return <PianoKingdomBackdropSvg height={MAP_CANVAS_HEIGHT} />;
  }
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
  const mapViewportRef = useRef<HTMLDivElement | null>(null);

  const [progressTick, setProgressTick] = useState(0);
  const [isWorldMenuOpen, setIsWorldMenuOpen] = useState(false);
  const [previewNode, setPreviewNode] = useState<ResolvedMapLessonNode | null>(null);
  const [activeLessonNode, setActiveLessonNode] = useState<ResolvedMapLessonNode | null>(null);
  const [statusToast, setStatusToast] = useState<string | null>(null);
  const toastTimeoutRef = useRef<number | null>(null);

  const activeWorld = WORLD_MAP[activeInstrument] || WORLD_MAP.keyboard;
  const pixiWorldKey = instrumentToWorldKey(activeInstrument);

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
      // Frame the active node in the lower third so Nodes 1, 2, 3 and the golden S-path
      // are all visible together right beneath the World Skyline Header Banner.
      const desiredTop = Math.max(0, target.yPx - container.clientHeight * 0.72);
      container.scrollTo({ top: desiredTop, behavior });
    },
    [positionedNodes, currentActiveLessonNum]
  );

  const scrollToSummit = useCallback(() => {
    const container = scrollContainerRef.current;
    if (!container) return;
    container.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    setPreviewNode(null);
    setActiveLessonNode(null);
    setIsWorldMenuOpen(false);
    const rafId = window.requestAnimationFrame(() => {
      scrollToActiveLesson('auto');
    });
    const timer = window.setTimeout(() => {
      scrollToActiveLesson('auto');
    }, 100);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(timer);
    };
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
    window.dispatchEvent(new Event('vibex:progress-updated'));
    showToast(
      `Lesson Completed! +${result.stars} ★${
        result.unlockedNextLessonId ? ' · Next Lesson Unlocked!' : ''
      }`
    );
  };

  // Extract real curriculum objectives for the lesson preview card (no fake placeholders)
  const previewObjectives = useMemo(() => {
    if (!previewNode) return [];
    if (
      previewNode.practiceMapLessonRef?.learningObjectives &&
      previewNode.practiceMapLessonRef.learningObjectives.length > 0
    ) {
      return previewNode.practiceMapLessonRef.learningObjectives.slice(0, 3);
    }
    return [
      `Master ${previewNode.lesson.concept}`,
      `Practice ${previewNode.lesson.practiceTarget} steadily at ${previewNode.lesson.targetBpm} BPM`,
    ];
  }, [previewNode]);

  // Full-screen Map Lesson Experience when learner starts an unlocked/completed lesson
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
      className="relative w-full max-w-3xl mx-auto flex flex-col gap-3 pb-24 safe-area-bottom select-none overflow-x-hidden animate-in fade-in duration-300"
      aria-label={`${activeWorld.worldName} Interactive Adventure Map`}
    >
      {/* Local animations for nodes & mentor companion */}
      <style>{`
        @keyframes vibexMapNodePulse {
          0%, 100% {
            box-shadow: 0 4px 20px rgba(244,96,123,0.62), 0 5px 0 rgba(168,48,74,0.48), inset 0 2px 5px rgba(255,255,255,0.6);
          }
          50% {
            box-shadow: 0 0 28px rgba(249,158,133,0.95), 0 4px 24px rgba(244,96,123,0.85), 0 5px 0 rgba(168,48,74,0.48), inset 0 2px 5px rgba(255,255,255,0.8);
          }
        }
        @keyframes vibexMapNodeInProgress {
          0%, 100% {
            box-shadow: 0 0 0 4px rgba(90,154,214,0.65), 0 4px 22px rgba(90,154,214,0.72), 0 5px 0 rgba(45,38,84,0.5);
          }
          50% {
            box-shadow: 0 0 0 7px rgba(90,154,214,0.92), 0 0 30px rgba(90,154,214,0.95), 0 5px 0 rgba(45,38,84,0.5);
          }
        }
        @keyframes vibexMentorFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        .vibex-map-node-pulse {
          animation: vibexMapNodePulse 2.2s ease-in-out infinite;
        }
        .vibex-map-node-inprogress {
          animation: vibexMapNodeInProgress 1.9s ease-in-out infinite;
        }
        .vibex-mentor-float {
          animation: vibexMentorFloat 3.1s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .vibex-map-node-pulse,
          .vibex-map-node-inprogress,
          .vibex-mentor-float {
            animation: none;
          }
        }
      `}</style>

      {/* ═══════════════════════════════════════════════════════════════
          TOP BAR — Back/Center + World Name Ribbon + Progress Badge + 4 Tabs
         ═══════════════════════════════════════════════════════════════ */}
      <div
        className="relative z-30 rounded-3xl px-3 sm:px-4 py-3 flex flex-col gap-2.5 w-full"
        style={{
          background: 'rgba(255, 255, 255, 0.16)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1.5px solid rgba(255, 255, 255, 0.28)',
          boxShadow: '0 10px 30px rgba(45, 38, 84, 0.28)',
        }}
      >
        {/* Top Row: Back/Center Button + World Name Ribbon + Honest Progress Badge */}
        <div className="flex items-center justify-between gap-2 min-w-0">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => scrollToActiveLesson('smooth')}
              className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 text-white transition-transform hover:scale-105 active:scale-95"
              style={{
                background: 'rgba(255, 255, 255, 0.2)',
                border: '1.5px solid rgba(255, 255, 255, 0.34)',
              }}
              aria-label="Center map on current lesson"
              title="Center on current lesson"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>

            {/* Tactile World Name Ribbon */}
            <button
              type="button"
              onClick={() => setIsWorldMenuOpen((prev) => !prev)}
              className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 rounded-full text-white transition-transform hover:scale-[1.01] active:scale-95 min-w-0 shadow-md"
              style={{
                background: activeWorld.ribbonGradient,
                border: '1.5px solid rgba(255, 255, 255, 0.5)',
              }}
              aria-expanded={isWorldMenuOpen}
              aria-haspopup="listbox"
            >
              <MapIcon className="w-4 h-4 text-[#F6D781] shrink-0" />
              <span className="text-sm sm:text-base font-black tracking-tight truncate">
                {activeWorld.worldName}
              </span>
              <ChevronDown
                className={`w-4 h-4 text-white/90 shrink-0 transition-transform duration-200 ${
                  isWorldMenuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
          </div>

          {/* Progress Badge */}
          <div
            className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 rounded-full text-xs font-mono font-extrabold text-white shrink-0"
            style={{
              background: 'rgba(45, 38, 84, 0.44)',
              border: '1.5px solid rgba(255, 255, 255, 0.25)',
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

        {/* World Selector Dropdown */}
        {isWorldMenuOpen && (
          <div
            role="listbox"
            aria-label="Choose Adventure World"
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
                  className="flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-2xl text-left transition-transform hover:scale-[1.01]"
                  style={{
                    background: selected
                      ? 'linear-gradient(135deg, rgba(244,96,123,0.95), rgba(249,158,133,0.95))'
                      : 'rgba(45, 38, 84, 0.5)',
                    border: selected
                      ? '1.5px solid rgba(255,255,255,0.65)'
                      : '1px solid rgba(255,255,255,0.2)',
                  }}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="text-xl shrink-0">{world.icon}</span>
                    <div className="min-w-0">
                      <div className="text-xs font-black text-white truncate">
                        {world.worldName}
                      </div>
                      <div className="text-[10px] text-white/80 truncate">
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

        {/* 4 Tactile Instrument Tabs (Piano | Guitar | Violin | Bansuri) */}
        <div className="grid grid-cols-4 gap-1.5 sm:gap-2" role="tablist" aria-label="Instrument Worlds">
          {WORLDS.map((world) => {
            const isActive = world.id === activeInstrument;
            return (
              <button
                key={world.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectInstrument(world.id)}
                className={`flex items-center justify-center gap-1 sm:gap-1.5 py-2 px-1.5 sm:px-2.5 rounded-2xl text-[11px] sm:text-xs font-black transition-all duration-200 min-w-0 ${
                  isActive
                    ? 'text-white scale-[1.02]'
                    : 'text-white/85 hover:text-white hover:bg-white/15'
                }`}
                style={
                  isActive
                    ? {
                        background: 'linear-gradient(135deg, #F4607B 0%, #F99E85 100%)',
                        boxShadow: '0 4px 14px rgba(244, 96, 123, 0.5), inset 0 1px 2px rgba(255,255,255,0.5)',
                        border: '1.5px solid rgba(255, 255, 255, 0.55)',
                      }
                    : {
                        background: 'rgba(255, 255, 255, 0.14)',
                        border: '1px solid rgba(255, 255, 255, 0.2)',
                      }
                }
              >
                <span className="text-sm sm:text-base leading-none shrink-0" aria-hidden="true">
                  {world.icon}
                </span>
                <span className="truncate">{world.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════
          INTERACTIVE PIXIJS + STORYBOOK SVG ADVENTURE MAP VIEWPORT
         ═══════════════════════════════════════════════════════════════ */}
      <div
        ref={mapViewportRef}
        className="relative w-full rounded-3xl overflow-hidden flex flex-col"
        style={{
          height: 'clamp(460px, calc(100dvh - 245px), 740px)',
          border: '2px solid rgba(255, 255, 255, 0.3)',
          boxShadow: '0 16px 42px rgba(45, 38, 84, 0.45)',
        }}
      >
        {/* Pinned Illustrated World Skyline Header Banner (Castle / Treehouse / Pavilion / Pagoda) */}
        <WorldSkylineHeaderBanner
          instrument={activeInstrument}
          world={activeWorld}
          onJumpToSummit={scrollToSummit}
        />

        {/* Scrollable 4-World Landscape + Golden Stepping-Stone Path + 24 Nodes */}
        <div
          ref={scrollContainerRef}
          className="relative flex-1 w-full overflow-y-auto overflow-x-hidden"
          aria-label={`${activeWorld.worldName} Scrollable Adventure Path`}
        >
          <div className="relative w-full" style={{ height: `${MAP_CANVAS_HEIGHT}px` }}>
            {/* 1. Bespoke Storybook World SVG Environment */}
            <ActiveWorldBackdrop instrument={activeInstrument} />

            {/* 2. Winding Golden Stepping-Stone S-Path SVG */}
            <svg
              viewBox={`0 0 ${MAP_PATH_VIEWBOX_W} ${MAP_CANVAS_HEIGHT}`}
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="vibexGoldenPath" x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0%" stopColor="#F6D781" />
                  <stop offset="50%" stopColor="#F99E85" />
                  <stop offset="100%" stopColor="#F6D781" />
                </linearGradient>
              </defs>

              {/* Stepping-stone road shadow base */}
              <path
                d={fullPathD}
                fill="none"
                stroke="rgba(45, 38, 84, 0.32)"
                strokeWidth="28"
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />

              {/* Main winding golden stepping-stone trail */}
              <path
                d={fullPathD}
                fill="none"
                stroke="url(#vibexGoldenPath)"
                strokeWidth="15"
                strokeDasharray="18 14"
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
                opacity="0.92"
              />

              {/* Solid glowing trail up to highest unlocked node */}
              {completedPathD && (
                <path
                  d={completedPathD}
                  fill="none"
                  stroke="#F6D781"
                  strokeWidth="8.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                  opacity="0.96"
                />
              )}

              {/* Subtle white sparkle dashes along path center */}
              <path
                d={fullPathD}
                fill="none"
                stroke="rgba(255, 255, 255, 0.58)"
                strokeWidth="3"
                strokeDasharray="6 20"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            {/* 3. Summit Landmark Banner */}
            <div
              className="pointer-events-none absolute left-1/2 -translate-x-1/2 z-10 px-4 py-1.5 rounded-full text-xs font-black tracking-wide text-white shadow-lg whitespace-nowrap"
              style={{
                top: '412px',
                background: 'rgba(89, 78, 173, 0.78)',
                backdropFilter: 'blur(12px)',
                border: '1.5px solid rgba(246, 215, 129, 0.65)',
              }}
            >
              ✨ {activeWorld.summitTitle} ✨
            </div>

            {/* 4. 24 Real Curriculum Lesson Nodes + Official Vibe/Echo Map Companion */}
            {positionedNodes.map(({ node, xPercent, yPx }) => {
              const isCurrent = node.lessonNumber === currentActiveLessonNum;
              return (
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
                    isCurrentActive={isCurrent}
                    isSelected={previewNode?.lesson.id === node.lesson.id}
                    onSelect={() => handleNodeTap(node)}
                  />
                  {isCurrent && (
                    <MapMentorCompanion
                      world={activeWorld}
                      placeOnLeft={xPercent > 52}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* 5. PixiJS Interactive Fantasy Atmosphere Layer (water ripples, starlight, clouds, notes, pointer ripples) */}
        <PixiAdventureCanvas
          world={pixiWorldKey}
          interactionTargetRef={mapViewportRef}
          className="z-[15]"
        />

        {/* Floating Status Toast inside Map */}
        {statusToast && (
          <div
            className="pointer-events-none absolute top-[134px] sm:top-[146px] left-1/2 -translate-x-1/2 z-20 px-4 py-2 rounded-full flex items-center gap-2 shadow-xl max-w-[92%] animate-in fade-in zoom-in-95 duration-200"
            style={{
              background: 'rgba(89, 78, 173, 0.94)',
              backdropFilter: 'blur(14px)',
              border: '1.5px solid rgba(246, 215, 129, 0.55)',
              color: '#FFFFFF',
            }}
          >
            <Sparkles className="w-4 h-4 text-[#F6D781] shrink-0" />
            <span className="text-xs font-black truncate">{statusToast}</span>
          </div>
        )}

        {/* Bottom-Left Active Lesson + Mentor Pill */}
        <div
          className="pointer-events-none absolute bottom-3 left-3 z-20 px-3 py-1.5 rounded-full text-[11px] font-extrabold text-white flex items-center gap-1.5 max-w-[68%]"
          style={{
            background: 'rgba(45, 38, 84, 0.65)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(255, 255, 255, 0.25)',
          }}
        >
          <Sparkles className="w-3.5 h-3.5 text-[#F6D781] shrink-0" />
          <span className="truncate">
            Lesson {currentActiveLessonNum} · {activeWorld.mentorName} guiding
          </span>
        </div>

        {/* Bottom-Right Jump-to-Current Button */}
        <button
          type="button"
          onClick={() => scrollToActiveLesson('smooth')}
          className="absolute bottom-3 right-3 z-20 px-3 py-2 rounded-full text-xs font-black text-white flex items-center gap-1.5 transition-transform hover:scale-105 active:scale-95"
          style={{
            background: 'linear-gradient(135deg, #F4607B 0%, #F99E85 100%)',
            boxShadow: '0 4px 16px rgba(244, 96, 123, 0.55)',
            border: '1.5px solid rgba(255, 255, 255, 0.6)',
          }}
          title="Center on current lesson"
        >
          <Compass className="w-4 h-4" />
          <span className="hidden sm:inline">Current</span>
        </button>
      </div>

      {/* ═══════════════════════════════════════════════════════════════
          BRIGHT CLAYMORPHIC LESSON PREVIEW CARD (with Official Vibe / Echo PNG)
         ═══════════════════════════════════════════════════════════════ */}
      {previewNode && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-200"
          style={{
            background: 'rgba(45, 38, 84, 0.58)',
            backdropFilter: 'blur(8px)',
          }}
          onClick={() => setPreviewNode(null)}
        >
          <div
            className="relative w-full max-w-md rounded-3xl p-5 sm:p-6 flex flex-col gap-4 animate-in zoom-in-95 duration-200"
            style={{
              background: 'linear-gradient(180deg, #FFFBF7 0%, #F6F3FF 100%)',
              color: '#2D2654',
              border: '2px solid #FFFFFF',
              boxShadow:
                '0 22px 48px rgba(45, 38, 84, 0.36), inset 0 2px 6px rgba(255, 255, 255, 0.95)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setPreviewNode(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center transition-transform hover:scale-105 active:scale-95"
              style={{
                background: '#EDE8FA',
                color: '#594EAD',
                border: '1px solid rgba(89, 78, 173, 0.2)',
              }}
              aria-label="Close lesson preview"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Header: Node Medallion + Real Lesson Title */}
            <div className="flex items-center gap-3.5 pr-9">
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center text-xl font-black shrink-0"
                style={
                  previewNode.status === 'locked'
                    ? {
                        background: 'rgba(89, 78, 173, 0.22)',
                        border: '3px solid rgba(89, 78, 173, 0.35)',
                        color: '#594EAD',
                      }
                    : previewNode.status === 'completed'
                    ? {
                        background: 'linear-gradient(135deg, #F6D781, #F99E85)',
                        border: '3px solid #FFFFFF',
                        boxShadow: '0 6px 16px rgba(246,215,129,0.55)',
                        color: '#2D2654',
                      }
                    : previewNode.status === 'in_progress'
                    ? {
                        background: 'linear-gradient(135deg, #5A9AD6, #594EAD)',
                        border: '3px solid #FFFFFF',
                        boxShadow: '0 6px 16px rgba(90,154,214,0.55)',
                        color: '#FFFFFF',
                      }
                    : {
                        background: 'linear-gradient(135deg, #F4607B, #F99E85)',
                        border: '3px solid #FFFFFF',
                        boxShadow: '0 6px 16px rgba(244,96,123,0.48)',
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
                  <span
                    className="text-[10px] font-mono font-black uppercase px-2.5 py-0.5 rounded-full"
                    style={{ background: '#EDE8FA', color: '#594EAD' }}
                  >
                    Lesson {previewNode.lessonNumber} · {activeWorld.worldName}
                  </span>
                  {previewNode.status === 'completed' && (
                    <span
                      className="text-[10px] font-mono font-black uppercase px-2 py-0.5 rounded-full flex items-center gap-1"
                      style={{ background: 'rgba(120,198,129,0.22)', color: '#2B6E34' }}
                    >
                      <CheckCircle2 className="w-3 h-3 text-[#78C681]" />
                      Completed
                    </span>
                  )}
                  {previewNode.status === 'in_progress' && (
                    <span
                      className="text-[10px] font-mono font-black uppercase px-2 py-0.5 rounded-full text-white"
                      style={{ background: '#5A9AD6' }}
                    >
                      In Progress
                    </span>
                  )}
                  {previewNode.isBoss && (
                    <span
                      className="text-[10px] font-mono font-black uppercase px-2 py-0.5 rounded-full"
                      style={{ background: 'rgba(246,215,129,0.45)', color: '#594EAD' }}
                    >
                      ★ Milestone
                    </span>
                  )}
                </div>
                <h2 className="text-lg font-black mt-1 leading-snug text-[#2D2654]">
                  {previewNode.lesson.title}
                </h2>
              </div>
            </div>

            <p className="text-xs font-medium leading-relaxed text-[#594EAD]/85">
              {previewNode.lesson.subtitle}
            </p>

            {/* Real Lesson Objectives */}
            <div
              className="rounded-2xl p-3 flex flex-col gap-1.5"
              style={{
                background: '#FFFFFF',
                border: '1px solid rgba(89, 78, 173, 0.14)',
                boxShadow: 'inset 0 2px 5px rgba(89, 78, 173, 0.06)',
              }}
            >
              <div className="flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-[#594EAD]">
                <Target className="w-3.5 h-3.5 text-[#F4607B]" />
                <span>Lesson Objectives</span>
              </div>
              <ul className="flex flex-col gap-1">
                {previewObjectives.map((obj, idx) => (
                  <li key={idx} className="text-xs font-semibold text-[#2D2654] flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#78C681] mt-1.5 shrink-0" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Metadata Pills */}
            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div
                className="p-2.5 rounded-2xl flex flex-col items-center gap-1"
                style={{
                  background: '#FFFFFF',
                  border: '1px solid rgba(90, 154, 214, 0.28)',
                  boxShadow: '0 3px 10px rgba(89, 78, 173, 0.08)',
                }}
              >
                <Clock className="w-4 h-4 text-[#5A9AD6]" />
                <span className="font-mono text-[11px] font-extrabold text-[#2D2654]">
                  {previewNode.lesson.durationMinutes} min
                </span>
              </div>
              <div
                className="p-2.5 rounded-2xl flex flex-col items-center gap-1"
                style={{
                  background: '#FFFFFF',
                  border: '1px solid rgba(120, 198, 129, 0.35)',
                  boxShadow: '0 3px 10px rgba(89, 78, 173, 0.08)',
                }}
              >
                <Sparkles className="w-4 h-4 text-[#78C681]" />
                <span className="font-mono text-[11px] font-extrabold text-[#2D2654]">
                  +{previewNode.lesson.xpReward} XP
                </span>
              </div>
              <div
                className="p-2.5 rounded-2xl flex flex-col items-center gap-1"
                style={{
                  background: '#FFFFFF',
                  border: '1px solid rgba(246, 215, 129, 0.55)',
                  boxShadow: '0 3px 10px rgba(89, 78, 173, 0.08)',
                }}
              >
                <Star className="w-4 h-4 fill-[#F6D781] text-[#F99E85]" />
                <span className="font-mono text-[11px] font-extrabold text-[#2D2654]">
                  {previewNode.stars}/3 Stars
                </span>
              </div>
            </div>

            {/* Official Vibe / Echo Mentor Guidance Block with Real PNG Sprite */}
            <div
              className="p-3.5 rounded-2xl flex items-center gap-3"
              style={{
                background: 'linear-gradient(135deg, rgba(249,158,133,0.16), rgba(90,154,214,0.12))',
                border: '1.5px solid rgba(244, 96, 123, 0.22)',
              }}
            >
              <div className="w-14 h-14 rounded-full overflow-hidden shrink-0 border-2 border-white shadow-md bg-[#FFF9FD] flex items-center justify-center">
                <OfficialMentorSprite
                  mentor={
                    activeWorld.mentorName.toLowerCase() === 'echo'
                      ? 'echo'
                      : 'vibe'
                  }
                  variant="portrait"
                  size={56}
                  shape="circle"
                  alt={`${activeWorld.mentorName} Mentor`}
                />
              </div>
              <div className="text-xs leading-relaxed min-w-0">
                <span className="font-black block text-[#594EAD]">
                  {activeWorld.mentorName} · {activeWorld.label} Mentor
                </span>
                <span className="text-[#2D2654]/85 font-medium">
                  {previewNode.lesson.mentorDialogue ||
                    `Focus on ${previewNode.lesson.concept} at a relaxed tempo.`}
                </span>
              </div>
            </div>

            {/* Locked Notice vs Start / Resume / Revisit Action */}
            {previewNode.status === 'locked' ? (
              <div
                className="p-3.5 rounded-2xl flex items-center gap-2.5 text-xs font-extrabold"
                style={{
                  background: '#EDE8FA',
                  color: '#594EAD',
                  border: '1px solid rgba(89, 78, 173, 0.22)',
                }}
                data-locked-notice="true"
              >
                <Lock className="w-4 h-4 shrink-0 text-[#F4607B]" />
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
                    background:
                      previewNode.status === 'in_progress'
                        ? 'linear-gradient(135deg, #5A9AD6 0%, #594EAD 100%)'
                        : 'linear-gradient(135deg, #F4607B 0%, #F99E85 100%)',
                    boxShadow:
                      previewNode.status === 'in_progress'
                        ? '0 6px 20px rgba(90, 154, 214, 0.48)'
                        : '0 6px 20px rgba(244, 96, 123, 0.48)',
                    border: '1.5px solid rgba(255, 255, 255, 0.65)',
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
                    className="py-3.5 px-4 rounded-2xl font-extrabold text-xs flex items-center justify-center gap-1.5 transition-transform hover:scale-[1.02] active:scale-95"
                    style={{
                      background: '#EDE8FA',
                      color: '#594EAD',
                      border: '1.5px solid rgba(89, 78, 173, 0.22)',
                    }}
                    title="Practice independently in Practice Studio"
                  >
                    <Zap className="w-4 h-4 text-[#F4607B]" />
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
