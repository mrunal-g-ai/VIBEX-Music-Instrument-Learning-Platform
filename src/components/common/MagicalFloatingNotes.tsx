/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo } from 'react';

interface FloatingItem {
  id: number;
  symbol: string;
  left: number; // percentage
  bottom: number; // percentage
  size: number; // px
  color: string;
  duration: number; // seconds
  delay: number; // seconds
}

interface MagicalFloatingNotesProps {
  count?: number;
  className?: string;
}

export const MagicalFloatingNotes: React.FC<MagicalFloatingNotesProps> = ({
  count = 14,
  className = '',
}) => {
  const symbols = ['♪', '♫', '♩', '♬', '✧', '★', '✨'];
  const colors = [
    '#F4607B', // Dusty Red
    '#F99E85', // Dreamcicle
    '#F6D781', // Dandelion
    '#78C681', // Spring Green
    '#5A9AD6', // Blue Lagoon
    '#594EAD', // Plum Purple
  ];

  const items = useMemo<FloatingItem[]>(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      symbol: symbols[i % symbols.length],
      left: 4 + ((i * 7 + 13) % 92),
      bottom: (i * 9 + 5) % 85,
      size: 14 + ((i * 3) % 12),
      color: colors[i % colors.length],
      duration: 6 + ((i * 2) % 6),
      delay: (i * 0.8) % 4,
    }));
  }, [count]);

  return (
    <div
      className={`fixed inset-0 pointer-events-none overflow-hidden z-0 select-none ${className}`}
      aria-hidden="true"
    >
      {items.map((item) => (
        <span
          key={item.id}
          className="absolute font-serif opacity-30 select-none transition-opacity"
          style={{
            left: `${item.left}%`,
            bottom: `${item.bottom}%`,
            fontSize: `${item.size}px`,
            color: item.color,
            animation: `float-note ${item.duration}s infinite ease-in-out`,
            animationDelay: `${item.delay}s`,
            textShadow: `0 0 10px ${item.color}80`,
          }}
        >
          {item.symbol}
        </span>
      ))}
    </div>
  );
};
