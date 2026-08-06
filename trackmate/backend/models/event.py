from pydantic import BaseModel, HttpUrl
from typing import List, Optional, Any
from enum import Enum
import datetime

class EventType(str, Enum):
    HACKATHON = "hackathon"
    INTERVIEW = "interview"
    INTERNSHIP = "internship"
    CONTEST = "contest"

class EventStatus(str, Enum):
    UPCOMING = "upcoming"
    IN_PROGRESS = "in_progress"
    COMPLETED = "completed"
    MISSED = "missed"

class ChecklistItem(BaseModel):
    id: str
    text: str
    completed: bool = False
    category: Optional[str] = "General"
    assignedTo: Optional[str] = "Me"

class TeamMember(BaseModel):
    name: str
    role: str
    status: str = "ready"

class SecondRoundPrediction(BaseModel):
    probability: str
    estimatedTimeline: str
    likelyFormat: str
    keyTopics: List[str]

class EventBase(BaseModel):
    title: str
    company: str
    platform: str = "Unstop"
    type: EventType = EventType.HACKATHON
    round: str = "Round 1"
    deadline: datetime.datetime
    status: EventStatus = EventStatus.UPCOMING
    themeOrRole: Optional[str] = None
    isTeam: bool = False
    link: Optional[str] = None
    notes: Optional[str] = None

class EventCreate(EventBase):
    pass

class EventResponse(EventBase):
    id: str
    prepChecklist: List[ChecklistItem] = []
    teamMembers: List[TeamMember] = []
    predictedSecondRound: Optional[SecondRoundPrediction] = None
    prepMaterials: Optional[Any] = None

    class Config:
        from_attributes = True
