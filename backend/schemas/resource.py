from pydantic import BaseModel


class ResourceCreate(BaseModel):
    provider_name: str
    resource_type: str
    quantity: int
    unit: str
    latitude: float
    longitude: float


class ResourceResponse(ResourceCreate):
    id: int
    status: str

    class Config:
        from_attributes = True