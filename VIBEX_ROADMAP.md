# VIBEX Master Platform Roadmap
## AI-Powered Multi-Instrument Music Education Platform

**Version:** 2.0.0-alpha  
**Architecture:** Autonomous Iterative Development (Ralph Loop)  
**Supported Instruments:** Guitar, Keyboard / Piano, Violin, Bansuri (Indian Bamboo Flute)  
**Last Updated:** 2026-11-14

---

## 1. Executive Summary & Vision

VIBEX is a production-grade, AI-powered music learning platform engineered to bridge the gap between static instructional videos and expensive 1-on-1 private music tutoring. By coupling **high-precision Web Audio DSP** (YIN/MPM pitch tracking, microtonal deviation detection) with **real-time computer vision biomechanics** (posture and finger tracking) and an **animated 10-step pedagogical content engine**, VIBEX provides interactive, real-time corrective feedback for acoustic and digital instruments.

---

## 2. System Architecture & Tech Stack

```
┌────────────────────────────────────────────────────────────────────────┐
│                          PRESENTATION LAYER                            │
│   React 19 + TypeScript + Vite + Tailwind CSS v4 + Motion + Lucide     │
│   - Multi-Instrument Navigation (Guitar, Keyboard, Violin, Bansuri)   │
│   - Gamified Learning Map & Progress Dashboard                         │
│   - Reusable 10-Step Animated Masterclass Player Framework            │
│   - Multi-Track Accompaniment & Song Learning Studio                  │
│   - Interactive Instrument Visualizers (Fretboard, Keys, Fingerboard) │
└───────────────────────┬────────────────────────┬───────────────────────┘
                        │                        │
                        ▼                        ▼
┌──────────────────────────────────┐ ┌───────────────────────────────────┐
│        AUDIO SIGNAL ENGINE       │ │     COMPUTER VISION & SENSING     │
│ - Web Audio API Synthesizers     │ │ - MediaPipe Skeletal Tracking     │
│ - YIN & MPM Pitch Detectors      │ │ - Canvas 2D Biomechanical Overlay │
│ - Microtonal Cents Gauge         │ │ - Posture Ergonomics Analyzer     │
│ - Multi-Track Stems Mixer        │ │ - Finger & Bow Placement Guides   │
│ - Web Speech API Voice Mentor    │ │ - Camera Orientation Calibrator   │
└───────────────────────┬──────────┘ └───────────────────┬───────────────┘
                        │                                │
                        ▼                                ▼
┌────────────────────────────────────────────────────────────────────────┐
│                      APPLICATION & API CLIENT LAYER                    │
│   - Typed API Client (`src/services/apiClient.ts`)                     │
│   - Transparent Offline Heuristics Fallbacks                           │
│   - Progress & State Services (`guitarProgressService.ts`, etc.)       │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │ HTTP / REST / WebSockets
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│                          BACKEND API SERVICES                          │
│   FastAPI (Python 3.11) + SQLAlchemy ORM + Pydantic v2                 │
│   - Audio Analysis Engine (Librosa, NumPy, SciPy)                      │
│   - AI Mentor Service (Pedagogy LLM + Expert Heuristic Engine)        │
│   - Curriculum & Progression Endpoints                                 │
│   - User Authentication & Cloud Sync (PostgreSQL / SQLite)             │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Core Development Phases & Deliverables

### Phase 1: Architectural Foundations & Autonomous Workflow (Completed)
- [x] Standardize multi-instrument type definitions (`guitar`, `keyboard`, `violin`, `bansuri`).
- [x] Configure persistent Ralph Loop workflow (`AGENT_INSTRUCTIONS.md`, `PROGRESS.md`, `TODO.md`, `CHANGELOG.md`, `TEST_REPORT.md`, `VIBEX_ROADMAP.md`).
- [x] Establish unified automated test suite (`npm test`: `node:test` + `tsx` for frontend, `unittest` for FastAPI backend).
- [x] Implement robust offline-first API client (`apiClient.ts`) ensuring zero client breakage when the backend is offline.

### Phase 2: Multi-Instrument Pedagogical Curricula (Completed & Expanding)
- [x] **Guitar**: 11 structured modules (Fundamentals, Open Chords, Strumming Mechanics, Transitions, Barre Chords, Scales, Fingerstyle, Lead Guitar, Expression, Song Mastery, Performance Capstone).
- [x] **Keyboard / Piano**: 10 structured modules (Key Geography, Finger Numbering 1–5, Middle C, Both-Hand Coordination, Major/Minor Triads, Inversions, Arpeggios, Sight Reading, Pedal Control, Classical/Pop Repertoire).
- [x] **Violin**: 8 structured modules (Bow Hold 'Bunny Ear' mechanics, Open Strings G-D-A-E, First Position Tapes, Detaché & Legato Bowing, Intonation Accuracy, Shifting, Vibrato Preparation, Baroque & Folk Etudes).
- [x] **Bansuri**: 8 structured modules (Embouchure Lip-Blowing Technique, Seven-Hole Finger Sealing, Sa-Re-Ga-Ma-Pa-Dha-Ni Swara mapping, Komal/Teevra microtones, Meend glides, Alankars, Raga Yaman, Raga Bhairav).
- [ ] Adaptive progression engine adjusting difficulty dynamically based on detected student accuracy.

### Phase 3: 10-Step Animated Educational Content Engine (Completed)
- [x] Standardized 10-step pedagogical phase machine:
  1. `intro`: Animated instructor greeting and learning objectives.
  2. `instrument_demo`: Full-tempo virtuoso demonstration.
  3. `posture_guide`: Ergonomic sitting, spine, shoulder, and neck alignment.
  4. `hand_positioning`: Thumb anchor, wrist arch, and palm relaxation.
  5. `finger_movement`: Step-by-step finger drops and articulation.
  6. `note_chord_demo`: Note names, frequencies, and fret/key indicators.
  7. `reference_sound`: Pure synthesized acoustic audio reference.
  8. `common_mistakes`: Visual red-flag indicators of bad technique.
  9. `corrective_demo`: Side-by-side biomechanical correction.
  10. `guided_practice`: Interactive live play-along evaluation.
- [x] Multi-camera perspective switching: `front_full`, `closeup_action`, `overhead_hands`, `side_posture`.
- [x] Vector motion paths (SVG directional arrows for strums, bow strokes, finger arcs, breath air streams).
- [x] Distinction badge system (`fully_implemented_animation`, `rendered_video_asset`, `interactive_3d_demonstration`, `planned_content`).
- [x] Integrated `AnimatedLessonFramework.tsx` connected to `LearnView.tsx` and `PracticeMapView.tsx`.

### Phase 4: Audio Signal Processing & Pitch Recognition (In Progress)
- [x] Web Audio synthesis engine with physical modeling approximations for all 4 instruments.
- [x] Real-time YIN pitch detection algorithm implementation.
- [x] McLeod Pitch Method (MPM) implementation for polyphonic pitch stability.
- [x] Logarithmic microtonal cents error calculation (`1200 * log2(f / f_target)`).
- [ ] Polyphonic chord detection via Fast Fourier Transform (FFT) chroma feature extraction.
- [ ] Noise-gate and room-reverb cancellation filter pipeline for noisy laptop microphones.

### Phase 5: Computer Vision & Biomechanical Ergonomics (Completed)
- [x] Real-time canvas landmark overlay (`VisionMonitor.tsx`) with 30fps rendering.
- [x] Instrument-specific ergonomic calibration rules (Guitar neck angle, Piano wrist elevation, Violin bow angle, Bansuri flute tilt).
- [x] Fallback simulated guide mode for environments without camera access or permissions.
- [ ] Automated MediaPipe Pose/Hands CDN model loading and skeletal pipeline integration.

### Phase 6: Multi-Track Accompaniment & Song Learning Studio (Completed)
- [x] Song learning workbench (`MultiInstrumentSongStudio.tsx`) with full repertoire for all 4 instruments.
- [x] Section-by-section breakdown (Intro, Verse, Chorus, Solo, Outro) with seamless looping.
- [x] 4-track audio backing stem mixer:
  - Lead Instrument Guide
  - Rhythm / Drums Section
  - Bassline Root
  - Tanpura / Harmonic Drone
- [x] Variable tempo time-stretching (50%, 65%, 75%, 85%, 100% speed).
- [x] Real-time pitch verification scoring mode with streak multipliers and accuracy evaluation modal.

### Phase 7: Gamification, Mastery Analytics & Social Jam Rooms (Planned)
- [x] XP points, daily practice streak counter, skill tree unlocking logic.
- [ ] Global & Instrument-specific leaderboards.
- [ ] Interactive Practice Journal with historical session recordings, audio waveform review, and AI critique logs.
- [ ] Real-time WebRTC low-latency collaborative jam rooms for remote student-teacher sessions.

### Phase 8: Full-Stack Production Hardening & PWA (Planned)
- [x] Verified zero TypeScript compilation errors (`tsc --noEmit`).
- [x] Production build bundling optimized (`dist/` asset size < 1MB gzipped).
- [ ] Service Worker offline caching for audio samples, lessons, and visual assets (PWA).
- [ ] Docker compose multi-container orchestration (FastAPI, Redis, PostgreSQL, Nginx).
- [ ] End-to-end automated smoke tests using Playwright.

---

## 4. Ralph Loop Iteration Cadence

VIBEX follows the strict Ralph Loop cadence:
```
Turn Cycle:
Analyze ──► Plan ──► Implement ──► Test ──► Debug ──► Update Memory ──► Report
```

| Iteration Batch | Scope | Status |
| :--- | :--- | :--- |
| **Batch 1** | Ralph Loop Setup, Memory Infrastructure & Baseline Verification | Completed |
| **Batch 2** | MediaPipe Hand/Pose Live Landmark Integration & Biomechanics | Completed |
| **Batch 3** | Web Audio Polyphonic Chord FFT Analyzer & Microtonal Swara Tuner | Completed |
| **Batch 4** | Procedural Animated Lesson Engine & 13-Lesson Guitar Beginner Journey | Completed |
| **Batch 5** | Offline PWA Service Worker, Audio Asset Preloading & IndexedDB | Scheduled |
| **Batch 6** | Production Dockerization, Full-Stack E2E Test Suite & Hardening | Scheduled |

---

## 5. Verification Standards & Quality Gates

Every implementation batch must satisfy:
1. **Zero TypeScript Errors**: `npm run lint` must exit with code 0.
2. **All Automated Tests Pass**: `npm test` must run both frontend and backend suites with 100% pass rate.
3. **Clean Production Build**: `npm run build` must compile without warnings or missing exports.
4. **Pedagogical Integrity**: Lessons must never display mock video placeholders without honest tier labels.
5. **No Blind Remote Pushes**: Remote git updates require explicit authorization.
