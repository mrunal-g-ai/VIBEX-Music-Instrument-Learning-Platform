import math
import numpy as np
from typing import Dict, Any, Optional

NOTE_NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"]


def frequency_to_note_details(frequency: float) -> Dict[str, Any]:
    if frequency <= 0:
        return {"note_name": "Unknown", "cents_deviation": 0.0, "midi": 0}

    midi = 69 + 12 * math.log2(frequency / 440.0)
    rounded_midi = round(midi)
    cents_deviation = round((midi - rounded_midi) * 100, 1)

    note_index = ((rounded_midi % 12) + 12) % 12
    octave = math.floor(rounded_midi / 12) - 1
    note_name = f"{NOTE_NAMES[note_index]}{octave}"

    return {
        "note_name": note_name,
        "cents_deviation": cents_deviation,
        "midi": rounded_midi,
    }


def analyze_audio_pitch(
    audio_samples: np.ndarray,
    sample_rate: int,
    target_frequency: float,
    instrument: str = "guitar"
) -> Dict[str, Any]:
    """
    Analyzes raw audio samples using autocorrelation / YIN pitch estimation and Librosa/NumPy DSP.
    """
    if len(audio_samples) < 512:
        return {
            "detected_frequency": None,
            "detected_note": None,
            "cents_deviation": None,
            "accuracy_percent": 0.0,
            "clarity": 0.0,
            "status": "undetected",
            "feedback_tip": "Audio buffer too short for pitch tracking. Please record at least 100ms.",
        }

    # Normalize audio
    max_val = np.max(np.abs(audio_samples))
    if max_val < 0.005:
        return {
            "detected_frequency": None,
            "detected_note": None,
            "cents_deviation": None,
            "accuracy_percent": 0.0,
            "clarity": 0.0,
            "status": "undetected",
            "feedback_tip": "Signal too quiet. Increase microphone volume or play with firmer touch.",
        }

    norm_audio = audio_samples / max_val

    # Difference function for fundamental frequency
    buffer_len = len(norm_audio)
    half_len = buffer_len // 2
    diff_buffer = np.zeros(half_len)

    for tau in range(1, half_len):
        diff = norm_audio[:half_len] - norm_audio[tau : tau + half_len]
        diff_buffer[tau] = np.sum(diff * diff)

    # Cumulative mean normalized difference
    running_sum = 0.0
    diff_buffer[0] = 1.0
    for tau in range(1, half_len):
        running_sum += diff_buffer[tau]
        if running_sum > 0:
            diff_buffer[tau] = (diff_buffer[tau] * tau) / running_sum
        else:
            diff_buffer[tau] = 1.0

    # Find minimum below threshold
    threshold = 0.20
    tau_estimate = -1
    for tau in range(2, half_len):
        if diff_buffer[tau] < threshold:
            while tau + 1 < half_len and diff_buffer[tau + 1] < diff_buffer[tau]:
                tau += 1
            tau_estimate = tau
            break

    if tau_estimate == -1:
        # Search global minimum if below threshold not found
        min_tau = int(np.argmin(diff_buffer[2:])) + 2
        if diff_buffer[min_tau] < 0.45:
            tau_estimate = min_tau
        else:
            return {
                "detected_frequency": None,
                "detected_note": None,
                "cents_deviation": None,
                "accuracy_percent": 0.0,
                "clarity": 0.1,
                "status": "undetected",
                "feedback_tip": "Complex or noisy acoustic timbre. Ensure quiet environment and sustain note cleanly.",
            }

    # Parabolic interpolation
    x0 = max(0, tau_estimate - 1)
    x2 = min(half_len - 1, tau_estimate + 1)
    s0 = diff_buffer[x0]
    s1 = diff_buffer[tau_estimate]
    s2 = diff_buffer[x2]
    denom = 2 * (2 * s1 - s2 - s0)
    better_tau = tau_estimate if denom == 0 else tau_estimate + (s2 - s0) / denom

    detected_freq = sample_rate / better_tau
    clarity = max(0.0, min(1.0, float(1.0 - diff_buffer[tau_estimate])))

    # Note math
    details = frequency_to_note_details(detected_freq)

    # Compare with target
    cents_from_target = 1200 * math.log2(detected_freq / target_frequency)
    abs_cents = abs(cents_from_target)

    # Accuracy percentage based on cents proximity (within 50 cents = 100% to 0%)
    accuracy_percent = max(0.0, min(100.0, round((1.0 - (abs_cents / 50.0)) * 100.0, 1)))

    if abs_cents <= 10.0:
        status = "in_tune"
        tip = "Spot-on intonation! Excellent pitch stability and resonant clarity."
    elif cents_from_target > 0:
        status = "sharp"
        if instrument == "bansuri":
            tip = f"Slightly sharp (+{round(cents_from_target, 1)} cents). Roll blowhole slightly inward or drop breath velocity."
        elif instrument == "violin":
            tip = f"Slightly sharp (+{round(cents_from_target, 1)} cents). Move left fingertip a fraction toward the scroll."
        else:
            tip = f"Slightly sharp (+{round(cents_from_target, 1)} cents). Check string tension or fret finger angle."
    else:
        status = "flat"
        if instrument == "bansuri":
            tip = f"Slightly flat ({round(cents_from_target, 1)} cents). Increase breath velocity support or check for hole air leakage."
        elif instrument == "violin":
            tip = f"Slightly flat ({round(cents_from_target, 1)} cents). Shift finger slightly forward toward the bridge."
        else:
            tip = f"Slightly flat ({round(cents_from_target, 1)} cents). Press directly behind the fret wire."

    return {
        "detected_frequency": round(detected_freq, 2),
        "detected_note": details["note_name"],
        "cents_deviation": round(cents_from_target, 1),
        "accuracy_percent": accuracy_percent,
        "clarity": round(clarity, 2),
        "status": status,
        "feedback_tip": tip,
    }
