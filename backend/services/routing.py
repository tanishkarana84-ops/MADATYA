from backend.services.matching import calculate_distance

AVERAGE_SPEED_KMPH = 40  # emergency response estimate


def get_route(resource, demand):
    distance = calculate_distance(
        resource.latitude,
        resource.longitude,
        demand.latitude,
        demand.longitude
    )

    eta = round((distance / AVERAGE_SPEED_KMPH) * 60)

    return {
        "distance_km": distance,
        "eta_minutes": eta,
        "route": f"{resource.provider_name} → Demand #{demand.id}"
    }