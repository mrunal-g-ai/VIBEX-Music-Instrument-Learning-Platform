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
 * Dusty Red #F4607B | Dreamcicle #F4607B | Dandelion #F6D781
 * Spring Green #78C681 | Blue Lagoon #78C681 | Plum Purple #594EAD
 */

import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { InstrumentType } from '../../types/vibex';
import { KingdomLesson } from '../../types/kingdomAdventure';
import { useInstrument } from '../../contexts/InstrumentContext';
import { UnifiedKingdomProgressService } from '../../services/unifiedKingdomProgressService';
import { saveLessonProgress } from '../../services/vibexApiClient';
import {
  resolveContinuousWorldMap,
  ResolvedMapLessonNode,
} from '../../services/mapLessonResolver';
import {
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
  Check,
  CheckCircle2,
  Clock,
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
  onNavigateToSong?: (songId: string) => void;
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
    ribbonGradient: 'linear-gradient(135deg, #78C681 0%, #78C681 100%)',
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
    ribbonGradient: 'linear-gradient(135deg, #594EAD 0%, #78C681 100%)',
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
    ribbonGradient: 'linear-gradient(135deg, #78C681 0%, #78C681 100%)',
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
 * ────────────────────────────────────────────────────────────────────────── */

const PaintedBiomeStack: React.FC<{
  bands: PaintedBiomeBand[];
  world: WorldVisualTheme;
}> = React.memo(({ bands, world }) => {
  return (
    <>
      {bands.map((band) => {
        const src = world.biomeImages[band.tier];
        const objectPosClass = band.position === 'top' ? 'object-top' : 'object-center';
        const mirrorClass = band.mirrorX ? '-scale-x-100' : '';
        const eagerLoad = band.bandIndex <= 3;

        return (
          <div
            key={`fg-${band.id}`}
            aria-hidden="true"
            data-biome-band={band.tier}
            data-biome-position={band.position}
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
              alt={`${world.worldName} — ${world.biomeTitles[band.tier]}`}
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
 * Clean Empty Circular 3D Sculpted Map Nodes along the Winding Path
 * Visually empty (zero numbers, lock icons, crowns, stars, mentor tags, or labels)
 * while preserving underlying lesson state & clickability when needed.
 * ────────────────────────────────────────────────────────────────────────── */

interface SculptedLessonPlatformProps {
  node: ResolvedMapLessonNode;
  isCurrentActive: boolean;
  isSelected: boolean;
  isShaking: boolean;
  onSelect: () => void;
}

const SculptedLessonPlatform: React.FC<SculptedLessonPlatformProps> = React.memo(
  ({ node, isCurrentActive, isSelected, isShaking, onSelect }) => {
    const isPiano = node.lesson.instrument === 'keyboard';
    const isBansuriCreativeMastery =
      node.lesson.instrument === 'bansuri' && node.lessonNumber >= 71;
    const isLesson80Finale =
      node.lesson.instrument === 'bansuri' && node.lessonNumber === 80;
    const isBansuriProfessional =
      node.lesson.instrument === 'bansuri' && node.lessonNumber >= 61 && node.lessonNumber <= 70;
    const isLesson70Palace =
      node.lesson.instrument === 'bansuri' && node.lessonNumber === 70;
    const isBansuriSpecialised =
      node.lesson.instrument === 'bansuri' && node.lessonNumber >= 51 && node.lessonNumber <= 60;
    const isLesson60Crown = node.lesson.instrument === 'bansuri' && node.lessonNumber === 60;
    const isBansuriMastery =
      node.lesson.instrument === 'bansuri' && node.lessonNumber >= 41 && node.lessonNumber <= 50;
    const isBansuriAdvanced =
      node.lesson.instrument === 'bansuri' && node.lessonNumber >= 31 && node.lessonNumber <= 40;
    const isBansuriIntermediate =
      node.lesson.instrument === 'bansuri' && node.lessonNumber >= 21 && node.lessonNumber <= 30;
    const isCompleted = node.status === 'completed';
    const isInProgress = node.status === 'in_progress';
    const isLocked = false;
    const isAvailable = isCurrentActive && !isCompleted && !isInProgress;

    const stateLabel = isCompleted
      ? 'completed'
      : isInProgress
      ? 'in_progress'
      : 'available';

    const discStyle: React.CSSProperties = isCompleted
      ? {
          background: 'linear-gradient(155deg, #9BF0A7 0%, #78C681 48%, #479B52 100%)',
          borderTop: '2.5px solid #E9FCEE',
          borderLeft: '2.5px solid #B6F4BF',
          borderRight: '2.5px solid #8AE096',
          borderBottom: '7px solid #2E7838',
          boxShadow: isSelected
            ? '0 0 0 4px rgba(255,255,255,0.88), 0 10px 24px rgba(71,155,82,0.65), inset 0 2px 4px rgba(255,255,255,0.78)'
            : '0 8px 18px rgba(32,78,44,0.45), inset 0 2px 4px rgba(255,255,255,0.72)',
        }
      : isInProgress
      ? {
          background: isBansuriIntermediate
            ? 'linear-gradient(155deg, #F6D781 0%, #FB923C 50%, #F4607B 100%)'
            : 'linear-gradient(155deg, #86C8FF 0%, #5A9AD6 48%, #594EAD 100%)',
          borderTop: '2.5px solid #FFFFFF',
          borderLeft: '2.5px solid #C5E4FF',
          borderRight: '2.5px solid #8D84DA',
          borderBottom: isBansuriIntermediate ? '7px solid #C2410C' : '7px solid #365E99',
          boxShadow: isSelected
            ? '0 0 0 4px rgba(246,215,129,0.95), 0 0 26px rgba(251,146,60,0.85), inset 0 2px 5px rgba(255,255,255,0.78)'
            : '0 0 0 3px rgba(246,215,129,0.72), 0 8px 22px rgba(54,94,153,0.6), inset 0 2px 5px rgba(255,255,255,0.74)',
        }
      : isAvailable || isCurrentActive
      ? {
          background: isBansuriIntermediate
            ? 'linear-gradient(155deg, #F6D781 0%, #FB923C 48%, #F4607B 100%)'
            : 'linear-gradient(155deg, #FF839B 0%, #F4607B 48%, #E64866 100%)',
          borderTop: '3px solid #FFFFFF',
          borderLeft: '2.5px solid #FFD3DC',
          borderRight: '2.5px solid #FFBDA8',
          borderBottom: isBansuriIntermediate ? '7px solid #B8294A' : '7px solid #B8294A',
          boxShadow: isSelected
            ? '0 0 0 4px rgba(255,255,255,0.92), 0 0 26px rgba(244,96,123,0.9), inset 0 2px 5px rgba(255,255,255,0.82)'
            : '0 0 0 3px rgba(246,215,129,0.72), 0 0 20px rgba(244,96,123,0.7), inset 0 2px 5px rgba(255,255,255,0.78)',
        }
      : isBansuriIntermediate
      ? {
          background: 'linear-gradient(155deg, #E9D5FF 0%, #9333EA 48%, #F59E0B 100%)',
          borderTop: '2.5px solid #FEF08A',
          borderLeft: '2px solid #FDE68A',
          borderRight: '2px solid #F9A8D4',
          borderBottom: '7px solid #594EAD',
          boxShadow:
            '0 0 16px rgba(246,215,129,0.42), 0 7px 16px rgba(28,18,64,0.48), inset 0 2px 4px rgba(255,255,255,0.6)',
        }
      : isBansuriAdvanced
      ? {
          background: 'linear-gradient(155deg, #594EAD 0%, #9333EA 45%, #F4607B 82%, #F6D781 100%)',
          borderTop: '3px solid #FEF08A',
          borderLeft: '2.5px solid #FDE68A',
          borderRight: '2.5px solid #FF8FA3',
          borderBottom: '8px solid #3B1F7A',
          boxShadow:
            '0 0 22px rgba(246,215,129,0.55), 0 0 12px rgba(168,85,247,0.6), 0 8px 18px rgba(24,10,58,0.55), inset 0 2px 5px rgba(255,255,255,0.68)',
        }
      : isBansuriMastery
      ? {
          background: 'linear-gradient(155deg, #2E1065 0%, #6D28D9 38%, #EC4899 72%, #F6D781 100%)',
          borderTop: '3px solid #FEF08A',
          borderLeft: '2.5px solid #FDE68A',
          borderRight: '2.5px solid #F9A8D4',
          borderBottom: '8px solid #240750',
          boxShadow:
            '0 0 26px rgba(246,215,129,0.65), 0 0 16px rgba(236,72,153,0.55), 0 10px 22px rgba(20,8,48,0.65), inset 0 2px 5px rgba(255,255,255,0.75)',
        }
      : isBansuriSpecialised
      ? {
          background: isLesson60Crown
            ? 'linear-gradient(155deg, #FDE047 0%, #F4607B 42%, #7C3AED 78%, #2E1065 100%)'
            : 'linear-gradient(155deg, #4C1D95 0%, #7C3AED 40%, #F4607B 76%, #DDD6FE 100%)',
          borderTop: '3px solid #FEF08A',
          borderLeft: '2.5px solid #EDE9FE',
          borderRight: '2.5px solid #F9A8D4',
          borderBottom: isLesson60Crown ? '9px solid #B45309' : '8px solid #3B0764',
          boxShadow: isLesson60Crown
            ? '0 0 36px rgba(253,224,71,0.9), 0 0 20px rgba(244,96,123,0.75), 0 12px 26px rgba(20,8,48,0.72), inset 0 2px 6px rgba(255,255,255,0.85)'
            : '0 0 28px rgba(236,72,153,0.55), 0 0 18px rgba(246,215,129,0.5), 0 10px 22px rgba(20,8,48,0.65), inset 0 2px 5px rgba(255,255,255,0.75)',
        }
      : isBansuriProfessional
      ? {
          background: isLesson70Palace
            ? 'linear-gradient(155deg, #FEF08A 0%, #F6D781 24%, #F4607B 56%, #6D28D9 84%, #2E1065 100%)'
            : 'linear-gradient(155deg, #2E1065 0%, #6D28D9 38%, #F4607B 74%, #F6D781 100%)',
          borderTop: '3px solid #FEF08A',
          borderLeft: '2.5px solid #FDE68A',
          borderRight: '2.5px solid #FDA4AF',
          borderBottom: isLesson70Palace ? '10px solid #B45309' : '8px solid #3B0764',
          boxShadow: isLesson70Palace
            ? '0 0 42px rgba(253,224,71,0.95), 0 0 26px rgba(244,96,123,0.8), 0 14px 30px rgba(20,8,48,0.78), inset 0 2px 7px rgba(255,255,255,0.92)'
            : '0 0 30px rgba(246,215,129,0.58), 0 0 18px rgba(244,96,123,0.55), 0 10px 24px rgba(20,8,48,0.68), inset 0 2px 5px rgba(255,255,255,0.78)',
        }
      : isBansuriCreativeMastery
      ? {
          background: isLesson80Finale
            ? 'linear-gradient(155deg, #FEF08A 0%, #2DD4BF 26%, #F4607B 56%, #7C3AED 82%, #2E1065 100%)'
            : 'linear-gradient(155deg, #3B0764 0%, #7C3AED 36%, #2DD4BF 70%, #F4607B 100%)',
          borderTop: '3px solid #FEF08A',
          borderLeft: '2.5px solid #99F6E4',
          borderRight: '2.5px solid #FDA4AF',
          borderBottom: isLesson80Finale ? '10px solid #B45309' : '8px solid #3B0764',
          boxShadow: isLesson80Finale
            ? '0 0 48px rgba(253,224,71,0.98), 0 0 28px rgba(45,212,191,0.82), 0 14px 32px rgba(20,8,48,0.82), inset 0 2px 7px rgba(255,255,255,0.94)'
            : '0 0 32px rgba(45,212,191,0.55), 0 0 20px rgba(244,96,123,0.55), 0 10px 24px rgba(20,8,48,0.68), inset 0 2px 5px rgba(255,255,255,0.8)',
        }
      : {
          background: 'linear-gradient(160deg, #C8BCEF 0%, #A99BD6 44%, #7A6BB6 100%)',
          borderTop: '2.5px solid rgba(238, 232, 255, 0.9)',
          borderLeft: '2px solid rgba(214, 202, 250, 0.7)',
          borderRight: '2px solid rgba(132, 118, 196, 0.74)',
          borderBottom: '7px solid #4C4084',
          boxShadow:
            '0 7px 16px rgba(28,18,64,0.45), inset 0 2px 4px rgba(255,255,255,0.5)',
        };

    return (
      <div className="relative flex flex-col items-center">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelect();
          }}
          data-node-status={stateLabel}
          data-lesson-number={node.lessonNumber}
          data-lesson-id={node.lesson.id}
          aria-label={`Map node ${node.lessonNumber} (${stateLabel})`}
          className={`group relative min-w-[54px] min-h-[54px] flex flex-col items-center justify-center focus:outline-none cursor-pointer touch-manipulation ${
            isShaking ? 'vibex-node-shake' : ''
          }`}
        >
          {/* Elliptical Ground Contact Shadow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-[2px] w-[58px] h-[16px] rounded-full blur-[4px]"
            style={{ background: 'rgba(30, 18, 58, 0.45)' }}
          />

          {/* Clean Visually Empty 3D Glossy Circular Bubble */}
          <div
            data-map-empty-node="true"
            className={`relative rounded-[50%] flex items-center justify-center transition-transform duration-200 ${
              isLesson80Finale
                ? 'w-[78px] h-[70px] sm:w-[86px] sm:h-[76px]'
                : isLesson70Palace
                ? 'w-[74px] h-[66px] sm:w-[80px] sm:h-[72px]'
                : isLesson60Crown
                ? 'w-[72px] h-[64px] sm:w-[76px] sm:h-[68px]'
                : isBansuriCreativeMastery || isBansuriProfessional || isBansuriSpecialised || isBansuriMastery
                ? 'w-[66px] h-[58px] sm:w-[70px] sm:h-[62px]'
                : isBansuriAdvanced
                ? 'w-[62px] h-[54px] sm:w-[66px] sm:h-[58px]'
                : 'w-[54px] h-[48px] sm:w-[58px] sm:h-[52px]'
            } ${
              isSelected
                ? 'scale-110 -translate-y-0.5'
                : 'group-hover:scale-105 group-hover:-translate-y-0.5 group-active:scale-95 group-active:translate-y-0.5'
            }`}
            style={discStyle}
          >
            {/* Soft Specular Dome Highlight */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-[4px] left-[10px] right-[10px] h-[12px] rounded-full"
              style={{
                background: isLocked
                  ? 'linear-gradient(180deg, rgba(255,255,255,0.46) 0%, rgba(255,255,255,0) 100%)'
                  : 'linear-gradient(180deg, rgba(255,255,255,0.75) 0%, rgba(255,255,255,0) 100%)',
              }}
            />
            <span
              data-testid={
                isPiano
                  ? `piano-bubble-number-${node.lessonNumber}`
                  : `map-bubble-number-${node.lessonNumber}`
              }
              className="relative z-10 inline-flex items-center justify-center gap-0.5 text-white font-black text-base sm:text-lg leading-none drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)] select-none"
            >
              {node.lessonNumber}
            </span>
            {isCompleted && (
              <span
                data-testid={`map-bubble-check-${node.lessonNumber}`}
                className="absolute -top-1.5 -right-1.5 z-20 w-5 h-5 rounded-full bg-[#2E7838] border-2 border-white text-white flex items-center justify-center shadow"
              >
                <Check className="w-3 h-3 stroke-[3.5]" />
              </span>
            )}
          </div>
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
  onNavigateToSong,
}) => {
  const progressService = useRef(UnifiedKingdomProgressService.getInstance());
  const outerFrameRef = useRef<HTMLDivElement | null>(null);
  const scrollViewportRef = useRef<HTMLDivElement | null>(null);

  const [progressTick, setProgressTick] = useState(0);
  const [previewNode, setPreviewNode] = useState<ResolvedMapLessonNode | null>(null);
  const [activeLessonNode, setActiveLessonNode] = useState<ResolvedMapLessonNode | null>(null);
  const [showProfessionalAchievementModal, setShowProfessionalAchievementModal] = useState(false);
  const [showIndependentMusicianModal, setShowIndependentMusicianModal] = useState(false);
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

  // Sync persistent progress from backend API when logged in
  useEffect(() => {
    void progressService.current.syncFromBackend().then((changed) => {
      if (changed) {
        setProgressTick((t) => t + 1);
      }
    });
  }, []);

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

  const activeNode = useMemo(() => {
    return (
      sortedLessonNodes.find((n) => n.status === 'in_progress') ||
      sortedLessonNodes.find((n) => n.status === 'unlocked') ||
      [...sortedLessonNodes].reverse().find((n) => n.status === 'completed') ||
      sortedLessonNodes[0]
    );
  }, [sortedLessonNodes]);

  const currentActiveLessonNum = activeNode?.lessonNumber ?? 1;

  // Illuminated golden-rose progress trail connecting unlocked & completed nodes
  const unlockedTrailD = useMemo(() => {
    const reached = sortedLessonNodes.filter((n) => n.status !== 'locked');
    if (reached.length < 2) return '';
    return buildSmoothCubicRoadPath(reached.map((n) => ({ x: n.x, y: n.y })));
  }, [sortedLessonNodes]);

  const contentWidth =
    viewportWidth >= 1280
      ? Math.max(1000, viewportWidth - 232)
      : viewportWidth;
  const desktopAspectScale =
    viewportWidth >= 1024 ? Math.max(1, contentWidth / 1280) : 1;
  const effectiveVerticalScale = zoom * desktopAspectScale;
  const worldScaledHeight = Math.round(layout.totalHeight * effectiveVerticalScale);

  // Gentle summit top-tip fade so the golden cobblestone trail arrives cleanly at the painted Castle/Palace Gate
  const roadSummitFadeStartY = Math.max(0, layout.summitPoint.y - 8);
  const roadSummitFadeEndY = Math.min(layout.topHeadroom - 18, layout.summitPoint.y + 84);

  // Node windowing when totalLessons > 84 for smooth 60fps 100+ lesson scalability
  const renderedLessonNodes = useMemo(() => {
    if (sortedLessonNodes.length <= 84) {
      return sortedLessonNodes;
    }
    const overscan = 900;
    const minY = (scrollState.scrollTop - overscan) / effectiveVerticalScale;
    const maxY = (scrollState.scrollTop + scrollState.viewportHeight + overscan) / effectiveVerticalScale;
    return sortedLessonNodes.filter(
      (n) =>
        n.lessonNumber === currentActiveLessonNum ||
        (n.y >= minY && n.y <= maxY)
    );
  }, [
    sortedLessonNodes,
    scrollState.scrollTop,
    scrollState.viewportHeight,
    effectiveVerticalScale,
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
      const nodeScaledY = targetNode.y * effectiveVerticalScale;
      const targetScrollTop = clamp(nodeScaledY - vpH * 0.52, 0, maxScroll);
      el.scrollTo({ top: targetScrollTop, behavior });
      savedScrollByInstrumentRef.current[activeInstrument] = targetScrollTop;
      writePersistedScroll(activeInstrument, targetScrollTop);
    },
    [activeInstrument, effectiveVerticalScale, worldScaledHeight]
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
        const target = clamp(activeNode.y * effectiveVerticalScale - vpH * 0.52, 0, maxScroll);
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
    setShowProfessionalAchievementModal(false);
    setShowIndependentMusicianModal(false);
  }, [activeInstrument]);

  const handleOpenLesson = useCallback(
    (node: ResolvedMapLessonNode) => {
      if (scrollViewportRef.current) {
        const currentTop = scrollViewportRef.current.scrollTop;
        savedScrollByInstrumentRef.current[activeInstrument] = currentTop;
        writePersistedScroll(activeInstrument, currentTop);
      }
      progressService.current.markLessonStarted(activeInstrument, node.lesson.id);
      setProgressTick((t) => t + 1);
      setPreviewNode(null);
      setActiveLessonNode(node);
    },
    [activeInstrument]
  );

  const handleNodeTap = useCallback(
    (node: ResolvedMapLessonNode) => {
      if (suppressNextClickRef.current) {
        suppressNextClickRef.current = false;
        return;
      }
      handleOpenLesson(node);
    },
    [handleOpenLesson]
  );

  const handleCompleteLesson = (
    lessonId: string,
    accuracyScore: number,
    options?: { keepLessonOpen?: boolean }
  ) => {
    const result = progressService.current.recordLessonCompletion(
      activeInstrument,
      lessonId,
      accuracyScore,
      activeLessonNode?.lesson.xpReward || 50
    );
    void saveLessonProgress({
      lessonId,
      instrument: activeInstrument,
      status: 'completed',
      stars: result.stars,
      accuracy: accuracyScore,
      xpEarned: result.xpAwarded,
    });
    shouldPanToActiveOnReturnRef.current = Boolean(result.unlockedNextLessonId);
    setProgressTick((t) => t + 1);
    window.dispatchEvent(new Event('vibex:progress-updated'));

    if (options?.keepLessonOpen) {
      setActiveLessonNode((prev) =>
        prev ? { ...prev, status: 'completed', stars: Math.max(prev.stars, result.stars) } : prev
      );
      return;
    }

    setActiveLessonNode(null);
    if (activeInstrument === 'bansuri' && lessonId === 'bb_70') {
      setShowProfessionalAchievementModal(true);
    }
    if (activeInstrument === 'bansuri' && lessonId === 'bb_80') {
      setShowIndependentMusicianModal(true);
    }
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
          const closingId = activeLessonNode.lesson.id;
          const wasCompleted = activeLessonNode.status === 'completed';
          setActiveLessonNode(null);
          setProgressTick((t) => t + 1);
          if (activeInstrument === 'bansuri' && closingId === 'bb_80' && wasCompleted) {
            setShowIndependentMusicianModal(true);
          }
        }}
        onNavigateToPractice={() => {
          setActiveLessonNode(null);
          if (onNavigateToPractice) onNavigateToPractice();
        }}
        onNavigateToSong={(songId) => {
          setActiveLessonNode(null);
          setProgressTick((t) => t + 1);
          if (onNavigateToSong) onNavigateToSong(songId);
        }}
        onSelectLessonNumber={(targetNum) => {
          const target = sortedLessonNodes.find((n) => n.lessonNumber === targetNum);
          if (target) {
            handleOpenLesson(target);
          }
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
        @keyframes vibexNodeShake {
          0%, 100% { transform: translateX(0); }
          20% { transform: translateX(-5px); }
          40% { transform: translateX(5px); }
          60% { transform: translateX(-3px); }
          80% { transform: translateX(3px); }
        }
        .vibex-node-shake {
          animation: vibexNodeShake 0.42s ease-in-out;
        }
        @media (prefers-reduced-motion: reduce) {
          .vibex-node-shake {
            animation: none;
          }
        }
      `}</style>

      {/* ── FLOATING STATUS TOAST ── */}
      {statusToast && (
        <div
          data-map-hud="true"
          role="status"
          className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 z-40 px-4 py-2 rounded-full flex items-center gap-2 shadow-xl max-w-[92%] animate-in fade-in zoom-in-95 duration-200"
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
          Sharp high-res artwork fills content area cleanly after sidebar (zero blur/gutters!)
         ═══════════════════════════════════════════════════════════════ */}
      <div
        ref={scrollViewportRef}
        onScroll={handleScroll}
        onMouseDown={handleMouseDown}
        onWheel={(e) => {
          if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
            applyZoom(zoom - e.deltaY * 0.002);
          }
        }}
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
          {/* ── SHARP FULL-BLEED PAINTED 3D ADVENTURE WORLD ──
              Fills full content width after sidebar on Laptop with sharp proportions and zero blurred duplicates. */}
          <div className="relative mx-auto w-full h-full">
            {/* 1. CRISP STACKED 3D PAINTED BIOMES (Act III Summit -> Act II River/Bridges -> Act I Village) */}
            <div
              data-painted-biomes="true"
              className="pointer-events-none absolute inset-0 overflow-hidden z-[1]"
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

            {/* 3. ALL CLEAN SCULPTED PROGRESSION NODES + INTERMEDIATE BANNER ALONG THE S-CURVE */}
            <div className="absolute inset-0 z-[15]">
              {activeInstrument === 'keyboard' &&
                (() => {
                  const n10 = sortedLessonNodes.find((n) => n.lessonNumber === 10);
                  const n11 = sortedLessonNodes.find((n) => n.lessonNumber === 11);
                  const n20 = sortedLessonNodes.find((n) => n.lessonNumber === 20);
                  const n21 = sortedLessonNodes.find((n) => n.lessonNumber === 21);
                  const n30 = sortedLessonNodes.find((n) => n.lessonNumber === 30);
                  const n31 = sortedLessonNodes.find((n) => n.lessonNumber === 31);
                  const n40 = sortedLessonNodes.find((n) => n.lessonNumber === 40);
                  const n41 = sortedLessonNodes.find((n) => n.lessonNumber === 41);
                  const n50 = sortedLessonNodes.find((n) => n.lessonNumber === 50);
                  const n51 = sortedLessonNodes.find((n) => n.lessonNumber === 51);
                  const n60 = sortedLessonNodes.find((n) => n.lessonNumber === 60);
                  const n61 = sortedLessonNodes.find((n) => n.lessonNumber === 61);
                  const n70 = sortedLessonNodes.find((n) => n.lessonNumber === 70);
                  const n71 = sortedLessonNodes.find((n) => n.lessonNumber === 71);
                  const n80 = sortedLessonNodes.find((n) => n.lessonNumber === 80);
                  const n81 = sortedLessonNodes.find((n) => n.lessonNumber === 81);
                  const n90 = sortedLessonNodes.find((n) => n.lessonNumber === 90);
                  const n91 = sortedLessonNodes.find((n) => n.lessonNumber === 91);
                  const n100 = sortedLessonNodes.find((n) => n.lessonNumber === 100);
                  const beginnerTopPct =
                    n10 && n11 ? ((n10.y + n11.y) / 2 / layout.totalHeight) * 100 : null;
                  const stage2TopPct =
                    n20 && n21 ? ((n20.y + n21.y) / 2 / layout.totalHeight) * 100 : null;
                  const stage3TopPct =
                    n30 && n31 ? ((n30.y + n31.y) / 2 / layout.totalHeight) * 100 : null;
                  const stage4TopPct =
                    n40 && n41 ? ((n40.y + n41.y) / 2 / layout.totalHeight) * 100 : null;
                  const stage5TopPct =
                    n50 && n51 ? ((n50.y + n51.y) / 2 / layout.totalHeight) * 100 : null;
                  const stage6TopPct =
                    n60 && n61 ? ((n60.y + n61.y) / 2 / layout.totalHeight) * 100 : null;
                  const stage7TopPct =
                    n70 && n71 ? ((n70.y + n71.y) / 2 / layout.totalHeight) * 100 : null;
                  const stage8TopPct =
                    n80 && n81 ? ((n80.y + n81.y) / 2 / layout.totalHeight) * 100 : null;
                  const stage9TopPct =
                    n90 && n91
                      ? ((n90.y + n91.y) / 2 / layout.totalHeight) * 100
                      : n90
                      ? (Math.max(40, n90.y - 78) / layout.totalHeight) * 100
                      : null;
                  const stage10TopPct = n100
                    ? (Math.max(40, n100.y - 78) / layout.totalHeight) * 100
                    : null;
                  return (
                    <>
                      {beginnerTopPct !== null && (
                        <div
                          data-testid="piano-beginner-banner"
                          style={{
                            top: `${beginnerTopPct}%`,
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            background:
                              'linear-gradient(135deg, rgba(89,78,173,0.95) 0%, rgba(124,58,237,0.92) 55%, rgba(246,215,129,0.94) 100%)',
                          }}
                          className="pointer-events-none absolute z-[18] w-[88%] max-w-[360px] px-4 py-2 rounded-3xl border-2 border-[#F6D781] text-center shadow-[0_0_24px_rgba(246,215,129,0.5),0_10px_24px_rgba(32,12,68,0.5)] backdrop-blur-md"
                        >
                          <div className="flex items-center justify-center gap-1.5 text-[11px] sm:text-xs font-black tracking-wide text-[#FEF08A] drop-shadow">
                            <span>🎹</span>
                            <span>BEGINNER PIANO COURSE – Lessons 1–10</span>
                          </div>
                          <p className="text-[10px] sm:text-[11px] font-bold text-white/95 mt-0.5 drop-shadow">
                            Keyboard Geography, Note Reading, C Major, Chords & Both Hands
                          </p>
                        </div>
                      )}
                      {stage2TopPct !== null && (
                        <div
                          data-testid="piano-keyboard-stage-banner"
                          style={{
                            top: `${stage2TopPct}%`,
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            background:
                              'linear-gradient(135deg, rgba(89,78,173,0.95) 0%, rgba(244,96,123,0.9) 55%, rgba(90,154,214,0.92) 100%)',
                          }}
                          className="pointer-events-none absolute z-[18] w-[88%] max-w-[360px] px-4 py-2 rounded-3xl border-2 border-[#C4B5FD] text-center shadow-[0_0_24px_rgba(164,139,255,0.5),0_10px_24px_rgba(32,12,68,0.5)] backdrop-blur-md"
                        >
                          <div className="flex items-center justify-center gap-1.5 text-[11px] sm:text-xs font-black tracking-wide text-[#FEF08A] drop-shadow">
                            <span>🎹</span>
                            <span>PIANO TECHNIQUE &amp; EXPRESSION – Lessons 11–20</span>
                          </div>
                          <p className="text-[10px] sm:text-[11px] font-bold text-white/95 mt-0.5 drop-shadow">
                            Sharps, G Major, Articulation, Chords, Phrasing &amp; Two-Hand Piece
                          </p>
                        </div>
                      )}
                      {stage3TopPct !== null && (
                        <div
                          data-testid="piano-intermediate-banner"
                          style={{
                            top: `${stage3TopPct}%`,
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            background:
                              'linear-gradient(135deg, rgba(89,78,173,0.95) 0%, rgba(120,198,129,0.9) 55%, rgba(246,215,129,0.92) 100%)',
                          }}
                          className="pointer-events-none absolute z-[18] w-[88%] max-w-[360px] px-4 py-2 rounded-3xl border-2 border-[#F6D781] text-center shadow-[0_0_24px_rgba(246,215,129,0.5),0_10px_24px_rgba(32,12,68,0.5)] backdrop-blur-md"
                        >
                          <div className="flex items-center justify-center gap-1.5 text-[11px] sm:text-xs font-black tracking-wide text-[#FEF08A] drop-shadow">
                            <span>🎼</span>
                            <span>INTERMEDIATE PIANO – Lessons 21–30</span>
                          </div>
                          <p className="text-[10px] sm:text-[11px] font-bold text-white/95 mt-0.5 drop-shadow">
                            Inversions, Voice Leading, Arpeggios, 7th Chords, Pedal &amp; Dynamics
                          </p>
                        </div>
                      )}
                      {stage4TopPct !== null && (
                        <div
                          data-testid="piano-early-advanced-banner"
                          style={{
                            top: `${stage4TopPct}%`,
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            background:
                              'linear-gradient(135deg, rgba(89,78,173,0.95) 0%, rgba(244,96,123,0.92) 52%, rgba(246,215,129,0.94) 100%)',
                          }}
                          className="pointer-events-none absolute z-[18] w-[88%] max-w-[360px] px-4 py-2 rounded-3xl border-2 border-[#F6D781] text-center shadow-[0_0_24px_rgba(246,215,129,0.55),0_10px_24px_rgba(32,12,68,0.55)] backdrop-blur-md"
                        >
                          <div className="flex items-center justify-center gap-1.5 text-[11px] sm:text-xs font-black tracking-wide text-[#FEF08A] drop-shadow">
                            <span>👑</span>
                            <span>EARLY ADVANCED PIANO – Lessons 31–40</span>
                          </div>
                          <p className="text-[10px] sm:text-[11px] font-bold text-white/95 mt-0.5 drop-shadow">
                            Dim/Aug/Sus, 6th/9th, Minor, Modes, Blues, Shells &amp; Soloing
                          </p>
                        </div>
                      )}
                      {stage5TopPct !== null && (
                        <div
                          data-testid="piano-advanced-banner"
                          style={{
                            top: `${stage5TopPct}%`,
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            background:
                              'linear-gradient(135deg, rgba(48,27,108,0.96) 0%, rgba(103,146,224,0.92) 52%, rgba(246,215,129,0.94) 100%)',
                          }}
                          className="pointer-events-none absolute z-[18] w-[88%] max-w-[370px] px-4 py-2 rounded-3xl border-2 border-[#F6D781] text-center shadow-[0_0_26px_rgba(246,215,129,0.6),0_12px_26px_rgba(32,12,68,0.55)] backdrop-blur-md"
                        >
                          <div className="flex items-center justify-center gap-1.5 text-[11px] sm:text-xs font-black tracking-wide text-[#FEF08A] drop-shadow">
                            <span>🏆</span>
                            <span>ADVANCED PIANO – Lessons 41–50</span>
                          </div>
                          <p className="text-[10px] sm:text-[11px] font-bold text-white/95 mt-0.5 drop-shadow">
                            Tritone Sub, Modal Interchange, Upper Structures, Stride, Gospel &amp; Concert Performance
                          </p>
                        </div>
                      )}
                      {stage6TopPct !== null && (
                        <div
                          data-testid="piano-professional-banner"
                          style={{
                            top: `${stage6TopPct}%`,
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            background:
                              'linear-gradient(135deg, rgba(28,17,74,0.96) 0%, rgba(168,63,115,0.92) 52%, rgba(246,215,129,0.95) 100%)',
                          }}
                          className="pointer-events-none absolute z-[18] w-[88%] max-w-[380px] px-4 py-2 rounded-3xl border-2 border-[#F6D781] text-center shadow-[0_0_28px_rgba(246,215,129,0.65),0_12px_28px_rgba(32,12,68,0.58)] backdrop-blur-md"
                        >
                          <div className="flex items-center justify-center gap-1.5 text-[11px] sm:text-xs font-black tracking-wide text-[#FEF08A] drop-shadow">
                            <span>🌟</span>
                            <span>PROFESSIONAL PIANO – Lessons 51–60</span>
                          </div>
                          <p className="text-[10px] sm:text-[11px] font-bold text-white/95 mt-0.5 drop-shadow">
                            Guide Tones, Drop 2/3, Rhythm Changes, Comping, Odd Meters, Latin, Funk &amp; Style
                          </p>
                        </div>
                      )}
                      {stage7TopPct !== null && (
                        <div
                          data-testid="piano-mastery-banner"
                          style={{
                            top: `${stage7TopPct}%`,
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            background:
                              'linear-gradient(135deg, rgba(24,14,68,0.97) 0%, rgba(103,146,224,0.94) 48%, rgba(246,215,129,0.96) 100%)',
                          }}
                          className="pointer-events-none absolute z-[18] w-[88%] max-w-[390px] px-4 py-2 rounded-3xl border-2 border-[#F6D781] text-center shadow-[0_0_30px_rgba(246,215,129,0.7),0_12px_28px_rgba(32,12,68,0.6)] backdrop-blur-md"
                        >
                          <div className="flex items-center justify-center gap-1.5 text-[11px] sm:text-xs font-black tracking-wide text-[#FEF08A] drop-shadow">
                            <span>👑</span>
                            <span>MASTERY PIANO – Lessons 61–70</span>
                          </div>
                          <p className="text-[10px] sm:text-[11px] font-bold text-white/95 mt-0.5 drop-shadow">
                            Reharmonization, Backdoor/Extended Dominants, Pedal Points, Polychords, Composition &amp; Performance
                          </p>
                        </div>
                      )}
                      {stage8TopPct !== null && (
                        <div
                          data-testid="piano-musicianship-banner"
                          style={{
                            top: `${stage8TopPct}%`,
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            background:
                              'linear-gradient(135deg, rgba(19,11,58,0.97) 0%, rgba(168,63,115,0.94) 50%, rgba(246,215,129,0.96) 100%)',
                          }}
                          className="pointer-events-none absolute z-[18] w-[88%] max-w-[395px] px-4 py-2 rounded-3xl border-2 border-[#F6D781] text-center shadow-[0_0_32px_rgba(246,215,129,0.72),0_12px_30px_rgba(32,12,68,0.62)] backdrop-blur-md"
                        >
                          <div className="flex items-center justify-center gap-1.5 text-[11px] sm:text-xs font-black tracking-wide text-[#FEF08A] drop-shadow">
                            <span>🎼</span>
                            <span>PROFESSIONAL MUSICIANSHIP – Lessons 71–80</span>
                          </div>
                          <p className="text-[10px] sm:text-[11px] font-bold text-white/95 mt-0.5 drop-shadow">
                            Sight-Reading, Score Reduction, Transposition, Memory, Accompaniment, Recital &amp; Working Musician
                          </p>
                        </div>
                      )}
                      {stage9TopPct !== null && (
                        <div
                          data-testid="piano-artistry-banner"
                          style={{
                            top: `${stage9TopPct}%`,
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            background:
                              'linear-gradient(135deg, rgba(16,9,52,0.98) 0%, rgba(103,146,224,0.95) 50%, rgba(246,215,129,0.97) 100%)',
                          }}
                          className="pointer-events-none absolute z-[18] w-[88%] max-w-[405px] px-4 py-2 rounded-3xl border-2 border-[#F6D781] text-center shadow-[0_0_34px_rgba(246,215,129,0.78),0_12px_30px_rgba(32,12,68,0.64)] backdrop-blur-md"
                        >
                          <div className="flex items-center justify-center gap-1.5 text-[11px] sm:text-xs font-black tracking-wide text-[#FEF08A] drop-shadow">
                            <span>👑</span>
                            <span>ARTISTRY &amp; PROFESSIONAL CRAFT – Lessons 81–90</span>
                          </div>
                          <p className="text-[10px] sm:text-[11px] font-bold text-white/95 mt-0.5 drop-shadow">
                            Interpretation, Voicing, Rubato, Pedaling, Ornaments, Recording, Teaching &amp; Career Longevity
                          </p>
                        </div>
                      )}
                      {stage10TopPct !== null && (
                        <div
                          data-testid="piano-capstone-banner"
                          style={{
                            top: `${stage10TopPct}%`,
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            background:
                              'linear-gradient(135deg, rgba(16,9,52,0.98) 0%, rgba(168,63,115,0.95) 50%, rgba(246,215,129,0.97) 100%)',
                          }}
                          className="pointer-events-none absolute z-[18] w-[88%] max-w-[415px] px-4 py-2 rounded-3xl border-2 border-[#F6D781] text-center shadow-[0_0_36px_rgba(246,215,129,0.82),0_12px_32px_rgba(32,12,68,0.68)] backdrop-blur-md"
                        >
                          <div className="flex items-center justify-center gap-1.5 text-[11px] sm:text-xs font-black tracking-wide text-[#FEF08A] drop-shadow">
                            <span>✨</span>
                            <span>CAPSTONE STAGE – Lessons 91–100</span>
                          </div>
                          <p className="text-[10px] sm:text-[11px] font-bold text-white/95 mt-0.5 drop-shadow">
                            Contemporary Artistry, Cross-Arts, Production, Business, Portfolio Career &amp; Mastery Finale
                          </p>
                        </div>
                      )}
                    </>
                  );
                })()}
              {activeInstrument === 'bansuri' &&
                (() => {
                  const n20 = sortedLessonNodes.find((n) => n.lessonNumber === 20);
                  const n21 = sortedLessonNodes.find((n) => n.lessonNumber === 21);
                  const n30 = sortedLessonNodes.find((n) => n.lessonNumber === 30);
                  const n31 = sortedLessonNodes.find((n) => n.lessonNumber === 31);
                  const n40 = sortedLessonNodes.find((n) => n.lessonNumber === 40);
                  const n41 = sortedLessonNodes.find((n) => n.lessonNumber === 41);
                  const n50 = sortedLessonNodes.find((n) => n.lessonNumber === 50);
                  const n51 = sortedLessonNodes.find((n) => n.lessonNumber === 51);
                  const n60 = sortedLessonNodes.find((n) => n.lessonNumber === 60);
                  const n61 = sortedLessonNodes.find((n) => n.lessonNumber === 61);
                  const n70 = sortedLessonNodes.find((n) => n.lessonNumber === 70);
                  const n71 = sortedLessonNodes.find((n) => n.lessonNumber === 71);
                  const n80 = sortedLessonNodes.find((n) => n.lessonNumber === 80);
                  const interTopPct =
                    n20 && n21 ? ((n20.y + n21.y) / 2 / layout.totalHeight) * 100 : null;
                  const advTopPct =
                    n30 && n31 ? ((n30.y + n31.y) / 2 / layout.totalHeight) * 100 : null;
                  const masteryTopPct =
                    n40 && n41 ? ((n40.y + n41.y) / 2 / layout.totalHeight) * 100 : null;
                  const specTopPct =
                    n50 && n51 ? ((n50.y + n51.y) / 2 / layout.totalHeight) * 100 : null;
                  const profTopPct =
                    n60 && n61 ? ((n60.y + n61.y) / 2 / layout.totalHeight) * 100 : null;
                  const creativeTopPct =
                    n70 && n71 ? ((n70.y + n71.y) / 2 / layout.totalHeight) * 100 : null;
                  const palaceTopPct = n70
                    ? (Math.max(70, n70.y - 44) / layout.totalHeight) * 100
                    : null;
                  const independentStagePct = n80
                    ? (Math.max(66, n80.y - 68) / layout.totalHeight) * 100
                    : null;
                  const summitCrownPct = n80
                    ? (Math.max(42, n80.y - 168) / layout.totalHeight) * 100
                    : null;
                  const bansuriStats = progressService.current.getInstrumentStats('bansuri');
                  const completedCount = sortedLessonNodes.filter((n) => n.status === 'completed').length;
                  const all50Complete =
                    sortedLessonNodes.slice(0, 50).length >= 50 &&
                    sortedLessonNodes.slice(0, 50).every((n) => n.status === 'completed');
                  const all60Complete =
                    sortedLessonNodes.slice(0, 60).length >= 60 &&
                    sortedLessonNodes.slice(0, 60).every((n) => n.status === 'completed');
                  const all70Complete =
                    sortedLessonNodes.slice(0, 70).length >= 70 &&
                    sortedLessonNodes.slice(0, 70).every((n) => n.status === 'completed');
                  const all80Complete =
                    sortedLessonNodes.length >= 80 &&
                    sortedLessonNodes.every((n) => n.status === 'completed');
                  const lesson80Completed = n80?.status === 'completed';
                  return (
                    <>
                      {interTopPct !== null && (
                        <div
                          data-testid="bansuri-intermediate-banner"
                          style={{
                            top: `${interTopPct}%`,
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            background:
                              'linear-gradient(135deg, rgba(89,78,173,0.95) 0%, rgba(147,51,234,0.92) 52%, rgba(246,215,129,0.94) 100%)',
                          }}
                          className="pointer-events-none absolute z-[18] w-[88%] max-w-[360px] px-4 py-2.5 rounded-3xl border-2 border-[#F6D781] text-center shadow-[0_0_28px_rgba(246,215,129,0.55),0_12px_28px_rgba(32,12,68,0.55)] backdrop-blur-md"
                        >
                          <div className="flex items-center justify-center gap-1.5 text-[11px] sm:text-xs font-black tracking-wide text-[#FEF08A] drop-shadow">
                            <span>🪷</span>
                            <span>INTERMEDIATE STAGE – Lessons 21–30</span>
                            <span>🌸</span>
                          </div>
                          <p className="text-[10px] sm:text-[11px] font-bold text-white/95 mt-0.5 drop-shadow">
                            ♪ Explore Ragas, Ornaments and Complete Compositions ♫
                          </p>
                        </div>
                      )}
                      {advTopPct !== null && (
                        <div
                          data-testid="bansuri-advanced-banner"
                          style={{
                            top: `${advTopPct}%`,
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            background:
                              'linear-gradient(135deg, rgba(46,22,108,0.96) 0%, rgba(147,51,234,0.94) 45%, rgba(244,96,123,0.92) 78%, rgba(246,215,129,0.95) 100%)',
                          }}
                          className="pointer-events-none absolute z-[18] w-[90%] max-w-[390px] px-5 py-3 rounded-3xl border-2 border-[#FEF08A] text-center shadow-[0_0_34px_rgba(246,215,129,0.68),0_14px_32px_rgba(32,12,68,0.65)] backdrop-blur-md"
                        >
                          <div className="flex items-center justify-center gap-1.5 text-xs sm:text-sm font-black tracking-wide text-[#FEF08A] drop-shadow">
                            <span>🌺</span>
                            <span>ADVANCED STAGE – LESSONS 31–40</span>
                            <span>🪷</span>
                          </div>
                          <p className="text-[10px] sm:text-[11px] font-bold text-white/95 mt-0.5 drop-shadow">
                            ♪ Master Advanced Ragas, Expression and Performance ♫
                          </p>
                        </div>
                      )}
                      {masteryTopPct !== null && (
                        <div
                          data-testid="bansuri-mastery-banner"
                          style={{
                            top: `${masteryTopPct}%`,
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            background:
                              'linear-gradient(135deg, rgba(36,7,80,0.97) 0%, rgba(109,40,217,0.95) 38%, rgba(236,72,153,0.94) 72%, rgba(246,215,129,0.96) 100%)',
                          }}
                          className="pointer-events-none absolute z-[19] w-[92%] max-w-[420px] px-5 py-3.5 rounded-3xl border-2 border-[#FEF08A] text-center shadow-[0_0_40px_rgba(246,215,129,0.8),0_0_24px_rgba(236,72,153,0.65),0_16px_36px_rgba(20,8,48,0.72)] backdrop-blur-md"
                        >
                          <div className="flex items-center justify-center gap-2 text-xs sm:text-sm font-black tracking-wide text-[#FEF08A] drop-shadow">
                            <span>👑</span>
                            <span>MASTERY KINGDOM – Lessons 41–50</span>
                            <span>🪷</span>
                          </div>
                          <p className="text-[10px] sm:text-[11px] font-bold text-white/95 mt-0.5 drop-shadow">
                            ♪ Master Advanced Ragas, Concert Performance and Musical Expression ♫
                          </p>
                          {all50Complete && (
                            <div
                              data-testid="bansuri-mastery-completed-badge"
                              className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#78C681] border border-white text-white text-[11px] font-black shadow-lg animate-pulse"
                            >
                              <span>🏆</span>
                              <span>
                                Bansuri Mastery Laureate · 50/50 Complete · {bansuriStats.totalXp} XP
                              </span>
                            </div>
                          )}
                        </div>
                      )}
                      {specTopPct !== null && (
                        <div
                          data-testid="bansuri-specialised-banner"
                          style={{
                            top: `${specTopPct}%`,
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            background:
                              'linear-gradient(135deg, rgba(42,14,96,0.97) 0%, rgba(124,58,237,0.95) 36%, rgba(244,96,123,0.94) 72%, rgba(246,215,129,0.96) 100%)',
                          }}
                          className="pointer-events-none absolute z-[19] w-[92%] max-w-[440px] px-5 py-3.5 rounded-3xl border-2 border-[#EDE9FE] text-center shadow-[0_0_44px_rgba(246,215,129,0.75),0_0_28px_rgba(124,58,237,0.7),0_16px_38px_rgba(20,8,48,0.75)] backdrop-blur-md"
                        >
                          <div className="flex items-center justify-center gap-2 text-xs sm:text-sm font-black tracking-wide text-[#FEF08A] drop-shadow">
                            <span>🪷</span>
                            <span>SPECIALISED MASTERY – Lessons 51–60</span>
                            <span>✨</span>
                          </div>
                          <p className="text-[10px] sm:text-[11px] font-bold text-purple-100 mt-0.5 drop-shadow">
                            ♪ Explore Rare Ragas, Classical Styles and Your Own Musical Identity ♫
                          </p>
                          {all60Complete && (
                            <div
                              data-testid="bansuri-grand-master-badge"
                              className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#78C681] border border-white text-white text-[11px] font-black shadow-lg animate-pulse"
                            >
                              <span>🏆</span>
                              <span>
                                Bansuri Grand Master · 60/60 Complete · {bansuriStats.totalXp} XP
                              </span>
                            </div>
                          )}
                        </div>
                      )}
                      {profTopPct !== null && (
                        <div
                          data-testid="bansuri-professional-banner"
                          style={{
                            top: `${profTopPct}%`,
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            background:
                              'linear-gradient(135deg, rgba(32,8,78,0.98) 0%, rgba(109,40,217,0.96) 35%, rgba(244,96,123,0.95) 70%, rgba(246,215,129,0.97) 100%)',
                          }}
                          className="pointer-events-none absolute z-[20] w-[92%] max-w-[460px] px-5 py-4 rounded-3xl border-2 border-[#FEF08A] text-center shadow-[0_0_48px_rgba(246,215,129,0.82),0_0_30px_rgba(244,96,123,0.72),0_18px_40px_rgba(18,6,44,0.8)] backdrop-blur-md"
                        >
                          <div className="flex items-center justify-center gap-2 text-xs sm:text-sm font-black tracking-wide text-[#FEF08A] drop-shadow">
                            <span>🏛️</span>
                            <span>PROFESSIONAL PERFORMANCE – Lessons 61–70</span>
                            <span>👑</span>
                          </div>
                          <p className="text-[10px] sm:text-[11px] font-bold text-purple-50 mt-0.5 drop-shadow">
                            ♪ Master Rare Ragas, Advanced Techniques, Performance and Teaching ♫
                          </p>
                          {all70Complete && (
                            <div
                              data-testid="bansuri-professional-artist-achievement"
                              className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#78C681] border border-white text-white text-[11px] font-black shadow-lg animate-pulse"
                            >
                              <span>🏆</span>
                              <span>
                                VIBEX – PROFESSIONAL BANSURI ARTIST · 70/70 Complete · {bansuriStats.totalXp} XP
                              </span>
                            </div>
                          )}
                        </div>
                      )}
                      {creativeTopPct !== null && (
                        <div
                          data-testid="bansuri-creative-mastery-banner"
                          style={{
                            top: `${creativeTopPct}%`,
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            background:
                              'linear-gradient(135deg, rgba(46,16,101,0.98) 0%, rgba(124,58,237,0.95) 32%, rgba(45,212,191,0.92) 68%, rgba(244,96,123,0.95) 100%)',
                          }}
                          className="pointer-events-none absolute z-[20] w-[94%] max-w-[480px] px-5 py-4 rounded-3xl border-2 border-[#FEF08A] text-center shadow-[0_0_52px_rgba(45,212,191,0.72),0_0_32px_rgba(246,215,129,0.75),0_18px_42px_rgba(18,6,44,0.82)] backdrop-blur-md"
                        >
                          <div className="flex items-center justify-center gap-2 text-xs sm:text-sm font-black tracking-wide text-[#FEF08A] drop-shadow">
                            <span>🪷</span>
                            <span>PROFESSIONAL ARTIST & CREATIVE MASTERY – Lessons 71–80</span>
                            <span>🎙️</span>
                          </div>
                          <p className="text-[10px] sm:text-[11px] font-bold text-white mt-0.5 drop-shadow">
                            ♪ Compose, Improvise, Record, Perform and Teach ♫
                          </p>
                        </div>
                      )}
                      {palaceTopPct !== null && n70 && (
                        <div
                          data-testid="bansuri-professional-palace"
                          aria-hidden="true"
                          style={{
                            top: `${palaceTopPct}%`,
                            left: `${n70.xPct}%`,
                            transform: 'translate(-50%, -50%)',
                          }}
                          className="pointer-events-none absolute z-[12] px-3 py-1 rounded-full bg-[#2E1065]/88 border border-[#F6D781]/75 shadow-[0_0_18px_rgba(246,215,129,0.5)] select-none"
                        >
                          <span className="text-[10px] font-black tracking-wide text-[#FEF08A]">
                            🏛️ ROYAL CONCERT PALACE
                          </span>
                        </div>
                      )}
                      {independentStagePct !== null && n80 && (
                        <div
                          data-testid="bansuri-independent-stage"
                          aria-hidden="true"
                          style={{
                            top: `${independentStagePct}%`,
                            left: `${n80.xPct}%`,
                            transform: 'translate(-50%, -50%)',
                            background:
                              'radial-gradient(circle at 50% 45%, rgba(253,224,71,0.34) 0%, rgba(45,212,191,0.28) 46%, rgba(46,16,101,0) 76%)',
                          }}
                          className="pointer-events-none absolute z-[12] w-[280px] sm:w-[340px] h-[145px] flex flex-col items-center justify-start pt-1.5 select-none"
                        >
                          <div className="flex items-center gap-2 px-4 py-1 rounded-full bg-[#2E1065]/92 border-2 border-[#FEF08A]/85 shadow-[0_0_28px_rgba(253,224,71,0.75)]">
                            <span className="text-sm">🪷</span>
                            <span className="text-[10px] sm:text-[11px] font-black tracking-wide text-[#FEF08A]">
                              GRAND INDEPENDENT STAGE
                            </span>
                            <span className="text-sm">👑</span>
                          </div>
                          <div className="mt-1 flex items-center gap-2.5 text-xs text-teal-100/95">
                            <span>♪ Compose</span>
                            <span>•</span>
                            <span>🎙️ Record</span>
                            <span>•</span>
                            <span>♫ Perform</span>
                          </div>
                        </div>
                      )}
                      {(all80Complete || lesson80Completed) && summitCrownPct !== null && (
                        <div
                          data-testid="bansuri-independent-musician-achievement"
                          style={{
                            top: `${summitCrownPct}%`,
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            background:
                              'linear-gradient(135deg, rgba(46,16,101,0.98) 0%, rgba(124,58,237,0.95) 35%, rgba(45,212,191,0.9) 68%, rgba(246,215,129,0.98) 100%)',
                          }}
                          className="pointer-events-auto absolute z-[27] w-[95%] max-w-[520px] px-4 py-3 rounded-3xl border-2 border-[#FEF08A] text-center shadow-[0_0_56px_rgba(246,215,129,0.95)]"
                        >
                          <div className="flex items-center justify-center gap-2 text-xs sm:text-sm font-black text-[#FEF08A] drop-shadow animate-pulse">
                            <span>🏆</span>
                            <span>VIBEX – INDEPENDENT MUSICIAN</span>
                            <span>👑</span>
                          </div>
                          <p className="text-[11px] font-extrabold text-white mt-0.5">
                            {completedCount}/80 Lessons Completed · {bansuriStats.totalXp} Total XP
                          </p>
                          <div className="mt-1.5 flex flex-wrap items-center justify-center gap-1 text-[10px] font-bold">
                            <span className="px-2 py-0.5 rounded-full bg-[#2DD4BF] text-[#0B2F2B]">
                              ✓ Original Composition
                            </span>
                            <span className="px-2 py-0.5 rounded-full bg-[#F4607B] text-white">
                              ✓ Studio Recording
                            </span>
                            <span className="px-2 py-0.5 rounded-full bg-[#78C681] text-white">
                              ✓ Ensemble Performance
                            </span>
                            <span className="px-2 py-0.5 rounded-full bg-[#A855F7] text-white">
                              ✓ Teaching Practicum
                            </span>
                            <span className="px-2 py-0.5 rounded-full bg-[#F6D781] text-[#2E1065]">
                              ✓ Final Recital
                            </span>
                          </div>
                          <div className="mt-2 flex flex-wrap items-center justify-center gap-1">
                            {[
                              { label: '1–20 Beginner', num: 1 },
                              { label: '21–30 Interm.', num: 21 },
                              { label: '31–40 Adv.', num: 31 },
                              { label: '41–50 Mastery', num: 41 },
                              { label: '51–60 Spec.', num: 51 },
                              { label: '61–70 Prof.', num: 61 },
                              { label: '71–80 Artist', num: 71 },
                            ].map((st) => (
                              <button
                                key={st.num}
                                type="button"
                                onClick={() => {
                                  const target = sortedLessonNodes.find((n) => n.lessonNumber === st.num);
                                  if (target) scrollToLessonNode(target, 'smooth');
                                }}
                                className="px-2 py-0.5 rounded-full bg-white/15 hover:bg-white/30 text-[10px] font-bold text-white border border-white/25 cursor-pointer"
                              >
                                {st.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </>
                  );
                })()}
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
              color: '#594EAD',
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
                        background: 'linear-gradient(155deg, #FFF0B3, #F6D781, #F4607B)',
                        border: '3px solid #FFFFFF',
                        borderBottom: '5px solid #B86B2B',
                        boxShadow: '0 6px 16px rgba(246,215,129,0.55)',
                        color: '#594EAD',
                      }
                    : previewNode.status === 'in_progress'
                    ? {
                        background: 'linear-gradient(155deg, #78C681, #594EAD)',
                        border: '3px solid #FFFFFF',
                        borderBottom: '5px solid #365E99',
                        boxShadow: '0 6px 16px rgba(90,154,214,0.55)',
                        color: '#FFFFFF',
                      }
                    : {
                        background: 'linear-gradient(155deg, #F4607B, #F4607B)',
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
                    style={{ background: 'rgba(90, 154, 214, 0.14)', color: '#78C681' }}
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
                      style={{ background: '#78C681' }}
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
                <h2 className="text-lg font-black mt-1 leading-snug text-[#594EAD]">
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
                    className="text-xs font-semibold text-[#594EAD] flex items-start gap-2"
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
                <Clock className="w-4 h-4 text-[#78C681]" />
                <span className="font-mono text-[11px] font-extrabold text-[#594EAD]">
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
                <span className="font-mono text-[11px] font-extrabold text-[#594EAD]">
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
                <Star className="w-4 h-4 fill-[#F6D781] text-[#F4607B]" />
                <span className="font-mono text-[11px] font-extrabold text-[#594EAD]">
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
                <span className="text-[#594EAD]/85 font-medium">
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
                      ? 'linear-gradient(135deg, #78C681 0%, #594EAD 100%)'
                      : 'linear-gradient(135deg, #F4607B 0%, #F4607B 100%)',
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
      {/* ═══════════════════════════════════════════════════════════════
          VIBEX – PROFESSIONAL BANSURI ARTIST GOLDEN COMPLETION CELEBRATION
         ═══════════════════════════════════════════════════════════════ */}
      {showProfessionalAchievementModal && activeInstrument === 'bansuri' && (() => {
        const stats = progressService.current.getInstrumentStats('bansuri');
        const completedTotal = sortedLessonNodes.filter((n) => n.status === 'completed').length;
        return (
          <div
            data-testid="bansuri-professional-artist-modal"
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#160834]/80 backdrop-blur-md animate-in fade-in duration-300"
            onClick={() => setShowProfessionalAchievementModal(false)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-label="VIBEX – PROFESSIONAL BANSURI ARTIST"
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-[30px] p-5 sm:p-7 text-center border-2 border-[#FEF08A] shadow-[0_0_64px_rgba(246,215,129,0.92),0_20px_50px_rgba(18,6,44,0.85)]"
              style={{
                background:
                  'linear-gradient(155deg, #2E1065 0%, #594EAD 46%, #A83F73 82%, #F6D781 100%)',
              }}
            >
              <button
                type="button"
                onClick={() => setShowProfessionalAchievementModal(false)}
                aria-label="Close celebration"
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="mx-auto mb-3 w-16 h-16 rounded-full bg-[#F6D781] text-[#2E1065] flex items-center justify-center text-3xl shadow-[0_0_32px_rgba(253,224,71,0.95)] animate-bounce">
                👑
              </div>
              <h2 className="text-lg sm:text-xl font-black text-[#FEF08A] tracking-wide drop-shadow">
                VIBEX – PROFESSIONAL BANSURI ARTIST
              </h2>
              <p className="text-xs sm:text-sm font-bold text-purple-100 mt-1">
                {completedTotal}/70 Lessons Completed · {stats.totalXp} Total XP Earned
              </p>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 text-left">
                <div className="rounded-2xl bg-white/15 border border-[#FEF08A]/50 p-3">
                  <div className="text-xs font-black text-[#FEF08A]">
                    🏆 Professional Performance Achievement
                  </div>
                  <p className="text-[11px] text-purple-100 mt-0.5">
                    Rare Ragas, Multi-Flute Command & Concert Stagecraft
                  </p>
                </div>
                <div className="rounded-2xl bg-white/15 border border-[#78C681]/60 p-3">
                  <div className="text-xs font-black text-[#BDF5C4]">
                    🎓 Teaching Methodology Achievement
                  </div>
                  <p className="text-[11px] text-purple-100 mt-0.5">
                    Complete Pedagogical Breakdown & Mastery Review
                  </p>
                </div>
              </div>

              <div className="mt-4 rounded-2xl bg-[#1E104E]/75 border border-white/20 p-3">
                <div className="text-[11px] font-black text-purple-100 mb-2">
                  Complete 6-Stage Learning Journey Overview (Revisit Any Stage)
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                  {[
                    { label: '1–20 Beginner', num: 1 },
                    { label: '21–30 Intermediate', num: 21 },
                    { label: '31–40 Advanced', num: 31 },
                    { label: '41–50 Mastery', num: 41 },
                    { label: '51–60 Specialised', num: 51 },
                    { label: '61–70 Professional', num: 61 },
                  ].map((st) => (
                    <button
                      key={st.num}
                      type="button"
                      onClick={() => {
                        setShowProfessionalAchievementModal(false);
                        const target = sortedLessonNodes.find((n) => n.lessonNumber === st.num);
                        if (target) handleOpenLesson(target);
                      }}
                      className="px-2.5 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-[11px] font-extrabold border border-white/25 cursor-pointer"
                    >
                      {st.label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowProfessionalAchievementModal(false)}
                className="mt-4 w-full py-2.5 rounded-2xl bg-[#F6D781] hover:bg-[#FEF08A] text-[#2E1065] font-black text-xs sm:text-sm shadow-lg cursor-pointer"
              >
                Continue Exploring Bansuri Bay
              </button>
            </div>
          </div>
        );
      })()}

      {/* ═══════════════════════════════════════════════════════════════
          VIBEX – INDEPENDENT MUSICIAN GOLDEN COMPLETION CELEBRATION (80/80)
         ═══════════════════════════════════════════════════════════════ */}
      {showIndependentMusicianModal && activeInstrument === 'bansuri' && (() => {
        const stats = progressService.current.getInstrumentStats('bansuri');
        const completedTotal = sortedLessonNodes.filter((n) => n.status === 'completed').length;
        return (
          <div
            data-testid="bansuri-independent-musician-modal"
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#160834]/85 backdrop-blur-md animate-in fade-in duration-300"
            onClick={() => setShowIndependentMusicianModal(false)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-label="VIBEX – INDEPENDENT MUSICIAN"
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl rounded-[30px] p-5 sm:p-7 text-center border-2 border-[#FEF08A] shadow-[0_0_72px_rgba(246,215,129,0.95),0_20px_54px_rgba(18,6,44,0.88)] max-h-[92dvh] overflow-y-auto"
              style={{
                background:
                  'linear-gradient(155deg, #2E1065 0%, #594EAD 38%, #2DD4BF 70%, #F6D781 100%)',
              }}
            >
              <button
                type="button"
                onClick={() => setShowIndependentMusicianModal(false)}
                aria-label="Close celebration"
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="mx-auto mb-3 w-16 h-16 rounded-full bg-[#F6D781] text-[#2E1065] flex items-center justify-center text-3xl shadow-[0_0_36px_rgba(253,224,71,0.98)] animate-bounce">
                👑
              </div>
              <h2 className="text-lg sm:text-xl font-black text-[#FEF08A] tracking-wide drop-shadow">
                VIBEX – INDEPENDENT MUSICIAN
              </h2>
              <p className="text-xs sm:text-sm font-bold text-white mt-1">
                {completedTotal}/80 Lessons Completed · {stats.totalXp} Total XP Earned
              </p>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 text-left text-xs">
                <div className="rounded-2xl bg-[#1E104E]/75 border border-[#2DD4BF]/60 p-2.5 text-white font-bold">
                  🎼 Original Composition Achievement
                </div>
                <div className="rounded-2xl bg-[#1E104E]/75 border border-[#F4607B]/60 p-2.5 text-white font-bold">
                  🎙️ Recording Achievement
                </div>
                <div className="rounded-2xl bg-[#1E104E]/75 border border-[#78C681]/60 p-2.5 text-white font-bold">
                  🥁 Ensemble Performance Achievement
                </div>
                <div className="rounded-2xl bg-[#1E104E]/75 border border-[#A855F7]/60 p-2.5 text-white font-bold">
                  🎓 Teaching Practicum Achievement
                </div>
                <div className="sm:col-span-2 rounded-2xl bg-[#1E104E]/80 border border-[#FEF08A]/80 p-2.5 text-[#FEF08A] font-black text-center">
                  🏆 Final Recital Achievement — 7-Stage Bansuri Bay Laureate
                </div>
              </div>

              <div className="mt-4 rounded-2xl bg-[#1E104E]/75 border border-white/20 p-3">
                <div className="text-[11px] font-black text-purple-100 mb-2">
                  Complete 7-Stage Journey Overview (Revisit Any Stage)
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                  {[
                    { label: '1–20 Beginner', num: 1 },
                    { label: '21–30 Interm.', num: 21 },
                    { label: '31–40 Adv.', num: 31 },
                    { label: '41–50 Mastery', num: 41 },
                    { label: '51–60 Spec.', num: 51 },
                    { label: '61–70 Prof.', num: 61 },
                    { label: '71–80 Artist', num: 71 },
                  ].map((st) => (
                    <button
                      key={st.num}
                      type="button"
                      onClick={() => {
                        setShowIndependentMusicianModal(false);
                        const target = sortedLessonNodes.find((n) => n.lessonNumber === st.num);
                        if (target) handleOpenLesson(target);
                      }}
                      className="px-2 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-[11px] font-extrabold border border-white/25 cursor-pointer"
                    >
                      {st.label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowIndependentMusicianModal(false)}
                className="mt-4 w-full py-2.5 rounded-2xl bg-[#F6D781] hover:bg-[#FEF08A] text-[#2E1065] font-black text-xs sm:text-sm shadow-lg cursor-pointer"
              >
                Celebrate & Continue Exploring
              </button>
            </div>
          </div>
        );
      })()}
    </section>
  );
};
