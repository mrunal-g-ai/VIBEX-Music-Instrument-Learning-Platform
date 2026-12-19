/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { VIBEXHeader, HomeNotificationItem } from './VIBEXHeader';
import { VIBEX_BRAND_TOKENS } from '../../theme/brandPalette';

export interface MentorHeroProps {
  userName: string;
  notifications: HomeNotificationItem[];
  onNavigateToProfile: () => void;
  defaultMentorAvatar?: 'vibe' | 'echo';
}

/**
 * Dreamy floating pastel fantasy castle island vignette on the right horizon,
 * softly clipped from the official Piano Kingdom artwork and resting on fluffy clouds.
 */
const FloatingCastleIsland: React.FC = () => (
  <div
    aria-hidden="true"
    className="hidden md:block absolute right-2 lg:right-6 xl:right-10 bottom-6 lg:bottom-8 xl:bottom-10 w-[165px] lg:w-[205px] xl:w-[270px] h-[126px] lg:h-[154px] xl:h-[198px] pointer-events-none select-none z-[5]"
  >
    {/* Soft dreamy halo */}
    <div
      className="absolute inset-2 rounded-full blur-2xl opacity-55"
      style={{
        background:
          'radial-gradient(circle, rgba(255,244,252,0.85) 0%, rgba(242,187,217,0.45) 55%, transparent 78%)',
      }}
    />

    {/* Softly masked pastel castle from official kingdom artwork */}
    <div
      className="relative w-full h-full overflow-hidden rounded-full opacity-90"
      style={{
        WebkitMaskImage:
          'radial-gradient(ellipse 68% 64% at 52% 48%, rgba(0,0,0,0.96) 28%, rgba(0,0,0,0.62) 56%, transparent 88%)',
        maskImage:
          'radial-gradient(ellipse 68% 64% at 52% 48%, rgba(0,0,0,0.96) 28%, rgba(0,0,0,0.62) 56%, transparent 88%)',
      }}
    >
      <img
        src="/assets/maps/piano-kingdom-world.jpg"
        alt=""
        draggable={false}
        className="w-full h-full object-cover object-[76%_8%] scale-[1.55] saturate-[0.95] brightness-[1.06]"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(169,132,216,0.22) 0%, rgba(242,187,217,0.18) 58%, rgba(255,245,252,0.75) 100%)',
        }}
      />
    </div>

    {/* Fluffy cloud pillow underneath the floating castle */}
    <svg
      viewBox="0 0 260 68"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute -bottom-2 inset-x-0 w-full h-12 xl:h-14"
    >
      <path
        d="M18 52 C16 36, 36 28, 54 34 C66 16, 98 14, 118 28 C136 14, 174 16, 190 32 C210 26, 236 34, 240 48 C242 58, 226 64, 206 64 L48 64 C28 64, 18 60, 18 52 Z"
        fill="#FFF6FC"
        opacity="0.88"
      />
      <path
        d="M42 56 C44 45, 62 40, 80 44 C94 33, 126 32, 144 43 C162 34, 194 36, 208 48 C218 54, 210 64, 192 64 L64 64 C48 64, 40 61, 42 56 Z"
        fill="#FFFFFF"
        opacity="0.92"
      />
    </svg>
  </div>
);

