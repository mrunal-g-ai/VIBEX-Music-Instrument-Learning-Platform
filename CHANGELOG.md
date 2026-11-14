# VIBEX Changelog

All notable changes to the VIBEX platform will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Created comprehensive `TODO.md` roadmap tracking autonomous development iterations.
- Created `CHANGELOG.md` to document all architectural and feature advancements.
- Created `TEST_REPORT.md` to report testing results, coverage, and unresolved issues.
- Added comprehensive automated unit test suites for Audio Engine DSP, Curriculum Data Integrity, Guitar Progress Service, GamifiedLearningMap Progression, and Multi-Instrument Engine (29 tests passing).
- Added multi-module navigator to `GamifiedLearningMap` supporting all 11 modules with previous/next controls and quick jump pills.
- Added interactive Instrument Switcher in `Navbar` with instant dropdown selector for Guitar, Keyboard, Violin, and Bansuri.
- Enabled full multi-instrument support in `ProfileView` for all 4 instruments with telemetry, focus areas, and repertoire milestones.
- Created `MultiInstrumentPracticeStudio` integrating `PianoVisualizer`, `ViolinVisualizer`, `BansuriVisualizer`, Tanpura drone, scale tuner, pitch detector, and exercises.
- Created `MultiInstrumentSongStudio` supporting repertoire song playback for Keyboard (Bach Minuet, Beethoven Ode to Joy, Clair de Lune), Bansuri (Saral Sargam, Aarti Melody, Yaman Alaap), and Violin (Twinkle Variations, Canon in D, Vivaldi Spring).
- Connected multi-instrument learning map in `LearnView` via `PracticeMapView`.

### Fixed
- Fixed critical bug in `GamifiedLearningMap` where lesson status was hardcoded to "Completed" for all sub-lessons.
- Fixed mastery calculation bug displaying 100% when progress was actually 0%.
- Fixed missing `first_step` achievement auto-unlock on Lesson 1.1 completion.
- Added missing `markLessonMastered` implementation in `GuitarProgressService`.
- Removed blank "Coming Soon" empty states blocking Piano, Violin, and Bansuri users.
