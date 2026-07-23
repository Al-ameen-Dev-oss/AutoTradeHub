import { useContext, useEffect, useState } from "react";
import { UserContext } from "../Context/UserContext";
import { GetBookingsWithCars, DeleteBooking } from "../Services/Booking";
import { BookingContext } from "../Context/BookingContext";
import PopUp from "../Layout/PopUp";
import img from "../assets/images/Auto.png";

function Booking() {
  const { currentUser } = useContext(UserContext);
  const { bookings, setBookings } = useContext(BookingContext);

  const [loading, setLoading] = useState(true);

  const [showCancelPopup, setShowCancelPopup] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);

  const fetchBookings = async () => {
    if (!currentUser) return;

    try {
      setLoading(true);

      const data = await GetBookingsWithCars(currentUser.id);

      setBookings(data);
    } catch (error) {
      console.log(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, [currentUser]);

  const handleCancel = async () => {
    try {
      await DeleteBooking(selectedBooking);

      await fetchBookings();

      setShowCancelPopup(false);
      setSelectedBooking(null);

      setShowSuccessPopup(true);
    } catch (error) {
      console.log(error);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="relative w-16 h-16">

          {/* Spinner */}
          <div className="w-16 h-16 border-4 border-purple-700 border-t-transparent rounded-full animate-spin"></div>

          <img
            src={img}
            alt="Logo"
            className="absolute top-1/2 left-1/2 w-8 h-8 -translate-x-1/2 -translate-y-1/2 rounded-full object-contain bg-white p-1"
          />

        </div>
      </div>
    );
  }

  return (
    <>
      <div className="p-8">

        <h2 className="text-4xl font-semibold text-black dark:text-white">
          My Bookings
        </h2>

        {bookings.length === 0 ? (
          <div className="text-center  mt-20">
            <p className="text-2xl font-semibold text-black dark:text-white">
              You haven't booked any cars yet.
            </p>
          </div>
        ) : (
          <div className="grid gap-6">
            {bookings.map((booking) => (
              <div
                key={booking.id}
                className="bg-white rounded-2xl shadow-lg p-6"
              >
                {booking.Garage?.image && (
                  <img
                    src={booking.Garage.image}
                    alt={booking.Garage.name}
                    className="w-full h-56 object-cover rounded-xl mb-4"
                  />
                )}

                <h2 className="text-2xl font-bold">
                  {booking.Garage?.name || "Unknown Car"}
                </h2>

                <p className="mt-2 text-lg">
                  Price: $
                  {booking.Garage?.price
                    ? Number(booking.Garage.price).toLocaleString()
                    : "N/A"}
                </p>

                <p className="mt-2">
                  <strong>Pickup:</strong> {booking.pickup_date}
                </p>

                <p>
                  <strong>Return:</strong> {booking.return_date}
                </p>

                <button
                  onClick={() => {
                    setSelectedBooking(booking.id);
                    setShowCancelPopup(true);
                  }}
                  className="mt-5 bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-600 transition"
                >
                  Cancel Booking
                </button>
              </div>
            ))}
          </div>
        )}
      </div>


      <PopUp
        open={showCancelPopup}
        title="Cancel Booking"
        message="Are you sure you want to cancel this booking?"
        confirmText="Yes, Cancel"
        cancelText="No"
        onClose={() => {
          setShowCancelPopup(false);
          setSelectedBooking(null);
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