export const MentorHero: React.FC<MentorHeroProps> = ({
  userName,
  notifications,
  onNavigateToProfile,
  defaultMentorAvatar = 'vibe',
}) => {
  return (
    <section
      aria-label="Welcome hero"
      className="relative w-full overflow-hidden"
      style={{
        background: VIBEX_BRAND_TOKENS.heroGradient,
      }}
    >
      {/* Subtle Magical Sky Sparkles & Floating Musical Notes (Dandelion #F6D781 highlights) */}
      <div
        className="absolute inset-0 pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        {/* Soft Plum Purple & Blue Lagoon atmospheric glow behind mentors */}
        <div
          className="absolute right-[10%] xl:right-[24%] bottom-[12%] w-64 h-64 xl:w-96 xl:h-96 rounded-full blur-3xl opacity-45"
          style={{
            background:
              'radial-gradient(circle, rgba(246,215,129,0.45) 0%, rgba(90,154,214,0.36) 52%, transparent 75%)',
          }}
        />

        <span
          className="absolute top-[20%] left-[44%] xl:left-[35%] text-white/45 text-lg sm:text-xl xl:text-2xl font-bold"
          style={{ transform: 'rotate(-14deg)' }}
        >
          ♪
        </span>
        <span
          className="absolute top-[14%] right-[36%] xl:right-[42%] text-white/50 text-base sm:text-lg xl:text-xl font-bold"
          style={{ transform: 'rotate(12deg)' }}
        >
          ♫
        </span>
        <span
          className="hidden sm:inline absolute top-[46%] left-[48%] xl:left-[40%] text-white/35 text-xl font-bold"
          style={{ transform: 'rotate(-8deg)' }}
        >
          ♪
        </span>
        <span
          className="hidden md:inline absolute top-[24%] right-[22%] text-[#F6D781]/80 text-lg font-bold"
          style={{ transform: 'rotate(8deg)' }}
        >
          ♫
        </span>

        {/* Delicate 4-point sparkles */}
        <svg
          className="absolute top-12 left-[32%] w-4 h-4 text-[#F6D781]/85"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
        </svg>
        <svg
          className="absolute top-9 right-[26%] w-3.5 h-3.5 text-white/75"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
        </svg>
        <svg
          className="hidden xl:block absolute top-24 left-[54%] w-3 h-3 text-white/70"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
        </svg>
      </div>

      {/* Dreamy Pastel Castle Island Vignette on Far-Right Horizon */}
      <FloatingCastleIsland />

      {/* Back Fluffy Pastel Cloud Layer (behind mentors for dreamy depth) */}
      <svg
        viewBox="0 0 1440 160"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 w-full h-24 sm:h-28 xl:h-36 pointer-events-none select-none z-[6]"
      >
        <path
          d="M0 112 C62 68, 152 62, 224 94 C284 44, 396 40, 474 84 C544 46, 654 52, 730 92 C812 42, 938 38, 1028 84 C1104 46, 1216 48, 1296 86 C1352 60, 1404 66, 1440 84 L1440 160 L0 160 Z"
          fill="#FCE4F3"
          opacity="0.52"
        />
      </svg>

      {/* Hero Foreground Container (aligned with lower content column width) */}
      <div className="relative z-20 w-full max-w-[440px] md:max-w-[960px] xl:max-w-[1160px] mx-auto px-4 sm:px-6 xl:px-8 pt-3.5 sm:pt-4 xl:pt-5">
        {/* Top Row: VIBEXLogo (< xl) + Notification Bell & Circular Profile Avatar */}
        <VIBEXHeader
          userName={userName}
          notifications={notifications}
          onNavigateToProfile={onNavigateToProfile}
          defaultMentorAvatar={defaultMentorAvatar}
        />

        {/* Greeting (Left) + Large Locked Vibe & Echo Shoulder-to-Shoulder (Right) */}
        <div className="mt-2 sm:mt-2.5 md:mt-1 xl:mt-0 flex items-end justify-between gap-2 sm:gap-4 min-h-[146px] sm:min-h-[164px] md:min-h-[158px] lg:min-h-[176px] xl:min-h-[240px]">
          {/* Personalized Greeting */}
          <div className="flex-1 min-w-0 pb-10 sm:pb-12 md:pb-11 xl:pb-16 pr-1 sm:pr-4 z-20">
            <h1 className="text-[24px] sm:text-[30px] md:text-[34px] xl:text-[44px] font-black text-white tracking-tight leading-[1.1] drop-shadow-[0_3px_12px_rgba(45,30,98,0.28)]">
              Hi, {userName}!{' '}
              <span role="img" aria-label="waving hand" className="inline-block">
                👋
              </span>
            </h1>
            <p className="mt-1.5 sm:mt-2 text-[12px] sm:text-sm md:text-[15px] xl:text-[18px] font-semibold text-white/95 leading-snug max-w-[230px] sm:max-w-sm xl:max-w-md drop-shadow-[0_2px_8px_rgba(45,30,98,0.20)]">
              Ready for another musical adventure?
            </p>
          </div>

          {/* Official Locked Vibe & Echo Standing Shoulder-to-Shoulder */}
          <div className="relative shrink-0 self-end flex items-end justify-end z-20 pointer-events-none select-none pb-3 sm:pb-4 md:mr-24 lg:mr-32 xl:mr-44">
            {/* Vibe (left, waving warmly) */}
            <img
              src="/assets/characters/vibe-hero-cutout.png"
              alt="Vibe, your VIBEX musical mentor"
              draggable={false}
              className="relative z-20 h-[142px] sm:h-[168px] md:h-[168px] lg:h-[188px] xl:h-[244px] w-auto object-contain object-bottom drop-shadow-[0_12px_20px_rgba(45,30,98,0.32)]"
            />
            {/* Echo (right, headphones, right beside Vibe) */}
            <img
              src="/assets/characters/echo-hero-cutout.png"
              alt="Echo, your VIBEX musical mentor"
              draggable={false}
              className="relative z-10 -ml-6 sm:-ml-7 md:-ml-7 xl:-ml-9 h-[150px] sm:h-[176px] md:h-[176px] lg:h-[198px] xl:h-[256px] w-auto object-contain object-bottom drop-shadow-[0_12px_20px_rgba(45,30,98,0.30)]"
            />
          </div>
        </div>
      </div>

      {/* Front Fluffy Cloud Horizon Melting Seamlessly into #F5F2FC Lower Surface */}
      <svg
        viewBox="0 0 1440 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 w-full h-14 sm:h-16 md:h-16 xl:h-[88px] pointer-events-none select-none z-[25]"
      >
        {/* Soft white upper rim highlight */}
        <path
          d="M0 78 C78 38, 174 44, 248 72 C328 32, 434 36, 514 70 C596 36, 702 38, 782 72 C868 30, 984 32, 1072 70 C1154 34, 1260 38, 1344 68 C1384 54, 1418 54, 1440 62 L1440 120 L0 120 Z"
          fill="#FFFFFF"
          opacity="0.72"
        />
        {/* Seamless lower canvas merge (#F5F2FC) */}
        <path
          d="M0 92 C86 60, 184 66, 272 88 C362 54, 474 58, 564 88 C654 58, 764 60, 854 88 C948 52, 1068 56, 1164 86 C1252 58, 1356 60, 1440 82 L1440 120 L0 120 Z"
          fill="#F5F2FC"
        />
      </svg>
    </section>
  );
};
