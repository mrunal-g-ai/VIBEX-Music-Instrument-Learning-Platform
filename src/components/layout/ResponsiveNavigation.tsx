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
      {/* Tiny Dandelion & Blue Lagoon decorative highlights */}
      <circle cx="40" cy="24" r="3" fill="var(--vibex-dandelion, #F6D781)" opacity="0.9" />
      <circle cx="186" cy="18" r="3.5" fill="var(--vibex-dandelion, #F6D781)" opacity="0.82" />
      <circle cx="118" cy="30" r="2.2" fill="var(--vibex-blue-lagoon, #5A9AD6)" opacity="0.85" />

      {/* Back hill — Blue Lagoon (#5A9AD6) */}
      <path
        d="M0 74 C40 50, 88 58, 130 72 C170 86, 202 58, 232 50 L232 136 L0 136 Z"
        fill="#5A9AD6"
        opacity="0.72"
      />

      {/* Mid-back hill — Spring Green (#78C681) */}
      <path
        d="M0 90 C52 72, 100 98, 158 84 C192 76, 214 82, 232 90 L232 136 L0 136 Z"
        fill="#78C681"
        opacity="0.82"
      />

      {/* Mid-front hill — Dandelion (#F6D781) */}
      <path
        d="M0 106 C48 92, 108 116, 166 100 C196 92, 216 98, 232 104 L232 136 L0 136 Z"
        fill="#F6D781"
        opacity="0.90"
      />

      {/* Foreground wave — Dreamcicle (#F99E85) */}
      <path
        d="M0 118 C54 106, 112 126, 174 112 C202 106, 218 110, 232 115 L232 136 L0 136 Z"
        fill="#F99E85"
        opacity="0.94"
      />

      {/* Front accent hill — Dusty Red (#F4607B) */}
      <path
        d="M0 126 C56 116, 114 133, 178 120 C204 115, 220 118, 232 123 L232 136 L0 136 Z"
        fill="#F4607B"
      />
    </svg>
  </div>
);

/**
 * Desktop & Laptop Persistent Left Vertical Sidebar (>= xl / >= 1280px).
 * Official Plum Purple (#594EAD) sidebar with Dusty Red (#F4607B) -> Dreamcicle (#F99E85) active item.
 */
export const DesktopSidebar: React.FC<{
  currentTab: string;
  onSelectTab: (tab: string) => void;
}> = ({ currentTab, onSelectTab }) => (
  <aside
    aria-label="Primary sidebar navigation"
    className="hidden xl:flex w-[232px] shrink-0 min-h-screen h-screen sticky top-0 flex-col justify-between border-r border-white/15 shadow-[6px_0_26px_rgba(89,78,173,0.22)] z-40 overflow-hidden"
    style={{
      background: 'linear-gradient(180deg, #6559BE 0%, #594EAD 52%, #4B4196 100%)',
    }}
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
              className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-[16px] text-[15px] transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'text-white font-extrabold shadow-[0_8px_20px_rgba(244,96,123,0.38)]'
                  : 'text-white/85 font-bold hover:text-white hover:bg-white/12 active:scale-[0.99]'
              }`}
              style={
                isActive
                  ? {
                      background: 'linear-gradient(135deg, #F4607B 0%, #F99E85 100%)',
                    }
                  : undefined
              }
            >
              <Icon
                className="w-5 h-5 shrink-0"
                strokeWidth={isActive ? 2.5 : 2}
              />
              <span className="truncate">{item.label}</span>
              {isActive && (
                <span className="ml-auto w-2 h-2 rounded-full bg-[#F6D781] shrink-0" />
              )}
            </button>
          );
        })}
      </nav>
    </div>

    {/* Bottom Official 6-Colour Wavy Hills */}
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
      className="pointer-events-auto max-w-[440px] md:max-w-[560px] mx-auto backdrop-blur-xl rounded-[26px] shadow-[0_10px_28px_rgba(89,78,173,0.34)] border border-white/20 px-2 sm:px-3 py-1.5 flex items-center justify-between gap-1 sm:gap-2"
      style={{
        background: 'linear-gradient(135deg, rgba(89, 78, 173, 0.96) 0%, rgba(101, 89, 190, 0.96) 100%)',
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
                ? 'text-white shadow-[0_4px_14px_rgba(244,96,123,0.40)]'
                : 'text-white/80 hover:text-white hover:bg-white/12 active:scale-95'
            }`}
            style={
              isActive
                ? {
                    background: 'linear-gradient(135deg, #F4607B 0%, #F99E85 100%)',
                  }
                : undefined
            }
          >
            <Icon
              className="w-[19px] h-[19px] sm:w-5 sm:h-5 shrink-0"
              strokeWidth={isActive ? 2.5 : 2}
            />
            <span
              className={`text-[10px] sm:text-[11px] leading-tight tracking-tight whitespace-nowrap ${
                isActive ? 'font-extrabold text-white' : 'font-semibold text-white/80'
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
