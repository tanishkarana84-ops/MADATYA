from fastapi import FastAPI

app = FastAPI(title="RAHAT - Disaster Relief Coordination Platform")


@app.get("/")
def home():
    return {
        "message": "RAHAT Disaster Relief API is running"
    }