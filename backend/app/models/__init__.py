# Legacy in-memory store removed; use app.db and app.repositories instead.

"""
Data models: canonical Resume schema in app.models.resume.
Legacy JobEntry/ResumeSection kept for backward compatibility only.
"""
from app.models.resume import (
    CertificationItem,
    EducationItem,
    ExperienceItem,
    Header,
    ProjectItem,
    Resume,
    SkillGroup,
)

__all__ = [
    "CertificationItem",
    "EducationItem",
    "ExperienceItem",
    "Header",
    "ProjectItem",
    "Resume",
    "SkillGroup",
]
