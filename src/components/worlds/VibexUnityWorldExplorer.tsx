/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * VibexUnityWorldExplorer — Commercial 3D-Illustrated 4-World Adventure Map
 * Features 4 bespoke 9:16 painted fantasy worlds, raised 3D sculpted stone/clay
 * lesson platforms aligned to painted cobblestone pathways, real touch-drag /
 * pinch-zoom / mouse-drag / wheel camera engine with exact boundary clamping,
 * 3-Act Realm switcher (24 real curriculum lessons), PixiJS atmospheric FX,
 * and claymorphic Lesson Preview sheet wired to MapLessonExperienceView.
 *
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

interface WorldMeta {
  id: InstrumentType;
  worldKey: AdventureWorldKey;
  label: string;
  worldName: string;
  summitTitle: string;
  mapImage: string;
  mentorId: OfficialMentorId;
  mentorName: 'Vibe' | 'Echo';
  mentorCheer: string;
  icon: string;
  tagline: string;
  ribbonGradient: string;
  actNames: [string, string, string];
}

const WORLDS: WorldMeta[] = [
  {
    id: 'keyboard',
    worldKey: 'piano',
    label: 'Piano',
    worldName: 'Piano Kingdom',
    summitTitle: 'Piano Castle Gate',
    mapImage: '/assets/maps/piano-kingdom-world.jpg',
    mentorId: 'vibe',
    mentorName: 'Vibe',
    mentorCheer: "Let's play!",
    icon: '🎹',
    tagline: 'Piano Castle, Keyboard Bridge & Cherry Blossoms',
    ribbonGradient: 'linear-gradient(135deg, #F4607B 0%, #594EAD 100%)',
    actNames: ['Meadow Keys', 'Keyboard Bridge', 'Castle Summit'],
  },
  {
    id: 'guitar',
    worldKey: 'guitar',
    label: 'Guitar',
    worldName: 'Guitar Grove',
    summitTitle: 'Treehouse Palace',
    mapImage: '/assets/maps/guitar-grove-world.jpg',
    mentorId: 'vibe',
    mentorName: 'Vibe',
    mentorCheer: 'Your turn!',
    icon: '🎸',
    tagline: 'Sunlit Woodland, Fretboard Bridges & Treehouses',
    ribbonGradient: 'linear-gradient(135deg, #78C681 0%, #5A9AD6 100%)',
    actNames: ['Woodland Trail', 'String Bridges', 'Treehouse Crown'],
  },
  {
    id: 'violin',
    worldKey: 'violin',
    label: 'Violin',
    worldName: 'Violin Valley',
    summitTitle: 'Conservatory Steps',
    mapImage: '/assets/maps/violin-valley-world.jpg',
    mentorId: 'echo',
    mentorName: 'Echo',
    mentorCheer: "Let's play!",
    icon: '🎻',
    tagline: 'Alpine Peaks, Bow Bridges & Conservatory Cliffs',
    ribbonGradient: 'linear-gradient(135deg, #594EAD 0%, #5A9AD6 100%)',
    actNames: ['Flowerbed Path', 'Bow Bridges', 'Alpine Summit'],
  },
  {
    id: 'bansuri',
    worldKey: 'bansuri',
    label: 'Bansuri',
    worldName: 'Bansuri Bay',
    summitTitle: 'Pagoda Stairway',
    mapImage: '/assets/maps/bansuri-bay-world.jpg',
    mentorId: 'echo',
    mentorName: 'Echo',
    mentorCheer: 'Your turn!',
    icon: '🪈',
    tagline: 'Bamboo Groves, Lotus Ponds & Riverside Pagoda',
    ribbonGradient: 'linear-gradient(135deg, #5A9AD6 0%, #78C681 100%)',
    actNames: ['Lotus Shore', 'Bamboo Crossing', 'Pagoda Ascent'],
  },
];

const WORLD_MAP: Record<InstrumentType, WorldMeta> = WORLDS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<InstrumentType, WorldMeta>
);

/**
 * Exact traced cobblestone pathway coordinates for all 4 bespoke 9:16 painted worlds
 * (index 0 = bottom start -> index 7 = castle/summit approach).
 */
const WORLD_PATH_COORDS: Record<AdventureWorldKey, Array<{ x: number; y: number }>> = {
  piano: [
    { x: 41, y: 91 }, // 1: bottom stone curve
    { x: 66, y: 84 }, // 2: lower stone bridge curve
    { x: 77, y: 74 }, // 3: lower-right bend near cottage
    { x: 55, y: 66 }, // 4: curved piano keyboard bridge
    { x: 29, y: 59 }, // 5: mid-left bend below pink gazebo
    { x: 58, y: 51 }, // 6: mid-right sweeping cobblestone turn
    { x: 44, y: 41 }, // 7: upper-left cliff bend
    { x: 59, y: 33 }, // 8: Piano Castle grand gate summit
  ],
  guitar: [
    { x: 37, y: 91 }, // 1: bottom wooden bridge
    { x: 67, y: 85 }, // 2: lower sandstone curve
    { x: 73, y: 75 }, // 3: lower-right woodland bend
    { x: 50, y: 67 }, // 4: lower arched guitar-string bridge
    { x: 29, y: 58 }, // 5: mid-left cobblestone turn
    { x: 50, y: 49 }, // 6: upper arched guitar-string bridge
    { x: 52, y: 41 }, // 7: carved steps transition
    { x: 41, y: 33 }, // 8: Guitar Treehouse Palace entrance
  ],
  violin: [
    { x: 44, y: 91 }, // 1: bottom golden stone path
    { x: 29, y: 82 }, // 2: lower-left orchestral flowerbeds
    { x: 49, y: 70 }, // 3: lower arched bow bridge
    { x: 73, y: 63 }, // 4: mid-right alpine meadow curve
    { x: 76, y: 54 }, // 5: upper-right stone turn
    { x: 52, y: 49 }, // 6: upper arched bow bridge
    { x: 26, y: 48 }, // 7: upper-left riverside bend
    { x: 44, y: 38 }, // 8: Violin Conservatory cliff steps
  ],
  bansuri: [
    { x: 41, y: 91 }, // 1: bottom stone path
    { x: 51, y: 83 }, // 2: lower-center lotus bend
    { x: 62, y: 74 }, // 3: lower-right pond curve
    { x: 44, y: 65 }, // 4: bamboo grove crossing
    { x: 37, y: 56 }, // 5: mid-left emerald island curve
    { x: 55, y: 48 }, // 6: teahouse pavilion turn
    { x: 44, y: 41 }, // 7: upper-left pagoda approach
    { x: 55, y: 34 }, // 8: Bansuri Pagoda grand stairway
  ],
};

