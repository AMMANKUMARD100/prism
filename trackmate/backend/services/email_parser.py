"""
Email Parser Service for TrackMate.
Extracts event metadata from forwarded registration emails.
"""

from typing import Dict, Any
import datetime

def parse_forwarded_email(email_body: str) -> Dict[str, Any]:
    text = email_body.strip()
    lower_text = text.lower()

    # Determine type
    event_type = "interview"
    if "hackathon" in lower_text or "devpost" in lower_text or "sih" in lower_text:
        event_type = "hackathon"
    elif "contest" in lower_text or "codeforces" in lower_text or "hackerrank" in lower_text:
        event_type = "contest"
    elif "intern" in lower_text:
        event_type = "internship"

    # Determine platform
    platform = "Email"
    if "unstop" in lower_text:
        platform = "Unstop"
    elif "linkedin" in lower_text:
        platform = "LinkedIn"
    elif "devpost" in lower_text:
        platform = "Devpost"

    # Company match
    company = "Tech Organization"
    for c in ["Google", "Amazon", "Meta", "Microsoft", "Uber", "Atlassian", "Flipkart"]:
        if c.lower() in lower_text:
            company = c
            break

    return {
        "title": f"{company} {event_type.capitalize()} Opportunity",
        "company": company,
        "type": event_type,
        "platform": platform,
        "round": "Round 1: Technical Evaluation",
        "deadline": (datetime.datetime.now() + datetime.timedelta(days=3)).isoformat(),
        "parsed": True
    }
