/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { WelcomeHeader, HomeNotificationItem } from './WelcomeHeader';

export interface MentorHeroProps {
  userName: string;
  notifications: HomeNotificationItem[];
  onNavigateToProfile: () => void;
}

/**
 * Dreamy floating pastel fantasy castle silhouette on the far-right horizon
 * harmonized strictly with VIBEX pastel plum/pink/dandelion hues.
 */
const FloatingCastleVignette: React.FC = () => (
  <svg
    viewBox="0 0 220 180"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className="hidden md:block absolute right-3 xl:right-6 bottom-6 w-[150px] xl:w-[210px] h-auto opacity-45 pointer-events-none select-none z-0"
  >
    {/* Soft glow behind castle */}
    <ellipse cx="115" cy="108" rx="82" ry="52" fill="#FFF9FD" opacity="0.28" />
    {/* Floating cloud island base */}
    <path
      d="M36 144 C36 130, 54 124, 68 128 C78 114, 102 112, 118 122 C134 114, 158 118, 166 130 C182 128, 194 136, 192 148 C190 158, 174 162, 158 160 L60 160 C44 160, 36 154, 36 144 Z"
      fill="#FFF9FD"
      opacity="0.72"
    />
    {/* Left turret */}
    <rect x="64" y="88" width="22" height="44" rx="4" fill="#ECE4FF" />
    <path d="M60 88 L75 56 L90 88 Z" fill="#F4607B" opacity="0.78" />
    <rect x="72" y="102" width="6" height="10" rx="3" fill="#594EAD" opacity="0.5" />
    {/* Center grand spire */}
    <rect x="92" y="64" width="38" height="68" rx="5" fill="#FFF9FD" />
    <path d="M87 66 L111 26 L135 66 Z" fill="#594EAD" opacity="0.65" />
    <path d="M111 16 L111 28 M111 16 L122 20 L111 24" stroke="#F6D781" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="105" y="84" width="12" height="18" rx="6" fill="#F6D781" opacity="0.85" />
    <path d="M101 132 L101 114 C101 108, 121 108, 121 114 L121 132 Z" fill="#594EAD" opacity="0.45" />
    {/* Right turret */}
    <rect x="136" y="82" width="24" height="50" rx="4" fill="#ECE4FF" />
    <path d="M132 82 L148 48 L164 82 Z" fill="#F99E85" opacity="0.85" />
    <rect x="145" y="98" width="6" height="10" rx="3" fill="#594EAD" opacity="0.5" />
    {/* Sparkles */}
    <path d="M52 46 L54 52 L60 54 L54 56 L52 62 L50 56 L44 54 L50 52 Z" fill="#F6D781" />
    <path d="M174 38 L175.5 42.5 L180 44 L175.5 45.5 L174 50 L172.5 45.5 L168 44 L172.5 42.5 Z" fill="#FFF9FD" />
  </svg>
);

