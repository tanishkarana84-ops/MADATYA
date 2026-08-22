from pydantic import BaseModel


class VehicleCreate(BaseModel):
    provider_name: str
    vehicle_type: str
    capacity: int
    latitude: float
    longitude: float


class VehicleResponse(VehicleCreate):
    id: int
    status: str

    class Config:
        from_attributes = True