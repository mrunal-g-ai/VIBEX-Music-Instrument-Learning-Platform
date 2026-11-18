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
        boxShadow: '0 4px 16px rgba(113, 40, 109, 0.05)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Wordmark with Instrument identity & Quick Switcher Dropdown */}
        <div className="relative flex items-center gap-3" ref={dropdownRef}>
          <button
            onClick={() => onSelectTab('home')}
            className="flex items-center gap-2 text-xl font-black tracking-tight transition-transform hover:scale-[1.02]"
            style={{ color: theme.palette.textPrimary }}
          >
            <span
              className="w-2.5 h-2.5 rounded-full shadow-sm animate-pulse"
              style={{ backgroundColor: theme.palette.primary }}
            />
            <span className="tracking-tighter">VIBEX</span>
          </button>

          {/* Instrument Selector Trigger - Clay Pill */}
          <button
            onClick={() => setIsSwitcherOpen(!isSwitcherOpen)}
            className="clay-pill flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-mono font-bold transition-all hover:scale-105"
            style={{
              color: '#FFFFFF',
              borderColor: 'rgba(255, 255, 255, 0.28)',
              backgroundColor: 'rgba(255, 255, 255, 0.16)',
            }}
            title="Switch learning instrument"
          >
            <span className="text-sm">{theme.icon}</span>
            <span>{theme.name}</span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-200 ${
                isSwitcherOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {/* Switcher Dropdown Menu - Clay Card */}
          {isSwitcherOpen && (
            <div
              className="clay-card absolute top-full left-0 mt-2 w-64 rounded-3xl p-3 shadow-2xl z-50 border animate-in fade-in zoom-in-95 duration-150"
              style={{
                backgroundColor: 'rgba(89, 78, 173, 0.96)',
                backdropFilter: 'blur(20px)',
                borderColor: 'rgba(255, 255, 255, 0.25)',
              }}
            >
              <div className="flex items-center justify-between px-3 py-1 mb-2">
                <span
                  className="text-[10px] font-mono uppercase tracking-wider font-bold"
                  style={{ color: theme.palette.textMuted }}
                >
                  Select Instrument
                </span>
                <button
                  onClick={() => {
                    setIsSwitcherOpen(false);
                    setIsModalOpen(true);
                  }}
                  className="text-[10px] font-mono font-bold hover:underline"
                  style={{ color: '#F6D781' }}
                >
                  View All
                </button>
              </div>

              <div className="flex flex-col gap-1.5">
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
                      className={`flex items-center justify-between p-2.5 rounded-2xl border transition-all text-left ${
                        isSelected
                          ? 'shadow-sm font-bold'
                          : 'hover:bg-white/15'
                      }`}
                      style={{
                        backgroundColor: isSelected ? 'rgba(244, 96, 123, 0.25)' : 'transparent',
                        borderColor: isSelected ? p.primary : 'transparent',
                      }}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="text-xl">{instTheme.icon}</span>
                        <div>
                          <span
                            className="font-bold text-xs block"
                            style={{ color: '#FFFFFF' }}
                          >
                            {instTheme.name}
                          </span>
                          <span
                            className="text-[10px] font-mono font-semibold"
                            style={{ color: '#F6D781' }}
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

        {/* Desktop Navigation Links - Clay Pills */}
        <nav className="hidden md:flex items-center gap-1.5">
          {navItems.map((item) => {
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className={`relative px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  isActive
                    ? 'shadow-md scale-105'
                    : 'hover:bg-white/15'
                }`}
                style={{
                  backgroundColor: isActive ? theme.palette.primary : 'transparent',
                  color: isActive ? theme.palette.textInverse : theme.palette.textPrimary,
                  boxShadow: isActive ? '0 4px 12px rgba(244, 96, 123, 0.36)' : undefined,
                }}
              >
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Tools: Mentor Chip & Streak Counter */}
        <div className="flex items-center gap-3">
          {/* Active Mentor Chip */}
          <div
            className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full border clay-pill"
            style={{
              backgroundColor: theme.palette.bgSurface,
              borderColor: theme.palette.borderSubtle,
            }}
          >
            <VibexMentorAvatar size="xs" expression="portrait" />
            <div className="flex flex-col text-left">
              <span
                className="text-[11px] font-black leading-tight"
                style={{ color: theme.palette.textPrimary }}
              >
                {theme.mentorName}
              </span>
              <span
                className="text-[9px] font-mono leading-none"
                style={{ color: theme.palette.textMuted }}
              >
                {theme.name} Mentor
              </span>
            </div>
          </div>

          {/* Daily Practice Streak */}
          <div
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-mono font-bold clay-pill"
            style={{
              backgroundColor: 'rgba(249, 158, 133, 0.16)',
              borderColor: 'rgba(249, 158, 133, 0.45)',
              color: theme.palette.textPrimary,
            }}
          >
            <Flame className="w-4 h-4 fill-current text-[#F99E85]" />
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
