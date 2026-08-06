"""
PLAN step of the agentic loop.

Takes a newly-perceived event plus the student's existing timeline and
decides: does it conflict with anything? what priority should it get?
This is deliberately rule-based (fast, explainable, demo-friendly) rather
than another LLM call — plans should be deterministic and auditable.
"""

from datetime import datetime


def plan(new_event: dict, existing_events: list[dict]) -> dict:
    """
    new_event: output of perceive.py
    existing_events: list of event dicts already stored for this student

    Returns:
      {
        "conflicts": [event_id, ...],
        "priority": "high" | "medium" | "low",
        "reasoning": str   # human-readable, shown in the agent reasoning panel
      }
    """
    reasoning_steps = []
    conflicts = []

    new_deadline = _parse_date(new_event.get("deadline"))

    if new_deadline:
        for existing in existing_events:
            existing_deadline = _parse_date(existing.get("deadline"))
            if existing_deadline and abs((existing_deadline - new_deadline).total_seconds()) < 86400:
                conflicts.append(existing.get("id"))
                reasoning_steps.append(
                    f"Overlaps with '{existing.get('event_name')}' (within 24h)."
                )

    priority = _score_priority(new_deadline, new_event.get("event_type"))
    reasoning_steps.append(f"Assigned '{priority}' priority based on deadline proximity and event type.")

    return {
        "conflicts": conflicts,
        "priority": priority,
        "reasoning": " ".join(reasoning_steps) or "No conflicts found; standard priority applied.",
    }


def _parse_date(value):
    if not value:
        return None
    try:
        return datetime.fromisoformat(value.replace("Z", "+00:00"))
    except ValueError:
        return None


def _score_priority(deadline: datetime | None, event_type: str | None) -> str:
    if not deadline:
        return "medium"

    days_left = (deadline - datetime.now(deadline.tzinfo)).days

    if days_left <= 2:
        return "high"
    if days_left <= 7:
        return "medium" if event_type != "interview" else "high"
    return "low"