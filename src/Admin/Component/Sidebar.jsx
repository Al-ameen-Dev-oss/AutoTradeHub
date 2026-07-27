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

function Sidebar({ sidebarOpen, setSidebarOpen }) {

  return (
    <>

      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`admin-sidebar ${
          sidebarOpen ? "open" : ""
        }`}
      >

        <div className="sidebar-logo">

          <img
            src={img2}
            alt="AutoHub"
          />

          <button
            className="close-sidebar"
            onClick={() => setSidebarOpen(false)}
          >
            <FaTimes />
          </button>

        </div>

        <nav>

          <NavLink
            to="/admin"
            end
            className="admin-link"
            onClick={() => setSidebarOpen(false)}
          >
            <FaTachometerAlt />
            Dashboard
          </NavLink>

          <NavLink
            to="/admin/cars"
            className="admin-link"
            onClick={() => setSidebarOpen(false)}
          >
            <FaCar />
            Cars
          </NavLink>

          <NavLink
            to="/admin/users"
            className="admin-link"
            onClick={() => setSidebarOpen(false)}
          >
            <FaUsers />
            Users
          </NavLink>

          <NavLink
            to="/admin/bookings"
            className="admin-link"
            onClick={() => setSidebarOpen(false)}
          >
            <FaClipboardList />
            Bookings
          </NavLink>

          <NavLink
            to="/admin/messages"
            className="admin-link"
            onClick={() => setSidebarOpen(false)}
          >
            <FaEnvelope />
            Messages
          </NavLink>

          <NavLink
            to="/admin/settings"
            className="admin-link"
            onClick={() => setSidebarOpen(false)}
          >
            <FaCog />
            Settings
          </NavLink>

        </nav>

        <button className="logout-admin">

          <FaSignOutAlt />

          Logout

        </button>

      </aside>

    </>
  );

}

export default Sidebar;