from backend.services.matching import calculate_distance


def assign_vehicle(resource, vehicles, required_quantity):
    candidates = []

    for vehicle in vehicles:

        if vehicle.status != "Available":
            continue

        if vehicle.capacity < required_quantity:
            continue

        distance = calculate_distance(
            resource.latitude,
            resource.longitude,
            vehicle.latitude,
            vehicle.longitude
        )

        candidates.append({
            "vehicle": vehicle,
            "distance": distance
        })

    if not candidates:
        return None

    candidates.sort(key=lambda x: x["distance"])

    return candidates[0]