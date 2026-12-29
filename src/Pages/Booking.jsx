
import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaCar,
  FaCalendarAlt,
  FaArrowRight,
  FaTimesCircle,
  FaClipboardList,
} from "react-icons/fa";

import { UserContext } from "../Context/UserContext";
import {
  GetBookingsWithCars,
  DeleteBooking,
} from "../Services/Booking";
import { BookingContext } from "../Context/BookingContext";
import PopUp from "../Layout/PopUp";
import img from "../assets/images/Auto.png";

import "../Styles/Booking.css";

function Booking() {
  const { currentUser } = useContext(UserContext);
  const { bookings, setBookings } = useContext(BookingContext);

  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showCancelPopup, setShowCancelPopup] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [cancelling, setCancelling] = useState(false);

  const fetchBookings = async () => {
    if (!currentUser) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError("");

      const data = await GetBookingsWithCars(currentUser.id);

      setBookings(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setError("Unable to load your bookings. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, [currentUser]);

  const handleCancel = async () => {
    if (!selectedBooking || cancelling) return;

    try {
      setCancelling(true);

      await DeleteBooking(selectedBooking);
      await fetchBookings();

      setShowCancelPopup(false);
      setSelectedBooking(null);
      setShowSuccessPopup(true);
    } catch (err) {
      console.error(err);
      setError("Unable to cancel this booking. Please try again.");
      setShowCancelPopup(false);
    } finally {
      setCancelling(false);
    }
  };

  const formatDate = (date) => {
    if (!date) return "Not provided";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return date;

    return parsedDate.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="booking-loading">
        <div className="booking-loader">
          <div className="booking-spinner"></div>
          <img src={img} alt="AutoTradeHub" />
        </div>
        <p>Loading your bookings...</p>
      </div>
    );
  }

  return (
    <>
      <section className="booking-page">
        <div className="booking-container">

          <div className="booking-header">
            <div>
              <span className="booking-eyebrow">YOUR ACCOUNT</span>
              <h1>My <span>Bookings</span></h1>
              <p>
                Manage your reservations and keep track of your
                upcoming vehicle rentals.
              </p>
            </div>

            <div className="booking-header-icon">
              <FaClipboardList />
            </div>
          </div>

          <div className="booking-summary">
            <div className="booking-summary-icon">
              <FaCar />
            </div>

            <div>
              <span>Total Reservations</span>
              <h2>{bookings.length}</h2>
            </div>
          </div>

          {error && (
            <div className="booking-error">
              {error}
              <button onClick={fetchBookings}>Try Again</button>
            </div>
          )}

          {bookings.length === 0 ? (
            <div className="booking-empty">
              <div className="booking-empty-icon">
                <FaCar />
              </div>

              <h2>No Bookings Yet</h2>

              <p>
                You haven't booked a vehicle yet. Explore our collection
                and find the right car for your next journey.
              </p>

              <button onClick={() => navigate("/garage")}>
                Explore Vehicles
                <FaArrowRight />
              </button>
            </div>
          ) : (
            <div className="booking-list">
              <div className="booking-list-heading">
                <h2>Your Reservations</h2>
                <span>{bookings.length} booking(s)</span>
              </div>

              <div className="booking-grid">
                {bookings.map((booking) => (
                  <article className="booking-card" key={booking.id}>

                    <div className="booking-card-image">
                      {booking.Garage?.image ? (
                        <img
                          src={booking.Garage.image}
                          alt={booking.Garage?.name || "Booked vehicle"}
                        />
                      ) : (
                        <div className="booking-image-placeholder">
                          <FaCar />
                        </div>
                      )}

                      <span className="booking-status">
                        Reservation
                      </span>
                    </div>

                    <div className="booking-card-content">
                      <div className="booking-car-heading">
                        <div>
                          <span className="booking-car-label">
                            YOUR SELECTED VEHICLE
                          </span>

                          <h3>
                            {booking.Garage?.name || "Unknown Car"}
                          </h3>
                        </div>
                      </div>

                      <div className="booking-price">
                        <span>Rental Price</span>
                        <strong>
                          {booking.Garage?.price
                            ? `$${Number(
                                booking.Garage.price
                              ).toLocaleString()}`
                            : "N/A"}
                        </strong>
                      </div>

                      <div className="booking-dates">
                        <div>
                          <FaCalendarAlt />
                          <div>
                            <span>Pickup Date</span>
                            <strong>
                              {formatDate(booking.pickup_date)}
                            </strong>
                          </div>
                        </div>

                        <div>
                          <FaCalendarAlt />
                          <div>
                            <span>Return Date</span>
                            <strong>
                              {formatDate(booking.return_date)}
                            </strong>
                          </div>
                        </div>
                      </div>

                      <button
                        className="booking-cancel-btn"
                        onClick={() => {
                          setSelectedBooking(booking.id);
                          setShowCancelPopup(true);
                        }}
                      >
                        <FaTimesCircle />
                        Cancel Booking
                      </button>
                    </div>

                  </article>
                ))}
              </div>
            </div>
          )}

        </div>
      </section>

      <PopUp
        open={showCancelPopup}
        title="Cancel Booking"
        message="Are you sure you want to cancel this booking?"
        confirmText={cancelling ? "Cancelling..." : "Yes, Cancel"}
        cancelText="No"
        onClose={() => {
          if (!cancelling) {
            setShowCancelPopup(false);
            setSelectedBooking(null);
          }
        }}
        onConfirm={handleCancel}
      />

      <PopUp
        open={showSuccessPopup}
        title="Booking Cancelled"
        message="Your booking has been cancelled successfully."
        confirmText="OK"
        onClose={() => setShowSuccessPopup(false)}
        onConfirm={() => setShowSuccessPopup(false)}
      />
    </>
  );
}

export default Booking;
