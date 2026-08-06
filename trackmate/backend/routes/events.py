from fastapi import APIRouter, HTTPException
from typing import List
import sqlite3
import json
from db.database import get_db

router = APIRouter(prefix="/api/events", tags=["events"])

@router.get("/")
def list_events():
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM events")
    rows = cursor.fetchall()
    conn.close()

    result = []
    for row in rows:
        evt = dict(row)
        if evt.get("data_json"):
            evt["data"] = json.loads(evt["data_json"])
        result.append(evt)
    return result

@router.post("/")
def create_event(event_data: dict):
    conn = get_db()
    cursor = conn.cursor()
    evt_id = event_data.get("id", f"evt-{int(conn.total_changes)}")
    
    cursor.execute("""
    INSERT INTO events (id, title, company, platform, type, round, deadline, status, themeOrRole, isTeam, link, notes, data_json)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, (
        evt_id,
        event_data.get("title", "New Opportunity"),
        event_data.get("company", "Company"),
        event_data.get("platform", "Unstop"),
        event_data.get("type", "hackathon"),
        event_data.get("round", "Round 1"),
        event_data.get("deadline", ""),
        event_data.get("status", "upcoming"),
        event_data.get("themeOrRole", ""),
        1 if event_data.get("isTeam") else 0,
        event_data.get("link", ""),
        event_data.get("notes", ""),
        json.dumps(event_data)
    ))
    conn.commit()
    conn.close()
    return {"status": "created", "id": evt_id}
