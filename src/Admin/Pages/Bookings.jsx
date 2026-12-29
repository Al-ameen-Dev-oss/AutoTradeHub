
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

  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    fetchBookings();
  }, []);

  // FETCH BOOKINGS
  const fetchBookings = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("Bookings")
      .select(`
        *,
        Users(username),
        Garage(name)
      `)
      .order("id", { ascending: false });

    if (error) {
      console.error("Error fetching bookings:", error);
      alert("Unable to load bookings. Please try again.");
      setLoading(false);
      return;
    }

    setBookings(data || []);
    setLoading(false);
  };

  // UPDATE BOOKING STATUS
  const updateStatus = async (id, status) => {
    setUpdatingId(id);

    const { error } = await supabase
      .from("Bookings")
      .update({ status })
      .eq("id", id);

    if (error) {
      console.error("Error updating booking:", error);
      alert(error.message);
      setUpdatingId(null);
      return;
    }

    const { data, error: fetchError } = await supabase
      .from("Bookings")
      .select(`
        *,
        Users(username),
        Garage(name)
      `)
      .order("id", { ascending: false });

    if (fetchError) {
      console.error("Error refreshing bookings:", fetchError);
      alert("Booking updated, but the list could not refresh.");
    } else {
      setBookings(data || []);
    }

    setUpdatingId(null);
  };

  // DELETE BOOKING
  const deleteBooking = async () => {
    if (!selectedBooking || deleting) return;

    setDeleting(true);

    const { error } = await supabase
      .from("Bookings")
      .delete()
      .eq("id", selectedBooking.id);

    if (error) {
      console.error("Error deleting booking:", error);
      alert(error.message);
      setDeleting(false);
      return;
    }

    setBookings((prev) =>
      prev.filter((booking) => booking.id !== selectedBooking.id)
    );

    setShowDelete(false);
    setSelectedBooking(null);
    setDeleting(false);
  };

  // SEARCH FILTER
  const filteredBookings = bookings.filter((booking) => {
    const username = (
      booking.Users?.username || ""
    ).toLowerCase();

    const car = (
      booking.Garage?.name || ""
    ).toLowerCase();

    const id = String(booking.id || "").toLowerCase();

    const status = (
      booking.status || ""
    ).toLowerCase();

    const searchValue = search.toLowerCase().trim();

    return (
      username.includes(searchValue) ||
      car.includes(searchValue) ||
      id.includes(searchValue) ||
      status.includes(searchValue)
    );
  });

  // FORMAT DATE
  const formatDate = (date) => {
    if (!date) return "N/A";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleDateString();
  };

  return (
    <div className="bookings-page">

      {/* HEADER */}
      <div className="bookings-header">
        <h1>Bookings Management</h1>
      </div>

      {/* SEARCH */}
      <div className="search-box">
        <FaSearch />

        <input
          type="text"
          placeholder="Search by user, car, ID or status..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* BOOKINGS TABLE */}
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
            {loading ? (
              <tr>
                <td colSpan="8">
                  Loading bookings...
                </td>
              </tr>
            ) : filteredBookings.length === 0 ? (
              <tr>
                <td colSpan="8">
                  {search
                    ? "No bookings match your search."
                    : "No bookings available yet."}
                </td>
              </tr>
            ) : (
              filteredBookings.map((booking) => (
                <tr key={booking.id}>
                  <td>{booking.id}</td>

                  <td>
                    {booking.Users?.username || "Unknown User"}
                  </td>

                  <td>
                    {booking.Garage?.name || "Unknown Car"}
                  </td>

                  <td>
                    {formatDate(booking.pickup_date)}
                  </td>

                  <td>
                    {formatDate(booking.return_date)}
                  </td>

                  <td>
                    {booking.total_price != null
                      ? `$${Number(
                          booking.total_price
                        ).toLocaleString()}`
                      : "-"}
                  </td>

                  <td>
                    <span
                      className={`status ${
                        (booking.status || "pending").toLowerCase()
                      }`}
                    >
                      {booking.status || "Pending"}
                    </span>
                  </td>

                  <td className="booking-actions">
                    <button
                      type="button"
                      className="approve-btn"
                      onClick={() =>
                        updateStatus(booking.id, "Approved")
                      }
                      disabled={updatingId === booking.id}
                      title="Approve booking"
                    >
                      <FaCheck />
                    </button>

                    <button
                      type="button"
                      className="reject-btn"
                      onClick={() =>
                        updateStatus(booking.id, "Rejected")
                      }
                      disabled={updatingId === booking.id}
                      title="Reject booking"
                    >
                      <FaTimes />
                    </button>

                    <button
                      type="button"
                      className="delete-btn"
                      onClick={() => {
                        setSelectedBooking(booking);
                        setShowDelete(true);
                      }}
                      title="Delete booking"
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* DELETE CONFIRMATION */}
      <PopUp
        open={showDelete}
        title="Delete Booking"
        message={`Are you sure you want to delete booking #${
          selectedBooking?.id || ""
        }? This action cannot be undone.`}
        confirmText={deleting ? "Deleting..." : "Delete"}
        cancelText="Cancel"
        onClose={() => {
          if (!deleting) {
            setShowDelete(false);
            setSelectedBooking(null);
          }
        }}
        onConfirm={deleteBooking}
      />

    </div>
  );
}

export default Bookings;
