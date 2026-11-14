/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Flame } from 'lucide-react';
import { useInstrument } from '../../contexts/InstrumentContext';
import { InstrumentType } from '../../types/vibex';

const INSTRUMENT_DETAILS: Record<InstrumentType, { name: string; accent: string }> = {
  guitar: { name: 'Guitar', accent: '#FF8066' },
  keyboard: { name: 'Keyboard', accent: '#8067FF' },
  violin: { name: 'Violin', accent: '#E889A5' },
  bansuri: { name: 'Bansuri', accent: '#54D6C3' },
};

interface NavbarProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
  streakCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  onSelectTab,
  streakCount,
}) => {
  const { activeInstrument } = useInstrument();
  const instDetails = INSTRUMENT_DETAILS[activeInstrument] || INSTRUMENT_DETAILS.guitar;

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'learn', label: 'Learn' },
    { id: 'practice', label: 'Practice' },
    { id: 'songs', label: 'Songs' },
    { id: 'profile', label: 'Profile' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#151725]/95 backdrop-blur-md border-b border-[#303348]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Wordmark with Instrument identity */}
        <button
          onClick={() => onSelectTab('home')}
          className="flex items-center gap-2 text-xl font-extrabold tracking-tight text-[#F6F4FF] hover:opacity-90 transition-opacity"
        >
          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: instDetails.accent }} />
          <span>VIBEX</span>
          <span 
            className="text-[10px] font-mono uppercase px-2 py-0.5 rounded border font-bold ml-1"
            style={{ color: instDetails.accent, borderColor: `${instDetails.accent}4D`, backgroundColor: `${instDetails.accent}33` }}
          >
            {instDetails.name}
          </span>
        </button>

        {/* Clean text navigation links: Home, Learn, Practice, Songs, Profile */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          {navItems.map((item) => {
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className={`transition-all px-3.5 py-1 rounded-xl text-sm ${
                  isActive
                    ? 'border border-white/80 text-white font-semibold'
                    : 'text-[#A9A8BA] hover:text-[#F6F4FF]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Daily Streak Counter */}
        <div className="flex items-center gap-1.5 px-3.5 py-1.5 bg-[#0D0E17] rounded-full border border-[#303348] text-xs font-mono">
          <Flame className="w-3.5 h-3.5 text-[#FF8066]" />
          <span className="font-bold text-[#F6F4FF]">{streakCount || 7} Days</span>
        </div>
      </div>
    </header>
  );
};
