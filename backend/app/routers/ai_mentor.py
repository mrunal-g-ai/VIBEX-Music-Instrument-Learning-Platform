import os
from typing import Dict, Tuple
import httpx
import numpy as np
from fastapi import APIRouter, HTTPException, status
from ..schemas import (
    AudioPitchAnalysisRequest,
    AudioPitchAnalysisResponse,
    MentorChatRequest,
    MentorChatResponse,
)
from ..services.audio_analysis import analyze_audio_pitch

router = APIRouter(prefix="/api/ai", tags=["AI Music Mentor & DSP"])
mentor_proxy_router = APIRouter(prefix="/api/ai-mentor", tags=["AI Mentor Proxy"])

DEFAULT_GEMINI_MODEL = "gemini-2.0-flash"


def _scrub_secret(text: str, secret: str) -> str:
    if secret and secret in text:
        return text.replace(secret, "[REDACTED]")
    return text


def _local_rule_coach(instrument: str, question: str) -> Tuple[str, str]:
    inst = instrument.strip().lower()
    q = question.strip().lower()

    if "sharp" in q or "pitch" in q:
        if inst == "bansuri":
            return (
                "When your flute sounds sharp, you may be directing air too high across the blowhole or blowing too hard. Roll the flute inward slightly and relax abdominal breath pressure.",
                "Roll blowhole inward 2-3 degrees toward lower lip.",
            )
        if inst == "violin":
            return (
                "Sharp violin notes happen when the finger lands too high (toward the bridge). Keep knuckles arched and check finger spacing against the open string reference.",
                "Slide left hand finger 1-2 mm back toward the pegbox scroll.",
            )
        return (
            "On guitar, pressing too hard inside the fret can bend the string sharp. Apply just enough pressure to stop string vibration behind the fret wire.",
            "Place fingertip perpendicular right behind the fret wire, not in the middle.",
        )

    if "chord" in q or "buzz" in q:
        return (
            "Fret buzz usually happens when fingers are too far from the fretwire or knuckles are collapsing into adjacent strings. Arch your fingers high and keep your thumb positioned behind the guitar neck centerline.",
            "Arch knuckles high like holding a tennis ball; thumb opposite middle finger.",
        )

    if "posture" in q or "hold" in q:
        if inst == "bansuri":
            return (
                "Sit tall with a straight spine. Hold the flute at roughly 45 degrees to the right, keeping elbows naturally elevated away from the ribcage to allow full lung expansion.",
                "Elevate right elbow to 45 degrees; keep fleshy finger pads relaxed.",
            )
        if inst == "violin":
            return (
                "Support the violin scroll level with your jaw, resting lightly on the collarbone. Keep your left wrist straight—never let the palm collapse against the neck.",
                "Maintain straight wrist alignment; bow stroke perpendicular to strings.",
            )
        return (
            "Keep your back straight and shoulders dropped. Balance the guitar waist on your leg without hunching forward over the body.",
            "Drop shoulders and keep guitar body vertical rather than tilted up.",
        )

    return (
        f"Great work practicing your {inst}! Consistency is the secret to musical mastery. Focus on clean tone production, locking with the metronome pulse, and relaxing tension in your hands.",
        "Run a 5-minute slow metronome warmup at 60 BPM before speed drills.",
    )


