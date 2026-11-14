# VIBEX Changelog

All notable changes to the VIBEX platform will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- **Procedural Animated Lesson Engine (Phase 3)**:
  - Created `ProceduralMentorPlayer.tsx` featuring timeline scrubber, play/pause (spacebar support), playback speed presets (0.5x, 0.75x, 1.0x, 1.25x), loop mode, step-by-step navigation, captions toggle, mentor view toggle, and fullscreen support.
  - Created `AnimatedMentorAvatar.tsx` 2D vector music mentor with facial expressions, automatic blinking, dialogue lip-sync, instrument-specific postures, and audio resonance wavelets.
  - Authored curated procedural animation scripts for Guitar (C Major Chord & Finger Arch), Keyboard (Middle C & Triad Harmonic Drop), Violin (Collarbone Posture & Open A/E String Bowing), and Bansuri (Embouchure & Holy Sa Swara) in `proceduralLessonsData.ts`.
  - Added live interactive checkpoints during lessons with real-time microphone pitch evaluation and cent deviation gauge.
  - Connected animated lesson launcher across `PracticeMapView` and `LearnView` for all supported instruments.
- **AI Music Mentor & Voice Pedagogy (Phase 4)**:
  - Created `AIMentorPanel.tsx` providing real-time interactive pedagogy chat with AI Mentor Aria / Vibe Maestro.
  - Integrated speech audio feedback via `SpeechCoach` and interactive quick-action drill chips.
  - Connected `/api/ai/mentor/chat` with intelligent offline expert music pedagogy heuristics fallback.
- **Computer Vision & Biomechanical Posture Analysis (Phase 5)**:
  - Enhanced `VisionMonitor.tsx` with dynamic 60 FPS skeletal landmark overlay rendering head, shoulders, elbows, and wrists over live webcam video.
  - Built instrument-tailored biomechanical calibration checklists for Guitar, Keyboard, Violin, and Bansuri.
  - Added simulated guide mode fallback providing visual target alignment when webcam is unavailable.
  - Integrated real-time posture score meter and wrist angle metrics with automatic feedback propagation.
- **Frontend / Backend Communication Architecture**:
  - Built `src/services/apiClient.ts` with bearer token auth and transparent offline fallback for all REST endpoints.
  - Embedded `AIMentorPanel` and `VisionMonitor` directly into `MultiInstrumentPracticeStudio.tsx` via intuitive tabbed interface.
- **Automated Testing**:
  - Added automated test suite `tests/proceduralLessons.test.ts` validating procedural scripts, timeline continuity, checkpoint pitch tolerances, and API client offline safety.
  - Reached 37 passing frontend unit tests and 8 passing backend integration tests (45 tests total).

### Fixed
- Fixed critical bug in `GamifiedLearningMap` where lesson status was hardcoded to "Completed" for all sub-lessons.
- Fixed mastery calculation bug displaying 100% when progress was actually 0%.
- Fixed missing `first_step` achievement auto-unlock on Lesson 1.1 completion.
- Added missing `markLessonMastered` implementation in `GuitarProgressService`.
- Removed blank "Coming Soon" empty states blocking Piano, Violin, and Bansuri users.
