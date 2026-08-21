from sqlalchemy import Column, Integer, Float, String, DateTime, ForeignKey
from datetime import datetime

from backend.database.database import Base


class Allocation(Base):
    __tablename__ = "allocations"

    id = Column(Integer, primary_key=True, index=True)

    demand_id = Column(Integer, ForeignKey("demands.id"))
    resource_id = Column(Integer, ForeignKey("resources.id"))
    vehicle_id = Column(Integer, ForeignKey("vehicles.id"))

    allocated_quantity = Column(Integer)

    match_score = Column(Float)
    distance_km = Column(Float)
    eta_minutes = Column(Integer)

    route = Column(String)

    status = Column(String, default="Assigned")

    created_at = Column(DateTime, default=datetime.utcnow)