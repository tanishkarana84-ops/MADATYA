from math import radians, sin, cos, sqrt, atan2


def calculate_distance(lat1, lon1, lat2, lon2):
    """Haversine distance in KM"""

    R = 6371

    dlat = radians(lat2 - lat1)
    dlon = radians(lon2 - lon1)

    a = (
        sin(dlat / 2) ** 2 +
        cos(radians(lat1)) *
        cos(radians(lat2)) *
        sin(dlon / 2) ** 2
    )

    c = 2 * atan2(sqrt(a), sqrt(1 - a))

    return round(R * c, 2)


def find_best_resource(demand, resources):
    candidates = []

    for resource in resources:

        if resource.status != "Available":
            continue

        if resource.resource_type != demand.resource_type:
            continue

        if resource.quantity < demand.quantity:
            continue

        distance = calculate_distance(
            demand.latitude,
            demand.longitude,
            resource.latitude,
            resource.longitude
        )

        candidates.append({
            "resource": resource,
            "distance": distance
        })

    if not candidates:
        return None

    candidates.sort(key=lambda x: x["distance"])

    return candidates[0]