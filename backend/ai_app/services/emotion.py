from .ai_base import get_ai_response, parse_json_response

EMOTION_SYSTEM_PROMPT = """You are an expert emotional intelligence analyst. 
Analyze the given situation and detect the emotional context with precision.
Always respond with valid JSON only, no markdown, no explanation outside JSON."""

def detect_emotions(situation: str) -> dict:
    """
    Detects emotions from a situation description.
    Returns: {primary_emotion, detected_emotions, intensity, crisis_level, summary}
    """
    prompt = f"""The user is describing a situation involving someone else and needs help responding empathetically.

Situation: "{situation}"

Analyze the emotional context of the person who needs support (not the user who is asking for help).

Respond ONLY with this exact JSON structure:
{{
  "primary_emotion": "one of: grief, sadness, stress, anger, anxiety, loneliness, fear, shame, overwhelm, joy, neutral",
  "detected_emotions": ["list", "of", "detected", "emotions"],
  "intensity": 0.0-1.0 (float, how intense the emotional situation is),
  "crisis_level": "none|moderate|high" (high = self-harm, suicide, extreme distress signals),
  "crisis_signals": ["list any crisis keywords detected, empty if none"],
  "emotional_context": "2 sentence summary of the emotional situation of the person who needs support",
  "needs": ["list of emotional needs: validation, comfort, advice, presence, space, professional_help"]
}}"""

    response = get_ai_response(
        messages=[{"role": "user", "content": prompt}],
        system_prompt=EMOTION_SYSTEM_PROMPT,
        temperature=0.3
    )

    try:
        return parse_json_response(response)
    except Exception:
        # Fallback if parsing fails
        return {
            "primary_emotion": "sadness",
            "detected_emotions": ["sadness"],
            "intensity": 0.5,
            "crisis_level": "none",
            "crisis_signals": [],
            "emotional_context": "Unable to fully analyze the situation.",
            "needs": ["validation", "comfort"]
        }
