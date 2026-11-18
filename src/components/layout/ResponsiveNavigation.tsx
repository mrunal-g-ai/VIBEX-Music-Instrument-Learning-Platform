/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Home, MapPinned, Music, Disc3, User } from 'lucide-react';
import { VIBEXLogo } from '../common/VIBEXLogo';

export type NavTabId =
  | 'home'
  | 'map'
  | 'practice'
  | 'songs'
  | 'achievements'
  | 'profile';

export interface NavItemConfig {
  id: NavTabId;
  label: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}

/**
 * Mobile & Tablet (< xl) 5-item bottom dock navigation list.
 */
export const NAV_ITEMS: readonly NavItemConfig[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'map', label: 'Map', icon: MapPinned },
  { id: 'practice', label: 'Practice', icon: Music },
  { id: 'songs', label: 'Songs', icon: Disc3 },
  { id: 'profile', label: 'Profile', icon: User },
] as const;

/**
 * Laptop & Desktop (>= xl) 5-item vertical sidebar navigation list:
 * Home, Map, Practice, Songs, Profile.
 */
export const DESKTOP_SIDEBAR_NAV_ITEMS: readonly NavItemConfig[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'map', label: 'Map', icon: MapPinned },
  { id: 'practice', label: 'Practice', icon: Music },
  { id: 'songs', label: 'Songs', icon: Disc3 },
  { id: 'profile', label: 'Profile', icon: User },
] as const;

export interface ResponsiveNavigationProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
  children?: React.ReactNode;
}

/**
 * Playful layered 6-colour wavy hills illustration anchoring the bottom of the
 * desktop Plum Purple sidebar (official palette: Plum Purple, Blue Lagoon,
 * Spring Green, Dandelion, Dreamcicle, Dusty Red).
 */
const SidebarWavyHills: React.FC = () => (
  <div
    className="relative w-full h-32 shrink-0 pointer-events-none select-none overflow-hidden"
    aria-hidden="true"
  >
    <svg
      viewBox="0 0 232 136"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full block"
      preserveAspectRatio="none"
    >
      {/* Subtle twinkling Dandelion stars */}
      <circle cx="38" cy="20" r="2.5" fill="#F6D781" opacity="0.88" />
      <circle cx="188" cy="14" r="3" fill="#F6D781" opacity="0.92" />
      <circle cx="118" cy="26" r="2" fill="#FFFFFF" opacity="0.68" />
      <path
        d="M72 18 L74 24 L80 26 L74 28 L72 34 L70 28 L64 26 L70 24 Z"
        fill="#F6D781"
        opacity="0.88"
      />
      <path
        d="M156 22 L157.5 26.5 L162 28 L157.5 29.5 L156 34 L154.5 29.5 L150 28 L154.5 26.5 Z"
        fill="#FFFFFF"
        opacity="0.74"
      />

      {/* Back hill — Blue Lagoon */}
      <path
        d="M0 70 C38 44, 84 54, 126 68 C168 82, 200 54, 232 46 L232 136 L0 136 Z"
        fill="#5A9AD6"
        opacity="0.94"
      />

      {/* Mid-back hill — Spring Green */}
      <path
        d="M0 86 C44 66, 96 90, 146 74 C184 62, 210 70, 232 80 L232 136 L0 136 Z"
        fill="#78C681"
        opacity="0.96"
      />

      {/* Mid hill — Dandelion */}
      <path
        d="M0 100 C52 82, 100 108, 158 92 C192 83, 214 88, 232 96 L232 136 L0 136 Z"
        fill="#F6D781"
        opacity="0.96"
      />

      {/* Foreground wave — Dreamcicle */}
      <path
        d="M0 112 C48 98, 108 122, 166 106 C196 98, 216 104, 232 110 L232 136 L0 136 Z"
        fill="#F99E85"
      />

      {/* Front accent hill — Dusty Red */}
      <path
        d="M0 124 C56 114, 114 132, 178 118 C204 113, 220 116, 232 121 L232 136 L0 136 Z"
        fill="#F4607B"
      />
    </svg>
  </div>
);

/**
 * Desktop & Laptop Persistent Left Vertical Sidebar (>= xl / >= 1280px).
 * Renders locked VIBEXLogo, exact 5 nav items (Home, Map, Practice, Songs, Profile), and 6-colour wavy hills.
 */
