from .ai_base import get_ai_response, parse_json_response

RESPONSE_SYSTEM_PROMPT = """You are a compassionate emotional intelligence coach. 
Your role is to help people respond with deep empathy, warmth, and understanding.
Generate responses that feel genuinely human — not robotic or formulaic.
Always respond with valid JSON only."""

def generate_empathetic_responses(situation: str, emotion_data: dict) -> dict:
    """
    Generates empathetic responses and what-not-to-say examples.
    """
    primary_emotion = emotion_data.get("primary_emotion", "sadness")
    needs = emotion_data.get("needs", ["validation", "comfort"])
    intensity = emotion_data.get("intensity", 0.5)

    prompt = f"""The user needs help responding to someone in this situation: "{situation}"

The person who needs support is experiencing:
- Primary emotion: {primary_emotion}
- Intensity: {intensity}/1.0
- Emotional needs: {', '.join(needs)}

Generate empathetic responses that the USER can say to help the person who needs support.

Respond ONLY with this JSON:
{{
  "responses": [
    {{
      "text": "The actual response the user should say to the person",
      "approach": "validation|comfort|presence|support|hope",
      "why_it_works": "Brief explanation of why this is effective"
    }}
  ],
  "what_not_to_say": [
    {{
      "text": "The harmful thing people often say",
      "why_harmful": "Clear explanation of why this is damaging",
      "better_alternative": "A better way to express this"
    }}
  ],
  "tips": ["actionable tip 1", "actionable tip 2", "actionable tip 3"]
}}

Rules:
- Generate exactly 4 responses that the USER can say
- Generate exactly 3 what-not-to-say examples
- Responses must be directed FROM the user TO the person needing support
- Responses must feel warm, genuine, and non-clichéd
- Avoid "I understand how you feel" type openers
- Vary the length and style of responses"""

    response = get_ai_response(
        messages=[{"role": "user", "content": prompt}],
        system_prompt=RESPONSE_SYSTEM_PROMPT,
        temperature=0.7
    )

    try:
        return parse_json_response(response)
    except Exception:
        return {
            "responses": [
                {
                    "text": "I'm so sorry you're going through this. I'm here with you.",
                    "approach": "presence",
                    "why_it_works": "Offers presence without minimizing the pain"
                }
            ],
            "what_not_to_say": [
                {
                    "text": "Everything happens for a reason.",
                    "why_harmful": "Dismisses the person's pain and grief",
                    "better_alternative": "This is really painful. I'm here with you."
                }
            ],
            "tips": ["Be present", "Listen without judgment", "Validate their feelings"]
        }
