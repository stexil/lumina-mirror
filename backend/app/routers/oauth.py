from fastapi import APIRouter, HTTPException
from app.models.responses import OAuthStartResponse, MessageResponse
from app.services.oauth_service import OAuthService

router = APIRouter(prefix="/oauth", tags=["oauth"])

_svc = OAuthService()


@router.get("/google/start", response_model=OAuthStartResponse)
def google_start():
    try:
        url = _svc.google_auth_url()
        return OAuthStartResponse(auth_url=url)
    except NotImplementedError:
        raise HTTPException(status_code=501, detail="Google OAuth not yet implemented")


@router.get("/google/callback", response_model=MessageResponse)
def google_callback(code: str):
    try:
        _svc.google_callback(code)
        return MessageResponse(message="Google account connected successfully")
    except NotImplementedError:
        raise HTTPException(status_code=501, detail="Google OAuth callback not yet implemented")


@router.get("/microsoft/start", response_model=OAuthStartResponse)
def microsoft_start():
    try:
        url = _svc.microsoft_auth_url()
        return OAuthStartResponse(auth_url=url)
    except NotImplementedError:
        raise HTTPException(status_code=501, detail="Microsoft OAuth not yet implemented")


@router.get("/microsoft/callback", response_model=MessageResponse)
def microsoft_callback(code: str):
    try:
        _svc.microsoft_callback(code)
        return MessageResponse(message="Microsoft account connected successfully")
    except NotImplementedError:
        raise HTTPException(status_code=501, detail="Microsoft OAuth callback not yet implemented")
