from datetime import datetime
from typing import Any, Optional
from pydantic import BaseModel


class HealthResponse(BaseModel):
    status: str
    version: str = "0.1.0"


class TaskResponse(BaseModel):
    id: str
    user_id: str
    title: str
    completed: bool
    priority: str
    due_at: Optional[datetime]
    created_at: datetime


class TaskListResponse(BaseModel):
    tasks: list[TaskResponse]


class MirrorStateResponse(BaseModel):
    mirror_id: str
    user_id: str
    last_heartbeat: Optional[datetime]
    settings: Optional[dict[str, Any]]


class HeartbeatResponse(BaseModel):
    mirror_id: str
    received_at: datetime


class MirrorEventResponse(BaseModel):
    event_id: str
    mirror_id: str
    event_type: str
    created_at: datetime


class AIResponse(BaseModel):
    spoken_response: str
    tool_used: Optional[str]
    data: Optional[Any]


class OAuthStartResponse(BaseModel):
    auth_url: str


class MessageResponse(BaseModel):
    message: str
