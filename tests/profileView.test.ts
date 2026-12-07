import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

test('Simplified ProfileView keeps 3 stats, expandable Other Instruments, compact Achievements, Settings Sign Out, and removes Admin CMS', () => {
  const profilePath = path.resolve(process.cwd(), 'src/views/ProfileView.tsx');
  const src = fs.readFileSync(profilePath, 'utf8');

  // Section 2: 3 stats only, no Instruments Explored stat box
  assert.ok(src.includes("label: 'Lessons Completed'"));
  assert.ok(src.includes("label: 'Stars Earned'"));
  assert.ok(src.includes("label: 'Day Streak'"));
  assert.ok(!src.includes("label: 'Instruments Explored'"));

  // Section 3 & 4: Primary instrument + expandable Other Instruments
  assert.ok(src.includes('profile-change-instrument-btn'));
  assert.ok(src.includes('Other Instruments'));
  assert.ok(src.includes('profile-other-instruments-toggle'));
  assert.ok(src.includes('useState<boolean>(false)'));

  // Section 6: Compact Achievements summary + View All modal
  assert.ok(src.includes('profile-achievements-summary'));
  assert.ok(src.includes('View All'));
  assert.ok(src.includes('profile-achievements-modal'));

  // Section 7: Admin Content Management removed from normal Profile, backend/modal preserved
  assert.ok(!src.includes('Admin Content Management'));
  assert.ok(!src.includes('Open Admin Studio'));
  assert.ok(!src.includes('AdminContentModal'));
  assert.ok(
    fs.existsSync(path.resolve(process.cwd(), 'src/components/admin/AdminContentModal.tsx'))
  );

  // Section 8 & 9: Floating Sign Out removed; Sign Out lives inside Settings with confirmation
  assert.ok(!src.includes('profile-signout-btn'));
  assert.ok(src.includes('profile-settings-panel'));
  assert.ok(src.includes('settings-signout-btn'));
  assert.ok(src.includes('settings-signout-confirm-btn'));
  assert.ok(src.includes('logout()'));
});
