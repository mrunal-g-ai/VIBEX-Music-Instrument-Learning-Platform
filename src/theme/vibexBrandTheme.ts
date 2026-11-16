/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { InstrumentType } from '../types/vibex';
import { InstrumentTheme, PaletteTokens } from '../types/theme';

/**
 * OFFICIAL VIBEX UNIFIED BRAND PALETTE
 * Uploaded reference: pink, magenta, lime, purple, and peach
 */
export const VIBEX_OFFICIAL_COLORS = {
  softPink: '#EC8EB0',      // Brand surfaces & soft highlights
  berryMagenta: '#CA2D64',  // Primary actions, active states, important highlights
  mutedLime: '#76773D',     // Progress indicators, positive feedback & nature elements
  royalPlum: '#71286D',     // Headings, typography & visual depth
  warmPeach: '#CB696A',     // Secondary actions, illustrations & supporting accents

  // Supporting Neutrals
  warmWhite: '#FFF5F6',
  softBlush: '#FCE7ED',
  lightLavender: '#F5E9F1',
  warmCream: '#F7EBDD',
  deepNeutral: '#493947',
} as const;

/**
 * Unified Claymorphism Design Tokens & Shadows
 */
export const CLAY_SHADOWS = {
  card: '8px 8px 18px rgba(113, 40, 109, 0.08), -6px -6px 14px rgba(255, 255, 255, 0.95), inset 1px 1px 2px rgba(255, 255, 255, 0.9)',
  cardHover: '12px 12px 24px rgba(113, 40, 109, 0.12), -8px -8px 18px rgba(255, 255, 255, 1.0), inset 1px 1px 2px rgba(255, 255, 255, 0.95)',
  btnPrimary: '0 5px 0 #9E1F4C, 0 10px 18px rgba(202, 45, 100, 0.32), inset 0 2px 3px rgba(255, 255, 255, 0.45)',
  btnPrimaryHover: '0 6px 0 #9E1F4C, 0 12px 22px rgba(202, 45, 100, 0.4), inset 0 2px 3px rgba(255, 255, 255, 0.55)',
  btnPrimaryActive: '0 2px 0 #9E1F4C, 0 4px 8px rgba(202, 45, 100, 0.25), inset 0 3px 5px rgba(0, 0, 0, 0.25)',
  btnSecondary: '0 4px 0 #A84D4E, 0 8px 16px rgba(203, 105, 106, 0.25), inset 0 2px 3px rgba(255, 255, 255, 0.4)',
  btnNeutral: '4px 4px 10px rgba(113, 40, 109, 0.07), -3px -3px 8px rgba(255, 255, 255, 0.95), inset 1px 1px 2px rgba(255, 255, 255, 0.85)',
  inset: 'inset 3px 3px 6px rgba(73, 57, 71, 0.14), inset -2px -2px 5px rgba(255, 255, 255, 0.85)',
  pill: '3px 3px 8px rgba(113, 40, 109, 0.08), -2px -2px 6px rgba(255, 255, 255, 0.95), inset 1px 1px 1px rgba(255, 255, 255, 0.9)',
  node: '0 6px 14px rgba(113, 40, 109, 0.18), inset 0 2px 4px rgba(255, 255, 255, 0.75), inset 0 -3px 4px rgba(113, 40, 109, 0.12)',
} as const;

/**
 * Universal Unified VIBEX Palette Tokens
 * Used across ALL 4 instruments
 */
