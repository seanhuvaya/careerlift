from typing import Optional

from pydantic import BaseModel, Field

from app.models.resume import Resume


class TailorRequest(BaseModel):
    """Request body: current base resume in canonical schema + job description."""
    resume: Resume = Field(..., description="Current base resume in canonical Resume schema")
    job_description: str = Field(..., min_length=1, description="Full job description text")
    tone: Optional[str] = Field(None, description="e.g. formal, concise")
    focus_keywords: Optional[list[str]] = None


class TailorResponse(BaseModel):
    """Tailored resume in the same canonical Resume schema."""
    tailored_resume: Resume = Field(..., description="Tailored resume with updated summary, experience.highlights, projects.highlights, skills")
