import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminLayout from "../components/AdminLayout";

import {
  getDemands,
  getResources,
  getVehicles,
  getAllocations,
} from "../services/api";

function Dashboard() {
  const navigate = useNavigate();

  const [demands, setDemands] = useState([]);
  const [resources, setResources] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [allocations, setAllocations] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      setLoading(true);
      setError("");

      const [
        demandsResponse,
        resourcesResponse,
        vehiclesResponse,
        allocationsResponse,
      ] = await Promise.all([
        getDemands(),
        getResources(),
        getVehicles(),
        getAllocations(),
      ]);

      setDemands(demandsResponse.data);
      setResources(resourcesResponse.data);
      setVehicles(vehiclesResponse.data);
      setAllocations(allocationsResponse.data);
    } catch (err) {
      console.error(err);
      setError(
        "Unable to load dashboard data. Make sure the backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  const availableResources = resources.filter(
    (resource) => resource.status === "Available"
  );

  const availableVehicles = vehicles.filter(
    (vehicle) => vehicle.status === "Available"
  );

  const pendingDemands = demands.filter(
    (demand) => demand.status === "Pending"
  );

  if (loading) {
    return (
      <AdminLayout>
        <div className="dashboard-page">
          <div className="loading">
            Loading MADATYA dashboard...
          </div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="dashboard-page">

        <header className="dashboard-header">
          <div>
            <p className="dashboard-label">
              MADATYA CONTROL CENTER
            </p>

            <h1>Responder Dashboard</h1>

            <p className="dashboard-subtitle">
              Monitor demands, resources, vehicles and relief allocations.
            </p>
          </div>

          <button
            className="refresh-btn"
            onClick={loadDashboard}
          >
            ↻ Refresh
          </button>
        </header>

        {error && (
          <div className="error-box">
            {error}
          </div>
        )}

        {/* SUMMARY CARDS */}

        <section className="stats-grid">

          <div className="stat-card">
            <div className="stat-icon demand-icon">
              D
            </div>

            <div>
              <p>Total Demands</p>
              <h2>{demands.length}</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon resource-icon">
              R
            </div>

            <div>
              <p>Available Resources</p>
              <h2>{availableResources.length}</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon vehicle-icon">
              V
            </div>

            <div>
              <p>Available Vehicles</p>
              <h2>{availableVehicles.length}</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon allocation-icon">
              A
            </div>

            <div>
              <p>Active Allocations</p>
              <h2>{allocations.length}</h2>
            </div>
          </div>

        </section>

        {/* DEMANDS */}

        <section className="dashboard-section">

          <div className="section-header">

            <div>
              <h2>Recent Demands</h2>

              <p>
                {pendingDemands.length} pending demand
                {pendingDemands.length !== 1 ? "s" : ""}
              </p>
            </div>

            <button
              className="view-btn"
              onClick={() => navigate("/demands")}
            >
              View All
            </button>

          </div>

          {demands.length === 0 ? (

            <div className="empty-state">
              No demands have been registered yet.
            </div>

          ) : (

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
                  </tr>
                </thead>

                <tbody>

                  {demands.slice(0, 8).map((demand) => (

                    <tr key={demand.id}>

                      <td>
                        #{demand.id}
                      </td>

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
                            demand.urgency
                              ?.toLowerCase()
                              .replace(" ", "-")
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
                            demand.status
                              ?.toLowerCase()
                              .replace(" ", "-")
                          }`}
                        >
                          {demand.status}
                        </span>
                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          )}

        </section>

        {/* QUICK ACTIONS */}

        <section className="quick-actions">

          <h2>Quick Actions</h2>

          <div className="action-grid">

            {/* MANUAL DEMAND */}

            <button
              className="action-card"
              onClick={() => navigate("/demands")}
            >
              <span>+</span>

              <div>
                <strong>Manual Demand</strong>
                <p>Create a relief demand</p>
              </div>
            </button>

            {/* AI DISASTER REPORT */}

            <button
              className="action-card"
              onClick={() => navigate("/ai-report")}
            >
              <span>AI</span>

              <div>
                <strong>AI Disaster Report</strong>
                <p>Convert a report into a demand</p>
              </div>
            </button>

            {/* REGISTER RESOURCE */}

            <button
              className="action-card"
              onClick={() => navigate("/resources")}
            >
              <span>+</span>

              <div>
                <strong>Register Resource</strong>
                <p>Add available relief resources</p>
              </div>
            </button>

            {/* REGISTER VEHICLE */}

            <button
              className="action-card"
              onClick={() => navigate("/vehicles")}
            >
              <span>+</span>

              <div>
                <strong>Register Vehicle</strong>
                <p>Add a response vehicle</p>
              </div>
            </button>

            {/* ALLOCATION CENTER */}

            <button
              className="action-card"
              onClick={() => navigate("/allocation")}
            >
              <span>A</span>

              <div>
                <strong>Allocation Center</strong>
                <p>Allocate pending demands</p>
              </div>
            </button>

          </div>

        </section>

      </div>
    </AdminLayout>
  );
}

export default Dashboard;