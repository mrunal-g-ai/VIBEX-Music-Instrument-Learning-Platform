/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * PixiAdventureCanvas — Transparent PixiJS v8 Atmospheric FX Overlay
 * Renders shimmering waterfall mist sparkles (y: 22%–48%), softly drifting
 * golden fireflies & pastel musical note glints in the 6 official VIBEX colours,
 * and interactive expanding turquoise/gold tap ripples over the painted 9:16 worlds.
 *
 * Official 6-Colour VIBEX Palette:
 * Dusty Red #F4607B | Dreamcicle #F99E85 | Dandelion #F6D781
 * Spring Green #78C681 | Blue Lagoon #5A9AD6 | Plum Purple #594EAD
 */

import React, { useEffect, useRef, useState } from 'react';
import { Application, Container, Graphics, Text, TextStyle } from 'pixi.js';
import { InstrumentType } from '../../types/vibex';

export type AdventureWorldKey = 'piano' | 'guitar' | 'violin' | 'bansuri';

export function instrumentToWorldKey(instrument: InstrumentType): AdventureWorldKey {
  if (instrument === 'keyboard') return 'piano';
  return instrument;
}

interface PixiAdventureCanvasProps {
  /** Active world ('piano' | 'guitar' | 'violin' | 'bansuri') or InstrumentType */
  world: AdventureWorldKey | InstrumentType;
  /** Optional parent element ref to capture pointer taps without blocking UI clicks */
  interactionTargetRef?: React.RefObject<HTMLElement | null>;
  /** Optional vertical scroll ratio (0..1) for subtle atmospheric parallax drift */
  scrollRatio?: number;
  className?: string;
}

/** Official VIBEX 6-colour hex numbers + shimmering turquoise/white accents */
const VIBEX_HEX = {
  dustyRed: 0xf4607b,
  dreamcicle: 0xf99e85,
  dandelion: 0xf6d781,
  springGreen: 0x78c681,
  blueLagoon: 0x5a9ad6,
  turquoiseGlow: 0x7ee8fa,
  plumPurple: 0x594ead,
  white: 0xffffff,
} as const;

const VIBEX_CSS_PALETTE = [
  '#F6D781', // Dandelion
  '#F4607B', // Dusty Red
  '#F99E85', // Dreamcicle
  '#78C681', // Spring Green
  '#5A9AD6', // Blue Lagoon
  '#594EAD', // Plum Purple
] as const;

interface WaterfallZone {
  xMin: number; // 0..1 normalized stage X
  xMax: number;
  yMin: number; // 0..1 normalized stage Y (22%–48% upper waterfall band)
  yMax: number;
}

interface WorldFxProfile {
  waterfallZones: WaterfallZone[];
  fireflyColors: number[];
  noteGlyphs: string[];
  noteColors: string[];
  tapPrimary: number;
  tapSecondary: number;
}

