import AdminLayout from "../components/AdminLayout";
import { useEffect, useState } from "react";

import {
  getVehicles,
  createVehicle,
} from "../services/api";

const vehicleTypes = [
  "Ambulance",
  "Truck",
  "Van",
  "Bus",
  "Rescue Vehicle",
  "Other",
];

function Vehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    provider_name: "",
    vehicle_type: "Truck",
    capacity: "",
    latitude: "",
    longitude: "",
  });

  useEffect(() => {
    loadVehicles();
  }, []);

  const loadVehicles = async () => {
    try {
      const response = await getVehicles();

      setVehicles(response.data);
    } catch (error) {
      console.error(error);

      setMessage("Could not load vehicles.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createVehicle({
        ...form,
        capacity: Number(form.capacity),
        latitude: Number(form.latitude),
        longitude: Number(form.longitude),
      });

      setMessage("Vehicle registered successfully.");

      setForm({
        provider_name: "",
        vehicle_type: "Truck",
        capacity: "",
        latitude: "",
        longitude: "",
      });

      loadVehicles();
    } catch (error) {
      console.error(error);

      setMessage(
        error.response?.data?.detail ||
          "Failed to register vehicle."
      );
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="page-loading">
          Loading vehicles...
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>

      <div className="demands-page">

        {/* PAGE HEADER */}

        <header className="page-header">

          <p className="dashboard-label">
            VEHICLE REGISTRY
          </p>

          <h1>Vehicles</h1>

          <p>
            Register and monitor vehicles available for disaster response.
          </p>

        </header>


        {/* MESSAGE */}

        {message && (
          <div className="message-box">
            {message}
          </div>
        )}


        {/* REGISTER VEHICLE */}

        <section className="form-section">

          <div className="section-title">

            <h2>
              Register Vehicle
            </h2>

            <p>
              Add a vehicle that can be assigned to relief operations.
            </p>

          </div>


          <form onSubmit={handleSubmit}>

            <div className="form-grid">


              {/* PROVIDER NAME */}

              <div className="form-group">

                <label>
                  Provider Name
                </label>

                <input
                  type="text"
                  name="provider_name"
                  value={form.provider_name}
                  onChange={handleChange}
                  placeholder="e.g. Delhi Disaster Response"
                  required
                />

              </div>


              {/* VEHICLE TYPE */}

              <div className="form-group">

                <label>
                  Vehicle Type
                </label>

                <select
                  name="vehicle_type"
                  value={form.vehicle_type}
                  onChange={handleChange}
                >

                  {vehicleTypes.map((type) => (
                    <option key={type}>
                      {type}
                    </option>
                  ))}

                </select>

              </div>


              {/* CAPACITY */}

              <div className="form-group">

                <label>
                  Capacity
                </label>

                <input
                  type="number"
                  name="capacity"
                  value={form.capacity}
                  onChange={handleChange}
                  min="1"
                  required
                />

              </div>


              {/* LATITUDE */}

              <div className="form-group">

                <label>
                  Latitude
                </label>

                <input
                  type="number"
                  step="any"
                  name="latitude"
                  value={form.latitude}
                  onChange={handleChange}
                  required
                />

              </div>


              {/* LONGITUDE */}

              <div className="form-group">

                <label>
                  Longitude
                </label>

                <input
                  type="number"
                  step="any"
                  name="longitude"
                  value={form.longitude}
                  onChange={handleChange}
                  required
                />

              </div>

            </div>


            {/* SUBMIT */}

            <button
              type="submit"
              className="primary-btn"
            >
              Register Vehicle
            </button>

          </form>

        </section>


        {/* VEHICLE TABLE */}

        <section className="demands-table-section">

          <div className="section-title">

            <h2>
              Vehicle Availability
            </h2>

            <p>
              {vehicles.length} vehicles registered
            </p>

          </div>


          <div className="table-container">

            <table>

              <thead>

                <tr>

                  <th>ID</th>

                  <th>
                    Provider
                  </th>

                  <th>
                    Vehicle
                  </th>

                  <th>
                    Capacity
                  </th>

                  <th>
                    Location
                  </th>

                  <th>
                    Status
                  </th>

                </tr>

              </thead>


              <tbody>

                {vehicles.map((vehicle) => (

                  <tr key={vehicle.id}>

                    <td>
                      #{vehicle.id}
                    </td>

                    <td>
                      <strong>
                        {vehicle.provider_name}
                      </strong>
                    </td>

                    <td>
                      {vehicle.vehicle_type}
                    </td>

                    <td>
                      {vehicle.capacity}
                    </td>

                    <td>
                      {vehicle.latitude?.toFixed(4)},{" "}
                      {vehicle.longitude?.toFixed(4)}
                    </td>

                    <td>

                      <span
                        className={`status-badge ${
                          vehicle.status?.toLowerCase()
                        }`}
                      >
                        {vehicle.status}
                      </span>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </section>

      </div>

    </AdminLayout>
  );
}

export default Vehicles;