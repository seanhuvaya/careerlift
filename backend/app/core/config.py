from functools import lru_cache
from typing import Optional

from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    api_host: str = "0.0.0.0"
    api_port: int = 8000
    openai_api_key: Optional[str] = None
    cors_origins: list[str] = ["http://localhost:3000", "http://127.0.0.1:3000"]
    database_url: str = "sqlite:///./app.db"
    # Google OAuth
    google_client_id: Optional[str] = None
    google_client_secret: Optional[str] = None
    google_redirect_uri_override: Optional[str] = None  # If set, backend uses this for token exchange
    # JWT
    jwt_secret: str = "super-secret-jwt-key-change-in-prod"
    jwt_algorithm: str = "HS256"
    jwt_access_expire_minutes: int = 15
    jwt_refresh_expire_days: int = 7
    # Auth cookie
    refresh_token_cookie_name: str = "careerlift_refresh_token"
    refresh_token_http_only: bool = True
    refresh_token_secure: bool = False
    refresh_token_same_site: str = "lax"

    class Config:
        env_file = ".env"
        extra = "ignore"


@lru_cache
def get_settings() -> Settings:
    return Settings()