export const DesktopSidebar: React.FC<{
  currentTab: string;
  onSelectTab: (tab: string) => void;
}> = ({ currentTab, onSelectTab }) => (
  <aside
    aria-label="Primary sidebar navigation"
    className="hidden xl:flex w-[232px] shrink-0 bg-gradient-to-b from-[#4B4199] via-[#594EAD] to-[#463B8F] min-h-screen h-screen sticky top-0 flex-col justify-between border-r border-white/15 shadow-[8px_0_32px_rgba(32,22,82,0.28)] z-40 overflow-hidden"
  >
    {/* Top Brand + 5 Nav Items */}
    <div className="flex flex-col px-4 pt-6">
      <button
        type="button"
        onClick={() => onSelectTab('home')}
        className="flex items-center justify-center pb-5 mb-5 border-b border-white/15 transition-transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
        aria-label="Go to VIBEX Home"
      >
        <VIBEXLogo layout="stacked" size="md" showSubtitle tone="light" />
      </button>

      <nav aria-label="Sidebar sections" className="flex flex-col gap-2">
        {DESKTOP_SIDEBAR_NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive =
            currentTab === item.id ||
            (currentTab === 'achievements' && item.id === 'profile');

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-[17px] text-[15px] transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'text-white font-extrabold shadow-[0_6px_18px_rgba(244,96,123,0.42)] scale-[1.01]'
                  : 'text-white/82 font-bold hover:text-white hover:bg-white/10 active:scale-[0.99]'
              }`}
              style={
                isActive
                  ? {
                      background: 'linear-gradient(135deg, #F4607B 0%, #F99E85 100%)',
                      boxShadow:
                        '0 6px 18px rgba(244, 96, 123, 0.42), inset 0 1.5px 0 rgba(255, 255, 255, 0.45)',
                    }
                  : undefined
              }
            >
              <Icon
                className="w-5 h-5 shrink-0"
                strokeWidth={isActive ? 2.6 : 2.1}
              />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>

    {/* Bottom Playful Official 6-Colour Wavy Hills */}
    <SidebarWavyHills />
  </aside>
);

/**
 * Mobile & Tablet Floating Plum Purple Bottom Navigation Bar (< xl / < 1280px).
 * Exact 5 items: Home, Map, Practice, Songs, Profile.
 */
export const MobileTabletBottomDock: React.FC<{
  currentTab: string;
  onSelectTab: (tab: string) => void;
}> = ({ currentTab, onSelectTab }) => (
  <div
    className="xl:hidden fixed bottom-0 inset-x-0 z-40 px-3 sm:px-6 pt-1 pointer-events-none"
    style={{
      paddingBottom: 'calc(env(safe-area-inset-bottom, 0px) + 0.65rem)',
    }}
  >
    <nav
      aria-label="Primary bottom navigation"
      className="pointer-events-auto max-w-[440px] md:max-w-[560px] mx-auto bg-[#594EAD]/96 backdrop-blur-xl rounded-[26px] shadow-[0_12px_32px_rgba(45,38,84,0.36)] border border-white/18 px-2 sm:px-3 py-1.5 flex items-center justify-between gap-1 sm:gap-2"
      style={{
        boxShadow:
          '0 12px 32px rgba(45, 38, 84, 0.36), inset 0 1.5px 0 rgba(255, 255, 255, 0.24)',
      }}
    >
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const isActive =
          currentTab === item.id ||
          (currentTab === 'achievements' && item.id === 'profile');

        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelectTab(item.id)}
            aria-current={isActive ? 'page' : undefined}
            className={`relative flex-1 min-w-0 flex flex-col items-center justify-center gap-0.5 py-1.5 sm:py-2 px-1.5 sm:px-3 rounded-[19px] transition-all duration-200 cursor-pointer ${
              isActive
                ? '-translate-y-0.5 text-white'
                : 'text-white/82 hover:text-white hover:bg-white/10 active:scale-95'
            }`}
            style={
              isActive
                ? {
                    background: 'linear-gradient(135deg, #F4607B 0%, #F99E85 100%)',
                    boxShadow:
                      '0 6px 16px rgba(244, 96, 123, 0.44), inset 0 1.5px 0 rgba(255, 255, 255, 0.48)',
                  }
                : undefined
            }
          >
            <Icon
              className="w-[19px] h-[19px] sm:w-5 sm:h-5 shrink-0"
              strokeWidth={isActive ? 2.6 : 2.1}
            />
            <span
              className={`text-[10px] sm:text-[11px] leading-tight tracking-tight whitespace-nowrap ${
                isActive ? 'font-extrabold text-white' : 'font-semibold text-white/82'
              }`}
            >
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  </div>
);

/**
 * Unified Responsive Navigation Shell:
 * - Mobile & Tablet (< xl): Plum Purple rounded 5-item Bottom Navigation Bar
 * - Laptop & Desktop (>= xl): Persistent Plum Purple 5-item Left Vertical Sidebar
 */
export const ResponsiveNavigation: React.FC<ResponsiveNavigationProps> = ({
  currentTab,
  onSelectTab,
  children,
}) => {
  return (
    <div className="min-h-[100dvh] w-full xl:flex">
      <DesktopSidebar currentTab={currentTab} onSelectTab={onSelectTab} />
      <div className="flex-1 min-w-0 flex flex-col min-h-[100dvh]">
        {children}
      </div>
      <MobileTabletBottomDock currentTab={currentTab} onSelectTab={onSelectTab} />
    </div>
  );
};
