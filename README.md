<div align="center">

<img src="public/assets/brand/vibex-logo.png" width="110" alt="VIBEX Logo" />

# 🎵 VIBEX — AI Multi-Instrument Music Learning Platform

![VIBEX Banner](src/assets/images/vibex_hero_bansuri_1790614111939.jpg)

### **Master Piano, Guitar, Violin, and Bansuri through 144 Interactive Lessons, 3D-Illustrated Musical Kingdoms, Real-Time Audio DSP & AI Coaching**

[![License: Apache-2.0](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](LICENSE)
[![React](https://img.shields.io/badge/React-19.0-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-7.x-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8.3-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![PixiJS](https://img.shields.io/badge/PixiJS-v8.23-E72264)](https://pixijs.com/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.110+-009688?logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Unity](https://img.shields.io/badge/Unity-2.5D_URP-000000?logo=unity&logoColor=white)](unity-vibex-worlds/README.md)

[Current Status](#-current-status) • [Key Features](#-key-features) • [Musical Kingdoms](#-supported-instruments--musical-kingdoms) • [AI Mentors](#-meet-the-ai-mentors) • [Architecture](#%EF%B8%8F-architecture) • [Tech Stack](#-tech-stack) • [Quick Start](#-quick-start) • [API & Deployment](#-api-endpoints--deployment) • [Project Structure](#-project-structure)

</div>

---

## 📖 Overview

**VIBEX** is a full-stack, gamified music education ecosystem bridging Western and Indian Classical instrumental pedagogy with modern browser DSP, interactive visual worlds, and AI mentorship.

Learners explore four themed fantasy worlds—**Piano Kingdom**, **Guitar Grove**, **Violin Valley**, and **Bansuri Bay**—guided by AI mentors **Vibe** (Piano & Guitar) and **Echo** (Violin & Bansuri). Every session combines low-latency in-browser Web Audio DSP (YIN, MPM, 12-band polyphonic chromagram, and 22-Shruti microtonal analysis), ergonomic posture feedback, interactive instrument studios, and a FastAPI + PostgreSQL/Alembic backend.

---

## 📍 Current Status

| Area | Current State |
| :--- | :--- |
| **Frontend Shell** | 5-tab responsive navigation (**`HOME \| MAP \| PRACTICE \| SONGS \| PROFILE`**) with desktop Plum Purple sidebar and mobile bottom dock (`src/components/layout/ResponsiveNavigation.tsx`) |
| **Curriculum Scale** | **144 structured lessons** (**36 lessons × 4 instruments**) across **Acts I–III** (Beginner, Intermediate, Advanced), synced with PostgreSQL/SQLite (`backend/app/services/curriculum_catalog.py`) |
| **Adventure Map Engine** | Full-screen continuous 12-biome 3D-illustrated Candy-style map (`VibexUnityWorldExplorer.tsx`) with 3 bespoke 9:16 biome paintings per world (`public/assets/maps/`) and a transparent **PixiJS v8** atmospheric FX layer (`PixiAdventureCanvas.tsx`) |
| **Practice & Songs** | Dedicated multi-instrument Practice Studio (`PracticeView.tsx`), playable Songs Library (`SongsView.tsx`), honest streak & progress tracking (`UnifiedKingdomProgressService`), and Profile/Admin CMS (`ProfileView.tsx`, `AdminContentModal.tsx`) |
| **Backend & Persistence** | **FastAPI** v3.0.0 (`backend/app/main.py`) with **SQLAlchemy 2**, **Alembic** migrations (`0001`, `0002`), **PostgreSQL 16** (automatic **SQLite** `vibex.db` local fallback), **Redis** catalog caching (in-memory TTL fallback), JWT auth, and server-side **Google Gemini** mentor proxy |
| **3D / Native Worlds** | Unity 2.5D URP C# module (`unity-vibex-worlds/`) with WebGL & Android Unity-as-a-Library bridges (`unityWorldBridge.ts`) and GitHub Actions WebGL workflow |
| **Verification & Deploy** | TypeScript check (`npm run lint`) and Vite production bundle (`npm run build`) passing cleanly; Vercel (`vercel.json`) + Render (`render.yaml`) blueprints configured (see [`DEPLOYMENT.md`](DEPLOYMENT.md)) |

---

## ✨ Key Features

### 🗺️ 1. Continuous 3D-Illustrated Musical Kingdoms (Map)
- **4 Instrument Worlds**: **Piano Kingdom**, **Guitar Grove**, **Violin Valley**, and **Bansuri Bay**, rendered with stacked Act I–III 9:16 fantasy biome illustrations, cobblestone paths, sculpted lesson nodes, and Act Gateways.
- **PixiJS v8 Atmospheric Overlay**: `PixiAdventureCanvas.tsx` renders waterfall mist sparkles, floating musical glints, and interactive pointer ripples using the 6-colour VIBEX palette (`#F4607B`, `#F99E85`, `#F6D781`, `#78C681`, `#5A9AD6`, `#594EAD`).
- **In-Map Lesson Runner**: `MapLessonExperienceView.tsx`, `Lesson1_1Player.tsx`, and `FullScreenLessonView.tsx` provide step-by-step demonstrations, video/animated scenes, diagrams, and quizzes that unlock subsequent map nodes and award stars/XP.

### 🎯 2. Client-Side Web Audio DSP & 22-Shruti Engine
- **Dual Pitch Detection (`audioEngine.ts`)**: YIN (cumulative mean normalized difference + parabolic interpolation) and McLeod Pitch Method (NSDF) for low-latency monophonic tracking.
- **Polyphonic & Microtonal Intelligence (`polyphonicChordAnalyzer.ts`)**:
  - 12-pitch-class chromagram extraction and chord classification (Major, Minor, 7th, Maj7, Min7, Dim, Aug, Sus2, Sus4, Power 5th).
  - **22-Shruti Indian Classical Swara HUD** with Just Intonation ratios and selectable tonic (`Sa`) across Mandra, Madhya, and Taar saptaks.
  - Instrument-specific analyzers for guitar 6-string tuning, strumming onset BPM, violin vibrato rate/depth, and bansuri breath stability.
- **Built-in Synthesis**: Acoustic Tanpura drone (*Pa–Sa–Sa–Sa*), precision metronome, and physical-modeling instrument synthesizers.

### 👁️ 3. Biomechanical Posture & AI Speech Coaching
- **Vision & Posture Evaluator (`visionBiomechanicsService.ts`, `VisionMonitor.tsx`)**: Camera-based ergonomic checks tailored to Guitar, Keyboard, Violin, and Bansuri, with safe fallback simulation when camera access is unavailable.
- **Speech & AI Mentor (`speechCoach.ts`, `/api/ai-mentor/*`)**: Browser Web Speech Synthesis cues during practice plus a backend-proxied Google Gemini music mentor.

### 🎹 4. Practice Studio, Songs Library & Admin CMS
- **Practice Studio (`PracticeView.tsx`)**: Play & Learn, Free Play, Exercises, and Scales modes with interactive keybed/fretboard/fingerboard/bansuri views, metronome controls, and live microphone tracking.
- **Songs Studio (`SongsView.tsx`)**: Filterable catalog across instruments, genres (*Classical, Popular, Kids, Practice, Folk*), and difficulty tiers with tempo controls and play history tracking.
- **Profile & Admin CMS (`ProfileView.tsx`, `AdminContentModal.tsx`)**: User stats, practice history, theme overview, and role-gated `/api/admin/*` content management.

---

## 🎻 Supported Instruments & Musical Kingdoms

| Instrument | Kingdom | Mentor | Curriculum Structure | Acoustic & DSP Focus |
| :--- | :--- | :--- | :--- | :--- |
| **Piano / Keyboard** | **Piano Kingdom** | **Vibe** | 36 Lessons (Acts I–III) | Grand staff, 88-key geography, triads, Hanon agility, pedaling |
| **Guitar** | **Guitar Grove** | **Vibe** | 36 Lessons (Acts I–III) | Open & barre chords, 6-string tuning, strumming BPM, fingerstyle |
| **Violin** | **Violin Valley** | **Echo** | 36 Lessons (Acts I–III) | Fretless intonation, bowing plane, first-position fingering, vibrato |
| **Bansuri** | **Bansuri Bay** | **Echo** | 36 Lessons (Acts I–III) | Embouchure, 6-hole sealing, *Alankars*, *Meend*, 22-Shruti *Swar Sadhana* |

### 3D-Illustrated Adventure Worlds

<div align="center">

| Piano Kingdom | Guitar Grove | Violin Valley | Bansuri Bay |
| :---: | :---: | :---: | :---: |
| <img src="public/assets/maps/piano-kingdom-world.jpg" width="210" alt="Piano Kingdom World" /> | <img src="public/assets/maps/guitar-grove-world.jpg" width="210" alt="Guitar Grove World" /> | <img src="public/assets/maps/violin-valley-world.jpg" width="210" alt="Violin Valley World" /> | <img src="public/assets/maps/bansuri-bay-world.jpg" width="210" alt="Bansuri Bay World" /> |
| *Grand Piano Castle & Key Bridges* | *Acoustic Guitar Treehouse & Forest* | *Philharmonic Spire & Alpine Falls* | *Sacred Bamboo Groves & Ghat Mandap* |

</div>

### Instrument Visual Gallery

<div align="center">
  <img src="src/assets/images/vibex_hero_piano_1790614064462.jpg" width="48%" alt="Piano Mode" />
  <img src="src/assets/images/vibex_hero_guitar_1790614080065.jpg" width="48%" alt="Guitar Mode" />
  <br/><br/>
  <img src="src/assets/images/vibex_hero_violin_1790614095969.jpg" width="48%" alt="Violin Mode" />
  <img src="src/assets/images/vibex_hero_bansuri_1790614111939.jpg" width="48%" alt="Bansuri Mode" />
</div>

---

## 🧑‍🏫 Meet the AI Mentors

<div align="center">

| Vibe — Piano & Guitar Mentor | Echo — Violin & Bansuri Mentor |
| :---: | :---: |
| <img src="public/assets/characters/vibe-hero-cutout.png" height="220" alt="Vibe AI Mentor" /> | <img src="public/assets/characters/echo-hero-cutout.png" height="220" alt="Echo AI Mentor" /> |
| Guides **Piano Kingdom** & **Guitar Grove** with chord voicings, rhythm drills, and energetic coaching. | Guides **Violin Valley** & **Bansuri Bay** with fretless intonation, bowing cues, and *Swar Sadhana*. |

</div>

---

## 🏗️ Architecture

```mermaid
flowchart TD
    subgraph Client["Frontend SPA (React 19 + TypeScript + Vite 8 + Tailwind v4)"]
        UI["5-Tab App Shell (Home | Map | Practice | Songs | Profile)"]
        Map["Adventure Map (VibexUnityWorldExplorer + PixiJS v8 FX)"]
        DSP["Web Audio DSP (YIN, MPM, Chromagram, 22-Shruti, Synths)"]
        Vision["Vision & Speech (Biomechanics Evaluator + Web Speech)"]
        UnityBridge["Unity WebGL / Android Bridge (unityWorldBridge.ts)"]
        UI --> Map
        UI --> DSP
        UI --> Vision
        Map --> UnityBridge
    end

    subgraph Backend["FastAPI Backend v3.0.0 (backend/app/)"]
        API["REST Routers (/api/auth, /curriculum, /practice, /songs, /profile, /admin)"]
        Mentor["Gemini AI Mentor Proxy (/api/ai-mentor, /api/ai)"]
        Cache["Cache Layer (Redis or In-Memory TTL Fallback)"]
        ORM["SQLAlchemy 2 + Alembic Migrations"]
        API --> Cache
        API --> ORM
    end

    subgraph Infra["Persistence & External Services"]
        PG["PostgreSQL 16 (Prod) / SQLite vibex.db (Local Fallback)"]
        Redis["Managed Redis"]
        Gemini["Google Gemini API (GEMINI_API_KEY)"]
        CDN["S3 / Cloudflare R2 Media CDN"]
    end

    UI -->|"HTTPS JSON + JWT"| API
    UI -->|"Mentor Requests"| Mentor
    ORM --> PG
    Cache --> Redis
    Mentor --> Gemini
    API --> CDN
```

---

## 💻 Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend Core** | React `19.0.1`, TypeScript (`tsc --noEmit`), Vite `8.3.x`, Tailwind CSS `v4.3` |
| **UI, Motion & Graphics** | Lucide React `0.546`, Motion (`motion` `12.23`), Canvas-Confetti, PixiJS `v8.23` |
| **Client Audio & Vision** | Web Audio API (YIN, MPM, FFT Chromagram, 22-Shruti Analyzer, Karplus-Strong/Tanpura Synths), MediaRecorder, MediaDevices WebRTC, Web Speech Synthesis |
| **Backend API** | Python `3.11`, FastAPI `>=0.110`, Uvicorn, Pydantic v2, httpx, `numpy`, `librosa`, `soundfile` |
| **Database & Migrations** | PostgreSQL 16 (`psycopg2-binary`), SQLAlchemy `>=2.0`, Alembic `>=1.13` (SQLite `vibex.db` zero-config local fallback) |
| **Caching & Auth** | Redis `>=5.0` (with thread-safe in-memory TTL fallback), JWT (`python-jose`), `passlib` / `bcrypt` |
| **AI Integration** | Google GenAI SDK (`google-genai` / `@google/genai`), `gemini-2.0-flash` via server-side proxy |
| **3D / Native Worlds** | Unity 2.5D URP C# (`unity-vibex-worlds/`), Cinemachine, Addressables, WebGL `.jslib` & Android `unityLibrary` bridge |
| **Testing & Tooling** | Node native test runner via `tsx` (`tests/*.test.ts`), `pytest` (`backend/tests/test_backend.py`), .NET Core tests (`unity-vibex-worlds/Tests/`) |
| **Hosting & CI** | Vercel (`vercel.json`), Render Blueprint (`render.yaml`), GitHub Actions (`.github/workflows/unity-webgl-build.yml`) |

---

## ⚡ Quick Start

### Prerequisites
- **Node.js** 18+ (or **Bun**)
- **Python** 3.11+ (for the FastAPI backend)
- Modern browser with **Web Audio API** and **WebRTC** support

### 1. Clone & Configure Environment
```bash
git clone https://github.com/mrunal-g-ai/VIBEX-Music-Instrument-Learning-Platform.git
cd VIBEX-Music-Instrument-Learning-Platform
cp .env.example .env
```
> Leave `DATABASE_URL` and `REDIS_URL` unset locally if you want the zero-config SQLite (`vibex.db`) and in-memory cache fallbacks. Keep `GEMINI_API_KEY` strictly on the backend (never prefix with `VITE_`).

### 2. Start the Frontend (Vite on Port 3000)
```bash
npm install
npm run dev
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser.

### 3. Start the Backend API (FastAPI on Port 8000)
```bash
cd backend
python -m venv .venv
# Windows: .venv\Scripts\activate  |  macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
alembic upgrade head
uvicorn app.main:app --reload --port 8000
```
Health check: `http://localhost:8000/api/health`

### 4. Typecheck, Build & Test
```bash
# Frontend typecheck & production build
npm run lint
npm run build

# Frontend unit test suites (example)
npx tsx --test tests/*.test.ts

# Backend test suite
cd backend && pytest
```

---

## 🌐 API Endpoints & Deployment

### Core FastAPI Routers (`backend/app/routers/`)
- `GET /api/health` — Database, cache backend (`redis` / `memory-fallback`), audio engine, and Gemini status
- `/api/auth` — Registration, login, and JWT token session endpoints
- `/api/instruments` & `/api/curriculum` — 4 instruments and 144-lesson Acts I–III catalog
- `/api/progress` & `/api/practice` — Lesson progress sync, star/XP updates, and practice telemetry
- `/api/songs` & `/api/profile` — Song catalog and learner profile summaries
- `/api/ai` & `/api/ai-mentor` — Server-side Gemini AI mentor proxy
- `/api/admin` — Role-protected CMS endpoints for lessons, songs, and CDN media registration

### Production Deployment
See [`DEPLOYMENT.md`](DEPLOYMENT.md) for complete setup instructions using:
- **Frontend**: **Vercel** (`vercel.json`)
- **Backend + PostgreSQL 16 + Redis**: **Render Blueprint** (`render.yaml`)
- **Media Assets**: S3 / Cloudflare R2 behind HTTPS CDN

---

## 📁 Project Structure

```
VIBEX-Music-Instrument-Learning-Platform/
├── backend/                        # FastAPI v3.0.0 backend, Alembic & tests
│   ├── alembic/                    # Migrations (0001_initial_vibex_schema, 0002_curriculum_144_columns)
│   ├── app/
│   │   ├── routers/                # admin, ai_mentor, auth, curriculum, instruments, practice, profile, progress, songs
│   │   ├── services/               # curriculum_catalog (144 lessons), cache, seed, auth/audio helpers
│   │   ├── database.py             # SQLAlchemy 2 engine (PostgreSQL / SQLite fallback)
│   │   ├── main.py                 # FastAPI app & lifespan bootstrap
│   │   ├── models.py               # ORM models
│   │   └── schemas.py              # Pydantic schemas
│   ├── tests/                      # Backend pytest suite (test_backend.py)
│   └── requirements.txt
├── public/assets/                  # Static brand marks, Vibe/Echo sprites, 12 biome maps, lesson videos
├── src/
│   ├── assets/images/              # Hero imagery & banners
│   ├── components/
│   │   ├── admin/                  # AdminContentModal.tsx
│   │   ├── audio/                  # AudioIntelligenceStudio.tsx
│   │   ├── common/                 # VIBEXLogo, OfficialMentorSprite, VibexMentorAvatar, MagicalFloatingNotes
│   │   ├── home/                   # MentorHero, ContinueJourneyCard, ProgressSummary, RecentlyPlayed
│   │   ├── instruments/            # Piano, Guitar, Violin, Bansuri interactive visualizers
│   │   ├── kingdoms/               # Kingdom environments & adventure components
│   │   ├── layout/                 # ResponsiveNavigation.tsx (5-tab Sidebar + Bottom Dock), Navbar.tsx
│   │   ├── lessons/                # Lesson1_1Player, FullScreenLessonView, AnimatedLessonFramework, GuitarAnatomyExplorer
│   │   ├── piano/                  # PianoLearnView, PianoPracticeStudio, PianoKingdomAdventureMap
│   │   ├── practice/               # MetronomeDrawer, PitchVisualizer, SessionRecorderModal, VisionMonitor
│   │   ├── songs/                  # MultiInstrumentSongStudio
│   │   ├── theme/                  # InstrumentSwitcherModal, InstrumentTransitionOverlay
│   │   └── worlds/                 # VibexUnityWorldExplorer, PixiAdventureCanvas, MapLessonExperienceView
│   ├── contexts/                   # AuthContext, InstrumentContext
│   ├── data/
│   │   ├── kingdoms/               # pianoKingdomData, guitarGroveData, violinValleyData, bansuriBayData, kingdomRegistry
│   │   └── ...                     # Structured curricula & animated lesson collections
│   ├── services/                   # audioEngine, polyphonicChordAnalyzer, visionBiomechanicsService, speechCoach,
│   │                               # mapLayoutEngine, mapLessonResolver, unifiedKingdomProgressService,
│   │                               # unityWorldBridge, vibexApiClient, videoAssetRegistry
│   ├── theme/                      # vibexBrandTheme, instrumentThemes, themeEngine
│   ├── types/                      # vibex.ts, kingdomAdventure.ts, audioAnalysis.ts, vision.ts, guitarLessons.ts
│   ├── views/                      # HomeView, PracticeView, SongsView, ProfileView, OnboardingView, AchievementsView
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── tests/                          # 20 frontend TypeScript test suites (node:test via tsx)
├── unity-vibex-worlds/             # Unity 2.5D URP C# worlds, WebGL/Android bridges & .NET tests
├── .env.example                    # Environment template
├── DEPLOYMENT.md                   # Vercel + Render + PostgreSQL + Redis + R2/S3 guide
├── render.yaml                     # Render Blueprint spec
├── vercel.json                     # Vercel SPA & caching headers config
├── package.json
├── vite.config.ts
└── README.md
```

---

## 🔒 Permissions & Privacy

- **Microphone Access**: Processed locally in the browser's `AudioContext` for real-time pitch and chord analysis.
- **Camera Access**: Evaluated on-device for ergonomic posture landmarks; video streams are never stored or transmitted remotely.
- **Secrets Hygiene**: `.env*` files (except `.env.example`) are excluded via `.gitignore`; `GEMINI_API_KEY` stays strictly server-side.

---

## 🤝 Contributing

Contributions to VIBEX are warmly welcome!

1. **Fork the Repository**
2. **Create your Feature Branch**: `git checkout -b feature/amazing-feature`
3. **Commit your Changes**: `git commit -m "Add amazing new instrument module"`
4. **Push to the Branch**: `git push origin feature/amazing-feature`
5. **Open a Pull Request**

---

## 📄 License

This project is licensed under the **Apache-2.0 License** — see the [LICENSE](LICENSE) file for details.

---

<div align="center">

Made with 🎶 for musicians, learners, and educators worldwide.

**[⭐ Star this repository](https://github.com/mrunal-g-ai/VIBEX-Music-Instrument-Learning-Platform) if you find it inspiring!**

</div>
