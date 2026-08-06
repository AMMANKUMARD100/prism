"""
Seed Script for TrackMate AI Agent.
Populates SQLite database with realistic student opportunity sample data.
"""

import sys
import os
import sqlite3
import json
import datetime

# Add backend directory to sys.path
sys.path.append(os.path.join(os.path.dirname(__file__), "..", "backend"))
from db.database import init_db, get_db

DEMO_EVENTS = [
    {
        "id": "evt-1",
        "title": "Google SDE Intern Technical Interview",
        "company": "Google",
        "platform": "Email",
        "type": "interview",
        "round": "Round 1: Algorithms & Data Structures",
        "deadline": (datetime.datetime.now() + datetime.timedelta(hours=34)).isoformat(),
        "status": "in_progress",
        "themeOrRole": "Software Engineer Intern 2026",
        "isTeam": False,
        "link": "https://careers.google.com",
        "notes": "Interviewer: Staff Engineer. Focus on graph algorithms & dynamic programming."
    },
    {
        "id": "evt-2",
        "title": "Smart India Hackathon 2026 Grand Finale",
        "company": "Ministry of Education & Unstop",
        "platform": "Unstop",
        "type": "hackathon",
        "round": "Final Prototype Submission & Live Pitch",
        "deadline": (datetime.datetime.now() + datetime.timedelta(hours=37)).isoformat(),
        "status": "upcoming",
        "themeOrRole": "AI & IoT for Flood Early Warning Systems",
        "isTeam": True,
        "link": "https://unstop.com/hackathons/sih-2026",
        "notes": "Problem statement #SIH1492."
    }
]

def seed():
    print("Initializing SQLite Database...")
    init_db()
    conn = get_db()
    cursor = conn.cursor()

    for evt in DEMO_EVENTS:
        cursor.execute("""
        INSERT OR REPLACE INTO events (id, title, company, platform, type, round, deadline, status, themeOrRole, isTeam, link, notes, data_json)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            evt["id"],
            evt["title"],
            evt["company"],
            evt["platform"],
            evt["type"],
            evt["round"],
            evt["deadline"],
            evt["status"],
            evt["themeOrRole"],
            1 if evt["isTeam"] else 0,
            evt["link"],
            evt["notes"],
            json.dumps(evt)
        ))
    conn.commit()
    conn.close()
    print(f"Successfully seeded {len(DEMO_EVENTS)} demo opportunities into TrackMate database.")

if __name__ == "__main__":
    seed()
