from sqlalchemy import Column, Integer, String, Float
from backend.database.database import Base

class Resource(Base):
    __tablename__ = "resources"

    id = Column(Integer, primary_key=True, index=True)
    provider_name = Column(String, nullable=False)
    resource_type = Column(String, nullable=False)
    quantity = Column(Integer, nullable=False)
    unit = Column(String, nullable=False)
    latitude = Column(Float)
    longitude = Column(Float)
    status = Column(String, default="Available")