const WORLD_FX_PROFILES: Record<AdventureWorldKey, WorldFxProfile> = {
  piano: {
    waterfallZones: [{ xMin: 0.72, xMax: 0.87, yMin: 0.27, yMax: 0.48 }],
    fireflyColors: [VIBEX_HEX.dandelion, VIBEX_HEX.dreamcicle, VIBEX_HEX.white],
    noteGlyphs: ['♪', '♫', '♩', '𝄞'],
    noteColors: ['#F6D781', '#F4607B', '#F99E85', '#5A9AD6', '#78C681', '#594EAD'],
    tapPrimary: VIBEX_HEX.turquoiseGlow,
    tapSecondary: VIBEX_HEX.dandelion,
  },
  guitar: {
    waterfallZones: [{ xMin: 0.67, xMax: 0.81, yMin: 0.23, yMax: 0.39 }],
    fireflyColors: [VIBEX_HEX.dandelion, VIBEX_HEX.springGreen, VIBEX_HEX.dreamcicle],
    noteGlyphs: ['♪', '♫', '♬', '♩'],
    noteColors: ['#F6D781', '#78C681', '#F99E85', '#F4607B', '#5A9AD6', '#594EAD'],
    tapPrimary: VIBEX_HEX.turquoiseGlow,
    tapSecondary: VIBEX_HEX.dandelion,
  },
  violin: {
    waterfallZones: [
      { xMin: 0.21, xMax: 0.31, yMin: 0.26, yMax: 0.42 },
      { xMin: 0.72, xMax: 0.84, yMin: 0.28, yMax: 0.43 },
    ],
    fireflyColors: [VIBEX_HEX.dandelion, VIBEX_HEX.turquoiseGlow, VIBEX_HEX.white],
    noteGlyphs: ['𝄞', '♪', '♫', '♩'],
    noteColors: ['#F6D781', '#5A9AD6', '#F4607B', '#594EAD', '#F99E85', '#78C681'],
    tapPrimary: VIBEX_HEX.turquoiseGlow,
    tapSecondary: VIBEX_HEX.dandelion,
  },
  bansuri: {
    waterfallZones: [
      { xMin: 0.39, xMax: 0.48, yMin: 0.24, yMax: 0.36 },
      { xMin: 0.75, xMax: 0.87, yMin: 0.24, yMax: 0.42 },
    ],
    fireflyColors: [VIBEX_HEX.dandelion, VIBEX_HEX.springGreen, VIBEX_HEX.turquoiseGlow],
    noteGlyphs: ['♪', '♫', '♩', '♬'],
    noteColors: ['#F6D781', '#5A9AD6', '#78C681', '#F4607B', '#F99E85', '#594EAD'],
    tapPrimary: VIBEX_HEX.turquoiseGlow,
    tapSecondary: VIBEX_HEX.dandelion,
  },
};

interface MistSparkle {
  zoneIndex: number;
  nx: number; // normalized 0..1 inside stage
  ny: number;
  vy: number;
  vx: number;
  radius: number;
  phase: number;
  twinkleSpeed: number;
  isStar: boolean;
  tint: number;
}

interface FireflyActor {
  node: Graphics;
  nx: number;
  ny: number;
  vx: number;
  vy: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  baseAlpha: number;
}

interface NoteGlintActor {
  node: Text;
  nx: number;
  ny: number;
  vx: number;
  vy: number;
  phase: number;
  baseAlpha: number;
}

interface TapRipple {
  x: number;
  y: number;
  age: number;
  maxAge: number;
  maxRadius: number;
  primaryColor: number;
  secondaryColor: number;
}

interface TapSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  maxAge: number;
  radius: number;
  color: number;
}

function normalizeWorld(world: AdventureWorldKey | InstrumentType): AdventureWorldKey {
  if (world === 'keyboard') return 'piano';
  if (world === 'piano' || world === 'guitar' || world === 'violin' || world === 'bansuri') {
    return world;
  }
  return 'piano';
}

