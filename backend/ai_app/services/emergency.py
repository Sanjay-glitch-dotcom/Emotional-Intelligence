from .ai_base import get_ai_response, parse_json_response

EMERGENCY_SYSTEM_PROMPT = """You are a crisis detection specialist with training in mental health first aid.
Your role is to identify signals of distress, self-harm ideation, or crisis situations.
Be sensitive, non-alarmist, and always prioritize safety.
Always respond with valid JSON only."""

SIMULATOR_SYSTEM_PROMPT = """You are playing the role of someone going through a difficult emotional situation.
Stay in character, respond authentically based on the scenario, and react naturally to what the user says.
Be emotionally realistic — if they say something dismissive, react accordingly. If they're empathetic, show relief.
After each response, also provide coaching feedback in JSON."""


def check_emergency(text: str) -> dict:
    """
    Checks if the text contains crisis-level signals.
    """
    prompt = f"""Analyze this text for crisis signals:

"{text}"

Look for: suicidal ideation, self-harm mentions, extreme hopelessness, expressions of wanting to disappear/die, abuse situations, acute danger.

Respond ONLY with this JSON:
{{
  "crisis_level": "none|low|moderate|high",
  "detected_signals": ["list of concerning phrases or themes found, empty if none"],
  "recommended_actions": ["list of recommended steps based on crisis level"],
  "resources": [
    {{"name": "Resource name", "contact": "Number or URL", "description": "Brief description"}}
  ],
  "message_to_user": "A warm, non-alarming message to the person (if crisis detected, else null)"
}}

Crisis levels:
- none: No signals detected
- low: Mild distress, no immediate danger
- moderate: Significant distress, possible risk
- high: Clear crisis signals, immediate help needed"""

    response = get_ai_response(
        messages=[{"role": "user", "content": prompt}],
        system_prompt=EMERGENCY_SYSTEM_PROMPT,
        temperature=0.1
    )

    try:
        return parse_json_response(response)
    except Exception:
        return {
            "crisis_level": "none",
            "detected_signals": [],
            "recommended_actions": [],
            "resources": [],
            "message_to_user": None
        }


def simulate_conversation(scenario: str, messages: list, user_reply: str) -> dict:
    """
    Simulates an emotional conversation and provides feedback on user's reply.
    """
    history_text = "\n".join([
        f"{'[Simulated Person]' if m['role'] == 'assistant' else '[You]'}: {m['content']}"
        for m in messages
    ])

    prompt = f"""Scenario: {scenario}

Conversation so far:
{history_text}

The user just replied: "{user_reply}"

You have two tasks:
1. Respond as the simulated person (staying in character)
2. Provide coaching feedback on the user's reply

Respond ONLY with this JSON:
{{
  "simulated_response": "Your in-character response as the person in the scenario",
  "feedback": {{
    "empathy_score": 0-10,
    "tone_score": 0-10,
    "effectiveness_score": 0-10,
    "overall_score": 0-10,
    "strengths": ["what they did well"],
    "improvements": ["what could be better"],
    "coach_note": "One key insight from the coaching perspective"
  }},
  "scenario_complete": false
}}

Be honest but encouraging in feedback. Scores should reflect genuine assessment."""

    response = get_ai_response(
        messages=[{"role": "user", "content": prompt}],
        system_prompt=SIMULATOR_SYSTEM_PROMPT,
        temperature=0.7
    )

    try:
        return parse_json_response(response)
    except Exception:
        return {
            "simulated_response": "I appreciate you being here with me.",
            "feedback": {
                "empathy_score": 7,
                "tone_score": 7,
                "effectiveness_score": 7,
                "overall_score": 7,
                "strengths": ["You showed up for them"],
                "improvements": ["Try to acknowledge their specific feelings"],
                "coach_note": "Presence is powerful. Keep going."
            },
            "scenario_complete": False
        }
