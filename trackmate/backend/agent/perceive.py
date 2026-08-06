"""
PERCEIVE step of the agentic loop.

Takes raw pasted text (email, forwarded message, OCR transcript) and returns
structured event data using an LLM function-calling / JSON-extraction call.
"""

import json
import os
import re
from anthropic import Anthropic

from agent.prompts.extraction_prompt import EXTRACTION_SYSTEM_PROMPT, build_extraction_prompt

client = Anthropic(api_key=os.environ.get("ANTHROPIC_API_KEY"))

_FALLBACK_RESULT = {
    "event_name": None,
    "platform": None,
    "event_type": "other",
    "deadline": None,
    "round": None,
    "required_prep": [],
    "confidence": 0.0,
}

_JSON_OBJECT_RE = re.compile(r"\{.*\}", re.DOTALL)


def perceive(raw_text: str) -> dict:
    """
    Extract structured event data from raw registration text.

    Never raises — on any extraction failure this returns a low-confidence
    stub so the rest of the pipeline (plan/act/adapt) can still run and the
    frontend can surface "couldn't fully read this" rather than a hard
    error mid-demo.
    """
    if not raw_text or not raw_text.strip():
        return dict(_FALLBACK_RESULT)

    try:
        response = client.messages.create(
            model="claude-sonnet-4-6",
            max_tokens=1000,
            system=EXTRACTION_SYSTEM_PROMPT,
            messages=[{"role": "user", "content": build_extraction_prompt(raw_text)}],
        )
    except Exception:
        return dict(_FALLBACK_RESULT)

    text_block = next((b.text for b in response.content if b.type == "text"), "")
    parsed = _extract_json(text_block)
    if parsed is None:
        return dict(_FALLBACK_RESULT)

    result = dict(_FALLBACK_RESULT)
    result.update(parsed)
    return result


def _extract_json(text: str) -> dict | None:
    """Best-effort JSON parse: try raw text first, then the first {...} block."""
    if not text:
        return None

    candidate = text.strip()
    if candidate.startswith("```"):
        candidate = candidate.strip("`")
        candidate = re.sub(r"^json\s*", "", candidate, flags=re.IGNORECASE).strip()

    for attempt in (candidate, _first_json_block(text)):
        if not attempt:
            continue
        try:
            return json.loads(attempt)
        except json.JSONDecodeError:
            continue
    return None


def _first_json_block(text: str) -> str | None:
    match = _JSON_OBJECT_RE.search(text)
    return match.group(0) if match else None