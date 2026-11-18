/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import {
  Flame,
  ChevronDown,
  Check,
  Home,
  Map,
  Music,
  ListMusic,
  User,
  Music2,
} from 'lucide-react';
import { useInstrument } from '../../contexts/InstrumentContext';
import { useAuth } from '../../contexts/AuthContext';
import { getAllInstrumentThemes } from '../../theme/instrumentThemes';
import {
  OfficialMentorSprite,
  getMentorForInstrument,
} from '../common/OfficialMentorSprite';
import { InstrumentSwitcherModal } from '../theme/InstrumentSwitcherModal';

interface NavbarProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
  streakCount: number;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'map', label: 'Map', icon: Map },
  { id: 'practice', label: 'Practice', icon: Music },
  { id: 'songs', label: 'Songs', icon: ListMusic },
  { id: 'profile', label: 'Profile', icon: User },
] as const;

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  onSelectTab,
  streakCount,
}) => {
  const { activeInstrument, setActiveInstrument, theme } = useInstrument();
  const { onboardingData } = useAuth();
  const allThemes = getAllInstrumentThemes();
  const [isSwitcherOpen, setIsSwitcherOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const activeMentor = getMentorForInstrument(activeInstrument);
  const userName = onboardingData?.name?.trim() || 'Learner';
  const userInitial = userName[0]?.toUpperCase() || 'L';

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setIsSwitcherOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header
      className={`${
        currentTab === 'home' ? 'hidden md:block' : 'block'
      } sticky top-0 z-40 w-full backdrop-blur-xl border-b transition-colors duration-300`}
      style={{
        background:
          'linear-gradient(90deg, rgba(72, 60, 148, 0.90) 0%, rgba(89, 78, 173, 0.88) 52%, rgba(114, 88, 186, 0.88) 100%)',
        borderColor: 'rgba(255, 255, 255, 0.22)',
        boxShadow:
          '0 10px 28px rgba(42, 30, 96, 0.28), inset 0 -1px 0 rgba(255, 255, 255, 0.14)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Left: VIBEX Brand Logo + Active Instrument Chip */}
        <div className="relative flex items-center gap-2.5 sm:gap-3" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => onSelectTab('home')}
            className="flex items-center gap-2 text-xl font-black tracking-tight text-white transition-transform hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
          >
            <span
              className="w-8 h-8 rounded-xl flex items-center justify-center shadow-md shrink-0"
              style={{
                background: 'linear-gradient(135deg, #F4607B 0%, #F99E85 100%)',
                boxShadow:
                  '0 4px 12px rgba(244, 96, 123, 0.45), inset 0 1.5px 0 rgba(255, 255, 255, 0.5)',
              }}
            >
              <Music2 className="w-4 h-4 text-white" strokeWidth={2.6} />
            </span>
            <span className="tracking-tight text-white drop-shadow-sm">
              VIBEX
            </span>
          </button>

          {/* Active Instrument Chip */}
          <button
            type="button"
            onClick={() => setIsSwitcherOpen(!isSwitcherOpen)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-bold text-white transition-all hover:bg-white/25 active:scale-95 cursor-pointer"
            style={{
              background: 'rgba(255, 255, 255, 0.16)',
              borderColor: 'rgba(255, 255, 255, 0.30)',
              boxShadow:
                '0 4px 12px rgba(34, 24, 80, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.35)',
            }}
            title="Switch learning instrument"
          >
            <span className="text-sm leading-none">{theme.icon}</span>
            <span className="whitespace-nowrap">{theme.name}</span>
            <ChevronDown
              className={`w-3.5 h-3.5 text-white/85 transition-transform duration-200 ${
                isSwitcherOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {/* Instrument Switcher Dropdown */}
          {isSwitcherOpen && (
            <div
              className="absolute top-full left-0 mt-2.5 w-64 rounded-[24px] p-3 z-50 border"
              style={{
                background: 'rgba(255, 249, 253, 0.98)',
                backdropFilter: 'blur(20px)',
                borderColor: 'rgba(255, 255, 255, 0.92)',
                boxShadow:
                  '0 18px 42px rgba(42, 28, 96, 0.36), inset 0 2px 0 rgba(255, 255, 255, 1)',
              }}
            >
              <div className="flex items-center justify-between px-2.5 py-1 mb-2">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#625B84]">
                  Switch Instrument
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setIsSwitcherOpen(false);
                    setIsModalOpen(true);
                  }}
                  className="text-[11px] font-extrabold text-[#F4607B] hover:underline cursor-pointer"
                >
                  View All
                </button>
              </div>

              <div className="flex flex-col gap-1.5">
                {allThemes.map((instTheme) => {
                  const isSelected = instTheme.id === activeInstrument;

                  return (
                    <button
                      key={instTheme.id}
                      type="button"
                      onClick={() => {
                        setActiveInstrument(instTheme.id);
                        setIsSwitcherOpen(false);
                      }}
                      className={`flex items-center justify-between p-2.5 rounded-2xl border transition-all text-left cursor-pointer ${
                        isSelected
                          ? 'bg-[#F4607B]/12 border-[#F4607B] shadow-sm'
                          : 'bg-transparent border-transparent hover:bg-[#594EAD]/8'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="text-xl leading-none">
                          {instTheme.icon}
                        </span>
                        <div>
                          <span className="font-extrabold text-xs block text-[#2D2654]">
                            {instTheme.name}
                          </span>
                          <span className="text-[10px] font-semibold text-[#625B84]">
                            {instTheme.kingdomName}
                          </span>
                        </div>
                      </div>

                      {isSelected && (
                        <span
                          className="w-5 h-5 rounded-full flex items-center justify-center text-white"
                          style={{
                            background:
                              'linear-gradient(135deg, #F4607B 0%, #F99E85 100%)',
                          }}
                        >
                          <Check className="w-3 h-3" strokeWidth={3} />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Center: 5-Tab Pill Dock (Tablet & Desktop) */}
        <nav
          aria-label="Primary desktop navigation"
          className="hidden md:flex items-center gap-1 px-1.5 py-1 rounded-full border"
          style={{
            background: 'rgba(255, 255, 255, 0.12)',
            borderColor: 'rgba(255, 255, 255, 0.22)',
            boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.2)',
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
                className={`relative flex items-center gap-1.5 px-3.5 lg:px-4 py-1.5 rounded-full text-xs font-extrabold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'text-white scale-[1.03]'
                    : 'text-white/85 hover:text-white hover:bg-white/14'
                }`}
                style={
                  isActive
                    ? {
                        background:
                          'linear-gradient(135deg, #F4607B 0%, #F99E85 100%)',
                        boxShadow:
                          '0 6px 16px rgba(244, 96, 123, 0.45), inset 0 1.5px 0 rgba(255, 255, 255, 0.48)',
                      }
                    : undefined
                }
              >
                <Icon className="w-3.5 h-3.5 shrink-0" strokeWidth={2.4} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right: Active Mentor Chip, Streak Badge & Profile Quick Button */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Active Mentor Chip (Desktop) */}
          <div
            className="hidden lg:flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full border"
            style={{
              background: 'rgba(255, 255, 255, 0.14)',
              borderColor: 'rgba(255, 255, 255, 0.26)',
            }}
          >
            <div className="w-7 h-7 rounded-full overflow-hidden bg-white/90 border border-white flex items-center justify-center shrink-0">
              <OfficialMentorSprite
                mentor={activeMentor}
                variant="portrait"
                size={28}
              />
            </div>
            <div className="flex flex-col text-left leading-none">
              <span className="text-[11px] font-extrabold text-white">
                {activeMentor === 'vibe' ? 'Vibe' : 'Echo'}
              </span>
              <span className="text-[9px] font-semibold text-white/75 mt-0.5">
                {theme.name} Mentor
              </span>
            </div>
          </div>

          {/* Streak Badge */}
          <div
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-extrabold text-white"
            style={{
              background:
                'linear-gradient(135deg, rgba(249, 158, 133, 0.28) 0%, rgba(246, 215, 129, 0.24) 100%)',
              borderColor: 'rgba(246, 215, 129, 0.5)',
              boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.35)',
            }}
            title="Practice Streak"
          >
            <Flame className="w-3.5 h-3.5 fill-current text-[#F6D781]" />
            <span>{streakCount}d</span>
          </div>

          {/* Profile Quick Button */}
          <button
            type="button"
            onClick={() => onSelectTab('profile')}
            aria-label="Open Profile"
            title={`${userName} — Profile`}
            className={`w-9 h-9 rounded-full flex items-center justify-center font-black text-xs text-white transition-all hover:scale-105 active:scale-95 cursor-pointer ${
              currentTab === 'profile' ? 'ring-2 ring-white ring-offset-2 ring-offset-[#594EAD]' : ''
            }`}
            style={{
              background: 'linear-gradient(135deg, #F4607B 0%, #594EAD 100%)',
              border: '2px solid rgba(255, 255, 255, 0.78)',
              boxShadow: '0 4px 14px rgba(34, 24, 80, 0.32)',
            }}
          >
            {userInitial}
          </button>
        </div>
      </div>

      <InstrumentSwitcherModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </header>
  );
};
