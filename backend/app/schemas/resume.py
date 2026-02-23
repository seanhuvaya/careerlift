"""
Parse response: resume in canonical schema (Resume) + raw text.
"""

from pydantic import BaseModel

from app.models.resume import Resume


class ResumeParseResponse(BaseModel):
    """POST /parse-resume response: resume in canonical schema + raw text."""
    data: Resume
    raw_text: str = ""