export const MentorHero: React.FC<MentorHeroProps> = ({
  userName,
  notifications,
  onNavigateToProfile,
}) => {
  return (
    <section
      aria-label="Welcome hero"
      className="relative rounded-[28px] sm:rounded-[32px] overflow-hidden border border-white/30"
      style={{
        background:
          'linear-gradient(155deg, #594EAD 0%, #7C68C8 46%, #C394DC 78%, #F2B5D4 100%)',
        boxShadow:
          '0 18px 42px rgba(45, 38, 84, 0.28), inset 0 2px 0 rgba(255, 255, 255, 0.34)',
      }}
    >
      {/* Subtle Magical Sky Sparkles & Floating Musical Notes */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden" aria-hidden="true">
        <span
          className="absolute top-[22%] left-[44%] text-white/35 text-lg sm:text-xl font-bold"
          style={{ transform: 'rotate(-12deg)' }}
        >
          ♪
        </span>
        <span
          className="absolute top-[16%] right-[36%] text-[#F6D781]/65 text-base sm:text-lg font-bold"
          style={{ transform: 'rotate(10deg)' }}
        >
          ♫
        </span>
        <span
          className="hidden sm:inline absolute top-[54%] left-[48%] text-white/28 text-xl font-bold"
          style={{ transform: 'rotate(-8deg)' }}
        >
          ♩
        </span>
        <svg
          className="absolute top-14 left-[34%] w-4 h-4 text-[#F6D781]/75"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
        </svg>
        <svg
          className="absolute top-10 right-[26%] w-3.5 h-3.5 text-white/65"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
        </svg>
      </div>

      {/* Dreamy Pastel Castle Vignette on Far-Right Horizon */}
      <FloatingCastleVignette />

      {/* Soft Layered Pastel SVG Clouds Along Bottom Edge */}
      <svg
        viewBox="0 0 960 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 w-full h-14 sm:h-20 xl:h-24 pointer-events-none select-none z-10"
      >
        {/* Back pastel lavender-pink cloud layer */}
        <path
          d="M0 95 C45 58, 115 62, 165 80 C215 44, 305 46, 360 76 C420 50, 505 56, 565 82 C625 46, 725 44, 795 76 C848 52, 915 58, 960 84 L960 120 L0 120 Z"
          fill="#F9E3F3"
          opacity="0.34"
        />
        {/* Front soft creamy cloud mist */}
        <path
          d="M0 105 C62 76, 138 82, 198 96 C268 70, 355 76, 422 98 C488 74, 576 78, 646 98 C722 72, 818 76, 892 98 C920 90, 944 92, 960 98 L960 120 L0 120 Z"
          fill="#FFF9FD"
          opacity="0.46"
        />
      </svg>

      {/* Hero Foreground Layout */}
      <div className="relative z-20 px-4 sm:px-6 md:px-8 pt-4 sm:pt-5 flex flex-col">
        {/* Top Row: BrandLogo (< xl) + Notification Bell + Profile Avatar */}
        <WelcomeHeader
          userName={userName}
          notifications={notifications}
          onNavigateToProfile={onNavigateToProfile}
        />

        {/* Greeting (Left) + Locked Vibe & Echo Standing Shoulder-to-Shoulder (Right) */}
        <div className="mt-3 sm:mt-4 xl:mt-1 flex items-end justify-between gap-2 sm:gap-4 min-h-[150px] sm:min-h-[185px] md:min-h-[215px] xl:min-h-[230px]">
          {/* Personalized Greeting */}
          <div className="flex-1 min-w-0 pb-6 sm:pb-8 md:pb-10 xl:pb-12 pr-1 sm:pr-4 z-20">
            <h1 className="text-[24px] sm:text-3xl md:text-4xl xl:text-[42px] font-black text-white tracking-tight leading-[1.12] drop-shadow-[0_2px_10px_rgba(45,30,98,0.28)]">
              Hi, {userName}!{' '}
              <span role="img" aria-label="waving hand" className="inline-block">
                👋
              </span>
            </h1>
            <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm md:text-base xl:text-lg font-semibold text-white/92 leading-snug max-w-md drop-shadow-[0_1px_6px_rgba(45,30,98,0.20)]">
              Ready for another musical adventure?
            </p>
          </div>

          {/* Official Locked Vibe & Echo Hero Cutouts Standing Shoulder-to-Shoulder */}
          <div className="relative shrink-0 self-end flex items-end justify-end z-20 pointer-events-none select-none xl:mr-14">
            {/* Vibe (left, waving, slightly forward) */}
            <img
              src="/assets/characters/vibe-hero-cutout.png"
              alt="Vibe, your VIBEX musical mentor"
              draggable={false}
              className="relative z-20 h-[132px] sm:h-[172px] md:h-[208px] xl:h-[238px] w-auto object-contain object-bottom drop-shadow-[0_10px_18px_rgba(45,30,98,0.34)]"
            />
            {/* Echo (right, headphones, right beside Vibe) */}
            <img
              src="/assets/characters/echo-hero-cutout.png"
              alt="Echo, your VIBEX musical mentor"
              draggable={false}
              className="relative z-10 -ml-5 sm:-ml-6 md:-ml-7 xl:-ml-8 h-[138px] sm:h-[180px] md:h-[218px] xl:h-[248px] w-auto object-contain object-bottom drop-shadow-[0_10px_18px_rgba(45,30,98,0.32)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