const REALM_ACTS = [
  { index: 0, roman: 'Act I', rangeLabel: '1–8', start: 0, end: 8 },
  { index: 1, roman: 'Act II', rangeLabel: '9–16', start: 8, end: 16 },
  { index: 2, roman: 'Act III', rangeLabel: '17–24', start: 16, end: 24 },
] as const;

const MIN_SCALE = 1.0;
const MAX_SCALE = 2.2;

interface CameraState {
  scale: number;
  tx: number;
  ty: number;
}

const DEFAULT_CAMERA: CameraState = { scale: MIN_SCALE, tx: 0, ty: 0 };

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function clampCamera(cam: CameraState, vpW: number, vpH: number): CameraState {
  const scale = clamp(cam.scale, MIN_SCALE, MAX_SCALE);
  if (scale <= MIN_SCALE + 0.001) {
    return DEFAULT_CAMERA;
  }
  const scaledW = vpW * scale;
  const scaledH = vpH * scale;
  const minTx = Math.min(0, vpW - scaledW);
  const minTy = Math.min(0, vpH - scaledH);
  return {
    scale,
    tx: clamp(cam.tx, minTx, 0),
    ty: clamp(cam.ty, minTy, 0),
  };
}

function zoomAroundFocalPoint(
  cam: CameraState,
  nextScaleRaw: number,
  focalX: number,
  focalY: number,
  vpW: number,
  vpH: number
): CameraState {
  const nextScale = clamp(nextScaleRaw, MIN_SCALE, MAX_SCALE);
  if (nextScale <= MIN_SCALE + 0.001) {
    return DEFAULT_CAMERA;
  }
  const ratio = nextScale / cam.scale;
  const rawTx = focalX - (focalX - cam.tx) * ratio;
  const rawTy = focalY - (focalY - cam.ty) * ratio;
  return clampCamera({ scale: nextScale, tx: rawTx, ty: rawTy }, vpW, vpH);
}

