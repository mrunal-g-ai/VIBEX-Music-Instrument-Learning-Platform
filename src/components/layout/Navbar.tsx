/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { Flame, ChevronDown, Check } from 'lucide-react';
import { useInstrument } from '../../contexts/InstrumentContext';
import { InstrumentType } from '../../types/vibex';

const INSTRUMENT_DETAILS: Record<InstrumentType, { name: string; accent: string; icon: string }> = {
  guitar: { name: 'Guitar', accent: '#FF8066', icon: '🎸' },
  keyboard: { name: 'Keyboard', accent: '#8067FF', icon: '🎹' },
  violin: { name: 'Violin', accent: '#E889A5', icon: '🎻' },
  bansuri: { name: 'Bansuri', accent: '#54D6C3', icon: '🎋' },
};

const ALL_INSTRUMENTS: { id: InstrumentType; name: string; icon: string; accent: string }[] = [
  { id: 'guitar', name: 'Guitar', icon: '🎸', accent: '#FF8066' },
  { id: 'keyboard', name: 'Keyboard', icon: '🎹', accent: '#8067FF' },
  { id: 'violin', name: 'Violin', icon: '🎻', accent: '#E889A5' },
  { id: 'bansuri', name: 'Bansuri', icon: '🎋', accent: '#54D6C3' },
];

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
  const { activeInstrument, setActiveInstrument } = useInstrument();
  const instDetails = INSTRUMENT_DETAILS[activeInstrument] || INSTRUMENT_DETAILS.guitar;
  const [isSwitcherOpen, setIsSwitcherOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsSwitcherOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'learn', label: 'Learn' },
    { id: 'practice', label: 'Practice' },
    { id: 'map', label: 'Map' },
    { id: 'songs', label: 'Songs' },
    { id: 'profile', label: 'Profile' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#151725]/95 backdrop-blur-md border-b border-[#303348]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Wordmark with Instrument identity & Quick Switcher Dropdown */}
        <div className="relative flex items-center gap-2" ref={dropdownRef}>
          <button
            onClick={() => onSelectTab('home')}
            className="flex items-center gap-2 text-xl font-extrabold tracking-tight text-[#F6F4FF] hover:opacity-90 transition-opacity"
          >
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: instDetails.accent }} />
            <span>VIBEX</span>
          </button>

          {/* Instrument Selector Trigger */}
          <button
            onClick={() => setIsSwitcherOpen(!isSwitcherOpen)}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-mono font-bold transition-all ml-1 hover:brightness-110"
            style={{
              color: instDetails.accent,
              borderColor: `${instDetails.accent}4D`,
              backgroundColor: `${instDetails.accent}20`,
            }}
            title="Switch learning instrument"
          >
            <span>{instDetails.icon}</span>
            <span>{instDetails.name}</span>
            <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isSwitcherOpen ? 'rotate-180' : ''}`} />
          </button>

          {/* Switcher Dropdown Menu */}
          {isSwitcherOpen && (
            <div className="absolute top-full left-0 mt-2 w-56 bg-[#151725] border border-[#303348] rounded-2xl p-2 shadow-2xl z-50 animate-in fade-in zoom-in-95 duration-150">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#A9A8BA] px-3 py-1 block">
                Select Instrument
              </span>
              <div className="flex flex-col gap-1 mt-1">
                {ALL_INSTRUMENTS.map((inst) => {
                  const isSelected = inst.id === activeInstrument;
                  return (
                    <button
                      key={inst.id}
                      onClick={() => {
                        setActiveInstrument(inst.id);
                        setIsSwitcherOpen(false);
                      }}
                      className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all text-left ${
                        isSelected
                          ? 'bg-[#1D2032] text-white shadow-sm'
                          : 'text-[#A9A8BA] hover:text-[#F6F4FF] hover:bg-[#1D2032]/60'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="text-base">{inst.icon}</span>
                        <span style={{ color: isSelected ? inst.accent : undefined }}>{inst.name}</span>
                      </div>
                      {isSelected && (
                        <Check className="w-4 h-4" style={{ color: inst.accent }} />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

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
