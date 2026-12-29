
import { NavLink } from "react-router-dom";
import img2 from "../../assets/images/Auto.png";

import {
  FaCar,
  FaUsers,
  FaClipboardList,
  FaEnvelope,
  FaCog,
  FaTachometerAlt,
  FaSignOutAlt,
  FaTimes,
} from "react-icons/fa";

import "../../Admin/Styles/Sidebar.css";

function Sidebar({ sidebarOpen, setSidebarOpen, onLogout }) {
  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  const handleLogout = () => {
    closeSidebar();

    if (onLogout) {
      onLogout();
    }
  };

  return (
    <>
      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={closeSidebar}
        />
      )}

      <aside
        className={`admin-sidebar ${sidebarOpen ? "open" : ""}`}
      >
        {/* LOGO */}
        <div className="sidebar-logo">
          <img src={img2} alt="AutoHub" />

          <button
            type="button"
            className="close-sidebar"
            onClick={closeSidebar}
            aria-label="Close sidebar"
          >
            <FaTimes />
          </button>
        </div>

        {/* NAVIGATION */}
        <nav className="sidebar-navigation">
          <p className="sidebar-section-title">MAIN MENU</p>

          <NavLink
            to="/admin"
            end
            className="admin-link"
            onClick={closeSidebar}
          >
            <FaTachometerAlt />
            <span>Dashboard</span>
          </NavLink>

          <NavLink
            to="/admin/cars"
            className="admin-link"
            onClick={closeSidebar}
          >
            <FaCar />
            <span>Cars</span>
          </NavLink>

          <NavLink
            to="/admin/users"
            className="admin-link"
            onClick={closeSidebar}
          >
            <FaUsers />
            <span>Users</span>
          </NavLink>

          <NavLink
            to="/admin/bookings"
            className="admin-link"
            onClick={closeSidebar}
          >
            <FaClipboardList />
            <span>Bookings</span>
          </NavLink>

          <NavLink
            to="/admin/messages"
            className="admin-link"
            onClick={closeSidebar}
          >
            <FaEnvelope />
            <span>Messages</span>
          </NavLink>

          <p className="sidebar-section-title sidebar-settings-title">
            PREFERENCES
          </p>

          <NavLink
            to="/admin/settings"
            className="admin-link"
            onClick={closeSidebar}
          >
            <FaCog />
            <span>Settings</span>
          </NavLink>
        </nav>

        {/* LOGOUT */}
        <div className="sidebar-bottom">
          <button
            type="button"
            className="logout-admin"
            onClick={handleLogout}
          >
            <FaSignOutAlt />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