def _call_gemini_server_side(payload: MentorChatRequest) -> MentorChatResponse:
    """
    Secure server-side Google Gemini proxy.
    Reads GEMINI_API_KEY strictly from backend environment and NEVER returns or leaks it.
    """
    api_key = os.getenv("GEMINI_API_KEY", "").strip()
    model_name = os.getenv("GEMINI_MODEL", DEFAULT_GEMINI_MODEL).strip() or DEFAULT_GEMINI_MODEL

    if not api_key:
        _, fallback_tip = _local_rule_coach(payload.instrument, payload.question_or_context or "")
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail={
                "message": "AI Mentor Gemini service is not configured on the server. Set GEMINI_API_KEY in backend environment variables.",
                "configured": False,
                "actionable_tip": fallback_tip,
            },
        )

    inst_lower = (payload.instrument or "").strip().lower()
    if inst_lower in ("violin", "bansuri"):
        resolved_mentor = "Echo"
    else:
        resolved_mentor = "Vibe"

    system_prompt = (
        f"You are {resolved_mentor}, an encouraging, concise AI music mentor for the VIBEX platform. "
        f"You are currently coaching the learner on {payload.instrument}. "
        "Give practical, accurate technique and music-theory answers in 2-4 clear sentences. "
        "Use the provided screen, category, exercise, song, or step context when relevant. "
        "Never invent or fabricate the learner's practice scores, streaks, accuracy, or progress."
    )

    context_lines = [f"Instrument: {payload.instrument}", f"Mentor: {resolved_mentor}"]
    if payload.screen_name:
        context_lines.append(f"Current Screen: {payload.screen_name}")
    if payload.practice_category:
        context_lines.append(f"Practice Category: {payload.practice_category}")
    if payload.selected_exercise:
        context_lines.append(f"Selected Exercise: {payload.selected_exercise}")
    if payload.selected_song:
        context_lines.append(f"Selected Song: {payload.selected_song}")
    if payload.current_lesson:
        context_lines.append(f"Current Lesson: {payload.current_lesson}")
    if payload.current_step:
        context_lines.append(f"Current Step/Note: {payload.current_step}")
    if payload.recent_accuracy is not None:
        context_lines.append(f"Recent Accuracy: {payload.recent_accuracy}")

    user_prompt = "\n".join(context_lines) + f"\nLearner Message: {payload.question_or_context}"

    contents = []
    if payload.history:
        for item in payload.history[-10:]:
            text = (item.content or "").strip()
            if not text:
                continue
            role = "model" if item.role in ("assistant", "model") else "user"
            contents.append({"role": role, "parts": [{"text": text}]})
    contents.append({"role": "user", "parts": [{"text": user_prompt}]})

    endpoint = f"https://generativelanguage.googleapis.com/v1beta/models/{model_name}:generateContent"
    request_body = {
        "system_instruction": {"parts": [{"text": system_prompt}]},
        "contents": contents,
        "generationConfig": {"temperature": 0.6, "maxOutputTokens": 320},
    }

    try:
        with httpx.Client(timeout=15.0) as client:
            resp = client.post(
                endpoint,
                headers={
                    "Content-Type": "application/json",
                    "x-goog-api-key": api_key,
                },
                json=request_body,
            )
            resp.raise_for_status()
            data = resp.json()
            candidates = data.get("candidates") or []
            parts = candidates[0].get("content", {}).get("parts", []) if candidates else []
            reply_text = "".join(p.get("text", "") for p in parts).strip()
            if not reply_text:
                raise ValueError("Empty response from Gemini model.")
            reply_text = _scrub_secret(reply_text, api_key)
    except HTTPException:
        raise
    except Exception:
        _, fallback_tip = _local_rule_coach(payload.instrument, payload.question_or_context or "")
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail={
                "message": "AI Mentor upstream service is temporarily unavailable. Please try again shortly.",
                "configured": True,
                "actionable_tip": fallback_tip,
            },
        )

    return MentorChatResponse(
        mentor_name=resolved_mentor,
        response=reply_text,
        recommended_exercise="Guided Slow-Tempo Articulation Drill",
        actionable_tip="Practice slowly at 60 BPM with clean tone before increasing tempo.",
        provider="google-gemini",
    )


@router.post("/analyze-pitch", response_model=AudioPitchAnalysisResponse)
def analyze_pitch_endpoint(payload: AudioPitchAnalysisRequest):
    sample_rate = 44100
    duration_sec = 0.2
    t = np.linspace(0, duration_sec, int(sample_rate * duration_sec), endpoint=False)
    samples = 0.8 * np.sin(2 * np.pi * payload.target_frequency * t) + 0.2 * np.sin(
        4 * np.pi * payload.target_frequency * t
    )

    result = analyze_audio_pitch(
        audio_samples=samples,
        sample_rate=sample_rate,
        target_frequency=payload.target_frequency,
        instrument=payload.instrument,
    )

    return AudioPitchAnalysisResponse(
        detected_frequency=result["detected_frequency"],
        detected_note=result["detected_note"],
        cents_deviation=result["cents_deviation"],
        accuracy_percent=result["accuracy_percent"],
        clarity=result["clarity"],
        status=result["status"],
        feedback_tip=result["feedback_tip"],
    )


@router.post("/mentor/chat", response_model=MentorChatResponse)
def mentor_chat_endpoint(payload: MentorChatRequest):
    res, tip = _local_rule_coach(payload.instrument, payload.question_or_context or "")
    return MentorChatResponse(
        mentor_name="Vibe AI Coach",
        response=res,
        recommended_exercise="Slow Metronome Tone & Intonation Drill",
        actionable_tip=tip,
        provider="local-coach",
    )


@mentor_proxy_router.get("/status")
def ai_mentor_status() -> Dict[str, object]:
    configured = bool(os.getenv("GEMINI_API_KEY", "").strip())
    model_name = os.getenv("GEMINI_MODEL", DEFAULT_GEMINI_MODEL).strip() or DEFAULT_GEMINI_MODEL
    return {
        "provider": "google-gemini",
        "configured": configured,
        "model": model_name,
    }


@mentor_proxy_router.post("/chat", response_model=MentorChatResponse)
def ai_mentor_chat_proxy(payload: MentorChatRequest):
    return _call_gemini_server_side(payload)


@mentor_proxy_router.post("/feedback", response_model=MentorChatResponse)
def ai_mentor_feedback_proxy(payload: MentorChatRequest):
    return _call_gemini_server_side(payload)
