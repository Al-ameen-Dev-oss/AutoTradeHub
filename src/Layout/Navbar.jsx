import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  FaSearch,
  FaBars,
  FaUserShield,
} from "react-icons/fa";

import { BiCartAdd } from "react-icons/bi";

import { UserContext } from "../Context/UserContext";
import { SearchContext } from "../Context/SearchContext";
import { BookingContext } from "../Context/BookingContext";

function Navbar({ setIsOpen }) {

  const { bookings } = useContext(BookingContext);

  const { currentUser } = useContext(UserContext);

  const { q } = useContext(SearchContext);

  const nav = useNavigate();

  const [search, setSearch] = useState(q || "");

  return (

    <nav className="sticky top-0 z-40 bg-slate-900 shadow-lg">

      <div className="flex items-center justify-between gap-2 px-3 py-3 sm:px-4 md:px-6 lg:px-8">

        {/* Mobile Menu */}

        <button
          onClick={() => setIsOpen(true)}
          className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-700 text-white transition hover:bg-purple-800 md:hidden"
        >
          <FaBars size={18} />
        </button>

        {/* Search */}

        <div className="flex flex-1 items-center rounded-full bg-white px-4 py-2 shadow-md">

          <FaSearch className="text-gray-500" />

          <input
            type="text"
            value={search}
            placeholder="Search cars..."
            className="ml-3 w-full bg-transparent text-sm outline-none md:text-base"
            onChange={(e) => {

              const value = e.target.value;

              setSearch(value);

              if (value.trim()) {

                nav(`/garage?q=${encodeURIComponent(value)}`);

              } else {

                nav("/garage");

              }

            }}
          />

        </div>

        {/* Right Side */}

        <div className="flex items-center gap-2 sm:gap-3 md:gap-4">

          {/* ADMIN BUTTON */}

          {currentUser?.role === "admin" && (

            <Link
              to="/admin"
              className="relative flex h-10 w-10 items-center justify-center rounded-full bg-purple-700 text-white transition hover:bg-purple-800"
            >

              <FaUserShield size={21} />

            </Link>

          )}

          {/* BOOKINGS */}

          <Link
            to="/bookings"
            className="relative flex h-10 w-10 items-center justify-center rounded-full bg-purple-700 text-white transition hover:bg-purple-800"
          >

            <BiCartAdd size={21} />

            {bookings.length > 0 && (

              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-orange-500 text-[10px] font-bold text-white">

                {bookings.length}

              </span>

            )}

          </Link>

          {/* USER */}
          <Link to="/settings">
            <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-white font-bold text-black shadow">
              {currentUser?.avatar ? (
                <img
                  src={currentUser.avatar}
                  alt={currentUser.username}
                  className="h-full w-full object-cover"
                />
              ) : (
                currentUser?.username?.charAt(0).toUpperCase()
              )}
            </div>
          </Link>

          <div className="hidden xl:block">

            <p className="font-semibold text-white">

              {currentUser?.username}

            </p>

          </div>

        </div>

      </div>

    </nav>

  );

}

export default Navbar;