from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .database import engine, Base
from .routers import auth, instruments, curriculum, practice, songs, ai_mentor

# Initialize tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="VIBEX Multi-Instrument Learning API",
    description="Backend services for VIBEX: multi-instrument curriculum, real-time DSP, AI mentor, practice telemetry, and song studio.",
    version="2.0.0",
)

# Enable CORS for frontend development and production
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routers
app.include_router(auth.router)
app.include_router(instruments.router)
app.include_router(curriculum.router)
app.include_router(practice.router)
app.include_router(songs.router)
app.include_router(ai_mentor.router)


@app.get("/")
def root():
    return {
        "platform": "VIBEX Multi-Instrument Music Education Platform",
        "status": "online",
        "instruments": ["guitar", "keyboard", "violin", "bansuri"],
        "version": "2.0.0",
    }


@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
        "database": "connected",
        "audio_engine": "online",
        "ai_mentor": "ready",
    }
