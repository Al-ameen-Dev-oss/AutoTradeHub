
import {
  FaCar,
  FaHandshake,
  FaAward,
  FaUsers,
  FaArrowRight,
  FaShieldAlt,
  FaBolt,
  FaHeadset,
  FaCheckCircle,
  FaEye,
  FaBullseye,
  FaStar,
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";

import image from "../assets/images/Auto9.jpg";
import img from "../assets/images/Team1.png";
import img2 from "../assets/images/Team2.png";
import img3 from "../assets/images/Team3.jpg";
import img1 from "../assets/images/Auto1.png";

import "../Styles/About.css";

function About() {
  const nav = useNavigate();

  const reasons = [
    {
      icon: <FaCar />,
      title: "Quality Vehicles",
      text: "Discover carefully presented vehicles with detailed information to help you make informed decisions.",
    },
    {
      icon: <FaHandshake />,
      title: "Trusted Connections",
      text: "Connect with sellers and dealerships through a marketplace designed around confidence and transparency.",
    },
    {
      icon: <FaShieldAlt />,
      title: "Secure Experience",
      text: "We prioritize a reliable platform experience and clear communication throughout your journey.",
    },
    {
      icon: <FaBolt />,
      title: "Simple Process",
      text: "Search, compare and explore available vehicles without unnecessary complications.",
    },
  ];

  const promises = [
    {
      title: "Quality Assurance",
      text: "We aim to make vehicle information clear and useful so customers can make confident decisions.",
    },
    {
      title: "Customer Satisfaction",
      text: "Our platform is designed to make every interaction straightforward and convenient.",
    },
    {
      title: "Transparency",
      text: "We believe clear information and honest communication should be at the centre of every transaction.",
    },
    {
      title: "Continuous Improvement",
      text: "We continually work towards improving the platform and the experience we provide.",
    },
  ];

  const faqs = [
    {
      question: "What is AutoTradeHub?",
      answer:
        "AutoTradeHub is an automobile marketplace designed to connect people with vehicle listings and make discovering cars easier.",
    },
    {
      question: "Can I browse vehicles without an account?",
      answer:
        "You can explore the available vehicle listings through the Garage section. Some platform features may require an account.",
    },
    {
      question: "How can I contact AutoTradeHub?",
      answer:
        "You can reach us through the Contact page. Send us your enquiry and our team can assist you.",
    },
    {
      question: "Can I book a vehicle online?",
      answer:
        "Yes. Where booking is available, you can use the booking feature to submit a reservation request.",
    },
  ];

  return (
    <main className="about-page">

      {/* HERO */}
      <section className="about-hero">
        <div className="about-container about-hero-grid">

          <div className="about-hero-content">
            <span className="about-eyebrow">
              ABOUT AUTOTRADEHUB
            </span>

            <h1>
              More Than A Car Marketplace.
              <span> We Build Trust.</span>
            </h1>

            <p>
              AutoTradeHub connects buyers and sellers through a modern
              automobile marketplace where convenience, transparency and
              quality come first. Whether you're searching for your first
              vehicle or upgrading to your dream car, we're here to make
              the journey easier.
            </p>

            <div className="about-hero-actions">
              <button
                className="about-primary-btn"
                onClick={() => nav("/garage")}
              >
                Explore Vehicles
                <FaArrowRight />
              </button>

              <button
                className="about-secondary-btn"
                onClick={() => nav("/contact")}
              >
                Contact Us
              </button>
            </div>

            <div className="about-hero-note">
              <FaCheckCircle />
              <span>Making automobile discovery simpler.</span>
            </div>
          </div>

          <div className="about-hero-visual">
            <div className="about-hero-image">
              <img src={image} alt="AutoTradeHub vehicle showcase" />
            </div>

            <div className="about-image-label">
              <span className="about-label-icon">
                <FaCar />
              </span>

              <div>
                <strong>Drive With Confidence</strong>
                <small>Your journey starts here.</small>
              </div>
            </div>

            <div className="about-visual-decoration"></div>
          </div>

        </div>
      </section>

      {/* STORY */}
      <section className="about-story about-container">

        <div className="about-story-image">
          <img src={img1} alt="Automobile marketplace" />

          <div className="about-story-image-overlay">
            <span>Driven by innovation</span>
          </div>
        </div>

        <div className="about-story-content">
          <span className="about-eyebrow">OUR STORY</span>

          <h2>
            Driving The Future
            <span> Of Automobile Shopping.</span>
          </h2>

          <p>
            AutoTradeHub started with a simple belief: finding and
            purchasing a vehicle should not be unnecessarily stressful.
            Buyers need access to useful information, convenient discovery
            and better connections with sellers.
          </p>

          <p>
            Our goal is to bring these experiences together through a
            digital automobile marketplace that makes exploring vehicles
            easier and more convenient.
          </p>

          <div className="about-story-points">
            <div>
              <FaCheckCircle />
              <span>Convenient vehicle discovery</span>
            </div>

            <div>
              <FaCheckCircle />
              <span>Clear vehicle information</span>
            </div>

            <div>
              <FaCheckCircle />
              <span>Customer-focused experience</span>
            </div>
          </div>

          <button
            className="about-text-link"
            onClick={() => nav("/garage")}
          >
            Discover our garage <FaArrowRight />
          </button>
        </div>

      </section>

      {/* MISSION AND VISION */}
      <section className="about-purpose">
        <div className="about-container">

          <div className="about-section-heading">
            <span className="about-eyebrow">WHAT DRIVES US</span>
            <h2>Our Purpose & Direction</h2>
            <p>
              The principles behind our platform and the future we are
              working towards.
            </p>
          </div>

          <div className="about-purpose-grid">

            <article className="about-purpose-card">
              <div className="about-purpose-icon">
                <FaBullseye />
              </div>

              <span>01 / OUR MISSION</span>

              <h3>Making Every Journey Easier</h3>

              <p>
                To simplify vehicle discovery and buying through
                technology while promoting transparency, convenience
                and excellent customer service.
              </p>
            </article>

            <article className="about-purpose-card">
              <div className="about-purpose-icon">
                <FaEye />
              </div>

              <span>02 / OUR VISION</span>

              <h3>A Better Automotive Future</h3>

              <p>
                To become a leading digital automobile marketplace
                where discovering and connecting over vehicles is
                simple, convenient and reliable.
              </p>
            </article>

          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="about-why about-container">

        <div className="about-section-heading">
          <span className="about-eyebrow">WHY AUTOTRADEHUB</span>

          <h2>
            A Smarter Way To
            <span> Explore Vehicles.</span>
          </h2>

          <p>
            We combine technology and convenience to create a better
            automobile marketplace experience.
          </p>
        </div>

        <div className="about-reasons-grid">
          {reasons.map((item, index) => (
            <article className="about-reason-card" key={item.title}>
              <span className="about-card-number">
                0{index + 1}
              </span>

              <div className="about-reason-icon">
                {item.icon}
              </div>

              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>

      </section>

      {/* STATS */}
      <section className="about-stats">
        <div className="about-container about-stats-grid">

          <div className="about-stat">
            <FaCar />
            <h3>500+</h3>
            <p>Vehicles Listed</p>
          </div>

          <div className="about-stat">
            <FaUsers />
            <h3>300+</h3>
            <p>Happy Customers</p>
          </div>

          <div className="about-stat">
            <FaHandshake />
            <h3>25+</h3>
            <p>Dealers</p>
          </div>

          <div className="about-stat">
            <FaHeadset />
            <h3>24/7</h3>
            <p>Support</p>
          </div>

        </div>
      </section>

      {/* TEAM */}
      <section className="about-team about-container">

        <div className="about-section-heading">
          <span className="about-eyebrow">THE PEOPLE BEHIND IT</span>
          <h2>Meet Our Team</h2>
          <p>
            A team committed to building a better automobile marketplace
            experience.
          </p>
        </div>

        <div className="about-team-grid">

          <article className="about-team-card">
            <div className="about-team-image">
              <img src={img} alt="John Anderson" />
            </div>

            <h3>John Anderson</h3>
            <span>Chief Executive Officer</span>
            <p>
              Leading the vision and direction of AutoTradeHub.
            </p>
          </article>

          <article className="about-team-card">
            <div className="about-team-image">
              <img src={img2} alt="Sarah Williams" />
            </div>

            <h3>Sarah Williams</h3>
            <span>Sales Director</span>
            <p>
              Focused on creating meaningful customer connections.
            </p>
          </article>

          <article className="about-team-card">
            <div className="about-team-image">
              <img src={img3} alt="Michael Brown" />
            </div>

            <h3>Michael Brown</h3>
            <span>Customer Support</span>
            <p>
              Helping customers enjoy a smooth platform experience.
            </p>
          </article>

        </div>
      </section>

      {/* CUSTOMER PROMISE */}
      <section className="about-promise">
        <div className="about-container">

          <div className="about-section-heading">
            <span className="about-eyebrow">OUR COMMITMENT</span>
            <h2>What We Stand For</h2>
            <p>
              Every detail matters when it comes to building a better
              experience for our customers.
            </p>
          </div>

          <div className="about-promise-grid">
            {promises.map((item, index) => (
              <article className="about-promise-card" key={item.title}>
                <span>0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="about-testimonials about-container">

        <div className="about-section-heading">
          <span className="about-eyebrow">CUSTOMER EXPERIENCES</span>
          <h2>What People Say</h2>
        </div>

        <div className="about-testimonial-grid">

          <article className="about-testimonial-card">
            <div className="about-stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <FaStar key={star} />
              ))}
            </div>

            <p>
              "AutoTradeHub made exploring available vehicles much
              easier. The experience was simple and convenient."
            </p>

            <h4>David James</h4>
            <span>Customer</span>
          </article>

          <article className="about-testimonial-card">
            <div className="about-stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <FaStar key={star} />
              ))}
            </div>

            <p>
              "I enjoyed how easy it was to navigate the platform and
              explore different vehicles."
            </p>

            <h4>Esther Williams</h4>
            <span>Customer</span>
          </article>

          <article className="about-testimonial-card">
            <div className="about-stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <FaStar key={star} />
              ))}
            </div>

            <p>
              "A convenient platform for anyone looking to explore
              automobile listings."
            </p>

            <h4>Michael Peters</h4>
            <span>Customer</span>
          </article>

        </div>
      </section>

      {/* FAQ */}
      <section className="about-faq">
        <div className="about-container">

          <div className="about-section-heading">
            <span className="about-eyebrow">NEED HELP?</span>
            <h2>Frequently Asked Questions</h2>
            <p>
              A few answers to help you understand AutoTradeHub.
            </p>
          </div>

          <div className="about-faq-list">
            {faqs.map((faq, index) => (
              <details
                className="about-faq-item"
                key={faq.question}
                open={index === 0}
              >
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="about-cta about-container">
        <div className="about-cta-content">
          <span className="about-eyebrow">YOUR NEXT JOURNEY STARTS HERE</span>

          <h2>
            Ready To Find Your
            <span> Next Dream Car?</span>
          </h2>

          <p>
            Explore our garage, discover available vehicles and take
            the next step towards finding the right car for you.
          </p>

          <button
            className="about-primary-btn"
            onClick={() => nav("/garage")}
          >
            Browse Vehicles
            <FaArrowRight />
          </button>
        </div>
      </section>

    </main>
  );
}

export default About;
