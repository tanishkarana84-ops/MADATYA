from fastapi import FastAPI

from backend.database.database import Base, engine
from backend.models import Demand, Resource, Vehicle, Allocation

from backend.routes.demand import router as demand_router
from backend.routes.vehicle import router as vehicle_router
from backend.routes.resource import router as resource_router

app = FastAPI(title="RAHAT - Disaster Relief Coordination Platform")

Base.metadata.create_all(bind=engine)

app.include_router(demand_router)
app.include_router(vehicle_router)
app.include_router(resource_router)

@app.get("/")
def home():
    return {"message": "RAHAT Disaster Relief API is running"}