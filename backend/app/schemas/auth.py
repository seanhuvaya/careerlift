from datetime import datetime

from pydantic import BaseModel, Field


class GoogleAuthRequest(BaseModel):
    code: str = Field(..., min_length=1)
    redirect_uri: str = Field(..., min_length=1)


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    expires_in: int  # seconds


class UserResponse(BaseModel):
    id: str
    email: str
    name: str
    created_at: datetime
    has_base_resumes: bool = False

    model_config = {"from_attributes": True}
