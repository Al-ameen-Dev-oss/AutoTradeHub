
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import "./App.css";

// AUTH
import Login from "./Pages/Login";
import Signup from "./Pages/SignUp";

// USER LAYOUT
import Layout from "./Layout/Layout";

// USER PAGES
import Home from "./Pages/Home";
import About from "./Pages/About";
import Garage from "./Pages/Garage";
import Contact from "./Pages/Contact";
import Settings from "./Pages/Settings";
import Booking from "./Pages/Booking";

// PROTECTED ROUTES
import ProtectedRoute from "./Components/ProtectedRoute";

// CONTEXT PROVIDERS
import { AuthProvider } from "./Context/AuthContext";
import { UserProvider } from "./Context/UserContext";
import { ThemeProvider } from "./Context/ThemeContext";
import { SettingsProvider } from "./Context/SettingsContext";
import { SearchProvider } from "./Context/SearchContext";
import { BookingProvider } from "./Context/BookingContext";

// ADMIN
import AdminLayout from "./Admin/AdminLayout";
import Dashboard from "./Admin/Pages/Dashboard";
import Cars from "./Admin/Pages/Cars";
import Users from "./Admin/Pages/Users";
import Bookings from "./Admin/Pages/Bookings";
import Messages from "./Admin/Pages/Messages";

function NotFound() {
  return (
    <div className="not-found-page">
      <div className="not-found-content">
        <span>404</span>
        <h1>Page not found</h1>
        <p>
          The page you're looking for doesn't exist or may have been moved.
        </p>

        <a href="/" className="not-found-button">
          Back to Home
        </a>
      </div>
    </div>
  );
}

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

                    {/* AUTHENTICATION */}

                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />

                    {/* USER WEBSITE */}

                    <Route
                      element={
                        <ProtectedRoute>
                          <Layout />
                        </ProtectedRoute>
                      }
                    >
                      <Route path="/" element={<Home />} />
                      <Route path="/about" element={<About />} />
                      <Route path="/garage" element={<Garage />} />
                      <Route path="/contact" element={<Contact />} />
                      <Route path="/settings" element={<Settings />} />
                      <Route path="/bookings" element={<Booking />} />
                    </Route>

                    {/* ADMIN WEBSITE */}

                    <Route
                      path="/admin"
                      element={
                        <ProtectedRoute adminOnly>
                          <AdminLayout />
                        </ProtectedRoute>
                      }
                    >
                      <Route index element={<Dashboard />} />
                      <Route path="cars" element={<Cars />} />
                      <Route path="users" element={<Users />} />
                      <Route path="bookings" element={<Bookings />} />
                      <Route path="messages" element={<Messages />} />
                    </Route>

                    {/* 404 */}

                    <Route path="/404" element={<NotFound />} />

                    <Route path="*" element={<Navigate to="/404" replace />} />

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
