from fastapi import APIRouter
from sqlalchemy.orm import Session

from backend.database.database import SessionLocal
from backend.models.demand import Demand
from backend.schemas.demand import DemandCreate, DemandResponse

from backend.services.priority import calculate_priority

router = APIRouter(prefix="/demands", tags=["Demands"])


@router.post("/", response_model=DemandResponse)
def create_demand(demand: DemandCreate):
    db: Session = SessionLocal()

    
    priority = calculate_priority(
        resource_type=demand.resource_type,
        urgency=demand.urgency,
        people_affected=demand.people_affected
    )

    new_demand = Demand(
        resource_type=demand.resource_type,
        quantity=demand.quantity,
        unit=demand.unit,
        people_affected=demand.people_affected,
        urgency=demand.urgency,
        latitude=demand.latitude,
        longitude=demand.longitude,
        description=demand.description,
        priority_score=priority
    )

    db.add(new_demand)
    db.commit()
    db.refresh(new_demand)
    db.close()

    return new_demand

@router.get("/", response_model=list[DemandResponse])
def get_demands():
    db = SessionLocal()
    demands = db.query(Demand).all()
    db.close()
    return demands