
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

import "../Styles/Footer.css";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">

        {/* Brand */}
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            AutoTrade<span>Hub</span>
          </Link>

          <p>
            Your trusted destination for smarter, easier and more
            convenient car rentals.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-column">
          <h3>Quick Links</h3>

          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/garage">Garage</Link>
          <Link to="/contact">Contact</Link>
        </div>

        {/* Contact */}
        <div className="footer-column footer-contact">
          <h3>Get in Touch</h3>

          <p>
            <FaPhoneAlt />
            +234 800 123 4567
          </p>

          <p>
            <FaEnvelope />
            support@autorent.com
          </p>

          <p>
            <FaMapMarkerAlt />
            Lagos, Nigeria
          </p>
        </div>

        {/* Social */}
        <div className="footer-column">
          <h3>Follow Us</h3>

          <div className="footer-socials">
            <a href="#" aria-label="Facebook"><FaFacebookF /></a>
            <a href="#" aria-label="Instagram"><FaInstagram /></a>
            <a href="#" aria-label="WhatsApp"><FaWhatsapp /></a>
            <a href="#" aria-label="LinkedIn"><FaLinkedinIn /></a>
          </div>

          <p className="footer-social-text">
            Stay connected for updates and new opportunities.
          </p>
        </div>
      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} AutoTradeHub. All rights reserved.
        </p>

        <div>
          <span>Built for smarter mobility.</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
