# VIBEX Changelog

All notable changes to the VIBEX platform will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- **Web Audio Polyphonic Chord FFT Analyzer & Microtonal 22-Shruti Swara Tuner (Batch 3)**:
  - Created `src/types/audioAnalysis.ts` defining data models for chromagram energy distributions, chord candidates (Major, Minor, 7th, Maj7, Min7, Dim, Aug, Sus4, Sus2, 5th), 22 Shrutis, Swaras, string tuning, violin vibrato, and bansuri breath stability.
  - Implemented `src/services/polyphonicChordAnalyzer.ts`:
    - Real-time 12-pitch-class chromagram feature extraction from 4096-point FFT magnitude buffers with noise floor suppression (`extractChromagram`).
    - Polyphonic chord template matching with negative penalty for non-chord tones and root bonus (`classifyChordFromChromagram`).
    - Authentic 22-Shruti Indian classical music framework using historical Just Intonation mathematical ratios and configurable tonic pitch selection (`detectMicrotonalSwara`).
    - Saptak determination (Mandra, Madhya, Taar).
    - Guitar 6-string standard tuning tracker with dynamic peg adjustment advice (`evaluateGuitarStringTuning`).
    - Violin vibrato frequency modulation rate (Hz) and depth (cents) analyzer (`analyzeViolinVibrato`).
    - Bansuri breath turbulence and pitch jitter stability analyzer (`analyzeBansuriStabilityAndBreath`).
    - Guitar strumming rhythm & transient onset BPM estimator (`analyzeGuitarStrummingRhythm`).
    - Audio pipeline controller (`LiveAudioIntelligenceEngine`) with safe mic lifecycle and headless fallback.
  - Built interactive real-time UI `src/components/audio/AudioIntelligenceStudio.tsx`:
    - Cents needle meter (-50c to +50c with ±5c sweet spot).
    - Detected Chord & Notes display.
    - 12-band Chromagram equalizer spectrum.
    - 22-Shruti Swara HUD with configurable tonic picker.
    - Guitar 6-string card array with live advice.
    - Integrated into `MultiInstrumentPracticeStudio.tsx` under the new "Audio DSP" practice tab.
  - Authored `tests/polyphonicChordAnalyzer.test.ts` (24 tests covering synthetic audio, known chords, noise, 22-shruti ratios, vibrato, tuning, and strumming rhythm).

- **Computer Vision Biomechanical Monitoring System (Batch 2)**:
  - Created `src/types/vision.ts` establishing type-safe models for MediaPipe Pose (33 points) and Hand landmarks (21 points), biomechanical joint metrics, and ergonomic violations.
  - Implemented `src/services/visionBiomechanicsService.ts`:
    - Mathematical 2D angle (`calculateAngle2D`), Euclidean distance, and spine inclination (`calculateSpineAngle`) calculators.
    - Finger knuckle curvature ratio (`calculateKnuckleCurvatureRatio`) evaluating arched vs flat fingers.
    - Dynamic script loader (`DynamicMediaPipeLoader`) with timeout and graceful offline fallback.
    - Robust camera stream manager (`VisionCameraManager`) with typed error handling for `NotAllowedError` (camera permission denied) and `NotFoundError`.
    - Multi-instrument ergonomic deviation detectors:
      - Guitar: fretting wrist collapse (< 140° bend) and flattened fingers.
      - Keyboard: dropped wrists below keybed plane and collapsed hand arch.
      - Violin: dropped scroll (< 60° arm angle) and collapsed "waiter's tray" left wrist.
      - Bansuri: arm over-extension and curled claw fingertips.
    - Transparent technical limitation disclaimers communicating single 2D webcam physical boundaries.
  - Upgraded `src/components/practice/VisionMonitor.tsx`:
    - Real-time mirrored video stream and 2D canvas skeletal tracking overlay.
    - Live telemetry pills (Status, Detection Confidence %, Posture Score %, Wrist Angle, 60 FPS monitor).
    - Ergonomic violations drawer with specific mechanical corrections.
    - Expandable "Webcam Scope & Realism" disclaimer modal.
  - Authored automated unit test suite `tests/visionBiomechanics.test.ts` (18 tests covering all posture edge cases, missing landmarks, camera permission errors, and dynamic loader fallback).

- **Autonomous Ralph Loop Execution Workflow & Persistent Memory Infrastructure**:
  - Authored `AGENT_INSTRUCTIONS.md` defining the 7-step loop lifecycle (Analyze → Plan → Implement → Test → Debug → Update Memory → Report), guardrails, and no-mock standards.
  - Created `VIBEX_ROADMAP.md` covering the master multi-instrument platform architecture, technical stack, 8-phase execution roadmap, and Ralph Loop iteration cadence.
  - Established `PROGRESS.md` live state machine tracking batch progression, test baselines, known debt, and explicit resumption checkpoints.
  - Harmonized `TODO.md`, `CHANGELOG.md`, and `TEST_REPORT.md` across all development streams.

- **10-Step Reusable Animated Music Lesson Content Engine**:
  - Defined structured lesson specification in `src/types/animatedLessonEngine.ts` enforcing the complete 10-step pedagogical model across all instruments:
    1. Animated instructor introduction (`intro`)
    2. Instrument demonstration (`instrument_demo`)
    3. Correct body posture (`posture_guide`)
    4. Correct hand positioning (`hand_positioning`)
    5. Finger-by-finger movement (`finger_movement`)
    6. Note or chord demonstration (`note_chord_demo`)
    7. Reference sound (`reference_sound`)
    8. Common mistakes analysis (`common_mistakes`)
    9. Corrective mechanical demonstration (`corrective_demo`)
    10. Guided practice checkpoint (`guided_practice`)
  - Built `AnimatedLessonFramework.tsx` reusable player component with dynamic perspective switcher:
    - *Full Teacher View* (`front_full`)
    - *Action Zoom View* (`closeup_action`)
    - *Hand Dome View* (`overhead_hands`)
    - *Posture Angle Profile* (`side_posture`)
  - Created dynamic movement path vector renderer with animated SVG arrows indicating finger trajectory, pick direction, bow stroke, and breath airstreams.
  - Implemented color-coded finger numbering (0=Thumb, 1=Index, 2=Middle, 3=Ring, 4=Pinky) with knuckle arch indicators.
  - Built Common Mistakes vs Corrective Fix comparison view featuring root-cause mechanical analysis and corrective actions.
  - Created initial complete 10-step animated educational lesson collection across Guitar, Keyboard, Violin, and Bansuri in `ANIMATED_LESSONS_COLLECTION`.
  - Implemented explicit implementation tier tracking (`fully_implemented_animation`, `rendered_video_asset`, `interactive_3d_demonstration`, `planned_content`) to prevent presenting unfinished content as complete videos.
  - Added automated test suite `tests/animatedLessonFramework.test.ts` (6 tests).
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
  - Authored curated procedural animation scripts for Guitar, Keyboard, Violin, and Bansuri in `proceduralLessonsData.ts`.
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
  - Reached 47 passing frontend unit tests across 8 test suites and 8 passing backend integration tests (55 tests total).

### Fixed
- Fixed critical bug in `GamifiedLearningMap` where lesson status was hardcoded to "Completed" for all sub-lessons.
- Fixed mastery calculation bug displaying 100% when progress was actually 0%.
- Fixed missing `first_step` achievement auto-unlock on Lesson 1.1 completion.
- Added missing `markLessonMastered` implementation in `GuitarProgressService`.
- Removed blank "Coming Soon" empty states blocking Piano, Violin, and Bansuri users.
