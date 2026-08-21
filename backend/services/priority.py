
from datetime import datetime

def calculate_priority(resource_type: str,
                       urgency: str,
                       people_affected: int,
                       created_at: datetime | None = None) -> float:

    # Urgency score (40)
    urgency_scores = {
        "Critical": 40,
        "High": 30,
        "Medium": 20,
        "Low": 10
    }

    urgency_points = urgency_scores.get(urgency, 0)

    # People affected score (30)
    if people_affected <= 50:
        people_points = 5
    elif people_affected <= 100:
        people_points = 10
    elif people_affected <= 250:
        people_points = 18
    elif people_affected <= 500:
        people_points = 24
    else:
        people_points = 30

    # Resource criticality (20)
    resource_scores = {
        "Medicine": 20,
        "Rescue Team": 20,
        "Water": 18,
        "Food": 15,
        "Shelter": 12,
        "Clothing": 8
    }

    resource_points = resource_scores.get(resource_type, 10)

    # Waiting time (10)
    waiting_points = 0

    total = (
        urgency_points +
        people_points +
        resource_points +
        waiting_points
    )

    return float(total)