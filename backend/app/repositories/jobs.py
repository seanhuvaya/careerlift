from app.db.models import Job as JobModel
from app.schemas.job import JobResponse, ApplicationStatus


def job_to_response(rec: JobModel) -> JobResponse:
    status_val = rec.application_status
    if isinstance(status_val, str):
        try:
            status_enum = ApplicationStatus(status_val)
        except ValueError:
            status_enum = ApplicationStatus.TO_APPLY
    else:
        status_enum = status_val
    return JobResponse(
        id=rec.id,
        job_title=rec.job_title,
        company_name=rec.company_name,
        job_description=rec.job_description,
        application_status=status_enum,
        created_at=rec.created_at,
        updated_at=rec.updated_at,
    )
