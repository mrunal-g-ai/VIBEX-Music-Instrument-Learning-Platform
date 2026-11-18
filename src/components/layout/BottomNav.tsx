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

export const BottomNav: React.FC<BottomNavProps> = ({ currentTab, onSelectTab }) => {
  const items = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'map', label: 'Map', icon: Map },
    { id: 'practice', label: 'Practice', icon: Music },
    { id: 'songs', label: 'Songs', icon: ListMusic },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <nav
      className="md:hidden fixed bottom-0 inset-x-0 z-40 py-2 px-1 flex items-center justify-around transition-colors duration-300"
      style={{
        background: 'rgba(89,78,173,0.85)',
        backdropFilter: 'blur(20px)',
        borderTop: '1px solid rgba(255,255,255,0.2)',
        boxShadow: '0 -4px 20px rgba(0,0,0,0.2)',
      }}
    >
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = currentTab === item.id;
        return (
          <button
            key={item.id}
            onClick={() => onSelectTab(item.id)}
            className="flex flex-col items-center gap-0.5 py-1 px-2 rounded-2xl transition-all"
            style={{
              color: isActive ? '#FFFFFF' : 'rgba(255,255,255,0.55)',
            }}
          >
            <div
              className="p-1.5 rounded-full transition-all"
              style={{
                backgroundColor: isActive ? 'rgba(244,96,123,0.85)' : 'transparent',
                boxShadow: isActive ? '0 2px 10px rgba(244,96,123,0.5)' : 'none',
                transform: isActive ? 'scale(1.1)' : 'scale(1)',
              }}
            >
              <Icon className="w-4 h-4" />
            </div>
            <span
              className="text-[9px] font-bold tracking-tight whitespace-nowrap"
              style={{ opacity: isActive ? 1 : 0.7 }}
            >
              {item.label.toUpperCase()}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
