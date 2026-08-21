from sqlalchemy import Column, Integer, String, Float
from backend.database.database import Base


class Vehicle(Base):
    __tablename__ = "vehicles"

    id = Column(Integer, primary_key=True, index=True)

    provider_name = Column(String, nullable=False)
    vehicle_type = Column(String, nullable=False)

    capacity = Column(Integer, nullable=False)

    latitude = Column(Float)
    longitude = Column(Float)

    status = Column(String, default="Available")