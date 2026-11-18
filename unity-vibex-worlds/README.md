# VIBEX Unity C# Musical Worlds Module (`unity-vibex-worlds`)

## Architecture Overview
This Unity 2022.3 LTS / Unity 6 (Universal Render Pipeline 2.5D) project implements the **four empty interactive musical fantasy worlds** for VIBEX using C#, URP, Cinemachine, Addressables, Particle Systems, and 2D/2.5D layered sprite illustrations:

1. **Piano Kingdom** (`piano_kingdom` · Mentor: Vibe)
2. **Guitar Grove** (`guitar_grove` · Mentor: Vibe)
3. **Violin Valley** (`violin_valley` · Mentor: Echo)
4. **Bansuri Bay** (`bansuri_bay` · Mentor: Echo)

All four worlds strictly use the **Official VIBEX 6-Colour Brand Palette**:
- Dusty Red `#F4607B`
- Dreamcicle `#F99E85`
- Dandelion `#F6D781`
- Spring Green `#78C681`
- Blue Lagoon `#5A9AD6`
- Plum Purple `#594EAD`

All worlds are **strictly empty of lessons, numbered nodes, stars, XP, or educational text** in this phase. Only illustrated scenery, pathways, bridges, water bodies, animated flora, ambient particles, and purely decorative landmark interactions are present.

## Integration Strategy (Web + Android)

### 1. Web Application (React + Unity WebGL)
- Open `unity-vibex-worlds/` in Unity 2022.3 LTS+ with WebGL Build Support.
- Run menu **`VIBEX -> Build WebGL Worlds to React App`**.
- Output exports to `public/unity-worlds/Build/`.
- `src/services/unityWorldBridge.ts` automatically detects `public/unity-worlds/Build/vibex-worlds.loader.js`, mounts the Unity WebGL canvas, and communicates via `unityInstance.SendMessage("VibexBridge", ...)` and `VibexBridge.jslib`.
- When running in an environment where the Unity WebGL binary has not yet been exported (or inside mobile WebViews that restrict WebGL memory), VIBEX seamlessly activates the synchronized **Interactive 2.5D Magical World Engine** (`src/components/worlds/`) implementing the identical bridge interface, camera physics, environmental animations, and decorative landmark reactions.

### 2. Android Application (Unity-as-a-Library — Recommended)
- **Important**: Do NOT embed Unity WebGL inside an Android WebView — mobile WebViews have inconsistent WebGL2 memory limits and touch latency.
- Instead, run **`VIBEX -> Export Android Unity-as-a-Library`** to generate a native `unityLibrary` Gradle module.
- Communicate natively via `UnityPlayer.UnitySendMessage("VibexBridge", "LoadWorld", instrumentKey)` and `VibexAndroidBridge.cs` (`AndroidJavaClass("com.vibex.music.unity.VibexUnityHostBridge")`).

## Bidirectional JS <-> Unity Bridge Contract
| Direction | Method | Payload | Purpose |
| :--- | :--- | :--- | :--- |
| React -> Unity | `LoadWorld` | `"keyboard" \| "guitar" \| "violin" \| "bansuri"` | Unloads previous world via Addressables & loads only the active instrument world |
| React -> Unity | `ZoomIn` / `ZoomOut` / `ResetCamera` | `""` | Smooth Cinemachine zoom & recenter |
| React -> Unity | `SetReducedMotion` | `"true" \| "false"` | Toggles accessibility reduced motion |
| Unity -> React | `onWorldLoaded` | `(worldId, instrument)` | Signals world asset readiness |
| Unity -> React | `onLandmarkInteracted` | `(landmarkId, effectType)` | Fires purely decorative feedback & chime |
| Unity -> React | `onCameraChanged` | `{ x, y, zoom }` | Syncs camera HUD state |
