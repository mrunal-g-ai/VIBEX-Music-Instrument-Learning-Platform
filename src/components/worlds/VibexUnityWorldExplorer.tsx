/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * VibexUnityWorldExplorer — Full-Screen Continuous Candy Crush-Style Adventure Map
 * 100% full-bleed vertically scrollable illustrated fantasy world (ZERO right-hand panel!)
 * powered by the data-driven continuous layout engine (supports 24, 36, 60, 100+ lessons
 * seamlessly), with bespoke 3D painted Summit Crown artwork, flowing turquoise Blue Lagoon
 * river, instrument-themed bridges, Act Transition Gateways, raised 3D sculpted nodes,
 * official Vibe/Echo portrait medallion, transparent PixiJS atmospheric FX overlay,
 * drag-to-scroll + zoom (0.85x–1.4x) + persisted scroll position, and compact lesson popup.
 *
 * Official 6-Colour VIBEX Palette:
 * Dusty Red #F4607B | Dreamcicle #F99E85 | Dandelion #F6D781
 * Spring Green #78C681 | Blue Lagoon #5A9AD6 | Plum Purple #594EAD
 */

import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { InstrumentType } from '../../types/vibex';
import { KingdomLesson } from '../../types/kingdomAdventure';
import { useInstrument } from '../../contexts/InstrumentContext';
import { UnifiedKingdomProgressService } from '../../services/unifiedKingdomProgressService';
import {
  resolveContinuousWorldMap,
  ResolvedMapLessonNode,
} from '../../services/mapLessonResolver';
import {
  ActGatewayLandmark,
  WorldDecorativeLandmark,
  buildSmoothCubicRoadPath,
} from '../../services/mapLayoutEngine';
import { MapLessonExperienceView } from './MapLessonExperienceView';
import {
  AdventureWorldKey,
  PixiAdventureCanvas,
  instrumentToWorldKey,
} from './PixiAdventureCanvas';
import {
  OfficialMentorId,
  OfficialMentorSprite,
} from '../common/OfficialMentorSprite';
import {
  BookOpen,
  CheckCircle2,
  Clock,
  Compass,
  Crown,
  Lock,
  Minus,
  Play,
  Plus,
  RotateCcw,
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

interface WorldVisualTheme {
  id: InstrumentType;
  worldKey: AdventureWorldKey;
  shortLabel: string;
  worldName: string;
  summitTitle: string;
  mapImage: string;
  mentorId: OfficialMentorId;
  mentorName: 'Vibe' | 'Echo';
  mentorCheer: string;
  icon: string;
  ribbonGradient: string;
  biomeGradient: string;
  hillColors: [string, string, string];
  treePalette: [string, string, string];
  roofColor: string;
  blossomColor: string;
}

const WORLDS: WorldVisualTheme[] = [
  {
    id: 'keyboard',
    worldKey: 'piano',
    shortLabel: 'Piano',
    worldName: 'Piano Kingdom',
    summitTitle: 'Piano Castle Summit',
    mapImage: '/assets/maps/piano-kingdom-world.jpg',
    mentorId: 'vibe',
    mentorName: 'Vibe',
    mentorCheer: "Let's play!",
    icon: '🎹',
    ribbonGradient: 'linear-gradient(135deg, #F4607B 0%, #594EAD 100%)',
    biomeGradient:
      'linear-gradient(180deg, #594EAD 0%, #6D62C2 9%, #5A9AD6 20%, #7CC4A4 36%, #78C681 58%, #9AD489 80%, #BFE19A 93%, #F6D781 100%)',
    hillColors: ['#66BA72', '#78C681', '#95D68F'],
    treePalette: ['#52A862', '#F4607B', '#F99E85'],
    roofColor: '#F4607B',
    blossomColor: '#F4607B',
  },
  {
    id: 'guitar',
    worldKey: 'guitar',
    shortLabel: 'Guitar',
    worldName: 'Guitar Grove',
    summitTitle: 'Treehouse Palace Summit',
    mapImage: '/assets/maps/guitar-grove-world.jpg',
    mentorId: 'vibe',
    mentorName: 'Vibe',
    mentorCheer: 'Your turn!',
    icon: '🎸',
    ribbonGradient: 'linear-gradient(135deg, #78C681 0%, #5A9AD6 100%)',
    biomeGradient:
      'linear-gradient(180deg, #4B7EB8 0%, #5A9AD6 11%, #68B99B 26%, #78C681 48%, #8FD07E 72%, #B9DE8A 89%, #F6D781 100%)',
    hillColors: ['#57AD66', '#78C681', '#A5DA88'],
    treePalette: ['#4E9E5D', '#78C681', '#F6D781'],
    roofColor: '#F99E85',
    blossomColor: '#F6D781',
  },
  {
    id: 'violin',
    worldKey: 'violin',
    shortLabel: 'Violin',
    worldName: 'Violin Valley',
    summitTitle: 'Alpine Conservatory Summit',
    mapImage: '/assets/maps/violin-valley-world.jpg',
    mentorId: 'echo',
    mentorName: 'Echo',
    mentorCheer: "Let's play!",
    icon: '🎻',
    ribbonGradient: 'linear-gradient(135deg, #594EAD 0%, #5A9AD6 100%)',
    biomeGradient:
      'linear-gradient(180deg, #4B4196 0%, #594EAD 10%, #5A9AD6 24%, #75B8BE 42%, #78C681 65%, #99D198 85%, #E7D9A1 100%)',
    hillColors: ['#5E9E8C', '#78C681', '#9BD39A'],
    treePalette: ['#4A8E68', '#594EAD', '#F4607B'],
    roofColor: '#594EAD',
    blossomColor: '#F99E85',
  },
  {
    id: 'bansuri',
    worldKey: 'bansuri',
    shortLabel: 'Bansuri',
    worldName: 'Bansuri Bay',
    summitTitle: 'Pagoda Sanctuary Summit',
    mapImage: '/assets/maps/bansuri-bay-world.jpg',
    mentorId: 'echo',
    mentorName: 'Echo',
    mentorCheer: 'Your turn!',
    icon: '🪈',
    ribbonGradient: 'linear-gradient(135deg, #5A9AD6 0%, #78C681 100%)',
    biomeGradient:
      'linear-gradient(180deg, #467BB8 0%, #5A9AD6 12%, #6BC2B0 28%, #78C681 52%, #8FD196 76%, #C8DC9B 90%, #F99E85 100%)',
    hillColors: ['#51AE88', '#78C681', '#9CD8A0'],
    treePalette: ['#4D9E6C', '#78C681', '#5A9AD6'],
    roofColor: '#F4607B',
    blossomColor: '#F4607B',
  },
];

const WORLD_MAP: Record<InstrumentType, WorldVisualTheme> = WORLDS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<InstrumentType, WorldVisualTheme>
);

const MIN_ZOOM = 0.85;
const MAX_ZOOM = 1.4;
const SCROLL_STORAGE_PREFIX = 'vibex_candy_map_scroll_v1_';

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function readPersistedScroll(instrument: InstrumentType): number | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(`${SCROLL_STORAGE_PREFIX}${instrument}`);
    if (raw === null) return null;
    const parsed = Number(raw);
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
  } catch {
    return null;
  }
}

function writePersistedScroll(instrument: InstrumentType, scrollTop: number): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(
      `${SCROLL_STORAGE_PREFIX}${instrument}`,
      String(Math.max(0, Math.round(scrollTop)))
    );
  } catch {
    // ignore storage quota failures
  }
}

type EnrichedPreviewLesson = KingdomLesson & {
  actName?: string;
  difficulty?: string;
  pedagogy?: {
    learningObjective?: string;
  };
};

/* ──────────────────────────────────────────────────────────────────────────
 * Crisp Aspect-Preserving Illustrated Fantasy Landmark Decorations
 * Rendered at exact off-path / river-bridge anchor coordinates so trees,
 * cottages, gazebos, bridges, gardens, and waterfalls stay razor-sharp and
 * unstretched across mobile, tablet, and desktop.
 * ────────────────────────────────────────────────────────────────────────── */

