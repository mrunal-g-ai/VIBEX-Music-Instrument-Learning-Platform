/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * VibexUnityWorldExplorer — Full-Screen Continuous 12-Biome 3D-Illustrated
 * Candy Crush Adventure Map (Zero Flat Vector Backgrounds / Zero Right-Hand Panel!)
 *
 * Stacks 3 bespoke 9:16 3D-illustrated fantasy biome paintings per instrument
 * (Act I bottom village -> Act II middle river & bridges -> Act III top castle summit),
 * dynamically expanding for 48, 60, 100+ lessons with seamless CSS vertical feathering,
 * dreamy pastel mist transitions & ornate Act Gateways, edge-to-edge blurred painted
 * desktop wings, refined golden-cream cobblestone stepping-stone trail, raised 3D
 * sculpted stone/enamel lesson platforms, official Vibe/Echo mentor medallion,
 * transparent PixiJS atmospheric FX overlay, drag-to-scroll + zoom (0.85x–1.4x),
 * persisted scroll position, and compact lesson preview popup / mobile bottom sheet.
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
  DEFAULT_CANVAS_WIDTH,
  MOBILE_BOTTOM_FOOTER,
  MOBILE_NODE_SPACING_Y,
  MOBILE_TOP_HEADROOM,
  PaintedBiomeBand,
  PaintedBiomeTier,
  buildSmoothCubicRoadPath,
  computePaintedBiomeBands,
  generateContinuousWorldLayout,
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
  biomeImages: Record<PaintedBiomeTier, string>;
  biomeTitles: Record<PaintedBiomeTier, string>;
  mentorId: OfficialMentorId;
  mentorName: 'Vibe' | 'Echo';
  mentorCheer: string;
  icon: string;
  ribbonGradient: string;
  mistTint: string;
  fallbackBackdrop: string;
}

