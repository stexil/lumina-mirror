from fastapi import APIRouter, Depends
from app.models.requests import MirrorEventRequest
from app.models.responses import MirrorStateResponse, HeartbeatResponse, MirrorEventResponse
from app.services.mirror_service import MirrorService
from app.utils.security import get_current_user_id

router = APIRouter(prefix="/mirrors", tags=["mirrors"])


@router.get("/{mirror_id}/state", response_model=MirrorStateResponse)
def get_mirror_state(mirror_id: str, user_id: str = Depends(get_current_user_id)):
    return MirrorService().get_mirror_state(user_id=user_id, mirror_id=mirror_id)


@router.post("/{mirror_id}/heartbeat", response_model=HeartbeatResponse)
def heartbeat(mirror_id: str, user_id: str = Depends(get_current_user_id)):
    return MirrorService().heartbeat(user_id=user_id, mirror_id=mirror_id)


@router.post("/{mirror_id}/event", response_model=MirrorEventResponse, status_code=201)
def log_event(
    mirror_id: str,
    body: MirrorEventRequest,
    user_id: str = Depends(get_current_user_id),
):
    return MirrorService().log_event(
        user_id=user_id,
        mirror_id=mirror_id,
        event_type=body.event_type,
        payload=body.payload,
    )
