
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FaArrowRight,
  FaCar,
  FaGem,
  FaTruck,
  FaShieldAlt,
  FaHeadset,
  FaCalendarCheck,
  FaCheckCircle,
  FaStar,
} from "react-icons/fa";

import { IoCarSport } from "react-icons/io5";

import img from "../assets/images/Auto.png";
import img1 from "../assets/images/Auto1.png";
import img2 from "../assets/images/Auto8.jpg";

import CarCard from "../Components/CarCard";
import { GetCars } from "../Services/Garage";
import Slider from "../Layout/Slider";

import "../Styles/Home.css";

function Home() {
  const nav = useNavigate();

  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const data = await GetCars();
        setCars(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Unable to load vehicles:", error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCars();
  }, []);

  const categories = [
    {
      name: "SUV",
      description: "Powerful family vehicles with comfort and performance.",
      icon: FaTruck,
      color: "blue",
    },
    {
      name: "Sedan",
      description: "Elegant vehicles designed for everyday driving.",
      icon: FaCar,
      color: "yellow",
    },
    {
      name: "Sports",
      description: "High-performance vehicles for driving enthusiasts.",
      icon: IoCarSport,
      color: "red",
    },
    {
      name: "Luxury",
      description: "Premium automobiles with exceptional comfort.",
      icon: FaGem,
      color: "purple",
    },
  ];

  const benefits = [
    {
      icon: FaShieldAlt,
      title: "Trusted Vehicles",
      description:
        "Explore vehicles from trusted dealers and make informed decisions.",
    },
    {
      icon: FaCheckCircle,
      title: "Quality Experience",
      description:
        "Find vehicles that match your preferences and expectations.",
    },
    {
      icon: FaCalendarCheck,
      title: "Easy Booking",
      description:
        "Reserve your preferred vehicle through a convenient booking process.",
    },
    {
      icon: FaHeadset,
      title: "Customer Support",
      description:
        "Get assistance whenever you need help using our platform.",
    },
  ];

  const reviews = [
    {
      name: "David",
      message:
        "Finding my preferred vehicle was simple. The browsing experience was smooth and convenient.",
    },
    {
      name: "Sarah",
      message:
        "I really enjoyed the vehicle previews and the straightforward booking experience.",
    },
    {
      name: "Michael",
      message:
        "A clean platform with an easy way to explore different vehicles.",
    },
  ];

  if (loading) {
    return (
      <div className="home-loading">
        <div className="home-loader">
          <div className="home-spinner" />
          <img src={img} alt="AutoTradeHub" />
        </div>
        <p>Preparing your experience...</p>
      </div>
    );
  }

  return (
    <>
      <Slider />

      <main className="home">

        {/* Welcome header */}
        <header className="home-header">
          <div>
            <span className="home-eyebrow">WELCOME TO AUTOTRADEHUB</span>

            <h1>
              Your next journey <span>starts here.</span>
            </h1>

            <p>
              Discover quality vehicles, explore your options and find
              the right ride for your lifestyle.
            </p>
          </div>

          <button
            className="browse-btn"
            onClick={() => nav("/garage")}
          >
            Browse Garage <FaArrowRight />
          </button>
        </header>

        {/* Hero */}
        <section className="hero">
          <div className="hero-left">
            <span className="hero-badge">
              <span className="hero-badge-dot" />
              YOUR AUTOMOTIVE DESTINATION
            </span>

            <h2>
              Discover Your
              <span> Next Dream Car.</span>
            </h2>

            <p>
              Explore a collection of luxury vehicles, SUVs, sedans and
              sports cars. Compare your options and discover a better
              way to find your next vehicle.
            </p>

            <div className="hero-actions">
              <button
                className="primary-btn"
                onClick={() => nav("/garage")}
              >
                Explore Vehicles <FaArrowRight />
              </button>

              <button
                className="secondary-btn"
                onClick={() => nav("/about")}
              >
                Discover More
              </button>
            </div>

            <div className="hero-trust">
              <span><FaCheckCircle /> Easy vehicle discovery</span>
              <span><FaCheckCircle /> Convenient booking</span>
            </div>
          </div>

          <div className="hero-right">
            <div className="hero-image-glow" />

            <img
              src={img1}
              alt="Featured automobile"
            />

            <div className="hero-image-label">
              <span className="hero-label-icon">
                <FaCar />
              </span>

              <div>
                <strong>Find Your Perfect Ride</strong>
                <small>Explore our vehicle collection</small>
              </div>
            </div>
          </div>
        </section>

        {/* Statistics */}
        <section className="stats">
          <div className="stat-card">
            <span className="stat-icon"><FaCar /></span>
            <div>
              <h3>500+</h3>
              <span>Vehicles</span>
            </div>
          </div>

          <div className="stat-card">
            <span className="stat-icon"><FaShieldAlt /></span>
            <div>
              <h3>120+</h3>
              <span>Dealers</span>
            </div>
          </div>

          <div className="stat-card">
            <span className="stat-icon"><FaStar /></span>
            <div>
              <h3>2K+</h3>
              <span>Customers</span>
            </div>
          </div>

          <div className="stat-card">
            <span className="stat-icon"><FaHeadset /></span>
            <div>
              <h3>24/7</h3>
              <span>Support</span>
            </div>
          </div>
        </section>

        {/* Featured vehicles */}
        <section className="featured">
          <div className="section-title">
            <div>
              <span className="section-eyebrow">OUR COLLECTION</span>
              <h2>Featured Vehicles</h2>
              <p>
                Explore some of the vehicles available on AutoTradeHub.
              </p>
            </div>

            <button
              className="view-btn"
              onClick={() => nav("/garage")}
            >
              View All <FaArrowRight />
            </button>
          </div>

          {cars.length > 0 ? (
            <div className="featured-grid">
              {cars.slice(0, 3).map((car) => (
                <CarItem key={car.id} car={car} />
              ))}
            </div>
          ) : (
            <div className="home-empty">
              <FaCar />
              <h3>No vehicles available yet</h3>
              <p>Please check back later for new arrivals.</p>
            </div>
          )}
        </section>

        {/* Categories */}
        <section className="categories">
          <div className="section-title">
            <div>
              <span className="section-eyebrow">EXPLORE YOUR OPTIONS</span>
              <h2>Browse By Category</h2>
              <p>
                Find a vehicle that matches your needs and lifestyle.
              </p>
            </div>
          </div>

          <div className="category-grid">
            {categories.map((category) => {
              const Icon = category.icon;

              return (
                <button
                  key={category.name}
                  className="category-card"
                  onClick={() => nav("/garage")}
                >
                  <div className={`category-icon ${category.color}`}>
                    <Icon />
                  </div>

                  <h3>{category.name}</h3>
                  <p>{category.description}</p>

                  <span className="category-explore">
                    Explore category <FaArrowRight />
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Why choose us */}
        <section className="why-us">
          <div className="section-title">
            <div>
              <span className="section-eyebrow">THE AUTOTRADEHUB ADVANTAGE</span>
              <h2>Why Choose AutoTradeHub?</h2>
              <p>
                Everything you need for a convenient vehicle discovery
                experience.
              </p>
            </div>
          </div>

          <div className="why-grid">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <div className="why-card" key={benefit.title}>
                  <div className="why-icon">
                    <Icon />
                  </div>

                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* About */}
        <section className="about-home">
          <div className="about-left">
            <div className="about-image-frame">
              <img
                src={img2}
                alt="AutoTradeHub vehicle collection"
              />

              <div className="about-image-caption">
                <FaCar />
                <span>Discover more possibilities</span>
              </div>
            </div>
          </div>

          <div className="about-right">
            <span className="section-eyebrow">ABOUT AUTOTRADEHUB</span>

            <h2>
              A Smarter Way to Discover Your Next Vehicle.
            </h2>

            <p>
              AutoTradeHub connects vehicle enthusiasts and customers
              with automobile dealers through a convenient digital
              marketplace. Whether you are exploring luxury vehicles,
              family SUVs, sports cars or everyday rides, our platform
              helps you discover available options with ease.
            </p>

            <p>
              We are focused on making vehicle discovery and booking
              simpler, more accessible and more convenient.
            </p>

            <button
              className="primary-btn"
              onClick={() => nav("/about")}
            >
              Learn About Us <FaArrowRight />
            </button>
          </div>
        </section>

        {/* Latest arrivals */}
        <section className="latest">
          <div className="section-title">
            <div>
              <span className="section-eyebrow">FRESH ON THE PLATFORM</span>
              <h2>Latest Arrivals</h2>
              <p>
                Take a look at recently added vehicles.
              </p>
            </div>

            <button
              className="view-btn"
              onClick={() => nav("/garage")}
            >
              Explore Garage <FaArrowRight />
            </button>
          </div>

          {cars.length > 3 ? (
            <div className="featured-grid">
              {cars.slice(3, 6).map((car) => (
                <CarItem key={car.id} car={car} />
              ))}
            </div>
          ) : (
            <div className="home-empty">
              <FaCar />
              <h3>More arrivals coming soon</h3>
              <p>Visit the garage to explore available vehicles.</p>
            </div>
          )}
        </section>

        {/* Testimonials */}
        <section className="reviews">
          <div className="section-title">
            <div>
              <span className="section-eyebrow">CUSTOMER EXPERIENCES</span>
              <h2>What People Say</h2>
              <p>
                Discover what customers appreciate about the platform.
              </p>
            </div>
          </div>

          <div className="review-grid">
            {reviews.map((review) => (
              <div className="review-card" key={review.name}>
                <div className="review-stars">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <FaStar key={star} />
                  ))}
                </div>

                <p>"{review.message}"</p>

                <div className="review-person">
                  <div className="review-avatar">
                    {review.name.charAt(0)}
                  </div>

                  <strong>{review.name}</strong>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Call to action */}
        <section className="cta">
          <div className="cta-content">
            <span>YOUR NEXT RIDE IS WAITING</span>

            <h2>Ready to Find Your Dream Car?</h2>

            <p>
              Explore the garage, discover available vehicles and
              take the next step towards your preferred ride.
            </p>

            <button
              className="cta-btn"
              onClick={() => nav("/garage")}
            >
              Start Exploring <FaArrowRight />
            </button>
          </div>
        </section>

      </main>
    </>
  );
}

function CarItem({ car }) {
  const videoRef = useRef(null);

  const handleEnter = () => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  };

  const handleLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <CarCard
      card={car}
      videoRef={videoRef}
      mouseEnter={handleEnter}
      mouseLeave={handleLeave}
    />
  );
}

export default Home;
