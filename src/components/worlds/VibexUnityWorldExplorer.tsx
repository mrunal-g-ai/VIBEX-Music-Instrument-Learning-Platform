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
 * Official Mentor Sprite Companion on the Map
 * ────────────────────────────────────────────────────────────────────────── */

const MapMentorCompanion: React.FC<{
  world: WorldMeta;
  placeOnLeft: boolean;
}> = ({ world, placeOnLeft }) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div
      className={`pointer-events-none absolute top-1/2 -translate-y-1/2 flex flex-col items-center z-20 ${
        placeOnLeft ? 'right-[78px] sm:right-[88px]' : 'left-[78px] sm:left-[88px]'
      }`}
      data-map-mentor={world.mentorName.toLowerCase()}
    >
      <div
        className="px-2.5 py-1 rounded-2xl text-[10px] font-black whitespace-nowrap shadow-md mb-1"
        style={{
          background: '#FFFBF7',
          color: '#2D2654',
          border: '1.5px solid #F6D781',
        }}
      >
        {world.mentorCheer}
      </div>
      {!imgFailed ? (
        <img
          src={world.mentorChibiSprite}
          alt={`${world.mentorName} — ${world.worldName} Mentor`}
          className="w-16 h-16 sm:w-20 sm:h-20 object-contain drop-shadow-[0_6px_12px_rgba(45,38,84,0.45)] vibex-mentor-float"
          onError={() => setImgFailed(true)}
        />
      ) : (
        <div
          className="w-14 h-14 rounded-full flex items-center justify-center font-black text-white shadow-lg"
          style={{ background: world.ribbonGradient, border: '2px solid #FFF' }}
        >
          {world.mentorName[0]}
        </div>
      )}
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
  const [previewSpriteFailed, setPreviewSpriteFailed] = useState(false);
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
      const desiredTop = Math.max(0, target.yPx - container.clientHeight * 0.55);
      container.scrollTo({ top: desiredTop, behavior });
    },
    [positionedNodes, currentActiveLessonNum]
  );

  useEffect(() => {
    setPreviewNode(null);
    setActiveLessonNode(null);
    setIsWorldMenuOpen(false);
    setPreviewSpriteFailed(false);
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
    setPreviewSpriteFailed(false);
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
        className="relative w-full rounded-3xl overflow-hidden"
        style={{
          height: 'clamp(440px, calc(100dvh - 265px), 740px)',
          border: '2px solid rgba(255, 255, 255, 0.3)',
          boxShadow: '0 16px 42px rgba(45, 38, 84, 0.45)',
        }}
      >
        {/* Scrollable 4-World Landscape + Golden Stepping-Stone Path + 24 Nodes */}
        <div
          ref={scrollContainerRef}
          className="relative w-full h-full overflow-y-auto overflow-x-hidden scroll-smooth"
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
            className="pointer-events-none absolute top-3.5 left-1/2 -translate-x-1/2 z-20 px-4 py-2 rounded-full flex items-center gap-2 shadow-xl max-w-[92%] animate-in fade-in zoom-in-95 duration-200"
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
              {!previewSpriteFailed ? (
                <img
                  src={activeWorld.mentorExprSprite}
                  alt={`${activeWorld.mentorName} Mentor`}
                  className="w-14 h-14 rounded-2xl object-cover object-top shrink-0 border-2 border-white shadow-md bg-white"
                  onError={() => setPreviewSpriteFailed(true)}
                />
              ) : (
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center font-black text-white shrink-0 border-2 border-white shadow-md"
                  style={{ background: activeWorld.ribbonGradient }}
                >
                  {activeWorld.mentorName[0]}
                </div>
              )}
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
