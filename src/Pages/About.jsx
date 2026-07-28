import {
  FaCar,
  FaHandshake,
  FaAward,
  FaUsers,
  FaArrowRight,
} from "react-icons/fa";

import image from "../assets/images/Auto9.jpg";
import img from "../assets/images/Team1.png";
import img2 from "../assets/images/Team2.png";
import img3 from "../assets/images/Team3.jpg";
import "../Styles/About.css";
import { useNavigate } from "react-router-dom";
import img1 from "../assets/images/Auto1.png";

function About() {
  const nav = useNavigate();
  return (
<>
  {/* ================= HERO ================= */}

  <section className="about-hero">

    <div className="about-hero-content">

      <div className="about-left">

        <span className="about-tag">
          Welcome to AutoTradeHub
        </span>

        <h1>
          More Than A Car Marketplace.
          <br />
          <span>We Build Trust.</span>
        </h1>

        <p>
          AutoTradeHub connects thousands of buyers and sellers through a trusted
          automobile marketplace where quality, affordability and transparency
          come first. Whether you're purchasing your first vehicle or upgrading
          to your dream ride, we're here to make the journey simple.
        </p>

        <div className="about-buttons">

          <button onClick={() => nav("/garage")}>
            Browse Cars
          </button>

          <button
            className="outline-btn"
            onClick={() => nav("/contact")}
          >
            Contact Us
          </button>

        </div>

      </div>

      <div className="about-right">

        <div className="hero-image">

          <img
            src={image}
            alt="AutoTradeHub"
          />

        </div>

      </div>

    </div>

  </section>

  {/* ================= STORY ================= */}

  <section className="company-story">

    <div className="story-image">

      <img
        src={img1}
        alt="Company"
      />

    </div>

    <div className="story-content">

      <span className="section-title">
        OUR STORY
      </span>

      <h2>
        Driving The Future
        <br />
        Of Automobile Shopping
      </h2>

      <p>
        AutoTradeHub started with a simple belief that buying a vehicle should never
        be stressful. Most buyers struggle with fake listings, hidden prices,
        and unreliable sellers. We decided to change that.
      </p>

      <p>
        Since our launch, we've helped customers discover quality vehicles from
        verified dealerships while giving sellers a trusted platform to showcase
        their inventory.
      </p>

      <div className="story-stats">

        <div>

          <h3>500+</h3>

          <span>Cars Listed</span>

        </div>

        <div>

          <h3>300+</h3>

          <span>Happy Clients</span>

        </div>

        <div>

          <h3>24/7</h3>

          <span>Support</span>

        </div>

      </div>

    </div>

  </section>

  {/* ================= MISSION ================= */}

  <section className="mission-section">

    <div className="mission-card">

      <h2>Our Mission</h2>

      <p>
        To simplify vehicle buying and selling through technology while
        providing transparency, security and outstanding customer service.
      </p>

    </div>

    <div className="mission-card">

      <h2>Our Vision</h2>

      <p>
        To become Africa's leading digital automobile marketplace where buying
        and selling vehicles becomes fast, trusted and enjoyable.
      </p>

    </div>

  </section>

  {/* ================= WHY CHOOSE US ================= */}

<section className="why-section">

  <div className="section-header">

    <span className="section-title">
      WHY CHOOSE AUTOTRADEHUB
    </span>

    <h2>
      We Make Buying Cars Easy,
      <br />
      Safe & Reliable
    </h2>

    <p>
      We don't just sell vehicles. We build trust, create confidence,
      and deliver premium automobile experiences for every customer.
    </p>

  </div>

  <div className="why-grid">

    <div className="why-card">

      <div className="why-icon">
        🚗
      </div>

      <h3>Premium Vehicles</h3>

      <p>
        Every vehicle is carefully inspected before appearing on our platform.
      </p>

    </div>

    <div className="why-card">

      <div className="why-icon">
        🤝
      </div>

      <h3>Trusted Dealers</h3>

      <p>
        Buy confidently from verified dealerships with transparent pricing.
      </p>

    </div>

    <div className="why-card">

      <div className="why-icon">
        💰
      </div>

      <h3>Affordable Prices</h3>

      <p>
        Competitive prices without compromising quality or customer service.
      </p>

    </div>

    <div className="why-card">

      <div className="why-icon">
        ⚡
      </div>

      <h3>Fast Process</h3>

      <p>
        Search, compare and book your next vehicle within minutes.
      </p>

    </div>

  </div>

</section>



{/* ================= STATISTICS ================= */}

<section className="stats-section">

  <div className="stat-box">

    <h2>500+</h2>

    <p>Vehicles Available</p>

  </div>

  <div className="stat-box">

    <h2>300+</h2>

    <p>Happy Customers</p>

  </div>

  <div className="stat-box">

    <h2>25+</h2>

    <p>Trusted Dealers</p>

  </div>

  <div className="stat-box">

    <h2>24/7</h2>

    <p>Customer Support</p>

  </div>

</section>



{/* ================= TEAM ================= */}

<section className="team-section">

  <div className="section-header">

    <span className="section-title">
      OUR TEAM
    </span>

    <h2>
      Meet The Experts
    </h2>

    <p>
      Passionate professionals dedicated to making your car buying experience exceptional.
    </p>

  </div>

  <div className="team-grid">

    <div className="team-card">

      <img src={img} alt="CEO" />

      <h3>John Anderson</h3>

      <span>Chief Executive Officer</span>

      <p>
        Leads AutoTradeHub with years of automotive and technology experience.
      </p>

    </div>

    <div className="team-card">

      <img src={img2} alt="Manager" />

      <h3>Sarah Williams</h3>

      <span>Sales Director</span>

      <p>
        Helping customers find the perfect vehicle every single day.
      </p>

    </div>

    <div className="team-card">

      <img src={img3} alt="Support" />

      <h3>Michael Brown</h3>

      <span>Customer Support</span>

      <p>
        Ensuring every customer enjoys a smooth buying journey.
      </p>

    </div>

  </div>

</section>



{/* ================= TESTIMONIALS ================= */}

<section className="testimonial-section">

  <div className="section-header">

    <span className="section-title">
      TESTIMONIALS
    </span>

    <h2>
      What Customers Say
    </h2>

  </div>

  <div className="testimonial-grid">

    <div className="testimonial-card">

      <p>
        "AutoTradeHub made buying my first vehicle incredibly easy. Everything was transparent and professional."
      </p>

      <h4>— David James</h4>

    </div>

    <div className="testimonial-card">

      <p>
        "Excellent customer support and quality vehicles. Highly recommended."
      </p>

      <h4>— Esther Williams</h4>

    </div>

    <div className="testimonial-card">

      <p>
        "The best automobile marketplace I've ever used. Fast, secure and trustworthy."
      </p>

      <h4>— Michael Peters</h4>

    </div>

  </div>

</section>

{/* ================= CUSTOMER PROMISE ================= */}

<section className="promise-section">

  <div className="section-header">

    <span className="section-title">
      OUR PROMISE
    </span>

    <h2>
      We're Committed To Excellence
    </h2>

    <p>
      Everything we do is focused on making your automobile journey smooth,
      secure and enjoyable.
    </p>

  </div>

  <div className="promise-grid">

    <div className="promise-card">

      <h3>Quality Assurance</h3>

      <p>
        Every listed vehicle undergoes careful verification before reaching
        our marketplace.
      </p>

    </div>

    <div className="promise-card">

      <h3>Secure Transactions</h3>

      <p>
        Your privacy and security remain our highest priority throughout every
        transaction.
      </p>

    </div>

    <div className="promise-card">

      <h3>Customer First</h3>

      <p>
        We listen to our customers and continually improve our services to meet
        their expectations.
      </p>

    </div>

    <div className="promise-card">

      <h3>Trusted Marketplace</h3>

      <p>
        We work with reliable dealers to ensure every customer buys with
        confidence.
      </p>

    </div>

  </div>

</section>



{/* ================= FAQ ================= */}

<section className="faq-section">

  <div className="section-header">

    <span className="section-title">
      FAQ
    </span>

    <h2>
      Frequently Asked Questions
    </h2>

  </div>

  <div className="faq-container">

    <div className="faq-item">

      <h3>Are all vehicles inspected?</h3>

      <p>
        Yes. Every vehicle listed on AutoTradeHub is reviewed before appearing on
        our marketplace.
      </p>

    </div>

    <div className="faq-item">

      <h3>Can I contact sellers directly?</h3>

      <p>
        Absolutely. AutoTradeHub connects buyers directly with verified sellers for
        quick communication.
      </p>

    </div>

    <div className="faq-item">

      <h3>Can I book a vehicle online?</h3>

      <p>
        Yes. You can reserve a vehicle through the Book Now feature before
        completing the purchase.
      </p>

    </div>

  </div>

</section>



{/* ================= CALL TO ACTION ================= */}

<section className="about-cta">

  <div className="cta-content">

    <h2>
      Find Your Next Dream Car Today
    </h2>

    <p>
      Explore hundreds of premium vehicles from trusted dealerships across
      Nigeria and discover the perfect ride for you.
    </p>

    <button
      className="cta-btn"
      onClick={() => nav("/garage")}
    >
      Browse Garage
    </button>

  </div>

</section>
</>
  );
}

export default About;