const WORLDS: WorldVisualTheme[] = [
  {
    id: 'keyboard',
    worldKey: 'piano',
    shortLabel: 'Piano',
    worldName: 'Piano Kingdom',
    summitTitle: 'Grand Piano Castle Summit',
    biomeImages: {
      act1: '/assets/maps/piano-kingdom-act1.jpg',
      act2: '/assets/maps/piano-kingdom-act2.jpg',
      act3: '/assets/maps/piano-kingdom-world.jpg',
    },
    biomeTitles: {
      act1: 'Sunny Garden Village',
      act2: 'Melody River & Keyboard Bridges',
      act3: 'Grand Piano Castle Summit',
    },
    mentorId: 'vibe',
    mentorName: 'Vibe',
    mentorCheer: "Let's play!",
    icon: '🎹',
    ribbonGradient: 'linear-gradient(135deg, #F4607B 0%, #594EAD 100%)',
    mistTint: 'rgba(255, 241, 228, 0.56)',
    fallbackBackdrop: '#4E5B8C',
  },
  {
    id: 'guitar',
    worldKey: 'guitar',
    shortLabel: 'Guitar',
    worldName: 'Guitar Grove',
    summitTitle: 'Guitar Treehouse Palace Summit',
    biomeImages: {
      act1: '/assets/maps/guitar-grove-act1.jpg',
      act2: '/assets/maps/guitar-grove-act2.jpg',
      act3: '/assets/maps/guitar-grove-world.jpg',
    },
    biomeTitles: {
      act1: 'Woodland Starter Glade',
      act2: 'Acoustic Canyon & String Bridges',
      act3: 'Guitar Treehouse Palace Summit',
    },
    mentorId: 'vibe',
    mentorName: 'Vibe',
    mentorCheer: 'Your turn!',
    icon: '🎸',
    ribbonGradient: 'linear-gradient(135deg, #78C681 0%, #5A9AD6 100%)',
    mistTint: 'rgba(255, 246, 218, 0.54)',
    fallbackBackdrop: '#3D6B59',
  },
  {
    id: 'violin',
    worldKey: 'violin',
    shortLabel: 'Violin',
    worldName: 'Violin Valley',
    summitTitle: 'Violin Conservatory Castle Summit',
    biomeImages: {
      act1: '/assets/maps/violin-valley-act1.jpg',
      act2: '/assets/maps/violin-valley-act2.jpg',
      act3: '/assets/maps/violin-valley-world.jpg',
    },
    biomeTitles: {
      act1: 'Alpine Blossom Meadow',
      act2: 'Orchestral Gardens & Bow Bridges',
      act3: 'Violin Conservatory Castle Summit',
    },
    mentorId: 'echo',
    mentorName: 'Echo',
    mentorCheer: "Let's play!",
    icon: '🎻',
    ribbonGradient: 'linear-gradient(135deg, #594EAD 0%, #5A9AD6 100%)',
    mistTint: 'rgba(244, 236, 255, 0.56)',
    fallbackBackdrop: '#4B4C86',
  },
  {
    id: 'bansuri',
    worldKey: 'bansuri',
    shortLabel: 'Bansuri',
    worldName: 'Bansuri Bay',
    summitTitle: 'Golden Pagoda Sanctuary Summit',
    biomeImages: {
      act1: '/assets/maps/bansuri-bay-act1.jpg',
      act2: '/assets/maps/bansuri-bay-act2.jpg',
      act3: '/assets/maps/bansuri-bay-world.jpg',
    },
    biomeTitles: {
      act1: 'Peaceful Bamboo Cove',
      act2: 'Emerald Lotus Cascades',
      act3: 'Golden Pagoda Sanctuary Summit',
    },
    mentorId: 'echo',
    mentorName: 'Echo',
    mentorCheer: 'Your turn!',
    icon: '🪈',
    ribbonGradient: 'linear-gradient(135deg, #5A9AD6 0%, #78C681 100%)',
    mistTint: 'rgba(232, 250, 248, 0.56)',
    fallbackBackdrop: '#3B6F82',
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
 * Seamless Stacked 3D-Illustrated Painted Multi-Biome Layer
 * Used both for the crisp foreground adventure column AND for the full-width
 * softly-blurred ambient painted wings on wide desktop screens (zero gutters!).
 * ────────────────────────────────────────────────────────────────────────── */

const PaintedBiomeStack: React.FC<{
  bands: PaintedBiomeBand[];
  world: WorldVisualTheme;
  isAmbientBackdrop?: boolean;
}> = React.memo(({ bands, world, isAmbientBackdrop = false }) => {
  return (
    <>
      {bands.map((band) => {
        const src = world.biomeImages[band.tier];
        const objectPosClass = band.position === 'top' ? 'object-top' : 'object-center';
        const mirrorClass = band.mirrorX ? '-scale-x-100' : '';
        const eagerLoad = band.bandIndex <= 3;

        return (
          <div
            key={`${isAmbientBackdrop ? 'bg' : 'fg'}-${band.id}`}
            aria-hidden="true"
            data-biome-band={isAmbientBackdrop ? undefined : band.tier}
            data-biome-position={isAmbientBackdrop ? undefined : band.position}
            className="pointer-events-none absolute inset-x-0 overflow-hidden select-none"
            style={{
              top: `${band.topPct}%`,
              height:
                band.position === 'bottom'
                  ? `${Math.max(1, 100 - band.topPct).toFixed(4)}%`
                  : `${band.heightPct}%`,
              zIndex: band.zIndex,
              maskImage: band.maskImage,
              WebkitMaskImage: band.maskImage,
            }}
          >
            <img
              src={src}
              alt={
                isAmbientBackdrop
                  ? ''
                  : `${world.worldName} — ${world.biomeTitles[band.tier]}`
              }
              draggable={false}
              loading={eagerLoad ? 'eager' : 'lazy'}
              decoding="async"
              className={`w-full h-full object-cover ${objectPosClass} ${mirrorClass} select-none`}
            />
          </div>
        );
      })}
    </>
  );
});

PaintedBiomeStack.displayName = 'PaintedBiomeStack';

/* ──────────────────────────────────────────────────────────────────────────
 * Dreamy Pastel Mist Transition Glow + Ornate Floating Act Gateway Ribbon
 * Placed directly over each feathered vertical biome seam (Act I->II, II->III+)
 * ────────────────────────────────────────────────────────────────────────── */

const ActTransitionGateway: React.FC<{
  gateway: ActGatewayLandmark;
  totalHeight: number;
  totalActs: number;
  world: WorldVisualTheme;
}> = React.memo(({ gateway, totalHeight, totalActs, world }) => {
  const topPct = (gateway.y / totalHeight) * 100;
  const isSummitGateway = gateway.actNumber === totalActs && gateway.actNumber >= 3;
  const displayTitle = isSummitGateway ? `${gateway.title} — Summit` : gateway.title;

  return (
    <div
      data-act-gateway={gateway.actNumber}
      className="pointer-events-none absolute left-0 right-0 -translate-y-1/2 flex flex-col items-center justify-center z-[11]"
      style={{ top: `${topPct}%` }}
    >
      {/* Dreamy Pastel Mist / Cloud Atmospheric Transition Glow across the biome seam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[-4%] h-[150px] sm:h-[190px] -z-10"
        style={{
          background: `radial-gradient(ellipse 64% 48% at 50% 50%, ${world.mistTint} 0%, rgba(255, 248, 236, 0.28) 44%, rgba(255, 248, 236, 0) 78%)`,
          filter: 'blur(12px)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[8%] top-1/2 -translate-y-1/2 w-[38%] h-[76px] rounded-full opacity-55 -z-10"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(255, 251, 245, 0.72) 0%, rgba(246, 215, 129, 0.16) 52%, transparent 78%)',
          filter: 'blur(14px)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[8%] top-1/2 -translate-y-1/2 w-[38%] h-[76px] rounded-full opacity-55 -z-10"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(255, 251, 245, 0.72) 0%, rgba(90, 154, 214, 0.18) 52%, transparent 78%)',
          filter: 'blur(14px)',
        }}
      />

      {/* Ornate Glowing Filigree Seam Ribbon Line */}
      <div
        className="w-[90%] max-w-[560px] h-[2px] rounded-full opacity-85"
        style={{
          background: `linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.65) 18%, #F6D781 50%, rgba(255,255,255,0.65) 82%, transparent 100%)`,
          boxShadow: `0 0 16px ${gateway.accentColor}, 0 0 8px rgba(246, 215, 129, 0.75)`,
        }}
      />

      {/* Ornate Floating Act Transition Gateway Ribbon Crest */}
      <div
        className="-mt-4 px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full flex items-center gap-2 shadow-2xl max-w-[92%]"
        style={{
          background:
            'linear-gradient(135deg, rgba(45, 34, 96, 0.90) 0%, rgba(89, 78, 173, 0.90) 55%, rgba(62, 46, 122, 0.92) 100%)',
          border: '2px solid #F6D781',
          boxShadow:
            '0 10px 28px rgba(28, 18, 68, 0.45), 0 0 20px rgba(246, 215, 129, 0.34), inset 0 1.5px 0 rgba(255,255,255,0.45)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
        }}
      >
        <Crown className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-[#F6D781] text-[#F6D781] shrink-0 drop-shadow-[0_1px_3px_rgba(0,0,0,0.4)]" />
        <div className="flex items-center gap-1.5 sm:gap-2 text-white min-w-0">
          <span className="text-[11px] sm:text-xs font-black tracking-tight whitespace-nowrap">
            {displayTitle}
          </span>
          <span className="hidden sm:inline text-white/40 text-xs">·</span>
          <span className="hidden sm:inline text-[11px] font-bold text-[#F6D781] whitespace-nowrap truncate">
            {gateway.subtitle}
          </span>
        </div>
        <Sparkles className="w-3 h-3 text-[#F6D781] shrink-0 opacity-90" />
      </div>
    </div>
  );
});

ActTransitionGateway.displayName = 'ActTransitionGateway';

/* ──────────────────────────────────────────────────────────────────────────
 * Raised 3D Sculpted Stone/Enamel Lesson Platform (min 56px touch target)
 * Physically seated onto the luminous golden-cream cobblestone stepping-stone
 * trail with elliptical ground shadow, 3D bevelled cylinder rim, glossy dome
 * shine, arched star crown, pulsing #F4607B beacon, and circular Vibe / Echo
 * portrait medallion beside the active lesson!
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
            ? '0 0 0 4px rgba(255,255,255,0.85), 0 10px 24px rgba(184,107,43,0.6), inset 0 2px 4px rgba(255,255,255,0.85)'
            : '0 8px 18px rgba(32,18,68,0.48), 0 0 18px rgba(246,215,129,0.58), inset 0 2px 4px rgba(255,255,255,0.78)',
        }
      : isInProgress
      ? {
          background: 'linear-gradient(155deg, #86C8FF 0%, #5A9AD6 48%, #594EAD 100%)',
          borderTop: '2.5px solid #FFFFFF',
          borderLeft: '2.5px solid #C5E4FF',
          borderRight: '2.5px solid #8D84DA',
          borderBottom: '8px solid #365E99',
          boxShadow: isSelected
            ? '0 0 0 4px rgba(126,232,250,0.92), 0 10px 26px rgba(54,94,153,0.7), inset 0 2px 5px rgba(255,255,255,0.78)'
            : '0 8px 20px rgba(32,22,78,0.54), 0 0 22px rgba(90,154,214,0.72), inset 0 2px 5px rgba(255,255,255,0.74)',
        }
      : isAvailable
      ? {
          background: 'linear-gradient(155deg, #FF839B 0%, #F4607B 48%, #F99E85 100%)',
          borderTop: '3px solid #FFFFFF',
          borderLeft: '2.5px solid #FFD3DC',
          borderRight: '2.5px solid #FFBDA8',
          borderBottom: '8px solid #B8294A',
          boxShadow: isSelected
            ? '0 0 0 4px rgba(255,255,255,0.88), 0 10px 26px rgba(244,96,123,0.82), inset 0 2px 5px rgba(255,255,255,0.82)'
            : '0 8px 22px rgba(36,16,66,0.52), 0 0 26px rgba(244,96,123,0.78), inset 0 2px 5px rgba(255,255,255,0.78)',
        }
      : {
          background: 'linear-gradient(160deg, #C8BCEF 0%, #A99BD6 44%, #7A6BB6 100%)',
          borderTop: '2.5px solid rgba(238, 232, 255, 0.9)',
          borderLeft: '2px solid rgba(214, 202, 250, 0.7)',
          borderRight: '2px solid rgba(132, 118, 196, 0.74)',
          borderBottom: '7px solid #4C4084',
          boxShadow:
            '0 7px 16px rgba(28,18,64,0.48), inset 0 2px 4px rgba(255,255,255,0.5)',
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
                boxShadow: '0 4px 12px rgba(36, 24, 78, 0.36)',
              }}
            >
              {world.mentorCheer}
            </span>
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden border-[3px] border-white shadow-[0_8px_18px_rgba(36,24,78,0.5)] bg-[#FFF9FD] flex items-center justify-center vibex-mentor-float">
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
                        ? 'fill-[#F6D781] text-[#D9822B] drop-shadow-[0_2px_4px_rgba(45,28,88,0.6)]'
                        : 'fill-[#2D2654]/50 text-white/60'
                    }`}
                    strokeWidth={2}
                  />
                );
              })}
            </div>
          ) : node.isBoss ? (
            <span
              className="pointer-events-none absolute -top-[14px] left-1/2 -translate-x-1/2 z-20 drop-shadow-[0_2px_4px_rgba(36,24,78,0.65)]"
              aria-hidden="true"
            >
              <Crown className="w-5 h-5 fill-[#F6D781] text-[#B86B2B]" />
            </span>
          ) : null}

          {/* Perspective Elliptical Ground Contact Shadow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-[0px] w-[64px] h-[18px] rounded-full blur-[4px]"
            style={{ background: 'rgba(30, 18, 58, 0.50)' }}
          />

          {/* Pulsing #F4607B Active Beacon Ring / Blue Lagoon In-Progress Halo */}
          {(isAvailable || isHero) && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[46%] w-[86px] h-[68px] rounded-full border-[3.5px] border-[#F4607B] vibex-beacon-ring"
              style={{
                background: 'rgba(244, 96, 123, 0.16)',
                boxShadow:
                  '0 0 18px rgba(244, 96, 123, 0.78), inset 0 0 10px rgba(246, 215, 129, 0.55)',
              }}
            />
          )}
          {isInProgress && !isHero && (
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
                  ? 'linear-gradient(180deg, rgba(255,255,255,0.46) 0%, rgba(255,255,255,0) 100%)'
                  : 'linear-gradient(180deg, rgba(255,255,255,0.75) 0%, rgba(255,255,255,0) 100%)',
              }}
            />

            {/* Embossed Lesson Number or Sculpted White Padlock + Subtle Number */}
            {isLocked ? (
              <div className="flex flex-col items-center justify-center leading-none">
                <Lock
                  className="w-[17px] h-[17px] text-white/95 drop-shadow-[0_2px_2px_rgba(52,38,108,0.58)]"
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
                    : 'text-white drop-shadow-[0_2px_2px_rgba(72,20,56,0.52)]'
                }`}
              >
                {node.lessonNumber}
              </span>
            )}
          </div>

          {/* Compact Title Pill — Always visible on Active/Boss nodes, revealed on hover/focus otherwise */}
          <span
            className={`pointer-events-none absolute top-full mt-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold whitespace-nowrap max-w-[165px] truncate transition-all duration-150 z-30 ${
              isHero || node.isBoss
                ? 'opacity-100 scale-100'
                : 'opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 group-focus-visible:opacity-100 group-focus-visible:scale-100'
            }`}
            style={{
              background: isInProgress
                ? 'rgba(54, 94, 153, 0.92)'
                : node.isBoss && !isHero
                ? 'rgba(89, 78, 173, 0.90)'
                : 'rgba(45, 38, 84, 0.90)',
              color: '#FFFFFF',
              border:
                isHero || node.isBoss
                  ? '1px solid rgba(246, 215, 129, 0.82)'
                  : '1px solid rgba(255, 255, 255, 0.28)',
              boxShadow: '0 4px 12px rgba(24, 16, 56, 0.48)',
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
 * Main Component: VibexUnityWorldExplorer (100% Full-Screen 12-Biome Map)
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
  const [viewportWidth, setViewportWidth] = useState<number>(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1280
  );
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

  // Track responsive viewport width cleanly for mobile (<640px) vs tablet/desktop (>=640px)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onResize = () => setViewportWidth(window.innerWidth);
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const isMobileViewport = viewportWidth < 640;
  const activeWorld = WORLD_MAP[activeInstrument] || WORLD_MAP.keyboard;
  const pixiWorldKey = instrumentToWorldKey(activeInstrument);

  // Authoritative curriculum resolution (zero hardcoded lesson caps!)
  const resolvedWorld = useMemo(
    () => resolveContinuousWorldMap(activeInstrument, progressService.current),
    [activeInstrument, progressTick]
  );

  // Responsive vertical density:
  // Mobile (<640px): ~108px per node (36 nodes ≈ 4,280px) so 9:16 painted cottages/bridges/castle stay crisp
  // Tablet/Desktop (>=640px): 148px per node (36 nodes = 5,880px) matching 3 × ~1960px natural 9:16 scale
  const { layout, nodes: sortedLessonNodes } = useMemo(() => {
    if (!isMobileViewport) {
      return resolvedWorld;
    }
    const mobileLayout = generateContinuousWorldLayout(
      activeInstrument,
      resolvedWorld.nodes.map((n) => n.lesson),
      DEFAULT_CANVAS_WIDTH,
      {
        nodeSpacingY: MOBILE_NODE_SPACING_Y,
        topHeadroom: MOBILE_TOP_HEADROOM,
        bottomFooter: MOBILE_BOTTOM_FOOTER,
      }
    );
    const byId = new Map(mobileLayout.nodes.map((ln) => [ln.lessonId, ln]));
    const mobileNodes: ResolvedMapLessonNode[] = resolvedWorld.nodes.map((node, idx) => {
      const ln = byId.get(node.lesson.id) || mobileLayout.nodes[idx];
      if (!ln) return node;
      return {
        ...node,
        x: ln.x,
        y: ln.y,
        xPct: ln.xPct,
        yPct: ln.yPct,
      };
    });
    return { layout: mobileLayout, nodes: mobileNodes };
  }, [resolvedWorld, isMobileViewport, activeInstrument]);

  // Dynamic stacked painted 3D biome bands (`Math.max(3, Math.ceil(totalLessons / 12))`)
  const paintedBiomeBands = useMemo(() => computePaintedBiomeBands(layout), [layout]);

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
  const totalActs = Math.max(1, layout.biomeZones.length);

  // Gentle summit top-tip fade so the golden cobblestone trail arrives cleanly at the painted Castle/Palace Gate
  const roadSummitFadeStartY = Math.max(0, layout.summitPoint.y - 8);
  const roadSummitFadeEndY = Math.min(layout.topHeadroom - 18, layout.summitPoint.y + 84);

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

  // Node windowing when totalLessons > 48 for smooth 60fps 100+ lesson scalability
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
      className="relative w-full h-[100dvh] overflow-hidden select-none animate-in fade-in duration-300"
      aria-label={`${activeWorld.worldName} Full-Screen Continuous Adventure Map`}
      data-adventure-map-mode="full-screen-continuous"
      data-adventure-viewport={pixiWorldKey}
    >
      {/* Scoped smooth game animations, cross-browser feathered desktop column & subtle scrollbar */}
      <style>{`
        .vibex-candy-scroll::-webkit-scrollbar {
          width: 8px;
        }
        .vibex-candy-scroll::-webkit-scrollbar-track {
          background: rgba(34, 24, 72, 0.28);
        }
        .vibex-candy-scroll::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.42);
          border-radius: 9999px;
        }
        .vibex-candy-scroll::-webkit-scrollbar-thumb:hover {
          background: rgba(246, 215, 129, 0.78);
        }
        @media (min-width: 1024px) {
          .vibex-world-column-feather {
            -webkit-mask-image: linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%);
            mask-image: linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%);
          }
        }
        @keyframes vibexBeaconRing {
          0%, 100% {
            transform: translate(-50%, -46%) scale(0.92);
            opacity: 0.9;
          }
          50% {
            transform: translate(-50%, -46%) scale(1.2);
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
        .vibex-beacon-ring {
          animation: vibexBeaconRing 2.1s ease-in-out infinite;
        }
        .vibex-mentor-float {
          animation: vibexMentorFloat 3s ease-in-out infinite;
        }
        .vibex-node-shake {
          animation: vibexNodeShake 0.42s ease-in-out;
        }
        @media (prefers-reduced-motion: reduce) {
          .vibex-beacon-ring,
          .vibex-mentor-float,
          .vibex-node-shake {
            animation: none;
          }
        }
      `}</style>

      {/* ═══════════════════════════════════════════════════════════════
          FLOATING COMPACT INSTRUMENT SELECTOR PILL (TOP CENTER)
          Translucent plum-glass capsule — ZERO side panels or giant headers!
          Responsive 2-row compact stack on mobile (390px) with ZERO overlap!
         ═══════════════════════════════════════════════════════════════ */}
      <div
        data-map-hud="true"
        className="pointer-events-auto absolute top-2.5 sm:top-3 left-1/2 -translate-x-1/2 z-30 w-[calc(100%-16px)] max-w-[840px] flex justify-center"
      >
        <div
          className="rounded-2xl sm:rounded-full px-2 py-1.5 sm:px-3 sm:py-1.5 flex flex-wrap sm:flex-nowrap items-center justify-center gap-1 sm:gap-2 max-w-full shadow-2xl"
          style={{
            background: 'rgba(54, 42, 118, 0.84)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            border: '1.5px solid rgba(255, 255, 255, 0.36)',
            boxShadow:
              '0 10px 28px rgba(28, 16, 68, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.38)',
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
                            '0 3px 12px rgba(244, 96, 123, 0.52), inset 0 1.5px 0 rgba(255, 255, 255, 0.55)',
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
              background: 'rgba(34, 24, 72, 0.7)',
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
              background: 'rgba(34, 24, 72, 0.58)',
              border: '1px solid rgba(246, 215, 129, 0.36)',
            }}
          >
            {visibleActLabel}
          </span>

          {/* Subtle Progress Pill (Tablet/Desktop: X/36 · ★ Y) */}
          <div
            className="hidden sm:flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-mono font-extrabold text-white shrink-0"
            style={{
              background: 'rgba(34, 24, 72, 0.64)',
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
          FULL-SCREEN CONTINUOUS 100% PAINTED 3D MULTI-BIOME VIEWPORT
          Occupies 100% of available viewport on Mobile, Tablet & Desktop!
          Clicking the painted background closes any open popup and NEVER opens a lesson.
         ═══════════════════════════════════════════════════════════════ */}
      <div
        ref={scrollViewportRef}
        onScroll={handleScroll}
        onMouseDown={handleMouseDown}
        onClick={() => {
          if (previewNode) setPreviewNode(null);
        }}
        className={`vibex-candy-scroll relative w-full h-full overflow-y-auto overflow-x-hidden ${
          isDraggingScroll ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        style={{
          WebkitOverflowScrolling: 'touch',
          backgroundColor: activeWorld.fallbackBackdrop,
        }}
        data-continuous-world-scroll="true"
      >
        <div
          className="relative w-full overflow-hidden"
          style={{
            height: `${worldScaledHeight}px`,
            backgroundColor: activeWorld.fallbackBackdrop,
          }}
        >
          {/* ── LAYER A: FULL-WIDTH SOFTLY-BLURRED MATCHING STACKED BIOME BACKDROP ──
              Bathes ultra-wide desktop wings (1440px+) in lush matching fantasy colours
              with ZERO empty grey or purple gutters! */}
          <div
            aria-hidden="true"
            data-painted-backdrop="ambient-wings"
            className="pointer-events-none absolute inset-0 w-full h-full overflow-hidden"
          >
            <div className="relative w-full h-full blur-[22px] scale-105 brightness-95 saturate-110">
              <PaintedBiomeStack
                bands={paintedBiomeBands}
                world={activeWorld}
                isAmbientBackdrop
              />
            </div>
          </div>

          {/* ── LAYER B: FOREGROUND CRISP PAINTED 3D ADVENTURE WORLD COLUMN ──
              Responsive w-full max-w-[920px] (zoomable 0.85x–1.4x) with feathered horizontal
              blend into ambient wings on desktop (>= lg) & 100% full-bleed on mobile/tablet! */}
          <div
            className="relative mx-auto w-full h-full transition-[max-width] duration-200 ease-out"
            style={{
              maxWidth: `${Math.round(920 * zoom)}px`,
            }}
          >
            {/* 1. CRISP STACKED 3D PAINTED BIOMES (Act III Summit -> Act II River/Bridges -> Act I Village) */}
            <div
              data-painted-biomes="true"
              className="pointer-events-none absolute inset-0 overflow-hidden z-[1] vibex-world-column-feather lg:[mask-image:linear-gradient(to_right,transparent_0%,black_6%,black_94%,transparent_100%)]"
            >
              <PaintedBiomeStack bands={paintedBiomeBands} world={activeWorld} />
            </div>

            {/* 2. REFINED LUMINOUS GOLDEN-CREAM COBBLESTONE STEPPING-STONE TRAIL SVG
                Guides the eye from Lesson 1 to Lesson N without overpowering painted bridges, rivers & gardens! */}
            <svg
              aria-hidden="true"
              viewBox={`0 0 ${layout.canvasWidth} ${layout.totalHeight}`}
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 w-full h-full z-[9]"
            >
              <defs>
                {/* Warm translucent golden-cream stone gradient */}
                <linearGradient id="vibexSteppingTrailGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFF8E2" stopOpacity="0.72" />
                  <stop offset="50%" stopColor="#FDECC2" stopOpacity="0.68" />
                  <stop offset="100%" stopColor="#FFF6DA" stopOpacity="0.74" />
                </linearGradient>

                {/* Gentle top-tip fade so cobblestone trail arrives seamlessly at the painted Summit Castle Gate */}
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

              {layout.roadPathD && (
                <g mask="url(#vibexRoadSummitMask)">
                  {/* Soft plum-brown outer ambient shadow */}
                  <path
                    d={layout.roadPathD}
                    fill="none"
                    stroke="rgba(45, 28, 66, 0.18)"
                    strokeWidth="40"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    vectorEffect="non-scaling-stroke"
                  />
                  {/* Grounded plum-brown contact shadow */}
                  <path
                    d={layout.roadPathD}
                    fill="none"
                    stroke="rgba(54, 34, 62, 0.30)"
                    strokeWidth="31"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    vectorEffect="non-scaling-stroke"
                  />
                  {/* Warm translucent sandstone curb */}
                  <path
                    d={layout.roadPathD}
                    fill="none"
                    stroke="rgba(218, 168, 96, 0.56)"
                    strokeWidth="25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    vectorEffect="non-scaling-stroke"
                  />
                  {/* Luminous warm golden-cream stone base */}
                  <path
                    d={layout.roadPathD}
                    fill="none"
                    stroke="url(#vibexSteppingTrailGrad)"
                    strokeWidth="18"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    vectorEffect="non-scaling-stroke"
                  />
                  {/* Delicate cream cobblestone stepping stones */}
                  <path
                    d={layout.roadPathD}
                    fill="none"
                    stroke="rgba(255, 253, 245, 0.88)"
                    strokeWidth="10"
                    strokeDasharray="2 18"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                  />
                  {/* Glowing warm golden stepping dots */}
                  <path
                    d={layout.roadPathD}
                    fill="none"
                    stroke="rgba(246, 215, 129, 0.96)"
                    strokeWidth="4.8"
                    strokeDasharray="1 19"
                    strokeDashoffset="10"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                  />
                </g>
              )}

              {/* Illuminated Completed / Unlocked Golden-Rose Progress Trail */}
              {unlockedTrailD && (
                <g>
                  <path
                    d={unlockedTrailD}
                    fill="none"
                    stroke="rgba(246, 215, 129, 0.48)"
                    strokeWidth="20"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                  />
                  <path
                    d={unlockedTrailD}
                    fill="none"
                    stroke="#F4607B"
                    strokeWidth="5.5"
                    strokeDasharray="3 15"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                    opacity="0.88"
                  />
                  <path
                    d={unlockedTrailD}
                    fill="none"
                    stroke="#FFF7D6"
                    strokeWidth="2.4"
                    strokeDasharray="1 17"
                    strokeDashoffset="9"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                    opacity="0.95"
                  />
                </g>
              )}
            </svg>

            {/* 3. SUMMIT CROWN MEDALLION BANNER (Top of Painted Castle/Palace/Conservatory/Pagoda) */}
            <div
              className="pointer-events-none absolute left-1/2 -translate-x-1/2 z-[12] flex flex-col items-center"
              style={{
                top: `${Math.max(
                  isMobileViewport ? 104 : 84,
                  Math.round((layout.summitPoint.y - (isMobileViewport ? 72 : 120)) * zoom)
                )}px`,
              }}
            >
              <div
                className="px-4 py-1.5 rounded-full flex items-center gap-2 text-white shadow-xl"
                style={{
                  background: activeWorld.ribbonGradient,
                  border: '2px solid rgba(255, 255, 255, 0.8)',
                  boxShadow:
                    '0 8px 24px rgba(36, 22, 82, 0.48), inset 0 1.5px 0 rgba(255, 255, 255, 0.5)',
                }}
              >
                <Crown className="w-4 h-4 fill-[#F6D781] text-[#F6D781] shrink-0" />
                <span className="text-[11px] sm:text-sm font-black tracking-tight whitespace-nowrap">
                  {activeWorld.summitTitle}
                </span>
              </div>
            </div>

            {/* 4. DYNAMIC DREAMY MIST + ORNATE ACT TRANSITION GATEWAYS (Act II · Intermediate, Act III · Advanced — Summit, Act IV+...) */}
            {layout.actGateways.map((gateway) => (
              <ActTransitionGateway
                key={`act-gateway-${gateway.actNumber}`}
                gateway={gateway}
                totalHeight={layout.totalHeight}
                totalActs={totalActs}
                world={activeWorld}
              />
            ))}

            {/* Inviting Act I Starting Village Banner cleanly centered below Lesson 1 & clear of mobile/tablet BottomNav */}
            <div
              className="pointer-events-none absolute left-1/2 -translate-x-1/2 z-[12] flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 rounded-2xl sm:rounded-full shadow-lg w-max max-w-[260px] sm:max-w-md text-center"
              style={{
                bottom: `${Math.round(96 * zoom)}px`,
                background: 'rgba(45, 34, 96, 0.88)',
                border: '1.5px solid rgba(246, 215, 129, 0.72)',
                color: '#FFFFFF',
                boxShadow: '0 8px 22px rgba(24, 16, 64, 0.42)',
                backdropFilter: 'blur(8px)',
              }}
            >
              <Sparkles className="w-3.5 h-3.5 text-[#F6D781] shrink-0" />
              <span className="text-[10px] sm:text-[11px] font-black tracking-tight leading-snug">
                Act I · {activeWorld.biomeTitles.act1} — Start Your {activeWorld.shortLabel} Journey
              </span>
            </div>

            {/* 5. ALL DYNAMIC RAISED 3D SCULPTED LESSON PLATFORMS ALONG THE S-CURVE */}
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
          Clears floating bottom nav dock on mobile/portrait tablet with zero overlap!
         ═══════════════════════════════════════════════════════════════ */}
      <div
        data-map-hud="true"
        className="pointer-events-auto absolute bottom-24 lg:bottom-5 right-3 sm:right-5 z-30 flex flex-col items-end gap-1.5 sm:gap-2.5"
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
            background: 'rgba(45, 38, 84, 0.82)',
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
