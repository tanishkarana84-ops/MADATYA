from fastapi import FastAPI
from backend.database.database import Base, engine
from backend.models import Demand
from backend.routes.demand import router as demand_router
from backend.models import Demand, Resource

app = FastAPI(title="RAHAT - Disaster Relief Coordination Platform")

Base.metadata.create_all(bind=engine)

app.include_router(demand_router)

@app.get("/")
def home():
    return {"message": "RAHAT Disaster Relief API is running"}