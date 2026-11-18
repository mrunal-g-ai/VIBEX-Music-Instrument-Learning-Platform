/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { Bell, Sparkles, X } from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';
import { vibexApiClient } from '../../services/vibexApiClient';

export interface HomeNotificationItem {
  id: string;
  title: string;
  body: string;
  accent: string;
  actionLabel?: string;
  onAction?: () => void;
}

export interface WelcomeHeaderProps {
  userName: string;
  notifications: HomeNotificationItem[];
  onNavigateToProfile: () => void;
}

export const WelcomeHeader: React.FC<WelcomeHeaderProps> = ({
  userName,
  notifications,
  onNavigateToProfile,
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [hasSeenNotifications, setHasSeenNotifications] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  const savedAvatar = vibexApiClient.getSavedProfileAvatar();
  const userInitial = (userName.trim()[0] || 'L').toUpperCase();
  const hasUnread = notifications.length > 0 && !hasSeenNotifications;

  useEffect(() => {
    if (!showNotifications) return;
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(event.target as Node)
      ) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [showNotifications]);

  const handleToggleNotifications = () => {
    setShowNotifications((prev) => {
      const next = !prev;
      if (next) setHasSeenNotifications(true);
      return next;
    });
  };

  return (
    <header className="relative z-30 flex items-center justify-between xl:justify-end gap-3 w-full">
      {/* Mobile & Tablet (< xl): Locked VIBEX Logo + Subtitle */}
      <div className="xl:hidden flex items-center min-w-0">
        <BrandLogo
          layout="horizontal"
          size="sm"
          showSubtitle
          tone="light"
        />
      </div>

      {/* Right Action Cluster: Notification Bell + User Profile Avatar */}
      <div className="relative flex items-center gap-2.5 shrink-0" ref={popoverRef}>
        <button
          type="button"
          aria-label="Notifications"
          aria-expanded={showNotifications}
          onClick={handleToggleNotifications}
          className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-white transition-all hover:bg-white/28 active:scale-95 cursor-pointer"
          style={{
            background: 'rgba(255, 255, 255, 0.20)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(255, 255, 255, 0.36)',
            boxShadow: '0 6px 16px rgba(42, 28, 96, 0.22)',
          }}
        >
          <Bell className="w-[18px] h-[18px] sm:w-5 sm:h-5" strokeWidth={2.2} />
          {hasUnread && (
            <span
              aria-hidden="true"
              className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full"
              style={{
                background: '#F4607B',
                border: '2px solid #594EAD',
              }}
            />
          )}
        </button>

        <button
          type="button"
          aria-label="Open Profile"
          title={`${userName} — Open Profile`}
          onClick={onNavigateToProfile}
          className="w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden flex items-center justify-center font-black text-sm text-white transition-transform hover:scale-105 active:scale-95 cursor-pointer"
          style={{
            background: 'linear-gradient(135deg, #F4607B 0%, #594EAD 100%)',
            border: '2.5px solid rgba(255, 255, 255, 0.88)',
            boxShadow: '0 6px 18px rgba(42, 28, 96, 0.30)',
          }}
        >
          {savedAvatar ? (
            <img
              src={savedAvatar}
              alt={`${userName} avatar`}
              className="w-full h-full object-cover"
            />
          ) : (
            <span>{userInitial}</span>
          )}
        </button>

        {/* Interactive Notifications Popover */}
        {showNotifications && (
          <div
            role="dialog"
            aria-label="Notifications and practice tips"
            className="absolute right-0 top-full mt-2.5 w-[290px] sm:w-80 rounded-[24px] bg-[#FFF9FD]/98 text-[#2D2654] p-4 border border-white z-50"
            style={{
              boxShadow:
                '0 18px 42px rgba(45, 38, 84, 0.34), inset 0 2px 0 rgba(255, 255, 255, 1)',
            }}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#F4607B]" />
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#594EAD]">
                  Updates &amp; Tips
                </span>
              </div>
              <button
                type="button"
                aria-label="Close notifications"
                onClick={() => setShowNotifications(false)}
                className="w-6 h-6 rounded-full bg-[#594EAD]/10 hover:bg-[#594EAD]/20 flex items-center justify-center text-[#594EAD] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex flex-col gap-2">
              {notifications.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start justify-between gap-2.5 p-2.5 rounded-2xl bg-[#F6F4FC]"
                >
                  <div className="flex items-start gap-2 min-w-0">
                    <span
                      className="w-2 h-2 rounded-full mt-1.5 shrink-0"
                      style={{ backgroundColor: item.accent }}
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-extrabold text-[#2D2654] leading-snug">
                        {item.title}
                      </p>
                      <p className="text-[11px] font-medium text-[#625B84] leading-snug mt-0.5">
                        {item.body}
                      </p>
                    </div>
                  </div>
                  {item.onAction && item.actionLabel && (
                    <button
                      type="button"
                      onClick={() => {
                        setShowNotifications(false);
                        item.onAction?.();
                      }}
                      className="text-[11px] font-extrabold text-[#F4607B] hover:underline shrink-0 cursor-pointer pt-0.5"
                    >
                      {item.actionLabel}
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
