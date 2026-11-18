# VIBEX Production Deployment Guide

This guide covers end-to-end production deployment for the **VIBEX Multi-Instrument Learning Platform**:
- **Frontend**: React + Vite + TypeScript deployed on **Vercel** (`vercel.json`)
- **Backend API**: FastAPI + SQLAlchemy 2 + Alembic deployed on **Render** (`render.yaml`)
- **Authoritative Database**: Managed **PostgreSQL 16**
- **Cache Layer**: Managed **Redis** (with automatic in-memory TTL fallback in local dev)
- **Media Storage**: S3-compatible object storage (**Cloudflare R2** or **AWS S3**) fronted by HTTPS CDN

---

## 1. Environment Variables & Secrets Hygiene

Copy `.env.example` to `.env` for local development and configure secrets strictly in your hosting provider's dashboard for production.

| Variable | Scope | Required in Prod | Description |
| --- | --- | --- | --- |
| `VITE_API_BASE_URL` | Frontend (Vercel) | Yes | Public FastAPI API URL (e.g. `https://vibex-api.onrender.com/api`) |
| `DATABASE_URL` | Backend (Render) | Yes | PostgreSQL connection string (`postgres://` and `postgresql://` are automatically normalized to `postgresql+psycopg2://`) |
| `REDIS_URL` | Backend (Render) | Recommended | Redis connection string for catalog caching (`instruments`, `songs`, `curriculum`) |
| `JWT_SECRET_KEY` | Backend (Render) | Yes | High-entropy random secret (`python -c "import secrets; print(secrets.token_urlsafe(48))"`) |
| `GEMINI_API_KEY` | Backend (Render) | Optional | Server-only Google Gemini API key for `/api/ai-mentor/*` proxy. **Never expose with `VITE_`** |
| `CORS_ORIGINS` | Backend (Render) | Yes | Comma-separated production frontend URLs (e.g. `https://vibex.vercel.app`) |
| `MEDIA_STORAGE_BUCKET` | Backend (Render) | Optional | S3 / Cloudflare R2 bucket name for uploaded lesson videos, audio, and artwork |
| `ADMIN_BOOTSTRAP_EMAIL` | Backend (Render) | Optional | Email address automatically granted `admin` role on initial bootstrap |
| `ADMIN_BOOTSTRAP_PASSWORD` | Backend (Render) | Optional | Password paired with `ADMIN_BOOTSTRAP_EMAIL` for initial admin seeding |

---

## 2. PostgreSQL Database Setup & Alembic Migrations

### Local PostgreSQL Setup
1. Provision a local PostgreSQL 16 database:
   ```sql
   CREATE USER vibex_app WITH PASSWORD 'strong_local_password';
   CREATE DATABASE vibex OWNER vibex_app;
   ```
2. Export `DATABASE_URL`:
   ```bash
   export DATABASE_URL="postgresql+psycopg2://vibex_app:strong_local_password@localhost:5432/vibex"
   ```
3. Run Alembic migrations from the `backend/` directory:
   ```bash
   cd backend
   alembic upgrade head
   ```
4. Verify current revision:
   ```bash
   alembic current
   ```

### Generating Future Schema Migrations
Whenever `backend/app/models.py` changes:
```bash
cd backend
alembic revision --autogenerate -m "describe_schema_change"
alembic upgrade head
```

> **Note**: In `render.yaml`, `preDeployCommand: alembic upgrade head` automatically applies all pending migrations to PostgreSQL before switching live traffic to a new backend release.

---

## 3. Redis Cache Configuration

VIBEX caches read-heavy catalog queries (`GET /api/instruments`, `GET /api/songs`, `GET /api/curriculum/{instrument}`) via `backend/app/services/cache.py` and automatically invalidates affected prefixes whenever an admin publishes a new lesson or song through `/api/admin/*`.

