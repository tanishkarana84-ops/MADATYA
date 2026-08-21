from pydantic import BaseModel


class DisasterReport(BaseModel):
    report: str
    latitude: float
    longitude: float


class ExtractedDemand(BaseModel):
    resource_type: str
    quantity: int
    unit: str
    people_affected: int
    urgency: str
    description: str