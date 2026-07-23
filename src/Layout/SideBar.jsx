import { useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import img from "../assets/images/Auto.png";

import {
  FaAddressBook,
  FaCar,
  FaCog,
  FaHome,
  FaInfoCircle,
  FaSignOutAlt,
  FaTimes,
} from "react-icons/fa";

import { AuthContext } from "../Context/AuthContext";
import PopUp from "../Layout/PopUp";

function SideBar({ isOpen, setIsOpen }) {
  const path = useLocation();

  const { askLogout, setAskLogout, logout } = useContext(AuthContext);

  const navStyle =
    "flex items-center gap-4 rounded-xl px-5 py-3 text-lg transition-all duration-300 hover:bg-white/20";

  const activeNavStyle =
    "flex items-center gap-4 rounded-xl bg-white/30 px-5 py-3 text-lg font-semibold";

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
        />
      )}

      <aside
        className={`
          bg-slate-900 text-white shadow-2xl
          fixed top-0 left-0 h-screen w-64 z-50
          transform transition-transform duration-300
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          lg:relative
          lg:translate-x-0
          lg:flex
          lg:flex-col
          lg:h-screen
          lg:shrink-0
        `}
      >
        <div className="flex flex-col h-full p-6">

          {/* Mobile Close */}
          <div className="flex justify-end lg:hidden">
            <button
              onClick={() => setIsOpen(false)}
              className="hover:text-red-400 transition"
            >
              <FaTimes size={24} />
            </button>
          </div>

          {/* Logo */}
          <div className="flex justify-center mt-2">
            <img src={img} alt="Logo" className="w-20" />
          </div>

          {/* Navigation */}
          <nav className="mt-10 flex-1 flex flex-col gap-4">

            <Link
              to="/"
              onClick={() => setIsOpen(false)}
              className={
                path.pathname === "/"
                  ? activeNavStyle
                  : navStyle
              }
            >
              <FaHome />
              Home
            </Link>

              <Link
              to="/about"
              onClick={() => setIsOpen(false)}
              className={
                path.pathname === "/about"
                  ? activeNavStyle
                  : navStyle
              }
            >
              <FaInfoCircle />
              About
            </Link>

            <Link
              to="/garage"
              onClick={() => setIsOpen(false)}
              className={
                path.pathname === "/garage"
                  ? activeNavStyle
                  : navStyle
              }
            >
              <FaCar />
              Garage
            </Link>

            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className={
                path.pathname === "/contact"
                  ? activeNavStyle
                  : navStyle
              }
            >
              <FaAddressBook />
              Contact
            </Link>

          </nav>

          {/* Bottom */}
          <div className="border-t border-slate-700 pt-6 flex flex-col gap-4">

            <Link
              to="/settings"
              onClick={() => setIsOpen(false)}
              className={
                path.pathname === "/settings"
                  ? activeNavStyle
                  : navStyle
              }
            >
              <FaCog />
              Settings
            </Link>

            <button
              onClick={() => setAskLogout(true)}
              className="w-full bg-red-600 hover:bg-red-700 rounded-xl py-3 font-semibold flex items-center justify-center gap-3 transition-all duration-300"
            >
              <FaSignOutAlt />
              Logout
            </button>

          </div>

        </div>
      </aside>

      <PopUp
        open={askLogout}
        title="Logout"
        message="Are you sure you want to logout?"
        confirmText="Logout"
        cancelText="Cancel"
        onClose={() => setAskLogout(false)}
        onConfirm={logout}
      />
    </>
  );
}

export default SideBar;