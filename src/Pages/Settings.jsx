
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
  FaCamera,
  FaShieldAlt,
  FaMoon,
  FaSun,
  FaTimes,
} from "react-icons/fa";

import "../Styles/Settings.css";

import { UserContext } from "../Context/UserContext";
import { AuthContext } from "../Context/AuthContext";
import { ThemeContext } from "../Context/ThemeContext";
import PopUp from "../Layout/PopUp";
import { supabase } from "../Services/supabase";

function Settings() {
  const { currentUser, setCurrentUser } = useContext(UserContext);

  const {
    askLogout,
    setAskLogout,
    logout,
    ChangePassword,
    loading,
  } = useContext(AuthContext);

  const { theme, setTheme } = useContext(ThemeContext);

  const [askPassword, setAskPassword] = useState(false);
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [successPopup, setSuccessPopup] = useState(false);
  const [errorPopup, setErrorPopup] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [passwordData, setPasswordData] = useState({
    password: "",
    confirmPassword: "",
  });

  const [uploading, setUploading] = useState(false);

  // ==========================
  // CLOSE PASSWORD FORM
  // ==========================

  const closePasswordForm = () => {
    if (loading) return;

    setShowPasswordForm(false);

    setPasswordData({
      password: "",
      confirmPassword: "",
    });

    setShowPassword(false);
    setShowConfirmPassword(false);
  };

  // ==========================
  // PROFILE PHOTO UPLOAD
  // ==========================

  const handleAvatarUpload = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!currentUser?.id) {
      alert("Please log in again before changing your profile photo.");
      return;
    }

    try {
      setUploading(true);

      const extension = file.name.split(".").pop();
      const fileName = `${currentUser.id}-${Date.now()}.${extension}`;

      const { error: uploadError } = await supabase.storage
        .from("avatars")
        .upload(fileName, file);

      if (uploadError) throw uploadError;

      const { data } = supabase.storage
        .from("avatars")
        .getPublicUrl(fileName);

      const avatar = data.publicUrl;

      const { error } = await supabase
        .from("Users")
        .update({ avatar })
        .eq("id", currentUser.id);

      if (error) throw error;

      const updatedUser = {
        ...currentUser,
        avatar,
      };

      setCurrentUser(updatedUser);

      localStorage.setItem(
        "currentuser",
        JSON.stringify(updatedUser)
      );
    } catch (error) {
      console.error("Profile photo upload error:", error);
      alert(error.message || "Unable to upload your profile photo.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  // ==========================
  // CHANGE PASSWORD
  // ==========================

  const handlePasswordChange = async () => {
    if (loading) return;

    const newPassword = passwordData.password;
    const confirmPassword = passwordData.confirmPassword;

    if (!newPassword.trim()) {
      setErrorMessage("Please enter your new password.");
      setErrorPopup(true);
      return;
    }

    if (newPassword.length < 6) {
      setErrorMessage("Your password must contain at least 6 characters.");
      setErrorPopup(true);
      return;
    }

    if (!confirmPassword) {
      setErrorMessage("Please confirm your new password.");
      setErrorPopup(true);
      return;
    }

    if (newPassword !== confirmPassword) {
      setErrorMessage("Your passwords do not match. Please try again.");
      setErrorPopup(true);
      return;
    }

    try {
      await ChangePassword(newPassword);

      setShowPasswordForm(false);

      setPasswordData({
        password: "",
        confirmPassword: "",
      });

      setShowPassword(false);
      setShowConfirmPassword(false);

      setSuccessPopup(true);
    } catch (error) {
      setErrorMessage(
        error.message || "Unable to update your password. Please try again."
      );

      setErrorPopup(true);
    }
  };

  const username = currentUser?.username || "User";
  const initial = username.charAt(0).toUpperCase();

  return (
    <>
      <section className="settings-page">

        {/* HEADER */}

        <div className="settings-header">
          <div>
            <span className="settings-eyebrow">
              ACCOUNT PREFERENCES
            </span>

            <h1>
              Settings <span>& Preferences</span>
            </h1>

            <p>
              Manage your profile, account security and application
              preferences from one place.
            </p>
          </div>

          <div className="settings-header-icon">
            <FaShieldAlt />
          </div>
        </div>

        {/* PROFILE */}

        <div className="settings-card">
          <div className="card-title">
            <div className="settings-card-icon">
              <FaUserCircle />
            </div>

            <div>
              <h2>Profile Information</h2>
              <p>Your personal account details</p>
            </div>
          </div>

          <div className="profile-wrapper">
            <div className="profile-avatar-container">
              <div className="profile-avatar">
                {currentUser?.avatar ? (
                  <img src={currentUser.avatar} alt="Profile" />
                ) : (
                  initial
                )}
              </div>

              <input
                id="avatar-upload"
                type="file"
                accept="image/*"
                hidden
                onChange={handleAvatarUpload}
              />

              <label
                htmlFor="avatar-upload"
                className="camera-btn"
                title="Change profile photo"
              >
                <FaCamera />
              </label>
            </div>

            <div className="profile-details">
              <h2>{username}</h2>
              <p>{currentUser?.email || "No email available"}</p>

              {uploading && (
                <small className="uploading-text">
                  Uploading profile photo...
                </small>
              )}

              <span className="profile-member">
                <FaShieldAlt /> AutoTradeHub Member
              </span>
            </div>

            <div className="profile-upload-action">
              <label htmlFor="avatar-upload" className="primary-btn">
                <FaCamera />
                Change Photo
              </label>
            </div>
          </div>
        </div>

        {/* ACCOUNT SECURITY */}

        <div className="settings-card">
          <div className="card-title">
            <div className="settings-card-icon">
              <FaLock />
            </div>

            <div>
              <h2>Account Security</h2>
              <p>Manage your password and account access</p>
            </div>
          </div>

          <button
            type="button"
            className="settings-row"
            onClick={() => setAskPassword(true)}
          >
            <div className="settings-row-content">
              <span className="settings-row-icon">
                <FaLock />
              </span>

              <div>
                <strong>Change Password</strong>
                <small>Update your account password</small>
              </div>
            </div>

            <FaChevronRight className="settings-chevron" />
          </button>

          <div className="settings-row settings-row-static delete">
            <div className="settings-row-content">
              <span className="settings-row-icon">
                <FaShieldAlt />
              </span>

              <div>
                <strong>Delete Account</strong>
                <small>
                  Contact support for account deletion assistance
                </small>
              </div>
            </div>

            <FaChevronRight className="settings-chevron" />
          </div>
        </div>

        {/* NOTIFICATIONS */}

        <div className="settings-card">
          <div className="card-title">
            <div className="settings-card-icon">
              <FaBell />
            </div>

            <div>
              <h2>Notifications</h2>
              <p>Choose the notifications you want to receive</p>
            </div>
          </div>

          <div className="settings-row settings-row-static">
            <div className="settings-row-content">
              <div>
                <strong>Email Notifications</strong>
                <small>Receive updates through your email</small>
              </div>
            </div>

            <input type="checkbox" defaultChecked />
          </div>

          <div className="settings-row settings-row-static">
            <div className="settings-row-content">
              <div>
                <strong>Booking Updates</strong>
                <small>Receive updates about your reservations</small>
              </div>
            </div>

            <input type="checkbox" defaultChecked />
          </div>

          <div className="settings-row settings-row-static">
            <div className="settings-row-content">
              <div>
                <strong>Promotional Offers</strong>
                <small>Receive news about special offers</small>
              </div>
            </div>

            <input type="checkbox" />
          </div>
        </div>

        {/* APPEARANCE */}

        <div className="settings-card">
          <div className="card-title">
            <div className="settings-card-icon">
              <FaPalette />
            </div>

            <div>
              <h2>Appearance</h2>
              <p>Personalize your application experience</p>
            </div>
          </div>

          <div className="theme-section">
            <div className="theme-description">
              <div className="theme-title">
                {theme === "dark" ? <FaMoon /> : <FaSun />}
                <h3>Dark Mode</h3>
              </div>

              <p>Switch between light and dark appearance.</p>

              <strong>
                Current Theme: {theme === "dark" ? "Dark" : "Light"}
              </strong>
            </div>

            <button
              type="button"
              aria-label="Toggle dark mode"
              aria-pressed={theme === "dark"}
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

        {/* ABOUT */}

        <div className="settings-card">
          <div className="card-title">
            <div className="settings-card-icon">
              <FaInfoCircle />
            </div>

            <div>
              <h2>About AutoTradeHub</h2>
              <p>Information about the platform</p>
            </div>
          </div>

          <div className="about-links">
            <div className="about-version">
              <span>Application Version</span>
              <strong>1.0.0</strong>
            </div>

            <div className="settings-row settings-row-static">
              <span>Privacy Policy</span>
              <FaChevronRight />
            </div>

            <div className="settings-row settings-row-static">
              <span>Terms & Conditions</span>
              <FaChevronRight />
            </div>

            <div className="settings-row settings-row-static">
              <span>Help Center</span>
              <FaChevronRight />
            </div>
          </div>
        </div>

        {/* LOGOUT */}

        <button
          type="button"
          className="logout-btn"
          onClick={() => setAskLogout(true)}
        >
          <FaSignOutAlt />
          Logout From Account
        </button>

      </section>

      {/* PASSWORD FORM MODAL */}

      {showPasswordForm && (
        <div
          className="password-modal-overlay"
          onMouseDown={(event) => {
            if (
              event.target === event.currentTarget &&
              !loading
            ) {
              closePasswordForm();
            }
          }}
        >
          <div
            className="password-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="password-modal-title"
          >
            <div className="password-modal-header">
              <div className="password-modal-icon">
                <FaLock />
              </div>

              <button
                type="button"
                className="password-modal-close"
                onClick={closePasswordForm}
                disabled={loading}
                aria-label="Close password form"
              >
                <FaTimes />
              </button>
            </div>

            <span className="password-modal-eyebrow">
              ACCOUNT SECURITY
            </span>

            <h2 id="password-modal-title">
              Create a New Password
            </h2>

            <p className="password-modal-description">
              Enter a new password for your AutoTradeHub account.
              Make sure it is at least 6 characters long.
            </p>

            <label className="password-field-label">
              New Password
            </label>

            <div className="password-input">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your new password"
                autoComplete="new-password"
                value={passwordData.password}
                onChange={(e) =>
                  setPasswordData((previous) => ({
                    ...previous,
                    password: e.target.value,
                  }))
                }
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword((previous) => !previous)
                }
                aria-label={
                  showPassword ? "Hide password" : "Show password"
                }
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>

            <label className="password-field-label">
              Confirm New Password
            </label>

            <div className="password-input">
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm your new password"
                autoComplete="new-password"
                value={passwordData.confirmPassword}
                onChange={(e) =>
                  setPasswordData((previous) => ({
                    ...previous,
                    confirmPassword: e.target.value,
                  }))
                }
              />

              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword((previous) => !previous)
                }
                aria-label={
                  showConfirmPassword
                    ? "Hide confirm password"
                    : "Show confirm password"
                }
              >
                {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>

            <div className="password-security-note">
              <FaShieldAlt />
              <span>
                Use a password that you do not use on other websites.
              </span>
            </div>

            <button
              type="button"
              className="save-password-btn"
              onClick={handlePasswordChange}
              disabled={loading}
            >
              {loading ? "Updating Password..." : "Save New Password"}
            </button>

            <button
              type="button"
              className="password-modal-cancel"
              onClick={closePasswordForm}
              disabled={loading}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* LOGOUT POPUP */}

      <PopUp
        open={askLogout}
        title="Logout"
        message="Are you sure you want to logout from your account?"
        confirmText="Logout"
        cancelText="Cancel"
        onClose={() => setAskLogout(false)}
        onConfirm={logout}
      />

      {/* CHANGE PASSWORD CONFIRMATION */}

      <PopUp
        open={askPassword}
        title="Change Password"
        message="Are you sure you want to change your account password?"
        confirmText="Yes, Continue"
        cancelText="Cancel"
        type="warning"
        onClose={() => setAskPassword(false)}
        onConfirm={() => {
          setAskPassword(false);

          setPasswordData({
            password: "",
            confirmPassword: "",
          });

          setShowPassword(false);
          setShowConfirmPassword(false);

          // Correctly open the password form modal
          setShowPasswordForm(true);
        }}
      />

      {/* PASSWORD SUCCESS POPUP */}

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

      {/* PASSWORD ERROR POPUP */}

      <PopUp
        open={errorPopup}
        title="Password Update"
        message={errorMessage}
        confirmText="OK"
        hideCancel
        type="danger"
        onClose={() => setErrorPopup(false)}
        onConfirm={() => setErrorPopup(false)}
      />
    </>
  );
}

export default Settings;