export const VIBEX_UNIFIED_PALETTE: PaletteTokens = {
  primary: VIBEX_OFFICIAL_COLORS.berryMagenta, // #CA2D64
  secondary: VIBEX_OFFICIAL_COLORS.warmPeach,   // #CB696A
  accentPink: VIBEX_OFFICIAL_COLORS.softPink,   // #EC8EB0
  deepPurple: VIBEX_OFFICIAL_COLORS.royalPlum,  // #71286D
  natureGreen: VIBEX_OFFICIAL_COLORS.mutedLime, // #76773D
  wheat: VIBEX_OFFICIAL_COLORS.warmCream,       // #F7EBDD

  // Surfaces & backgrounds
  bgMain: VIBEX_OFFICIAL_COLORS.warmWhite,       // #FFF5F6 (soft warm clay base)
  bgCard: VIBEX_OFFICIAL_COLORS.softBlush,       // #FCE7ED (soft clay card)
  bgSurface: VIBEX_OFFICIAL_COLORS.lightLavender, // #F5E9F1
  bgSurfaceHover: '#EEDCE9',
  bgSurfaceActive: '#E5CDDD',

  // Typography
  textPrimary: VIBEX_OFFICIAL_COLORS.royalPlum,   // #71286D
  textSecondary: VIBEX_OFFICIAL_COLORS.deepNeutral, // #493947
  textMuted: '#7E687A',
  textInverse: VIBEX_OFFICIAL_COLORS.warmWhite,   // #FFF5F6

  // Borders & Dividers
  borderSubtle: 'rgba(236, 142, 176, 0.35)',
  borderMedium: 'rgba(202, 45, 100, 0.30)',
  borderFocus: VIBEX_OFFICIAL_COLORS.berryMagenta,

  // Feedback
  success: VIBEX_OFFICIAL_COLORS.mutedLime,       // #76773D
  warning: VIBEX_OFFICIAL_COLORS.warmPeach,       // #CB696A
  error: VIBEX_OFFICIAL_COLORS.berryMagenta,      // #CA2D64
  info: VIBEX_OFFICIAL_COLORS.royalPlum,          // #71286D

  // Visual effects
  glow: 'rgba(202, 45, 100, 0.22)',
  accentGradient: 'linear-gradient(135deg, #CA2D64 0%, #EC8EB0 50%, #CB696A 100%)',
  cardGradient: 'linear-gradient(145deg, #FFF5F6 0%, #FCE7ED 100%)',
};

/**
 * Common Clay Buttons Theme
 */
const VIBEX_CLAY_BUTTONS = {
  primaryBg: VIBEX_OFFICIAL_COLORS.berryMagenta,
  primaryText: VIBEX_OFFICIAL_COLORS.warmWhite,
  primaryHoverBg: '#B32456',
  primaryShadow: CLAY_SHADOWS.btnPrimary,
  secondaryBg: VIBEX_OFFICIAL_COLORS.warmPeach,
  secondaryText: VIBEX_OFFICIAL_COLORS.warmWhite,
  secondaryBorder: 'rgba(203, 105, 106, 0.4)',
  secondaryHoverBg: '#BC5C5D',
};

/**
 * Common Clay Cards Theme
 */
const VIBEX_CLAY_CARDS = {
  bg: VIBEX_OFFICIAL_COLORS.softBlush,
  border: 'rgba(236, 142, 176, 0.35)',
  hoverBorder: VIBEX_OFFICIAL_COLORS.berryMagenta,
  shadow: CLAY_SHADOWS.card,
};

/**
 * Common Clay Navigation Theme
 */
const VIBEX_CLAY_NAVIGATION = {
  bg: 'rgba(255, 245, 246, 0.94)',
  border: 'rgba(236, 142, 176, 0.40)',
  activeColor: VIBEX_OFFICIAL_COLORS.berryMagenta,
  inactiveColor: '#7E687A',
};

/**
 * PIANO KINGDOM THEME
 * Palette: Official Unified VIBEX Palette
 * Mentor: Vibe (Female AI Mentor)
 */
export const PIANO_THEME: InstrumentTheme = {
  id: 'keyboard',
  name: 'Piano',
  icon: '🎹',
  kingdomId: 'piano_kingdom',
  kingdomName: 'Piano Kingdom',
  tagline: 'Step across enchanted piano-key bridges to the Grand Piano Castle',
  mentor: 'vibe',
  mentorName: 'Vibe',
  mentorRole: 'Your AI Piano Mentor',
  mentorAvatar: '/assets/characters/vibe-portrait.png',
  mentorChibi: '/assets/characters/vibe-chibi.png',
  mentorTagline: 'Friendly, energetic and supportive. Let’s make the keys sing! ♫',
  palette: VIBEX_UNIFIED_PALETTE,
  buttons: VIBEX_CLAY_BUTTONS,
  cards: VIBEX_CLAY_CARDS,
  navigation: VIBEX_CLAY_NAVIGATION,
  environmentName: 'Floral Waterfalls & Grand Piano Castle',
  environmentDescription: 'A lush fantasy kingdom of blossoming musical flora, piano-key bridges, and water lilies.',
};

/**
 * GUITAR GROVE THEME
 * Palette: Official Unified VIBEX Palette
 * Mentor: Vibe (Female AI Mentor)
 */
