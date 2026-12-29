
import React, { useState } from "react";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaArrowRight,
  FaPaperPlane,
} from "react-icons/fa";
import "../Styles/Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(formData);
    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <section className="contact-page">
      <div className="contact-wrapper">

        <div className="contact-heading">
          <span className="contact-tag">CONTACT AUTOTRADEHUB</span>
          <h1>Let's Start a <span>Conversation.</span></h1>
          <p>
            Have questions about a vehicle, pricing, or booking?
            We're here to help you make your next move with confidence.
          </p>
        </div>

        <div className="contact-container">

          <div className="contact-info">
            <div className="contact-info-content">
              <span className="contact-small-title">GET IN TOUCH</span>

              <h2>We'd Love to Hear From You.</h2>

              <p className="contact-description">
                Whether you're looking for your dream car or need
                assistance with a booking, our team is ready to help.
                Send us a message and let's make it happen.
              </p>

              <div className="contact-details">

                <div className="contact-detail">
                  <div className="contact-icon">
                    <FaEnvelope />
                  </div>
                  <div>
                    <h3>Email Address</h3>
                    <p>autotradehub@gmail.com</p>
                  </div>
                </div>

                <div className="contact-detail">
                  <div className="contact-icon">
                    <FaPhoneAlt />
                  </div>
                  <div>
                    <h3>Phone Number</h3>
                    <p>+234 901 158 7408</p>
                  </div>
                </div>

                <div className="contact-detail">
                  <div className="contact-icon">
                    <FaMapMarkerAlt />
                  </div>
                  <div>
                    <h3>Our Location</h3>
                    <p>Lagos, Nigeria</p>
                  </div>
                </div>

              </div>
            </div>

            <div className="contact-info-bottom">
              <h3>Let's make your journey easier.</h3>
              <p>Smart mobility starts with the right conversation.</p>
            </div>
          </div>

          <div className="contact-form">
            <div className="contact-form-heading">
              <span>HAVE A QUESTION?</span>
              <h2>Send Us a Message</h2>
              <p>Fill in the details below and we'll be happy to hear from you.</p>
            </div>

            {submitted && (
              <div className="contact-success">
                Your message has been submitted successfully!
              </div>
            )}

            <form onSubmit={handleSubmit}>

              <div className="contact-input-group">
                <label htmlFor="contact-name">Full Name</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-input-group">
                <label htmlFor="contact-email">Email Address</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-input-group">
                <label htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  placeholder="What is this about?"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-input-group">
                <label htmlFor="contact-message">Your Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder="Write your message here..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="contact-submit">
                Send Message
                <FaPaperPlane />
              </button>

            </form>

            <p className="contact-form-note">
              <FaArrowRight />
              We appreciate you reaching out to AutoTradeHub.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
