/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { InstrumentType } from '../types/vibex';
import { InstrumentTheme, PaletteTokens } from '../types/theme';

/**
 * OFFICIAL VIBEX SIX-COLOUR BRAND PALETTE
 * Centralized design-token source of truth for the COMPLETE VIBEX application
 * and all four musical fantasy environments (Piano, Guitar, Violin, Bansuri).
 */
export const VIBEX_OFFICIAL_COLORS = {
  dustyRed: '#F4607B',    // Primary vibrant action, active states, floral highlights
  dreamcicle: '#F99E85',  // Warm sunset accent, cottages, secondary warmth
  dandelion: '#F6D781',   // Magical golden sunlight, sparkles, warm pathways
  springGreen: '#78C681', // Lush hills, foliage, positive feedback & harmony
  blueLagoon: '#5A9AD6',  // Enchanted rivers, waterfalls, info & secondary action
  plumPurple: '#594EAD',  // Brand depth, royal architecture, headings & structure

  // Supporting Neutrals for Readability, Shadows, Highlights & Depth
  warmWhite: '#FFFBF7',
  softCloud: '#F6F4FC',
  pureSurface: '#FFFFFF',
  deepText: '#2D2654',
  deepTextMuted: '#625B84',
  softBorder: 'rgba(89, 78, 173, 0.16)',
} as const;

export const VIBEX_SIX_COLOR_SWATCHES = [
  { name: 'Dusty Red', hex: VIBEX_OFFICIAL_COLORS.dustyRed },
  { name: 'Dreamcicle', hex: VIBEX_OFFICIAL_COLORS.dreamcicle },
  { name: 'Dandelion', hex: VIBEX_OFFICIAL_COLORS.dandelion },
  { name: 'Spring Green', hex: VIBEX_OFFICIAL_COLORS.springGreen },
  { name: 'Blue Lagoon', hex: VIBEX_OFFICIAL_COLORS.blueLagoon },
  { name: 'Plum Purple', hex: VIBEX_OFFICIAL_COLORS.plumPurple },
] as const;

/**
 * Unified Premium Claymorphism Design Tokens & Ambient 3D Shadows
 */
export const CLAY_SHADOWS = {
  card: '8px 12px 24px rgba(89, 78, 173, 0.08), -6px -6px 16px rgba(255, 255, 255, 0.96), inset 1px 1px 2px rgba(255, 255, 255, 0.92)',
  cardHover: '12px 18px 30px rgba(89, 78, 173, 0.14), -8px -8px 20px rgba(255, 255, 255, 1.0), inset 1px 1px 2px rgba(255, 255, 255, 0.96)',
  btnPrimary: '0 5px 0 #C83E59, 0 10px 20px rgba(244, 96, 123, 0.34), inset 0 2px 3px rgba(255, 255, 255, 0.52)',
  btnPrimaryHover: '0 7px 0 #C83E59, 0 14px 26px rgba(244, 96, 123, 0.42), inset 0 2px 4px rgba(255, 255, 255, 0.62)',
  btnPrimaryActive: '0 2px 0 #C83E59, 0 4px 10px rgba(244, 96, 123, 0.24), inset 0 3px 5px rgba(0, 0, 0, 0.18)',
  btnSecondary: '0 4px 0 #42388C, 0 8px 18px rgba(89, 78, 173, 0.28), inset 0 2px 3px rgba(255, 255, 255, 0.45)',
  btnLagoon: '0 4px 0 #3E7AB3, 0 8px 18px rgba(90, 154, 214, 0.32), inset 0 2px 3px rgba(255, 255, 255, 0.55)',
  btnDreamcicle: '0 4px 0 #D6775D, 0 8px 18px rgba(249, 158, 133, 0.32), inset 0 2px 3px rgba(255, 255, 255, 0.55)',
  btnNeutral: '4px 6px 14px rgba(89, 78, 173, 0.08), -3px -3px 10px rgba(255, 255, 255, 0.95), inset 1px 1px 2px rgba(255, 255, 255, 0.88)',
  inset: 'inset 3px 3px 6px rgba(45, 38, 84, 0.10), inset -2px -2px 5px rgba(255, 255, 255, 0.88)',
  pill: '3px 4px 10px rgba(89, 78, 173, 0.08), -2px -2px 8px rgba(255, 255, 255, 0.95), inset 1px 1px 1px rgba(255, 255, 255, 0.92)',
  node: '0 8px 18px rgba(89, 78, 173, 0.18), inset 0 2px 5px rgba(255, 255, 255, 0.82), inset 0 -3px 4px rgba(89, 78, 173, 0.15)',
  nodeActive: '0 0 22px rgba(90, 154, 214, 0.55), 0 8px 18px rgba(244, 96, 123, 0.34), inset 0 2px 5px rgba(255, 255, 255, 0.92)',
} as const;

