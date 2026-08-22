from fastapi import APIRouter
from sqlalchemy.orm import Session

from backend.database.database import SessionLocal
from backend.models.resource import Resource
from backend.schemas.resource import ResourceCreate, ResourceResponse

router = APIRouter(prefix="/resources", tags=["Resources"])


@router.post("/", response_model=ResourceResponse)
def create_resource(resource: ResourceCreate):
    db: Session = SessionLocal()

    new_resource = Resource(**resource.model_dump())

    db.add(new_resource)
    db.commit()
    db.refresh(new_resource)
    db.close()

    return new_resource


@router.get("/", response_model=list[ResourceResponse])
def get_resources():
    db = SessionLocal()
    resources = db.query(Resource).all()
    db.close()
    return resources