const ScenicLandmarkArtwork: React.FC<{
  landmark: WorldDecorativeLandmark;
  world: WorldVisualTheme;
  totalHeight: number;
}> = React.memo(({ landmark, world, totalHeight }) => {
  const topPct = (landmark.y / totalHeight) * 100;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute select-none"
      style={{
        left: `${landmark.xPct}%`,
        top: `${topPct}%`,
        transform: `translate(-50%, -50%) scale(${landmark.scale}) rotate(${landmark.rotation}deg)`,
        zIndex: landmark.kind === 'bridge' ? 6 : 4,
      }}
    >
      {landmark.kind === 'bridge' && (
        <svg width="116" height="58" viewBox="0 0 116 58" fill="none">
          {/* Contact water shadow */}
          <ellipse cx="58" cy="48" rx="48" ry="8" fill="rgba(45,38,84,0.28)" />
          {/* Curved bridge deck */}
          <path
            d="M10 38 Q58 14 106 38 L100 47 Q58 26 16 47 Z"
            fill={world.id === 'keyboard' ? '#FFFDF7' : world.id === 'bansuri' ? '#F6D781' : '#F99E85'}
            stroke="#594EAD"
            strokeWidth="2.4"
          />
          {/* Instrument-themed bridge inlay */}
          {world.id === 'keyboard' ? (
            <>
              {[28, 38, 48, 60, 70, 80].map((kx) => (
                <rect
                  key={kx}
                  x={kx}
                  y="24"
                  width="5"
                  height="11"
                  rx="1.5"
                  fill="#2D2654"
                />
              ))}
            </>
          ) : world.id === 'guitar' ? (
            <>
              <path d="M16 36 Q58 18 100 36" stroke="#F6D781" strokeWidth="1.6" />
              <path d="M18 40 Q58 22 98 40" stroke="#FFFDF5" strokeWidth="1.2" />
            </>
          ) : world.id === 'violin' ? (
            <>
              <path d="M14 30 Q58 8 102 30" stroke="#F6D781" strokeWidth="3" strokeLinecap="round" />
              <path d="M16 33 Q58 12 100 33" stroke="#FFFDF5" strokeWidth="1.3" />
            </>
          ) : (
            <>
              {[24, 38, 52, 66, 80, 92].map((bx) => (
                <line
                  key={bx}
                  x1={bx}
                  y1="23"
                  x2={bx}
                  y2="41"
                  stroke="#5E8F5B"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              ))}
            </>
          )}
          {/* Stone pillars */}
          <circle cx="14" cy="36" r="5" fill="#F6D781" stroke="#594EAD" strokeWidth="2" />
          <circle cx="102" cy="36" r="5" fill="#F6D781" stroke="#594EAD" strokeWidth="2" />
        </svg>
      )}

      {landmark.kind === 'cottage' && (
        <svg width="86" height="82" viewBox="0 0 86 82" fill="none">
          <ellipse cx="43" cy="72" rx="34" ry="8" fill="rgba(45,38,84,0.22)" />
          <rect x="20" y="38" width="46" height="32" rx="8" fill="#FFF7EC" stroke="#594EAD" strokeWidth="2.2" />
          <path d="M12 42 L43 12 L74 42 Z" fill={world.roofColor} stroke="#594EAD" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M18 40 L43 17 L68 40" stroke="rgba(255,255,255,0.45)" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="37" y="51" width="12" height="19" rx="6" fill="#594EAD" />
          <circle cx="29" cy="50" r="4.5" fill="#F6D781" stroke="#594EAD" strokeWidth="1.5" />
          <circle cx="57" cy="50" r="4.5" fill="#F6D781" stroke="#594EAD" strokeWidth="1.5" />
        </svg>
      )}

      {landmark.kind === 'gazebo' && (
        <svg width="82" height="82" viewBox="0 0 82 82" fill="none">
          <ellipse cx="41" cy="72" rx="30" ry="7" fill="rgba(45,38,84,0.22)" />
          <rect x="18" y="64" width="46" height="8" rx="4" fill="#FFF5E4" stroke="#594EAD" strokeWidth="2" />
          <line x1="25" y1="36" x2="25" y2="64" stroke="#FFFDF8" strokeWidth="4" />
          <line x1="57" y1="36" x2="57" y2="64" stroke="#FFFDF8" strokeWidth="4" />
          <line x1="41" y1="36" x2="41" y2="64" stroke="#FFFDF8" strokeWidth="3" opacity="0.7" />
          <path d="M12 38 Q41 6 70 38 Z" fill="#F99E85" stroke="#594EAD" strokeWidth="2.2" />
          <circle cx="41" cy="14" r="4.5" fill="#F6D781" stroke="#594EAD" strokeWidth="1.6" />
        </svg>
      )}

      {landmark.kind === 'tree_cluster' && (
        <svg width="86" height="84" viewBox="0 0 86 84" fill="none">
          <ellipse cx="43" cy="74" rx="30" ry="7" fill="rgba(45,38,84,0.2)" />
          <rect x="38" y="48" width="10" height="24" rx="4" fill="#7D584B" />
          <rect x="20" y="54" width="7" height="18" rx="3" fill="#7D584B" />
          <circle cx="24" cy="46" r="15" fill={world.treePalette[0]} stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
          <circle cx="60" cy="49" r="14" fill={world.treePalette[landmark.variant % 3]} stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
          <circle cx="43" cy="34" r="22" fill={world.treePalette[(landmark.variant + 1) % 3]} stroke="rgba(255,255,255,0.5)" strokeWidth="2" />
          <circle cx="36" cy="26" r="7" fill="rgba(255,255,255,0.28)" />
        </svg>
      )}

      {landmark.kind === 'flower_garden' && (
        <svg width="74" height="52" viewBox="0 0 74 52" fill="none">
          <ellipse cx="37" cy="38" rx="30" ry="11" fill="#68BC72" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
          {[
            { cx: 20, cy: 33, c: world.blossomColor },
            { cx: 34, cy: 28, c: '#F6D781' },
            { cx: 48, cy: 33, c: '#F99E85' },
            { cx: 28, cy: 40, c: '#FFFDF7' },
            { cx: 56, cy: 39, c: '#F4607B' },
          ].map((fl, idx) => (
            <g key={idx}>
              <circle cx={fl.cx} cy={fl.cy} r="5.2" fill={fl.c} />
              <circle cx={fl.cx} cy={fl.cy} r="2" fill="#FFFDF5" />
            </g>
          ))}
        </svg>
      )}

      {landmark.kind === 'mushroom_ring' && (
        <svg width="68" height="54" viewBox="0 0 68 54" fill="none">
          <ellipse cx="34" cy="44" rx="25" ry="7" fill="rgba(45,38,84,0.18)" />
          <rect x="19" y="29" width="7" height="14" rx="3" fill="#FFF8EE" />
          <path d="M10 31 Q22.5 14 35 31 Z" fill="#F4607B" stroke="#594EAD" strokeWidth="1.6" />
          <circle cx="20" cy="24" r="2.2" fill="#FFFDF7" />
          <circle cx="27" cy="26" r="1.8" fill="#FFFDF7" />
          <rect x="42" y="33" width="6" height="11" rx="3" fill="#FFF8EE" />
          <path d="M35 35 Q45 22 55 35 Z" fill="#F6D781" stroke="#594EAD" strokeWidth="1.5" />
          <circle cx="45" cy="29" r="1.8" fill="#FFFDF7" />
        </svg>
      )}

      {landmark.kind === 'waterfall' && (
        <svg width="76" height="84" viewBox="0 0 76 84" fill="none">
          <path d="M12 72 Q20 20 38 14 Q56 20 64 72 Z" fill="#594EAD" opacity="0.55" />
          <path d="M26 20 Q38 16 50 20 L54 70 Q38 76 22 70 Z" fill="#5A9AD6" />
          <path d="M32 22 L30 68 M40 20 L40 70 M46 23 L48 68" stroke="#7EE8FA" strokeWidth="2.8" strokeLinecap="round" opacity="0.85" />
          <ellipse cx="38" cy="72" rx="24" ry="7" fill="#FFFFFF" opacity="0.72" />
        </svg>
      )}

      {landmark.kind === 'lantern' && (
        <svg width="46" height="66" viewBox="0 0 46 66" fill="none">
          <ellipse cx="23" cy="60" rx="12" ry="4" fill="rgba(45,38,84,0.22)" />
          <rect x="20.5" y="24" width="5" height="34" rx="2.5" fill="#594EAD" />
          <circle cx="23" cy="20" r="14" fill="rgba(246,215,129,0.34)" />
          <rect x="16" y="13" width="14" height="14" rx="5" fill="#F6D781" stroke="#594EAD" strokeWidth="2" />
          <circle cx="23" cy="20" r="3.5" fill="#FFFFFF" />
        </svg>
      )}

      {landmark.kind === 'pond' && (
        <svg width="88" height="54" viewBox="0 0 88 54" fill="none">
          <ellipse cx="44" cy="30" rx="38" ry="18" fill="#5A9AD6" stroke="#7EE8FA" strokeWidth="3" />
          <ellipse cx="42" cy="28" rx="24" ry="9" fill="#7EE8FA" opacity="0.45" />
          <circle cx="28" cy="29" r="6" fill="#78C681" />
          <circle cx="58" cy="33" r="5.5" fill="#78C681" />
          <circle cx="58" cy="32" r="2.8" fill="#F4607B" />
        </svg>
      )}
    </div>
  );
});

ScenicLandmarkArtwork.displayName = 'ScenicLandmarkArtwork';

/* ──────────────────────────────────────────────────────────────────────────
 * Glowing Act Transition Gateway Arch (Act II · Intermediate, Act III · Advanced, etc.)
 * ────────────────────────────────────────────────────────────────────────── */

const ActTransitionGateway: React.FC<{
  gateway: ActGatewayLandmark;
  totalHeight: number;
}> = React.memo(({ gateway, totalHeight }) => {
  const topPct = (gateway.y / totalHeight) * 100;

  return (
    <div
      data-act-gateway={gateway.actNumber}
      className="pointer-events-none absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-[92%] max-w-[520px] flex flex-col items-center z-[11]"
      style={{ top: `${topPct}%` }}
    >
      {/* Glowing ornamental arch line spanning across the valley */}
      <div
        className="w-full h-[2px] rounded-full opacity-75"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${gateway.accentColor} 22%, #F6D781 50%, ${gateway.accentColor} 78%, transparent 100%)`,
          boxShadow: `0 0 14px ${gateway.accentColor}`,
        }}
      />
      {/* Sculpted Gateway Crest Pill */}
      <div
        className="-mt-4 px-4 py-1.5 rounded-full flex items-center gap-2 shadow-xl"
        style={{
          background: 'linear-gradient(135deg, rgba(45, 34, 96, 0.92) 0%, rgba(89, 78, 173, 0.9) 100%)',
          border: '2px solid #F6D781',
          boxShadow: '0 8px 24px rgba(34, 22, 78, 0.42), inset 0 1px 0 rgba(255,255,255,0.4)',
        }}
      >
        <Crown className="w-3.5 h-3.5 fill-[#F6D781] text-[#F6D781] shrink-0" />
        <div className="flex items-center gap-2 text-white">
          <span className="text-[11px] sm:text-xs font-black tracking-tight whitespace-nowrap">
            {gateway.title}
          </span>
          <span className="text-white/40 text-xs">·</span>
          <span className="text-[10px] sm:text-[11px] font-bold text-[#F6D781] whitespace-nowrap">
            {gateway.subtitle}
          </span>
        </div>
      </div>
    </div>
  );
});

ActTransitionGateway.displayName = 'ActTransitionGateway';

/* ──────────────────────────────────────────────────────────────────────────
 * Raised 3D Sculpted Stone/Enamel Lesson Platform (min 56px touch target)
 * Physically seated onto the cream-gold cobblestone road with ground shadow,
 * 3D extruded cylinder lip, specular dome shine, arched star crown,
 * and circular Vibe / Echo portrait medallion beside the active lesson!
 * ────────────────────────────────────────────────────────────────────────── */

interface SculptedLessonPlatformProps {
  node: ResolvedMapLessonNode;
  world: WorldVisualTheme;
  isCurrentActive: boolean;
  isSelected: boolean;
  isShaking: boolean;
  onSelect: () => void;
}

