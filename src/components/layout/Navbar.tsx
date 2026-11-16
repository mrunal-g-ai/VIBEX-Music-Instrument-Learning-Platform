/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { Flame, ChevronDown, Check, Sparkles } from 'lucide-react';
import { useInstrument } from '../../contexts/InstrumentContext';
import { getAllInstrumentThemes } from '../../theme/instrumentThemes';
import { VibexMentorAvatar } from '../common/VibexMentorAvatar';
import { InstrumentSwitcherModal } from '../theme/InstrumentSwitcherModal';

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
  const { activeInstrument, setActiveInstrument, theme } = useInstrument();
  const allThemes = getAllInstrumentThemes();
  const [isSwitcherOpen, setIsSwitcherOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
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
    { id: 'map', label: 'Map' },
    { id: 'practice', label: 'Practice' },
    { id: 'songs', label: 'Songs' },
    { id: 'profile', label: 'Profile' },
  ];

  return (
    <header
      className="sticky top-0 z-40 w-full backdrop-blur-md border-b transition-colors duration-300"
      style={{
        backgroundColor: theme.navigation.bg,
        borderColor: theme.navigation.border,
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Wordmark with Instrument identity & Quick Switcher Dropdown */}
        <div className="relative flex items-center gap-2" ref={dropdownRef}>
          <button
            onClick={() => onSelectTab('home')}
            className="flex items-center gap-2 text-xl font-extrabold tracking-tight text-white hover:opacity-90 transition-opacity"
          >
            <span
              className="w-2.5 h-2.5 rounded-full shadow-sm animate-pulse"
              style={{ backgroundColor: theme.palette.primary }}
            />
            <span>VIBEX</span>
          </button>

          {/* Instrument Selector Trigger */}
          <button
            onClick={() => setIsSwitcherOpen(!isSwitcherOpen)}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl border text-xs font-mono font-bold transition-all ml-1 hover:brightness-110"
            style={{
              color: theme.palette.primary,
              borderColor: theme.palette.borderMedium,
              backgroundColor: `${theme.palette.primary}20`,
            }}
            title="Switch learning instrument"
          >
            <span>{theme.icon}</span>
            <span>{theme.name}</span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-200 ${
                isSwitcherOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {/* Switcher Dropdown Menu */}
          {isSwitcherOpen && (
            <div
              className="absolute top-full left-0 mt-2 w-64 rounded-2xl p-2.5 shadow-2xl z-50 border animate-in fade-in zoom-in-95 duration-150"
              style={{
                backgroundColor: theme.palette.bgCard,
                borderColor: theme.palette.borderFocus,
                boxShadow: `0 16px 40px -8px ${theme.palette.glow}`,
              }}
            >
              <div className="flex items-center justify-between px-3 py-1 mb-1">
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                  Select Instrument
                </span>
                <button
                  onClick={() => {
                    setIsSwitcherOpen(false);
                    setIsModalOpen(true);
                  }}
                  className="text-[10px] font-mono font-bold hover:underline"
                  style={{ color: theme.palette.primary }}
                >
                  View All
                </button>
              </div>

              <div className="flex flex-col gap-1">
                {allThemes.map((instTheme) => {
                  const isSelected = instTheme.id === activeInstrument;
                  const p = instTheme.palette;

                  return (
                    <button
                      key={instTheme.id}
                      onClick={() => {
                        setActiveInstrument(instTheme.id);
                        setIsSwitcherOpen(false);
                      }}
                      className={`flex items-center justify-between p-2.5 rounded-xl border transition-all text-left ${
                        isSelected ? 'shadow-sm' : 'hover:bg-white/5'
                      }`}
                      style={{
                        backgroundColor: isSelected ? p.bgSurface : 'transparent',
                        borderColor: isSelected ? p.primary : 'transparent',
                      }}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="text-xl">{instTheme.icon}</span>
                        <div>
                          <span className="font-bold text-xs text-white block">
                            {instTheme.name}
                          </span>
                          <span
                            className="text-[10px] font-mono font-semibold"
                            style={{ color: p.primary }}
                          >
                            {instTheme.kingdomName}
                          </span>
                        </div>
                      </div>

                      {isSelected && (
                        <Check className="w-4 h-4" style={{ color: p.primary }} />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className={`relative px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  isActive
                    ? 'text-white'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
                style={{
                  backgroundColor: isActive ? `${theme.palette.primary}22` : undefined,
                  color: isActive ? theme.palette.primary : undefined,
                }}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span
                    className="absolute bottom-1 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full"
                    style={{ backgroundColor: theme.palette.primary }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Tools: Mentor Chip & Streak Counter */}
        <div className="flex items-center gap-3">
          {/* Active Mentor Chip */}
          <div
            className="hidden sm:flex items-center gap-2 px-2.5 py-1 rounded-xl border"
            style={{
              backgroundColor: theme.palette.bgSurface,
              borderColor: theme.palette.borderSubtle,
            }}
          >
            <VibexMentorAvatar size="xs" expression="portrait" />
            <div className="flex flex-col text-left">
              <span className="text-[11px] font-black leading-tight text-white">
                {theme.mentorName}
              </span>
              <span className="text-[9px] font-mono leading-none" style={{ color: theme.palette.textMuted }}>
                {theme.name} Mentor
              </span>
            </div>
          </div>

          {/* Daily Practice Streak */}
          <div
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-mono font-bold"
            style={{
              backgroundColor: `${theme.palette.primary}1A`,
              borderColor: `${theme.palette.primary}4D`,
              color: theme.palette.primary,
            }}
          >
            <Flame className="w-4 h-4 fill-current text-orange-400" />
            <span>{streakCount}d Streak</span>
          </div>
        </div>
      </div>

      <InstrumentSwitcherModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </header>
  );
};
