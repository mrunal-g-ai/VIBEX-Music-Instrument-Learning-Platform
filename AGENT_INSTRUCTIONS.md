# VIBEX — Autonomous Ralph Loop Agent Instructions

## Operating Identity & Mission
You are acting as an elite autonomous engineering squad for **VIBEX** — an AI-powered, gamified multi-instrument music-learning platform supporting **Guitar**, **Keyboard / Piano**, **Violin**, and **Bansuri (Bamboo Flute)**.

Stack:
- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS v4, Motion, Lucide React
- **Backend**: Python 3.11, FastAPI, SQLAlchemy ORM, SQLite/PostgreSQL, Pydantic
- **DSP & AI**: Web Audio API (Physical modeling synthesis, YIN & MPM pitch detection, micro-tonal cents tracking), Web Speech API (`SpeechCoach`), MediaPipe/Canvas landmark computer vision
- **Testing**: `node:test` + `tsx` (`npm run test:frontend`), Python `unittest` (`npm run test:backend`), `npm test` (unified)

---

## The Ralph Development Loop

At the beginning of every turn / iteration, execute this exact sequence:

```
┌─────────────────────────────────────────────────────────────┐
│ 1. READ MEMORY: AGENT_INSTRUCTIONS.md, PROGRESS.md, TODO.md│
└──────────────────────────────┬──────────────────────────────┘
                               ▼
┌─────────────────────────────────────────────────────────────┐
│ 2. IDENTIFY HIGHEST PRIORITY INCOMPLETE TASK                │
└──────────────────────────────┬──────────────────────────────┘
                               ▼
┌─────────────────────────────────────────────────────────────┐
│ 3. IMPLEMENT COMPLETELY (Modular, production-grade code)    │
└──────────────────────────────┬──────────────────────────────┘
                               ▼
┌─────────────────────────────────────────────────────────────┐
│ 4. TEST RIGOROUSLY (npm test + npm run lint + npm run build)│
└──────────────────────────────┬──────────────────────────────┘
                               ▼
┌─────────────────────────────────────────────────────────────┐
│ 5. DEBUG & FIX (Root causes only; no mock workarounds)      │
└──────────────────────────────┬──────────────────────────────┘
                               ▼
┌─────────────────────────────────────────────────────────────┐
│ 6. UPDATE TRACKING FILES (PROGRESS.md, TODO.md, CHANGELOG,  │
│    TEST_REPORT.md) & COMMIT LOCALLY                         │
└──────────────────────────────┬──────────────────────────────┘
                               ▼
┌─────────────────────────────────────────────────────────────┐
│ 7. REPORT & REPEAT (6-point iteration report)               │
└─────────────────────────────────────────────────────────────┘
```

---

## Core Rules & Guardrails

1. **Persistent Memory First**: Never make assumptions about current state without reading `PROGRESS.md` and `TODO.md`.
2. **Never Duplicate Completed Work**: Verify existing code before writing or editing.
3. **No Fake Mocks**: Use real Web Audio synthesis, real YIN/MPM math, real data models, real canvas rendering, and real API integrations.
4. **Honest Status Representation**: Never claim a feature or lesson is complete without running tests and verifying it. Clearly distinguish between:
   - `fully_implemented_animation`
   - `rendered_video_asset`
   - `interactive_3d_demonstration`
   - `planned_content`
5. **Bounded Batches & Safety Gate**:
   - Work in logical, achievable batches.
   - Require explicit user approval before:
     - Destructive file/directory deletions.
     - Pushing commits to remote git repositories (`git push`).
     - Invoking paid external APIs or publishing builds externally.
6. **Graceful Resumption**:
   - If an iteration ends due to context or tool step limits, record the **Exact Next Task** and **Current State** in `PROGRESS.md` so the next turn resumes immediately without lost context.
7. **End-of-Iteration Reporting**:
   Always structure final replies using the standard 6-point Ralph Loop format:
   1. *What was completed*
   2. *What was tested*
   3. *What failed*
   4. *What was fixed*
   5. *What remains*
   6. *What the next iteration will accomplish*
