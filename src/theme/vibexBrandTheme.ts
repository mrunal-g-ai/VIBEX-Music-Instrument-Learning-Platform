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
  mintGreen: '#78C681',   // Success states, selected controls, progress indicators
  coralOrange: '#F4607B', // Primary action buttons, active highlights, interactive elements
  deepNavy: '#594EAD',    // Primary brand colour, navigation, dark backgrounds, headings
  lemonCream: '#F6D781',  // Light surfaces, lesson cards, highlighted content
  plumPink: '#F99E85',    // Secondary accents, selected categories, badges

  // Backward-compatible aliases mapped to the 5-colour palette
  dustyRed: '#F4607B',
  dreamcicle: '#F99E85',
  dandelion: '#F6D781',
  springGreen: '#78C681',
  blueLagoon: '#5A9AD6',
  plumPurple: '#594EAD',

  // Supporting Neutrals for Readability, Shadows, Highlights & Depth
  warmWhite: '#F6D781',
  softCloud: '#F7F9FC',
  pureSurface: '#FFFFFF',
  deepText: '#594EAD',
  deepTextMuted: '#4A6687',
  softBorder: 'rgba(24, 59, 99, 0.16)',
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
  card: '8px 12px 24px rgba(10, 26, 46, 0.35), inset 0 1px 0 rgba(255,255,255,0.25)',
  cardHover: '12px 18px 32px rgba(10, 26, 46, 0.45), inset 0 1px 0 rgba(255,255,255,0.35)',
  btnPrimary: '0 5px 0 #C44A31, 0 10px 20px rgba(242, 107, 79, 0.34), inset 0 2px 3px rgba(255, 255, 255, 0.45)',
  btnPrimaryHover: '0 7px 0 #C44A31, 0 14px 26px rgba(242, 107, 79, 0.42), inset 0 2px 4px rgba(255, 255, 255, 0.55)',
  btnPrimaryActive: '0 2px 0 #C44A31, 0 4px 10px rgba(242, 107, 79, 0.24), inset 0 3px 5px rgba(0, 0, 0, 0.18)',
  btnSecondary: '0 4px 0 #7E2B54, 0 8px 18px rgba(168, 63, 115, 0.28), inset 0 2px 3px rgba(255, 255, 255, 0.4)',
  btnLagoon: '0 4px 0 #4FA07C, 0 8px 18px rgba(121, 201, 165, 0.32), inset 0 2px 3px rgba(255, 255, 255, 0.45)',
  btnDreamcicle: '0 4px 0 #C44A31, 0 8px 18px rgba(242, 107, 79, 0.32), inset 0 2px 3px rgba(255, 255, 255, 0.45)',
  btnNeutral: '4px 6px 14px rgba(10, 26, 46, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.3)',
  inset: 'inset 3px 3px 6px rgba(24, 59, 99, 0.25), inset -2px -2px 5px rgba(255, 255, 255, 0.18)',
  pill: '3px 4px 12px rgba(10, 26, 46, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.3)',
  node: '0 8px 18px rgba(10, 26, 46, 0.25), inset 0 2px 5px rgba(255, 255, 255, 0.6), inset 0 -3px 4px rgba(24, 59, 99, 0.25)',
  nodeActive: '0 0 22px rgba(121, 201, 165, 0.55), 0 8px 18px rgba(242, 107, 79, 0.34), inset 0 2px 5px rgba(255, 255, 255, 0.92)',
} as const;

/**
 * Universal Unified VIBEX Palette Tokens
 * Identical brand identity across ALL 4 instruments (Piano, Guitar, Violin, Bansuri)
 */
export const VIBEX_UNIFIED_PALETTE: PaletteTokens = {
  // Primary semantic slots mapped to Official 6 Colours
  primary: VIBEX_OFFICIAL_COLORS.dustyRed,        // #F4607B
  secondary: VIBEX_OFFICIAL_COLORS.plumPurple,    // #594EAD
  accentPink: VIBEX_OFFICIAL_COLORS.dreamcicle,   // #F4607B
  deepPurple: VIBEX_OFFICIAL_COLORS.plumPurple,   // #594EAD
  natureGreen: VIBEX_OFFICIAL_COLORS.springGreen, // #78C681
  wheat: VIBEX_OFFICIAL_COLORS.dandelion,         // #F6D781
  cyan: VIBEX_OFFICIAL_COLORS.blueLagoon,         // #78C681
  orange: VIBEX_OFFICIAL_COLORS.dreamcicle,       // #F4607B
  blue: VIBEX_OFFICIAL_COLORS.blueLagoon,         // #78C681

  // Named Official 6-Colour Tokens
  dustyRed: VIBEX_OFFICIAL_COLORS.dustyRed,       // #F4607B
  dreamcicle: VIBEX_OFFICIAL_COLORS.dreamcicle,   // #F4607B
  dandelion: VIBEX_OFFICIAL_COLORS.dandelion,     // #F6D781
  springGreen: VIBEX_OFFICIAL_COLORS.springGreen, // #78C681
  blueLagoon: VIBEX_OFFICIAL_COLORS.blueLagoon,   // #78C681
  plumPurple: VIBEX_OFFICIAL_COLORS.plumPurple,   // #594EAD

  // Surfaces & backgrounds
  bgMain: '#F6D781',                              // #F6D781 (Lemon Cream)
  bgCard: 'rgba(255, 255, 255, 0.92)',            // clean white card surface
  bgSurface: 'rgba(255, 248, 214, 0.94)',         // subtle Lemon Cream surface
  bgSurfaceHover: 'rgba(255,255,255,0.22)',
  bgSurfaceActive: 'rgba(255,255,255,0.28)',

  // Typography
  textPrimary: '#FFFFFF',
  textSecondary: 'rgba(255,255,255,0.85)',
  textMuted: 'rgba(255,255,255,0.7)',
  textInverse: '#FFFFFF',

  // Borders & Dividers
  borderSubtle: 'rgba(255,255,255,0.2)',
  borderMedium: 'rgba(255,255,255,0.28)',
  borderFocus: VIBEX_OFFICIAL_COLORS.dustyRed,

  // Feedback
  success: VIBEX_OFFICIAL_COLORS.springGreen,     // #78C681
  warning: VIBEX_OFFICIAL_COLORS.dandelion,       // #F6D781
  error: VIBEX_OFFICIAL_COLORS.dustyRed,          // #F4607B
  info: VIBEX_OFFICIAL_COLORS.blueLagoon,         // #78C681

  // Visual effects
  glow: 'rgba(244, 96, 123, 0.26)',
  accentGradient: 'linear-gradient(135deg, #F4607B 0%, #F4607B 35%, #78C681 70%, #594EAD 100%)',
  cardGradient: 'linear-gradient(145deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.10) 100%)',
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
  bg: 'rgba(255,255,255,0.15)',
  border: 'rgba(255,255,255,0.25)',
  hoverBorder: VIBEX_OFFICIAL_COLORS.dustyRed,
  shadow: CLAY_SHADOWS.card,
};

/**
 * Common Clay Navigation Theme
 */
const VIBEX_CLAY_NAVIGATION = {
  bg: 'rgba(89,78,173,0.85)',
  border: 'rgba(255,255,255,0.2)',
  activeColor: VIBEX_OFFICIAL_COLORS.dustyRed,
  inactiveColor: 'rgba(255,255,255,0.6)',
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
