import { useContext, useState } from "react";
import {
  FaUserCircle,
  FaLock,
  FaBell,
  FaPalette,
  FaInfoCircle,
  FaSignOutAlt,
  FaChevronRight,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

import "../Styles/Settings.css";

import { UserContext } from "../Context/UserContext";
import { AuthContext } from "../Context/AuthContext";
import { ThemeContext } from "../Context/ThemeContext";
import PopUp from "../Layout/PopUp";

function Settings() {
  const { currentUser } = useContext(UserContext);

  const {
    askLogout,
    setAskLogout,
    logout,
    ChangePassword,
    loading,
  } = useContext(AuthContext);

  const { theme, setTheme } = useContext(ThemeContext);

  // ========================
  // Password States
  // ========================

  const [askPassword, setAskPassword] = useState(false);

  const [showPasswordForm, setShowPasswordForm] =
    useState(false);

  const [successPopup, setSuccessPopup] =
    useState(false);

  const [showPassword, setShowPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [passwordData, setPasswordData] = useState({
    password: "",
    confirmPassword: "",
  });

  // ========================
  // Change Password
  // ========================

  const handlePasswordChange = async () => {
    if (!passwordData.password.trim()) {
      alert("Please enter a new password.");
      return;
    }

    if (passwordData.password.length < 6) {
      alert("Password must contain at least 6 characters.");
      return;
    }

    if (
      passwordData.password !==
      passwordData.confirmPassword
    ) {
      alert("Passwords do not match.");
      return;
    }

    try {
      await ChangePassword(passwordData.password);

      setSuccessPopup(true);

      setShowPasswordForm(false);

      setPasswordData({
        password: "",
        confirmPassword: "",
      });

    } catch (error) {
      alert(error.message);
    }
  };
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

      {/* ================= PROFILE ================= */}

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

      {/* ================= ACCOUNT ================= */}

      <div className="settings-card">

        <div className="card-title">
          <FaLock />
          <span>Account</span>
        </div>

        <button
          className="settings-row"
          onClick={() => setAskPassword(true)}
        >
          <span>Change Password</span>
          <FaChevronRight />
        </button>

        <button className="settings-row delete">
          <span>Delete Account</span>
          <FaChevronRight />
        </button>

        {/* PASSWORD FORM */}

        {showPasswordForm && (

          <div className="password-box">

            <h3>Change Password</h3>

            <div className="password-input">

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter new password"
                value={passwordData.password}
                onChange={(e) =>
                  setPasswordData({
                    ...passwordData,
                    password: e.target.value,
                  })
                }
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
              >
                {showPassword ? (
                  <FaEyeSlash />
                ) : (
                  <FaEye />
                )}
              </button>

            </div>

            <div className="password-input">

              <input
                type={
                  showConfirmPassword
                    ? "text"
                    : "password"
                }
                placeholder="Confirm password"
                value={passwordData.confirmPassword}
                onChange={(e) =>
                  setPasswordData({
                    ...passwordData,
                    confirmPassword: e.target.value,
                  })
                }
              />

              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword(
                    !showConfirmPassword
                  )
                }
              >
                {showConfirmPassword ? (
                  <FaEyeSlash />
                ) : (
                  <FaEye />
                )}
              </button>

            </div>

            <button
              className="save-password-btn"
              onClick={handlePasswordChange}
              disabled={loading}
            >
              {loading
                ? "Updating..."
                : "Save Password"}
            </button>

          </div>

        )}

      </div>

      {/* ================= NOTIFICATIONS ================= */}

      <div className="settings-card">

        <div className="card-title">
          <FaBell />
          <span>Notifications</span>
        </div>

        <div className="settings-row">
          <span>Email Notifications</span>
          <input
            type="checkbox"
            defaultChecked
          />
        </div>

        <div className="settings-row">
          <span>Booking Updates</span>
          <input
            type="checkbox"
            defaultChecked
          />
        </div>

        <div className="settings-row">
          <span>Promotional Offers</span>
          <input type="checkbox" />
        </div>

      </div>

      {/* ================= APPEARANCE ================= */}

      <div className="settings-card">

        <div className="card-title">
          <FaPalette />
          <span>Appearance</span>
        </div>

        <div className="theme-section">

          <div>

            <h3>Dark Mode</h3>

            <p>
              Switch between Light and Dark
              theme.
            </p>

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
              setTheme(
                theme === "dark"
                  ? "light"
                  : "dark"
              )
            }
            className={`theme-toggle ${
              theme === "dark"
                ? "active"
                : ""
            }`}
          >
            <span></span>
          </button>

        </div>

      </div>
            {/* ================= ABOUT ================= */}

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

      {/* ================= LOGOUT ================= */}

      <button
        className="logout-btn"
        onClick={() => setAskLogout(true)}
      >
        <FaSignOutAlt />

        Logout

      </button>

    </div>

    {/* ================= LOGOUT POPUP ================= */}

    <PopUp
      open={askLogout}
      title="Logout"
      message="Are you sure you want to logout from your account?"
      confirmText="Logout"
      cancelText="Cancel"
      onClose={() => setAskLogout(false)}
      onConfirm={logout}
    />

    {/* ================= CHANGE PASSWORD POPUP ================= */}

    <PopUp
      open={askPassword}
      title="Change Password"
      message="Do you want to change your password?"
      confirmText="Yes"
      cancelText="No"
      type="warning"
      onClose={() => setAskPassword(false)}
      onConfirm={() => {
        setAskPassword(false);
        setShowPasswordForm(true);
      }}
    />

    {/* ================= SUCCESS POPUP ================= */}

    <PopUp
      open={successPopup}
      title="Password Updated"
      message="Your password has been changed successfully."
      confirmText="OK"
      hideCancel
      type="success"
      onClose={() => setSuccessPopup(false)}
      onConfirm={() => setSuccessPopup(false)}
    />

  </>
);

}

export default Settings;