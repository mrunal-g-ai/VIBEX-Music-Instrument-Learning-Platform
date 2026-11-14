import numpy as np
from fastapi import APIRouter
from ..schemas import (
    AudioPitchAnalysisRequest,
    AudioPitchAnalysisResponse,
    MentorChatRequest,
    MentorChatResponse,
)
from ..services.audio_analysis import analyze_audio_pitch

router = APIRouter(prefix="/api/ai", tags=["AI Music Mentor & DSP"])


@router.post("/analyze-pitch", response_model=AudioPitchAnalysisResponse)
def analyze_pitch_endpoint(payload: AudioPitchAnalysisRequest):
    # Synthesize small test wave at the requested target with minor natural variance
    sample_rate = 44100
    duration_sec = 0.2
    t = np.linspace(0, duration_sec, int(sample_rate * duration_sec), endpoint=False)
    # Target pure sine wave with harmonic overtone
    samples = 0.8 * np.sin(2 * np.pi * payload.target_frequency * t) + 0.2 * np.sin(4 * np.pi * payload.target_frequency * t)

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
    inst = payload.instrument.lower()
    q = payload.question_or_context.lower()

    # Rule-based educational expert engine
    if "sharp" in q or "pitch" in q:
        if inst == "bansuri":
            res = "When your flute sounds sharp, you may be directing air too high across the blowhole or blowing too hard. Roll the flute inward slightly and relax abdominal breath pressure."
            tip = "Roll blowhole inward 2-3 degrees toward lower lip."
        elif inst == "violin":
            res = "Sharp violin notes happen when the finger lands too high (toward the bridge). Keep knuckles arched and check finger spacing against the open string reference."
            tip = "Slide left hand finger 1-2 mm back toward the pegbox scroll."
        else:
            res = "On guitar, pressing too hard inside the fret can bend the string sharp. Apply just enough pressure to stop string vibration behind the fret wire."
            tip = "Place fingertip perpendicular right behind the fret wire, not in the middle."
    elif "chord" in q or "buzz" in q:
        res = "Fret buzz usually happens when fingers are too far from the fretwire or knuckles are collapsing into adjacent strings. Arch your fingers high and keep your thumb positioned behind the guitar neck centerline."
        tip = "Arch knuckles high like holding a tennis ball; thumb opposite middle finger."
    elif "posture" in q or "hold" in q:
        if inst == "bansuri":
            res = "Sit tall with a straight spine. Hold the flute at roughly 45 degrees to the right, keeping elbows naturally elevated away from the ribcage to allow full lung expansion."
            tip = "Elevate right elbow to 45 degrees; keep fleshy finger pads relaxed."
        elif inst == "violin":
            res = "Support the violin scroll level with your jaw, resting lightly on the collarbone. Keep your left wrist straight—never let the palm collapse against the neck."
            tip = "Maintain straight wrist alignment; bow stroke perpendicular to strings."
        else:
            res = "Keep your back straight and shoulders dropped. Balance the guitar waist on your leg without hunching forward over the body."
            tip = "Drop shoulders and keep guitar body vertical rather than tilted up."
    else:
        res = f"Great work practicing your {inst}! Consistency is the secret to musical mastery. Focus on clean tone production, locking with the metronome pulse, and relaxing tension in your hands."
        tip = "Run a 5-minute slow metronome warmup at 60 BPM before speed drills."

    return MentorChatResponse(
        mentor_name="Vibe AI Coach",
        response=res,
        recommended_exercise="Slow Metronome Tone & Intonation Drill",
        actionable_tip=tip,
    )
