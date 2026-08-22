from sqlalchemy import Column, Integer, String, Float, DateTime
from datetime import datetime

from backend.database.database import Base


class Demand(Base):
    __tablename__ = "demands"

    id = Column(Integer, primary_key=True, index=True)

    resource_type = Column(String, nullable=False)
    quantity = Column(Integer, nullable=False)
    unit = Column(String, nullable=False)

    people_affected = Column(Integer)
    urgency = Column(String)

    latitude = Column(Float)
    longitude = Column(Float)

    description = Column(String)

    status = Column(String, default="Pending")
    priority_score = Column(Float, default=0)

    created_at = Column(DateTime, default=datetime.utcnow)