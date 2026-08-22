import AdminLayout from "../components/AdminLayout";
import { useEffect, useState } from "react";

import {
  getDemands,
  createDemand,
  allocateDemand,
} from "../services/api";

const resourceTypes = [
  "Water",
  "Food",
  "Medicine",
  "Shelter",
  "Rescue Team",
  "Clothing",
];

const urgencyLevels = [
  "Low",
  "Medium",
  "High",
  "Critical",
];

function Demands() {
  const [demands, setDemands] = useState([]);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    resource_type: "Water",
    quantity: "",
    unit: "Bottles",
    people_affected: "",
    urgency: "Medium",
    latitude: "",
    longitude: "",
    description: "",
  });

  const [message, setMessage] = useState("");
  const [allocation, setAllocation] = useState(null);

  useEffect(() => {
    loadDemands();
  }, []);

  const loadDemands = async () => {
    try {
      const response = await getDemands();
      setDemands(response.data);
    } catch (error) {
      console.error(error);
      setMessage("Could not load demands.");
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
      await createDemand({
        ...form,
        quantity: Number(form.quantity),
        people_affected: Number(form.people_affected),
        latitude: Number(form.latitude),
        longitude: Number(form.longitude),
      });

      setMessage("Demand created successfully.");

      setForm({
        resource_type: "Water",
        quantity: "",
        unit: "Bottles",
        people_affected: "",
        urgency: "Medium",
        latitude: "",
        longitude: "",
        description: "",
      });

      loadDemands();
    } catch (error) {
      console.error(error);
      setMessage("Failed to create demand.");
    }
  };

  const handleAllocate = async (demandId) => {
    try {
      const response = await allocateDemand(demandId);

      setAllocation(response.data);

      setMessage(
        `Demand #${demandId} allocated successfully.`
      );

      loadDemands();
    } catch (error) {
      console.error(error);

      const detail =
        error.response?.data?.detail ||
        "Allocation failed.";

      setMessage(detail);
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="page-loading">
          Loading demands...
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="demands-page">

        <header className="page-header">
          <div>
            <p className="dashboard-label">
              RELIEF DEMAND MANAGEMENT
            </p>

            <h1>Demands</h1>

            <p>
              Create, monitor and allocate disaster relief demands.
            </p>
          </div>
        </header>

        {message && (
          <div className="message-box">
            {message}
          </div>
        )}

        {/* CREATE DEMAND */}

        <section className="form-section">

          <div className="section-title">
            <h2>Create Manual Demand</h2>

            <p>
              Enter the requirements reported from a disaster location.
            </p>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="form-grid">

              <div className="form-group">
                <label>Resource Type</label>

                <select
                  name="resource_type"
                  value={form.resource_type}
                  onChange={handleChange}
                >
                  {resourceTypes.map((type) => (
                    <option key={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Quantity</label>

                <input
                  type="number"
                  name="quantity"
                  value={form.quantity}
                  onChange={handleChange}
                  required
                  min="1"
                />
              </div>

              <div className="form-group">
                <label>Unit</label>

                <select
                  name="unit"
                  value={form.unit}
                  onChange={handleChange}
                >
                  <option>Bottles</option>
                  <option>Meals</option>
                  <option>Kits</option>
                  <option>Units</option>
                  <option>People</option>
                </select>
              </div>

              <div className="form-group">
                <label>People Affected</label>

                <input
                  type="number"
                  name="people_affected"
                  value={form.people_affected}
                  onChange={handleChange}
                  required
                  min="1"
                />
              </div>

              <div className="form-group">
                <label>Urgency</label>

                <select
                  name="urgency"
                  value={form.urgency}
                  onChange={handleChange}
                >
                  {urgencyLevels.map((level) => (
                    <option key={level}>{level}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Latitude</label>

                <input
                  type="number"
                  step="any"
                  name="latitude"
                  value={form.latitude}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Longitude</label>

                <input
                  type="number"
                  step="any"
                  name="longitude"
                  value={form.longitude}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group full-width">
                <label>Description</label>

                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Describe the relief requirement..."
                  required
                />
              </div>

            </div>

            <button
              type="submit"
              className="primary-btn"
            >
              Create Demand
            </button>

          </form>

        </section>

        {/* DEMANDS TABLE */}

        <section className="demands-table-section">

          <div className="section-title">
            <h2>All Demands</h2>

            <p>
              {demands.length} demands registered
            </p>
          </div>

          <div className="table-container">

            <table>

              <thead>
                <tr>
                  <th>ID</th>
                  <th>Resource</th>
                  <th>Quantity</th>
                  <th>People</th>
                  <th>Urgency</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>

                {demands.map((demand) => (

                  <tr key={demand.id}>

                    <td>#{demand.id}</td>

                    <td>
                      <strong>
                        {demand.resource_type}
                      </strong>
                    </td>

                    <td>
                      {demand.quantity} {demand.unit}
                    </td>

                    <td>
                      {demand.people_affected}
                    </td>

                    <td>
                      <span
                        className={`urgency-badge ${
                          demand.urgency?.toLowerCase()
                        }`}
                      >
                        {demand.urgency}
                      </span>
                    </td>

                    <td>
                      <strong>
                        {demand.priority_score?.toFixed(1)}
                      </strong>
                    </td>

                    <td>
                      <span
                        className={`status-badge ${
                          demand.status?.toLowerCase()
                        }`}
                      >
                        {demand.status}
                      </span>
                    </td>

                    <td>

                      {demand.status === "Pending" ? (

                        <button
                          className="allocate-btn"
                          onClick={() =>
                            handleAllocate(demand.id)
                          }
                        >
                          Allocate
                        </button>

                      ) : (

                        <span className="allocated-text">
                          Allocated
                        </span>

                      )}

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </section>

        {/* ALLOCATION RESULT */}

        {allocation && (

          <section className="allocation-result">

            <div className="section-title">

              <p className="dashboard-label">
                ALLOCATION RECOMMENDATION
              </p>

              <h2>
                Demand #{allocation.demand_id} Allocated
              </h2>

            </div>

            <div className="allocation-grid">

              <div>
                <span>Resource ID</span>

                <strong>
                  #{allocation.resource_id}
                </strong>
              </div>

              <div>
                <span>Vehicle ID</span>

                <strong>
                  #{allocation.vehicle_id}
                </strong>
              </div>

              <div>
                <span>Match Score</span>

                <strong>
                  {allocation.match_score}
                </strong>
              </div>

              <div>
                <span>Distance</span>

                <strong>
                  {allocation.distance_km} km
                </strong>
              </div>

              <div>
                <span>ETA</span>

                <strong>
                  {allocation.eta_minutes} min
                </strong>
              </div>

              <div>
                <span>Status</span>

                <strong>
                  {allocation.status}
                </strong>
              </div>

            </div>

          </section>

        )}

      </div>
    </AdminLayout>
  );
}

export default Demands;