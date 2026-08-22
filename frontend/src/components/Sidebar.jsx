import { useNavigate, useLocation } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: "⌂",
    },
    {
      name: "Demands",
      path: "/demands",
      icon: "!",
    },
    {
      name: "AI Report",
      path: "/ai-report",
      icon: "AI",
    },
    {
      name: "Resources",
      path: "/resources",
      icon: "R",
    },
    {
      name: "Vehicles",
      path: "/vehicles",
      icon: "V",
    },
    {
      name: "Allocation",
      path: "/allocation",
      icon: "A",
    },
    {
      name: "Relief Map",
      path: "/map",
      icon: "M",
    },
  ];

  return (
    <aside className="sidebar">

      <div className="sidebar-logo">

        <div className="sidebar-brand">
          MADATYA
        </div>

        <div className="sidebar-subtitle">
          Disaster Relief Platform
        </div>

      </div>

      <nav className="sidebar-nav">

        {menuItems.map((item) => {

          const active =
            location.pathname === item.path;

          return (
            <button
              key={item.path}
              className={`sidebar-item ${
                active ? "active" : ""
              }`}
              onClick={() => navigate(item.path)}
            >

              <span className="sidebar-icon">
                {item.icon}
              </span>

              <span>
                {item.name}
              </span>

            </button>
          );
        })}

      </nav>

      <div className="sidebar-bottom">

        <button
          className="sidebar-home"
          onClick={() => navigate("/")}
        >
          ← Back to Home
        </button>

      </div>

    </aside>
  );
}

export default Sidebar;