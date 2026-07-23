import React, { useState } from "react";
import "../Styles/Contact.css"

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(formData);

    alert("Message sent successfully!");

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <section className="contact">
      <div className="contact-container">

     <div>
      <div className="contact-info">

                <h2>Get In Touch</h2>

                <p>
                      Looking for your dream luxury car? Need assistance with pricing,
            availability, or bookings? Send us a message and our team will get
            back to you shortly.
                </p>

                <div className="info-box">
                    <h3>Email</h3>
                    <p>autotradehub@gmail.com</p>
                </div>

                <div className="info-box">
                    <h3>Phone</h3>
                    <p>+234 901 158 7408</p>
                </div>

                <div className="info-box">
                    <h3>Location</h3>
                    <p>Lagos, Nigeria</p>
                </div>

            </div>
     </div>
            


        <div className="contact-form">

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
              required
            />

            <textarea
              name="message"
              rows="6"
              placeholder="Write your message..."
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>

            <button type="submit">
              Send Message
            </button>

          </form>

        </div>

      </div>
    </section>
  );
};

export default Contact;