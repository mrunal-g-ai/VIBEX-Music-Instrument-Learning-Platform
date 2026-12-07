/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * VIBEX Illustrated Profile Avatar Catalog (12 distinct original characters).
 */

export interface ProfileAvatarOption {
  id: string;
  label: string;
  src: string;
}

export const DEFAULT_PROFILE_AVATAR = '/assets/avatars/avatar-01.svg';

export const PROFILE_AVATAR_CATALOG: readonly ProfileAvatarOption[] = [
  { id: 'avatar-01', label: 'Sakura Melody', src: '/assets/avatars/avatar-01.svg' },
  { id: 'avatar-02', label: 'Beat Bob', src: '/assets/avatars/avatar-02.svg' },
  { id: 'avatar-03', label: 'Lavender Note', src: '/assets/avatars/avatar-03.svg' },
  { id: 'avatar-04', label: 'Sunny Curls', src: '/assets/avatars/avatar-04.svg' },
  { id: 'avatar-05', label: 'Studio Pulse', src: '/assets/avatars/avatar-05.svg' },
  { id: 'avatar-06', label: 'Indigo Wave', src: '/assets/avatars/avatar-06.svg' },
  { id: 'avatar-07', label: 'Acoustic Ace', src: '/assets/avatars/avatar-07.svg' },
  { id: 'avatar-08', label: 'Pink Harmony', src: '/assets/avatars/avatar-08.svg' },
  { id: 'avatar-09', label: 'Tempo Scholar', src: '/assets/avatars/avatar-09.svg' },
  { id: 'avatar-10', label: 'Lyric Elf', src: '/assets/avatars/avatar-10.svg' },
  { id: 'avatar-11', label: 'Panda Beats', src: '/assets/avatars/avatar-11.svg' },
  { id: 'avatar-12', label: 'Trumpet Ellie', src: '/assets/avatars/avatar-12.svg' },
] as const;
