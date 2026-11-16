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
    // Official VIBEX Brand Tokens
    '--vibex-pink': VIBEX_OFFICIAL_COLORS.softPink,
    '--vibex-magenta': VIBEX_OFFICIAL_COLORS.berryMagenta,
    '--vibex-lime': VIBEX_OFFICIAL_COLORS.mutedLime,
    '--vibex-plum': VIBEX_OFFICIAL_COLORS.royalPlum,
    '--vibex-peach': VIBEX_OFFICIAL_COLORS.warmPeach,
    '--vibex-warm-white': VIBEX_OFFICIAL_COLORS.warmWhite,
    '--vibex-soft-blush': VIBEX_OFFICIAL_COLORS.softBlush,
    '--vibex-light-lavender': VIBEX_OFFICIAL_COLORS.lightLavender,
    '--vibex-warm-cream': VIBEX_OFFICIAL_COLORS.warmCream,
    '--vibex-deep-neutral': VIBEX_OFFICIAL_COLORS.deepNeutral,

    // Claymorphism Shadow Tokens
    '--clay-shadow-card': CLAY_SHADOWS.card,
    '--clay-shadow-card-hover': CLAY_SHADOWS.cardHover,
    '--clay-shadow-btn-primary': CLAY_SHADOWS.btnPrimary,
    '--clay-shadow-btn-secondary': CLAY_SHADOWS.btnSecondary,
    '--clay-shadow-btn-neutral': CLAY_SHADOWS.btnNeutral,
    '--clay-shadow-inset': CLAY_SHADOWS.inset,
    '--clay-shadow-pill': CLAY_SHADOWS.pill,
    '--clay-shadow-node': CLAY_SHADOWS.node,

    // Standard Theme Semantic Tokens
    '--theme-primary': p.primary,
    '--theme-secondary': p.secondary,
    '--theme-accent': p.accentPink || VIBEX_OFFICIAL_COLORS.softPink,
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
    '--highlight-lavender': p.accentPink || VIBEX_OFFICIAL_COLORS.softPink,
    '--accent-coral': p.secondary,
    '--accent-mint': p.success,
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

  // Set all CSS variables on root
  Object.entries(variables).forEach(([key, value]) => {
    root.style.setProperty(key, value);
  });

  // Set theme data attributes and classes
  root.setAttribute('data-instrument', instrument);
  root.setAttribute('data-theme', 'vibex_unified');

  // Remove existing instrument class names and add current
  ['theme-keyboard', 'theme-guitar', 'theme-violin', 'theme-bansuri'].forEach((cls) => {
    root.classList.remove(cls);
  });
  root.classList.add(`theme-${instrument}`);

  // Apply root background color and text
  document.body.style.backgroundColor = theme.palette.bgMain;
  document.body.style.color = theme.palette.textPrimary;

  return theme;
}
