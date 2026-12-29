
import { useContext, useState } from "react";
import { FaEye, FaEyeSlash, FaUser, FaEnvelope, FaLock, FaArrowRight } from "react-icons/fa";
import { Link, Navigate } from "react-router-dom";

import "../Styles/Login.css";
import { AuthContext } from "../Context/AuthContext";

function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const {
    loading,
    signupForm,
    setSignupForm,
    createAccount,
  } = useContext(AuthContext);

  const handleChange = (e) => {
    setErrorMessage("");

    setSignupForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    try {
      await createAccount(e);
    } catch (error) {
      setErrorMessage(
        error?.message || "Unable to create your account. Please try again."
      );
    }
  };

  const storedUser = localStorage.getItem("currentuser");

  let currentUser = null;

  try {
    currentUser = storedUser ? JSON.parse(storedUser) : null;
  } catch {
    localStorage.removeItem("currentuser");
  }

  if (currentUser) {
    return <Navigate to="/" replace />;
  }

  return (
    <main className="auth-page">
      <section className="auth-card">

        {/* BRAND */}
        <div className="auth-brand">
          <span className="auth-brand-icon">A</span>
          <span>AutoTradeHub</span>
        </div>

        {/* HEADER */}
        <div className="auth-heading">
          <span className="auth-eyebrow">GET STARTED</span>

          <h1>Create your account</h1>

          <p>
            Join AutoTradeHub and enjoy a smarter automotive experience.
          </p>
        </div>

        {/* FORM */}
        <form className="auth-form" onSubmit={handleSubmit}>

          {errorMessage && (
            <div className="auth-error" role="alert">
              {errorMessage}
            </div>
          )}

          {/* USERNAME */}
          <div className="auth-field">
            <label htmlFor="username">Username</label>

            <div className="auth-input-wrapper">
              <FaUser className="auth-input-icon" />

              <input
                id="username"
                type="text"
                name="username"
                value={signupForm.username}
                onChange={handleChange}
                placeholder="Enter your username"
                autoComplete="username"
                required
              />
            </div>
          </div>

          {/* EMAIL */}
          <div className="auth-field">
            <label htmlFor="signup-email">Email address</label>

            <div className="auth-input-wrapper">
              <FaEnvelope className="auth-input-icon" />

              <input
                id="signup-email"
                type="email"
                name="email"
                value={signupForm.email}
                onChange={handleChange}
                placeholder="Enter your email address"
                autoComplete="email"
                required
              />
            </div>
          </div>

          {/* PASSWORD */}
          <div className="auth-field">
            <label htmlFor="signup-password">Password</label>

            <div className="auth-input-wrapper">
              <FaLock className="auth-input-icon" />

              <input
                id="signup-password"
                type={showPassword ? "text" : "password"}
                name="password"
                value={signupForm.password}
                onChange={handleChange}
                placeholder="Create a password"
                autoComplete="new-password"
                required
              />

              <button
                type="button"
                className="auth-password-toggle"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          {/* SUBMIT */}
          <button
            type="submit"
            className="auth-submit"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="auth-spinner" />
                Creating account...
              </>
            ) : (
              <>
                Create Account
                <FaArrowRight />
              </>
            )}
          </button>

        </form>

        {/* FOOTER */}
        <div className="auth-footer">
          <p>
            Already have an account?{" "}
            <Link to="/login">Sign in</Link>
          </p>
        </div>

        <div className="auth-bottom-text">
          Create your AutoTradeHub account securely.
        </div>

      </section>
    </main>
  );
}

export default Signup;
