/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { InstrumentType } from '../../types/vibex';
import { useInstrument } from '../../contexts/InstrumentContext';
import { VibexMentorAvatar } from '../common/VibexMentorAvatar';
import { InstrumentSwitcherModal } from '../theme/InstrumentSwitcherModal';
import { UnifiedKingdomProgressService } from '../../services/unifiedKingdomProgressService';
import {
  resolveMapLessonNodes,
  ResolvedMapLessonNode,
} from '../../services/mapLessonResolver';
import {
  VibexUnityWorldBridge,
  WorldCameraState,
  WORLD_CAMERA_BOUNDS,
  getEmptyWorldByInstrument,
  LandmarkEffectType,
  WorldRuntimeMode,
  UnityInstanceLike,
} from '../../services/unityWorldBridge';
import { EmptyPianoKingdomWorld } from './environments/EmptyPianoKingdomWorld';
import { EmptyGuitarGroveWorld } from './environments/EmptyGuitarGroveWorld';
import { EmptyViolinValleyWorld } from './environments/EmptyViolinValleyWorld';
import { EmptyBansuriBayWorld } from './environments/EmptyBansuriBayWorld';
import { MapLessonNodesOverlay } from './MapLessonNodesOverlay';
import { MapLessonExperienceView } from './MapLessonExperienceView';
import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Repeat,
  Sparkles,
  PauseCircle,
  PlayCircle,
  Hand,
  Star,
  Lock,
  Play,
  BookOpen,
  Clock,
  X,
  Zap,
  CheckCircle2,
} from 'lucide-react';

interface VibexUnityWorldExplorerProps {
  activeInstrument: InstrumentType;
  onNavigateToPractice?: () => void;
}

const UNITY_BUILD_BASE = '/unity-worlds/Build';

/**
 * Primary Structured Learning Map Destination.
 * Combines the four 6-colour illustrated musical worlds (Piano Kingdom, Guitar Grove,
 * Violin Valley, Bansuri Bay) with authoritative real curriculum lesson nodes,
 * saved progress states, Unity WebGL bridge, and in-map lesson playback.
 */
