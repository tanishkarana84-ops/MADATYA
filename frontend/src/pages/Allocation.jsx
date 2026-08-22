import AdminLayout from "../components/AdminLayout";
import { useEffect, useState } from "react";

import {
  getDemands,
  allocateDemand,
  getAllocations,
} from "../services/api";

function Allocation() {
  const [demands, setDemands] = useState([]);
  const [allocations, setAllocations] = useState([]);

  const [loading, setLoading] = useState(true);
  const [allocatingId, setAllocatingId] = useState(null);

  const [message, setMessage] = useState("");
  const [selectedAllocation, setSelectedAllocation] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);

      const [
        demandsResponse,
        allocationsResponse,
      ] = await Promise.all([
        getDemands(),
        getAllocations(),
      ]);

      setDemands(demandsResponse.data);
      setAllocations(allocationsResponse.data);
    } catch (error) {
      console.error(error);

      setMessage(
        error.response?.data?.detail ||
          "Could not load allocation data."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleAllocate = async (demandId) => {
    try {
      setAllocatingId(demandId);
      setMessage("");
      setSelectedAllocation(null);

      const response = await allocateDemand(demandId);

      setSelectedAllocation(response.data);

      setMessage(
        `Demand #${demandId} allocated successfully.`
      );

      await loadData();
    } catch (error) {
      console.error(error);

      setMessage(
        error.response?.data?.detail ||
          "Allocation failed."
      );
    } finally {
      setAllocatingId(null);
    }
  };

  const pendingDemands = demands.filter(
    (demand) => demand.status === "Pending"
  );

  if (loading) {
    return (
      <AdminLayout>
        <div className="page-loading">
          Loading allocations...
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
            RESOURCE ALLOCATION
          </p>

          <h1>
            Allocation Center
          </h1>

          <p>
            Match pending demands with the best available
            resource and vehicle.
          </p>

        </header>


        {/* MESSAGE */}

        {message && (
          <div className="message-box">
            {message}
          </div>
        )}


        {/* PENDING DEMANDS */}

        <section className="demands-table-section">

          <div className="section-title">

            <h2>
              Pending Demands
            </h2>

            <p>
              {pendingDemands.length} demand
              {pendingDemands.length !== 1 ? "s" : ""} waiting
              for allocation
            </p>

          </div>


          {pendingDemands.length === 0 ? (

            <div className="empty-state">
              There are no pending demands.
            </div>

          ) : (

            <div className="table-container">

              <table>

                <thead>

                  <tr>
                    <th>ID</th>
                    <th>Resource</th>
                    <th>Quantity</th>
                    <th>Urgency</th>
                    <th>Priority</th>
                    <th>Action</th>
                  </tr>

                </thead>


                <tbody>

                  {pendingDemands.map((demand) => (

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

                        <button
                          className="allocate-btn"
                          disabled={
                            allocatingId === demand.id
                          }
                          onClick={() =>
                            handleAllocate(demand.id)
                          }
                        >
                          {allocatingId === demand.id
                            ? "Allocating..."
                            : "Allocate"}
                        </button>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          )}

        </section>


        {/* ALLOCATION RESULT */}

        {selectedAllocation && (

          <section className="allocation-result">

            <div className="section-title">

              <p className="dashboard-label">
                RECOMMENDATION
              </p>

              <h2>
                Allocation Successful
              </h2>

              <p>
                Backend recommendation for Demand #
                {selectedAllocation.demand_id}
              </p>

            </div>


            <div className="allocation-grid">

              <div>
                <span>
                  Resource
                </span>

                <strong>
                  #{selectedAllocation.resource_id}
                </strong>
              </div>


              <div>
                <span>
                  Vehicle
                </span>

                <strong>
                  #{selectedAllocation.vehicle_id}
                </strong>
              </div>


              <div>
                <span>
                  Allocated Quantity
                </span>

                <strong>
                  {selectedAllocation.allocated_quantity}
                </strong>
              </div>


              <div>
                <span>
                  Match Score
                </span>

                <strong>
                  {selectedAllocation.match_score}
                </strong>
              </div>


              <div>
                <span>
                  Distance
                </span>

                <strong>
                  {selectedAllocation.distance_km} km
                </strong>
              </div>


              <div>
                <span>
                  ETA
                </span>

                <strong>
                  {selectedAllocation.eta_minutes} min
                </strong>
              </div>

            </div>


            <div className="route-box">

              <span>
                Route
              </span>

              <p>
                {selectedAllocation.route}
              </p>

            </div>

          </section>

        )}


        {/* ALLOCATION HISTORY */}

        <section className="demands-table-section">

          <div className="section-title">

            <h2>
              Allocation History
            </h2>

            <p>
              Previous relief allocation recommendations
            </p>

          </div>


          {allocations.length === 0 ? (

            <div className="empty-state">
              No allocations have been recorded yet.
            </div>

          ) : (

            <div className="table-container">

              <table>

                <thead>

                  <tr>
                    <th>ID</th>
                    <th>Demand</th>
                    <th>Resource</th>
                    <th>Vehicle</th>
                    <th>Match Score</th>
                    <th>Distance</th>
                    <th>ETA</th>
                    <th>Status</th>
                  </tr>

                </thead>


                <tbody>

                  {allocations.map((allocation) => (

                    <tr key={allocation.id}>

                      <td>
                        #{allocation.id}
                      </td>

                      <td>
                        #{allocation.demand_id}
                      </td>

                      <td>
                        #{allocation.resource_id}
                      </td>

                      <td>
                        #{allocation.vehicle_id}
                      </td>

                      <td>

                        <strong>
                          {allocation.match_score}
                        </strong>

                      </td>

                      <td>
                        {allocation.distance_km} km
                      </td>

                      <td>
                        {allocation.eta_minutes} min
                      </td>

                      <td>

                        <span className="status-badge allocated">
                          {allocation.status}
                        </span>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          )}

        </section>

      </div>

    </AdminLayout>
  );
}

export default Allocation;