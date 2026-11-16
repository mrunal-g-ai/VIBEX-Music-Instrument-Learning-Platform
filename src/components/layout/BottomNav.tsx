/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Home, Zap, Music, User, MapPin } from 'lucide-react';
import { useInstrument } from '../../contexts/InstrumentContext';

interface BottomNavProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentTab, onSelectTab }) => {
  const { theme } = useInstrument();

  const items = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'map', label: 'Map', icon: MapPin },
    { id: 'practice', label: 'Practice', icon: Zap },
    { id: 'songs', label: 'Songs', icon: Music },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <nav
      className="md:hidden fixed bottom-0 inset-x-0 z-40 backdrop-blur-md border-t py-2 px-3 flex items-center justify-around transition-colors duration-300"
      style={{
        backgroundColor: theme.navigation.bg,
        borderColor: theme.navigation.border,
      }}
    >
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = currentTab === item.id;
        return (
          <button
            key={item.id}
            onClick={() => onSelectTab(item.id)}
            className="flex flex-col items-center gap-1 py-1 px-2.5 rounded-lg transition-all"
            style={{
              color: isActive ? theme.palette.primary : theme.palette.textMuted,
            }}
          >
            <div
              className={`p-1 rounded-xl transition-all ${
                isActive ? 'scale-110 shadow-sm' : ''
              }`}
              style={{
                backgroundColor: isActive ? `${theme.palette.primary}20` : 'transparent',
              }}
            >
              <Icon className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-bold tracking-tight whitespace-nowrap">
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
