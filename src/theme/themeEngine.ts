/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { InstrumentType } from '../types/vibex';
import { InstrumentTheme } from '../types/theme';
import { getInstrumentTheme } from './instrumentThemes';
import { VIBEX_OFFICIAL_COLORS, CLAY_SHADOWS } from './vibexBrandTheme';

export function getCssVariablesForTheme(theme: InstrumentTheme): Record<string, string> {
  const p = theme.palette;
  const b = theme.buttons;
  const n = theme.navigation;

  return {
    // Official VIBEX 6-Colour Brand Tokens
    '--vibex-dusty-red': VIBEX_OFFICIAL_COLORS.dustyRed,
    '--vibex-dreamcicle': VIBEX_OFFICIAL_COLORS.dreamcicle,
    '--vibex-dandelion': VIBEX_OFFICIAL_COLORS.dandelion,
    '--vibex-spring-green': VIBEX_OFFICIAL_COLORS.springGreen,
    '--vibex-blue-lagoon': VIBEX_OFFICIAL_COLORS.blueLagoon,
    '--vibex-plum-purple': VIBEX_OFFICIAL_COLORS.plumPurple,

    // Supporting Neutrals
    '--vibex-warm-white': VIBEX_OFFICIAL_COLORS.warmWhite,
    '--vibex-soft-cloud': VIBEX_OFFICIAL_COLORS.softCloud,
    '--vibex-pure-surface': VIBEX_OFFICIAL_COLORS.pureSurface,
    '--vibex-deep-text': VIBEX_OFFICIAL_COLORS.deepText,
    '--vibex-deep-text-muted': VIBEX_OFFICIAL_COLORS.deepTextMuted,

    // Claymorphism Shadow Tokens
    '--clay-shadow-card': CLAY_SHADOWS.card,
    '--clay-shadow-card-hover': CLAY_SHADOWS.cardHover,
    '--clay-shadow-btn-primary': CLAY_SHADOWS.btnPrimary,
    '--clay-shadow-btn-secondary': CLAY_SHADOWS.btnSecondary,
    '--clay-shadow-btn-lagoon': CLAY_SHADOWS.btnLagoon,
    '--clay-shadow-btn-dreamcicle': CLAY_SHADOWS.btnDreamcicle,
    '--clay-shadow-btn-neutral': CLAY_SHADOWS.btnNeutral,
    '--clay-shadow-inset': CLAY_SHADOWS.inset,
    '--clay-shadow-pill': CLAY_SHADOWS.pill,
    '--clay-shadow-node': CLAY_SHADOWS.node,

    // Standard Theme Semantic Tokens
    '--theme-primary': p.primary,
    '--theme-secondary': p.secondary,
    '--theme-accent': p.accentPink || VIBEX_OFFICIAL_COLORS.dreamcicle,
    '--theme-bg-main': p.bgMain,
    '--theme-bg-card': p.bgCard,
    '--theme-bg-surface': p.bgSurface,
    '--theme-bg-surface-hover': p.bgSurfaceHover,
    '--theme-bg-surface-active': p.bgSurfaceActive,
    '--theme-text-primary': p.textPrimary,
    '--theme-text-secondary': p.textSecondary,
    '--theme-text-muted': p.textMuted,
    '--theme-text-inverse': p.textInverse,
    '--theme-border-subtle': p.borderSubtle,
    '--theme-border-medium': p.borderMedium,
    '--theme-border-focus': p.borderFocus,
    '--theme-success': p.success,
    '--theme-warning': p.warning,
    '--theme-error': p.error,
    '--theme-glow': p.glow,

    // Button tokens
    '--theme-btn-primary-bg': b.primaryBg,
    '--theme-btn-primary-text': b.primaryText,
    '--theme-btn-primary-hover': b.primaryHoverBg,
    '--theme-btn-secondary-bg': b.secondaryBg,
    '--theme-btn-secondary-text': b.secondaryText,
    '--theme-btn-secondary-border': b.secondaryBorder,

    // Navigation tokens
    '--theme-nav-bg': n.bg,
    '--theme-nav-border': n.border,
    '--theme-nav-active': n.activeColor,
    '--theme-nav-inactive': n.inactiveColor,

    // Legacy token bridging
    '--bg-main': p.bgMain,
    '--surface-navy': p.bgCard,
    '--surface-slate': p.bgSurface,
    '--border-slate': p.borderMedium,
    '--text-white': p.textPrimary,
    '--text-muted': p.textMuted,
    '--brand-violet': b.primaryBg,
    '--highlight-lavender': VIBEX_OFFICIAL_COLORS.plumPurple,
    '--accent-coral': VIBEX_OFFICIAL_COLORS.dreamcicle,
    '--accent-mint': VIBEX_OFFICIAL_COLORS.springGreen,
  };
}

/**
 * Injects CSS variables onto document.documentElement and body
 */
export function applyThemeToDom(instrument: InstrumentType): InstrumentTheme {
  const theme = getInstrumentTheme(instrument);
  if (typeof document === 'undefined') return theme;

  const root = document.documentElement;
  const variables = getCssVariablesForTheme(theme);

  Object.entries(variables).forEach(([key, value]) => {
    root.style.setProperty(key, value);
  });

  root.setAttribute('data-instrument', instrument);
  root.setAttribute('data-kingdom', theme.kingdomId);
  root.setAttribute('data-mentor', theme.mentor);

  if (document.body) {
    document.body.style.backgroundColor = theme.palette.bgMain;
    document.body.style.color = theme.palette.textPrimary;
  }

  return theme;
}
