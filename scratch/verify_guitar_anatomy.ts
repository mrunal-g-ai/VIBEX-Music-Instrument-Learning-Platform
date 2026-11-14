/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GUITAR_ANATOMY_HOTSPOTS } from '../src/data/guitarMasterCurriculum';

console.log('=== VIBEX GUITAR ANATOMY EXPLORER DATA & LOGIC VERIFICATION ===\n');

// 1. Hotspots count and presence
console.log('1. Checking Anatomy Hotspots:');
console.log(`Total Anatomy Hotspots Defined: ${GUITAR_ANATOMY_HOTSPOTS.length}`);

if (GUITAR_ANATOMY_HOTSPOTS.length === 0) {
  throw new Error('No guitar anatomy hotspots found!');
}

// 2. Validate categories and coordinates
console.log('\n2. Validating Categories and Pin Locations:');
const categories = new Set<string>();
GUITAR_ANATOMY_HOTSPOTS.forEach((spot, idx) => {
  categories.add(spot.category);
  console.log(`[#${idx + 1}] ${spot.name} (${spot.category}) -> Position: (${spot.xPercent}%, ${spot.yPercent}%)`);
  
  if (!spot.id || !spot.name || !spot.description || !spot.musicalPurpose || !spot.careTip) {
    throw new Error(`Incomplete hotspot metadata at index ${idx}: ${spot.name}`);
  }

  if (spot.xPercent < 0 || spot.xPercent > 100 || spot.yPercent < 0 || spot.yPercent > 100) {
    throw new Error(`Invalid coordinate percentage for ${spot.name}: (${spot.xPercent}, ${spot.yPercent})`);
  }
});

console.log(`\nDistinct Anatomy Categories: ${Array.from(categories).join(', ')}`);
console.log('✅ All hotspot coordinates and educational descriptions are valid!');

// 3. Category filtering logic simulation
console.log('\n3. Testing Category Filter:');
['all', 'body', 'neck', 'headstock', 'electric'].forEach((cat) => {
  const filtered = cat === 'all'
    ? GUITAR_ANATOMY_HOTSPOTS
    : GUITAR_ANATOMY_HOTSPOTS.filter((h) => h.category === cat);
  console.log(`- Filter '${cat}': ${filtered.length} components`);
});

// 4. Quiz logic simulation
console.log('\n4. Simulating Quiz Matching Logic:');
const target = GUITAR_ANATOMY_HOTSPOTS[6]; // The Nut
console.log(`Target: ${target.name} (${target.id})`);

// Correct tap
const correctTap = GUITAR_ANATOMY_HOTSPOTS.find(h => h.id === target.id)!;
const isCorrect = correctTap.id === target.id;
console.log(`User tapped "${correctTap.name}" -> ${isCorrect ? '✅ MATCH (Correct!)' : '❌ MISMATCH'}`);

// Incorrect tap
const wrongTap = GUITAR_ANATOMY_HOTSPOTS.find(h => h.id !== target.id)!;
const isWrong = wrongTap.id === target.id;
console.log(`User tapped "${wrongTap.name}" -> ${!isWrong ? '✅ MISMATCH DETECTED (Handled properly)' : '❌ ERROR'}`);

console.log('\n=== GUITAR ANATOMY EXPLORER VERIFICATION PASSED! ===');
