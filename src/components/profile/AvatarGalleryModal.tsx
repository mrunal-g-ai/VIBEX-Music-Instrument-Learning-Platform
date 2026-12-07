/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Check, X } from 'lucide-react';
import { PROFILE_AVATAR_CATALOG, ProfileAvatarOption } from '../../data/profileAvatars';

export interface AvatarGalleryModalProps {
  isOpen: boolean;
  selectedSrc: string;
  onSelectPreview: (avatar: ProfileAvatarOption) => void;
  onSave: () => void;
  onCancel: () => void;
  isSaving?: boolean;
}

export const AvatarGalleryModal: React.FC<AvatarGalleryModalProps> = ({
  isOpen,
  selectedSrc,
  onSelectPreview,
  onSave,
  onCancel,
  isSaving = false,
}) => {
  if (!isOpen) return null;

  return (
    <div
      data-testid="avatar-gallery-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="avatar-gallery-title"
      className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 animate-in fade-in duration-150"
    >
      <div
        className="w-full max-w-3xl rounded-[28px] p-5 sm:p-6 flex flex-col gap-5 max-h-[90vh] overflow-y-auto text-[#2D2654]"
        style={{
          background: 'rgba(255, 250, 254, 0.98)',
          border: '1.5px solid rgba(255, 255, 255, 0.95)',
          boxShadow: '0 22px 54px rgba(24, 15, 62, 0.45)',
        }}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2
              id="avatar-gallery-title"
              className="text-lg sm:text-xl font-black text-[#2D2654] tracking-tight"
            >
              Choose Your Avatar
            </h2>
            <p className="text-xs sm:text-sm font-semibold text-[#6A5D9C] mt-0.5">
              Pick a character that represents you.
            </p>
          </div>
          <button
            type="button"
            data-testid="avatar-gallery-close-btn"
            aria-label="Close avatar gallery"
            onClick={onCancel}
            className="w-8 h-8 rounded-full bg-[#F4F0FA] text-[#594EAD] flex items-center justify-center hover:bg-[#E7E0F6] cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Clean Responsive Grid: 3 cols mobile, 4 cols tablet, 6 cols laptop */}
        <div
          data-testid="avatar-gallery-grid"
          className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-3.5"
        >
          {PROFILE_AVATAR_CATALOG.map((avatar) => {
            const isSelected = selectedSrc === avatar.src;
            return (
              <button
                key={avatar.id}
                type="button"
                data-testid={`avatar-option-${avatar.id}`}
                aria-label={avatar.label}
                aria-pressed={isSelected}
                onClick={() => onSelectPreview(avatar)}
                className={`group relative aspect-square rounded-2xl p-1.5 transition-all duration-150 cursor-pointer focus:outline-none ${
                  isSelected
                    ? 'scale-[1.03] bg-[#FFF0F4] ring-3 ring-[#F4607B]'
                    : 'bg-[#F3EFFB] hover:scale-[1.03] hover:bg-[#EAE3F8] border border-[#594EAD]/15'
                }`}
                style={
                  isSelected
                    ? {
                        border: '2px solid #F4607B',
                        boxShadow: '0 8px 20px rgba(244, 96, 123, 0.28)',
                      }
                    : undefined
                }
              >
                <div className="w-full h-full rounded-full overflow-hidden bg-white shadow-inner">
                  <img
                    src={avatar.src}
                    alt={avatar.label}
                    className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
                  />
                </div>

                {isSelected && (
                  <span
                    data-testid="avatar-selected-checkmark"
                    className="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full bg-[#F4607B] text-white flex items-center justify-center shadow-md border-2 border-white"
                  >
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-[#594EAD]/12">
          <button
            type="button"
            data-testid="avatar-gallery-cancel-btn"
            onClick={onCancel}
            disabled={isSaving}
            className="px-5 py-2.5 rounded-full text-xs sm:text-sm font-extrabold bg-[#F4F0FA] hover:bg-[#E7E0F6] text-[#4B3F84] cursor-pointer transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            data-testid="avatar-gallery-save-btn"
            onClick={onSave}
            disabled={isSaving}
            className="px-6 py-2.5 rounded-full text-xs sm:text-sm font-black text-white shadow-md hover:brightness-105 active:scale-95 disabled:opacity-60 cursor-pointer transition-all"
            style={{
              background: 'linear-gradient(135deg, #F4607B 0%, #594EAD 100%)',
            }}
          >
            {isSaving ? 'Saving...' : 'Save Avatar'}
          </button>
        </div>
      </div>
    </div>
  );
};
