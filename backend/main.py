from fastapi import FastAPI

from backend.database.database import Base, engine
from backend.models import Demand, Resource, Vehicle, Allocation

from backend.routes.demand import router as demand_router
from backend.routes.vehicle import router as vehicle_router
from backend.routes.resource import router as resource_router
from backend.routes.allocation import router as allocation_router
from backend.routes.ai import router as ai_router

app = FastAPI(title="MADATYA - Disaster Relief Coordination Platform")

Base.metadata.create_all(bind=engine)

app.include_router(demand_router)
app.include_router(vehicle_router)
app.include_router(resource_router)
app.include_router(allocation_router)
app.include_router(ai_router)

@app.get("/")
def home():
    return {"message": "MADATYA Disaster Relief API is running"}