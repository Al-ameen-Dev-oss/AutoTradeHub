
import { useContext, useEffect, useState } from "react";
import {
  FaCar,
  FaCalendarAlt,
  FaTimes,
  FaArrowRight,
  FaShieldAlt,
} from "react-icons/fa";

import { CreateBooking } from "../Services/Booking";
import { BookingContext } from "../Context/BookingContext";
import PopUp from "../Layout/PopUp";

import "../Styles/BookNowPopUp.css";

function BookNowPopup({ open, onClose, carId, userId }) {
  const [booking, setBooking] = useState({
    pickup_date: "",
    return_date: "",
  });

  const [submitting, setSubmitting] = useState(false);

  const [popup, setPopup] = useState({
    open: false,
    title: "",
    message: "",
    success: false,
  });

  const { setBookings } = useContext(BookingContext);

  const today = new Date().toLocaleDateString("en-CA");

  useEffect(() => {
    if (!open) {
      setBooking({
        pickup_date: "",
        return_date: "",
      });
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const handleEscape = (event) => {
      if (event.key === "Escape" && !popup.open && !submitting) {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open, popup.open, submitting, onClose]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setBooking((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "pickup_date" &&
      prev.return_date &&
      value > prev.return_date
        ? { return_date: "" }
        : {}),
    }));
  };

  const handleBook = async () => {
    if (submitting) return;

    if (!userId) {
      setPopup({
        open: true,
        title: "Login Required",
        message: "Please log in to your account before booking a vehicle.",
        success: false,
      });
      return;
    }

    if (!booking.pickup_date || !booking.return_date) {
      setPopup({
        open: true,
        title: "Missing Information",
        message: "Please select both your pickup and return dates.",
        success: false,
      });
      return;
    }

    if (booking.pickup_date < today) {
      setPopup({
        open: true,
        title: "Invalid Pickup Date",
        message: "Your pickup date cannot be in the past.",
        success: false,
      });
      return;
    }

    if (booking.return_date <= booking.pickup_date) {
      setPopup({
        open: true,
        title: "Invalid Return Date",
        message: "Your return date must be after your pickup date.",
        success: false,
      });
      return;
    }

    try {
      setSubmitting(true);

      const newBooking = await CreateBooking({
        user_id: userId,
        car_id: carId,
        pickup_date: booking.pickup_date,
        return_date: booking.return_date,
      });

      setBookings((prev) => [...prev, newBooking]);

      setPopup({
        open: true,
        title: "Booking Successful",
        message: "Your vehicle booking has been submitted successfully.",
        success: true,
      });

      setBooking({
        pickup_date: "",
        return_date: "",
      });
    } catch (error) {
      setPopup({
        open: true,
        title: "Booking Failed",
        message:
          error?.message ||
          "Something went wrong while creating your booking. Please try again.",
        success: false,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const closeResultPopup = () => {
    const wasSuccessful = popup.success;

    setPopup((prev) => ({
      ...prev,
      open: false,
    }));

    if (wasSuccessful) {
      onClose();
    }
  };

  if (!open) return null;

  return (
    <>
      <div
        className="book-popup-overlay"
        onMouseDown={(e) => {
          if (
            e.target === e.currentTarget &&
            !submitting &&
            !popup.open
          ) {
            onClose();
          }
        }}
      >
        <div
          className="book-popup-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="book-popup-title"
        >
          <button
            type="button"
            className="book-popup-close"
            onClick={onClose}
            disabled={submitting}
            aria-label="Close booking window"
          >
            <FaTimes />
          </button>

          <div className="book-popup-icon">
            <FaCar />
          </div>

          <span className="book-popup-tag">
            AUTOTRADEHUB RESERVATION
          </span>

          <h2 id="book-popup-title">Book Your Vehicle</h2>

          <p className="book-popup-description">
            Select your preferred pickup and return dates to continue
            with your reservation.
          </p>

          <div className="book-popup-form">

            <div className="book-popup-field">
              <label htmlFor="pickup_date">
                <FaCalendarAlt />
                Pickup Date
              </label>

              <input
                id="pickup_date"
                type="date"
                name="pickup_date"
                min={today}
                value={booking.pickup_date}
                onChange={handleChange}
                disabled={submitting}
                required
              />

              <small>Choose when you want to collect the vehicle.</small>
            </div>

            <div className="book-popup-field">
              <label htmlFor="return_date">
                <FaCalendarAlt />
                Return Date
              </label>

              <input
                id="return_date"
                type="date"
                name="return_date"
                min={booking.pickup_date || today}
                value={booking.return_date}
                onChange={handleChange}
                disabled={submitting}
                required
              />

              <small>Choose when you plan to return the vehicle.</small>
            </div>

          </div>

          <div className="book-popup-security">
            <FaShieldAlt />
            <span>Your reservation details are handled securely.</span>
          </div>

          <div className="book-popup-actions">
            <button
              type="button"
              className="book-popup-cancel"
              onClick={onClose}
              disabled={submitting}
            >
              Cancel
            </button>

            <button
              type="button"
              className="book-popup-confirm"
              onClick={handleBook}
              disabled={submitting}
            >
              {submitting ? "Processing..." : "Confirm Booking"}
              {!submitting && <FaArrowRight />}
            </button>
          </div>

        </div>
      </div>

      <PopUp
        open={popup.open}
        title={popup.title}
        message={popup.message}
        confirmText="OK"
        hideCancel={true}
        type={popup.success ? "success" : "danger"}
        onClose={closeResultPopup}
        onConfirm={closeResultPopup}
      />
    </>
  );
}

export default BookNowPopup;
