"""
OCR Service for TrackMate AI Agent.
Simulates text extraction from registration screenshots and email image forwards.
"""

import re
from typing import Dict, Any

def process_screenshot_ocr(image_bytes: bytes = None, filename: str = "") -> Dict[str, Any]:
    """
    Extracts text from registration screenshot images using OCR simulation / LLM vision.
    """
    sample_ocr_text = (
        "Unstop Registration Confirmed: Smart India Hackathon 2026\n"
        "Team: Tech Innovators (Lead: Amman Kumar D)\n"
        "Round: Grand Finale Prototype Submission\n"
        "Deadline: Friday 11:59 PM EST\n"
        "Theme: AI & IoT for Smart Cities and Agriculture"
    )
    
    return {
        "raw_text": sample_ocr_text,
        "confidence": 0.96,
        "filename": filename or "registration_screenshot.png"
    }
