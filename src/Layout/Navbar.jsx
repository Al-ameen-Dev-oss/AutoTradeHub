
import { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  FaSearch,
  FaBars,
  FaUserShield,
  FaCarSide,
} from "react-icons/fa";

import { BiCartAdd } from "react-icons/bi";

import { UserContext } from "../Context/UserContext";
import { SearchContext } from "../Context/SearchContext";
import { BookingContext } from "../Context/BookingContext";

import "../Styles/Navbar.css";

function Navbar({ setIsOpen }) {
  const { bookings = [] } = useContext(BookingContext);
  const { currentUser } = useContext(UserContext);
  const { q } = useContext(SearchContext);

  const navigate = useNavigate();

  const [search, setSearch] = useState(q || "");

  useEffect(() => {
    setSearch(q || "");
  }, [q]);

  const handleSearch = (e) => {
    const value = e.target.value;

    setSearch(value);

    if (value.trim()) {
      navigate(`/garage?q=${encodeURIComponent(value.trim())}`);
    } else {
      navigate("/garage");
    }
  };

  return (
    <header className="main-navbar">
      <div className="navbar-inner">

        {/* LEFT SIDE */}
        <div className="navbar-left">

          <button
            type="button"
            className="navbar-menu-button"
            onClick={() => setIsOpen(true)}
            aria-label="Open navigation menu"
          >
            <FaBars />
          </button>

          <Link to="/" className="navbar-brand">
            <span className="navbar-brand-icon">
              <FaCarSide />
            </span>

            <span className="navbar-brand-text">
              AutoTrade<span>Hub</span>
            </span>
          </Link>

        </div>

        {/* SEARCH */}
        <div className="navbar-search">
          <FaSearch className="navbar-search-icon" />

          <input
            type="search"
            value={search}
            onChange={handleSearch}
            placeholder="Search cars, vehicles..."
            aria-label="Search vehicles"
          />

          {search && (
            <button
              type="button"
              className="navbar-clear-search"
              onClick={() => {
                setSearch("");
                navigate("/garage");
              }}
              aria-label="Clear search"
            >
              ×
            </button>
          )}
        </div>

        {/* RIGHT SIDE */}
        <div className="navbar-actions">

          {/* ADMIN */}
          {currentUser?.role === "admin" && (
            <Link
              to="/admin"
              className="navbar-action-button"
              title="Admin Dashboard"
              aria-label="Admin Dashboard"
            >
              <FaUserShield />
            </Link>
          )}

          {/* BOOKINGS */}
          <Link
            to="/bookings"
            className="navbar-action-button navbar-booking-button"
            title="My Bookings"
            aria-label={`My bookings, ${bookings.length} items`}
          >
            <BiCartAdd />

            {bookings.length > 0 && (
              <span className="navbar-booking-count">
                {bookings.length > 99 ? "99+" : bookings.length}
              </span>
            )}
          </Link>

          {/* PROFILE */}
          <Link to="/settings" className="navbar-profile">

            <div className="navbar-avatar">
              {currentUser?.avatar ? (
                <img
                  src={currentUser.avatar}
                  alt={currentUser?.username || "User"}
                />
              ) : (
                <span>
                  {currentUser?.username?.charAt(0).toUpperCase() || "U"}
                </span>
              )}
            </div>

            <div className="navbar-user-info">
              <span className="navbar-user-label">Welcome back</span>

              <strong>
                {currentUser?.username || "Account"}
              </strong>
            </div>

          </Link>

        </div>

      </div>
    </header>
  );
}

export default Navbar;
