from fastapi import APIRouter, Depends

from app.api.deps import get_current_user
from app.core.config import get_settings
from app.db.models import User
from app.schemas.tailor import TailorRequest, TailorResponse
from app.services.tailor import tailor_resume

router = APIRouter(tags=["tailor"])


@router.post("/tailor-resume", response_model=TailorResponse)
def tailor_resume_endpoint(
    body: TailorRequest,
    user: User = Depends(get_current_user),
):
    """Tailor a resume for a job description. Request includes full Resume + job_description."""
    settings = get_settings()
    return tailor_resume(
        body.resume,
        body.job_description,
        tone=body.tone,
        focus_keywords=body.focus_keywords or [],
        openai_api_key=settings.openai_api_key,
        db=db,
    )
