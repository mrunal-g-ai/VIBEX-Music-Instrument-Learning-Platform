/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * PixiAdventureCanvas — Interactive PixiJS v8 Fantasy Atmosphere Layer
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
  /** Optional parent element ref to capture pointer taps/hovers without blocking UI clicks */
  interactionTargetRef?: React.RefObject<HTMLElement | null>;
  className?: string;
}

/** Official VIBEX 6-colour hex numbers for PixiJS */
const VIBEX_HEX = {
  dustyRed: 0xf4607b,
  dreamcicle: 0xf99e85,
  dandelion: 0xf6d781,
  springGreen: 0x78c681,
  blueLagoon: 0x5a9ad6,
  plumPurple: 0x594ead,
  white: 0xffffff,
} as const;

const VIBEX_CSS_PALETTE = [
  '#F4607B',
  '#F99E85',
  '#F6D781',
  '#78C681',
  '#5A9AD6',
  '#594EAD',
] as const;

interface WorldAtmosphereProfile {
  cloudTint: number;
  cloudAlpha: number;
  waterRippleColor: number;
  waterHighlightColor: number;
  waterRippleCount: number;
  starColors: number[];
  petalColors: number[];
  noteGlyphs: string[];
  noteColors: string[];
  pointerRipplePrimary: number;
  pointerRippleSecondary: number;
  petalShape: 'blossom' | 'leaf' | 'diamond' | 'lotus';
}

const WORLD_PROFILES: Record<AdventureWorldKey, WorldAtmosphereProfile> = {
  piano: {
    cloudTint: 0xffffff,
    cloudAlpha: 0.24,
    waterRippleColor: VIBEX_HEX.blueLagoon,
    waterHighlightColor: VIBEX_HEX.white,
    waterRippleCount: 6,
    starColors: [VIBEX_HEX.dandelion, VIBEX_HEX.white, VIBEX_HEX.dreamcicle],
    petalColors: [VIBEX_HEX.dustyRed, VIBEX_HEX.dreamcicle, VIBEX_HEX.white],
    noteGlyphs: ['♪', '♫', '♩', '𝄞'],
    noteColors: ['#F6D781', '#F4607B', '#F99E85', '#FFFFFF'],
    pointerRipplePrimary: VIBEX_HEX.dustyRed,
    pointerRippleSecondary: VIBEX_HEX.dandelion,
    petalShape: 'blossom',
  },
  guitar: {
    cloudTint: 0xfff8eb,
    cloudAlpha: 0.22,
    waterRippleColor: VIBEX_HEX.blueLagoon,
    waterHighlightColor: VIBEX_HEX.dandelion,
    waterRippleCount: 5,
    starColors: [VIBEX_HEX.dandelion, VIBEX_HEX.springGreen, VIBEX_HEX.dreamcicle],
    petalColors: [VIBEX_HEX.springGreen, VIBEX_HEX.dandelion, VIBEX_HEX.dreamcicle],
    noteGlyphs: ['♪', '♫', '♬', '♩'],
    noteColors: ['#F6D781', '#78C681', '#F99E85', '#FFFFFF'],
    pointerRipplePrimary: VIBEX_HEX.springGreen,
    pointerRippleSecondary: VIBEX_HEX.dandelion,
    petalShape: 'leaf',
  },
  violin: {
    cloudTint: 0xf4edff,
    cloudAlpha: 0.2,
    waterRippleColor: VIBEX_HEX.blueLagoon,
    waterHighlightColor: VIBEX_HEX.dandelion,
    waterRippleCount: 6,
    starColors: [VIBEX_HEX.dandelion, VIBEX_HEX.blueLagoon, VIBEX_HEX.white],
    petalColors: [VIBEX_HEX.plumPurple, VIBEX_HEX.dustyRed, VIBEX_HEX.blueLagoon],
    noteGlyphs: ['𝄞', '♪', '♫', '♩'],
    noteColors: ['#F6D781', '#5A9AD6', '#F4607B', '#FFFFFF'],
    pointerRipplePrimary: VIBEX_HEX.plumPurple,
    pointerRippleSecondary: VIBEX_HEX.blueLagoon,
    petalShape: 'diamond',
  },
  bansuri: {
    cloudTint: 0xf2fbff,
    cloudAlpha: 0.22,
    waterRippleColor: VIBEX_HEX.blueLagoon,
    waterHighlightColor: VIBEX_HEX.white,
    waterRippleCount: 8,
    starColors: [VIBEX_HEX.dandelion, VIBEX_HEX.springGreen, VIBEX_HEX.white],
    petalColors: [VIBEX_HEX.dustyRed, VIBEX_HEX.dreamcicle, VIBEX_HEX.springGreen],
    noteGlyphs: ['♪', '♫', '♩', '♬'],
    noteColors: ['#F6D781', '#78C681', '#F4607B', '#5A9AD6'],
    pointerRipplePrimary: VIBEX_HEX.blueLagoon,
    pointerRippleSecondary: VIBEX_HEX.dustyRed,
    petalShape: 'lotus',
  },
};

