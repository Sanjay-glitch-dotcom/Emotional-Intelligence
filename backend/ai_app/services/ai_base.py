import os
import json
from django.conf import settings


def get_ai_response(messages: list, system_prompt: str = "", temperature: float = 0.7) -> str:
    """
    Routes AI requests to Groq or OpenAI based on settings.
    Returns the text response string.
    """
    provider = getattr(settings, 'AI_PROVIDER', 'groq')

    if provider == 'groq':
        return _groq_response(messages, system_prompt, temperature)
    else:
        return _openai_response(messages, system_prompt, temperature)


def _groq_response(messages: list, system_prompt: str, temperature: float) -> str:
    from groq import Groq

    client = Groq(api_key=settings.GROQ_API_KEY)

    full_messages = []
    if system_prompt:
        full_messages.append({"role": "system", "content": system_prompt})
    full_messages.extend(messages)

    completion = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=full_messages,
        temperature=temperature,
        max_tokens=2048,
    )
    return completion.choices[0].message.content


def _openai_response(messages: list, system_prompt: str, temperature: float) -> str:
    from openai import OpenAI

    client = OpenAI(api_key=settings.OPENAI_API_KEY)

    full_messages = []
    if system_prompt:
        full_messages.append({"role": "system", "content": system_prompt})
    full_messages.extend(messages)

    completion = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=full_messages,
        temperature=temperature,
        max_tokens=2048,
    )
    return completion.choices[0].message.content


def parse_json_response(text: str) -> dict | list:
    """Safely parse JSON from AI response, stripping markdown fences."""
    text = text.strip()
    if text.startswith("```"):
        lines = text.split("\n")
        text = "\n".join(lines[1:-1])
    return json.loads(text)
