from fastapi import APIRouter, Depends, HTTPException, Response, Request
from sqlalchemy.orm import Session
from slowapi import Limiter
from slowapi.util import get_remote_address

from app.api.deps import get_current_user
from app.core.config import get_settings
from app.core.security import create_access_token, create_refresh_token, verify_token
from app.db.database import get_db
from app.db.models import User, BaseResume
from app.schemas.auth import GoogleAuthRequest, TokenResponse, UserResponse
from app.services.google_oauth import exchange_code_for_tokens, get_google_user_info

router = APIRouter(prefix="/auth", tags=["auth"])
limiter = Limiter(key_func=get_remote_address)


@router.post("/google", response_model=TokenResponse)
@limiter.limit("10/minute")
async def auth_google(
    request: Request,
    body: GoogleAuthRequest,
    response: Response,
    db: Session = Depends(get_db),
):
    settings = get_settings()
    if not settings.google_client_id or not settings.google_client_secret:
        raise HTTPException(status_code=503, detail="Google OAuth not configured")
    try:
        token = await exchange_code_for_tokens(body.code, body.redirect_uri)
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Invalid or expired code: {e}")
    access_token_google = token.get("access_token")
    if not access_token_google:
        raise HTTPException(status_code=400, detail="No access token from Google")
    user_info = await get_google_user_info(access_token_google)
    google_id = user_info.get("id")
    email = user_info.get("email") or ""
    name = user_info.get("name") or user_info.get("email") or "User"
    if not google_id or not email:
        raise HTTPException(status_code=400, detail="Missing email or id from Google")
    user = db.query(User).filter(User.google_id == google_id).first()
    if not user:
        user = User(google_id=google_id, email=email, name=name)
        db.add(user)
        db.commit()
        db.refresh(user)
    access_token = create_access_token(str(user.id))
    refresh_token = create_refresh_token(str(user.id))
    response.set_cookie(
        key=settings.refresh_token_cookie_name,
        value=refresh_token,
        max_age=settings.jwt_refresh_expire_days * 24 * 3600,
        httponly=settings.refresh_token_http_only,
        secure=settings.refresh_token_secure,
        samesite=settings.refresh_token_same_site,
        path="/",
    )
    return TokenResponse(
        access_token=access_token,
        expires_in=settings.jwt_access_expire_minutes * 60,
    )


@router.post("/refresh", response_model=TokenResponse)
@limiter.limit("20/minute")
async def auth_refresh(
    request: Request,
    db: Session = Depends(get_db),
):
    settings = get_settings()
    refresh_token = request.cookies.get(settings.refresh_token_cookie_name)
    if not refresh_token:
        raise HTTPException(status_code=401, detail="Missing refresh token")
    user_id = verify_token(refresh_token, expected_type="refresh")
    if not user_id:
        raise HTTPException(status_code=401, detail="Invalid or expired refresh token")
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=401, detail="User not found")
    access_token = create_access_token(str(user.id))
    return TokenResponse(
        access_token=access_token,
        expires_in=settings.jwt_access_expire_minutes * 60,
    )


@router.post("/logout")
async def auth_logout(response: Response):
    settings = get_settings()
    response.delete_cookie(
        key=settings.refresh_token_cookie_name,
        path="/",
    )
    return {"detail": "Logged out"}


@router.get("/me", response_model=UserResponse)
async def auth_me(
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    count = db.query(BaseResume).filter(BaseResume.user_id == user.id).count()
    return UserResponse(
        id=str(user.id),
        email=user.email,
        name=user.name,
        created_at=user.created_at,
        has_base_resumes=count > 0,
    )
