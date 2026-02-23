import tempfile
from pathlib import Path

from fastapi import APIRouter, File, UploadFile, HTTPException, Depends

from app.api.deps import get_current_user
from app.db.models import User
from app.schemas.resume import ResumeParseResponse
from app.services.resume_parser import parse_resume_file

router = APIRouter(tags=["parse"])

ALLOWED_CONTENT = {
    "application/pdf",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
}


@router.post("/parse-resume", response_model=ResumeParseResponse)
async def parse_resume(
    file: UploadFile = File(...),
    user: User = Depends(get_current_user),
):
    if file.content_type not in ALLOWED_CONTENT:
        raise HTTPException(
            status_code=400,
            detail="Only PDF and DOCX files are allowed",
        )
    suffix = ".pdf" if file.content_type == "application/pdf" else ".docx"
    with tempfile.NamedTemporaryFile(delete=False, suffix=suffix) as tmp:
        content = await file.read()
        tmp.write(content)
        tmp.flush()
        path = Path(tmp.name)
    try:
        resume, raw_text = await parse_resume_file(path, file.content_type or "")
        return ResumeParseResponse(data=resume, raw_text=raw_text)
    finally:
        path.unlink(missing_ok=True)
