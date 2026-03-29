from .ai_base import get_ai_response, parse_json_response

CONVERSATION_SYSTEM_PROMPT = """You are an empathetic conversation coach. 
You help people navigate emotionally charged conversations with compassion and skill.
You understand the full context of conversations and suggest replies that are genuine, warm, and supportive.
Always respond with valid JSON only."""

def get_conversation_suggestions(messages: list, context: str = "") -> dict:
    """
    Given a conversation history, suggest empathetic replies.
    messages: [{role: 'user'|'other', content: str}]
    """
    conversation_text = "\n".join([
        f"{'You' if m['role'] == 'user' else 'Them'}: {m['content']}"
        for m in messages
    ])

    prompt = f"""Here is an ongoing conversation:

{conversation_text}

{f'Additional context: {context}' if context else ''}

The last message is from the other person. Suggest empathetic replies.

Respond ONLY with this JSON:
{{
  "suggestions": [
    {{
      "text": "Suggested reply",
      "tone": "gentle|supportive|validating|curious|reassuring",
      "focus": "What this response focuses on"
    }}
  ],
  "emotional_read": "What emotions you detect in their last message",
  "conversation_insight": "What's happening emotionally in this conversation",
  "caution": "Any sensitive areas to be aware of (or null)"
}}

Generate 3 suggestions with different tones."""

    response = get_ai_response(
        messages=[{"role": "user", "content": prompt}],
        system_prompt=CONVERSATION_SYSTEM_PROMPT,
        temperature=0.7
    )

    try:
        return parse_json_response(response)
    except Exception:
        return {
            "suggestions": [
                {"text": "I hear you. That sounds really hard.", "tone": "validating", "focus": "Acknowledgment"}
            ],
            "emotional_read": "Pain and need for support",
            "conversation_insight": "They need to feel heard",
            "caution": None
        }