function buildSubtleTrailPath(points: Array<{ x: number; y: number }>): string {
  if (points.length < 2) return '';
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
 * Raised 3D Sculpted Stone/Clay Lesson Platform
 * Physically seated onto the painted cobblestone road with ground contact
 * shadow, 3D extruded cylinder rim, dome specular shine, arched star crown,
 * and Vibe/Echo portrait medallion for the active lesson.
 * ────────────────────────────────────────────────────────────────────────── */

interface SculptedLessonPlatformProps {
  node: ResolvedMapLessonNode;
  world: WorldMeta;
  coordX: number;
  coordY: number;
  isCurrentActive: boolean;
  isSelected: boolean;
  isShaking: boolean;
  onSelect: () => void;
}

const SculptedLessonPlatform: React.FC<SculptedLessonPlatformProps> = ({
  node,
  world,
  coordX,
  coordY,
  isCurrentActive,
  isSelected,
  isShaking,
  onSelect,
}) => {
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

  // 3D extruded pedestal top-face & bottom-lip styling matching the official VIBEX 6-colour palette
  const discStyle: React.CSSProperties = isCompleted
    ? {
        background: 'linear-gradient(160deg, #FFF2BC 0%, #F6D781 42%, #F99E85 100%)',
        borderTop: '2.5px solid #FFFDF2',
        borderLeft: '2.5px solid #FBE3A1',
        borderRight: '2.5px solid #F9AE8B',
        borderBottom: '7px solid #B86B2B',
        boxShadow: isSelected
          ? '0 0 0 4px rgba(255,255,255,0.75), 0 8px 20px rgba(184,107,43,0.58), inset 0 2px 4px rgba(255,255,255,0.8)'
          : '0 6px 14px rgba(45,26,88,0.42), 0 0 14px rgba(246,215,129,0.5), inset 0 2px 4px rgba(255,255,255,0.75)',
      }
    : isInProgress
    ? {
        background: 'linear-gradient(155deg, #86C8FF 0%, #5A9AD6 48%, #594EAD 100%)',
        borderTop: '2.5px solid #FFFFFF',
        borderLeft: '2.5px solid #C5E4FF',
        borderRight: '2.5px solid #8D84DA',
        borderBottom: '8px solid #365E99',
        boxShadow: isSelected
          ? '0 0 0 4px rgba(90,154,214,0.85), 0 8px 24px rgba(54,94,153,0.68), inset 0 2px 5px rgba(255,255,255,0.75)'
          : '0 6px 18px rgba(42,30,96,0.5), 0 0 18px rgba(90,154,214,0.65), inset 0 2px 5px rgba(255,255,255,0.72)',
      }
    : isAvailable
    ? {
        background: 'linear-gradient(155deg, #FF839B 0%, #F4607B 48%, #F99E85 100%)',
        borderTop: '3px solid #FFFFFF',
        borderLeft: '2.5px solid #FFD3DC',
        borderRight: '2.5px solid #FFBDA8',
        borderBottom: '8px solid #B8294A',
        boxShadow: isSelected
          ? '0 0 0 4px rgba(255,255,255,0.8), 0 8px 24px rgba(244,96,123,0.78), inset 0 2px 5px rgba(255,255,255,0.75)'
          : '0 7px 18px rgba(45,22,78,0.48), 0 0 22px rgba(244,96,123,0.68), inset 0 2px 5px rgba(255,255,255,0.72)',
      }
    : {
        // Sculpted smooth lavender-stone 3D platform matching reference locked stone medallions
        background: 'linear-gradient(160deg, #C6BAEF 0%, #A99BD6 42%, #7C6DB8 100%)',
        borderTop: '2.5px solid rgba(235, 228, 255, 0.85)',
        borderLeft: '2px solid rgba(212, 200, 248, 0.65)',
        borderRight: '2px solid rgba(132, 118, 196, 0.72)',
        borderBottom: '7px solid #4E4287',
        boxShadow:
          '0 5px 12px rgba(36,24,78,0.45), inset 0 2px 4px rgba(255,255,255,0.48)',
      };

  const placeMentorOnLeft = coordX > 54;
  const placeLabelAbove = coordY >= 86;

  return (
    <div className="relative flex flex-col items-center">
      {/* Official Circular Vibe / Echo Portrait Medallion beside the Active Node */}
      {isHero && (
        <div
          className={`pointer-events-none absolute top-1/2 -translate-y-[58%] flex flex-col items-center z-20 ${
            placeMentorOnLeft ? 'right-[52px] sm:right-[62px]' : 'left-[52px] sm:left-[62px]'
          }`}
          data-map-mentor={world.mentorId}
        >
          <span
            className="px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-black whitespace-nowrap shadow-md mb-1 leading-tight"
            style={{
              background: '#FFFBF7',
              color: '#2D2654',
              border: '1.5px solid #F6D781',
              boxShadow: '0 4px 10px rgba(36, 24, 78, 0.3)',
            }}
          >
            {world.mentorCheer}
          </span>
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden border-[2.5px] border-white shadow-[0_6px_16px_rgba(36,24,78,0.45)] bg-[#FFF9FD] flex items-center justify-center vibex-mentor-float">
            <OfficialMentorSprite
              mentor={world.mentorId}
              variant="portrait"
              size={44}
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
        aria-label={`Lesson ${node.lessonNumber}: ${node.lesson.title} (${stateLabel})`}
        className={`group relative flex flex-col items-center focus:outline-none cursor-pointer touch-manipulation ${
          isShaking ? 'vibex-node-shake' : ''
        }`}
      >
        {/* Arched 3-Star Crown above Completed Platforms OR Boss Crown */}
        {isCompleted ? (
          <div
            className="pointer-events-none absolute -top-[18px] left-1/2 -translate-x-1/2 flex items-end justify-center gap-0.5 z-20"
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
                  className={`w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform ${archClass} ${
                    earned
                      ? 'fill-[#F6D781] text-[#D9822B] drop-shadow-[0_2px_4px_rgba(45,28,88,0.55)]'
                      : 'fill-[#2D2654]/45 text-white/55'
                  }`}
                  strokeWidth={2}
                />
              );
            })}
          </div>
        ) : node.isBoss && !isHero ? (
          <span
            className="pointer-events-none absolute -top-[17px] left-1/2 -translate-x-1/2 z-20 drop-shadow-[0_2px_4px_rgba(36,24,78,0.55)]"
            aria-hidden="true"
          >
            <Crown className="w-4 h-4 fill-[#F6D781] text-[#B86B2B]" />
          </span>
        ) : null}

        {/* Perspective Elliptical Ground Contact Shadow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 -translate-x-1/2 -bottom-[5px] w-[54px] h-[16px] rounded-full blur-[4px]"
          style={{ background: 'rgba(36, 24, 78, 0.45)' }}
        />

        {/* Soft Breathing Golden-Pink / Blue Lagoon Road Beacon Ring */}
        {isAvailable && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[42%] w-[70px] h-[54px] rounded-full border-[2.5px] border-[#F6D781]/90 vibex-beacon-ring"
          />
        )}
        {isInProgress && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[42%] w-[72px] h-[56px] rounded-full border-[2.5px] border-[#7EE8FA]/90 vibex-beacon-ring"
          />
        )}

        {/* 3D Sculpted Cylinder Platform Pedestal */}
        <div
          className={`relative rounded-[50%] flex items-center justify-center transition-transform duration-200 ${
            isHero
              ? 'w-[50px] h-[43px] sm:w-[56px] sm:h-[48px]'
              : 'w-[44px] h-[38px] sm:w-[50px] sm:h-[43px]'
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
            className="pointer-events-none absolute top-[2px] left-[8px] right-[8px] h-[11px] rounded-full"
            style={{
              background: isLocked
                ? 'linear-gradient(180deg, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0) 100%)'
                : 'linear-gradient(180deg, rgba(255,255,255,0.68) 0%, rgba(255,255,255,0) 100%)',
            }}
          />

          {/* Embossed Lesson Number or Raised White Padlock */}
          {isLocked ? (
            <Lock
              className="w-[16px] h-[16px] sm:w-[18px] sm:h-[18px] text-white/95 drop-shadow-[0_2px_2px_rgba(52,38,108,0.55)]"
              strokeWidth={2.5}
            />
          ) : (
            <span
              className={`text-base sm:text-lg font-black tracking-tight leading-none select-none ${
                isCompleted
                  ? 'text-[#2D2654] drop-shadow-[0_1px_0_rgba(255,255,255,0.65)]'
                  : 'text-white drop-shadow-[0_2px_2px_rgba(72,20,56,0.48)]'
              }`}
            >
              {node.lessonNumber}
            </span>
          )}
        </div>

        {/* Clean Compact Title Tooltip Pill — positioned ABOVE bottom-row nodes (Node 1) so never clipped */}
        <span
          className={`pointer-events-none absolute ${
            placeLabelAbove
              ? isCompleted || (node.isBoss && !isHero)
                ? 'bottom-full mb-5'
                : 'bottom-full mb-1.5'
              : 'top-full mt-1.5'
          } px-2.5 py-0.5 rounded-full text-[10px] font-extrabold whitespace-nowrap max-w-[138px] truncate transition-all duration-150 z-30 ${
            isHero
              ? 'opacity-100 scale-100'
              : 'opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 group-focus-visible:opacity-100 group-focus-visible:scale-100'
          }`}
          style={{
            background: isInProgress
              ? 'rgba(54, 94, 153, 0.92)'
              : 'rgba(45, 38, 84, 0.86)',
            color: '#FFFFFF',
            border: isHero
              ? '1px solid rgba(246, 215, 129, 0.72)'
              : '1px solid rgba(255, 255, 255, 0.28)',
            boxShadow: '0 4px 12px rgba(24, 16, 56, 0.42)',
            backdropFilter: 'blur(8px)',
          }}
        >
          {isLocked ? `Locked · Lesson ${node.lessonNumber}` : node.lesson.title}
        </span>
      </button>
    </div>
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
  const viewportRef = useRef<HTMLDivElement | null>(null);

  const [progressTick, setProgressTick] = useState(0);
  const [previewNode, setPreviewNode] = useState<ResolvedMapLessonNode | null>(null);
  const [activeLessonNode, setActiveLessonNode] = useState<ResolvedMapLessonNode | null>(null);
  const [statusToast, setStatusToast] = useState<string | null>(null);
  const [shakingLessonId, setShakingLessonId] = useState<string | null>(null);
  const toastTimeoutRef = useRef<number | null>(null);
  const shakeTimeoutRef = useRef<number | null>(null);

  const activeWorld = WORLD_MAP[activeInstrument] || WORLD_MAP.keyboard;
  const pixiWorldKey = instrumentToWorldKey(activeInstrument);
  const pathCoords = WORLD_PATH_COORDS[pixiWorldKey];

  // Real 24-node curriculum & completion state from UnifiedKingdomProgressService
  const lessonNodes = useMemo(
    () => resolveMapLessonNodes(activeInstrument, progressService.current),
    [activeInstrument, progressTick]
  );

  const sortedLessonNodes = useMemo(
    () => [...lessonNodes].sort((a, b) => a.lessonNumber - b.lessonNumber),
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

  const defaultActForCurrentLesson = useMemo(
    () => clamp(Math.floor((currentActiveLessonNum - 1) / 8), 0, 2),
    [currentActiveLessonNum]
  );

  const [activeActIndex, setActiveActIndex] = useState<number>(defaultActForCurrentLesson);

  // Sync active Act whenever instrument changes or learner advances into a new Act
  useEffect(() => {
    setActiveActIndex(defaultActForCurrentLesson);
    setPreviewNode(null);
    setActiveLessonNode(null);
  }, [activeInstrument, defaultActForCurrentLesson]);

  // Per-Act completion stats for the 3-Act Realm Switcher
  const actSummaries = useMemo(() => {
    return REALM_ACTS.map((act) => {
      const slice = sortedLessonNodes.slice(act.start, act.end);
      const completed = slice.filter((n) => n.status === 'completed').length;
      const stars = slice.reduce((sum, n) => sum + n.stars, 0);
      const hasCurrent = slice.some((n) => n.lessonNumber === currentActiveLessonNum);
      return {
        ...act,
        title: activeWorld.actNames[act.index],
        nodes: slice,
        completed,
        total: slice.length,
        stars,
        hasCurrent,
      };
    });
  }, [sortedLessonNodes, currentActiveLessonNum, activeWorld]);

  const activeActSummary = actSummaries[activeActIndex] || actSummaries[0];

  // Pair the 8 lessons of the active Act with exact traced painted path coordinates
  const actPositionedNodes = useMemo(() => {
    return activeActSummary.nodes.map((node, idx) => {
      const coord = pathCoords[idx] || pathCoords[pathCoords.length - 1];
      return { node, x: coord.x, y: coord.y };
    });
  }, [activeActSummary, pathCoords]);

  // Subtle golden stardust progress trail along unlocked/completed segment
  const unlockedTrailD = useMemo(() => {
    let highestUnlockedIdx = -1;
    actPositionedNodes.forEach((item, idx) => {
      if (item.node.status !== 'locked') {
        highestUnlockedIdx = idx;
      }
    });
    if (highestUnlockedIdx < 1) return '';
    return buildSubtleTrailPath(
      actPositionedNodes.slice(0, highestUnlockedIdx + 1).map((p) => ({
        x: p.x,
        y: p.y,
      }))
    );
  }, [actPositionedNodes]);

  /* ────────────────────────────────────────────────────────────────────────
   * Real Portrait Camera Engine (Touch Drag + Pinch Zoom + Mouse Drag/Wheel)
   * Default state is ALWAYS { scale: 1.0, tx: 0, ty: 0 } so the ENTIRE 9:16
   * castle-to-meadow illustration is 100% uncropped on first paint & reset.
   * ──────────────────────────────────────────────────────────────────────── */
  const [camera, setCamera] = useState<CameraState>(DEFAULT_CAMERA);
  const [isDraggingOrPinching, setIsDraggingOrPinching] = useState(false);

  const cameraRef = useRef<CameraState>(camera);
  cameraRef.current = camera;

  const viewportSizeRef = useRef<{ w: number; h: number }>({ w: 390, h: 698 });

  const readViewportBounds = useCallback((): { w: number; h: number } => {
    const rect = viewportRef.current?.getBoundingClientRect();
    if (rect && rect.width > 0 && rect.height > 0) {
      const next = { w: rect.width, h: rect.height };
      viewportSizeRef.current = next;
      return next;
    }
    return viewportSizeRef.current;
  }, []);

  // Measure viewport via ResizeObserver & re-clamp camera cleanly when zoomed
  useEffect(() => {
    const vpEl = viewportRef.current;
    if (!vpEl) return;

    const updateBounds = () => {
      const rect = vpEl.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      viewportSizeRef.current = { w: rect.width, h: rect.height };
      setCamera((prev) => clampCamera(prev, rect.width, rect.height));
    };

    updateBounds();

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(() => updateBounds());
      ro.observe(vpEl);
      return () => ro.disconnect();
    }
    window.addEventListener('resize', updateBounds);
    return () => window.removeEventListener('resize', updateBounds);
  }, []);

  // Always show full 9:16 castle-to-meadow vista on instrument or Act switch
  useEffect(() => {
    setCamera(DEFAULT_CAMERA);
  }, [activeInstrument, activeActIndex]);

  // Drag / Pinch gesture refs
  const dragStateRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    origTx: number;
    origTy: number;
    movedPx: number;
  }>({ active: false, startX: 0, startY: 0, origTx: 0, origTy: 0, movedPx: 0 });

  const pinchStateRef = useRef<{
    active: boolean;
    startDist: number;
    startScale: number;
    startCam: CameraState;
    midX: number;
    midY: number;
  }>({
    active: false,
    startDist: 0,
    startScale: 1,
    startCam: DEFAULT_CAMERA,
    midX: 0,
    midY: 0,
  });

  const suppressNextClickRef = useRef(false);

  // Desktop Mouse Drag Panning (active whenever zoomed in beyond 1.0x)
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    if ((e.target as HTMLElement).closest('[data-map-hud="true"]')) return;
    if (cameraRef.current.scale <= MIN_SCALE + 0.001) return;

    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      origTx: cameraRef.current.tx,
      origTy: cameraRef.current.ty,
      movedPx: 0,
    };
    suppressNextClickRef.current = false;
    setIsDraggingOrPinching(true);
  };

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      const drag = dragStateRef.current;
      if (!drag.active) return;

      const dx = e.clientX - drag.startX;
      const dy = e.clientY - drag.startY;
      drag.movedPx = Math.max(drag.movedPx, Math.hypot(dx, dy));
      if (drag.movedPx > 7) {
        suppressNextClickRef.current = true;
      }

      const vp = readViewportBounds();
      setCamera(
        clampCamera(
          {
            scale: cameraRef.current.scale,
            tx: drag.origTx + dx,
            ty: drag.origTy + dy,
          },
          vp.w,
          vp.h
        )
      );
    };

    const onMouseUp = () => {
      if (!dragStateRef.current.active) return;
      dragStateRef.current.active = false;
      setIsDraggingOrPinching(false);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, [readViewportBounds]);

  // Touch Single-Finger Pan (when zoomed) + Two-Finger Pinch-to-Zoom (from 1.0x to 2.2x)
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('[data-map-hud="true"]')) return;

    if (e.touches.length === 2) {
      dragStateRef.current.active = false;
      const t1 = e.touches[0];
      const t2 = e.touches[1];
      const dist = Math.max(10, Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY));
      const rect = viewportRef.current?.getBoundingClientRect();
      const midX = (t1.clientX + t2.clientX) / 2 - (rect?.left || 0);
      const midY = (t1.clientY + t2.clientY) / 2 - (rect?.top || 0);

      pinchStateRef.current = {
        active: true,
        startDist: dist,
        startScale: cameraRef.current.scale,
        startCam: { ...cameraRef.current },
        midX,
        midY,
      };
      suppressNextClickRef.current = true;
      setIsDraggingOrPinching(true);
    } else if (e.touches.length === 1 && cameraRef.current.scale > MIN_SCALE + 0.001) {
      const t = e.touches[0];
      pinchStateRef.current.active = false;
      dragStateRef.current = {
        active: true,
        startX: t.clientX,
        startY: t.clientY,
        origTx: cameraRef.current.tx,
        origTy: cameraRef.current.ty,
        movedPx: 0,
      };
      suppressNextClickRef.current = false;
      setIsDraggingOrPinching(true);
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const vp = readViewportBounds();

    if (e.touches.length === 2 && pinchStateRef.current.active) {
      const t1 = e.touches[0];
      const t2 = e.touches[1];
      const dist = Math.max(10, Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY));
      const rect = viewportRef.current?.getBoundingClientRect();
      const currMidX = (t1.clientX + t2.clientX) / 2 - (rect?.left || 0);
      const currMidY = (t1.clientY + t2.clientY) / 2 - (rect?.top || 0);

      const pinch = pinchStateRef.current;
      const targetScale = pinch.startScale * (dist / pinch.startDist);
      const zoomed = zoomAroundFocalPoint(
        pinch.startCam,
        targetScale,
        pinch.midX,
        pinch.midY,
        vp.w,
        vp.h
      );
      const panDx = currMidX - pinch.midX;
      const panDy = currMidY - pinch.midY;
      setCamera(
        clampCamera(
          { scale: zoomed.scale, tx: zoomed.tx + panDx, ty: zoomed.ty + panDy },
          vp.w,
          vp.h
        )
      );
    } else if (e.touches.length === 1 && dragStateRef.current.active) {
      const t = e.touches[0];
      const drag = dragStateRef.current;
      const dx = t.clientX - drag.startX;
      const dy = t.clientY - drag.startY;
      drag.movedPx = Math.max(drag.movedPx, Math.hypot(dx, dy));
      if (drag.movedPx > 7) {
        suppressNextClickRef.current = true;
      }

      setCamera(
        clampCamera(
          {
            scale: cameraRef.current.scale,
            tx: drag.origTx + dx,
            ty: drag.origTy + dy,
          },
          vp.w,
          vp.h
        )
      );
    }
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 0) {
      dragStateRef.current.active = false;
      pinchStateRef.current.active = false;
      setIsDraggingOrPinching(false);
    } else if (e.touches.length === 1) {
      // Transition cleanly from 2-finger pinch back to 1-finger drag when zoomed in
      pinchStateRef.current.active = false;
      if (cameraRef.current.scale > MIN_SCALE + 0.001) {
        const t = e.touches[0];
        dragStateRef.current = {
          active: true,
          startX: t.clientX,
          startY: t.clientY,
          origTx: cameraRef.current.tx,
          origTy: cameraRef.current.ty,
          movedPx: 10,
        };
      } else {
        dragStateRef.current.active = false;
        setIsDraggingOrPinching(false);
      }
    }
  };

  // Desktop Mouse Wheel Smooth Zoom (non-passive so viewport zoom doesn't scroll page)
  useEffect(() => {
    const vpEl = viewportRef.current;
    if (!vpEl) return;

    const onWheel = (e: WheelEvent) => {
      if ((e.target as HTMLElement).closest('[data-map-hud="true"]')) return;
      e.preventDefault();

      const rect = vpEl.getBoundingClientRect();
      const focalX = e.clientX - rect.left;
      const focalY = e.clientY - rect.top;
      const zoomFactor = e.deltaY < 0 ? 1.12 : 0.89;

      const vp = readViewportBounds();

      setCamera((prev) =>
        zoomAroundFocalPoint(
          prev,
          prev.scale * zoomFactor,
          focalX,
          focalY,
          vp.w,
          vp.h
        )
      );
    };

    vpEl.addEventListener('wheel', onWheel, { passive: false });
    return () => vpEl.removeEventListener('wheel', onWheel);
  }, [readViewportBounds]);

  // Programmatic Camera Controls (+ / - / Reset to Full Vista)
  const handleStepZoom = useCallback(
    (delta: number) => {
      const vp = readViewportBounds();
      setCamera((prev) =>
        zoomAroundFocalPoint(
          prev,
          prev.scale + delta,
          vp.w / 2,
          vp.h / 2,
          vp.w,
          vp.h
        )
      );
    },
    [readViewportBounds]
  );

  const handleResetCamera = useCallback(() => {
    setCamera(DEFAULT_CAMERA);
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

  // Close lesson preview on Escape
  useEffect(() => {
    if (!previewNode) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewNode(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewNode]);

  const handleSelectInstrument = (nextInstrument: InstrumentType) => {
    if (nextInstrument !== activeInstrument) {
      setActiveInstrument(nextInstrument);
    }
  };

  const handleNodeTap = (node: ResolvedMapLessonNode) => {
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

  const progressPct = Math.round(
    (instrumentStats.completedCount / Math.max(1, instrumentStats.totalCount)) * 100
  );
  const isZoomed = camera.scale > MIN_SCALE + 0.001;

  return (
    <section
      className="relative w-full max-w-[1140px] mx-auto select-none animate-in fade-in duration-300"
      aria-label={`${activeWorld.worldName} Interactive Adventure Map`}
    >
      {/* Scoped animations & exact 9:16 uncropped responsive portrait framing */}
      <style>{`
        .vibex-world-viewport {
          --vibex-map-h: clamp(400px, calc(100dvh - 234px), 740px);
          width: min(100%, calc(var(--vibex-map-h) * 768 / 1376));
          aspect-ratio: 768 / 1376;
        }
        @media (min-width: 768px) {
          .vibex-world-viewport {
            --vibex-map-h: clamp(480px, calc(100dvh - 208px), 740px);
          }
        }
        @media (min-width: 1280px) {
          .vibex-world-viewport {
            --vibex-map-h: clamp(520px, calc(100dvh - 184px), 740px);
          }
          .vibex-world-aside {
            height: clamp(520px, calc(100dvh - 184px), 740px);
          }
        }
        @keyframes vibexBeaconRing {
          0%, 100% {
            transform: translate(-50%, -42%) scale(0.92);
            opacity: 0.85;
          }
          50% {
            transform: translate(-50%, -42%) scale(1.18);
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
        @keyframes vibexActFade {
          0% { opacity: 0; transform: scale(0.96); }
          100% { opacity: 1; transform: scale(1); }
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
        .vibex-act-fade {
          animation: vibexActFade 0.26s ease-out;
        }
        @media (prefers-reduced-motion: reduce) {
          .vibex-beacon-ring,
          .vibex-mentor-float,
          .vibex-node-shake,
          .vibex-act-fade {
            animation: none;
          }
        }
      `}</style>

      {/* Atmospheric Blurred-World Backdrop on Tablet/Desktop (zero awkward empty voids!) */}
      <div className="relative md:rounded-[32px] md:p-3.5 xl:p-4 md:overflow-hidden md:border md:border-white/20 md:shadow-[0_24px_60px_rgba(28,16,66,0.45)] flex flex-col gap-2 md:gap-3">
        <div
          aria-hidden="true"
          className="hidden md:block pointer-events-none absolute inset-0 overflow-hidden"
        >
          <img
            src={activeWorld.mapImage}
            alt=""
            className="w-full h-full object-cover blur-2xl scale-115 opacity-55 transition-opacity duration-500"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(135deg, rgba(45, 34, 92, 0.72) 0%, rgba(89, 78, 173, 0.52) 55%, rgba(45, 34, 92, 0.76) 100%)',
            }}
          />
        </div>

        {/* ═══════════════════════════════════════════════════════════════
            EXTERNAL COMPACT PLUM-GLASS HEADER STRIP (ABOVE THE MAP FRAME)
            Instrument Tabs + Compact Act I/II/III Switcher + Progress Pill
            Never overlaps the painted Castle spires or Node 1!
           ═══════════════════════════════════════════════════════════════ */}
        <header
          data-map-hud="true"
          className="relative z-20 w-full max-w-[460px] xl:max-w-none mx-auto rounded-[20px] px-2 py-1.5 sm:px-2.5 xl:px-3 xl:py-1.5 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-1.5 xl:gap-3"
          style={{
            background: 'rgba(65, 52, 134, 0.76)',
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
            border: '1.5px solid rgba(255, 255, 255, 0.28)',
            boxShadow:
              '0 8px 22px rgba(28, 16, 68, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.32)',
          }}
        >
          {/* 4 Glossy Rounded Instrument Selector Tabs */}
          <div
            className="grid grid-cols-4 gap-1 xl:flex xl:items-center xl:gap-1.5"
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
                  className={`flex items-center justify-center gap-1 py-1 px-2 xl:px-3 rounded-full text-[11px] font-black transition-all duration-200 min-w-0 cursor-pointer ${
                    isActive
                      ? 'text-white scale-[1.02]'
                      : 'text-white/85 hover:text-white hover:bg-white/15'
                  }`}
                  style={
                    isActive
                      ? {
                          background: 'linear-gradient(135deg, #F4607B 0%, #F99E85 100%)',
                          boxShadow:
                            '0 3px 10px rgba(244, 96, 123, 0.48), inset 0 1.5px 0 rgba(255, 255, 255, 0.55)',
                          border: '1.5px solid rgba(255, 255, 255, 0.65)',
                        }
                      : {
                          background: 'rgba(255, 255, 255, 0.14)',
                          border: '1px solid rgba(255, 255, 255, 0.22)',
                        }
                  }
                >
                  <span className="text-xs leading-none shrink-0" aria-hidden="true">
                    {world.icon}
                  </span>
                  <span className="truncate">{world.label}</span>
                </button>
              );
            })}
          </div>

          {/* Compact Act I / II / III Switcher Pills + Progress Pill (X/24 · ★ Y) */}
          <div className="flex items-center justify-between xl:justify-end gap-1.5 sm:gap-2 min-w-0">
            <div
              className="flex items-center gap-0.5 p-0.5 rounded-full min-w-0"
              style={{
                background: 'rgba(34, 24, 72, 0.52)',
                border: '1px solid rgba(255, 255, 255, 0.22)',
              }}
              role="tablist"
              aria-label="Realm Acts"
            >
              {actSummaries.map((act) => {
                const isSelectedAct = act.index === activeActIndex;
                return (
                  <button
                    key={act.roman}
                    type="button"
                    role="tab"
                    aria-selected={isSelectedAct}
                    onClick={() => setActiveActIndex(act.index)}
                    className={`flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-black transition-all duration-200 cursor-pointer whitespace-nowrap ${
                      isSelectedAct
                        ? 'text-white shadow-sm'
                        : 'text-white/80 hover:text-white hover:bg-white/10'
                    }`}
                    style={
                      isSelectedAct
                        ? {
                            background: 'linear-gradient(135deg, #F4607B 0%, #F99E85 100%)',
                            border: '1px solid rgba(255, 255, 255, 0.55)',
                          }
                        : undefined
                    }
                    title={`${act.roman}: Lessons ${act.rangeLabel} (${act.completed}/${act.total} completed)`}
                  >
                    <span>{act.roman}</span>
                    <span
                      className={`text-[9px] font-mono px-1 py-0.5 rounded-full leading-none ${
                        isSelectedAct
                          ? 'bg-white/25 text-white'
                          : act.completed === act.total && act.total > 0
                          ? 'bg-[#78C681]/30 text-[#78C681]'
                          : 'bg-white/10 text-[#F6D781]'
                      }`}
                    >
                      {act.completed}/{act.total}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Progress Pill (X/24 · ★ Y) */}
            <div
              className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-mono font-extrabold text-white shrink-0"
              style={{
                background: 'rgba(34, 24, 72, 0.58)',
                border: '1.5px solid rgba(255, 255, 255, 0.26)',
              }}
              aria-label={`${instrumentStats.completedCount} of ${instrumentStats.totalCount} lessons completed, ${instrumentStats.totalStars} stars earned`}
            >
              <span className="text-[#78C681]">
                {instrumentStats.completedCount}/{instrumentStats.totalCount}
              </span>
              <span className="text-white/35">·</span>
              <span className="flex items-center gap-0.5 text-[#F6D781]">
                <Star className="w-3 h-3 fill-[#F6D781] text-[#F6D781]" />
                {instrumentStats.totalStars}
              </span>
            </div>
          </div>
        </header>

        {/* Main Responsive Layout: Full 9:16 Uncropped Portrait Stage (+ Wide Desktop Companion Panel) */}
        <div className="relative z-10 flex flex-col xl:flex-row items-center xl:items-start justify-center gap-4 xl:gap-5">
          {/* ═════════════════════════════════════════════════════════════
              PORTRAIT 9:16 INTERACTIVE ADVENTURE MAP STAGE (100% UNCROPPED)
             ═════════════════════════════════════════════════════════════ */}
          <div
            ref={viewportRef}
            onMouseDown={handleMouseDown}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={handleTouchEnd}
            className={`vibex-world-viewport relative mx-auto xl:mx-0 xl:shrink-0 rounded-[26px] overflow-hidden shadow-[0_20px_50px_rgba(24,14,60,0.56)] border-2 border-white/30 bg-[#3B2E78] ${
              isDraggingOrPinching
                ? 'cursor-grabbing'
                : isZoomed
                ? 'cursor-grab'
                : 'cursor-default'
            }`}
            style={{ touchAction: 'none' }}
            data-adventure-viewport={pixiWorldKey}
          >
            {/* ── TRANSFORMABLE 9:16 PAINTED WORLD STAGE (exact 100% × 100% at scale=1.0) ── */}
            <div
              className={`absolute inset-0 w-full h-full will-change-transform ${
                isDraggingOrPinching ? '' : 'transition-transform duration-300 ease-out'
              }`}
              style={{
                transformOrigin: '0 0',
                transform: `translate3d(${camera.tx}px, ${camera.ty}px, 0) scale(${camera.scale})`,
              }}
            >
              {/* 1. Bespoke 3D-Illustrated 9:16 Painted World Artwork */}
              <img
                src={activeWorld.mapImage}
                alt={`${activeWorld.worldName} illustrated adventure world`}
                draggable={false}
                className="block w-full h-full object-fill select-none pointer-events-none"
              />

              {/* 2. Ultra-Subtle Golden Stardust Progress Shimmer along Unlocked Cobblestone Segment */}
              {unlockedTrailD && (
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 w-full h-full z-[6]"
                  aria-hidden="true"
                >
                  <path
                    d={unlockedTrailD}
                    fill="none"
                    stroke="#F6D781"
                    strokeWidth="3.5"
                    strokeDasharray="6 9"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                    opacity="0.58"
                  />
                </svg>
              )}

              {/* 3. PixiJS Transparent Atmospheric FX Overlay (Waterfall Sparkles, Fireflies, Notes, Tap Ripples) */}
              <PixiAdventureCanvas
                world={pixiWorldKey}
                interactionTargetRef={viewportRef}
                className="z-[10]"
              />

              {/* 4. 8 Raised 3D Sculpted Lesson Platforms for the Active Realm Act */}
              <div key={`${pixiWorldKey}-act-${activeActIndex}`} className="absolute inset-0 z-[15] vibex-act-fade">
                {actPositionedNodes.map(({ node, x, y }) => {
                  const isCurrent = node.lessonNumber === currentActiveLessonNum;
                  return (
                    <div
                      key={node.lesson.id}
                      className="absolute"
                      style={{
                        left: `${x}%`,
                        top: `${y}%`,
                        transform: 'translate(-50%, -50%)',
                        zIndex: isCurrent ? 25 : 15,
                      }}
                    >
                      <SculptedLessonPlatform
                        node={node}
                        world={activeWorld}
                        coordX={x}
                        coordY={y}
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

            {/* ── TINY DAINTY FLOATING SKY RIBBON BADGE (upper-left open sky, 0% spire overlap) ── */}
            <div
              data-map-hud="true"
              className="pointer-events-none absolute top-2.5 left-2.5 z-20 flex items-center gap-1.5 py-1 px-2.5 sm:px-3 rounded-full text-white shadow-md"
              style={{
                background: activeWorld.ribbonGradient,
                border: '1.5px solid rgba(255, 255, 255, 0.58)',
                boxShadow:
                  '0 4px 12px rgba(45, 24, 92, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.45)',
              }}
            >
              <Crown className="w-3 h-3 fill-[#F6D781] text-[#F6D781] shrink-0" />
              <span className="text-[11px] sm:text-xs font-black tracking-tight whitespace-nowrap drop-shadow-sm">
                {activeWorld.worldName}
              </span>
            </div>

            {/* ── FLOATING STATUS / LOCKED TOAST ── */}
            {statusToast && (
              <div
                data-map-hud="true"
                role="status"
                className="pointer-events-none absolute top-11 left-1/2 -translate-x-1/2 z-30 px-3.5 py-1.5 rounded-full flex items-center gap-2 shadow-xl max-w-[90%] animate-in fade-in zoom-in-95 duration-200"
                style={{
                  background: 'rgba(45, 38, 84, 0.92)',
                  backdropFilter: 'blur(12px)',
                  border: '1.5px solid rgba(246, 215, 129, 0.65)',
                  color: '#FFFFFF',
                }}
              >
                <Sparkles className="w-3.5 h-3.5 text-[#F6D781] shrink-0" />
                <span className="text-[11px] font-extrabold truncate">{statusToast}</span>
              </div>
            )}

            {/* ── BOTTOM-RIGHT: SLEEK COMPACT CAMERA CONTROLS (+ / - / Reset to 1.0x Full Vista) ── */}
            <div
              data-map-hud="true"
              className="absolute bottom-2.5 right-2.5 z-30 flex flex-col gap-0.5 p-1 rounded-full shadow-lg"
              style={{
                background: 'rgba(45, 38, 84, 0.72)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                border: '1.5px solid rgba(255, 255, 255, 0.26)',
              }}
              aria-label="Map camera controls"
            >
              <button
                type="button"
                onClick={() => handleStepZoom(0.3)}
                disabled={camera.scale >= MAX_SCALE - 0.02}
                className="w-7 h-7 rounded-full flex items-center justify-center text-white transition-all hover:bg-white/20 active:scale-90 disabled:opacity-35 cursor-pointer"
                aria-label="Zoom in"
                title="Zoom in"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => handleStepZoom(-0.3)}
                disabled={camera.scale <= MIN_SCALE + 0.02}
                className="w-7 h-7 rounded-full flex items-center justify-center text-white transition-all hover:bg-white/20 active:scale-90 disabled:opacity-35 cursor-pointer"
                aria-label="Zoom out"
                title="Zoom out"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={handleResetCamera}
                className="w-7 h-7 rounded-full flex items-center justify-center text-white transition-transform hover:scale-105 active:scale-90 cursor-pointer"
                style={
                  isZoomed
                    ? {
                        background: 'linear-gradient(135deg, #F4607B 0%, #F99E85 100%)',
                        boxShadow: '0 3px 8px rgba(244, 96, 123, 0.5)',
                        border: '1px solid rgba(255, 255, 255, 0.6)',
                      }
                    : {
                        background: 'rgba(255, 255, 255, 0.14)',
                        border: '1px solid rgba(255, 255, 255, 0.28)',
                      }
                }
                aria-label="Reset zoom to full world view"
                title="Reset to full view"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* ═════════════════════════════════════════════════════════════
              WIDE DESKTOP COMPANION CHAPTER PANEL (xl:flex)
              Eliminates empty side voids on wide desktop screens while
              keeping the 9:16 world painting pristine & undistorted.
             ═════════════════════════════════════════════════════════════ */}
          <aside
            className="vibex-world-aside hidden xl:flex xl:flex-1 flex-col gap-3.5 rounded-[26px] p-4 min-w-0"
            style={{
              background: 'rgba(45, 36, 94, 0.58)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: '1.5px solid rgba(255, 255, 255, 0.24)',
              boxShadow: '0 18px 42px rgba(24, 14, 60, 0.38)',
            }}
            aria-label={`${activeWorld.worldName} Chapter Overview`}
          >
            {/* World Header + Mentor Portrait */}
            <div className="flex items-center gap-3.5">
              <div className="w-14 h-14 rounded-full overflow-hidden border-[2.5px] border-white shadow-lg bg-[#FFF9FD] shrink-0 flex items-center justify-center">
                <OfficialMentorSprite
                  mentor={activeWorld.mentorId}
                  variant="portrait"
                  size={56}
                  shape="circle"
                  alt={`${activeWorld.mentorName} — ${activeWorld.worldName} Mentor`}
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <Crown className="w-4 h-4 fill-[#F6D781] text-[#F6D781]" />
                  <h2 className="text-xl font-black tracking-tight text-white truncate">
                    {activeWorld.worldName}
                  </h2>
                </div>
                <p className="text-xs font-semibold text-white/78 truncate mt-0.5">
                  {activeWorld.tagline}
                </p>
              </div>
            </div>

            {/* Overall Realm Progress Bar */}
            <div
              className="rounded-2xl p-3.5 flex flex-col gap-2"
              style={{
                background: 'rgba(255, 255, 255, 0.12)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
              }}
            >
              <div className="flex items-center justify-between text-xs font-extrabold text-white">
                <span>Realm Mastery</span>
                <span className="font-mono text-[#F6D781]">
                  {instrumentStats.completedCount}/{instrumentStats.totalCount} · {progressPct}%
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-[#24184E]/60 overflow-hidden p-0.5">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${Math.max(4, progressPct)}%`,
                    background: 'linear-gradient(90deg, #78C681 0%, #F6D781 60%, #F99E85 100%)',
                  }}
                />
              </div>
              <div className="flex items-center justify-between text-[11px] font-bold text-white/80">
                <span className="flex items-center gap-1 text-[#F6D781]">
                  <Star className="w-3.5 h-3.5 fill-[#F6D781]" />
                  {instrumentStats.totalStars} / {instrumentStats.totalCount * 3} Stars
                </span>
                <span>
                  {activeWorld.mentorName} guiding Lesson {currentActiveLessonNum}
                </span>
              </div>
            </div>

            {/* 3-Act Chapter Cards */}
            <div className="grid grid-cols-3 gap-2">
              {actSummaries.map((act) => {
                const isSelectedAct = act.index === activeActIndex;
                return (
                  <button
                    key={act.roman}
                    type="button"
                    onClick={() => setActiveActIndex(act.index)}
                    className={`rounded-2xl p-2.5 text-left transition-all cursor-pointer ${
                      isSelectedAct ? 'scale-[1.02]' : 'hover:bg-white/14'
                    }`}
                    style={
                      isSelectedAct
                        ? {
                            background: 'linear-gradient(135deg, #F4607B 0%, #F99E85 100%)',
                            border: '1.5px solid rgba(255, 255, 255, 0.6)',
                            boxShadow: '0 6px 18px rgba(244, 96, 123, 0.42)',
                          }
                        : {
                            background: 'rgba(255, 255, 255, 0.1)',
                            border: '1px solid rgba(255, 255, 255, 0.18)',
                          }
                    }
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-white">{act.roman}</span>
                      <span className="text-[10px] font-mono font-bold text-white/90">
                        {act.completed}/{act.total}
                      </span>
                    </div>
                    <div className="text-[11px] font-bold text-white/90 truncate mt-0.5">
                      {act.title}
                    </div>
                    <div className="text-[10px] font-mono text-white/75 mt-0.5">
                      Lessons {act.rangeLabel}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Act 8-Lesson Roadmap List */}
            <div className="flex items-center justify-between pt-1">
              <h3 className="text-xs font-black uppercase tracking-wider text-white/85">
                {activeActSummary.roman} · {activeActSummary.title}
              </h3>
              <span className="text-[11px] font-mono font-bold text-[#F6D781]">
                Lessons {activeActSummary.rangeLabel}
              </span>
            </div>

            <div className="flex-1 overflow-y-auto pr-1 flex flex-col gap-2">
              {activeActSummary.nodes.map((node) => {
                const isLocked = node.status === 'locked';
                const isCurrent = node.lessonNumber === currentActiveLessonNum;
                const isCompleted = node.status === 'completed';

                return (
                  <button
                    key={node.lesson.id}
                    type="button"
                    onClick={() => handleNodeTap(node)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-2xl text-left transition-all cursor-pointer ${
                      isLocked
                        ? 'opacity-70 hover:opacity-85'
                        : 'hover:translate-x-0.5'
                    }`}
                    style={{
                      background: isCurrent
                        ? 'linear-gradient(135deg, rgba(244,96,123,0.34), rgba(249,158,133,0.22))'
                        : 'rgba(255, 255, 255, 0.1)',
                      border: isCurrent
                        ? '1.5px solid rgba(246, 215, 129, 0.65)'
                        : '1px solid rgba(255, 255, 255, 0.16)',
                    }}
                  >
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 text-sm font-black"
                      style={
                        isCompleted
                          ? {
                              background: 'linear-gradient(135deg, #F6D781, #F99E85)',
                              color: '#2D2654',
                            }
                          : node.status === 'in_progress'
                          ? {
                              background: 'linear-gradient(135deg, #5A9AD6, #594EAD)',
                              color: '#FFFFFF',
                            }
                          : !isLocked
                          ? {
                              background: 'linear-gradient(135deg, #F4607B, #F99E85)',
                              color: '#FFFFFF',
                            }
                          : {
                              background: 'rgba(169, 155, 214, 0.35)',
                              color: '#FFFFFF',
                            }
                      }
                    >
                      {isLocked ? <Lock className="w-4 h-4" /> : node.lessonNumber}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-black text-white truncate">
                        {node.lesson.title}
                      </div>
                      <div className="text-[11px] font-medium text-white/70 truncate">
                        {node.lesson.concept} · {node.lesson.durationMinutes} min
                      </div>
                    </div>

                    {isCompleted ? (
                      <div className="flex items-center gap-0.5 shrink-0">
                        {[1, 2, 3].map((s) => (
                          <Star
                            key={s}
                            className={`w-3.5 h-3.5 ${
                              s <= node.stars
                                ? 'fill-[#F6D781] text-[#F6D781]'
                                : 'text-white/25'
                            }`}
                          />
                        ))}
                      </div>
                    ) : isCurrent ? (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-black text-white bg-[#F4607B] shrink-0">
                        Play
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>
          </aside>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════
          CLAYMORPHIC LESSON PREVIEW BOTTOM-SHEET / MODAL
         ═══════════════════════════════════════════════════════════════ */}
      {previewNode && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-2.5 sm:p-4 animate-in fade-in duration-200"
          style={{
            background: 'rgba(34, 24, 72, 0.62)',
            backdropFilter: 'blur(8px)',
          }}
          onClick={() => setPreviewNode(null)}
        >
          <div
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

            {/* Header: Sculpted Lesson Medallion + Real Title & Badges */}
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
                    Lesson {previewNode.lessonNumber} · {activeActSummary.roman}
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
                  {activeWorld.mentorName} · {activeWorld.label} Mentor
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