/**
 * Universal Unified VIBEX Palette Tokens
 * Identical brand identity across ALL 4 instruments (Piano, Guitar, Violin, Bansuri)
 */
export const VIBEX_UNIFIED_PALETTE: PaletteTokens = {
  // Primary semantic slots mapped to Official 6 Colours
  primary: VIBEX_OFFICIAL_COLORS.dustyRed,        // #F4607B
  secondary: VIBEX_OFFICIAL_COLORS.plumPurple,    // #594EAD
  accentPink: VIBEX_OFFICIAL_COLORS.dreamcicle,   // #F99E85
  deepPurple: VIBEX_OFFICIAL_COLORS.plumPurple,   // #594EAD
  natureGreen: VIBEX_OFFICIAL_COLORS.springGreen, // #78C681
  wheat: VIBEX_OFFICIAL_COLORS.dandelion,         // #F6D781
  cyan: VIBEX_OFFICIAL_COLORS.blueLagoon,         // #5A9AD6
  orange: VIBEX_OFFICIAL_COLORS.dreamcicle,       // #F99E85
  blue: VIBEX_OFFICIAL_COLORS.blueLagoon,         // #5A9AD6

  // Named Official 6-Colour Tokens
  dustyRed: VIBEX_OFFICIAL_COLORS.dustyRed,       // #F4607B
  dreamcicle: VIBEX_OFFICIAL_COLORS.dreamcicle,   // #F99E85
  dandelion: VIBEX_OFFICIAL_COLORS.dandelion,     // #F6D781
  springGreen: VIBEX_OFFICIAL_COLORS.springGreen, // #78C681
  blueLagoon: VIBEX_OFFICIAL_COLORS.blueLagoon,   // #5A9AD6
  plumPurple: VIBEX_OFFICIAL_COLORS.plumPurple,   // #594EAD

  // Surfaces & backgrounds
  bgMain: VIBEX_OFFICIAL_COLORS.warmWhite,        // #FFFBF7
  bgCard: VIBEX_OFFICIAL_COLORS.softCloud,        // #F6F4FC
  bgSurface: VIBEX_OFFICIAL_COLORS.pureSurface,   // #FFFFFF
  bgSurfaceHover: '#EFEBFB',
  bgSurfaceActive: '#E6E1F8',

  // Typography
  textPrimary: VIBEX_OFFICIAL_COLORS.deepText,       // #2D2654
  textSecondary: VIBEX_OFFICIAL_COLORS.deepTextMuted,// #625B84
  textMuted: '#736D94',
  textInverse: '#FFFFFF',

  // Borders & Dividers
  borderSubtle: 'rgba(89, 78, 173, 0.16)',
  borderMedium: 'rgba(244, 96, 123, 0.28)',
  borderFocus: VIBEX_OFFICIAL_COLORS.dustyRed,

  // Feedback
  success: VIBEX_OFFICIAL_COLORS.springGreen,     // #78C681
  warning: VIBEX_OFFICIAL_COLORS.dandelion,       // #F6D781
  error: VIBEX_OFFICIAL_COLORS.dustyRed,          // #F4607B
  info: VIBEX_OFFICIAL_COLORS.blueLagoon,         // #5A9AD6

  // Visual effects
  glow: 'rgba(244, 96, 123, 0.26)',
  accentGradient: 'linear-gradient(135deg, #F4607B 0%, #F99E85 35%, #5A9AD6 70%, #594EAD 100%)',
  cardGradient: 'linear-gradient(145deg, #FFFBF7 0%, #F6F4FC 100%)',
};

