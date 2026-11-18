/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { InstrumentType } from '../../types/vibex';
import { useInstrument } from '../../contexts/InstrumentContext';
import { VibexMentorAvatar } from '../common/VibexMentorAvatar';
import { InstrumentSwitcherModal } from '../theme/InstrumentSwitcherModal';
import {
  VibexUnityWorldBridge,
  WorldCameraState,
  WORLD_CAMERA_BOUNDS,
  clampCameraState,
  getEmptyWorldByInstrument,
  LandmarkEffectType,
  WorldRuntimeMode,
  UnityInstanceLike,
} from '../../services/unityWorldBridge';
import { EmptyPianoKingdomWorld } from './environments/EmptyPianoKingdomWorld';
import { EmptyGuitarGroveWorld } from './environments/EmptyGuitarGroveWorld';
import { EmptyViolinValleyWorld } from './environments/EmptyViolinValleyWorld';
import { EmptyBansuriBayWorld } from './environments/EmptyBansuriBayWorld';
import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Repeat,
  Sparkles,
  PauseCircle,
  PlayCircle,
  Hand,
} from 'lucide-react';

interface VibexUnityWorldExplorerProps {
  activeInstrument: InstrumentType;
}

const UNITY_BUILD_BASE = '/unity-worlds/Build';

/**
 * Dedicated Empty Magical Adventure World Module.
 * Automatically mounts the compiled Unity WebGL engine when exported to
 * /unity-worlds/Build/vibex-worlds.loader.js, and gracefully falls back to the
 * interactive React 2.5D SVG/CSS renderer when Unity WebGL is not yet built or
 * unavailable. Always clearly identifies which renderer is active.
 *
 * STRICTLY EMPTY: Zero lesson numbers, zero nodes, zero stars, zero XP, zero educational cards.
 */
