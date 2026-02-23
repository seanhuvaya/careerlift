"""
Canonical resume schema: single source of truth for resume shape.
All field names and structure align with the agreed JSON schema.
"""

from pydantic import BaseModel, Field


class Header(BaseModel):
    name: str = ""
    email: str = ""
    phone: str = ""
    website: str = ""
    linkedin: str = ""
    github: str = ""
    location: str = ""
    relocation: str = ""


class ExperienceItem(BaseModel):
    id: int = 0
    organization: str = ""
    location: str = ""
    position: str = ""
    startDate: str = ""
    endDate: str = ""
    current: bool = False
    highlights: list[str] = Field(default_factory=list)


class EducationItem(BaseModel):
    school: str = ""
    degree: str = ""
    startDate: str = ""
    endDate: str = ""
    location: str = ""


class CertificationItem(BaseModel):
    title: str = ""
    date: str = ""


class ProjectItem(BaseModel):
    name: str = ""
    highlights: list[str] = Field(default_factory=list)
    githubLink: str = ""
    websiteLink: str = ""


class SkillGroup(BaseModel):
    category: str = ""
    items: list[str] = Field(default_factory=list)


class Resume(BaseModel):
    id: str = ""
    version: str = "base"
    header: Header = Field(default_factory=Header)
    summary: str = ""
    experience: list[ExperienceItem] = Field(default_factory=list)
    education: list[EducationItem] = Field(default_factory=list)
    certifications: list[CertificationItem] = Field(default_factory=list)
    projects: list[ProjectItem] = Field(default_factory=list)
    skills: list[SkillGroup] = Field(default_factory=list)
