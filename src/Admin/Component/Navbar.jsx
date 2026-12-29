
import { FaBars, FaGlobe, FaSearch, FaBell } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

import Admin from "../../assets/images/Admin2.png";
import "./../Styles/Navbar.css";

function Navbar({ setSidebarOpen }) {
  const navigate = useNavigate();

  return (
    <header className="admin-navbar">

      {/* LEFT SECTION */}
      <div className="navbar-left">

        <button
          type="button"
          className="menu-btn"
          onClick={() => setSidebarOpen(true)}
          aria-label="Open sidebar"
        >
          <FaBars />
        </button>

        <div className="navbar-heading">
          <h2>Admin Dashboard</h2>
          <p>Manage your platform</p>
        </div>

      </div>

      {/* RIGHT SECTION */}
      <div className="navbar-right">

        {/* SEARCH */}
        <div className="navbar-search">
          <FaSearch />

          <input
            type="search"
            placeholder="Search..."
            aria-label="Search dashboard"
          />
        </div>

        {/* WEBSITE */}
        <button
          type="button"
          className="website-btn"
          onClick={() => window.open("/", "_blank", "noopener,noreferrer")}
        >
          <FaGlobe />
          <span>Website</span>
        </button>

        {/* NOTIFICATIONS */}
        <button
          type="button"
          className="navbar-notification"
          aria-label="Notifications"
          onClick={() => navigate("/admin/messages")}
        >
          <FaBell />
          <span className="notification-dot"></span>
        </button>

        {/* ADMIN PROFILE */}
        <div className="navbar-profile">
          <img
            src={Admin}
            alt="Admin profile"
          />

          <div className="navbar-profile-info">
            <strong>Administrator</strong>
            <span>Admin</span>
          </div>
        </div>

      </div>

    </header>
  );
}

export default Navbar;