export const VibexUnityWorldExplorer: React.FC<VibexUnityWorldExplorerProps> = ({
  activeInstrument,
  onNavigateToPractice,
}) => {
  const { theme } = useInstrument();
  const bridge = useRef(VibexUnityWorldBridge.getInstance());
  const progressService = useRef(UnifiedKingdomProgressService.getInstance());
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const unityCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const unityInstanceRef = useRef<UnityInstanceLike | null>(null);

  const worldSpec = getEmptyWorldByInstrument(activeInstrument);

  const [runtimeMode, setRuntimeMode] = useState<WorldRuntimeMode>('interactive_25d_engine');
  const [unityLoadProgress, setUnityLoadProgress] = useState<number>(0);
  const [isSwitcherOpen, setIsSwitcherOpen] = useState(false);
  const [progressTick, setProgressTick] = useState(0);

  // Selected preview node vs open full-screen lesson inside Map
  const [previewNode, setPreviewNode] = useState<ResolvedMapLessonNode | null>(null);
  const [activeLessonNode, setActiveLessonNode] = useState<ResolvedMapLessonNode | null>(null);

  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });

  // Authoritative 24 real curriculum nodes for the active instrument
  const lessonNodes = useMemo(
    () => resolveMapLessonNodes(activeInstrument, progressService.current),
    [activeInstrument, progressTick]
  );

  const instrumentStats = useMemo(
    () => progressService.current.getInstrumentStats(activeInstrument),
    [activeInstrument, progressTick]
  );

  // Computes tight visual pan bounds so the illustrated 900x1600 world ALWAYS fills the viewport edge-to-edge
  const clampCameraToRenderedWorld = useCallback(
    (next: WorldCameraState): WorldCameraState => {
      const viewportW = viewportRef.current?.clientWidth || 420;
      const viewportH = viewportRef.current?.clientHeight || 420;
      const baseWidth = Math.min(viewportW, 680);
      const baseHeight = (baseWidth * worldSpec.worldHeight) / worldSpec.worldWidth;

      const zoom = Math.max(
        WORLD_CAMERA_BOUNDS.MIN_ZOOM,
        Math.min(WORLD_CAMERA_BOUNDS.MAX_ZOOM, next.zoom)
      );
      const scaledW = baseWidth * zoom;
      const scaledH = baseHeight * zoom;

      const maxX = Math.max(0, (scaledW - viewportW) * 0.5);
      const minY = Math.min(0, viewportH - scaledH);

      return {
        x: Math.max(-maxX, Math.min(maxX, next.x)),
        y: Math.max(minY, Math.min(0, next.y)),
        zoom,
      };
    },
    [worldSpec.worldHeight, worldSpec.worldWidth]
  );

  // Initial camera focuses smoothly near the active lesson while staying tightly inside world bounds
  const computeInitialCamera = useCallback((): WorldCameraState => {
    const activeLessonNum = progressService.current.getCurrentLessonNumber(activeInstrument);
    const activeNode =
      lessonNodes.find((n) => n.lessonNumber === activeLessonNum) || lessonNodes[0];
    const viewportH = viewportRef.current?.clientHeight || 420;
    const viewportW = viewportRef.current?.clientWidth || 420;
    const scaleFactor = Math.min(viewportW, 680) / worldSpec.worldWidth;
    const renderedNodeY = activeNode ? activeNode.y * scaleFactor : 750;
    const desiredY = Math.round(viewportH * 0.55 - renderedNodeY);
    return clampCameraToRenderedWorld({
      x: 0,
      y: desiredY,
      zoom: WORLD_CAMERA_BOUNDS.DEFAULT_ZOOM,
    });
  }, [activeInstrument, clampCameraToRenderedWorld, lessonNodes, worldSpec.worldWidth]);

  const [camera, setCamera] = useState<WorldCameraState>({
    x: 0,
    y: -180,
    zoom: WORLD_CAMERA_BOUNDS.DEFAULT_ZOOM,
  });

  // Drag / Pinch gesture refs
  const isPointerDragging = useRef(false);
  const lastPointer = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const pinchDistance = useRef<number | null>(null);

  // Decorative landmark animation reaction state
  const [activeEffectLandmarkId, setActiveEffectLandmarkId] = useState<string | null>(null);
  const [statusToast, setStatusToast] = useState<string | null>(null);
  const effectTimeoutRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setStatusToast(message);
    if (effectTimeoutRef.current) {
      window.clearTimeout(effectTimeoutRef.current);
    }
    effectTimeoutRef.current = window.setTimeout(() => {
      setActiveEffectLandmarkId(null);
      setStatusToast(null);
    }, 2600);
  }, []);

  // Detect Unity WebGL build availability once on mount
  useEffect(() => {
    let active = true;
    void bridge.current.detectBestRuntime().then((mode) => {
      if (active) setRuntimeMode(mode);
    });
    return () => {
      active = false;
    };
  }, []);

  // Sync authoritative lesson-node metadata to Unity WebGL whenever world or progress updates
  useEffect(() => {
    bridge.current.syncLessonNodes(
      lessonNodes.map((n) => ({
        id: n.lesson.id,
        lessonNumber: n.lessonNumber,
        title: n.lesson.title,
        status: n.status,
        stars: n.stars,
        isBoss: n.isBoss,
        x: n.x,
        y: n.y,
      }))
    );
  }, [lessonNodes]);

  // Mount & cleanly dispose actual Unity WebGL instance when exported binary is available
  useEffect(() => {
    if (runtimeMode !== 'unity_webgl' || !unityCanvasRef.current) return;

    let cancelled = false;
    const scriptId = 'vibex-unity-webgl-loader-script';

    const bootUnity = async () => {
      try {
        if (!window.createUnityInstance) {
          await new Promise<void>((resolve, reject) => {
            const existing = document.getElementById(scriptId) as HTMLScriptElement | null;
            if (existing) {
              resolve();
              return;
            }
            const script = document.createElement('script');
            script.id = scriptId;
            script.src = `${UNITY_BUILD_BASE}/vibex-worlds.loader.js`;
            script.async = true;
            script.onload = () => resolve();
            script.onerror = () => reject(new Error('Unity loader failed to load'));
            document.body.appendChild(script);
          });
        }

        if (cancelled || !window.createUnityInstance || !unityCanvasRef.current) return;

        window.vibexUnityCallbacks = {
          onLandmarkInteracted: (landmarkId: string, effectType: string) => {
            const matched = worldSpec.landmarks.find((l) => l.id === landmarkId);
            setActiveEffectLandmarkId(landmarkId);
            showToast(matched ? matched.name : landmarkId);
            bridge.current.playDecorativeLandmarkSound(effectType as LandmarkEffectType);
          },
          onCameraChanged: (nextCam: WorldCameraState) => setCamera(nextCam),
          onLessonNodeSelected: (lessonId: string) => {
            const matched = lessonNodes.find((n) => n.lesson.id === lessonId);
            if (matched) setPreviewNode(matched);
          },
        };

        const instance = await window.createUnityInstance(
          unityCanvasRef.current,
          {
            dataUrl: `${UNITY_BUILD_BASE}/vibex-worlds.data`,
            frameworkUrl: `${UNITY_BUILD_BASE}/vibex-worlds.framework.js`,
            codeUrl: `${UNITY_BUILD_BASE}/vibex-worlds.wasm`,
            companyName: 'VIBEX',
            productName: 'vibex-worlds',
            productVersion: '2.0',
          },
          (progress: number) => {
            if (!cancelled) setUnityLoadProgress(Math.round(progress * 100));
          }
        );

        if (cancelled) {
          if (instance.Quit) await instance.Quit();
          return;
        }

        unityInstanceRef.current = instance;
        bridge.current.attachUnityInstance(instance);
        bridge.current.loadWorld(activeInstrument);
        bridge.current.sendReducedMotion(reducedMotion);
      } catch {
        if (!cancelled) setRuntimeMode('interactive_25d_engine');
      }
    };

    void bootUnity();

    return () => {
      cancelled = true;
      const inst = unityInstanceRef.current;
      unityInstanceRef.current = null;
      bridge.current.attachUnityInstance(null);
      if (inst && typeof inst.Quit === 'function') {
        void inst.Quit();
      }
    };
  }, [runtimeMode]);

  // Single-world residency: load ONLY active instrument world & center on active lesson node
  useEffect(() => {
    bridge.current.loadWorld(activeInstrument);
    setActiveEffectLandmarkId(null);
    setPreviewNode(null);
    setActiveLessonNode(null);
    setCamera(computeInitialCamera());

    return () => {
      if (effectTimeoutRef.current) window.clearTimeout(effectTimeoutRef.current);
      bridge.current.unloadActiveWorld();
    };
  }, [activeInstrument]);

  useEffect(() => {
    bridge.current.sendReducedMotion(reducedMotion);
  }, [reducedMotion]);

  // Re-clamp camera cleanly on viewport resize (desktop <-> tablet <-> mobile)
  useEffect(() => {
    const onResize = () => setCamera((prev) => clampCameraToRenderedWorld(prev));
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [clampCameraToRenderedWorld]);

  const updateCameraSafe = useCallback(
    (updater: (prev: WorldCameraState) => WorldCameraState) => {
      setCamera((prev) => clampCameraToRenderedWorld(updater(prev)));
    },
    [clampCameraToRenderedWorld]
  );

  // Camera Controls
  const handleZoomIn = () => {
    bridge.current.sendCameraCommand('ZoomIn');
    updateCameraSafe((c) => ({ ...c, zoom: c.zoom + 0.25 }));
  };

  const handleZoomOut = () => {
    bridge.current.sendCameraCommand('ZoomOut');
    updateCameraSafe((c) => ({ ...c, zoom: c.zoom - 0.25 }));
  };

  const handleResetCamera = () => {
    bridge.current.sendCameraCommand('ResetCamera');
    setCamera(computeInitialCamera());
  };

  // Mouse Pan & Wheel Zoom
  const handleMouseDown = (e: React.MouseEvent) => {
    isPointerDragging.current = true;
    lastPointer.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isPointerDragging.current) return;
    const dx = e.clientX - lastPointer.current.x;
    const dy = e.clientY - lastPointer.current.y;
    lastPointer.current = { x: e.clientX, y: e.clientY };
    updateCameraSafe((c) => ({ ...c, x: c.x + dx, y: c.y + dy }));
  };

  const handleMouseUp = () => {
    isPointerDragging.current = false;
  };

  const handleWheel = (e: React.WheelEvent) => {
    const delta = e.deltaY < 0 ? 0.14 : -0.14;
    updateCameraSafe((c) => ({ ...c, zoom: c.zoom + delta }));
  };

  // Touch Pan & Pinch Zoom
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      isPointerDragging.current = true;
      lastPointer.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      pinchDistance.current = null;
    } else if (e.touches.length === 2) {
      isPointerDragging.current = false;
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      pinchDistance.current = Math.hypot(dx, dy);
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 1 && isPointerDragging.current) {
      const dx = e.touches[0].clientX - lastPointer.current.x;
      const dy = e.touches[0].clientY - lastPointer.current.y;
      lastPointer.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      updateCameraSafe((c) => ({ ...c, x: c.x + dx, y: c.y + dy }));
    } else if (e.touches.length === 2 && pinchDistance.current !== null) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const nextDist = Math.hypot(dx, dy);
      const scaleDelta = (nextDist - pinchDistance.current) * 0.004;
      pinchDistance.current = nextDist;
      updateCameraSafe((c) => ({ ...c, zoom: c.zoom + scaleDelta }));
    }
  };

  const handleTouchEnd = () => {
    isPointerDragging.current = false;
    pinchDistance.current = null;
  };

  // Decorative Landmark Resonance Handler
  const handleTapLandmark = useCallback(
    (landmarkId: string, name: string, effectType: LandmarkEffectType) => {
      setActiveEffectLandmarkId(landmarkId);
      showToast(name);
      bridge.current.playDecorativeLandmarkSound(effectType);
    },
    [showToast]
  );

  // Start / Resume / Revisit an unlocked lesson directly inside Map
  const handleOpenLesson = (node: ResolvedMapLessonNode) => {
    if (node.status === 'locked') return;
    progressService.current.markLessonStarted(activeInstrument, node.lesson.id);
    bridge.current.updateNodeProgress(
      node.lesson.id,
      node.status === 'completed' ? 'completed' : 'in_progress',
      node.stars
    );
    setProgressTick((t) => t + 1);
    setPreviewNode(null);
    setActiveLessonNode(node);
  };

  // Save real completion + stars, unlock next node, and return cleanly to the Map
  const handleCompleteLesson = (lessonId: string, accuracyScore: number) => {
    const result = progressService.current.recordLessonCompletion(
      activeInstrument,
      lessonId,
      accuracyScore,
      activeLessonNode?.lesson.xpReward || 50
    );
    bridge.current.updateNodeProgress(lessonId, 'completed', result.stars);
    setActiveLessonNode(null);
    setProgressTick((t) => t + 1);
    showToast(
      `Lesson Completed! +${result.stars} ★${
        result.unlockedNextLessonId ? ' · Next Lesson Unlocked!' : ''
      }`
    );
  };

  // If learner opened a lesson from a map node, render the full-screen Map Lesson Experience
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

  // Render ONLY the active instrument's adventure map + its authoritative 24 curriculum nodes
  const renderActiveAdventureWorld = () => {
    const worldProps = {
      activeEffectLandmarkId,
      reducedMotion,
      onTapLandmark: handleTapLandmark,
    };

    const nodesLayer = (
      <MapLessonNodesOverlay
        nodes={lessonNodes}
        selectedLessonId={previewNode?.lesson.id || null}
        reducedMotion={reducedMotion}
        onSelectNode={(node) => setPreviewNode(node)}
      />
    );

    switch (activeInstrument) {
      case 'guitar':
        return (
          <EmptyGuitarGroveWorld key="guitar_grove" {...worldProps}>
            {nodesLayer}
          </EmptyGuitarGroveWorld>
        );
      case 'violin':
        return (
          <EmptyViolinValleyWorld key="violin_valley" {...worldProps}>
            {nodesLayer}
          </EmptyViolinValleyWorld>
        );
      case 'bansuri':
        return (
          <EmptyBansuriBayWorld key="bansuri_bay" {...worldProps}>
            {nodesLayer}
          </EmptyBansuriBayWorld>
        );
      case 'keyboard':
      default:
        return (
          <EmptyPianoKingdomWorld key="piano_kingdom" {...worldProps}>
            {nodesLayer}
          </EmptyPianoKingdomWorld>
        );
    }
  };

  const isUnityActive = runtimeMode === 'unity_webgl';

  return (
    <section
      className="relative w-full max-w-4xl mx-auto flex flex-col gap-3 pb-24 safe-area-bottom select-none animate-in fade-in duration-300"
      aria-label={`${worldSpec.displayName} Learning Adventure Map`}
    >
      {/* Top World Bar: Active World, Mentor, Real Saved Progress & Active Renderer Transparency */}
      <div
        className="clay-card px-4 py-3 rounded-3xl border flex items-center justify-between gap-3"
        style={{
          backgroundColor: theme.palette.bgCard,
          borderColor: theme.palette.borderSubtle,
        }}
      >
        <div className="flex items-center gap-3 min-w-0">
          <span
            className="clay-pill text-2xl p-2 rounded-2xl border shrink-0"
            style={{
              backgroundColor: theme.palette.bgSurface,
              borderColor: theme.palette.borderSubtle,
            }}
          >
            {theme.icon}
          </span>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h1
                className="text-base sm:text-lg font-black tracking-tight truncate"
                style={{ color: theme.palette.textPrimary }}
              >
                {worldSpec.displayName}
              </h1>
              {/* Explicit Active Renderer Identifier */}
              <span
                className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase tracking-wider flex items-center gap-1"
                style={{
                  backgroundColor: isUnityActive
                    ? 'rgba(120, 198, 129, 0.2)'
                    : 'rgba(90, 154, 214, 0.16)',
                  color: isUnityActive ? '#3D8C47' : '#3E7AB3',
                }}
                data-active-renderer={runtimeMode}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ backgroundColor: isUnityActive ? '#78C681' : '#5A9AD6' }}
                />
                <span>{isUnityActive ? 'Unity WebGL' : 'React 2.5D Fallback'}</span>
              </span>
            </div>

            {/* Real Saved Progress Summary */}
            <div className="flex items-center gap-2.5 mt-0.5 text-[11px] font-mono font-bold">
              <span style={{ color: '#78C681' }}>
                {instrumentStats.completedCount}/{instrumentStats.totalCount} Lessons
              </span>
              <span style={{ color: theme.palette.textMuted }}>·</span>
              <span className="flex items-center gap-1" style={{ color: '#594EAD' }}>
                <Star className="w-3 h-3 fill-current text-[#F6D781]" />
                {instrumentStats.totalStars}/{instrumentStats.totalPossibleStars}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Mentor Chip + World Switcher */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            className="hidden sm:flex items-center gap-2 px-2.5 py-1 rounded-full border clay-pill"
            style={{
              backgroundColor: theme.palette.bgSurface,
              borderColor: theme.palette.borderSubtle,
            }}
          >
            <VibexMentorAvatar size="xs" expression="happy" />
            <span
              className="text-[11px] font-black pr-1"
              style={{ color: theme.palette.textPrimary }}
            >
              {worldSpec.mentorName}
            </span>
          </div>

          <button
            onClick={() => setIsSwitcherOpen(true)}
            className="clay-btn-secondary px-3.5 py-2 rounded-2xl text-xs font-bold flex items-center gap-1.5"
            title="Switch Instrument Map"
          >
            <Repeat className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Switch World</span>
          </button>
        </div>
      </div>

      {/* Interactive Adventure Map Viewport */}
      <div
        ref={viewportRef}
        className="clay-card relative w-full rounded-3xl overflow-hidden border"
        style={{
          height: 'clamp(340px, calc(100dvh - 290px), 700px)',
          borderColor: theme.palette.borderMedium,
          backgroundColor: theme.palette.bgMain,
          touchAction: 'none',
          cursor: isPointerDragging.current ? 'grabbing' : 'grab',
        }}
        onMouseDown={isUnityActive ? undefined : handleMouseDown}
        onMouseMove={isUnityActive ? undefined : handleMouseMove}
        onMouseUp={isUnityActive ? undefined : handleMouseUp}
        onMouseLeave={isUnityActive ? undefined : handleMouseUp}
        onWheel={isUnityActive ? undefined : handleWheel}
        onTouchStart={isUnityActive ? undefined : handleTouchStart}
        onTouchMove={isUnityActive ? undefined : handleTouchMove}
        onTouchEnd={isUnityActive ? undefined : handleTouchEnd}
      >
        {isUnityActive ? (
          <div className="relative w-full h-full">
            <canvas
              ref={unityCanvasRef}
              id="vibex-unity-webgl-canvas"
              className="w-full h-full block"
            />
            {unityLoadProgress < 100 && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#FFFBF7]/90 gap-2">
                <span className="text-xs font-mono font-bold text-[#594EAD]">
                  Loading Unity WebGL World ({unityLoadProgress}%)
                </span>
              </div>
            )}
          </div>
        ) : (
          <div
            className="w-full h-full flex items-start justify-center overflow-hidden"
            style={{
              transform: `translate3d(${camera.x}px, ${camera.y}px, 0) scale(${camera.zoom})`,
              transformOrigin: 'center top',
              transition:
                isPointerDragging.current || reducedMotion
                  ? 'none'
                  : 'transform 180ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <div className="w-full max-w-[680px]">{renderActiveAdventureWorld()}</div>
          </div>
        )}

        {/* Toast Notification (Landmark Chime / Lesson Completion Unlock) */}
        {statusToast && (
          <div
            className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 z-20 px-4 py-2 rounded-full border backdrop-blur-md flex items-center gap-2 shadow-lg animate-in fade-in zoom-in-95 duration-200"
            style={{
              backgroundColor: 'rgba(255, 251, 247, 0.94)',
              borderColor: 'rgba(244, 96, 123, 0.35)',
              color: theme.palette.textPrimary,
            }}
          >
            <Sparkles className="w-4 h-4 text-[#F4607B]" />
            <span className="text-xs font-black whitespace-nowrap">{statusToast}</span>
          </div>
        )}

        {/* Subtle Bottom-Left Interaction Hint */}
        <div
          className="pointer-events-none absolute bottom-3 left-3 z-20 px-3 py-1.5 rounded-full border backdrop-blur-md flex items-center gap-1.5 text-[11px] font-bold max-w-[72%]"
          style={{
            backgroundColor: 'rgba(255, 251, 247, 0.9)',
            borderColor: theme.palette.borderSubtle,
            color: theme.palette.textSecondary,
          }}
        >
          <Hand className="w-3.5 h-3.5 text-[#5A9AD6] shrink-0" />
          <span className="truncate">Tap a lesson node · Drag & zoom map</span>
        </div>

        {/* Floating Claymorphic Camera & Motion Controls (Bottom-Right) */}
        <div className="absolute bottom-3 right-3 z-20 flex flex-col gap-1.5">
          <button
            onClick={handleZoomIn}
            className="clay-pill w-9 h-9 sm:w-10 sm:h-10 rounded-full border flex items-center justify-center transition-transform hover:scale-105 active:scale-95"
            style={{
              backgroundColor: 'rgba(255, 251, 247, 0.94)',
              borderColor: theme.palette.borderSubtle,
              color: theme.palette.textPrimary,
            }}
            aria-label="Zoom in"
            title="Zoom in"
          >
            <ZoomIn className="w-4 h-4" />
          </button>

          <button
            onClick={handleZoomOut}
            className="clay-pill w-9 h-9 sm:w-10 sm:h-10 rounded-full border flex items-center justify-center transition-transform hover:scale-105 active:scale-95"
            style={{
              backgroundColor: 'rgba(255, 251, 247, 0.94)',
              borderColor: theme.palette.borderSubtle,
              color: theme.palette.textPrimary,
            }}
            aria-label="Zoom out"
            title="Zoom out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>

          <button
            onClick={handleResetCamera}
            className="clay-pill w-9 h-9 sm:w-10 sm:h-10 rounded-full border flex items-center justify-center transition-transform hover:scale-105 active:scale-95"
            style={{
              backgroundColor: 'rgba(255, 251, 247, 0.94)',
              borderColor: theme.palette.borderSubtle,
              color: '#F4607B',
            }}
            aria-label="Center on active lesson"
            title="Center on active lesson"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            onClick={() => setReducedMotion((prev) => !prev)}
            className="clay-pill w-9 h-9 sm:w-10 sm:h-10 rounded-full border flex items-center justify-center transition-transform hover:scale-105 active:scale-95"
            style={{
              backgroundColor: reducedMotion
                ? '#594EAD'
                : 'rgba(255, 251, 247, 0.94)',
              borderColor: theme.palette.borderSubtle,
              color: reducedMotion ? '#FFFFFF' : '#5A9AD6',
            }}
            aria-label={reducedMotion ? 'Enable animations' : 'Reduce motion'}
            title={reducedMotion ? 'Enable environmental motion' : 'Reduce motion'}
          >
            {reducedMotion ? (
              <PlayCircle className="w-4 h-4" />
            ) : (
              <PauseCircle className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Claymorphic Lesson Preview Modal (Appears when tapping any curriculum node) */}
      {previewNode && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2D2654]/45 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setPreviewNode(null)}
        >
          <div
            className="clay-card relative w-full max-w-md rounded-3xl border p-6 flex flex-col gap-4 shadow-2xl animate-in zoom-in-95 duration-200"
            style={{
              backgroundColor: theme.palette.bgMain,
              borderColor: theme.palette.borderMedium,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setPreviewNode(null)}
              className="clay-pill absolute top-4 right-4 p-2 rounded-full border"
              style={{
                backgroundColor: theme.palette.bgCard,
                borderColor: theme.palette.borderSubtle,
                color: theme.palette.textPrimary,
              }}
              aria-label="Close lesson preview"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Node Header */}
            <div className="flex items-center gap-3.5 pr-8">
              <div
                className="clay-node w-12 h-12 rounded-2xl flex items-center justify-center text-lg font-black shrink-0"
                style={{
                  backgroundColor:
                    previewNode.status === 'locked'
                      ? '#DFDBEE'
                      : previewNode.status === 'completed'
                      ? '#78C681'
                      : previewNode.status === 'in_progress'
                      ? '#F99E85'
                      : previewNode.isBoss
                      ? '#594EAD'
                      : '#F4607B',
                  color: previewNode.status === 'locked' ? '#625B84' : '#FFFFFF',
                }}
              >
                {previewNode.status === 'locked' ? (
                  <Lock className="w-5 h-5" />
                ) : (
                  previewNode.lessonNumber
                )}
              </div>

              <div>
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-[10px] font-mono font-black uppercase px-2 py-0.5 rounded-full bg-[#F6F4FC] text-[#594EAD]">
                    Lesson {previewNode.lessonNumber} · {worldSpec.displayName}
                  </span>
                  {previewNode.status === 'completed' && (
                    <span className="text-[10px] font-mono font-black uppercase px-2 py-0.5 rounded-full bg-[#78C681]/25 text-[#2D2654] flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-[#78C681]" />
                      Completed
                    </span>
                  )}
                  {previewNode.status === 'in_progress' && (
                    <span className="text-[10px] font-mono font-black uppercase px-2 py-0.5 rounded-full bg-[#F99E85]/30 text-[#2D2654]">
                      In Progress
                    </span>
                  )}
                  {previewNode.isBoss && (
                    <span className="text-[10px] font-mono font-black uppercase px-2 py-0.5 rounded-full bg-[#594EAD] text-white">
                      ★ Milestone
                    </span>
                  )}
                </div>
                <h2
                  className="text-lg font-black mt-1 leading-snug"
                  style={{ color: theme.palette.textPrimary }}
                >
                  {previewNode.lesson.title}
                </h2>
              </div>
            </div>

            <p className="text-xs font-medium leading-relaxed" style={{ color: theme.palette.textMuted }}>
              {previewNode.lesson.subtitle}
            </p>

            {/* Metadata Pills */}
            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div
                className="clay-pill p-2.5 rounded-2xl border flex flex-col items-center gap-1"
                style={{ backgroundColor: theme.palette.bgCard, borderColor: theme.palette.borderSubtle }}
              >
                <Clock className="w-4 h-4 text-[#5A9AD6]" />
                <span className="font-mono text-[11px] font-bold" style={{ color: theme.palette.textPrimary }}>
                  {previewNode.lesson.durationMinutes} min
                </span>
              </div>
              <div
                className="clay-pill p-2.5 rounded-2xl border flex flex-col items-center gap-1"
                style={{ backgroundColor: theme.palette.bgCard, borderColor: theme.palette.borderSubtle }}
              >
                <Sparkles className="w-4 h-4 text-[#78C681]" />
                <span className="font-mono text-[11px] font-bold" style={{ color: theme.palette.textPrimary }}>
                  +{previewNode.lesson.xpReward} XP
                </span>
              </div>
              <div
                className="clay-pill p-2.5 rounded-2xl border flex flex-col items-center gap-1"
                style={{ backgroundColor: theme.palette.bgCard, borderColor: theme.palette.borderSubtle }}
              >
                <Star className="w-4 h-4 fill-current text-[#F6D781]" />
                <span className="font-mono text-[11px] font-bold" style={{ color: theme.palette.textPrimary }}>
                  {previewNode.stars}/3 Stars
                </span>
              </div>
            </div>

            {/* Mentor Tip */}
            <div
              className="clay-inset p-3.5 rounded-2xl flex items-start gap-3"
              style={{ backgroundColor: theme.palette.bgCard }}
            >
              <VibexMentorAvatar size="sm" expression="encouraging" />
              <div className="text-xs leading-relaxed">
                <span className="font-black block" style={{ color: theme.palette.textPrimary }}>
                  {worldSpec.mentorName} ({theme.name} Mentor)
                </span>
                <span style={{ color: theme.palette.textSecondary }}>
                  {previewNode.lesson.mentorDialogue ||
                    `Focus on ${previewNode.lesson.concept} at a relaxed tempo.`}
                </span>
              </div>
            </div>

            {/* Action Area: Strictly Locked vs Start / Resume / Revisit */}
            {previewNode.status === 'locked' ? (
              <div
                className="clay-inset p-3.5 rounded-2xl flex items-center gap-2.5 text-xs font-bold"
                style={{ backgroundColor: '#EFEBFB', color: '#594EAD' }}
                data-locked-notice="true"
              >
                <Lock className="w-4 h-4 shrink-0 text-[#594EAD]" />
                <span>
                  Complete Lesson {previewNode.lessonNumber - 1} first to unlock this lesson.
                </span>
              </div>
            ) : (
              <div className="flex items-center gap-2.5 pt-1">
                <button
                  onClick={() => handleOpenLesson(previewNode)}
                  className="clay-btn-primary flex-1 py-3.5 px-4 rounded-2xl font-black text-xs flex items-center justify-center gap-2"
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
                    onClick={() => {
                      setPreviewNode(null);
                      onNavigateToPractice();
                    }}
                    className="clay-btn-secondary py-3.5 px-4 rounded-2xl font-bold text-xs flex items-center justify-center gap-1.5"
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

      {/* Global Instrument World Switcher Modal */}
      <InstrumentSwitcherModal
        isOpen={isSwitcherOpen}
        onClose={() => setIsSwitcherOpen(false)}
      />
    </section>
  );
};
