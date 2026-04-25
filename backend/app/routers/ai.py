from fastapi import APIRouter, Depends
from app.models.requests import AICommandRequest
from app.models.responses import AIResponse
from app.services.ai_service import AIService
from app.utils.security import get_current_user_id

router = APIRouter(prefix="/ai", tags=["ai"])


@router.post("/command", response_model=AIResponse)
def ai_command(body: AICommandRequest, user_id: str = Depends(get_current_user_id)):
    return AIService(user_id=user_id).handle_command(body.command)


@router.post("/briefing", response_model=AIResponse)
def ai_briefing(user_id: str = Depends(get_current_user_id)):
    return AIService(user_id=user_id).get_briefing()
