/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Flame, Clock, BarChart3 } from 'lucide-react';

export type ProgressMetricVariant = 'streak' | 'minutes' | 'progress';

export interface ProgressMetricCardProps {
  variant: ProgressMetricVariant;
  value: string | number;
  label: string;
  compactLabel?: string;
  className?: string;
}

const VARIANT_STYLES: Record<
  ProgressMetricVariant,
  {
    cardBg: string;
    borderColor: string;
    iconBg: string;
    iconColor: string;
    glowShadow: string;
    Icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  }
> = {
  streak: {
    cardBg: 'linear-gradient(155deg, #FFF5F0 0%, #FFEAE3 100%)',
    borderColor: 'rgba(255, 255, 255, 0.96)',
    iconBg: 'rgba(249, 158, 133, 0.28)',
    iconColor: '#F4607B',
    glowShadow: '0 10px 24px rgba(244, 96, 123, 0.11), 0 2px 6px rgba(89, 78, 173, 0.06), inset 0 2px 0 rgba(255, 255, 255, 0.98)',
    Icon: Flame,
  },
  minutes: {
    cardBg: 'linear-gradient(155deg, #F0F7FF 0%, #E2F1FF 100%)',
    borderColor: 'rgba(255, 255, 255, 0.96)',
    iconBg: 'rgba(90, 154, 214, 0.22)',
    iconColor: '#5A9AD6',
    glowShadow: '0 10px 24px rgba(90, 154, 214, 0.12), 0 2px 6px rgba(89, 78, 173, 0.06), inset 0 2px 0 rgba(255, 255, 255, 0.98)',
    Icon: Clock,
  },
  progress: {
    cardBg: 'linear-gradient(155deg, #EFFAF1 0%, #E2F6E6 100%)',
    borderColor: 'rgba(255, 255, 255, 0.96)',
    iconBg: 'rgba(120, 198, 129, 0.24)',
    iconColor: '#58B064',
    glowShadow: '0 10px 24px rgba(120, 198, 129, 0.12), 0 2px 6px rgba(89, 78, 173, 0.06), inset 0 2px 0 rgba(255, 255, 255, 0.98)',
    Icon: BarChart3,
  },
};

/**
 * Reusable claymorphic pastel-tinted progress metric card for the Home Screen.
 * Supports Dreamcicle (streak), Blue Lagoon (minutes), and Spring Green (progress).
 */
export const ProgressMetricCard: React.FC<ProgressMetricCardProps> = ({
  variant,
  value,
  label,
  compactLabel,
  className = '',
}) => {
  const style = VARIANT_STYLES[variant];
  const Icon = style.Icon;

  return (
    <div
      className={`rounded-[22px] sm:rounded-[24px] border p-3 sm:p-3.5 md:py-3 md:px-4 flex flex-col items-center justify-center text-center transition-transform duration-200 hover:-translate-y-0.5 ${className}`}
      style={{
        background: style.cardBg,
        borderColor: style.borderColor,
        boxShadow: style.glowShadow,
      }}
    >
      <div
        className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl flex items-center justify-center mb-1.5 sm:mb-2"
        style={{ background: style.iconBg, color: style.iconColor }}
        aria-hidden="true"
      >
        <Icon
          className="w-[18px] h-[18px] sm:w-5 sm:h-5"
          strokeWidth={2.5}
        />
      </div>

      <span className="text-[20px] sm:text-[23px] font-black text-[#2D2654] leading-none tabular-nums">
        {value}
      </span>

      <span className="mt-1 text-[11px] sm:text-xs font-bold text-[#5D5482] leading-tight">
        {compactLabel ? (
          <>
            <span className="sm:hidden">{compactLabel}</span>
            <span className="hidden sm:inline">{label}</span>
          </>
        ) : (
          label
        )}
      </span>
    </div>
  );
};
