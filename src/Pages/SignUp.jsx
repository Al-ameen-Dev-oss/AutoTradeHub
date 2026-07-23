import { useContext, useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link, Navigate } from "react-router-dom";
import "../Styles/Login.css";
import { AuthContext } from "../Context/AuthContext";
import PopUp from "../Layout/PopUp";

function Signup() {
  const [showPassword, setShowPassword] = useState(false);

  const [popup, setPopup] = useState({
    open: false,
    title: "",
    message: "",
  });

  const inputStyle =
    "w-full rounded-lg border border-gray-300 p-3 text-sm md:text-base outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200";

  const {
    loading,
    signupForm,
    setSignupForm,
    createAccount,
  } = useContext(AuthContext);

  const handleChange = (e) => {
    setSignupForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // UPDATED
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createAccount(e);
    } catch (error) {
      setPopup({
        open: true,
        title: "Signup Failed",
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
            Create Account
          </h1>

          <form onSubmit={handleSubmit}>

            <div className="mb-5">
              <label className="mb-2 block font-medium">
                Username
              </label>

              <input
                type="text"
                name="username"
                value={signupForm.username}
                onChange={handleChange}
                placeholder="John Doe"
                className={inputStyle}
              />
            </div>

            <div className="mb-5">
              <label className="mb-2 block font-medium">
                Email
              </label>

              <input
                type="email"
                name="email"
                value={signupForm.email}
                onChange={handleChange}
                placeholder="example@gmail.com"
                className={inputStyle}
              />
            </div>

            <div className="mb-6">
              <label className="mb-2 block font-medium">
                Password
              </label>

              <div className="flex items-center rounded-lg border border-gray-300 px-3">

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={signupForm.password}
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

            <button
              type="submit"
              disabled={loading}
              className="signup w-full rounded-lg py-3 text-base font-semibold text-white transition hover:scale-[1.02]"
            >
              {loading ? "Creating Account..." : "Signup"}
            </button>

          </form>

          <p className="mt-6 text-center text-sm md:text-base">
            Already have an Account?{" "}
            <Link
              to="/login"
              className="font-semibold text-blue-600 hover:underline"
            >
              Login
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

export default Signup;