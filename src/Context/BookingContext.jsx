import { createContext, useContext, useEffect, useState } from "react";
import { UserContext } from "./UserContext";
import { GetBookingsByUser } from "../Services/Booking";

export const BookingContext = createContext();

export const BookingProvider = ({ children }) => {
  const { currentUser } = useContext(UserContext);

  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const fetchBookings = async () => {
      if (!currentUser) {
        setBookings([]);
        return;
      }

      try {
        const data = await GetBookingsByUser(currentUser.id);
        console.log(data);
        setBookings(data);
      } catch (err) {
        console.log(err.message);
      }
    };

    fetchBookings();
  }, [currentUser]);

  return (
    <BookingContext.Provider value={{ bookings, setBookings }}>
      {children}
    </BookingContext.Provider>
  );
};