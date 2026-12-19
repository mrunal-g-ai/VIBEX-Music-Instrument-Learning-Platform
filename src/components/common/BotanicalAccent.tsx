/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Delicate, minimal botanical leaf & blossom corner accents.
 * Strictly pointer-events-none and placed only in header corners or empty margins —
 * never behind instrument diagrams or interactive controls.
 */

import React from 'react';

export const BotanicalCornerSprig: React.FC<{
  className?: string;
  flip?: boolean;
}> = ({ className = 'w-24 h-24', flip = false }) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={`pointer-events-none select-none ${className}`}
    style={flip ? { transform: 'scaleX(-1)' } : undefined}
  >
    {/* Organic curving stem */}
    <path
      d="M12 108 C30 78, 56 54, 102 22"
      stroke="#351E28"
      strokeOpacity="0.22"
      strokeWidth="2"
      strokeLinecap="round"
    />
    {/* Delicate lime & rose leaves */}
    <path
      d="M36 82 C20 70, 22 52, 42 54 C48 64, 46 76, 36 82 Z"
      fill="#C7D92C"
      fillOpacity="0.45"
    />
    <path
      d="M54 64 C68 68, 82 56, 76 42 C64 42, 56 52, 54 64 Z"
      fill="#DB8084"
      fillOpacity="0.42"
    />
    <path
      d="M72 44 C58 34, 62 18, 78 20 C84 28, 80 38, 72 44 Z"
      fill="#E8D284"
      fillOpacity="0.6"
    />
    {/* Tiny coral blossom */}
    <circle cx="96" cy="26" r="5" fill="#FF5C34" fillOpacity="0.55" />
    <circle cx="96" cy="26" r="2" fill="#FFFBF2" fillOpacity="0.9" />
  </svg>
);
