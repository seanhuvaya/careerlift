from datetime import datetime
from enum import Enum
from typing import Optional

from pydantic import BaseModel, Field


class ApplicationStatus(str, Enum):
    TO_APPLY = "to_apply"
    APPLIED = "applied"
    INTERVIEWING = "interviewing"
    OFFER = "offer"
    REJECTED = "rejected"


class JobCreate(BaseModel):
    job_description: str = Field(..., min_length=1)
    job_title: Optional[str] = None
    company_name: Optional[str] = None
    application_status: ApplicationStatus = ApplicationStatus.TO_APPLY


class JobUpdate(BaseModel):
    job_description: Optional[str] = None
    job_title: Optional[str] = None
    company_name: Optional[str] = None
    application_status: Optional[ApplicationStatus] = None


class JobResponse(BaseModel):
    id: str
    job_title: str
    company_name: str
    job_description: str
    application_status: ApplicationStatus
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}
