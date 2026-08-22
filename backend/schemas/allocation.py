from pydantic import BaseModel


class AllocationResponse(BaseModel):
    id: int

    demand_id: int
    resource_id: int
    vehicle_id: int

    allocated_quantity: int

    match_score: float
    distance_km: float
    eta_minutes: int

    route: str
    status: str

    class Config:
        from_attributes = True