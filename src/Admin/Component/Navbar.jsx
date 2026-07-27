import { FaBars, FaGlobe } from "react-icons/fa";;
import "./../Styles/Navbar.css";
import Admin from "../../assets/images/Admin2.png";

function Navbar({ setSidebarOpen }) {
  return (
    <header className="admin-navbar">

      <div className="navbar-left">

        <button
          className="menu-btn"
          onClick={() => setSidebarOpen(true)}
        >
          <FaBars />
        </button>

        <h2>Admin Dashboard</h2>

      </div>

      <div className="navbar-right">

        <input
          type="text"
          placeholder="Search..."
        />

        <button
          className="website-btn"
          onClick={() => window.open("/", "_blank")}
        >
          <FaGlobe />
          <span>Website</span>
        </button>

        <img
          src={Admin}
          alt="Admin"
        />

      </div>

    </header>
  );
}

export default Navbar;