interface CloudActor {
  node: Graphics;
  speedX: number;
  baseY: number;
  bobPhase: number;
  widthEstimate: number;
}

interface StarActor {
  node: Graphics;
  baseAlpha: number;
  twinkleSpeed: number;
  phase: number;
  baseScale: number;
}

interface PetalActor {
  node: Graphics;
  vx: number;
  vy: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  rotSpeed: number;
}

interface NoteActor {
  node: Text;
  vx: number;
  vy: number;
  phase: number;
  baseAlpha: number;
}

interface AmbientRipple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  speed: number;
  phase: number;
}

interface PointerRipple {
  x: number;
  y: number;
  age: number;
  maxAge: number;
  maxRadius: number;
  color: number;
  secondaryColor: number;
  isClick: boolean;
}

interface SparkBurst {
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
  className = '',
}) => {
  const hostRef = useRef<HTMLDivElement | null>(null);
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

    const profile = WORLD_PROFILES[normalizedWorld];

    let cancelled = false;
    let app: Application | null = null;
    let resizeObserver: ResizeObserver | null = null;
    let cleanupPointerListeners: (() => void) | null = null;

    const initPixi = async () => {
      try {
        const rect = hostEl.getBoundingClientRect();
        const initialWidth = Math.max(320, Math.round(rect.width || hostEl.clientWidth || 640));
        const initialHeight = Math.max(320, Math.round(rect.height || hostEl.clientHeight || 560));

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
            // ignore cleanup race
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

        // Clear any leftover children before mounting
        while (hostEl.firstChild) {
          hostEl.removeChild(hostEl.firstChild);
        }
        hostEl.appendChild(canvas);

        const stage = pixiApp.stage;
        const cloudLayer = new Container();
        const waterLayer = new Container();
        const starLayer = new Container();
        const particleLayer = new Container();
        const rippleLayer = new Container();

        stage.addChild(cloudLayer, waterLayer, starLayer, particleLayer, rippleLayer);

        const waterGraphics = new Graphics();
        waterLayer.addChild(waterGraphics);

        const pointerGraphics = new Graphics();
        rippleLayer.addChild(pointerGraphics);

        let viewW = initialWidth;
        let viewH = initialHeight;

        // 1. Soft pastel drifting clouds (top third of viewport)
        const clouds: CloudActor[] = [];
        const cloudCount = 4;
        for (let i = 0; i < cloudCount; i++) {
          const g = new Graphics();
          const scale = 0.75 + (i % 3) * 0.25;
          g.ellipse(0, 0, 56 * scale, 18 * scale).fill({
            color: profile.cloudTint,
            alpha: profile.cloudAlpha,
          });
          g.ellipse(-26 * scale, 4 * scale, 34 * scale, 13 * scale).fill({
            color: profile.cloudTint,
            alpha: profile.cloudAlpha * 0.9,
          });
          g.ellipse(28 * scale, 5 * scale, 36 * scale, 14 * scale).fill({
            color: profile.cloudTint,
            alpha: profile.cloudAlpha * 0.85,
          });

          const startX = (initialWidth / cloudCount) * i + 40;
          const baseY = 38 + (i % 3) * 44;
          g.position.set(startX, baseY);
          cloudLayer.addChild(g);

          clouds.push({
            node: g,
            speedX: (0.14 + (i % 3) * 0.08) * motionScale,
            baseY,
            bobPhase: i * 1.4,
            widthEstimate: 120 * scale,
          });
        }

        // 2. Ambient shimmering water ripples
        const ambientRipples: AmbientRipple[] = [];
        for (let i = 0; i < profile.waterRippleCount; i++) {
          const sideX = i % 2 === 0 ? 0.16 + (i * 0.05) % 0.22 : 0.68 + (i * 0.07) % 0.22;
          ambientRipples.push({
            x: initialWidth * sideX,
            y: initialHeight * (0.25 + ((i + 0.5) / profile.waterRippleCount) * 0.65),
            radius: (i * 9) % 36,
            maxRadius: 34 + (i % 3) * 14,
            speed: (0.22 + (i % 3) * 0.07) * motionScale,
            phase: i * 0.9,
          });
        }

        // 3. Sparkling starlight points
        const stars: StarActor[] = [];
        const starCount = 18;
        for (let i = 0; i < starCount; i++) {
          const g = new Graphics();
          const color = profile.starColors[i % profile.starColors.length];
          const r = 2 + (i % 3) * 1.2;

          // 4-point diamond star sparkle
          g.poly([0, -r * 2.1, r * 0.65, -r * 0.65, r * 2.1, 0, r * 0.65, r * 0.65, 0, r * 2.1, -r * 0.65, r * 0.65, -r * 2.1, 0, -r * 0.65, -r * 0.65]).fill({
            color,
            alpha: 0.95,
          });
          g.circle(0, 0, r * 0.6).fill({ color: VIBEX_HEX.white, alpha: 0.95 });

          g.position.set(
            ((i * 137.5) % 100) * 0.01 * initialWidth,
            ((i * 73.1) % 92) * 0.01 * initialHeight + 16
          );
          starLayer.addChild(g);

          stars.push({
            node: g,
            baseAlpha: 0.45 + (i % 4) * 0.12,
            twinkleSpeed: (0.025 + (i % 5) * 0.01) * motionScale,
            phase: i * 1.1,
            baseScale: 0.65 + (i % 3) * 0.22,
          });
        }

        // 4. World-specific drifting petals / woodland leaves / lotus petals
        const petals: PetalActor[] = [];
        const petalCount = 12;
        for (let i = 0; i < petalCount; i++) {
          const g = new Graphics();
          const color = profile.petalColors[i % profile.petalColors.length];
          if (profile.petalShape === 'blossom' || profile.petalShape === 'lotus') {
            g.ellipse(0, 0, 5.5, 3.2).fill({ color, alpha: 0.78 });
            g.ellipse(1.5, -1, 2.5, 1.4).fill({ color: VIBEX_HEX.white, alpha: 0.55 });
          } else if (profile.petalShape === 'leaf') {
            g.ellipse(0, 0, 6.5, 2.8).fill({ color, alpha: 0.78 });
            g.moveTo(-5, 0).lineTo(5, 0).stroke({ width: 0.9, color: VIBEX_HEX.white, alpha: 0.45 });
          } else {
            g.poly([0, -5, 4, 0, 0, 5, -4, 0]).fill({ color, alpha: 0.72 });
          }

          g.position.set(
            ((i * 97.3) % 100) * 0.01 * initialWidth,
            ((i * 61.7) % 100) * 0.01 * initialHeight
          );
          particleLayer.addChild(g);

          petals.push({
            node: g,
            vx: (-0.18 - (i % 3) * 0.09) * motionScale,
            vy: (0.28 + (i % 4) * 0.11) * motionScale,
            swayAmp: 0.4 + (i % 3) * 0.22,
            swayFreq: 0.022 + (i % 4) * 0.006,
            phase: i * 0.85,
            rotSpeed: (i % 2 === 0 ? 1 : -1) * 0.015 * motionScale,
          });
        }

        // 5. Floating Musical Note Particles in official 6 VIBEX colours
        const notes: NoteActor[] = [];
        const noteCount = 10;
        for (let i = 0; i < noteCount; i++) {
          const glyph = profile.noteGlyphs[i % profile.noteGlyphs.length];
          const fillHex =
            i < VIBEX_CSS_PALETTE.length
              ? VIBEX_CSS_PALETTE[i]
              : profile.noteColors[i % profile.noteColors.length];

          const style = new TextStyle({
            fontFamily: 'Georgia, "Times New Roman", serif',
            fontSize: 17 + (i % 3) * 5,
            fontWeight: 'bold',
            fill: fillHex,
            dropShadow: {
              alpha: 0.35,
              angle: Math.PI / 3,
              blur: 4,
              color: '#2D2654',
              distance: 2,
            },
          });

          const textNode = new Text({ text: glyph, style });
          textNode.anchor.set(0.5);
          textNode.position.set(
            ((i * 89 + 35) % 94 + 3) * 0.01 * initialWidth,
            ((i * 113 + 20) % 90 + 5) * 0.01 * initialHeight
          );
          const baseAlpha = 0.52 + (i % 3) * 0.12;
          textNode.alpha = baseAlpha;
          particleLayer.addChild(textNode);

          notes.push({
            node: textNode,
            vx: ((i % 2 === 0 ? 1 : -1) * (0.1 + (i % 3) * 0.05)) * motionScale,
            vy: (-0.28 - (i % 3) * 0.12) * motionScale,
            phase: i * 1.3,
            baseAlpha,
          });
        }

        // 6. Interactive Pointer Ripples & Sparkle Bursts
        const pointerRipples: PointerRipple[] = [];
        const sparkBursts: SparkBurst[] = [];

        const spawnRippleAt = (x: number, y: number, isClick: boolean) => {
          if (pointerRipples.length > 20) {
            pointerRipples.shift();
          }
          pointerRipples.push({
            x,
            y,
            age: 0,
            maxAge: isClick ? 52 : 34,
            maxRadius: isClick ? 78 : 38,
            color: isClick ? profile.pointerRipplePrimary : VIBEX_HEX.blueLagoon,
            secondaryColor: isClick ? profile.pointerRippleSecondary : VIBEX_HEX.white,
            isClick,
          });

          if (isClick) {
            const burstCount = 6;
            const sparkPalette = [
              VIBEX_HEX.dustyRed,
              VIBEX_HEX.dreamcicle,
              VIBEX_HEX.dandelion,
              VIBEX_HEX.springGreen,
              VIBEX_HEX.blueLagoon,
              VIBEX_HEX.plumPurple,
            ];
            for (let b = 0; b < burstCount; b++) {
              const angle = (Math.PI * 2 * b) / burstCount + Math.random() * 0.4;
              const spd = 1.1 + Math.random() * 1.4;
              sparkBursts.push({
                x,
                y,
                vx: Math.cos(angle) * spd,
                vy: Math.sin(angle) * spd - 0.35,
                age: 0,
                maxAge: 32 + Math.random() * 14,
                radius: 2.2 + Math.random() * 2,
                color: sparkPalette[b % sparkPalette.length],
              });
            }
            if (sparkBursts.length > 48) {
              sparkBursts.splice(0, sparkBursts.length - 48);
            }
          }
        };

        const targetEl = interactionTargetRef?.current || hostEl.parentElement || hostEl;
        let lastMoveTs = 0;

        const onPointerDown = (ev: PointerEvent) => {
          const bounds = hostEl.getBoundingClientRect();
          if (bounds.width <= 0 || bounds.height <= 0) return;
          const localX = ev.clientX - bounds.left;
          const localY = ev.clientY - bounds.top;
          if (localX >= 0 && localX <= bounds.width && localY >= 0 && localY <= bounds.height) {
            spawnRippleAt(localX, localY, true);
          }
        };

        const onPointerMove = (ev: PointerEvent) => {
          const now = performance.now();
          if (now - lastMoveTs < 110) return;
          lastMoveTs = now;
          const bounds = hostEl.getBoundingClientRect();
          if (bounds.width <= 0 || bounds.height <= 0) return;
          const localX = ev.clientX - bounds.left;
          const localY = ev.clientY - bounds.top;
          if (localX >= 0 && localX <= bounds.width && localY >= 0 && localY <= bounds.height) {
            spawnRippleAt(localX, localY, false);
          }
        };

        targetEl.addEventListener('pointerdown', onPointerDown, { passive: true });
        targetEl.addEventListener('pointermove', onPointerMove, { passive: true });
        cleanupPointerListeners = () => {
          targetEl.removeEventListener('pointerdown', onPointerDown);
          targetEl.removeEventListener('pointermove', onPointerMove);
        };

        // 7. ResizeObserver for responsive viewport adaptation
        if (typeof ResizeObserver !== 'undefined') {
          resizeObserver = new ResizeObserver((entries) => {
            if (cancelled || !app) return;
            for (const entry of entries) {
              const nextW = Math.max(240, Math.round(entry.contentRect.width));
              const nextH = Math.max(240, Math.round(entry.contentRect.height));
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

        // 8. Main Animation Ticker
        let elapsed = 0;
        pixiApp.ticker.add((ticker) => {
          const dt = Math.min(ticker.deltaTime, 2.5);
          elapsed += dt;

          // Drift clouds
          for (const c of clouds) {
            c.node.x += c.speedX * dt;
            c.node.y = c.baseY + Math.sin(elapsed * 0.015 + c.bobPhase) * 4;
            if (c.node.x - c.widthEstimate > viewW) {
              c.node.x = -c.widthEstimate;
            }
          }

          // Twinkle stars
          for (const s of stars) {
            const wave = Math.sin(elapsed * s.twinkleSpeed + s.phase);
            s.node.alpha = Math.max(0.15, s.baseAlpha + wave * 0.35);
            const sc = s.baseScale + wave * 0.2;
            s.node.scale.set(sc);
            s.node.rotation += 0.003 * dt * motionScale;
          }

          // Drift petals / leaves
          for (const p of petals) {
            p.node.x += (p.vx + Math.sin(elapsed * p.swayFreq + p.phase) * p.swayAmp) * dt;
            p.node.y += p.vy * dt;
            p.node.rotation += p.rotSpeed * dt;
            if (p.node.y > viewH + 16) {
              p.node.y = -14;
              p.node.x = Math.random() * viewW;
            }
            if (p.node.x < -16) p.node.x = viewW + 14;
            if (p.node.x > viewW + 16) p.node.x = -14;
          }

          // Float musical notes upward with gentle sway
          for (const n of notes) {
            n.node.y += n.vy * dt;
            n.node.x += (n.vx + Math.sin(elapsed * 0.025 + n.phase) * 0.25) * dt;
            n.node.alpha = Math.max(
              0.2,
              n.baseAlpha + Math.sin(elapsed * 0.04 + n.phase) * 0.2
            );
            n.node.rotation = Math.sin(elapsed * 0.02 + n.phase) * 0.14;
            if (n.node.y < -28) {
              n.node.y = viewH + 24;
              n.node.x = 24 + Math.random() * Math.max(40, viewW - 48);
            }
            if (n.node.x < -20) n.node.x = viewW + 16;
            if (n.node.x > viewW + 20) n.node.x = -16;
          }

          // Shimmering ambient water ripples
          waterGraphics.clear();
          for (const r of ambientRipples) {
            r.radius += r.speed * dt;
            if (r.radius > r.maxRadius) {
              r.radius = 4;
            }
            const progress = r.radius / r.maxRadius;
            const alpha = Math.sin(progress * Math.PI) * 0.38;
            if (alpha > 0.02) {
              waterGraphics
                .ellipse(r.x, r.y, r.radius, r.radius * 0.34)
                .stroke({ width: 1.6, color: profile.waterHighlightColor, alpha });
              waterGraphics
                .ellipse(r.x, r.y, r.radius * 0.62, r.radius * 0.2)
                .stroke({ width: 1.2, color: profile.waterRippleColor, alpha: alpha * 0.85 });
            }
          }

          // Interactive pointer ripples & sparkle bursts
          pointerGraphics.clear();
          for (let i = pointerRipples.length - 1; i >= 0; i--) {
            const pr = pointerRipples[i];
            pr.age += dt;
            if (pr.age >= pr.maxAge) {
              pointerRipples.splice(i, 1);
              continue;
            }
            const t = pr.age / pr.maxAge;
            const easeOut = 1 - Math.pow(1 - t, 3);
            const radius = 6 + easeOut * pr.maxRadius;
            const alpha = (1 - t) * (pr.isClick ? 0.72 : 0.36);

            pointerGraphics
              .circle(pr.x, pr.y, radius)
              .stroke({ width: pr.isClick ? 2.6 : 1.5, color: pr.color, alpha });

            if (pr.isClick && t > 0.14) {
              const innerR = Math.max(4, radius * 0.62);
              pointerGraphics
                .circle(pr.x, pr.y, innerR)
                .stroke({ width: 1.8, color: pr.secondaryColor, alpha: alpha * 0.85 });
            }
          }

          for (let i = sparkBursts.length - 1; i >= 0; i--) {
            const sp = sparkBursts[i];
            sp.age += dt;
            if (sp.age >= sp.maxAge) {
              sparkBursts.splice(i, 1);
              continue;
            }
            sp.x += sp.vx * dt;
            sp.y += sp.vy * dt;
            sp.vy += 0.02 * dt;
            const alpha = (1 - sp.age / sp.maxAge) * 0.9;
            pointerGraphics.circle(sp.x, sp.y, sp.radius * (1 - sp.age / sp.maxAge * 0.5)).fill({
              color: sp.color,
              alpha,
            });
          }
        });
      } catch {
        // Graceful fallback if WebGL/Canvas context is unavailable (e.g., headless CI)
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
      {/* Lightweight zero-crash fallback atmosphere when WebGL is unavailable */}
      {fallbackActive && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-55">
          <span
            className="absolute top-6 left-[12%] text-xl font-serif animate-pulse"
            style={{ color: '#F6D781' }}
          >
            ♪
          </span>
          <span
            className="absolute top-20 right-[14%] text-2xl font-serif animate-pulse"
            style={{ color: '#F4607B' }}
          >
            ♫
          </span>
          <span
            className="absolute bottom-24 left-[18%] text-xl font-serif animate-pulse"
            style={{ color: '#78C681' }}
          >
            ♩
          </span>
          <span
            className="absolute bottom-14 right-[20%] text-xl font-serif animate-pulse"
            style={{ color: '#5A9AD6' }}
          >
            𝄞
          </span>
        </div>
      )}
    </div>
  );
};
