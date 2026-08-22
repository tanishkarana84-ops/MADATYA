import { useNavigate } from "react-router-dom";

function Landing() {
  const navigate = useNavigate();

  return (
    <div className="landing">

      {/* NAVBAR */}

      <nav className="navbar">

        <div className="logo">
          MADATYA
        </div>

        <div className="nav-subtitle">
          AI-Powered Disaster Relief Coordination
        </div>

      </nav>


      {/* HERO */}

      <main className="hero">

        <div className="hero-content">

          <p className="eyebrow">
            DISASTER RELIEF • COORDINATION • RESPONSE
          </p>


          <h1>
            Faster help.
            <br />
            <span>Smarter response.</span>
          </h1>


          <p className="hero-description">
            MADATYA transforms disaster reports into prioritized
            relief demands and helps responders coordinate
            resources and vehicles efficiently.
          </p>


          {/* BUTTONS */}

          <div className="hero-buttons">

            {/* ADMIN DASHBOARD */}

            <button
              className="primary-btn"
              onClick={() => navigate("/dashboard")}
            >
              Admin Dashboard →
            </button>


            {/* RELIEF MAP */}

            <button
              className="secondary-btn"
              onClick={() => navigate("/map")}
            >
              View Relief Map
            </button>

          </div>

        </div>


        {/* HERO CARD */}

        <div className="hero-card">

          <div className="status-dot"></div>

          <p>
            RELIEF NETWORK
          </p>

          <h2>
            Live Coordination
          </h2>


          <div className="mini-stats">

            <div>
              <strong>
                AI
              </strong>

              <span>
                Prioritization
              </span>
            </div>


            <div>
              <strong>
                GPS
              </strong>

              <span>
                Routing
              </span>
            </div>


            <div>
              <strong>
                24/7
              </strong>

              <span>
                Response
              </span>
            </div>

          </div>

        </div>

      </main>

    </div>
  );
}

export default Landing;