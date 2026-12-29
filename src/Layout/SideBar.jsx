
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
  FaChevronRight,
} from "react-icons/fa";

import { AuthContext } from "../Context/AuthContext";
import PopUp from "../Layout/PopUp";

import "../Styles/SideBar.css";

function SideBar({ isOpen, setIsOpen }) {
  const location = useLocation();

  const { askLogout, setAskLogout, logout } = useContext(AuthContext);

  const navigation = [
    {
      name: "Home",
      path: "/",
      icon: FaHome,
    },
    {
      name: "About Us",
      path: "/about",
      icon: FaInfoCircle,
    },
    {
      name: "Garage",
      path: "/garage",
      icon: FaCar,
    },
    {
      name: "Contact",
      path: "/contact",
      icon: FaAddressBook,
    },
  ];

  const isActive = (path) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  const closeSidebar = () => setIsOpen(false);

  return (
    <>
      {/* Mobile overlay */}
      <div
        className={`sidebar-overlay ${isOpen ? "sidebar-overlay-show" : ""}`}
        onClick={closeSidebar}
        aria-hidden="true"
      />

      {/* Sidebar */}
      <aside
        className={`app-sidebar ${isOpen ? "sidebar-open" : ""}`}
        aria-label="Main navigation"
      >
        {/* Header */}
        <div className="sidebar-header">
          <Link to="/" className="sidebar-brand" onClick={closeSidebar}>
            <div className="sidebar-logo">
              <img src={img} alt="AutoTradeHub logo" />
            </div>

            <div className="sidebar-brand-text">
              <h2>AutoTradeHub</h2>
              <span>Smart Mobility Platform</span>
            </div>
          </Link>

          <button
            type="button"
            className="sidebar-close"
            onClick={closeSidebar}
            aria-label="Close navigation"
          >
            <FaTimes />
          </button>
        </div>

        {/* Navigation label */}
        <div className="sidebar-section-label">
          <span>MENU</span>
        </div>

        {/* Navigation */}
        <nav className="sidebar-navigation">
          {navigation.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);

            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={closeSidebar}
                className={`sidebar-link ${
                  active ? "sidebar-link-active" : ""
                }`}
                aria-current={active ? "page" : undefined}
              >
                <span className="sidebar-link-icon">
                  <Icon />
                </span>

                <span className="sidebar-link-text">{item.name}</span>

                {active && (
                  <FaChevronRight className="sidebar-active-arrow" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom section */}
        <div className="sidebar-bottom">
          <div className="sidebar-section-label">
            <span>PREFERENCES</span>
          </div>

          <Link
            to="/settings"
            onClick={closeSidebar}
            className={`sidebar-link ${
              isActive("/settings") ? "sidebar-link-active" : ""
            }`}
            aria-current={
              isActive("/settings") ? "page" : undefined
            }
          >
            <span className="sidebar-link-icon">
              <FaCog />
            </span>

            <span className="sidebar-link-text">Settings</span>

            {isActive("/settings") && (
              <FaChevronRight className="sidebar-active-arrow" />
            )}
          </Link>

          <div className="sidebar-divider" />

          <button
            type="button"
            onClick={() => {
              setIsOpen(false);
              setAskLogout(true);
            }}
            className="sidebar-logout"
          >
            <span className="sidebar-link-icon">
              <FaSignOutAlt />
            </span>

            <span>Logout</span>
          </button>

          <div className="sidebar-footer">
            <span className="sidebar-footer-dot" />
            <span>AutoTradeHub Platform</span>
          </div>
        </div>
      </aside>

      {/* Logout confirmation */}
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
