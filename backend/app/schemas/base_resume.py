from datetime import datetime
from typing import Optional

from pydantic import BaseModel, Field

from app.models.resume import Resume


class BaseResumeCreate(BaseModel):
    """POST body: label + resume in canonical schema."""
    label: str = Field(..., min_length=1, description="Human-readable label e.g. 'Data Engineer'")
    resume: Resume = Field(default_factory=Resume)


class BaseResumeUpdate(BaseModel):
    """PUT body: optional partial update."""
    label: Optional[str] = None
    resume: Optional[Resume] = None


class BaseResumeResponse(BaseModel):
    """GET response: base resume with resume in canonical schema."""
    id: str
    label: str
    resume: Resume
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}
