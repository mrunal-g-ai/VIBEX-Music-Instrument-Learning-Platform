# VIBEX Changelog

All notable changes to the VIBEX platform will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- **Multi-Track Accompaniment & Dedicated Song Learning Studio (Phase 6)**:
  - Upgraded `MultiInstrumentSongStudio.tsx` to a complete interactive song learning environment supporting all 4 instruments (Guitar, Keyboard, Violin, Bansuri).
  - Added classic Guitar repertoire arrangements (*Smoke on the Water (0-3-5 Riff)* by Deep Purple, *Nothing Else Matters (Em Arpeggio)* by Metallica) with fretboard visualizer support.
  - Implemented section-by-section breakdown (Intro, Themes, Ascents, Cadence, Outro) with seamless section looping.
  - Created a 4-track backing stems mixer allowing users to independently toggle Lead Guide, Rhythm Drums (metronome woodblock), Bass Root fundamental, and Tanpura Drone.
  - Added dynamic practice tempo scaling (50%, 65%, 75%, 85%, 100%) with proportionally scaled durations and intervals.
  - Added interactive Play-Along Scoring Mode: uses live microphone pitch detection to calculate real-time hits, streaks, accuracy scores, and performance completion modals.
  - Created `tests/songStudio.test.ts` unit test suite covering repertoire integrity, section boundaries, physical mappings, and tempo calculation (4 tests).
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
  - Reached 41 passing frontend unit tests across 7 test suites and 8 passing backend integration tests (49 tests total).

### Fixed
- Fixed critical bug in `GamifiedLearningMap` where lesson status was hardcoded to "Completed" for all sub-lessons.
- Fixed mastery calculation bug displaying 100% when progress was actually 0%.
- Fixed missing `first_step` achievement auto-unlock on Lesson 1.1 completion.
- Added missing `markLessonMastered` implementation in `GuitarProgressService`.
- Removed blank "Coming Soon" empty states blocking Piano, Violin, and Bansuri users.
