from pydantic import BaseModel
from typing import List, Optional
import datetime

class MemoryInsight(BaseModel):
    id: str
    title: str
    message: str
    type: str = "warning" # "warning", "tip", "praise"
    actionText: Optional[str] = None
    relatedEventId: Optional[str] = None

class MemoryProfile(BaseModel):
    user_id: str
    prepStreak: int = 4
    totalCompletedTasks: int = 18
    insights: List[MemoryInsight] = []
    skippedCategories: List[dict] = []
    created_at: datetime.datetime = datetime.datetime.now()
