/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * VIBEX Official 6-Colour Pastel Design System (All non-map sections & lesson screens)
 *
 * Strictly separate from instrument map themes (Piano Kingdom, Guitar Grove,
 * Violin Valley, Bansuri Bay maps remain 100% protected and untouched).
 */

export const VIBEX_PASTEL_PALETTE = {
  warmCream: '#FEE0AF',
  softRose: '#F1B4B1',
  lavender: '#C6A9CE',
  mistyLilac: '#C1BECE',
  warmTaupe: '#C6BEA7',
  sageGreen: '#939F7F',
} as const;

export const VIBEX_PASTEL_SEMANTIC = {
  pageBg: '#FFF7EA', // Light warm cream derived from #FEE0AF
  pageBgWarm: '#FEE0AF',
  surface: '#FFFFFF',
  surfaceCream: '#FFFBF3',
  surfaceLilac: '#F5F2F8',
  primaryAccent: '#C6A9CE',
  primaryAccentDeep: '#7A5B85', // AA contrast on white / cream
  secondaryAccent: '#F1B4B1',
  secondaryAccentDeep: '#B56360',
  successAccent: '#939F7F',
  successAccentDeep: '#556345',
  border: '#C6BEA7',
  textPrimary: '#32282B', // Deep muted warm charcoal
  textSecondary: '#685B60',
} as const;