export const VibexUnityWorldExplorer: React.FC<VibexUnityWorldExplorerProps> = ({
  activeInstrument,
}) => {
  const { theme } = useInstrument();
  const bridge = useRef(VibexUnityWorldBridge.getInstance());
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const unityCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const unityInstanceRef = useRef<UnityInstanceLike | null>(null);

  const worldSpec = getEmptyWorldByInstrument(activeInstrument);

  const [runtimeMode, setRuntimeMode] = useState<WorldRuntimeMode>('interactive_25d_engine');
  const [unityLoadProgress, setUnityLoadProgress] = useState<number>(0);
  const [isSwitcherOpen, setIsSwitcherOpen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });

  // Interactive camera state (pan X, pan Y, zoom)
  const [camera, setCamera] = useState<WorldCameraState>({
    x: 0,
    y: 0,
    zoom: WORLD_CAMERA_BOUNDS.DEFAULT_ZOOM,
  });

  // Drag / Pinch gesture refs
  const isPointerDragging = useRef(false);
  const lastPointer = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const pinchDistance = useRef<number | null>(null);

  // Decorative landmark animation reaction state (never opens lessons)
  const [activeEffectLandmarkId, setActiveEffectLandmarkId] = useState<string | null>(null);
  const [decorativeToast, setDecorativeToast] = useState<string | null>(null);
  const effectTimeoutRef = useRef<number | null>(null);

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

  // Mount & cleanly dispose actual Unity WebGL instance when available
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

        if (cancelled || !window.createUnityInstance || !unityCanvasRef.current) {
          return;
        }

        window.vibexUnityCallbacks = {
          onLandmarkInteracted: (landmarkId: string, effectType: string) => {
            const matched = worldSpec.landmarks.find((l) => l.id === landmarkId);
            setActiveEffectLandmarkId(landmarkId);
            setDecorativeToast(matched ? matched.name : landmarkId);
            bridge.current.playDecorativeLandmarkSound(effectType as LandmarkEffectType);
          },
          onCameraChanged: (nextCam: WorldCameraState) => {
            setCamera(nextCam);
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
        // Graceful fallback to interactive 2.5D renderer if WebGL initialization fails
        if (!cancelled) {
          setRuntimeMode('interactive_25d_engine');
        }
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

  // Enforce single-world residency: load ONLY active instrument world, unload previous on change/unmount
  useEffect(() => {
    bridge.current.loadWorld(activeInstrument);
    setActiveEffectLandmarkId(null);
    setDecorativeToast(null);
    setCamera({ x: 0, y: 0, zoom: WORLD_CAMERA_BOUNDS.DEFAULT_ZOOM });

    return () => {
      if (effectTimeoutRef.current) {
        window.clearTimeout(effectTimeoutRef.current);
      }
      bridge.current.unloadActiveWorld();
    };
  }, [activeInstrument]);

  // Sync reduced motion to Unity bridge
  useEffect(() => {
    bridge.current.sendReducedMotion(reducedMotion);
  }, [reducedMotion]);

  const getViewportDims = useCallback(() => {
    const el = viewportRef.current;
    return {
      w: el ? el.clientWidth : 420,
      h: el ? el.clientHeight : 680,
    };
  }, []);

  const updateCameraSafe = useCallback(
    (updater: (prev: WorldCameraState) => WorldCameraState) => {
      const { w, h } = getViewportDims();
      setCamera((prev) =>
        clampCameraState(updater(prev), worldSpec.worldWidth, worldSpec.worldHeight, w, h)
      );
    },
    [getViewportDims, worldSpec.worldHeight, worldSpec.worldWidth]
  );

  // Camera HUD Controls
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
    setCamera({ x: 0, y: 0, zoom: WORLD_CAMERA_BOUNDS.DEFAULT_ZOOM });
  };

  // Desktop Mouse Pan & Wheel Zoom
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

  // Mobile Touch Pan & Pinch-to-Zoom
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      isPointerDragging.current = true;
      lastPointer.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
      };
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
      lastPointer.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
      };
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

  // Purely decorative landmark interaction handler (NO lessons, NO educational pages)
  const handleTapLandmark = useCallback(
    (landmarkId: string, name: string, effectType: LandmarkEffectType) => {
      setActiveEffectLandmarkId(landmarkId);
      setDecorativeToast(name);
      bridge.current.playDecorativeLandmarkSound(effectType);

      if (effectTimeoutRef.current) {
        window.clearTimeout(effectTimeoutRef.current);
      }
      effectTimeoutRef.current = window.setTimeout(() => {
        setActiveEffectLandmarkId(null);
        setDecorativeToast(null);
      }, 2400);
    },
    []
  );

  // Render ONLY the active instrument's empty musical world
  const renderActiveEmptyWorld = () => {
    const props = {
      activeEffectLandmarkId,
      reducedMotion,
      onTapLandmark: handleTapLandmark,
    };

    switch (activeInstrument) {
      case 'guitar':
        return <EmptyGuitarGroveWorld key="guitar_grove" {...props} />;
      case 'violin':
        return <EmptyViolinValleyWorld key="violin_valley" {...props} />;
      case 'bansuri':
        return <EmptyBansuriBayWorld key="bansuri_bay" {...props} />;
      case 'keyboard':
      default:
        return <EmptyPianoKingdomWorld key="piano_kingdom" {...props} />;
    }
  };

  const isUnityActive = runtimeMode === 'unity_webgl';

  return (
    <section
      className="relative w-full max-w-4xl mx-auto flex flex-col gap-3 pb-24 safe-area-bottom select-none animate-in fade-in duration-300"
      aria-label={`${worldSpec.displayName} Interactive World`}
    >
      {/* Minimalist Top Claymorphic World Bar (Strictly NO XP, NO Stars, NO Progress Bars) */}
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
              {/* Explicit Active Renderer Identifier (Never mislabels React fallback as Unity) */}
              <span
                className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider flex items-center gap-1.5"
                style={{
                  backgroundColor: isUnityActive
                    ? 'rgba(120, 198, 129, 0.2)'
                    : 'rgba(90, 154, 214, 0.16)',
                  color: isUnityActive ? '#3D8C47' : '#3E7AB3',
                }}
                title={
                  isUnityActive
                    ? 'Compiled Unity WebGL renderer active'
                    : 'Running interactive React 2.5D fallback renderer (export Unity WebGL to public/unity-worlds/Build/ to activate Unity WebGL)'
                }
                data-active-renderer={runtimeMode}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ backgroundColor: isUnityActive ? '#78C681' : '#5A9AD6' }}
                />
                <span>{isUnityActive ? 'Unity WebGL' : 'React 2.5D Fallback'}</span>
              </span>
            </div>
            <p
              className="text-[11px] font-medium truncate"
              style={{ color: theme.palette.textMuted }}
            >
              {worldSpec.atmosphereTagline}
            </p>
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
            title="Switch Musical World"
          >
            <Repeat className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Switch World</span>
          </button>
        </div>
      </div>

      {/* Main Interactive 2.5D / Unity WebGL World Viewport */}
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
            <div className="w-full max-w-[680px]">{renderActiveEmptyWorld()}</div>
          </div>
        )}

        {/* Decorative Landmark Resonance Pill (Purely atmospheric, fades out automatically) */}
        {decorativeToast && (
          <div
            className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 z-20 px-4 py-2 rounded-full border backdrop-blur-md flex items-center gap-2 shadow-lg animate-in fade-in zoom-in-95 duration-200"
            style={{
              backgroundColor: 'rgba(255, 251, 247, 0.92)',
              borderColor: 'rgba(244, 96, 123, 0.35)',
              color: theme.palette.textPrimary,
            }}
          >
            <Sparkles className="w-4 h-4 text-[#F4607B]" />
            <span className="text-xs font-black whitespace-nowrap">{decorativeToast}</span>
          </div>
        )}

        {/* Subtle Bottom-Left Interaction Hint */}
        <div
          className="pointer-events-none absolute bottom-3 left-3 z-20 px-3 py-1.5 rounded-full border backdrop-blur-md flex items-center gap-1.5 text-[11px] font-bold max-w-[70%]"
          style={{
            backgroundColor: 'rgba(255, 251, 247, 0.88)',
            borderColor: theme.palette.borderSubtle,
            color: theme.palette.textSecondary,
          }}
        >
          <Hand className="w-3.5 h-3.5 text-[#5A9AD6] shrink-0" />
          <span className="truncate">Drag · Zoom · Tap landmarks</span>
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
            aria-label="Reset camera view"
            title="Reset camera view"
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

      {/* Global Instrument World Switcher Modal */}
      <InstrumentSwitcherModal
        isOpen={isSwitcherOpen}
        onClose={() => setIsSwitcherOpen(false)}
      />
    </section>
  );
};
