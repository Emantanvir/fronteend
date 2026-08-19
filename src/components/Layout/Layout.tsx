import { useState } from "react";
import {
  Link,
  Outlet,
  useLocation,
  useNavigate,
} from "react-router-dom";
import "./Layout.css";

function Layout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navigationItems = [
    {
      label: "Dashboard",
      path: "/dashboard",
    },
    {
      label: "Profile",
      path: "/profile",
    },
    {
      label: "Settings",
      path: "/settings",
    },
  ];

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  const handleLogout = () => {
    closeSidebar();
    navigate("/login");
  };

  return (
    <div className="app-layout">
      <header className="navbar">
        <div className="navbar-left">
          <button
            type="button"
            className="menu-button"
            onClick={() =>
              setIsSidebarOpen((current) => !current)
            }
            aria-label="Toggle navigation menu"
            aria-expanded={isSidebarOpen}
          >
            ☰
          </button>

          <Link to="/dashboard" className="navbar-logo">
            Baab ProAI
          </Link>
        </div>

        <Link to="/profile" className="navbar-profile">
          Profile
        </Link>
      </header>

      <div className="layout-body">
        {isSidebarOpen && (
          <button
            type="button"
            className="sidebar-overlay"
            onClick={closeSidebar}
            aria-label="Close navigation menu"
          />
        )}

        <aside
          className={`sidebar ${
            isSidebarOpen ? "sidebar-open" : ""
          }`}
        >
          <nav className="sidebar-nav">
            <p className="sidebar-title">Navigation</p>

            {navigationItems.map((item) => {
              const isActive =
                location.pathname === item.path;

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`sidebar-link ${
                    isActive ? "sidebar-link-active" : ""
                  }`}
                  onClick={closeSidebar}
                >
                  {item.label}
                </Link>
              );
            })}

            <button
              type="button"
              className="sidebar-link sidebar-logout-link"
              onClick={handleLogout}
            >
              Logout
            </button>
          </nav>
        </aside>

        <main className="main-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default Layout;