/**
 * Common Clay Buttons Theme
 */
const VIBEX_CLAY_BUTTONS = {
  primaryBg: VIBEX_OFFICIAL_COLORS.dustyRed,
  primaryText: '#FFFFFF',
  primaryHoverBg: '#E44E6A',
  primaryShadow: CLAY_SHADOWS.btnPrimary,
  secondaryBg: VIBEX_OFFICIAL_COLORS.plumPurple,
  secondaryText: '#FFFFFF',
  secondaryBorder: 'rgba(89, 78, 173, 0.35)',
  secondaryHoverBg: '#4C4299',
};

/**
 * Common Clay Cards Theme
 */
const VIBEX_CLAY_CARDS = {
  bg: VIBEX_OFFICIAL_COLORS.softCloud,
  border: 'rgba(89, 78, 173, 0.16)',
  hoverBorder: VIBEX_OFFICIAL_COLORS.dustyRed,
  shadow: CLAY_SHADOWS.card,
};

/**
 * Common Clay Navigation Theme
 */
const VIBEX_CLAY_NAVIGATION = {
  bg: 'rgba(255, 251, 247, 0.94)',
  border: 'rgba(89, 78, 173, 0.16)',
  activeColor: VIBEX_OFFICIAL_COLORS.dustyRed,
  inactiveColor: VIBEX_OFFICIAL_COLORS.deepTextMuted,
};

/**
 * MAP 1 — PIANO KINGDOM
 * Instructor: Vibe
 */
export const PIANO_THEME: InstrumentTheme = {
  id: 'keyboard',
  name: 'Piano',
  icon: '🎹',
  kingdomId: 'piano_kingdom',
  kingdomName: 'Piano Kingdom',
  tagline: 'A magical piano-inspired garden of castles, keyboard bridges, and waterfalls',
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
  environmentName: 'Magical Musical Garden & Grand Piano Castle',
  environmentDescription: 'Giant piano-inspired castle, colourful flower gardens, keyboard-shaped bridges, musical waterfalls, flowing streams, and magical cottages.',
};

/**
 * MAP 2 — GUITAR GROVE
 * Instructor: Vibe
 */
export const GUITAR_THEME: InstrumentTheme = {
  id: 'guitar',
  name: 'Guitar',
  icon: '🎸',
  kingdomId: 'guitar_grove',
  kingdomName: 'Guitar Grove',
  tagline: 'An enchanted musical forest of acoustic landmarks, string bridges, and woodland stages',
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
  environmentName: 'Enchanted Guitar Forest & Distant Concert Stage',
  environmentDescription: 'Guitar-inspired trees, acoustic guitar landmarks, musical string bridges, fretboard pathways, glowing mushrooms, and a distant performance stage.',
};

/**
 * MAP 3 — VIOLIN VALLEY
 * Instructor: Echo
 */
export const VIOLIN_THEME: InstrumentTheme = {
  id: 'violin',
  name: 'Violin',
  icon: '🎻',
  kingdomId: 'violin_valley',
  kingdomName: 'Violin Valley',
  tagline: 'A graceful orchestral valley of mountain peaks, bow bridges, and reflective rivers',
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
  environmentName: 'Orchestral Mountain Valley & Performance Hall',
  environmentDescription: 'Purple and colourful mountain scenery, violin-inspired architecture, bow-shaped bridges, staff-inspired pathways, reflective rivers, and a distant performance hall.',
};

/**
 * MAP 4 — BANSURI BAY
 * Instructor: Echo
 */
export const BANSURI_THEME: InstrumentTheme = {
  id: 'bansuri',
  name: 'Bansuri',
  icon: '🎋',
  kingdomId: 'bansuri_bay',
  kingdomName: 'Bansuri Bay',
  tagline: 'A peaceful Indian musical sanctuary of bamboo forests, lotus ponds, and riverside pavilions',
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
  environmentName: 'Bamboo Forests, Lotus Gardens & Riverside Pavilion',
  environmentDescription: 'Bamboo forests, serene lotus ponds, flowing rivers, bansuri-inspired architecture, bamboo bridges, Indian garden pavilions, and waterfalls.',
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
