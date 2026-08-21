from fastapi import APIRouter
from sqlalchemy.orm import Session

from backend.database.database import SessionLocal
from backend.models.vehicle import Vehicle
from backend.schemas.vehicle import VehicleCreate, VehicleResponse

router = APIRouter(prefix="/vehicles", tags=["Vehicles"])


@router.post("/", response_model=VehicleResponse)
def create_vehicle(vehicle: VehicleCreate):
    db: Session = SessionLocal()

    new_vehicle = Vehicle(**vehicle.model_dump())

    db.add(new_vehicle)
    db.commit()
    db.refresh(new_vehicle)
    db.close()

    return new_vehicle


@router.get("/", response_model=list[VehicleResponse])
def get_vehicles():
    db = SessionLocal()
    vehicles = db.query(Vehicle).all()
    db.close()
    return vehicles