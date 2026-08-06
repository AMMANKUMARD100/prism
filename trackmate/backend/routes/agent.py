from fastapi import APIRouter
from pydantic import BaseModel
from agent.act import execute_agent_action
from agent.adapt import update_student_patterns

router = APIRouter(prefix="/api/agent", tags=["agent"])

class ActionRequest(BaseModel):
    action_type: str
    payload: dict = {}

@router.post("/act")
def trigger_agent_action(req: ActionRequest):
    return execute_agent_action(req.action_type, req.payload)

@router.post("/adapt")
def trigger_pattern_learning(data: dict):
    outcomes = data.get("outcomes", [])
    return update_student_patterns(outcomes)
