/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { InstrumentType } from './vibex';
import { KingdomId } from './kingdomAdventure';

export type MentorId = 'vibe' | 'echo';

export interface PaletteTokens {
  // Official palette hexes
  primary: string;
  secondary: string;
  accentPink?: string;
  accentBlue?: string;
  accentPurple?: string;
  accent?: string;
  deepPurple?: string;
  deepBlue?: string;
  deepOlive?: string;
  darkIndigo?: string;
  blue?: string;
  natureGreen?: string;
  teal?: string;
  mauve?: string;
  rose?: string;
  lightPink?: string;
  wheat?: string;
  salmon?: string;
  earthBrown?: string;
  cyan?: string;
  orange?: string;
  // Official 6-colour VIBEX tokens
  dustyRed?: string;
  dreamcicle?: string;
  dandelion?: string;
  springGreen?: string;
  blueLagoon?: string;
  plumPurple?: string;

  // Semantic surfaces & backgrounds
  bgMain: string;
  bgCard: string;
  bgSurface: string;
  bgSurfaceHover: string;
  bgSurfaceActive: string;

  // Semantic text colors
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  textInverse: string;

  // Semantic borders
  borderSubtle: string;
  borderMedium: string;
  borderFocus: string;

  // Feedback states
  success: string;
  warning: string;
  error: string;
  info: string;

  // Visual effects
  glow: string;
  accentGradient: string;
  cardGradient: string;
}

export interface ButtonTheme {
  primaryBg: string;
  primaryText: string;
  primaryHoverBg: string;
  primaryShadow: string;
  secondaryBg: string;
  secondaryText: string;
  secondaryBorder: string;
  secondaryHoverBg: string;
}

export interface CardTheme {
  bg: string;
  border: string;
  hoverBorder: string;
  shadow: string;
}

export interface NavTheme {
  bg: string;
  border: string;
  activeColor: string;
  inactiveColor: string;
}

export interface InstrumentTheme {
  id: InstrumentType;
  name: string;
  icon: string;
  kingdomId: KingdomId;
  kingdomName: string;
  tagline: string;
  mentor: MentorId;
  mentorName: 'Vibe' | 'Echo';
  mentorRole: string;
  mentorAvatar: string;
  mentorChibi: string;
  mentorTagline: string;
  palette: PaletteTokens;
  buttons: ButtonTheme;
  cards: CardTheme;
  navigation: NavTheme;
  environmentName: string;
  environmentDescription: string;
}
