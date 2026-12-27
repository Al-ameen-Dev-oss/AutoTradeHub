import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";


import Login from "./Pages/Login";
import Signup from "./Pages/SignUp";

import Layout from "./Layout/Layout";

import Home from "./Pages/Home";
import About from "./Pages/About";
import Garage from "./Pages/Garage";
import Contact from "./Pages/Contact";
import Settings from "./Pages/Settings";
import Booking from "./Pages/Booking";

import ProtectedRoute from "./Components/ProtectedRoute";

import { AuthProvider } from "./Context/AuthContext";
import { UserProvider } from "./Context/UserContext";
import { ThemeProvider } from "./Context/ThemeContext";
import { SettingsProvider } from "./Context/SettingsContext";
import { SearchProvider } from "./Context/SearchContext";
import { BookingProvider } from "./Context/BookingContext";

/* ===========================
   ADMIN IMPORTS
=========================== */

import AdminLayout from "./Admin/AdminLayout";

import Dashboard from "./Admin/Pages/Dashboard";
import Cars from "./Admin/Pages/Cars";
import Users from "./Admin/Pages/Users";
import Bookings from "./Admin/Pages/Bookings";
import Messages from "./Admin/Pages/Messages";

function App() {
  return (
    <BrowserRouter>
      <UserProvider>
        <AuthProvider>
          <ThemeProvider>
            <SearchProvider>
              <SettingsProvider>
                <BookingProvider>

                  <Routes>

                    {/* ======================
                        AUTH
                    ======================= */}

                    <Route
                      path="/login"
                      element={<Login />}
                    />

                    <Route
                      path="/signup"
                      element={<Signup />}
                    />

                    {/* ======================
                        USER WEBSITE
                    ======================= */}

                    <Route
                      element={
                        <ProtectedRoute>
                          <Layout />
                        </ProtectedRoute>
                      }
                    >

                      <Route
                        path="/"
                        element={<Home />}
                      />

                      <Route
                        path="/about"
                        element={<About />}
                      />

                      <Route
                        path="/garage"
                        element={<Garage />}
                      />

                      <Route
                        path="/contact"
                        element={<Contact />}
                      />

                      <Route
                        path="/settings"
                        element={<Settings />}
                      />

                      <Route
                        path="/bookings"
                        element={<Booking />}
                      />

                    </Route>

                    {/* ======================
                        ADMIN PANEL
                    ======================= */}

                    <Route
                      path="/admin"
                      element={
                        <ProtectedRoute adminOnly>
                          <AdminLayout />
                        </ProtectedRoute>
                      }
                    >

                      <Route
                        index
                        element={<Dashboard />}
                      />

                      <Route
                        path="cars"
                        element={<Cars />}
                      />

                      <Route
                        path="users"
                        element={<Users />}
                      />

                      <Route
                        path="bookings"
                        element={<Bookings />}
                      />

                      <Route
                        path="messages"
                        element={<Messages />}
                      />

                    </Route>

                  </Routes>

                </BookingProvider>
              </SettingsProvider>
            </SearchProvider>
          </ThemeProvider>
        </AuthProvider>
      </UserProvider>
    </BrowserRouter>
  );
}

export default App;