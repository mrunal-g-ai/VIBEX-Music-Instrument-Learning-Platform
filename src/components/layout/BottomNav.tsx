/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Home, BookOpen, Zap, User, MapPin } from 'lucide-react';
import { useInstrument } from '../../contexts/InstrumentContext';

interface BottomNavProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentTab, onSelectTab }) => {
  const { theme } = useInstrument();

  const items = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'learn', label: 'Learn', icon: BookOpen },
    { id: 'practice', label: 'Practice', icon: Zap },
    { id: 'map', label: 'Map', icon: MapPin },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <nav
      className="md:hidden fixed bottom-0 inset-x-0 z-40 backdrop-blur-md border-t py-2 px-3 flex items-center justify-around transition-colors duration-300"
      style={{
        backgroundColor: theme.navigation.bg,
        borderColor: theme.navigation.border,
        boxShadow: '0 -4px 16px rgba(113, 40, 109, 0.06)',
      }}
    >
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = currentTab === item.id;
        return (
          <button
            key={item.id}
            onClick={() => onSelectTab(item.id)}
            className="flex flex-col items-center gap-1 py-1 px-2.5 rounded-2xl transition-all"
            style={{
              color: isActive ? theme.palette.primary : theme.palette.textMuted,
            }}
          >
            <div
              className={`p-1.5 rounded-full transition-all ${
                isActive ? 'scale-110 shadow-sm clay-pill' : ''
              }`}
              style={{
                backgroundColor: isActive ? theme.palette.primary : 'transparent',
                color: isActive ? theme.palette.textInverse : undefined,
              }}
            >
              <Icon className="w-4 h-4" />
            </div>
            <span
              className={`text-[10px] font-bold tracking-tight whitespace-nowrap ${
                isActive ? 'font-black' : ''
              }`}
            >
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