const SculptedLessonPlatform: React.FC<SculptedLessonPlatformProps> = React.memo(
  ({ node, world, isCurrentActive, isSelected, isShaking, onSelect }) => {
    const isCompleted = node.status === 'completed';
    const isInProgress = node.status === 'in_progress';
    const isAvailable = node.status === 'unlocked';
    const isLocked = node.status === 'locked';

    const stateLabel = isCompleted
      ? 'completed'
      : isInProgress
      ? 'in_progress'
      : isAvailable
      ? 'available'
      : 'locked';

    const isHero = isCurrentActive && !isLocked;

    const discStyle: React.CSSProperties = isCompleted
      ? {
          background: 'linear-gradient(160deg, #FFF2BC 0%, #F6D781 42%, #F99E85 100%)',
          borderTop: '2.5px solid #FFFDF2',
          borderLeft: '2.5px solid #FBE3A1',
          borderRight: '2.5px solid #F9AE8B',
          borderBottom: '7px solid #B86B2B',
          boxShadow: isSelected
            ? '0 0 0 4px rgba(255,255,255,0.8), 0 10px 22px rgba(184,107,43,0.58), inset 0 2px 4px rgba(255,255,255,0.85)'
            : '0 7px 16px rgba(45,26,88,0.42), 0 0 16px rgba(246,215,129,0.52), inset 0 2px 4px rgba(255,255,255,0.75)',
        }
      : isInProgress
      ? {
          background: 'linear-gradient(155deg, #86C8FF 0%, #5A9AD6 48%, #594EAD 100%)',
          borderTop: '2.5px solid #FFFFFF',
          borderLeft: '2.5px solid #C5E4FF',
          borderRight: '2.5px solid #8D84DA',
          borderBottom: '8px solid #365E99',
          boxShadow: isSelected
            ? '0 0 0 4px rgba(126,232,250,0.9), 0 10px 26px rgba(54,94,153,0.68), inset 0 2px 5px rgba(255,255,255,0.78)'
            : '0 7px 20px rgba(42,30,96,0.52), 0 0 20px rgba(90,154,214,0.7), inset 0 2px 5px rgba(255,255,255,0.74)',
        }
      : isAvailable
      ? {
          background: 'linear-gradient(155deg, #FF839B 0%, #F4607B 48%, #F99E85 100%)',
          borderTop: '3px solid #FFFFFF',
          borderLeft: '2.5px solid #FFD3DC',
          borderRight: '2.5px solid #FFBDA8',
          borderBottom: '8px solid #B8294A',
          boxShadow: isSelected
            ? '0 0 0 4px rgba(255,255,255,0.85), 0 10px 26px rgba(244,96,123,0.78), inset 0 2px 5px rgba(255,255,255,0.8)'
            : '0 8px 20px rgba(45,22,78,0.48), 0 0 24px rgba(244,96,123,0.72), inset 0 2px 5px rgba(255,255,255,0.75)',
        }
      : {
          background: 'linear-gradient(160deg, #C6BAEF 0%, #A99BD6 42%, #7C6DB8 100%)',
          borderTop: '2.5px solid rgba(235, 228, 255, 0.88)',
          borderLeft: '2px solid rgba(212, 200, 248, 0.68)',
          borderRight: '2px solid rgba(132, 118, 196, 0.72)',
          borderBottom: '7px solid #4E4287',
          boxShadow:
            '0 6px 14px rgba(36,24,78,0.42), inset 0 2px 4px rgba(255,255,255,0.48)',
        };

    const placeMentorOnLeft = node.xPct > 52;

    return (
      <div className="relative flex flex-col items-center">
        {/* Official Circular Vibe / Echo Portrait Medallion beside the Active Node */}
        {isHero && (
          <div
            className={`pointer-events-none absolute top-1/2 -translate-y-[58%] flex flex-col items-center z-20 ${
              placeMentorOnLeft ? 'right-[72px] sm:right-[82px]' : 'left-[72px] sm:left-[82px]'
            }`}
            data-map-mentor={world.mentorId}
          >
            <span
              className="px-2.5 py-0.5 rounded-full text-[10px] font-black whitespace-nowrap shadow-md mb-1 leading-tight"
              style={{
                background: '#FFFBF7',
                color: '#2D2654',
                border: '1.5px solid #F6D781',
                boxShadow: '0 4px 12px rgba(36, 24, 78, 0.32)',
              }}
            >
              {world.mentorCheer}
            </span>
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden border-[3px] border-white shadow-[0_8px_18px_rgba(36,24,78,0.46)] bg-[#FFF9FD] flex items-center justify-center vibex-mentor-float">
              <OfficialMentorSprite
                mentor={world.mentorId}
                variant="portrait"
                size={52}
                shape="circle"
                alt={`${world.mentorName} — ${world.worldName} Mentor`}
              />
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelect();
          }}
          data-node-status={stateLabel}
          data-lesson-number={node.lessonNumber}
          data-lesson-id={node.lesson.id}
          aria-label={`Lesson ${node.lessonNumber}: ${node.lesson.title} (${stateLabel})`}
          className={`group relative min-w-[58px] min-h-[58px] flex flex-col items-center justify-center focus:outline-none cursor-pointer touch-manipulation ${
            isShaking ? 'vibex-node-shake' : ''
          }`}
        >
          {/* Arched 3-Star Crown above Completed Platforms OR Boss Crown */}
          {isCompleted ? (
            <div
              className="pointer-events-none absolute -top-[16px] left-1/2 -translate-x-1/2 flex items-end justify-center gap-0.5 z-20"
              aria-label={`${node.stars} of 3 stars earned`}
            >
              {[1, 2, 3].map((s) => {
                const earned = s <= node.stars;
                const archClass =
                  s === 1
                    ? '-rotate-[18deg] translate-y-[2px]'
                    : s === 2
                    ? '-translate-y-[3px] scale-110'
                    : 'rotate-[18deg] translate-y-[2px]';
                return (
                  <Star
                    key={s}
                    className={`w-4 h-4 transition-transform ${archClass} ${
                      earned
                        ? 'fill-[#F6D781] text-[#D9822B] drop-shadow-[0_2px_4px_rgba(45,28,88,0.55)]'
                        : 'fill-[#2D2654]/45 text-white/55'
                    }`}
                    strokeWidth={2}
                  />
                );
              })}
            </div>
          ) : node.isBoss ? (
            <span
              className="pointer-events-none absolute -top-[14px] left-1/2 -translate-x-1/2 z-20 drop-shadow-[0_2px_4px_rgba(36,24,78,0.6)]"
              aria-hidden="true"
            >
              <Crown className="w-5 h-5 fill-[#F6D781] text-[#B86B2B]" />
            </span>
          ) : null}

          {/* Perspective Elliptical Ground Contact Shadow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-[0px] w-[62px] h-[18px] rounded-full blur-[4px]"
            style={{ background: 'rgba(36, 24, 78, 0.42)' }}
          />

          {/* Soft Breathing Golden-Pink / Blue Lagoon Road Beacon Ring */}
          {isAvailable && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[46%] w-[82px] h-[64px] rounded-full border-[3px] border-[#F6D781]/95 vibex-beacon-ring"
            />
          )}
          {isInProgress && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[46%] w-[84px] h-[66px] rounded-full border-[3px] border-[#7EE8FA]/95 vibex-beacon-ring"
            />
          )}

          {/* 3D Sculpted Cylinder Platform Pedestal (min 56px touch target) */}
          <div
            className={`relative rounded-[50%] flex items-center justify-center transition-transform duration-200 ${
              isHero
                ? 'w-[66px] h-[56px] sm:w-[70px] sm:h-[60px]'
                : node.isBoss
                ? 'w-[62px] h-[54px]'
                : 'w-[58px] h-[50px]'
            } ${
              isSelected
                ? 'scale-110 -translate-y-0.5'
                : 'group-hover:scale-108 group-hover:-translate-y-0.5 group-active:scale-95 group-active:translate-y-0.5'
            }`}
            style={discStyle}
          >
            {/* Curved Glossy Specular Dome Highlight Arc */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-[3px] left-[10px] right-[10px] h-[13px] rounded-full"
              style={{
                background: isLocked
                  ? 'linear-gradient(180deg, rgba(255,255,255,0.44) 0%, rgba(255,255,255,0) 100%)'
                  : 'linear-gradient(180deg, rgba(255,255,255,0.72) 0%, rgba(255,255,255,0) 100%)',
              }}
            />

            {/* Embossed Lesson Number or Raised White Padlock + Subtle Number */}
            {isLocked ? (
              <div className="flex flex-col items-center justify-center leading-none">
                <Lock
                  className="w-[17px] h-[17px] text-white/95 drop-shadow-[0_2px_2px_rgba(52,38,108,0.55)]"
                  strokeWidth={2.6}
                />
                <span className="text-[10px] font-black text-white/90 mt-0.5 leading-none select-none">
                  {node.lessonNumber}
                </span>
              </div>
            ) : (
              <span
                className={`text-lg sm:text-xl font-black tracking-tight leading-none select-none ${
                  isCompleted
                    ? 'text-[#2D2654] drop-shadow-[0_1px_0_rgba(255,255,255,0.68)]'
                    : 'text-white drop-shadow-[0_2px_2px_rgba(72,20,56,0.5)]'
                }`}
              >
                {node.lessonNumber}
              </span>
            )}
          </div>

          {/* Compact Title Pill — Always visible on Active/Boss nodes, revealed on hover/focus otherwise */}
          <span
            className={`pointer-events-none absolute top-full mt-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold whitespace-nowrap max-w-[160px] truncate transition-all duration-150 z-30 ${
              isHero || node.isBoss
                ? 'opacity-100 scale-100'
                : 'opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 group-focus-visible:opacity-100 group-focus-visible:scale-100'
            }`}
            style={{
              background: isInProgress
                ? 'rgba(54, 94, 153, 0.92)'
                : node.isBoss && !isHero
                ? 'rgba(89, 78, 173, 0.88)'
                : 'rgba(45, 38, 84, 0.88)',
              color: '#FFFFFF',
              border:
                isHero || node.isBoss
                  ? '1px solid rgba(246, 215, 129, 0.78)'
                  : '1px solid rgba(255, 255, 255, 0.28)',
              boxShadow: '0 4px 12px rgba(24, 16, 56, 0.42)',
              backdropFilter: 'blur(8px)',
            }}
          >
            {isLocked ? `Lesson ${node.lessonNumber} · ${node.lesson.title}` : node.lesson.title}
          </span>
        </button>
      </div>
    );
  }
);

SculptedLessonPlatform.displayName = 'SculptedLessonPlatform';

/* ──────────────────────────────────────────────────────────────────────────
 * Main Component: VibexUnityWorldExplorer (100% Full-Screen Continuous Map)
 * ────────────────────────────────────────────────────────────────────────── */

export const VibexUnityWorldExplorer: React.FC<VibexUnityWorldExplorerProps> = ({
  activeInstrument,
  onNavigateToPractice,
}) => {
  const { setActiveInstrument } = useInstrument();
  const progressService = useRef(UnifiedKingdomProgressService.getInstance());
  const outerFrameRef = useRef<HTMLDivElement | null>(null);
  const scrollViewportRef = useRef<HTMLDivElement | null>(null);

  const [progressTick, setProgressTick] = useState(0);
  const [previewNode, setPreviewNode] = useState<ResolvedMapLessonNode | null>(null);
  const [activeLessonNode, setActiveLessonNode] = useState<ResolvedMapLessonNode | null>(null);
  const [statusToast, setStatusToast] = useState<string | null>(null);
  const [shakingLessonId, setShakingLessonId] = useState<string | null>(null);
  const [zoom, setZoom] = useState<number>(1.0);
  const [isDraggingScroll, setIsDraggingScroll] = useState<boolean>(false);
  const [scrollState, setScrollState] = useState<{
    scrollTop: number;
    viewportHeight: number;
    scrollRatio: number;
  }>({
    scrollTop: 0,
    viewportHeight: 800,
    scrollRatio: 0.85,
  });

  const savedScrollByInstrumentRef = useRef<Partial<Record<InstrumentType, number>>>({});
  const shouldPanToActiveOnReturnRef = useRef<boolean>(false);
  const toastTimeoutRef = useRef<number | null>(null);
  const shakeTimeoutRef = useRef<number | null>(null);
  const scrollRafRef = useRef<number | null>(null);

  const activeWorld = WORLD_MAP[activeInstrument] || WORLD_MAP.keyboard;
  const pixiWorldKey = instrumentToWorldKey(activeInstrument);

  // Dynamic continuous world layout & resolved curriculum nodes (ZERO hardcoded limit!)
  const { layout, nodes: sortedLessonNodes } = useMemo(
    () => resolveContinuousWorldMap(activeInstrument, progressService.current),
    [activeInstrument, progressTick]
  );

  const instrumentStats = useMemo(
    () => progressService.current.getInstrumentStats(activeInstrument),
    [activeInstrument, progressTick]
  );

  const currentActiveLessonNum = useMemo(
    () => progressService.current.getCurrentLessonNumber(activeInstrument),
    [activeInstrument, progressTick]
  );

  const activeNode = useMemo(
    () =>
      sortedLessonNodes.find((n) => n.lessonNumber === currentActiveLessonNum) ||
      sortedLessonNodes[0],
    [sortedLessonNodes, currentActiveLessonNum]
  );

  // Illuminated golden cobblestone progress trail from Lesson 1 up to highest unlocked node
  const unlockedTrailD = useMemo(() => {
    let highestUnlockedIdx = -1;
    sortedLessonNodes.forEach((node, idx) => {
      if (node.status !== 'locked') {
        highestUnlockedIdx = idx;
      }
    });
    if (highestUnlockedIdx < 1) return '';
    return buildSmoothCubicRoadPath(
      sortedLessonNodes.slice(0, highestUnlockedIdx + 1).map((n) => ({
        x: n.x,
        y: n.y,
      }))
    );
  }, [sortedLessonNodes]);

  const worldScaledHeight = Math.round(layout.totalHeight * zoom);

  // Deterministic multi-layer scenic bands & feathered painted bank vignettes spanning all Acts
  const scenicBackdropLayers = useMemo(() => {
    const startY = layout.topHeadroom + 60;
    const usableHeight = Math.max(400, layout.totalHeight - startY - 60);
    const bandCount = Math.max(8, Math.round(usableHeight / 390));
    const stepY = usableHeight / bandCount;

    const paletteCycle = [
      '#78C681',
      '#5A9AD6',
      '#F6D781',
      '#F99E85',
      '#F4607B',
      '#594EAD',
    ] as const;

    const hills: Array<{
      id: string;
      bandIdx: number;
      baseY: number;
      actNumber: number;
      flip: boolean;
      primaryColor: string;
      secondaryColor: string;
      flowerAccentA: string;
      flowerAccentB: string;
      flowerAccentC: string;
    }> = [];

    for (let i = 0; i < bandCount; i++) {
      const baseY = Math.round(startY + (i + 0.5) * stepY);
      const matchedZone =
        layout.biomeZones.find((z) => baseY >= z.topY && baseY <= z.bottomY) ||
        layout.biomeZones[0];
      const actNumber = matchedZone?.actNumber || 1;
      const flip = i % 2 === 1;

      const primaryColor =
        actNumber >= 3
          ? i % 2 === 0
            ? '#5A9AD6'
            : '#594EAD'
          : actNumber === 2
          ? i % 2 === 0
            ? activeWorld.hillColors[0]
            : '#5A9AD6'
          : activeWorld.hillColors[i % activeWorld.hillColors.length];

      const secondaryColor =
        actNumber >= 3
          ? '#F99E85'
          : actNumber === 2
          ? '#78C681'
          : activeWorld.hillColors[(i + 1) % activeWorld.hillColors.length];

      hills.push({
        id: `scenic-hill-${i}`,
        bandIdx: i,
        baseY,
        actNumber,
        flip,
        primaryColor,
        secondaryColor,
        flowerAccentA: paletteCycle[(i * 2) % paletteCycle.length],
        flowerAccentB: paletteCycle[(i * 2 + 2) % paletteCycle.length],
        flowerAccentC: paletteCycle[(i * 2 + 4) % paletteCycle.length],
      });
    }

    // Feathered low-opacity painted texture vignettes staggered along left & right scenic banks
    const vignetteStartY = layout.topHeadroom + 90;
    const vignetteEndY = Math.max(vignetteStartY + 300, layout.totalHeight - 260);
    const vignetteCount = Math.max(6, Math.round((vignetteEndY - vignetteStartY) / 500));
    const vignetteStep = (vignetteEndY - vignetteStartY) / Math.max(1, vignetteCount - 1);

    const objectPositions = [
      '18% 42%',
      '82% 58%',
      '26% 74%',
      '76% 34%',
      '48% 82%',
      '16% 64%',
      '84% 44%',
      '38% 55%',
    ];

    const vignettes = Array.from({ length: vignetteCount }, (_, idx) => {
      const centerY = Math.round(vignetteStartY + idx * vignetteStep);
      const side: 'left' | 'right' = idx % 2 === 0 ? 'left' : 'right';
      const topPct = ((centerY - 210) / layout.totalHeight) * 100;
      const tintColor = paletteCycle[(idx + 1) % paletteCycle.length];
      return {
        id: `painted-bank-vignette-${idx}`,
        side,
        topPct,
        objectPosition: objectPositions[idx % objectPositions.length],
        mirrorX: idx % 3 === 1,
        tintColor,
      };
    });

    return { hills, vignettes };
  }, [layout.topHeadroom, layout.totalHeight, layout.biomeZones, activeWorld.hillColors]);

  // River & road summit fade coordinates so the painted Castle/Treehouse/Conservatory/Pagoda stays 100% clean
  const riverFadeStartY = Math.max(0, layout.topHeadroom - 20);
  const riverFadeEndY = layout.topHeadroom + 140;
  const roadSummitFadeStartY = Math.max(0, layout.summitPoint.y - 10);
  const roadSummitFadeEndY = Math.min(layout.topHeadroom - 24, layout.summitPoint.y + 88);

  // Determine which Act/Biome zone is currently centered in the viewport
  const visibleActLabel = useMemo(() => {
    const centerWorldY = (scrollState.scrollTop + scrollState.viewportHeight * 0.5) / zoom;
    const matchedZone = layout.biomeZones.find(
      (z) => centerWorldY >= z.topY && centerWorldY <= z.bottomY
    );
    if (matchedZone) {
      return `${matchedZone.roman} · ${matchedZone.difficultyLabel}`;
    }
    return activeNode?.actLabel || 'Act I · Beginner';
  }, [scrollState.scrollTop, scrollState.viewportHeight, zoom, layout.biomeZones, activeNode]);

  // Viewport-aware landmark culling (and node windowing when totalLessons > 48 for 100+ scalability)
  const visibleLandmarks = useMemo(() => {
    const overscan = 750;
    const minY = (scrollState.scrollTop - overscan) / zoom;
    const maxY = (scrollState.scrollTop + scrollState.viewportHeight + overscan) / zoom;
    return layout.landmarks.filter((lm) => lm.y >= minY && lm.y <= maxY);
  }, [layout.landmarks, scrollState.scrollTop, scrollState.viewportHeight, zoom]);

  const renderedLessonNodes = useMemo(() => {
    if (sortedLessonNodes.length <= 48) {
      return sortedLessonNodes;
    }
    const overscan = 900;
    const minY = (scrollState.scrollTop - overscan) / zoom;
    const maxY = (scrollState.scrollTop + scrollState.viewportHeight + overscan) / zoom;
    return sortedLessonNodes.filter(
      (n) =>
        n.lessonNumber === currentActiveLessonNum ||
        (n.y >= minY && n.y <= maxY)
    );
  }, [
    sortedLessonNodes,
    scrollState.scrollTop,
    scrollState.viewportHeight,
    zoom,
    currentActiveLessonNum,
  ]);

  /* ────────────────────────────────────────────────────────────────────────
   * Scroll Position Helper: Scroll to Active Node / Restore Persisted Scroll
   * ──────────────────────────────────────────────────────────────────────── */
  const scrollToLessonNode = useCallback(
    (targetNode: ResolvedMapLessonNode | undefined, behavior: ScrollBehavior = 'smooth') => {
      const el = scrollViewportRef.current;
      if (!el || !targetNode) return;
      const vpH = el.clientHeight || 720;
      const maxScroll = Math.max(0, (el.scrollHeight || worldScaledHeight) - vpH);
      const nodeScaledY = targetNode.y * zoom;
      const targetScrollTop = clamp(nodeScaledY - vpH * 0.52, 0, maxScroll);
      el.scrollTo({ top: targetScrollTop, behavior });
      savedScrollByInstrumentRef.current[activeInstrument] = targetScrollTop;
      writePersistedScroll(activeInstrument, targetScrollTop);
    },
    [activeInstrument, zoom, worldScaledHeight]
  );

  // Restore saved scroll position per instrument (or auto-focus active lesson on first open)
  useEffect(() => {
    if (activeLessonNode) return;
    const el = scrollViewportRef.current;
    if (!el) return;

    const frameId = window.requestAnimationFrame(() => {
      const vpH = el.clientHeight || 720;
      const maxScroll = Math.max(0, (el.scrollHeight || worldScaledHeight) - vpH);

      if (shouldPanToActiveOnReturnRef.current) {
        shouldPanToActiveOnReturnRef.current = false;
        scrollToLessonNode(activeNode, 'smooth');
        return;
      }

      const memSaved = savedScrollByInstrumentRef.current[activeInstrument];
      const storageSaved = memSaved !== undefined ? memSaved : readPersistedScroll(activeInstrument);

      if (storageSaved !== null) {
        const clamped = clamp(storageSaved, 0, maxScroll);
        el.scrollTo({ top: clamped, behavior: 'auto' });
        setScrollState({
          scrollTop: clamped,
          viewportHeight: vpH,
          scrollRatio: maxScroll > 0 ? clamped / maxScroll : 0,
        });
      } else if (activeNode) {
        const target = clamp(activeNode.y * zoom - vpH * 0.52, 0, maxScroll);
        el.scrollTo({ top: target, behavior: 'auto' });
        savedScrollByInstrumentRef.current[activeInstrument] = target;
        writePersistedScroll(activeInstrument, target);
        setScrollState({
          scrollTop: target,
          viewportHeight: vpH,
          scrollRatio: maxScroll > 0 ? target / maxScroll : 0,
        });
      }
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [activeInstrument, activeLessonNode, layout.totalHeight]);

  // Handle native vertical scrolling + persist scroll position per instrument
  const handleScroll = useCallback(() => {
    const el = scrollViewportRef.current;
    if (!el) return;

    if (scrollRafRef.current !== null) return;
    scrollRafRef.current = window.requestAnimationFrame(() => {
      scrollRafRef.current = null;
      const currentTop = el.scrollTop;
      const vpH = el.clientHeight || 720;
      const maxScroll = Math.max(1, el.scrollHeight - vpH);

      savedScrollByInstrumentRef.current[activeInstrument] = currentTop;
      writePersistedScroll(activeInstrument, currentTop);

      setScrollState({
        scrollTop: currentTop,
        viewportHeight: vpH,
        scrollRatio: clamp(currentTop / maxScroll, 0, 1),
      });
    });
  }, [activeInstrument]);

  useEffect(() => {
    return () => {
      if (scrollRafRef.current !== null) {
        window.cancelAnimationFrame(scrollRafRef.current);
      }
    };
  }, []);

  /* ────────────────────────────────────────────────────────────────────────
   * Desktop Mouse Drag-to-Scroll Engine (Smooth Candy Crush Vertical Grab)
   * ──────────────────────────────────────────────────────────────────────── */
  const dragScrollRef = useRef<{
    active: boolean;
    startY: number;
    startScrollTop: number;
    movedPx: number;
  }>({ active: false, startY: 0, startScrollTop: 0, movedPx: 0 });

  const suppressNextClickRef = useRef<boolean>(false);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const target = e.target as HTMLElement;
    if (target.closest('[data-map-hud="true"]') || target.closest('button')) return;

    const el = scrollViewportRef.current;
    if (!el) return;

    dragScrollRef.current = {
      active: true,
      startY: e.clientY,
      startScrollTop: el.scrollTop,
      movedPx: 0,
    };
    suppressNextClickRef.current = false;
    setIsDraggingScroll(true);
  };

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      const drag = dragScrollRef.current;
      if (!drag.active) return;
      const el = scrollViewportRef.current;
      if (!el) return;

      const dy = e.clientY - drag.startY;
      drag.movedPx = Math.max(drag.movedPx, Math.abs(dy));
      if (drag.movedPx > 7) {
        suppressNextClickRef.current = true;
      }

      el.scrollTop = drag.startScrollTop - dy;
    };

    const onMouseUp = () => {
      if (!dragScrollRef.current.active) return;
      dragScrollRef.current.active = false;
      setIsDraggingScroll(false);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, []);

  // Zoom controls (0.85x – 1.4x) preserving vertical scroll focal center
  const applyZoom = useCallback((nextZoomRaw: number) => {
    const nextZoom = Number(clamp(nextZoomRaw, MIN_ZOOM, MAX_ZOOM).toFixed(2));
    const el = scrollViewportRef.current;
    setZoom((prevZoom) => {
      if (Math.abs(nextZoom - prevZoom) < 0.005) return prevZoom;
      if (el) {
        const vpH = el.clientHeight || 720;
        const centerWorldY = (el.scrollTop + vpH * 0.5) / prevZoom;
        window.requestAnimationFrame(() => {
          const targetTop = Math.max(0, centerWorldY * nextZoom - vpH * 0.5);
          el.scrollTop = targetTop;
        });
      }
      return nextZoom;
    });
  }, []);

  /* ────────────────────────────────────────────────────────────────────────
   * Toast, Node Selection & Curriculum Launch Handlers
   * ──────────────────────────────────────────────────────────────────────── */
  const showToast = useCallback((message: string) => {
    setStatusToast(message);
    if (toastTimeoutRef.current) {
      window.clearTimeout(toastTimeoutRef.current);
    }
    toastTimeoutRef.current = window.setTimeout(() => {
      setStatusToast(null);
    }, 2600);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimeoutRef.current) window.clearTimeout(toastTimeoutRef.current);
      if (shakeTimeoutRef.current) window.clearTimeout(shakeTimeoutRef.current);
    };
  }, []);

  useEffect(() => {
    if (!previewNode) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewNode(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewNode]);

  // Clear popup/active lesson cleanly on instrument switch
  useEffect(() => {
    setPreviewNode(null);
    setActiveLessonNode(null);
  }, [activeInstrument]);

  const handleSelectInstrument = (nextInstrument: InstrumentType) => {
    if (nextInstrument !== activeInstrument) {
      setActiveInstrument(nextInstrument);
    }
  };

  const handleNodeTap = useCallback(
    (node: ResolvedMapLessonNode) => {
      if (suppressNextClickRef.current) {
        suppressNextClickRef.current = false;
        return;
      }
      if (node.status === 'locked') {
        setShakingLessonId(node.lesson.id);
        if (shakeTimeoutRef.current) window.clearTimeout(shakeTimeoutRef.current);
        shakeTimeoutRef.current = window.setTimeout(() => setShakingLessonId(null), 460);
        showToast(
          `Complete Lesson ${Math.max(1, node.lessonNumber - 1)} first to unlock Lesson ${node.lessonNumber}`
        );
        return;
      }
      setPreviewNode(node);
    },
    [showToast]
  );

  const handleOpenLesson = (node: ResolvedMapLessonNode) => {
    if (node.status === 'locked') return;
    if (scrollViewportRef.current) {
      const currentTop = scrollViewportRef.current.scrollTop;
      savedScrollByInstrumentRef.current[activeInstrument] = currentTop;
      writePersistedScroll(activeInstrument, currentTop);
    }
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
    shouldPanToActiveOnReturnRef.current = Boolean(result.unlockedNextLessonId);
    setActiveLessonNode(null);
    setProgressTick((t) => t + 1);
    window.dispatchEvent(new Event('vibex:progress-updated'));
    showToast(
      `Lesson Completed! +${result.stars} ★${
        result.unlockedNextLessonId ? ' · Next Lesson Unlocked!' : ''
      }`
    );
  };

  const previewObjectives = useMemo(() => {
    if (!previewNode) return [];
    const enriched = previewNode.lesson as EnrichedPreviewLesson;
    const out: string[] = [];
    if (enriched.pedagogy?.learningObjective) {
      out.push(enriched.pedagogy.learningObjective);
    }
    if (
      previewNode.practiceMapLessonRef?.learningObjectives &&
      previewNode.practiceMapLessonRef.learningObjectives.length > 0
    ) {
      for (const obj of previewNode.practiceMapLessonRef.learningObjectives) {
        if (out.length < 3 && !out.includes(obj)) out.push(obj);
      }
    }
    if (out.length === 0) {
      out.push(
        `Master ${previewNode.lesson.concept}`,
        `Practice ${previewNode.lesson.practiceTarget} steadily at ${previewNode.lesson.targetBpm} BPM`
      );
    }
    return out.slice(0, 3);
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
      ref={outerFrameRef}
      className="relative w-full h-[calc(100dvh-64px)] overflow-hidden select-none animate-in fade-in duration-300"
      aria-label={`${activeWorld.worldName} Full-Screen Continuous Adventure Map`}
      data-adventure-map-mode="full-screen-continuous"
      data-adventure-viewport={pixiWorldKey}
    >
      {/* Scoped smooth game animations & subtle scrollbar styling */}
      <style>{`
        .vibex-candy-scroll::-webkit-scrollbar {
          width: 8px;
        }
        .vibex-candy-scroll::-webkit-scrollbar-track {
          background: rgba(45, 34, 92, 0.22);
        }
        .vibex-candy-scroll::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.38);
          border-radius: 9999px;
        }
        .vibex-candy-scroll::-webkit-scrollbar-thumb:hover {
          background: rgba(246, 215, 129, 0.72);
        }
        @keyframes vibexBeaconRing {
          0%, 100% {
            transform: translate(-50%, -46%) scale(0.92);
            opacity: 0.88;
          }
          50% {
            transform: translate(-50%, -46%) scale(1.18);
            opacity: 0.25;
          }
        }
        @keyframes vibexMentorFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }
        @keyframes vibexNodeShake {
          0%, 100% { transform: translateX(0); }
          20% { transform: translateX(-5px); }
          40% { transform: translateX(5px); }
          60% { transform: translateX(-3px); }
          80% { transform: translateX(3px); }
        }
        @keyframes vibexRiverShimmer {
          0% { stroke-dashoffset: 0; }
          100% { stroke-dashoffset: -72; }
        }
        .vibex-beacon-ring {
          animation: vibexBeaconRing 2.1s ease-in-out infinite;
        }
        .vibex-mentor-float {
          animation: vibexMentorFloat 3s ease-in-out infinite;
        }
        .vibex-node-shake {
          animation: vibexNodeShake 0.42s ease-in-out;
        }
        .vibex-river-flow {
          animation: vibexRiverShimmer 4.5s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .vibex-beacon-ring,
          .vibex-mentor-float,
          .vibex-node-shake,
          .vibex-river-flow {
            animation: none;
          }
        }
      `}</style>

      {/* ═══════════════════════════════════════════════════════════════
          FLOATING COMPACT INSTRUMENT SELECTOR PILL (TOP CENTER)
          Translucent plum-glass capsule — ZERO side panels or giant headers!
          Responsive 2-row compact stack on mobile (< sm) with ZERO overlap!
         ═══════════════════════════════════════════════════════════════ */}
      <div
        data-map-hud="true"
        className="pointer-events-auto absolute top-2.5 sm:top-3 left-1/2 -translate-x-1/2 z-30 w-[calc(100%-16px)] max-w-[840px] flex justify-center"
      >
        <div
          className="rounded-2xl sm:rounded-full px-2 py-1.5 sm:px-3 sm:py-1.5 flex flex-wrap sm:flex-nowrap items-center justify-center gap-1 sm:gap-2 max-w-full shadow-2xl"
          style={{
            background: 'rgba(54, 42, 118, 0.82)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            border: '1.5px solid rgba(255, 255, 255, 0.34)',
            boxShadow:
              '0 10px 28px rgba(28, 16, 68, 0.38), inset 0 1px 0 rgba(255, 255, 255, 0.36)',
          }}
        >
          {/* Row 1: 4 Instrument World Pills */}
          <div
            className="w-full sm:w-auto flex items-center justify-center gap-1 shrink-0"
            role="tablist"
            aria-label="Select Instrument World"
          >
            {WORLDS.map((world) => {
              const isActive = world.id === activeInstrument;
              return (
                <button
                  key={world.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectInstrument(world.id)}
                  className={`flex items-center justify-center gap-1 sm:gap-1.5 px-2 py-1 text-[11px] sm:text-xs sm:px-3 sm:py-1.5 rounded-full font-black transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-white scale-[1.02]'
                      : 'text-white/85 hover:text-white hover:bg-white/15'
                  }`}
                  style={
                    isActive
                      ? {
                          background: 'linear-gradient(135deg, #F4607B 0%, #F99E85 100%)',
                          boxShadow:
                            '0 3px 12px rgba(244, 96, 123, 0.5), inset 0 1.5px 0 rgba(255, 255, 255, 0.55)',
                          border: '1.5px solid rgba(255, 255, 255, 0.72)',
                        }
                      : {
                          background: 'rgba(255, 255, 255, 0.12)',
                          border: '1px solid rgba(255, 255, 255, 0.2)',
                        }
                  }
                >
                  <span className="text-[11px] sm:text-xs leading-none shrink-0" aria-hidden="true">
                    {world.icon}
                  </span>
                  <span className="hidden lg:inline">{world.worldName}</span>
                  <span className="lg:hidden">{world.shortLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Mobile (< sm) Compact Sub-Pill: Act · X/36 · ★ Y (Clean Row 2, ZERO overlap!) */}
          <div
            className="flex sm:hidden items-center justify-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-extrabold text-white shrink-0"
            style={{
              background: 'rgba(34, 24, 72, 0.68)',
              border: '1px solid rgba(246, 215, 129, 0.36)',
            }}
            aria-label={`${visibleActLabel}, ${instrumentStats.completedCount} of ${instrumentStats.totalCount} lessons completed, ${instrumentStats.totalStars} stars earned`}
          >
            <span className="font-sans font-black text-[#F6D781] whitespace-nowrap">
              {visibleActLabel}
            </span>
            <span className="text-white/35">·</span>
            <span className="text-[#78C681] whitespace-nowrap">
              {instrumentStats.completedCount}/{instrumentStats.totalCount}
            </span>
            <span className="text-white/35">·</span>
            <span className="flex items-center gap-0.5 text-[#F6D781] whitespace-nowrap">
              <Star className="w-2.5 h-2.5 fill-[#F6D781] text-[#F6D781]" />
              {instrumentStats.totalStars}
            </span>
          </div>

          {/* Live Act Zone Indicator (Tablet/Desktop) */}
          <span
            className="hidden md:inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-black text-[#F6D781] whitespace-nowrap shrink-0"
            style={{
              background: 'rgba(34, 24, 72, 0.56)',
              border: '1px solid rgba(246, 215, 129, 0.35)',
            }}
          >
            {visibleActLabel}
          </span>

          {/* Subtle Progress Pill (Tablet/Desktop: X/36 · ★ Y) */}
          <div
            className="hidden sm:flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-mono font-extrabold text-white shrink-0"
            style={{
              background: 'rgba(34, 24, 72, 0.62)',
              border: '1.5px solid rgba(255, 255, 255, 0.28)',
            }}
            aria-label={`${instrumentStats.completedCount} of ${instrumentStats.totalCount} lessons completed, ${instrumentStats.totalStars} stars earned`}
          >
            <span className="text-[#78C681] whitespace-nowrap">
              {instrumentStats.completedCount}/{instrumentStats.totalCount}
            </span>
            <span className="text-white/35">·</span>
            <span className="flex items-center gap-0.5 text-[#F6D781] whitespace-nowrap">
              <Star className="w-3 h-3 fill-[#F6D781] text-[#F6D781]" />
              {instrumentStats.totalStars}
            </span>
          </div>
        </div>
      </div>

      {/* ── FLOATING STATUS / LOCKED TOAST ── */}
      {statusToast && (
        <div
          data-map-hud="true"
          role="status"
          className="pointer-events-none absolute top-[94px] sm:top-[68px] left-1/2 -translate-x-1/2 z-40 px-4 py-2 rounded-full flex items-center gap-2 shadow-xl max-w-[92%] animate-in fade-in zoom-in-95 duration-200"
          style={{
            background: 'rgba(45, 38, 84, 0.94)',
            backdropFilter: 'blur(12px)',
            border: '1.5px solid rgba(246, 215, 129, 0.72)',
            color: '#FFFFFF',
          }}
        >
          <Sparkles className="w-3.5 h-3.5 text-[#F6D781] shrink-0" />
          <span className="text-xs font-extrabold truncate">{statusToast}</span>
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════
          FULL-SCREEN CONTINUOUS VERTICALLY SCROLLABLE WORLD VIEWPORT
          Occupies 100% of available viewport on Mobile, Tablet & Desktop!
         ═══════════════════════════════════════════════════════════════ */}
      <div
        ref={scrollViewportRef}
        onScroll={handleScroll}
        onMouseDown={handleMouseDown}
        className={`vibex-candy-scroll relative w-full h-full overflow-y-auto overflow-x-hidden ${
          isDraggingScroll ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        style={{
          WebkitOverflowScrolling: 'touch',
        }}
        data-continuous-world-scroll="true"
      >
        {/* Full-Bleed Continuous Multi-Biome Terrain Canvas + Extra Bottom Meadow Clearance */}
        <div
          className="relative w-full overflow-hidden pb-36 sm:pb-12"
          style={{
            background: activeWorld.biomeGradient,
          }}
        >
          <div
            className="relative w-full"
            style={{
              height: `${worldScaledHeight}px`,
            }}
          >
            {/* Full-Bleed Layered Storybook Pastel Hills, Terraces & Wildflower Beds (Official 6-Colour Palette) */}
            <svg
              aria-hidden="true"
              viewBox={`0 0 1440 ${layout.totalHeight}`}
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 w-full h-full"
            >
              <defs>
                <linearGradient id="vibexMeadowSunGlow" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#F6D781" stopOpacity="0.34" />
                  <stop offset="55%" stopColor="#F99E85" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#78C681" stopOpacity="0.06" />
                </linearGradient>
                <linearGradient id="vibexAlpineMistGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#594EAD" stopOpacity="0.22" />
                  <stop offset="55%" stopColor="#5A9AD6" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#78C681" stopOpacity="0.05" />
                </linearGradient>
              </defs>

              {/* Soft regional biome atmospheric hill basins */}
              {layout.biomeZones.map((zone, idx) => {
                const midY = (zone.topY + zone.bottomY) / 2;
                const hillColor = activeWorld.hillColors[idx % activeWorld.hillColors.length];
                const accentFill =
                  zone.actNumber >= 3
                    ? 'url(#vibexAlpineMistGrad)'
                    : 'url(#vibexMeadowSunGlow)';
                return (
                  <g key={`biome-basin-${zone.actNumber}`}>
                    <ellipse
                      cx={idx % 2 === 0 ? 190 : 1250}
                      cy={midY}
                      rx="520"
                      ry={Math.max(280, (zone.bottomY - zone.topY) * 0.46)}
                      fill={hillColor}
                      opacity="0.34"
                    />
                    <ellipse
                      cx={idx % 2 === 0 ? 1260 : 180}
                      cy={zone.topY + 300}
                      rx="460"
                      ry="290"
                      fill={accentFill}
                    />
                  </g>
                );
              })}

              {/* Dense Continuous Layered Pastel Rolling Hills & Wildflower Terraces across all Acts */}
              {scenicBackdropLayers.hills.map((band) => {
                const y = band.baseY;
                const leftBankX = band.flip ? 240 : 170;
                const rightBankX = band.flip ? 1270 : 1200;
                const wavePath = band.flip
                  ? `M -40 ${y + 165} C 260 ${y - 60}, 620 ${y + 110}, 980 ${y - 45} C 1180 ${y - 115}, 1360 ${y + 20}, 1480 ${y + 115} L 1480 ${y + 250} L -40 ${y + 250} Z`
                  : `M -40 ${y + 120} C 220 ${y - 100}, 560 ${y + 45}, 920 ${y - 70} C 1160 ${y - 125}, 1350 ${y + 45}, 1480 ${y + 150} L 1480 ${y + 250} L -40 ${y + 250} Z`;
                const crestHighlight = band.flip
                  ? `M -40 ${y + 165} C 260 ${y - 60}, 620 ${y + 110}, 980 ${y - 45} C 1180 ${y - 115}, 1360 ${y + 20}, 1480 ${y + 115}`
                  : `M -40 ${y + 120} C 220 ${y - 100}, 560 ${y + 45}, 920 ${y - 70} C 1160 ${y - 125}, 1350 ${y + 45}, 1480 ${y + 150}`;

                return (
                  <g key={band.id}>
                    {/* Back misty rolling hill contour */}
                    <path d={wavePath} fill={band.primaryColor} opacity="0.24" />
                    {/* Sunlit crest rim stroke */}
                    <path
                      d={crestHighlight}
                      fill="none"
                      stroke="rgba(255, 253, 244, 0.30)"
                      strokeWidth="3.5"
                    />
                    {/* Foreground sculpted meadow mounds along left & right scenic banks */}
                    <ellipse
                      cx={leftBankX}
                      cy={y + 45}
                      rx="270"
                      ry="125"
                      fill={band.secondaryColor}
                      opacity="0.28"
                    />
                    <ellipse
                      cx={rightBankX}
                      cy={y + 72}
                      rx="260"
                      ry="120"
                      fill={band.primaryColor}
                      opacity="0.26"
                    />
                    {/* Warm dandelion sunlit valley glade */}
                    <ellipse
                      cx={band.flip ? 340 : 1100}
                      cy={y + 12}
                      rx="185"
                      ry="72"
                      fill="#F6D781"
                      opacity="0.16"
                    />

                    {/* Storybook Wildflower Bed Cluster — Left Bank */}
                    <g opacity="0.72">
                      <ellipse
                        cx={leftBankX - 35}
                        cy={y + 38}
                        rx="86"
                        ry="26"
                        fill="#78C681"
                        opacity="0.42"
                      />
                      <circle cx={leftBankX - 74} cy={y + 30} r="8" fill={band.flowerAccentA} />
                      <circle cx={leftBankX - 74} cy={y + 30} r="3" fill="#FFFDF5" />
                      <circle cx={leftBankX - 42} cy={y + 22} r="9.5" fill="#F6D781" />
                      <circle cx={leftBankX - 42} cy={y + 22} r="3.2" fill="#FFFDF5" />
                      <circle cx={leftBankX - 8} cy={y + 34} r="8.5" fill={band.flowerAccentB} />
                      <circle cx={leftBankX - 8} cy={y + 34} r="3" fill="#FFFDF5" />
                      <circle cx={leftBankX + 20} cy={y + 44} r="7" fill="#F4607B" />
                      <circle cx={leftBankX + 20} cy={y + 44} r="2.5" fill="#FFFDF5" />
                    </g>

                    {/* Storybook Wildflower Bed Cluster — Right Bank */}
                    <g opacity="0.72">
                      <ellipse
                        cx={rightBankX + 28}
                        cy={y + 62}
                        rx="88"
                        ry="26"
                        fill="#78C681"
                        opacity="0.40"
                      />
                      <circle cx={rightBankX - 18} cy={y + 56} r="8.5" fill={band.flowerAccentC} />
                      <circle cx={rightBankX - 18} cy={y + 56} r="3" fill="#FFFDF5" />
                      <circle cx={rightBankX + 16} cy={y + 46} r="9" fill="#F99E85" />
                      <circle cx={rightBankX + 16} cy={y + 46} r="3.2" fill="#FFFDF5" />
                      <circle cx={rightBankX + 52} cy={y + 58} r="8" fill="#F6D781" />
                      <circle cx={rightBankX + 52} cy={y + 58} r="2.8" fill="#FFFDF5" />
                      <circle cx={rightBankX + 78} cy={y + 68} r="7.5" fill={band.flowerAccentA} />
                      <circle cx={rightBankX + 78} cy={y + 68} r="2.6" fill="#FFFDF5" />
                    </g>
                  </g>
                );
              })}
            </svg>

            {/* Soft Full-Bleed Summit Sky Painted Glow Backdrop (Edge-to-Edge Harmony) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 right-0 overflow-hidden"
              style={{
                height: `${Math.round(580 * zoom)}px`,
                maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.82) 45%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.82) 45%, transparent 100%)',
              }}
            >
              <img
                src={activeWorld.mapImage}
                alt=""
                draggable={false}
                className="w-full h-full object-cover object-top blur-xl scale-110 opacity-55"
              />
            </div>

            {/* ── CENTERED SCENIC WORLD COLUMN (Zoomable 0.85x–1.4x) ── */}
            <div
              className="relative mx-auto h-full transition-[max-width] duration-200 ease-out"
              style={{
                width: '100%',
                maxWidth: `${Math.round(1040 * zoom)}px`,
              }}
            >
              {/* 1. BESPOKE 3D PAINTED SUMMIT CROWN ARTWORK (Top of World — Act III Finale) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[920px] overflow-hidden z-[2]"
                style={{
                  height: `${Math.round(540 * zoom)}px`,
                  maskImage:
                    'radial-gradient(ellipse 88% 92% at 50% 34%, black 52%, transparent 98%)',
                  WebkitMaskImage:
                    'radial-gradient(ellipse 88% 92% at 50% 34%, black 52%, transparent 98%)',
                }}
              >
                <img
                  src={activeWorld.mapImage}
                  alt={`${activeWorld.worldName} painted fantasy summit`}
                  draggable={false}
                  className="w-full h-full object-cover object-top select-none"
                />
              </div>

              {/* Feathered Low-Opacity Regional Painted Texture Vignettes along Left & Right Scenic Banks (Acts I, II & III) */}
              {scenicBackdropLayers.vignettes.map((vig) => (
                <div
                  key={vig.id}
                  aria-hidden="true"
                  className={`pointer-events-none absolute overflow-hidden z-[1] ${
                    vig.side === 'left'
                      ? '-left-[6%] w-[72%] sm:w-[66%]'
                      : '-right-[6%] w-[72%] sm:w-[66%]'
                  }`}
                  style={{
                    top: `${vig.topPct}%`,
                    height: `${Math.round(440 * zoom)}px`,
                    maskImage:
                      'radial-gradient(ellipse 68% 64% at 50% 50%, black 20%, rgba(0,0,0,0.52) 56%, transparent 94%)',
                    WebkitMaskImage:
                      'radial-gradient(ellipse 68% 64% at 50% 50%, black 20%, rgba(0,0,0,0.52) 56%, transparent 94%)',
                  }}
                >
                  {/* Soft ambient palette glow under the painted texture */}
                  <div
                    className="absolute inset-0 opacity-20"
                    style={{
                      background: `radial-gradient(circle at 50% 50%, ${vig.tintColor} 0%, transparent 72%)`,
                    }}
                  />
                  {/* Feathered painterly soft-light texture from active world artwork */}
                  <img
                    src={activeWorld.mapImage}
                    alt=""
                    draggable={false}
                    className={`w-full h-full object-cover select-none opacity-[0.26] mix-blend-soft-light scale-110 ${
                      vig.mirrorX ? '-scale-x-110' : ''
                    }`}
                    style={{ objectPosition: vig.objectPosition }}
                  />
                  {/* Subtle normal-blend depth glaze so painted brushstrokes enrich lower meadows */}
                  <img
                    src={activeWorld.mapImage}
                    alt=""
                    draggable={false}
                    className={`absolute inset-0 w-full h-full object-cover select-none opacity-[0.14] scale-105 ${
                      vig.mirrorX ? '-scale-x-105' : ''
                    }`}
                    style={{ objectPosition: vig.objectPosition }}
                  />
                </div>
              ))}

              {/* Summit Crown Medallion Banner */}
              <div
                className="pointer-events-none absolute left-1/2 -translate-x-1/2 z-[12] flex flex-col items-center"
                style={{
                  top: `${Math.max(96, Math.round((layout.summitPoint.y - 120) * zoom))}px`,
                }}
              >
                <div
                  className="px-4 py-1.5 rounded-full flex items-center gap-2 text-white shadow-xl"
                  style={{
                    background: activeWorld.ribbonGradient,
                    border: '2px solid rgba(255, 255, 255, 0.78)',
                    boxShadow:
                      '0 8px 24px rgba(36, 22, 82, 0.45), inset 0 1.5px 0 rgba(255, 255, 255, 0.5)',
                  }}
                >
                  <Crown className="w-4 h-4 fill-[#F6D781] text-[#F6D781]" />
                  <span className="text-xs sm:text-sm font-black tracking-tight whitespace-nowrap">
                    {activeWorld.summitTitle}
                  </span>
                </div>
              </div>

              {/* 2. CONTINUOUS WINDING TURQUOISE RIVER + CREAM-GOLD COBBLESTONE ROAD SVG */}
              <svg
                aria-hidden="true"
                viewBox={`0 0 ${layout.canvasWidth} ${layout.totalHeight}`}
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 w-full h-full z-[5]"
              >
                <defs>
                  <linearGradient id="vibexRiverGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7EE8FA" />
                    <stop offset="35%" stopColor="#5A9AD6" />
                    <stop offset="75%" stopColor="#4F8ED0" />
                    <stop offset="100%" stopColor="#5A9AD6" />
                  </linearGradient>
                  <linearGradient id="vibexRoadGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FFF7DF" />
                    <stop offset="50%" stopColor="#FDEEC7" />
                    <stop offset="100%" stopColor="#FFF5D6" />
                  </linearGradient>

                  {/* Smooth Summit Waterfall Fade Mask: opacity 0 at topHeadroom - 20 -> 0.9 at topHeadroom + 140 */}
                  <linearGradient
                    id="vibexRiverSummitFadeGrad"
                    gradientUnits="userSpaceOnUse"
                    x1="0"
                    y1={riverFadeStartY}
                    x2="0"
                    y2={riverFadeEndY}
                  >
                    <stop offset="0%" stopColor="#000000" />
                    <stop offset="28%" stopColor="#3D3D3D" />
                    <stop offset="68%" stopColor="#C2C2C2" />
                    <stop offset="100%" stopColor="#E6E6E6" />
                  </linearGradient>
                  <mask
                    id="vibexRiverSummitMask"
                    maskUnits="userSpaceOnUse"
                    x="0"
                    y="0"
                    width={layout.canvasWidth}
                    height={layout.totalHeight}
                  >
                    <rect
                      x="0"
                      y={riverFadeStartY}
                      width={layout.canvasWidth}
                      height={Math.max(1, riverFadeEndY - riverFadeStartY)}
                      fill="url(#vibexRiverSummitFadeGrad)"
                    />
                    <rect
                      x="0"
                      y={riverFadeEndY}
                      width={layout.canvasWidth}
                      height={Math.max(1, layout.totalHeight - riverFadeEndY)}
                      fill="#E8E8E8"
                    />
                  </mask>

                  {/* Gentle top-tip fade so cobblestone road flows cleanly into the painted summit gate */}
                  <linearGradient
                    id="vibexRoadSummitFadeGrad"
                    gradientUnits="userSpaceOnUse"
                    x1="0"
                    y1={roadSummitFadeStartY}
                    x2="0"
                    y2={roadSummitFadeEndY}
                  >
                    <stop offset="0%" stopColor="#000000" />
                    <stop offset="45%" stopColor="#A6A6A6" />
                    <stop offset="100%" stopColor="#FFFFFF" />
                  </linearGradient>
                  <mask
                    id="vibexRoadSummitMask"
                    maskUnits="userSpaceOnUse"
                    x="0"
                    y="0"
                    width={layout.canvasWidth}
                    height={layout.totalHeight}
                  >
                    <rect
                      x="0"
                      y={roadSummitFadeStartY}
                      width={layout.canvasWidth}
                      height={Math.max(1, roadSummitFadeEndY - roadSummitFadeStartY)}
                      fill="url(#vibexRoadSummitFadeGrad)"
                    />
                    <rect
                      x="0"
                      y={roadSummitFadeEndY}
                      width={layout.canvasWidth}
                      height={Math.max(1, layout.totalHeight - roadSummitFadeEndY)}
                      fill="#FFFFFF"
                    />
                  </mask>
                </defs>

                {/* Continuous Flowing Blue Lagoon River (Masked cleanly below the painted Summit Castle/Palace) */}
                {layout.riverPathD && (
                  <g mask="url(#vibexRiverSummitMask)">
                    {/* River grassy shore bank */}
                    <path
                      d={layout.riverPathD}
                      fill="none"
                      stroke="rgba(45, 92, 92, 0.24)"
                      strokeWidth="62"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      vectorEffect="non-scaling-stroke"
                    />
                    {/* Deep turquoise water edge */}
                    <path
                      d={layout.riverPathD}
                      fill="none"
                      stroke="#3E82C4"
                      strokeWidth="48"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      vectorEffect="non-scaling-stroke"
                    />
                    {/* Bright Blue Lagoon current */}
                    <path
                      d={layout.riverPathD}
                      fill="none"
                      stroke="url(#vibexRiverGrad)"
                      strokeWidth="38"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      vectorEffect="non-scaling-stroke"
                    />
                    {/* Shimmering animated water foam highlights */}
                    <path
                      d={layout.riverPathD}
                      fill="none"
                      stroke="rgba(255, 255, 255, 0.55)"
                      strokeWidth="7"
                      strokeDasharray="16 24"
                      strokeLinecap="round"
                      vectorEffect="non-scaling-stroke"
                      className="vibex-river-flow"
                    />
                  </g>
                )}

                {/* Continuous Wide Cream-Gold Cobblestone Adventure Road */}
                {layout.roadPathD && (
                  <g mask="url(#vibexRoadSummitMask)">
                    {/* Soft warm valley road shadow */}
                    <path
                      d={layout.roadPathD}
                      fill="none"
                      stroke="rgba(45, 34, 92, 0.28)"
                      strokeWidth="68"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      vectorEffect="non-scaling-stroke"
                    />
                    {/* Sculpted warm sandstone curb */}
                    <path
                      d={layout.roadPathD}
                      fill="none"
                      stroke="#DFAF70"
                      strokeWidth="56"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      vectorEffect="non-scaling-stroke"
                    />
                    {/* Sunlit cream-gold cobblestone surface */}
                    <path
                      d={layout.roadPathD}
                      fill="none"
                      stroke="url(#vibexRoadGrad)"
                      strokeWidth="44"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      vectorEffect="non-scaling-stroke"
                    />
                    {/* Paving stone texture dashes */}
                    <path
                      d={layout.roadPathD}
                      fill="none"
                      stroke="rgba(218, 168, 98, 0.48)"
                      strokeWidth="28"
                      strokeDasharray="4 14"
                      strokeLinecap="round"
                      vectorEffect="non-scaling-stroke"
                    />
                  </g>
                )}

                {/* Glowing Golden Completed Progress Trail */}
                {unlockedTrailD && (
                  <g>
                    <path
                      d={unlockedTrailD}
                      fill="none"
                      stroke="rgba(246, 215, 129, 0.45)"
                      strokeWidth="22"
                      strokeLinecap="round"
                      vectorEffect="non-scaling-stroke"
                    />
                    <path
                      d={unlockedTrailD}
                      fill="none"
                      stroke="#F4607B"
                      strokeWidth="5"
                      strokeDasharray="8 12"
                      strokeLinecap="round"
                      vectorEffect="non-scaling-stroke"
                      opacity="0.82"
                    />
                  </g>
                )}
              </svg>

              {/* 3. DETERMINISTIC DECORATIVE LANDMARKS & THEMED BRIDGES */}
              {visibleLandmarks.map((landmark) => (
                <ScenicLandmarkArtwork
                  key={landmark.id}
                  landmark={landmark}
                  world={activeWorld}
                  totalHeight={layout.totalHeight}
                />
              ))}

              {/* 4. DYNAMIC ACT TRANSITION GATEWAYS (Act II · Intermediate, Act III · Advanced, Act IV+...) */}
              {layout.actGateways.map((gateway) => (
                <ActTransitionGateway
                  key={`act-gateway-${gateway.actNumber}`}
                  gateway={gateway}
                  totalHeight={layout.totalHeight}
                />
              ))}

              {/* Inviting Act I Starting Meadow Banner cleanly centered below Lesson 1 & clear of mobile zoom controls */}
              <div
                className="pointer-events-none absolute left-1/2 -translate-x-1/2 z-[11] flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 rounded-2xl sm:rounded-full shadow-lg w-max max-w-[240px] sm:max-w-md text-center"
                style={{
                  bottom: `${Math.round(132 * zoom)}px`,
                  background: 'rgba(45, 34, 96, 0.86)',
                  border: '1.5px solid rgba(120, 198, 129, 0.78)',
                  color: '#FFFFFF',
                  boxShadow: '0 8px 20px rgba(34, 22, 78, 0.34)',
                }}
              >
                <Sparkles className="w-3.5 h-3.5 text-[#78C681] shrink-0" />
                <span className="text-[10px] sm:text-[11px] font-black tracking-tight leading-snug">
                  Act I · Beginner Meadow — Start Your {activeWorld.shortLabel} Journey
                </span>
              </div>

              {/* 5. ALL DYNAMIC RAISED 3D SCULPTED LESSON NODES ALONG THE S-CURVE */}
              <div className="absolute inset-0 z-[15]">
                {renderedLessonNodes.map((node) => {
                  const isCurrent = node.lessonNumber === currentActiveLessonNum;
                  const topPct = (node.y / layout.totalHeight) * 100;
                  return (
                    <div
                      key={node.lesson.id}
                      className="absolute"
                      style={{
                        left: `${node.xPct}%`,
                        top: `${topPct}%`,
                        transform: 'translate(-50%, -50%)',
                        zIndex: isCurrent ? 25 : 16,
                      }}
                    >
                      <SculptedLessonPlatform
                        node={node}
                        world={activeWorld}
                        isCurrentActive={isCurrent}
                        isSelected={previewNode?.lesson.id === node.lesson.id}
                        isShaking={shakingLessonId === node.lesson.id}
                        onSelect={() => handleNodeTap(node)}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Soft Sunlit Meadow Bottom Apron Trim inside the extra mobile bottomFooter clearance */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            className="pointer-events-none absolute bottom-0 left-0 right-0 w-full h-24 sm:h-12 opacity-40"
          >
            <path
              d="M0 70 Q 360 15 720 65 T 1440 55 L 1440 120 L 0 120 Z"
              fill="#78C681"
            />
            <path
              d="M0 90 Q 420 42 840 84 T 1440 76 L 1440 120 L 0 120 Z"
              fill="#F6D781"
              opacity="0.45"
            />
          </svg>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════
          TRANSPARENT PIXIJS ATMOSPHERIC FX OVERLAY (VIEWPORT-SIZED)
          Stays crisp & VRAM-safe regardless of 36, 60, or 100+ lessons!
         ═══════════════════════════════════════════════════════════════ */}
      <PixiAdventureCanvas
        world={pixiWorldKey}
        interactionTargetRef={outerFrameRef}
        scrollRatio={scrollState.scrollRatio}
        className="z-20"
      />

      {/* ═══════════════════════════════════════════════════════════════
          FLOATING CAMERA & NAVIGATION CONTROLS (BOTTOM-RIGHT)
          Current Lesson Compass Pill + Smooth Zoom Controls (0.85x–1.4x)
          Compact on mobile (bottom-20 sm:bottom-5 right-3) with zero overlap!
         ═══════════════════════════════════════════════════════════════ */}
      <div
        data-map-hud="true"
        className="pointer-events-auto absolute bottom-20 sm:bottom-5 right-3 sm:right-5 z-30 flex flex-col items-end gap-1.5 sm:gap-2.5"
      >
        {/* Floating "Current Lesson" Compass Pill */}
        <button
          type="button"
          onClick={() => scrollToLessonNode(activeNode, 'smooth')}
          className="flex items-center gap-1.5 sm:gap-2 px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-full text-[11px] sm:text-xs font-black text-white shadow-xl transition-transform hover:scale-105 active:scale-95 cursor-pointer"
          style={{
            background: 'linear-gradient(135deg, #F4607B 0%, #F99E85 100%)',
            border: '2px solid rgba(255, 255, 255, 0.78)',
            boxShadow:
              '0 6px 18px rgba(244, 96, 123, 0.5), inset 0 1.5px 0 rgba(255, 255, 255, 0.55)',
          }}
          aria-label={`Jump to Current Lesson ${currentActiveLessonNum}`}
          title="Center map on your current lesson"
        >
          <Compass className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
          <span className="whitespace-nowrap">Lesson {currentActiveLessonNum}</span>
        </button>

        {/* Compact Zoom Control Pill (0.85x – 1.4x) */}
        <div
          className="flex items-center gap-0.5 p-0.5 sm:p-1 rounded-full shadow-lg"
          style={{
            background: 'rgba(45, 38, 84, 0.80)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            border: '1.5px solid rgba(255, 255, 255, 0.28)',
          }}
          aria-label="Map zoom controls"
        >
          <button
            type="button"
            onClick={() => applyZoom(zoom - 0.15)}
            disabled={zoom <= MIN_ZOOM + 0.01}
            className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-white transition-all hover:bg-white/20 active:scale-90 disabled:opacity-35 cursor-pointer"
            aria-label="Zoom out"
            title="Zoom out"
          >
            <Minus className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => applyZoom(1.0)}
            className="px-1.5 sm:px-2 h-7 sm:h-8 rounded-full text-[10px] font-mono font-extrabold text-white/95 hover:bg-white/15 transition-all cursor-pointer flex items-center gap-1"
            aria-label="Reset zoom to 100%"
            title="Reset zoom"
          >
            <span>{Math.round(zoom * 100)}%</span>
            {Math.abs(zoom - 1.0) > 0.02 && <RotateCcw className="w-2.5 h-2.5" />}
          </button>
          <button
            type="button"
            onClick={() => applyZoom(zoom + 0.15)}
            disabled={zoom >= MAX_ZOOM - 0.01}
            className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-white transition-all hover:bg-white/20 active:scale-90 disabled:opacity-35 cursor-pointer"
            aria-label="Zoom in"
            title="Zoom in"
          >
            <Plus className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
          </button>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════
          COMPACT LESSON PREVIEW POPUP (DESKTOP) / BOTTOM SHEET (MOBILE)
          Zero permanent side panel — appears cleanly only on node tap!
         ═══════════════════════════════════════════════════════════════ */}
      {previewNode && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-2.5 sm:p-4 animate-in fade-in duration-200"
          style={{
            background: 'rgba(34, 24, 72, 0.58)',
            backdropFilter: 'blur(8px)',
          }}
          onClick={() => setPreviewNode(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Lesson ${previewNode.lessonNumber}: ${previewNode.lesson.title}`}
            className="relative w-full max-w-md rounded-[28px] p-5 sm:p-6 flex flex-col gap-4 animate-in slide-in-from-bottom-4 sm:zoom-in-95 duration-200 max-h-[88dvh] overflow-y-auto"
            style={{
              background: 'linear-gradient(180deg, #FFFBF7 0%, #F5F1FF 100%)',
              color: '#2D2654',
              border: '2px solid #FFFFFF',
              boxShadow:
                '0 24px 54px rgba(34, 22, 78, 0.45), inset 0 2px 6px rgba(255, 255, 255, 0.96)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Mobile Sheet Drag Handle Accent */}
            <div className="sm:hidden w-10 h-1 rounded-full bg-[#594EAD]/25 mx-auto -mt-1.5" />

            {/* Close Button */}
            <button
              type="button"
              onClick={() => setPreviewNode(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center transition-transform hover:scale-105 active:scale-95 cursor-pointer"
              style={{
                background: '#EDE8FA',
                color: '#594EAD',
                border: '1px solid rgba(89, 78, 173, 0.2)',
              }}
              aria-label="Close lesson preview"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Header: Sculpted Lesson Medallion + Real Title, Instrument & Act Badge */}
            <div className="flex items-center gap-3.5 pr-9">
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center text-xl font-black shrink-0"
                style={
                  previewNode.status === 'completed'
                    ? {
                        background: 'linear-gradient(155deg, #FFF0B3, #F6D781, #F99E85)',
                        border: '3px solid #FFFFFF',
                        borderBottom: '5px solid #B86B2B',
                        boxShadow: '0 6px 16px rgba(246,215,129,0.55)',
                        color: '#2D2654',
                      }
                    : previewNode.status === 'in_progress'
                    ? {
                        background: 'linear-gradient(155deg, #5A9AD6, #594EAD)',
                        border: '3px solid #FFFFFF',
                        borderBottom: '5px solid #365E99',
                        boxShadow: '0 6px 16px rgba(90,154,214,0.55)',
                        color: '#FFFFFF',
                      }
                    : {
                        background: 'linear-gradient(155deg, #F4607B, #F99E85)',
                        border: '3px solid #FFFFFF',
                        borderBottom: '5px solid #B8294A',
                        boxShadow: '0 6px 16px rgba(244,96,123,0.48)',
                        color: '#FFFFFF',
                      }
                }
              >
                {previewNode.lessonNumber}
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span
                    className="text-[10px] font-mono font-black uppercase px-2.5 py-0.5 rounded-full"
                    style={{ background: '#EDE8FA', color: '#594EAD' }}
                  >
                    Lesson {previewNode.lessonNumber} · {previewNode.actLabel}
                  </span>
                  <span
                    className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full"
                    style={{ background: 'rgba(90, 154, 214, 0.14)', color: '#5A9AD6' }}
                  >
                    {activeWorld.worldName}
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

            {/* Short Summary & Objectives */}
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
                <span>Lesson Focus & Objective</span>
              </div>
              <ul className="flex flex-col gap-1">
                {previewObjectives.map((obj, idx) => (
                  <li
                    key={idx}
                    className="text-xs font-semibold text-[#2D2654] flex items-start gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#78C681] mt-1.5 shrink-0" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Metadata Pills: Duration, XP Reward, Earned Stars */}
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

            {/* Official Circular Vibe / Echo Mentor Guidance */}
            <div
              className="p-3.5 rounded-2xl flex items-center gap-3"
              style={{
                background:
                  'linear-gradient(135deg, rgba(249,158,133,0.16), rgba(90,154,214,0.12))',
                border: '1.5px solid rgba(244, 96, 123, 0.22)',
              }}
            >
              <div className="w-13 h-13 rounded-full overflow-hidden shrink-0 border-2 border-white shadow-md bg-[#FFF9FD] flex items-center justify-center">
                <OfficialMentorSprite
                  mentor={activeWorld.mentorId}
                  variant="portrait"
                  size={52}
                  shape="circle"
                  alt={`${activeWorld.mentorName} Mentor`}
                />
              </div>
              <div className="text-xs leading-relaxed min-w-0">
                <span className="font-black block text-[#594EAD]">
                  {activeWorld.mentorName} · {activeWorld.shortLabel} Mentor
                </span>
                <span className="text-[#2D2654]/85 font-medium">
                  {previewNode.lesson.mentorDialogue ||
                    `Focus on ${previewNode.lesson.concept} at a relaxed tempo.`}
                </span>
              </div>
            </div>

            {/* Glossy CTA Row: Start / Resume / Revisit + Practice */}
            <div className="flex items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => handleOpenLesson(previewNode)}
                className="flex-1 py-3.5 px-4 rounded-2xl font-black text-xs text-white flex items-center justify-center gap-2 transition-transform hover:scale-[1.02] active:scale-95 cursor-pointer"
                style={{
                  background:
                    previewNode.status === 'in_progress'
                      ? 'linear-gradient(135deg, #5A9AD6 0%, #594EAD 100%)'
                      : 'linear-gradient(135deg, #F4607B 0%, #F99E85 100%)',
                  boxShadow:
                    previewNode.status === 'in_progress'
                      ? '0 5px 0 #365E99, 0 8px 20px rgba(90, 154, 214, 0.48)'
                      : '0 5px 0 #B8294A, 0 8px 20px rgba(244, 96, 123, 0.48)',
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
                  className="py-3.5 px-4 rounded-2xl font-extrabold text-xs flex items-center justify-center gap-1.5 transition-transform hover:scale-[1.02] active:scale-95 cursor-pointer"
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
          </div>
        </div>
      )}
    </section>
  );
};
