import { useContext, useState } from "react";
import { CreateBooking } from "../Services/Booking";
import { BookingContext } from "../Context/BookingContext";
import PopUp from "../Layout/PopUp";

function BookNowPopup({ open, onClose, carId, userId }) {
  const [booking, setBooking] = useState({
    pickup_date: "",
    return_date: "",
  });

  const { setBookings } = useContext(BookingContext);

  const [popup, setPopup] = useState({
    open: false,
    title: "",
    message: "",
    success: false,
  });

  const today = new Date().toISOString().split("T")[0];

  const handleChange = (e) => {
    setBooking((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleBook = async () => {
    if (!booking.pickup_date || !booking.return_date) {
      setPopup({
        open: true,
        title: "Missing Information",
        message: "Please select both pickup and return dates.",
        success: false,
      });
      return;
    }

    try {
      const newBooking = await CreateBooking({
        user_id: userId,
        car_id: carId,
        pickup_date: booking.pickup_date,
        return_date: booking.return_date,
      });

      setBookings((prev) => [...prev, newBooking]);

      setBooking({
        pickup_date: "",
        return_date: "",
      });

      setPopup({
        open: true,
        title: "Booking Successful 🎉",
        message: "Your booking has been confirmed successfully.",
        success: true,
      });
    } catch (error) {
      setPopup({
        open: true,
        title: "Booking Failed",
        message: error.message,
        success: false,
      });
    }
  };

  if (!open) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-40">

        <div className="bg-white w-[500px] max-w-[95%] rounded-3xl shadow-2xl p-8">

          <h2 className="text-3xl font-bold text-center text-gray-800">
            Book Your Car
          </h2>

          <p className="text-gray-500 text-center mt-2 mb-8">
            Choose your rental period below.
          </p>

          {/* Pickup */}

          <div className="mb-6">

            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Pickup Date
            </label>

            <input
              type="date"
              name="pickup_date"
              min={today}
              value={booking.pickup_date}
              onChange={handleChange}
              className="
                w-full
                rounded-2xl
                border-2
                border-gray-200
                bg-gray-50
                px-5
                py-4
                text-gray-700
                shadow-sm
                transition
                duration-300
                hover:border-blue-400
                focus:border-blue-500
                focus:ring-4
                focus:ring-blue-100
                outline-none
              "
            />

          </div>

          {/* Return */}

          <div className="mb-8">

            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Return Date
            </label>

            <input
              type="date"
              name="return_date"
              min={booking.pickup_date || today}
              value={booking.return_date}
              onChange={handleChange}
              className="
                w-full
                rounded-2xl
                border-2
                border-gray-200
                bg-gray-50
                px-5
                py-4
                text-gray-700
                shadow-sm
                transition
                duration-300
                hover:border-blue-400
                focus:border-blue-500
                focus:ring-4
                focus:ring-blue-100
                outline-none
              "
            />

          </div>

          <div className="flex justify-end gap-4">

            <button
              onClick={onClose}
              className="px-6 py-3 rounded-2xl border border-gray-300 font-medium hover:bg-gray-100 transition"
            >
              Cancel
            </button>

            <button
              onClick={handleBook}
              className="px-7 py-3 rounded-2xl bg-blue-600 text-white font-semibold hover:bg-blue-700 hover:scale-105 transition duration-300 shadow-lg"
            >
              Confirm Booking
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
        onClose={() => {
          setPopup((prev) => ({ ...prev, open: false }));

          if (popup.success) {
            onClose();
          }
        }}
        onConfirm={() => {
          setPopup((prev) => ({ ...prev, open: false }));

          if (popup.success) {
            onClose();
          }
        }}
      />
    </>
  );
}

export default BookNowPopup;