export const PixiAdventureCanvas: React.FC<PixiAdventureCanvasProps> = ({
  world,
  interactionTargetRef,
  scrollRatio = 0,
  className = '',
}) => {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const scrollRatioRef = useRef<number>(scrollRatio);
  scrollRatioRef.current = scrollRatio;
  const [fallbackActive, setFallbackActive] = useState(false);

  const normalizedWorld = normalizeWorld(world);

  useEffect(() => {
    if (typeof window === 'undefined') {
      setFallbackActive(true);
      return;
    }

    const hostEl = hostRef.current;
    if (!hostEl) return;

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const motionScale = prefersReducedMotion ? 0.25 : 1;

    const profile = WORLD_FX_PROFILES[normalizedWorld];

    let cancelled = false;
    let app: Application | null = null;
    let resizeObserver: ResizeObserver | null = null;
    let cleanupPointerListeners: (() => void) | null = null;

    const initPixi = async () => {
      try {
        const rect = hostEl.getBoundingClientRect();
        const initialWidth = Math.min(2048, Math.max(240, Math.round(hostEl.clientWidth || rect.width || 420)));
        const initialHeight = Math.min(1600, Math.max(360, Math.round(hostEl.clientHeight || rect.height || 740)));

        const pixiApp = new Application();
        await pixiApp.init({
          width: initialWidth,
          height: initialHeight,
          backgroundAlpha: 0,
          antialias: true,
          autoDensity: true,
          resolution: Math.min(window.devicePixelRatio || 1, 2),
          preference: 'webgl',
          powerPreference: 'low-power',
        });

        if (cancelled) {
          try {
            pixiApp.destroy(true, { children: true, texture: true });
          } catch {
            // ignore teardown race
          }
          return;
        }

        app = pixiApp;
        setFallbackActive(false);

        const canvas = pixiApp.canvas as HTMLCanvasElement;
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        canvas.style.display = 'block';
        canvas.style.pointerEvents = 'none';
        canvas.setAttribute('aria-hidden', 'true');
        canvas.dataset.pixiWorld = normalizedWorld;

        while (hostEl.firstChild) {
          hostEl.removeChild(hostEl.firstChild);
        }
        hostEl.appendChild(canvas);

        const stage = pixiApp.stage;
        const mistLayer = new Container();
        const fireflyLayer = new Container();
        const noteLayer = new Container();
        const rippleLayer = new Container();
        stage.addChild(mistLayer, fireflyLayer, noteLayer, rippleLayer);

        const mistGraphics = new Graphics();
        mistLayer.addChild(mistGraphics);

        const rippleGraphics = new Graphics();
        rippleLayer.addChild(rippleGraphics);

        let viewW = initialWidth;
        let viewH = initialHeight;

        // 1. Shimmering Waterfall Mist Sparkles (upper waterfall region y: 22%–48%)
        const mistSparkles: MistSparkle[] = [];
        const sparkleCount = 22;
        for (let i = 0; i < sparkleCount; i++) {
          const zoneIndex = i % profile.waterfallZones.length;
          const zone = profile.waterfallZones[zoneIndex];
          const nx = zone.xMin + ((i * 37.3) % 100) * 0.01 * (zone.xMax - zone.xMin);
          const ny = zone.yMin + ((i * 53.7) % 100) * 0.01 * (zone.yMax - zone.yMin);
          mistSparkles.push({
            zoneIndex,
            nx,
            ny,
            vx: ((i % 3) - 1) * 0.00018 * motionScale,
            vy: (0.00038 + (i % 4) * 0.00016) * motionScale,
            radius: 1.5 + (i % 3) * 0.9,
            phase: i * 0.9,
            twinkleSpeed: (0.065 + (i % 5) * 0.018) * motionScale,
            isStar: i % 3 === 0,
            tint: i % 2 === 0 ? VIBEX_HEX.white : VIBEX_HEX.turquoiseGlow,
          });
        }

        // 2. Softly Drifting Golden Fireflies (tasteful density: 14 glowing motes)
        const fireflies: FireflyActor[] = [];
        const fireflyCount = 14;
        for (let i = 0; i < fireflyCount; i++) {
          const g = new Graphics();
          const tint = profile.fireflyColors[i % profile.fireflyColors.length];
          const coreR = 1.8 + (i % 3) * 0.65;

          // Soft luminous outer halo + crisp bright core
          g.circle(0, 0, coreR * 3.1).fill({ color: tint, alpha: 0.22 });
          g.circle(0, 0, coreR * 1.55).fill({ color: tint, alpha: 0.52 });
          g.circle(0, 0, coreR).fill({ color: VIBEX_HEX.white, alpha: 0.92 });

          const nx = ((i * 71.3 + 9) % 88 + 6) * 0.01;
          const ny = ((i * 43.9 + 14) % 76 + 14) * 0.01;
          g.position.set(nx * viewW, ny * viewH);
          fireflyLayer.addChild(g);

          fireflies.push({
            node: g,
            nx,
            ny,
            vx: ((i % 2 === 0 ? 1 : -1) * (0.00014 + (i % 3) * 0.00005)) * motionScale,
            vy: (-0.00016 - (i % 4) * 0.00005) * motionScale,
            swayAmp: 0.00028 + (i % 3) * 0.0001,
            swayFreq: 0.02 + (i % 4) * 0.006,
            phase: i * 1.35,
            baseAlpha: 0.45 + (i % 3) * 0.14,
          });
        }

        // 3. Pastel Musical Note Glints in the 6 Official VIBEX Colours (tasteful: 7 floating notes)
        const notes: NoteGlintActor[] = [];
        const noteCount = 7;
        for (let i = 0; i < noteCount; i++) {
          const glyph = profile.noteGlyphs[i % profile.noteGlyphs.length];
          const fillHex =
            i < VIBEX_CSS_PALETTE.length
              ? VIBEX_CSS_PALETTE[i]
              : profile.noteColors[i % profile.noteColors.length];

          const style = new TextStyle({
            fontFamily: 'Georgia, "Times New Roman", serif',
            fontSize: 14 + (i % 3) * 3,
            fontWeight: 'bold',
            fill: fillHex,
            dropShadow: {
              alpha: 0.35,
              angle: Math.PI / 3,
              blur: 4,
              color: '#2D2654',
              distance: 1.5,
            },
          });

          const textNode = new Text({ text: glyph, style });
          textNode.anchor.set(0.5);
          const nx = ((i * 83 + 11) % 84 + 8) * 0.01;
          const ny = ((i * 59 + 18) % 72 + 18) * 0.01;
          textNode.position.set(nx * viewW, ny * viewH);
          const baseAlpha = 0.46 + (i % 3) * 0.1;
          textNode.alpha = baseAlpha;
          noteLayer.addChild(textNode);

          notes.push({
            node: textNode,
            nx,
            ny,
            vx: ((i % 2 === 0 ? 1 : -1) * (0.00011 + (i % 3) * 0.00004)) * motionScale,
            vy: (-0.00024 - (i % 3) * 0.00008) * motionScale,
            phase: i * 1.6,
            baseAlpha,
          });
        }

        // 4. Interactive Expanding Turquoise/Gold Tap Ripples & Sparkle Glints
        const tapRipples: TapRipple[] = [];
        const tapSparks: TapSpark[] = [];

        const spawnTapRipple = (x: number, y: number) => {
          if (tapRipples.length > 14) {
            tapRipples.shift();
          }
          tapRipples.push({
            x,
            y,
            age: 0,
            maxAge: 46,
            maxRadius: 56,
            primaryColor: profile.tapPrimary,
            secondaryColor: profile.tapSecondary,
          });

          const sparkPalette = [
            VIBEX_HEX.turquoiseGlow,
            VIBEX_HEX.dandelion,
            VIBEX_HEX.dustyRed,
            VIBEX_HEX.dreamcicle,
            VIBEX_HEX.springGreen,
            VIBEX_HEX.blueLagoon,
          ];
          const burstCount = 6;
          for (let b = 0; b < burstCount; b++) {
            const angle = (Math.PI * 2 * b) / burstCount + Math.random() * 0.35;
            const speed = 0.85 + Math.random() * 1.1;
            tapSparks.push({
              x,
              y,
              vx: Math.cos(angle) * speed,
              vy: Math.sin(angle) * speed - 0.25,
              age: 0,
              maxAge: 28 + Math.random() * 12,
              radius: 1.8 + Math.random() * 1.6,
              color: sparkPalette[b % sparkPalette.length],
            });
          }
          if (tapSparks.length > 36) {
            tapSparks.splice(0, tapSparks.length - 36);
          }
        };

        const targetEl = interactionTargetRef?.current || hostEl.parentElement || hostEl;

        const onPointerDown = (ev: PointerEvent) => {
          const bounds = hostEl.getBoundingClientRect();
          if (bounds.width <= 0 || bounds.height <= 0) return;
          const relX = (ev.clientX - bounds.left) / bounds.width;
          const relY = (ev.clientY - bounds.top) / bounds.height;
          if (relX >= 0 && relX <= 1 && relY >= 0 && relY <= 1) {
            spawnTapRipple(relX * viewW, relY * viewH);
          }
        };

        targetEl.addEventListener('pointerdown', onPointerDown, { passive: true });
        cleanupPointerListeners = () => {
          targetEl.removeEventListener('pointerdown', onPointerDown);
        };

        // 5. ResizeObserver
        if (typeof ResizeObserver !== 'undefined') {
          resizeObserver = new ResizeObserver((entries) => {
            if (cancelled || !app) return;
            for (const entry of entries) {
              const nextW = Math.min(2048, Math.max(200, Math.round(entry.contentRect.width)));
              const nextH = Math.min(1600, Math.max(280, Math.round(entry.contentRect.height)));
              if (Math.abs(nextW - viewW) > 4 || Math.abs(nextH - viewH) > 4) {
                viewW = nextW;
                viewH = nextH;
                try {
                  app.renderer.resize(nextW, nextH);
                } catch {
                  // ignore resize during teardown
                }
              }
            }
          });
          resizeObserver.observe(hostEl);
        }

        // 6. Main Animation Ticker
        let elapsed = 0;
        let lastScrollRatio = scrollRatioRef.current;
        pixiApp.ticker.add((ticker) => {
          const dt = Math.min(ticker.deltaTime, 2.5);
          elapsed += dt;
          const scrollDelta = scrollRatioRef.current - lastScrollRatio;
          lastScrollRatio = scrollRatioRef.current;

          // Waterfall mist sparkles (y: 22%–48%)
          mistGraphics.clear();
          for (const sp of mistSparkles) {
            const zone = profile.waterfallZones[sp.zoneIndex];
            sp.ny += sp.vy * dt;
            sp.nx += (sp.vx + Math.sin(elapsed * 0.04 + sp.phase) * 0.00009) * dt;

            if (sp.ny > zone.yMax) {
              sp.ny = zone.yMin + Math.random() * (zone.yMax - zone.yMin) * 0.25;
              sp.nx = zone.xMin + Math.random() * (zone.xMax - zone.xMin);
            }
            if (sp.nx < zone.xMin - 0.03) sp.nx = zone.xMax;
            if (sp.nx > zone.xMax + 0.03) sp.nx = zone.xMin;

            const px = sp.nx * viewW;
            const py = sp.ny * viewH;
            const twinkle = 0.5 + 0.5 * Math.sin(elapsed * sp.twinkleSpeed + sp.phase);
            const alpha = 0.25 + twinkle * 0.65;

            if (sp.isStar) {
              const r = sp.radius * (0.85 + twinkle * 0.45);
              mistGraphics
                .poly([
                  px, py - r * 2.2,
                  px + r * 0.55, py - r * 0.55,
                  px + r * 2.2, py,
                  px + r * 0.55, py + r * 0.55,
                  px, py + r * 2.2,
                  px - r * 0.55, py + r * 0.55,
                  px - r * 2.2, py,
                  px - r * 0.55, py - r * 0.55,
                ])
                .fill({ color: sp.tint, alpha });
            } else {
              mistGraphics
                .circle(px, py, sp.radius * 2.1)
                .fill({ color: VIBEX_HEX.turquoiseGlow, alpha: alpha * 0.26 });
              mistGraphics
                .circle(px, py, sp.radius)
                .fill({ color: sp.tint, alpha });
            }
          }

          // Golden fireflies (with subtle vertical parallax when scrolling continuous map)
          for (const f of fireflies) {
            f.nx += (f.vx + Math.sin(elapsed * f.swayFreq + f.phase) * f.swayAmp) * dt;
            f.ny += f.vy * dt - scrollDelta * 0.45;
            if (f.ny < 0.06) {
              f.ny = 0.94;
              f.nx = 0.08 + Math.random() * 0.84;
            } else if (f.ny > 0.96) {
              f.ny = 0.08;
              f.nx = 0.08 + Math.random() * 0.84;
            }
            if (f.nx < 0.03) f.nx = 0.97;
            if (f.nx > 0.97) f.nx = 0.03;

            f.node.position.set(f.nx * viewW, f.ny * viewH);
            const pulse = Math.sin(elapsed * 0.045 + f.phase);
            f.node.alpha = Math.max(0.14, f.baseAlpha + pulse * 0.32);
            const sc = 0.85 + pulse * 0.22;
            f.node.scale.set(sc);
          }

          // Pastel musical note glints
          for (const n of notes) {
            n.ny += n.vy * dt - scrollDelta * 0.6;
            n.nx += (n.vx + Math.sin(elapsed * 0.022 + n.phase) * 0.00018) * dt;
            if (n.ny < 0.08) {
              n.ny = 0.95;
              n.nx = 0.1 + Math.random() * 0.8;
            } else if (n.ny > 0.96) {
              n.ny = 0.1;
              n.nx = 0.1 + Math.random() * 0.8;
            }
            if (n.nx < 0.04) n.nx = 0.96;
            if (n.nx > 0.96) n.nx = 0.04;

            n.node.position.set(n.nx * viewW, n.ny * viewH);
            n.node.alpha = Math.max(
              0.16,
              n.baseAlpha + Math.sin(elapsed * 0.038 + n.phase) * 0.2
            );
            n.node.rotation = Math.sin(elapsed * 0.018 + n.phase) * 0.15;
          }

          // Interactive expanding turquoise & gold tap ripples
          rippleGraphics.clear();
          for (let i = tapRipples.length - 1; i >= 0; i--) {
            const rp = tapRipples[i];
            rp.age += dt;
            if (rp.age >= rp.maxAge) {
              tapRipples.splice(i, 1);
              continue;
            }
            const t = rp.age / rp.maxAge;
            const easeOut = 1 - Math.pow(1 - t, 3);
            const outerR = 6 + easeOut * rp.maxRadius;
            const alpha = (1 - t) * 0.78;

            rippleGraphics
              .circle(rp.x, rp.y, outerR)
              .stroke({ width: 2.4, color: rp.primaryColor, alpha });

            if (t > 0.12) {
              const innerR = Math.max(4, outerR * 0.62);
              rippleGraphics
                .circle(rp.x, rp.y, innerR)
                .stroke({ width: 1.8, color: rp.secondaryColor, alpha: alpha * 0.88 });
            }
          }

          for (let i = tapSparks.length - 1; i >= 0; i--) {
            const sp = tapSparks[i];
            sp.age += dt;
            if (sp.age >= sp.maxAge) {
              tapSparks.splice(i, 1);
              continue;
            }
            sp.x += sp.vx * dt;
            sp.y += sp.vy * dt;
            sp.vy += 0.015 * dt;
            const life = 1 - sp.age / sp.maxAge;
            rippleGraphics
              .circle(sp.x, sp.y, sp.radius * (0.45 + life * 0.55))
              .fill({ color: sp.color, alpha: life * 0.9 });
          }
        });
      } catch {
        // Graceful fallback if WebGL context is unavailable (e.g., headless CI)
        if (!cancelled) {
          setFallbackActive(true);
        }
      }
    };

    initPixi();

    return () => {
      cancelled = true;
      if (cleanupPointerListeners) {
        cleanupPointerListeners();
        cleanupPointerListeners = null;
      }
      if (resizeObserver) {
        resizeObserver.disconnect();
        resizeObserver = null;
      }
      if (app) {
        try {
          if (app.canvas && app.canvas.parentNode) {
            app.canvas.parentNode.removeChild(app.canvas);
          }
          app.destroy(true, { children: true, texture: true });
        } catch {
          // ignore teardown errors
        }
        app = null;
      }
    };
  }, [normalizedWorld, interactionTargetRef]);

  return (
    <div
      ref={hostRef}
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      data-pixi-canvas={normalizedWorld}
      data-pixi-fallback={fallbackActive ? 'true' : 'false'}
      aria-hidden="true"
    >
      {fallbackActive && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-45">
          <span
            className="absolute top-[28%] right-[18%] text-lg font-serif animate-pulse"
            style={{ color: '#F6D781' }}
          >
            ✦
          </span>
          <span
            className="absolute top-[42%] left-[16%] text-xl font-serif animate-pulse"
            style={{ color: '#F4607B' }}
          >
            ♪
          </span>
          <span
            className="absolute bottom-[30%] right-[16%] text-lg font-serif animate-pulse"
            style={{ color: '#5A9AD6' }}
          >
            ♫
          </span>
        </div>
      )}
    </div>
  );
};
