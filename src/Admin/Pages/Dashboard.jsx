
import { useEffect, useState } from "react";

import {
  FaCar,
  FaUsers,
  FaClipboardList,
  FaDollarSign,
} from "react-icons/fa";

import { supabase } from "../../Services/supabase";
import RevenueChart from "../Component/RevenueChart";

import "../Styles/Dashboard.css";

function Dashboard() {
  const [cars, setCars] = useState(0);
  const [users, setUsers] = useState(0);
  const [bookings, setBookings] = useState(0);
  const [revenue, setRevenue] = useState(0);

  const [recentBookings, setRecentBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      setError("");

      const [
        { data: carsData, error: carsError },
        { data: usersData, error: usersError },
        { data: bookingsData, error: bookingsError },
      ] = await Promise.all([
        supabase.from("Garage").select("*"),
        supabase.from("Users").select("*"),
        supabase.from("Bookings").select("*"),
      ]);

      if (carsError) throw carsError;
      if (usersError) throw usersError;
      if (bookingsError) throw bookingsError;

      const allCars = carsData || [];
      const allUsers = usersData || [];
      const allBookings = bookingsData || [];

      setCars(allCars.length);
      setUsers(allUsers.length);
      setBookings(allBookings.length);

      const totalRevenue = allBookings.reduce((total, booking) => {
        return (
          total +
          Number(booking.total_price || booking.price || 0)
        );
      }, 0);

      setRevenue(totalRevenue);

      const sortedBookings = [...allBookings].sort((a, b) => {
        return (
          new Date(b.created_at || 0).getTime() -
          new Date(a.created_at || 0).getTime()
        );
      });

      setRecentBookings(sortedBookings.slice(0, 5));
    } catch (err) {
      console.error("Dashboard error:", err);
      setError("Unable to load dashboard information. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date) => {
    if (!date) return "-";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "-";

    return parsedDate.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const getStatus = (status) => {
    const normalized = (status || "pending").toLowerCase();

    const allowedStatuses = [
      "pending",
      "approved",
      "rejected",
      "completed",
      "cancelled",
    ];

    return allowedStatuses.includes(normalized)
      ? normalized
      : "pending";
  };

  return (
    <div className="dashboard">

      {/* HEADER */}

      <div className="dashboard-top">
        <div>
          <span className="dashboard-eyebrow">
            ADMINISTRATION
          </span>

          <h1>Dashboard Overview</h1>

          <p>
            Welcome back, Admin. Here's what's happening
            with AutoTradeHub today.
          </p>
        </div>

        <button
          type="button"
          className="dashboard-refresh"
          onClick={fetchDashboard}
          disabled={loading}
        >
          <span className={loading ? "refresh-spinning" : ""}>
            ↻
          </span>
          {loading ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      {/* ERROR */}

      {error && (
        <div className="dashboard-error">
          {error}
        </div>
      )}

      {/* STATISTICS */}

      <div className="dashboard-cards">

        <div className="dashboard-card">
          <div className="dashboard-card-info">
            <span>Total Cars</span>
            <h2>{loading ? "—" : cars.toLocaleString()}</h2>
            <small>Vehicles in garage</small>
          </div>

          <div className="icon purple">
            <FaCar />
          </div>
        </div>

        <div className="dashboard-card">
          <div className="dashboard-card-info">
            <span>Total Users</span>
            <h2>{loading ? "—" : users.toLocaleString()}</h2>
            <small>Registered accounts</small>
          </div>

          <div className="icon blue">
            <FaUsers />
          </div>
        </div>

        <div className="dashboard-card">
          <div className="dashboard-card-info">
            <span>Total Bookings</span>
            <h2>{loading ? "—" : bookings.toLocaleString()}</h2>
            <small>All recorded bookings</small>
          </div>

          <div className="icon green">
            <FaClipboardList />
          </div>
        </div>

        <div className="dashboard-card">
          <div className="dashboard-card-info">
            <span>Total Revenue</span>
            <h2>
              {loading
                ? "—"
                : `$${revenue.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}`}
            </h2>
            <small>Combined booking value</small>
          </div>

          <div className="icon orange">
            <FaDollarSign />
          </div>
        </div>

      </div>

      {/* REVENUE CHART */}

      <div className="dashboard-grid">
        <div className="dashboard-chart-section">
          <div className="dashboard-section-heading">
            <div>
              <span>PERFORMANCE</span>
              <h2>Revenue Analytics</h2>
              <p>Booking revenue overview</p>
            </div>
          </div>

          {loading ? (
            <div className="dashboard-loading">
              Loading revenue information...
            </div>
          ) : (
            <RevenueChart bookings={recentBookings} />
          )}
        </div>
      </div>

      {/* RECENT BOOKINGS */}

      <div className="recent-bookings">

        <div className="section-title">
          <div>
            <span>ACTIVITY</span>
            <h2>Recent Bookings</h2>
            <p>Latest five booking records</p>
          </div>

          <span className="booking-total">
            {recentBookings.length} Records
          </span>
        </div>

        <div className="booking-table-wrapper">
          <table>
            <thead>
              <tr>
                <th>User</th>
                <th>Car</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="5" className="table-message">
                    Loading bookings...
                  </td>
                </tr>
              ) : recentBookings.length > 0 ? (
                recentBookings.map((booking) => (
                  <tr key={booking.id}>
                    <td>
                      <div className="booking-user">
                        <div className="booking-user-avatar">
                          {(booking.username ||
                            booking.user_name ||
                            "U")
                            .charAt(0)
                            .toUpperCase()}
                        </div>

                        <span>
                          {booking.username ||
                            booking.user_name ||
                            "Unknown User"}
                        </span>
                      </div>
                    </td>

                    <td>
                      {booking.car_name ||
                        booking.car ||
                        "Unknown Car"}
                    </td>

                    <td>{formatDate(booking.created_at)}</td>

                    <td className="booking-amount">
                      ${Number(
                        booking.total_price || booking.price || 0
                      ).toLocaleString()}
                    </td>

                    <td>
                      <span
                        className={`status ${getStatus(
                          booking.status
                        )}`}
                      >
                        {booking.status || "Pending"}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="table-message">
                    No bookings found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </div>

    </div>
  );
}

export default Dashboard;
