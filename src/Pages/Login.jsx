import { useContext, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import "../Styles/Login.css";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { AuthContext } from "../Context/AuthContext";
import PopUp from "../Layout/PopUp";

function Login() {
  const [showPassword, setShowPassword] = useState(false);

  const [popup, setPopup] = useState({
    open: false,
    title: "",
    message: "",
  });

  const inputStyle =
    "w-full rounded-lg border border-gray-300 p-3 text-sm md:text-base outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200";

  const {
    Login,
    loading,
    loginForm,
    setLoginForm,
  } = useContext(AuthContext);

  const handleChange = (e) => {
    setLoginForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await Login(e);
    } catch (error) {
      setPopup({
        open: true,
        title: "Login Failed",
        message: error.message,
      });
    }
  };

  const storedUser = localStorage.getItem("currentuser");

  let currentUser = null;

  try {
    currentUser = storedUser ? JSON.parse(storedUser) : null;
  } catch {
    localStorage.removeItem("currentuser");
    currentUser = null;
  }

  if (currentUser) {
    return <Navigate to="/" replace />;
  }

  return (
    <>
      <div className="div-class flex min-h-screen items-center justify-center px-4 py-8">

        <div className="w-[92%] sm:w-[450px] md:w-[500px] lg:w-[520px] rounded-2xl bg-white p-6 shadow-2xl md:p-8">

          <h1 className="mb-8 text-center text-2xl font-bold sm:text-3xl md:text-4xl">
            Login
          </h1>

          <form onSubmit={handleSubmit}>

            {/* Email */}

            <div className="mb-5">
              <label className="mb-2 block font-medium">
                Email
              </label>

              <input
                type="email"
                name="email"
                value={loginForm.email}
                onChange={handleChange}
                placeholder="example@gmail.com"
                className={inputStyle}
              />
            </div>

            {/* Password */}

            <div className="mb-6">
              <label className="mb-2 block font-medium">
                Password
              </label>

              <div className="flex items-center rounded-lg border border-gray-300 px-3">

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={loginForm.password}
                  onChange={handleChange}
                  placeholder="Password"
                  className="flex-1 py-3 outline-none"
                />

                {showPassword ? (
                  <FaEyeSlash
                    className="cursor-pointer text-gray-500"
                    onClick={() => setShowPassword(false)}
                  />
                ) : (
                  <FaEye
                    className="cursor-pointer text-gray-500"
                    onClick={() => setShowPassword(true)}
                  />
                )}

              </div>
            </div>

            {/* Remember Me */}

            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

              <label className="flex items-center gap-2 text-sm md:text-base">
                <input type="checkbox" />
                Remember me
              </label>

              <Link
                to=""
                className="text-sm text-blue-600 hover:underline md:text-base"
              >
                Forgot Password?
              </Link>

            </div>

            <button
              type="submit"
              disabled={loading}
              className="login w-full rounded-lg py-3 text-base font-semibold text-white transition hover:scale-[1.02]"
            >
              {loading ? "Signing In..." : "Login"}
            </button>

          </form>

          <p className="mt-6 text-center text-sm md:text-base">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="font-semibold text-blue-600 hover:underline"
            >
              Signup
            </Link>
          </p>

        </div>

      </div>

      <PopUp
        open={popup.open}
        title={popup.title}
        message={popup.message}
        confirmText="OK"
        hideCancel={true}
        onConfirm={() =>
          setPopup((prev) => ({
            ...prev,
            open: false,
          }))
        }
      />
    </>
  );
}

export default Login;