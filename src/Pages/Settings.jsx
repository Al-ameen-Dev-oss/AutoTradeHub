import { useContext } from "react";
import {
  FaUserCircle,
  FaLock,
  FaBell,
  FaPalette,
  FaInfoCircle,
  FaSignOutAlt,
  FaChevronRight,
} from "react-icons/fa";

import "../Styles/Settings.css";

import { UserContext } from "../Context/UserContext";
import { AuthContext } from "../Context/AuthContext";
import { ThemeContext } from "../Context/ThemeContext";
import PopUp from "../Layout/PopUp";

function Settings() {
  const { currentUser } = useContext(UserContext);
  const { askLogout, setAskLogout, logout } = useContext(AuthContext);
  const { theme, setTheme } = useContext(ThemeContext);

  return (
    <>
      <div className="settings-page">

        {/* Header */}

        <div className="settings-header">

          <h1>Settings</h1>

          <p>
            Manage your account preferences and application settings.
          </p>

        </div>

        {/* Profile */}

        <div className="settings-card">

          <div className="card-title">
            <FaUserCircle />
            <span>Profile</span>
          </div>

          <div className="profile-wrapper">

            <div className="profile-avatar">
              {currentUser?.username?.charAt(0).toUpperCase()}
            </div>

            <div className="profile-details">

              <h2>{currentUser?.username}</h2>

              <p>{currentUser?.email}</p>

            </div>

            <button className="primary-btn">
              Edit Profile
            </button>

          </div>

        </div>

        {/* Account */}

        <div className="settings-card">

          <div className="card-title">
            <FaLock />
            <span>Account</span>
          </div>

          <button className="settings-row">

            <span>Change Password</span>

            <FaChevronRight />

          </button>

          <button className="settings-row delete">

            <span>Delete Account</span>

            <FaChevronRight />

          </button>

        </div>

        {/* Notifications */}

        <div className="settings-card">

          <div className="card-title">
            <FaBell />
            <span>Notifications</span>
          </div>

          <div className="settings-row">

            <span>Email Notifications</span>

            <input type="checkbox" defaultChecked />

          </div>

          <div className="settings-row">

            <span>Booking Updates</span>

            <input type="checkbox" defaultChecked />

          </div>

          <div className="settings-row">

            <span>Promotional Offers</span>

            <input type="checkbox" />

          </div>

        </div>

        {/* Appearance */}

        <div className="settings-card">

          <div className="card-title">
            <FaPalette />
            <span>Appearance</span>
          </div>

          <div className="theme-section">

            <div>

              <h3>Dark Mode</h3>

              <p>Switch between Light and Dark theme.</p>

              <strong>
                Current Theme :
                {" "}
                {theme === "dark"
                  ? "Dark 🌙"
                  : "Light ☀️"}
              </strong>

            </div>

            <button
              onClick={() =>
                setTheme(theme === "dark" ? "light" : "dark")
              }
              className={`theme-toggle ${
                theme === "dark" ? "active" : ""
              }`}
            >
              <span></span>
            </button>

          </div>

        </div>

        {/* About */}

        <div className="settings-card">

          <div className="card-title">
            <FaInfoCircle />
            <span>About</span>
          </div>

          <div className="about-links">

            <p>Version 1.0.0</p>

            <button>
              Privacy Policy
            </button>

            <button>
              Terms & Conditions
            </button>

            <button>
              Help Center
            </button>

          </div>

        </div>

        {/* Logout */}

        <button
          className="logout-btn"
          onClick={() => setAskLogout(true)}
        >
          <FaSignOutAlt />

          Logout
        </button>

      </div>

      <PopUp
        open={askLogout}
        title="Logout"
        message="Are you sure you want to logout from your account?"
        confirmText="Logout"
        cancelText="Cancel"
        onClose={() => setAskLogout(false)}
        onConfirm={logout}
      />
    </>
  );
}

export default Settings;