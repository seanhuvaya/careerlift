"""Base resume repository: store and return Resume in canonical schema. Supports legacy data shape."""

from app.db.models import BaseResume as BaseResumeModel
from app.models.resume import (
    Resume,
    Header,
    ExperienceItem,
    EducationItem,
    CertificationItem,
    ProjectItem,
    SkillGroup,
)
from app.schemas.base_resume import (
    BaseResumeCreate,
    BaseResumeUpdate,
    BaseResumeResponse,
)


def _legacy_data_to_resume(data: dict) -> Resume:
    """Convert legacy stored shape (personal_info, work_experience, etc.) to canonical Resume."""
    if not data:
        return Resume()
    # New shape: already has version, header, experience (list of ExperienceItem), etc.
    if "version" in data and "header" in data and "experience" in data:
        try:
            return Resume.model_validate(data)
        except Exception:
            pass
    # Legacy shape
    personal = data.get("personal_info") or {}
    header = Header(
        name=personal.get("name", ""),
        email=personal.get("email", ""),
        phone=personal.get("phone", ""),
        website=personal.get("portfolio", "") or personal.get("website", ""),
        linkedin=personal.get("linkedin", ""),
        github=personal.get("github", ""),
        location=personal.get("location", ""),
        relocation=personal.get("relocation", ""),
    )
    work = data.get("work_experience") or []
    experience = [
        ExperienceItem(
            id=i + 1,
            organization=w.get("company", ""),
            location=w.get("location", ""),
            position=w.get("title", ""),
            startDate=w.get("start_date", ""),
            endDate=w.get("end_date", "") or "Present",
            current=(w.get("end_date", "").lower() in ("present", "current")),
            highlights=w.get("bullets", []) or [],
        )
        for i, w in enumerate(work)
        if isinstance(w, dict)
    ]
    education = [
        EducationItem(
            school=e.get("institution", ""),
            degree=e.get("degree", "") or e.get("field", ""),
            startDate=e.get("start_date", ""),
            endDate=e.get("end_date", ""),
            location="",
        )
        for e in (data.get("education") or [])
        if isinstance(e, dict)
    ]
    skills_raw = data.get("skills") or []
    skills = [SkillGroup(category="Skills", items=list(skills_raw))] if skills_raw else []
    projects_raw = data.get("projects") or []
    projects = [
        ProjectItem(
            name=p.get("name", ""),
            highlights=[p.get("description", "")] if p.get("description") else [],
            githubLink="",
            websiteLink=p.get("url", ""),
        )
        for p in projects_raw
        if isinstance(p, dict)
    ]
    return Resume(
        version="base",
        header=header,
        summary=data.get("summary") or "",
        experience=experience,
        education=education,
        certifications=[],
        projects=projects,
        skills=skills,
    )


def resume_data_from_create(data: BaseResumeCreate) -> dict:
    """Serialize create body to dict for DB (canonical resume JSON)."""
    return data.resume.model_dump()


def base_resume_to_response(rec: BaseResumeModel) -> BaseResumeResponse:
    """Build response from DB record; supports legacy data shape."""
    resume = _legacy_data_to_resume(rec.data or {})
    return BaseResumeResponse(
        id=rec.id,
        label=rec.label,
        resume=resume,
        created_at=rec.created_at,
        updated_at=rec.updated_at,
    )


def get_base_resume_data(rec: BaseResumeModel) -> dict:
    """Return raw data dict (for code that still expects dict). Prefer base_resume_to_response(rec).resume."""
    return rec.data or {}


def apply_update(rec: BaseResumeModel, body: BaseResumeUpdate) -> None:
    """Apply partial update to record. Body has optional label and/or resume."""
    if body.label is not None:
        rec.label = body.label
    if body.resume is not None:
        rec.data = body.resume.model_dump()
