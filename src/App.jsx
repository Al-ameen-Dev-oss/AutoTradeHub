import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css"
import Login from "./Pages/Login";
import Layout from "./Layout/Layout";
import Home from "./Pages/Home";
import Garage from "./Pages/Garage";
import Contact from "./Pages/Contact";
import Signup from "./Pages/SignUp";
import { AuthProvider } from "./Context/AuthContext";
import { UserProvider } from "./Context/UserContext";
import Settings from "./Pages/Settings";
import ProtectedRoute from "./Components/ProtectedRoute";
import { ThemeProvider } from "./Context/ThemeContext";
import { SettingsProvider } from "./Context/SettingsContext";
import { SearchProvider } from "./Context/SearchContext";
import { BookingProvider } from "./Context/BookingContext";
import Booking from "./Pages/Booking";
import About from "./Pages/About";

function App() {
  return (
    <>

      <BrowserRouter>
        <UserProvider>
          <AuthProvider>
            <ThemeProvider>
              <SearchProvider>
              <SettingsProvider>
                <BookingProvider>
                
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />


              <Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/garage" element={<Garage />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="/bookings" element={<Booking />} />

              </Route>

            </Routes>
            </BookingProvider>
            </SettingsProvider>
            </SearchProvider>
            </ThemeProvider>
          </AuthProvider>
        </UserProvider>
      </BrowserRouter>


    </>
  )

}
export default App