export const GUITAR_THEME: InstrumentTheme = {
  id: 'guitar',
  name: 'Guitar',
  icon: '🎸',
  kingdomId: 'guitar_grove',
  kingdomName: 'Guitar Grove',
  tagline: 'Strum through enchanted woodlands to the Concert Stage',
  mentor: 'vibe',
  mentorName: 'Vibe',
  mentorRole: 'Your AI Guitar Mentor',
  mentorAvatar: '/assets/characters/vibe-portrait.png',
  mentorChibi: '/assets/characters/vibe-chibi.png',
  mentorTagline: 'Energetic rhythm guide. Keep your wrist arched and strings ringing! 🎸',
  palette: VIBEX_UNIFIED_PALETTE,
  buttons: VIBEX_CLAY_BUTTONS,
  cards: VIBEX_CLAY_CARDS,
  navigation: VIBEX_CLAY_NAVIGATION,
  environmentName: 'Acoustic Canopies & Festival Concert Stage',
  environmentDescription: 'An enchanted forest with guitar-shaped trees, string bridges, and fretboard pathways.',
};

/**
 * VIOLIN VALLEY THEME
 * Palette: Official Unified VIBEX Palette
 * Mentor: Echo (Male AI Mentor)
 */
export const VIOLIN_THEME: InstrumentTheme = {
  id: 'violin',
  name: 'Violin',
  icon: '🎻',
  kingdomId: 'violin_valley',
  kingdomName: 'Violin Valley',
  tagline: 'Ascend the cantabile staves to the Philharmonic Hall',
  mentor: 'echo',
  mentorName: 'Echo',
  mentorRole: 'Your AI Violin Mentor',
  mentorAvatar: '/assets/characters/echo-portrait.png',
  mentorChibi: '/assets/characters/echo-chibi.png',
  mentorTagline: 'Calm, focused, and precise. Let your bow glide with pure cantabile expression. 🎻',
  palette: VIBEX_UNIFIED_PALETTE,
  buttons: VIBEX_CLAY_BUTTONS,
  cards: VIBEX_CLAY_CARDS,
  navigation: VIBEX_CLAY_NAVIGATION,
  environmentName: 'Twilight Musical Forest & Orchestral Hall',
  environmentDescription: 'An atmospheric alpine valley with violin-inspired architecture and arched bow bridges.',
};

/**
 * BANSURI BAY THEME
 * Palette: Official Unified VIBEX Palette
 * Mentor: Echo (Male AI Mentor)
 */
export const BANSURI_THEME: InstrumentTheme = {
  id: 'bansuri',
  name: 'Bansuri',
  icon: '🎋',
  kingdomId: 'bansuri_bay',
  kingdomName: 'Bansuri Bay',
  tagline: 'Flow along the sacred river to the Sunset Sangeet Mandap',
  mentor: 'echo',
  mentorName: 'Echo',
  mentorRole: 'Your AI Bansuri Mentor',
  mentorAvatar: '/assets/characters/echo-portrait.png',
  mentorChibi: '/assets/characters/echo-chibi.png',
  mentorTagline: 'Deep breath control and steady swara meditation. Find the soul in every note. 🎋',
  palette: VIBEX_UNIFIED_PALETTE,
  buttons: VIBEX_CLAY_BUTTONS,
  cards: VIBEX_CLAY_CARDS,
  navigation: VIBEX_CLAY_NAVIGATION,
  environmentName: 'Bamboo Estuaries & Sunset Sangeet Mandap',
  environmentDescription: 'A tranquil Indian musical landscape of sacred golden waters, bamboo groves, and ancient stone ghats.',
};

export const INSTRUMENT_THEMES: Record<InstrumentType, InstrumentTheme> = {
  keyboard: PIANO_THEME,
  guitar: GUITAR_THEME,
  violin: VIOLIN_THEME,
  bansuri: BANSURI_THEME,
};

export function getInstrumentTheme(instrument: InstrumentType): InstrumentTheme {
  return INSTRUMENT_THEMES[instrument] || INSTRUMENT_THEMES.keyboard;
}

export function getAllInstrumentThemes(): InstrumentTheme[] {
  return [PIANO_THEME, GUITAR_THEME, VIOLIN_THEME, BANSURI_THEME];
}
