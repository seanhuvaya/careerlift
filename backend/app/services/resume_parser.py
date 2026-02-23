"""
Parse uploaded resume (PDF/text) and extract structured data.
Output is always a Resume in the canonical schema. Missing fields get empty defaults.
"""

import re
from pathlib import Path

from app.models.resume import (
    Resume,
    Header,
    ExperienceItem,
    EducationItem,
    SkillGroup,
    ProjectItem,
    CertificationItem,
)


def _extract_email(text: str) -> str:
    match = re.search(r"[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+", text)
    return match.group(0) if match else ""


def _extract_phone(text: str) -> str:
    match = re.search(
        r"(?:\+?1[-.\s]?)?\(?[0-9]{3}\)?[-.\s]?[0-9]{3}[-.\s]?[0-9]{4}", text
    )
    return match.group(0).strip() if match else ""


def _extract_linkedin(text: str) -> str:
    match = re.search(
        r"https?://(?:www\.)?linkedin\.com/in/[\w-]+", text, re.IGNORECASE
    )
    return match.group(0) if match else ""


def _extract_github(text: str) -> str:
    match = re.search(
        r"https?://(?:www\.)?github\.com/[\w-]+", text, re.IGNORECASE
    )
    return match.group(0) if match else ""


def parse_resume_from_text(raw_text: str) -> tuple[Resume, str]:
    """
    Extract structured resume data from plain text.
    Returns (Resume in canonical schema, raw_text). Missing sections are empty arrays/strings.
    """
    lines = [ln.strip() for ln in raw_text.splitlines() if ln.strip()]
    name = lines[0] if lines else ""
    header = Header(
        name=name,
        email=_extract_email(raw_text),
        phone=_extract_phone(raw_text),
        website="",
        linkedin=_extract_linkedin(raw_text),
        github=_extract_github(raw_text),
        location="",
        relocation="",
    )
    education: list[EducationItem] = []
    experience: list[ExperienceItem] = []
    skills: list[SkillGroup] = []
    summary = ""
    projects: list[ProjectItem] = []

    current_section = None
    current_content: list[str] = []
    section_headers = (
        "education",
        "experience",
        "work",
        "skills",
        "projects",
        "summary",
        "objective",
    )

    for line in lines[1:]:
        lower = line.lower()
        if any(lower.startswith(h) for h in section_headers) or lower.endswith(":"):
            if current_section == "education" and current_content:
                education.append(
                    EducationItem(
                        school=current_content[0] if current_content else "",
                        degree="",
                        startDate="",
                        endDate="",
                        location="",
                    )
                )
            elif current_section in ("experience", "work") and current_content:
                org = current_content[0] if current_content else ""
                experience.append(
                    ExperienceItem(
                        id=len(experience) + 1,
                        organization=org,
                        location="",
                        position="",
                        startDate="",
                        endDate="",
                        current=False,
                        highlights=current_content[1:]
                        if len(current_content) > 1
                        else [],
                    )
                )
            elif current_section == "skills" and current_content:
                items = [
                    s.strip()
                    for s in " ".join(current_content).split(",")
                    if s.strip()
                ]
                if items:
                    skills.append(SkillGroup(category="Skills", items=items))
            elif current_section == "summary" and current_content:
                summary = " ".join(current_content)

            current_content = []
            current_section = lower.replace(":", "").strip()[:20]
        else:
            current_content.append(line)

    if current_content and current_section == "summary":
        summary = " ".join(current_content)
    elif current_content and current_section and "skill" in current_section:
        items = [
            s.strip()
            for s in " ".join(current_content).split(",")
            if s.strip()
        ]
        if items:
            skills.append(SkillGroup(category="Skills", items=items))

    resume = Resume(
        version="base",
        header=header,
        summary=summary,
        experience=experience,
        education=education,
        certifications=[],
        projects=projects,
        skills=skills,
    )
    return resume, raw_text


async def parse_resume_file(
    file_path: Path, content_type: str
) -> tuple[Resume, str]:
    """
    Parse an uploaded file (PDF or DOCX). Returns (Resume, raw_text).
    """
    raw = file_path.read_bytes()
    try:
        text = raw.decode("utf-8", errors="replace")
    except Exception:
        text = raw.decode("latin-1", errors="replace")
    if len(text.strip()) < 50 or "\x00" in text[:500]:
        text = "Resume\n\n[Uploaded file: content extraction not implemented in scaffold. Please enter details manually.]"
    resume, raw_text = parse_resume_from_text(text)
    return resume, raw_text
