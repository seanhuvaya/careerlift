import httpx
from authlib.integrations.httpx_client import AsyncOAuth2Client

from app.core.config import get_settings


async def exchange_code_for_tokens(code: str, redirect_uri: str) -> dict:
    settings = get_settings()
    if not settings.google_client_id or not settings.google_client_secret:
        raise ValueError("Google OAuth not configured")
    async with AsyncOAuth2Client(
        client_id=settings.google_client_id,
        client_secret=settings.google_client_secret,
        token_endpoint="https://oauth2.googleapis.com/token",
        scope="openid email profile",
    ) as client:
        token = await client.fetch_token(
            "https://oauth2.googleapis.com/token",
            code=code,
            redirect_uri=redirect_uri,
            grant_type="authorization_code",
        )
    return token


async def get_google_user_info(access_token: str) -> dict:
    async with httpx.AsyncClient() as client:
        r = await client.get(
            "https://www.googleapis.com/oauth2/v2/userinfo",
            headers={"Authorization": f"Bearer {access_token}"},
        )
        r.raise_for_status()
    return r.json()
