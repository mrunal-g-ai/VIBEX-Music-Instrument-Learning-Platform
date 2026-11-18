/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

export interface VIBEXLogoProps {
  layout?: 'horizontal' | 'stacked' | 'icon';
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
  tone?: 'light' | 'dark';
  className?: string;
}

const SIZE_CONFIG = {
  sm: {
    icon: 'w-9 h-9',
    stackedIcon: 'w-12 h-12',
    title: 'text-[19px]',
    subtitle: 'text-[10px]',
    gap: 'gap-2',
  },
  md: {
    icon: 'w-11 h-11',
    stackedIcon: 'w-[58px] h-[58px]',
    title: 'text-[22px]',
    subtitle: 'text-[11px]',
    gap: 'gap-2.5',
  },
  lg: {
    icon: 'w-14 h-14',
    stackedIcon: 'w-20 h-20',
    title: 'text-2xl',
    subtitle: 'text-xs',
    gap: 'gap-3',
  },
} as const;

/**
 * Official Locked VIBEX V-Emblem Brand Logo.
 * Always renders `/assets/brand/vibex-logo.png` with exact proportions & colours.
 */
export const VIBEXLogo: React.FC<VIBEXLogoProps> = ({
  layout = 'horizontal',
  size = 'md',
  showSubtitle = false,
  tone = 'light',
  className = '',
}) => {
  const cfg = SIZE_CONFIG[size];
  const titleColor = tone === 'light' ? 'text-white' : 'text-[#2D2654]';
  const subtitleColor = tone === 'light' ? 'text-white/85' : 'text-[#625B84]';

  if (layout === 'icon') {
    return (
      <span className={`inline-flex items-center justify-center shrink-0 ${className}`}>
        <img
          src="/assets/brand/vibex-logo.png"
          alt="VIBEX"
          className={`${cfg.icon} object-contain select-none drop-shadow-[0_4px_10px_rgba(32,20,78,0.28)]`}
          draggable={false}
        />
      </span>
    );
  }

  if (layout === 'stacked') {
    return (
      <div className={`inline-flex flex-col items-center text-center select-none ${className}`}>
        <img
          src="/assets/brand/vibex-logo.png"
          alt="VIBEX Logo"
          className={`${cfg.stackedIcon} object-contain drop-shadow-[0_8px_18px_rgba(24,14,66,0.34)]`}
          draggable={false}
        />
        <span
          className={`mt-1.5 ${cfg.title} font-black tracking-tight leading-none ${titleColor} drop-shadow-sm`}
        >
          VIBEX
        </span>
        {showSubtitle && (
          <span
            className={`mt-1 ${cfg.subtitle} font-semibold tracking-tight leading-tight ${subtitleColor}`}
          >
            AI Music Learning Platform
          </span>
        )}
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center ${cfg.gap} select-none ${className}`}>
      <img
        src="/assets/brand/vibex-logo.png"
        alt="VIBEX Logo"
        className={`${cfg.icon} object-contain shrink-0 drop-shadow-[0_4px_12px_rgba(24,14,66,0.32)]`}
        draggable={false}
      />
      <div className="flex flex-col text-left leading-none min-w-0">
        <span className={`${cfg.title} font-black tracking-tight ${titleColor} drop-shadow-sm`}>
          VIBEX
        </span>
        {showSubtitle && (
          <span
            className={`mt-0.5 ${cfg.subtitle} font-semibold tracking-tight leading-tight truncate ${subtitleColor}`}
          >
            AI Music Learning Platform
          </span>
        )}
      </div>
    </div>
  );
};
