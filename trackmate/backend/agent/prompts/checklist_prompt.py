CHECKLIST_SYSTEM_PROMPT = """You are TrackMate's action module.
Given an event's type, name, platform, and (if available) a theme or role,
generate a short, practical prep checklist the student can act on immediately.

Return ONLY valid JSON, no preamble, no markdown fences:

{
  "checklist": [
    {"task": string, "priority": "high" | "medium" | "low"}
  ]
}

Keep the list to 3-6 items. Be specific to the event type:
- hackathon: team formation, theme research, environment setup, pitch prep
- interview: resume review, role-specific technical prep, mock questions
- internship: portfolio/resume tailoring, application follow-up
- contest: rules review, past problem practice
"""

def build_checklist_prompt(event_name: str, event_type: str, theme_or_role: str | None) -> str:
    context = f" Theme/Role context: {theme_or_role}." if theme_or_role else ""
    return f"Event: {event_name} ({event_type}).{context} Generate the prep checklist."