- **Production**: `render.yaml` provisions a managed `vibex-redis` instance (`allkeys-lru`) and injects `REDIS_URL` into `vibex-api`.
- **Local Development / CI**: If `REDIS_URL` is omitted or unreachable, the backend transparently falls back to a thread-safe in-memory TTL cache without failing startup. Check live cache mode at `GET /api/health` (`"cache": "redis"` vs `"memory-fallback"`).

---

## 4. Secure Media Storage (Cloudflare R2 / AWS S3)

Lesson videos, backing tracks, sheet music, and artwork should be stored in object storage rather than the ephemeral container filesystem:

1. Create a private bucket (e.g., `vibex-media-prod`) in **Cloudflare R2** or **AWS S3**.
2. Configure public read delivery exclusively through a CDN domain (Cloudflare Custom Domain or CloudFront) with HTTPS enforced and `Cache-Control: public, max-age=31536000, immutable` on versioned assets.
3. Restrict write credentials to an admin-only IAM token with `PutObject` / `DeleteObject` scoped to `vibex-media-prod/*`.
4. Register uploaded asset metadata and CDN URLs in PostgreSQL via the admin-only CMS endpoint:
   ```http
   POST /api/admin/media
   Authorization: Bearer <admin-jwt-token>
   Content-Type: application/json

   {
     "title": "Guitar Open Chords Demo",
     "media_type": "video",
     "url": "https://cdn.example.com/vibex/lessons/guitar-m1-l2.mp4",
     "instrument_slug": "guitar"
   }
   ```

---

## 5. Deploy Backend on Render (`render.yaml`)

1. Push your repository to GitHub/GitLab.
2. In the **Render Dashboard**, choose **New → Blueprint** and select the VIBEX repository.
3. Render reads `render.yaml` and creates:
   - `vibex-db` (PostgreSQL 16)
   - `vibex-redis` (Redis cache)
   - `vibex-api` (FastAPI web service in `backend/`)
4. Provide the non-synced secret environment variables prompted by Render:
   - `GEMINI_API_KEY` (optional; `/api/ai-mentor/*` returns an honest `503` if omitted)
   - `CORS_ORIGINS` (set to your exact Vercel URL, e.g. `https://vibex-music.vercel.app`)
   - `MEDIA_STORAGE_BUCKET`
   - Optional `ADMIN_BOOTSTRAP_EMAIL` and `ADMIN_BOOTSTRAP_PASSWORD`
5. Wait for the blueprint deploy to finish and verify health:
   ```bash
   curl https://vibex-api.onrender.com/api/health
   ```
   Expected response:
   ```json
   {
     "status": "healthy",
     "database": "connected",
     "cache": "redis",
     "audio_engine": "online",
     "ai_mentor": "configured"
   }
   ```

---

## 6. Deploy Frontend on Vercel (`vercel.json`)

1. In the **Vercel Dashboard**, import the VIBEX repository.
2. Vercel automatically detects `vercel.json`:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **SPA Rewrite**: `/(.*) -> /index.html`
   - **Security Headers**: `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`
3. Add the environment variable in **Vercel → Project Settings → Environment Variables**:
   - `VITE_API_BASE_URL=https://vibex-api.onrender.com/api`
4. Trigger a production deployment and confirm:
   - The frontend loads over HTTPS with no mixed-content errors.
   - `CORS_ORIGINS` on Render includes the exact Vercel production domain.
   - Registration, login, progress saving, song favorites, and practice sessions persist across full page reloads.

---

## 7. Pre-Launch Verification Checklist

- [ ] `alembic upgrade head` completes cleanly against PostgreSQL with zero errors.
- [ ] `GET /api/health` returns `"status": "healthy"`, `"database": "connected"`, `"cache": "redis"`.
- [ ] New accounts start with honest zero stats (`xp: 0`, `lessons_completed: 0`, `streak_days: 0`).
- [ ] Non-admin users receive `403 Forbidden` on `/api/admin/*`, and anonymous requests receive `401 Unauthorized`.
- [ ] `GEMINI_API_KEY` is configured only in Render backend env and never appears in frontend bundles or API error payloads.
- [ ] Backend test suite passes: `python -m unittest discover -s backend/tests`.
