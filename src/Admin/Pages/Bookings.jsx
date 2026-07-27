import { useEffect, useState } from "react";
import { supabase } from "../../Services/supabase";

import {
  FaSearch,
  FaCheck,
  FaTimes,
  FaTrash,
} from "react-icons/fa";

import PopUp from "../../Layout/PopUp";

import "../Styles/Bookings.css";

function Bookings() {

  const [bookings, setBookings] = useState([]);

  const [search, setSearch] = useState("");

  const [showDelete, setShowDelete] = useState(false);

  const [selectedBooking, setSelectedBooking] = useState(null);

  useEffect(() => {

    fetchBookings();

  }, []);

  const fetchBookings = async () => {

    const { data, error } = await supabase

      .from("Bookings")

      .select(`
        *,
        Users(username),
        Garage(name)
      `)

      .order("id", { ascending: false });

    if (error) {

      console.log(error);

      return;

    }

    setBookings(data);

  };

  const updateStatus = async (id, status) => {

    const { error } = await supabase

      .from("Bookings")

      .update({ status })

      .eq("id", id);

    if (!error) {

      fetchBookings();

    }

  };

  const deleteBooking = async () => {

    const { error } = await supabase

      .from("Bookings")

      .delete()

      .eq("id", selectedBooking.id);

    if (!error) {

      fetchBookings();

      setShowDelete(false);

    }

  };

  const filteredBookings = bookings.filter((booking) => {

    const username =
      booking.Users?.username || "";

    const car =
      booking.Garage?.name || "";

    return (

      username
        .toLowerCase()
        .includes(search.toLowerCase()) ||

      car
        .toLowerCase()
        .includes(search.toLowerCase())

    );

  });

  return (

    <div className="bookings-page">

      <div className="bookings-header">

        <h1>Bookings Management</h1>

      </div>

      <div className="search-box">

        <FaSearch />

        <input

          type="text"

          placeholder="Search bookings..."

          value={search}

          onChange={(e) =>
            setSearch(e.target.value)
          }

        />

      </div>

      <div className="bookings-table">

        <table>

          <thead>

            <tr>

              <th>ID</th>

              <th>User</th>

              <th>Car</th>

              <th>Pickup</th>

              <th>Return</th>

              <th>Total</th>

              <th>Status</th>

              <th>Actions</th>

            </tr>

          </thead>

          <tbody>

                        {filteredBookings.map((booking) => (

              <tr key={booking.id}>

                <td>{booking.id}</td>

                <td>

                  {booking.Users?.username || "Unknown User"}

                </td>

                <td>

                  {booking.Garage?.name || "Unknown Car"}

                </td>

                <td>

                  {booking.pickup_date}

                </td>

                <td>

                  {booking.return_date}

                </td>

                <td>

                  {booking.total_price
                    ? `$${Number(booking.total_price).toLocaleString()}`
                    : "-"}

                </td>

                <td>

                  <span
                    className={`status ${booking.status?.toLowerCase()}`}
                  >

                    {booking.status}

                  </span>

                </td>

                <td className="booking-actions">

                  <button

                    className="approve-btn"

                    onClick={() =>
                      updateStatus(
                        booking.id,
                        "Approved"
                      )
                    }

                    title="Approve"

                  >

                    <FaCheck />

                  </button>

                  <button

                    className="reject-btn"

                    onClick={() =>
                      updateStatus(
                        booking.id,
                        "Rejected"
                      )
                    }

                    title="Reject"

                  >

                    <FaTimes />

                  </button>

                  <button

                    className="delete-btn"

                    onClick={() => {

                      setSelectedBooking(booking);

                      setShowDelete(true);

                    }}

                    title="Delete"

                  >

                    <FaTrash />

                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

            {/* DELETE BOOKING */}

      <PopUp
        open={showDelete}
        title="Delete Booking"
        message="Are you sure you want to delete this booking?"
        confirmText="Delete"
        cancelText="Cancel"
        onClose={() => setShowDelete(false)}
        onConfirm={deleteBooking}
      />

    </div>

  );

}

export default Bookings;