from fastapi import APIRouter, HTTPException
from sqlalchemy.orm import Session

from backend.database.database import SessionLocal
from backend.models.demand import Demand
from backend.models.resource import Resource
from backend.models.vehicle import Vehicle
from backend.models.allocation import Allocation

from backend.schemas.allocation import AllocationResponse

from backend.services.matching import find_best_resource
from backend.services.vehicle_assignment import assign_vehicle
from backend.services.routing import get_route

router = APIRouter(prefix="/allocate", tags=["Allocation"])


@router.post("/{demand_id}", response_model=AllocationResponse)
def allocate_demand(demand_id: int):

    db: Session = SessionLocal()

    demand = db.query(Demand).filter(Demand.id == demand_id).first()

    if not demand:
        raise HTTPException(status_code=404, detail="Demand not found")

    if demand.status == "Allocated":
        raise HTTPException(
            status_code=400,
            detail="Demand already allocated"
        )

    resources = db.query(Resource).all()

    best_resource = find_best_resource(demand, resources)

    if not best_resource:
        raise HTTPException(status_code=404, detail="No suitable resource available")

    vehicles = db.query(Vehicle).all()

    best_vehicle = assign_vehicle(
        best_resource["resource"],
        vehicles,
        demand.quantity
    )

    if not best_vehicle:
        raise HTTPException(status_code=404, detail="No suitable vehicle available")

    route = get_route(best_resource["resource"], demand)

    allocation = Allocation(
        demand_id=demand.id,
        resource_id=best_resource["resource"].id,
        vehicle_id=best_vehicle["vehicle"].id,

        allocated_quantity=demand.quantity,

        match_score=round(
            demand.priority_score - (best_resource["distance"] * 0.5),
            2
        ),

        distance_km=route["distance_km"],
        eta_minutes=route["eta_minutes"],
        route=route["route"],

        status="Recommended"
    )

    db.add(allocation)

    demand.status = "Allocated"

    best_resource["resource"].quantity -= demand.quantity

    if best_resource["resource"].quantity == 0:
        best_resource["resource"].status = "Unavailable"

    best_vehicle["vehicle"].status = "Assigned"

    db.commit()
    db.refresh(allocation)

    db.close()

    return allocation

@router.get("/", response_model=list[AllocationResponse])
def get_allocations():
    db = SessionLocal()

    allocations = db.query(Allocation).all()

    db.close()

    return allocations