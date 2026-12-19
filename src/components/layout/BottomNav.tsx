/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Home, MapPinned, Music, Disc3, User } from 'lucide-react';

interface BottomNavProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'map', label: 'Map', icon: MapPinned },
  { id: 'practice', label: 'Practice', icon: Music },
  { id: 'songs', label: 'Songs', icon: Disc3 },
  { id: 'profile', label: 'Profile', icon: User },
] as const;

export const BottomNav: React.FC<BottomNavProps> = ({
  currentTab,
  onSelectTab,
}) => {
  return (
    <div
      className="xl:hidden fixed bottom-0 inset-x-0 z-40 px-3 sm:px-6 pt-1 pointer-events-none"
      style={{
        paddingBottom: 'calc(env(safe-area-inset-bottom, 0px) + 0.75rem)',
      }}
    >
      <nav
        aria-label="Primary navigation"
        className="pointer-events-auto max-w-[440px] md:max-w-[580px] mx-auto backdrop-blur-xl rounded-[28px] shadow-[0_10px_28px_rgba(89,78,173,0.34)] border border-white/20 px-2 sm:px-3 py-1.5 flex items-center justify-between gap-1 sm:gap-2"
        style={{
          background: 'linear-gradient(135deg, rgba(89, 78, 173, 0.96) 0%, rgba(101, 89, 190, 0.96) 100%)',
        }}
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex-1 min-w-0 flex flex-col items-center justify-center gap-0.5 py-2 px-1.5 sm:px-3 rounded-[20px] transition-all duration-200 cursor-pointer ${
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
                  isActive
                    ? 'font-extrabold text-white'
                    : 'font-semibold text-white/80'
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
};
