/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Home, Map, Music, ListMusic, User } from 'lucide-react';

interface BottomNavProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'map', label: 'Map', icon: Map },
  { id: 'practice', label: 'Practice', icon: Music },
  { id: 'songs', label: 'Songs', icon: ListMusic },
  { id: 'profile', label: 'Profile', icon: User },
] as const;

export const BottomNav: React.FC<BottomNavProps> = ({
  currentTab,
  onSelectTab,
}) => {
  return (
    <div
      className="md:hidden fixed bottom-0 inset-x-0 z-40 px-3 pt-1 pb-[env(safe-area-inset-bottom)] pointer-events-none"
      style={{
        paddingBottom: 'calc(env(safe-area-inset-bottom, 0px) + 0.65rem)',
      }}
    >
      <nav
        aria-label="Primary navigation"
        className="pointer-events-auto max-w-[460px] mx-auto bg-white/95 backdrop-blur-xl rounded-[28px] shadow-[0_10px_30px_rgba(56,39,117,0.32)] border border-white/80 px-2 py-1.5 flex items-center justify-between gap-1"
        style={{
          boxShadow:
            '0 10px 30px rgba(56, 39, 117, 0.32), inset 0 2px 0 rgba(255, 255, 255, 0.96)',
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
              className={`relative flex-1 min-w-0 flex flex-col items-center justify-center gap-0.5 py-2 px-1.5 rounded-2xl transition-all duration-200 cursor-pointer ${
                isActive
                  ? '-translate-y-0.5 text-white'
                  : 'text-[#594EAD] hover:bg-[#594EAD]/8 active:scale-95'
              }`}
              style={
                isActive
                  ? {
                      background:
                        'linear-gradient(135deg, #F4607B 0%, #F99E85 100%)',
                      boxShadow:
                        '0 6px 14px rgba(244, 96, 123, 0.42), inset 0 1.5px 0 rgba(255, 255, 255, 0.5)',
                    }
                  : undefined
              }
            >
              <Icon
                className="w-[18px] h-[18px] shrink-0"
                strokeWidth={isActive ? 2.5 : 2.2}
              />
              <span
                className={`text-[10px] leading-tight tracking-tight whitespace-nowrap ${
                  isActive
                    ? 'font-extrabold text-white'
                    : 'font-bold text-[#594EAD]'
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
