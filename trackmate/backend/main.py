from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import datetime

from routes import events, agent, auth
from services.email_parser import parse_forwarded_email
from services.ocr_service import process_screenshot_ocr

app = FastAPI(
    title="TrackMate AI Agent API",
    description="Backend AI API for opportunity tracking, extraction, conflict detection, and prep generation.",
    version="1.0.0"
)

# Enable CORS for local frontend dev server
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Router Modules
app.include_router(events.router)
app.include_router(agent.router)
app.include_router(auth.router)

class ExtractRequest(BaseModel):
    raw_text: str

class RescheduleRequest(BaseModel):
    title: str
    company: str
    deadline: str
    reason: str

@app.get("/")
def read_root():
    return {
        "status": "online",
        "app": "TrackMate AI Agent API",
        "timestamp": datetime.datetime.now().isoformat()
    }

@app.post("/api/extract")
def extract_opportunity(req: ExtractRequest):
    return parse_forwarded_email(req.raw_text)

@app.post("/api/ocr-import")
def ocr_import():
    return process_screenshot_ocr()

@app.post("/api/reschedule-email")
def generate_reschedule_email(req: RescheduleRequest):
    subject = f"Reschedule Request — {req.title} ({req.company})"
    body = (
        f"Dear Hiring Team / Organizers,\n\n"
        f"Thank you for the opportunity with {req.company} for {req.title}.\n"
        f"Due to {req.reason}, I would like to respectfully request a slot reschedule if possible.\n\n"
        f"Best regards,\nAmman Kumar D"
    )
    return {"subject": subject, "body": body}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
