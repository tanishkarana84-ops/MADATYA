import AdminLayout from "../components/AdminLayout";
import { useEffect, useState } from "react";

import {
  getResources,
  createResource,
} from "../services/api";

const resourceTypes = [
  "Water",
  "Food",
  "Medicine",
  "Shelter",
  "Rescue Team",
  "Clothing",
];

function Resources() {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    provider_name: "",
    resource_type: "Water",
    quantity: "",
    unit: "Bottles",
    latitude: "",
    longitude: "",
  });

  useEffect(() => {
    loadResources();
  }, []);

  const loadResources = async () => {
    try {
      const response = await getResources();

      setResources(response.data);
    } catch (error) {
      console.error(error);

      setMessage("Could not load resources.");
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
      await createResource({
        ...form,
        quantity: Number(form.quantity),
        latitude: Number(form.latitude),
        longitude: Number(form.longitude),
      });

      setMessage("Resource registered successfully.");

      setForm({
        provider_name: "",
        resource_type: "Water",
        quantity: "",
        unit: "Bottles",
        latitude: "",
        longitude: "",
      });

      loadResources();
    } catch (error) {
      console.error(error);

      setMessage(
        error.response?.data?.detail ||
        "Failed to register resource."
      );
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="page-loading">
          Loading resources...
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
            RESOURCE REGISTRY
          </p>

          <h1>Resources</h1>

          <p>
            Register and monitor available relief resources.
          </p>

        </header>


        {/* MESSAGE */}

        {message && (
          <div className="message-box">
            {message}
          </div>
        )}


        {/* REGISTER RESOURCE */}

        <section className="form-section">

          <div className="section-title">

            <h2>Register Resource</h2>

            <p>
              Add resources available for disaster response.
            </p>

          </div>


          <form onSubmit={handleSubmit}>

            <div className="form-grid">


              {/* PROVIDER */}

              <div className="form-group">

                <label>
                  Provider Name
                </label>

                <input
                  type="text"
                  name="provider_name"
                  value={form.provider_name}
                  onChange={handleChange}
                  placeholder="e.g. Red Cross"
                  required
                />

              </div>


              {/* RESOURCE TYPE */}

              <div className="form-group">

                <label>
                  Resource Type
                </label>

                <select
                  name="resource_type"
                  value={form.resource_type}
                  onChange={handleChange}
                >

                  {resourceTypes.map((type) => (
                    <option key={type}>
                      {type}
                    </option>
                  ))}

                </select>

              </div>


              {/* QUANTITY */}

              <div className="form-group">

                <label>
                  Quantity
                </label>

                <input
                  type="number"
                  name="quantity"
                  value={form.quantity}
                  onChange={handleChange}
                  min="1"
                  required
                />

              </div>


              {/* UNIT */}

              <div className="form-group">

                <label>
                  Unit
                </label>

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
              Register Resource
            </button>

          </form>

        </section>


        {/* AVAILABLE INVENTORY */}

        <section className="demands-table-section">

          <div className="section-title">

            <h2>
              Available Inventory
            </h2>

            <p>
              {resources.length} resources registered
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
                    Resource
                  </th>

                  <th>
                    Quantity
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

                {resources.map((resource) => (

                  <tr key={resource.id}>

                    <td>
                      #{resource.id}
                    </td>


                    <td>

                      <strong>
                        {resource.provider_name}
                      </strong>

                    </td>


                    <td>
                      {resource.resource_type}
                    </td>


                    <td>
                      {resource.quantity} {resource.unit}
                    </td>


                    <td>

                      {resource.latitude?.toFixed(4)},{" "}

                      {resource.longitude?.toFixed(4)}

                    </td>


                    <td>

                      <span
                        className={`status-badge ${
                          resource.status?.toLowerCase()
                        }`}
                      >

                        {resource.status}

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

export default Resources;