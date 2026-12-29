
import { useContext, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import {
  FaEye,
  FaEyeSlash,
  FaEnvelope,
  FaLock,
  FaArrowRight,
} from "react-icons/fa";

import { AuthContext } from "../Context/AuthContext";
import "../Styles/Login.css";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const {
    Login,
    loading,
    loginForm,
    setLoginForm,
  } = useContext(AuthContext);

  const handleChange = (e) => {
    setErrorMessage("");

    setLoginForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    try {
      await Login(e);
    } catch (error) {
      setErrorMessage(
        error?.message || "Unable to sign in. Please check your details and try again."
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

        <div className="auth-header">
          <div className="auth-brand">
            <span className="auth-brand-icon">A</span>
            <span>AutoTradeHub</span>
          </div>

          <div className="auth-heading">
            <span className="auth-eyebrow">WELCOME BACK</span>

            <h1>Sign in to your account</h1>

            <p>
              Access your dashboard and manage your automotive experience.
            </p>
          </div>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>

          {errorMessage && (
            <div className="auth-error" role="alert">
              {errorMessage}
            </div>
          )}

          <div className="auth-field">
            <label htmlFor="email">Email address</label>

            <div className="auth-input-wrapper">
              <FaEnvelope className="auth-input-icon" />

              <input
                id="email"
                type="email"
                name="email"
                value={loginForm.email}
                onChange={handleChange}
                placeholder="Enter your email address"
                autoComplete="email"
                required
              />
            </div>
          </div>

          <div className="auth-field">
            <label htmlFor="password">Password</label>

            <div className="auth-input-wrapper">
              <FaLock className="auth-input-icon" />

              <input
                id="password"
                type={showPassword ? "text" : "password"}
                name="password"
                value={loginForm.password}
                onChange={handleChange}
                placeholder="Enter your password"
                autoComplete="current-password"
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

          <div className="auth-options">
            <label className="auth-remember">
              <input type="checkbox" />
              <span>Remember me</span>
            </label>

            <Link to="/forgot-password" className="auth-forgot">
              Forgot password?
            </Link>
          </div>

          <button
            type="submit"
            className="auth-submit"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="auth-spinner" />
                Signing in...
              </>
            ) : (
              <>
                Sign In
                <FaArrowRight />
              </>
            )}
          </button>

        </form>

        <div className="auth-footer">
          <p>
            Don't have an account?
            <Link to="/signup"> Create an account</Link>
          </p>
        </div>

        <div className="auth-bottom-text">
          Secure access to your AutoTradeHub account.
        </div>

      </section>
    </main>
  );
}

export default Login;
