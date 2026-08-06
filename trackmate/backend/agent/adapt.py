"""
Memory Agent Adaptive Learning Module (Adapt).
Learns student prep behavior patterns over time.
"""

from typing import List, Dict, Any

def update_student_patterns(past_outcomes: List[Dict[str, Any]]) -> Dict[str, Any]:
    """
    Analyzes historical event outcomes to adjust nudge frequency and prep recommendations.
    """
    skipped_dsa_count = sum(1 for e in past_outcomes if e.get("skipped_dsa"))
    pitch_crunch_count = sum(1 for e in past_outcomes if e.get("last_minute_pitch"))

    insights = []
    if skipped_dsa_count >= 2:
        insights.append({
            "id": "mem-dsa-pattern",
            "title": "DSA Review Pattern Detected",
            "message": f"You skipped DSA review in {skipped_dsa_count} past interviews. Want to block 30 mins now?",
            "type": "warning",
            "actionText": "Add 30-min DSA Block"
        })

    if pitch_crunch_count >= 1:
        insights.append({
            "id": "mem-pitch-pattern",
            "title": "Last-minute Pitch Deck Crunch",
            "message": "You finish pitch decks 30 mins before hackathon demos. Start slides 2 days earlier?",
            "type": "tip",
            "actionText": "Schedule Slide Deadline"
        })

    return {
        "updated": True,
        "insights_generated": len(insights),
        "insights": insights
    }
