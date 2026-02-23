from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.api.deps import get_current_user
from app.db.database import get_db
from app.db.models import User, BaseResume as BaseResumeModel
from app.repositories.base_resumes import (
    base_resume_to_response,
    resume_data_from_create,
    apply_update,
)
from app.schemas.base_resume import BaseResumeCreate, BaseResumeResponse, BaseResumeUpdate

router = APIRouter(prefix="/base-resumes", tags=["base-resumes"])


@router.get("", response_model=list[BaseResumeResponse])
def list_base_resumes(
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    rows = db.query(BaseResumeModel).filter(BaseResumeModel.user_id == user.id).all()
    return [base_resume_to_response(r) for r in rows]


@router.post("", response_model=BaseResumeResponse)
def create_base_resume(
    body: BaseResumeCreate,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    data = resume_data_from_create(body)
    rec = BaseResumeModel(user_id=user.id, label=body.label, data=data)
    db.add(rec)
    db.commit()
    db.refresh(rec)
    return base_resume_to_response(rec)


@router.get("/{resume_id}", response_model=BaseResumeResponse)
def get_base_resume(
    resume_id: str,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    rec = db.query(BaseResumeModel).filter(
        BaseResumeModel.id == resume_id,
        BaseResumeModel.user_id == user.id,
    ).first()
    if not rec:
        raise HTTPException(status_code=404, detail="Base resume not found")
    return base_resume_to_response(rec)


@router.put("/{resume_id}", response_model=BaseResumeResponse)
def update_base_resume(
    resume_id: str,
    body: BaseResumeUpdate,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    rec = db.query(BaseResumeModel).filter(
        BaseResumeModel.id == resume_id,
        BaseResumeModel.user_id == user.id,
    ).first()
    if not rec:
        raise HTTPException(status_code=404, detail="Base resume not found")
    apply_update(rec, body)
    db.commit()
    db.refresh(rec)
    return base_resume_to_response(rec)


@router.delete("/{resume_id}", status_code=204)
def delete_base_resume(
    resume_id: str,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    rec = db.query(BaseResumeModel).filter(
        BaseResumeModel.id == resume_id,
        BaseResumeModel.user_id == user.id,
    ).first()
    if not rec:
        raise HTTPException(status_code=404, detail="Base resume not found")
    db.delete(rec)
    db.commit()
