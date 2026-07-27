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

    useEffect(() => {
        fetchDashboard();
    }, []);

    const fetchDashboard = async () => {
        // Cars
        const { data: carsData } = await supabase
            .from("Garage")
            .select("*");

        // Users
        const { data: usersData } = await supabase
            .from("Users")
            .select("*");

        // Bookings
        const { data: bookingsData } = await supabase
            .from("Bookings")
            .select("*");

        setCars(carsData?.length || 0);
        setUsers(usersData?.length || 0);
        setBookings(bookingsData?.length || 0);

        let totalRevenue = 0;

        bookingsData?.forEach((booking) => {
            totalRevenue += Number(booking.total_price || booking.price || 0);
        });

        setRevenue(totalRevenue);

        setRecentBookings(bookingsData?.slice(0, 5) || []);
    };

    return (
        <div className="dashboard">

            <div className="dashboard-top">

                <div>
                    <h1>Dashboard</h1>

                    <p>
                        Welcome back Admin 👋
                    </p>
                </div>

            </div>

            <div className="dashboard-cards">

                <div className="dashboard-card">

                    <div className="icon purple">
                        <FaCar />
                    </div>

                    <div>

                        <h4>Total Cars</h4>

                        <h2>{cars}</h2>

                    </div>

                </div>

                <div className="dashboard-card">

                    <div className="icon blue">
                        <FaUsers />
                    </div>

                    <div>

                        <h4>Total Users</h4>

                        <h2>{users}</h2>

                    </div>

                </div>

                <div className="dashboard-card">

                    <div className="icon green">
                        <FaClipboardList />
                    </div>

                    <div>

                        <h4>Total Bookings</h4>

                        <h2>{bookings}</h2>

                    </div>

                </div>

                <div className="dashboard-card">

                    <div className="icon orange">
                        <FaDollarSign />
                    </div>

                    <div>

                        <h4>Total Revenue</h4>

                        <h2>
                            ${revenue.toLocaleString()}
                        </h2>

                    </div>

                </div>

            </div>

            <div className="dashboard-grid">

                <RevenueChart
                    bookings={recentBookings}
                />

            </div>

            {/* =========================
          RECENT BOOKINGS
      ========================== */}

            <div className="recent-bookings">

                <div className="section-title">

                    <h2>Recent Bookings</h2>

                </div>

                <table>

                    <thead>

                        <tr>

                            <th>User</th>

                            <th>Car</th>

                            <th>Date</th>

                            <th>Status</th>

                        </tr>

                    </thead>

                    <tbody>

                        {recentBookings.length > 0 ? (

                            recentBookings.map((booking) => (

                                <tr key={booking.id}>

                                    <td>
                                        {booking.username || booking.user_name || "Unknown User"}
                                    </td>

                                    <td>
                                        {booking.car_name || booking.car || "Unknown Car"}
                                    </td>

                                    <td>
                                        {booking.created_at
                                            ? new Date(
                                                booking.created_at
                                            ).toLocaleDateString()
                                            : "-"}
                                    </td>

                                    <td>

                                        <span
                                            className={`status ${booking.status
                                                    ? booking.status.toLowerCase()
                                                    : "pending"
                                                }`}
                                        >

                                            {booking.status || "Pending"}

                                        </span>

                                    </td>

                                </tr>

                            ))

                        ) : (

                            <tr>

                                <td colSpan="4">

                                    No bookings found.

                                </td>

                            </tr>

                        )}

                    </tbody>

                </table>

            </div>

        </div>

    );

}

export default Dashboard;