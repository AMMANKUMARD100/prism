"""
Notification Service for TrackMate.
Schedules smart reminders X days/hours before deadlines and alerts on conflicts.
"""

from typing import List, Dict, Any
import datetime

def calculate_reminders(deadline_iso: str) -> List[Dict[str, Any]]:
    """
    Returns scheduled notification triggers for an opportunity deadline.
    """
    deadline = datetime.datetime.fromisoformat(deadline_iso.replace('Z', '+00:00'))
    
    return [
        {
            "label": "3 Days Before",
            "trigger_at": (deadline - datetime.timedelta(days=3)).isoformat(),
            "channel": "In-App Banner + Push"
        },
        {
            "label": "24 Hours Urgency Alert",
            "trigger_at": (deadline - datetime.timedelta(days=1)).isoformat(),
            "channel": "Urgent SMS & Email"
        },
        {
            "label": "2 Hours Final Reminder",
            "trigger_at": (deadline - datetime.timedelta(hours=2)).isoformat(),
            "channel": "High-Priority Sound Nudge"
        }
    ]
