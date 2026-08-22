import { useEffect, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
} from "react-leaflet";

import "leaflet/dist/leaflet.css";

import L from "leaflet";
import { getResources } from "../services/api";

// Fix Leaflet marker icons in React/Vite
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

function PublicMap() {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadResources();
  }, []);

  const loadResources = async () => {
    try {
      const response = await getResources();

      setResources(
        response.data.filter(
          (resource) =>
            resource.latitude !== null &&
            resource.longitude !== null
        )
      );
    } catch (err) {
      console.error(err);
      setError("Unable to load relief resources.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="map-page">

      <header className="page-header">
        <p className="dashboard-label">
          PUBLIC RELIEF NETWORK
        </p>

        <h1>Relief Map</h1>

        <p>
          Find available relief resources and shelters near you.
        </p>
      </header>

      {loading && (
        <div className="message-box">
          Loading relief resources...
        </div>
      )}

      {error && (
        <div className="error-box">
          {error}
        </div>
      )}

      {!loading && !error && (
        <div className="map-wrapper">

          <MapContainer
            center={[28.6139, 77.2090]}
            zoom={11}
            scrollWheelZoom={true}
            style={{
              height: "650px",
              width: "100%",
            }}
          >

            <TileLayer
              attribution='&copy; OpenStreetMap contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {resources.map((resource) => (

              <Marker
                key={resource.id}
                position={[
                  resource.latitude,
                  resource.longitude,
                ]}
              >

                <Popup>

                  <div>
                    <h3>
                      {resource.resource_type}
                    </h3>

                    <p>
                      <strong>Provider:</strong>{" "}
                      {resource.provider_name}
                    </p>

                    <p>
                      <strong>Quantity:</strong>{" "}
                      {resource.quantity} {resource.unit}
                    </p>

                    <p>
                      <strong>Status:</strong>{" "}
                      {resource.status}
                    </p>

                  </div>

                </Popup>

              </Marker>

            ))}

          </MapContainer>

        </div>
      )}

      {!loading && !error && resources.length === 0 && (
        <div className="empty-state">
          No relief resources with locations are available yet.
        </div>
      )}

    </div>
  );
}

export default PublicMap;