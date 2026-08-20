from pydantic import BaseModel


class DemandCreate(BaseModel):
    resource_type: str
    quantity: int
    unit: str
    people_affected: int
    urgency: str
    latitude: float
    longitude: float
    description: str


class DemandResponse(DemandCreate):
    id: int
    status: str
    priority_score: float

    class Config:
        from_attributes = True