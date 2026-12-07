import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

import { PROFILE_AVATAR_CATALOG } from '../src/data/profileAvatars';

test('Avatar catalog provides at least 12 distinct illustrated SVG avatars on disk', () => {
  assert.ok(PROFILE_AVATAR_CATALOG.length >= 12);
  const srcs = new Set(PROFILE_AVATAR_CATALOG.map((a) => a.src));
  const ids = new Set(PROFILE_AVATAR_CATALOG.map((a) => a.id));
  assert.equal(srcs.size, PROFILE_AVATAR_CATALOG.length);
  assert.equal(ids.size, PROFILE_AVATAR_CATALOG.length);

  for (const avatar of PROFILE_AVATAR_CATALOG) {
    const filePath = path.resolve(process.cwd(), 'public', avatar.src.replace(/^\//, ''));
    assert.ok(fs.existsSync(filePath), `Missing avatar asset: ${filePath}`);
    const content = fs.readFileSync(filePath, 'utf8');
    assert.ok(content.includes('<svg'), `Invalid SVG content for ${avatar.src}`);
  }
});

test('Recreated ProfileView & AvatarGalleryModal match reference sections and persistence', () => {
  const profileSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/views/ProfileView.tsx'),
    'utf8'
  );
  const gallerySrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/profile/AvatarGalleryModal.tsx'),
    'utf8'
  );
  const navbarSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/layout/Navbar.tsx'),
    'utf8'
  );

  // Personal Profile Card
  assert.ok(profileSrc.includes('profile-avatar-trigger'));
  assert.ok(profileSrc.includes('profile-avatar-camera-badge'));
  assert.ok(profileSrc.includes('profile-edit-username-btn'));

  // Learning Statistics (3 cards)
  assert.ok(profileSrc.includes("label: 'Lessons Completed'"));
  assert.ok(profileSrc.includes("label: 'Stars Earned'"));
  assert.ok(profileSrc.includes("label: 'Day Streak'"));
  assert.ok(!profileSrc.includes("label: 'Instruments Explored'"));

  // My Learning Setup & My Learning Goal
  assert.ok(profileSrc.includes('My Learning Setup'));
  assert.ok(profileSrc.includes('Change Instrument'));
  assert.ok(profileSrc.includes('My Learning Goal'));
  assert.ok(profileSrc.includes('Daily Practice Target'));
  assert.ok(profileSrc.includes('Weekly Goal'));
  assert.ok(profileSrc.includes('Preferred Practice Duration'));
  assert.ok(profileSrc.includes('Edit Goals'));

  // Account & Security card completely removed from Profile screen, while logout functionality stays intact
  assert.ok(!profileSrc.includes('Account & Security'));
  assert.ok(!profileSrc.includes('profile-account-security-card'));
  assert.ok(!profileSrc.includes('profile-privacy-btn'));
  assert.ok(!profileSrc.includes('profile-signout-btn'));
  assert.ok(profileSrc.includes('handleConfirmSignOut'));
  assert.ok(!profileSrc.includes('Notifications'));
  assert.ok(!profileSrc.includes('Admin Content Management'));

  // Avatar Gallery Modal
  assert.ok(gallerySrc.includes('Choose Your Avatar'));
  assert.ok(gallerySrc.includes('Pick a character that represents you.'));
  assert.ok(gallerySrc.includes('grid-cols-3 sm:grid-cols-4 lg:grid-cols-6'));
  assert.ok(gallerySrc.includes('Cancel'));
  assert.ok(gallerySrc.includes('Save Avatar'));
  assert.ok(gallerySrc.includes('avatar-selected-checkmark'));

  // Navbar sync
  assert.ok(navbarSrc.includes('navbar-user-avatar-img'));
  assert.ok(navbarSrc.includes('vibex:avatar-updated'));
});
