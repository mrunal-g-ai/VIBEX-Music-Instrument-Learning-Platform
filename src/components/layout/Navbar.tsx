/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import {
  Flame,
  Home,
  MapPinned,
  Music,
  Disc3,
  User,
} from 'lucide-react';
import { useInstrument } from '../../contexts/InstrumentContext';
import { useAuth } from '../../contexts/AuthContext';
import {
  OfficialMentorSprite,
  getMentorForInstrument,
} from '../common/OfficialMentorSprite';
import { BrandLogo } from '../common/BrandLogo';
import { vibexApiClient } from '../../services/vibexApiClient';

interface NavbarProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
  streakCount: number;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'map', label: 'Map', icon: MapPinned },
  { id: 'practice', label: 'Practice', icon: Music },
  { id: 'songs', label: 'Songs', icon: Disc3 },
  { id: 'profile', label: 'Profile', icon: User },
] as const;

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  onSelectTab,
  streakCount,
}) => {
  const { activeInstrument, theme } = useInstrument();
  const { onboardingData } = useAuth();

  const activeMentor = getMentorForInstrument(activeInstrument);
  const userName = onboardingData?.name?.trim() || 'Learner';
  const userInitial = userName[0]?.toUpperCase() || 'L';

  const [savedAvatar, setSavedAvatar] = useState<string | null>(() =>
    vibexApiClient.getSavedProfileAvatar()
  );
  const [avatarImgError, setAvatarImgError] = useState<boolean>(false);

  useEffect(() => {
    const syncAvatar = () => {
      setAvatarImgError(false);
      setSavedAvatar(vibexApiClient.getSavedProfileAvatar());
    };
    window.addEventListener('vibex:avatar-updated', syncAvatar);
    window.addEventListener('vibex:auth-updated', syncAvatar);
    return () => {
      window.removeEventListener('vibex:avatar-updated', syncAvatar);
      window.removeEventListener('vibex:auth-updated', syncAvatar);
    };
  }, []);

  return (
    <header
      className="xl:hidden sticky top-0 z-30 w-full backdrop-blur-xl border-b transition-colors duration-300"
      style={{
        background: 'rgba(245, 242, 252, 0.94)',
        borderColor: 'rgba(89, 78, 173, 0.14)',
        boxShadow: '0 6px 20px rgba(89, 78, 173, 0.08)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Left: Locked VIBEX BrandLogo + Read-Only Active Instrument Chip */}
        <div className="relative flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={() => onSelectTab('home')}
            className="flex items-center transition-transform hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
            aria-label="VIBEX Home"
          >
            <BrandLogo layout="horizontal" size="sm" tone="dark" />
          </button>

          {/* Read-only Active Instrument Indicator (Switching occurs exclusively in Profile) */}
          <div
            data-testid="navbar-active-instrument-badge"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-bold text-[#594EAD]"
            style={{
              background: 'rgba(255, 255, 255, 0.92)',
              borderColor: 'rgba(89, 78, 173, 0.18)',
            }}
            title="Active learning instrument (change in Profile)"
          >
            <span className="text-sm leading-none">{theme.icon}</span>
            <span className="whitespace-nowrap">{theme.name}</span>
          </div>
        </div>

        {/* Center: Hidden on mobile & tablet (bottom dock handles nav); kept consistent if reused */}
        <nav
          aria-label="Primary top navigation"
          className="hidden items-center gap-1 px-1.5 py-1 rounded-full border"
          style={{
            background: 'rgba(255, 255, 255, 0.12)',
            borderColor: 'rgba(255, 255, 255, 0.22)',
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
                className={`relative flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold transition-all duration-200 cursor-pointer ${
                  isActive ? 'text-white' : 'text-white/85 hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" strokeWidth={2.4} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right: Active Mentor Chip, Streak Badge & Profile Quick Button */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <div
            className="hidden sm:flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full border"
            style={{
              background: 'rgba(255, 255, 255, 0.92)',
              borderColor: 'rgba(89, 78, 173, 0.16)',
            }}
          >
            <div className="w-7 h-7 rounded-full overflow-hidden bg-white border border-[#594EAD]/20 flex items-center justify-center shrink-0">
              <OfficialMentorSprite
                mentor={activeMentor}
                variant="portrait"
                size={28}
              />
            </div>
            <div className="flex flex-col text-left leading-none">
              <span className="text-[11px] font-extrabold text-[#594EAD]">
                {activeMentor === 'vibe' ? 'Vibe' : 'Echo'}
              </span>
              <span className="text-[9px] font-semibold text-[#6B6396] mt-0.5">
                {theme.name} Mentor
              </span>
            </div>
          </div>

          <div
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-extrabold text-[#594EAD]"
            style={{
              background: 'rgba(246, 215, 129, 0.40)',
              borderColor: 'rgba(246, 215, 129, 0.85)',
              boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.7)',
            }}
            title="Practice Streak"
          >
            <Flame className="w-3.5 h-3.5 fill-current text-[#F4607B]" />
            <span>{streakCount}d</span>
          </div>

          <button
            type="button"
            onClick={() => onSelectTab('profile')}
            aria-label="Open Profile"
            title={`${userName} — Profile`}
            className={`w-9 h-9 rounded-full overflow-hidden flex items-center justify-center font-black text-xs text-white transition-all hover:scale-105 active:scale-95 cursor-pointer ${
              currentTab === 'profile' ? 'ring-2 ring-[#F4607B] ring-offset-2 ring-offset-[#F5F2FC]' : ''
            }`}
            style={{
              background: 'linear-gradient(135deg, #F4607B 0%, #594EAD 100%)',
              border: '2px solid rgba(255, 255, 255, 0.92)',
              boxShadow: '0 4px 12px rgba(89, 78, 173, 0.24)',
            }}
          >
            {savedAvatar && !avatarImgError ? (
              <img
                src={savedAvatar}
                alt={`${userName} avatar`}
                data-testid="navbar-user-avatar-img"
                onError={() => setAvatarImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              userInitial
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
