import { useState } from "react";
import {
  Link,
  Outlet,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./Layout.css";

function Layout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  const { signOut } = useAuth();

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

  const handleLogout = async () => {
    try {
      await signOut();

      closeSidebar();

      navigate("/login", {
        replace: true,
      });
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <div className="app-layout">
      {/* Navbar */}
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

          <Link
            to="/dashboard"
            className="navbar-logo"
          >
            Baab ProAI
          </Link>
        </div>

        <Link
          to="/profile"
          className="navbar-profile"
        >
          Profile
        </Link>
      </header>

      {/* Layout Body */}
      <div className="layout-body">

        {/* Mobile Sidebar Overlay */}
        {isSidebarOpen && (
          <button
            type="button"
            className="sidebar-overlay"
            onClick={closeSidebar}
            aria-label="Close navigation menu"
          />
        )}

        {/* Sidebar */}
        <aside
          className={`sidebar ${
            isSidebarOpen
              ? "sidebar-open"
              : ""
          }`}
        >
          <nav className="sidebar-nav">

            <p className="sidebar-title">
              Navigation
            </p>

            {/* Navigation Links */}
            {navigationItems.map((item) => {
              const isActive =
                location.pathname === item.path;

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`sidebar-link ${
                    isActive
                      ? "sidebar-link-active"
                      : ""
                  }`}
                  onClick={closeSidebar}
                >
                  {item.label}
                </Link>
              );
            })}

            {/* Logout */}
            <button
              type="button"
              className="sidebar-link sidebar-logout-link"
              onClick={handleLogout}
            >
              Logout
            </button>

          </nav>
        </aside>

        {/* Page Content */}
        <main className="main-content">
          <Outlet />
        </main>

      </div>
    </div>
  );
}

export default Layout;