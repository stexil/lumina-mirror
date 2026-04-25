from datetime import datetime
from typing import Any, Optional
from pydantic import BaseModel


class CreateTaskRequest(BaseModel):
    title: str
    due_at: Optional[datetime] = None
    priority: str = "normal"


class MirrorEventRequest(BaseModel):
    event_type: str
    payload: Optional[dict[str, Any]] = None


class AICommandRequest(BaseModel):
    command: str


class AIBriefingRequest(BaseModel):
    pass
