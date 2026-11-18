/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  VIBEX_OFFICIAL_COLORS,
  VIBEX_SIX_COLOR_SWATCHES,
} from '../src/theme/vibexBrandTheme';
import {
  getAllEmptyWorlds,
  getEmptyWorldByInstrument,
  clampCameraState,
  WORLD_CAMERA_BOUNDS,
  VibexUnityWorldBridge,
} from '../src/services/unityWorldBridge';

describe('VIBEX — Four Empty Interactive Musical Worlds & Unity C# Architecture', () => {
  it('should define the exact official six-colour VIBEX palette', () => {
    assert.strictEqual(VIBEX_SIX_COLOR_SWATCHES.length, 6);
    assert.strictEqual(VIBEX_OFFICIAL_COLORS.dustyRed, '#F4607B');
    assert.strictEqual(VIBEX_OFFICIAL_COLORS.dreamcicle, '#F99E85');
    assert.strictEqual(VIBEX_OFFICIAL_COLORS.dandelion, '#F6D781');
    assert.strictEqual(VIBEX_OFFICIAL_COLORS.springGreen, '#78C681');
    assert.strictEqual(VIBEX_OFFICIAL_COLORS.blueLagoon, '#5A9AD6');
    assert.strictEqual(VIBEX_OFFICIAL_COLORS.plumPurple, '#594EAD');
  });

  it('should define all four distinct empty musical worlds with strict mentor assignments', () => {
    const worlds = getAllEmptyWorlds();
    assert.strictEqual(worlds.length, 4);

    const piano = getEmptyWorldByInstrument('keyboard');
    const guitar = getEmptyWorldByInstrument('guitar');
    const violin = getEmptyWorldByInstrument('violin');
    const bansuri = getEmptyWorldByInstrument('bansuri');

    assert.strictEqual(piano.worldId, 'piano_kingdom');
    assert.strictEqual(piano.mentorName, 'Vibe');

    assert.strictEqual(guitar.worldId, 'guitar_grove');
    assert.strictEqual(guitar.mentorName, 'Vibe');

    assert.strictEqual(violin.worldId, 'violin_valley');
    assert.strictEqual(violin.mentorName, 'Echo');

    assert.strictEqual(bansuri.worldId, 'bansuri_bay');
    assert.strictEqual(bansuri.mentorName, 'Echo');
  });

  it('should strictly guarantee all four worlds are EMPTY of lessons, numbers, and progress nodes', () => {
    const worlds = getAllEmptyWorlds();
    for (const world of worlds) {
      assert.strictEqual(world.containsLessons, false, `${world.displayName} must contain zero lessons`);
      assert.strictEqual(world.lessonNodeCount, 0, `${world.displayName} must have 0 lesson nodes`);
      assert.ok(world.landmarks.length >= 4, `${world.displayName} must expose decorative landmarks`);
      for (const landmark of world.landmarks) {
        assert.strictEqual(
          landmark.opensLessonPage,
          false,
          `Landmark ${landmark.id} must remain purely decorative`
        );
      }
    }
  });

  it('should accurately clamp camera pan and zoom within world bounds', () => {
    const zoomedMax = clampCameraState({ x: 0, y: 0, zoom: 9.0 }, 900, 1600, 400, 700);
    assert.strictEqual(zoomedMax.zoom, WORLD_CAMERA_BOUNDS.MAX_ZOOM);

    const zoomedMin = clampCameraState({ x: 0, y: 0, zoom: 0.1 }, 900, 1600, 400, 700);
    assert.strictEqual(zoomedMin.zoom, WORLD_CAMERA_BOUNDS.MIN_ZOOM);

    const clampedPan = clampCameraState({ x: 9999, y: -9999, zoom: 1.0 }, 900, 1600, 400, 700);
    assert.strictEqual(clampedPan.x, 250);
    assert.strictEqual(clampedPan.y, -450);
  });

  it('should enforce single-world residency and unload previous worlds on switch', () => {
    const bridge = VibexUnityWorldBridge.getInstance();
    bridge.unloadActiveWorld();

    const startMetrics = bridge.getLifecycleMetrics();
    bridge.loadWorld('keyboard');
    assert.strictEqual(bridge.getLifecycleMetrics().activeWorldId, 'piano_kingdom');

    bridge.loadWorld('guitar');
    assert.strictEqual(bridge.getLifecycleMetrics().activeWorldId, 'guitar_grove');
    assert.ok(
      bridge.getLifecycleMetrics().unloadedCount > startMetrics.unloadedCount,
      'Previous world must be unloaded when switching'
    );

    bridge.loadWorld('violin');
    assert.strictEqual(bridge.getLifecycleMetrics().activeWorldId, 'violin_valley');

    bridge.loadWorld('bansuri');
    assert.strictEqual(bridge.getLifecycleMetrics().activeWorldId, 'bansuri_bay');
  });

  it('should verify complete Unity C# project files and JS/Android bridges exist on disk', () => {
    const root = path.resolve(process.cwd(), 'unity-vibex-worlds');
    const requiredFiles = [
      'README.md',
      'Packages/manifest.json',
      'ProjectSettings/ProjectVersion.txt',
      'ProjectSettings/EditorBuildSettings.asset',
      'ProjectSettings/TagManager.asset',
      'Assets/Plugins/WebGL/VibexBridge.jslib',
      'Assets/Scripts/Vibex.Worlds.Runtime.asmdef',
      'Assets/Scripts/Core/VibexPalette.cs',
      'Assets/Scripts/Core/WorldDefinition.cs',
      'Assets/Scripts/Core/WorldCameraMath.cs',
      'Assets/Scripts/Core/VibexWorldManager.cs',
      'Assets/Scripts/Camera/AdventureCameraController.cs',
      'Assets/Scripts/Environment/AmbientEnvironmentAnimator.cs',
      'Assets/Scripts/Interaction/LandmarkInteractionController.cs',
      'Assets/Scripts/Worlds/ProceduralSpriteFactory.cs',
      'Assets/Scripts/Worlds/MusicalWorldBuilders.cs',
      'Assets/Scripts/Bridge/VibexWebGLBridge.cs',
      'Assets/Scripts/Bridge/VibexAndroidBridge.cs',
      'Assets/Scripts/Editor/Vibex.Worlds.Editor.asmdef',
      'Assets/Scripts/Editor/VibexSceneSetup.cs',
      'Assets/Scripts/Editor/VibexBuildPipeline.cs',
      'Assets/Tests/PlayMode/Vibex.Worlds.PlayModeTests.asmdef',
      'Assets/Tests/PlayMode/VibexWorldsPlayModeTests.cs',
    ];

    for (const rel of requiredFiles) {
      const fullPath = path.join(root, rel);
      assert.ok(fs.existsSync(fullPath), `Missing Unity C# file: ${rel}`);
    }
  });
});
