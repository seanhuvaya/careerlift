from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.api.deps import get_current_user
from app.db.database import get_db
from app.db.models import User, Job as JobModel
from app.repositories.jobs import job_to_response
from app.schemas.job import JobCreate, JobResponse, JobUpdate, ApplicationStatus
from app.services.job_parser import extract_job_info

router = APIRouter(prefix="/jobs", tags=["jobs"])


@router.get("", response_model=list[JobResponse])
def list_jobs(
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    rows = db.query(JobModel).filter(JobModel.user_id == user.id).all()
    return [job_to_response(r) for r in rows]


@router.post("", response_model=JobResponse)
def create_job(
    body: JobCreate,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    job_title = body.job_title
    company_name = body.company_name
    if not job_title or not company_name:
        extracted = extract_job_info(body.job_description)
        job_title = job_title or extracted.job_title
        company_name = company_name or extracted.company_name
    rec = JobModel(
        user_id=user.id,
        job_title=job_title,
        company_name=company_name,
        job_description=body.job_description,
        application_status=body.application_status.value,
    )
    db.add(rec)
    db.commit()
    db.refresh(rec)
    return job_to_response(rec)


@router.get("/{job_id}", response_model=JobResponse)
def get_job(
    job_id: str,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    rec = db.query(JobModel).filter(
        JobModel.id == job_id,
        JobModel.user_id == user.id,
    ).first()
    if not rec:
        raise HTTPException(status_code=404, detail="Job not found")
    return job_to_response(rec)


@router.put("/{job_id}", response_model=JobResponse)
def update_job(
    job_id: str,
    body: JobUpdate,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    rec = db.query(JobModel).filter(
        JobModel.id == job_id,
        JobModel.user_id == user.id,
    ).first()
    if not rec:
        raise HTTPException(status_code=404, detail="Job not found")
    if body.job_description is not None:
        rec.job_description = body.job_description
    if body.job_title is not None:
        rec.job_title = body.job_title
    if body.company_name is not None:
        rec.company_name = body.company_name
    if body.application_status is not None:
        rec.application_status = body.application_status.value
    db.commit()
    db.refresh(rec)
    return job_to_response(rec)
