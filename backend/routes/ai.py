from fastapi import APIRouter
from sqlalchemy.orm import Session

from backend.database.database import SessionLocal

from backend.models.demand import Demand

from backend.schemas.ai import DisasterReport
from backend.schemas.demand import DemandResponse

from backend.services.llm_parser import extract_disaster_information
from backend.services.priority import calculate_priority

router = APIRouter(prefix="/ai", tags=["AI"])


@router.post("/ingest-report", response_model=DemandResponse)
def ingest_report(data: DisasterReport):

    extracted = extract_disaster_information(data.report)

    db: Session = SessionLocal()

    demand = Demand(
        resource_type=extracted["resource_type"],
        quantity=int(extracted["quantity"]),
        unit=extracted["unit"],
        people_affected=int(extracted["people_affected"]),
        urgency=extracted["urgency"],

        latitude=data.latitude,
        longitude=data.longitude,

        description=extracted["description"],

        status="Pending",
        priority_score=calculate_priority(
            extracted["resource_type"],
            extracted["urgency"],
            int(extracted["people_affected"]),
        ),
    )

    db.add(demand)
    db.commit()
    db.refresh(demand)
    db.close()

    return demand