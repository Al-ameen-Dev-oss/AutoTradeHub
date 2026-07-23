import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaWhatsapp,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-slate-900 text-white mt-16">

      <div className="max-w-7xl mx-auto px-6 py-14">

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">

          {/* Company */}

          <div>

            <h2 className="text-3xl font-bold text-purple-400">
              AutoTradeHub
            </h2>

            <p className="mt-4 text-gray-400 leading-7">
              Find and rent your dream car from trusted owners.
              Fast, secure and affordable rentals anywhere.
            </p>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="text-xl font-semibold mb-5">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3 text-gray-400">

              <Link to="/" className="hover:text-white">
                Home
              </Link>

              <Link to="/garage" className="hover:text-white">
                Garage
              </Link>

              <Link to="/contact" className="hover:text-white">
                Contact
              </Link>

              <Link to="/bookings" className="hover:text-white">
                My Bookings
              </Link>

            </div>

          </div>

          {/* Contact */}

          <div>

            <h3 className="text-xl font-semibold mb-5">
              Contact
            </h3>

            <div className="space-y-4 text-gray-400">

              <p className="flex items-center gap-3">
                <FaPhoneAlt />
                +234 800 123 4567
              </p>

              <p className="flex items-center gap-3">
                <FaEnvelope />
                support@autorent.com
              </p>

              <p className="flex items-center gap-3">
                <FaMapMarkerAlt />
                Lagos, Nigeria
              </p>

            </div>

          </div>

          {/* Social */}

          <div>

            <h3 className="text-xl font-semibold mb-5">
              Follow Us
            </h3>

            <div className="flex gap-4">

              <a
                href="#"
                className="h-11 w-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-purple-600 transition"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="h-11 w-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-purple-600 transition"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="h-11 w-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-purple-600 transition"
              >
                <FaWhatsapp />
              </a>

              <a
                href="#"
                className="h-11 w-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-purple-600 transition"
              >
                <FaLinkedinIn />
              </a>

            </div>

          </div>

        </div>

      </div>

      {/* Bottom */}

      <div className="border-t border-white/10">

        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row justify-between items-center gap-3">

          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} AutoRent. All rights reserved.
          </p>

          <div className="flex gap-6 text-sm text-gray-400">

            <Link to="#" className="hover:text-white">
              Privacy Policy
            </Link>

            <Link to="#" className="hover:text-white">
              Terms & Conditions
            </Link>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;