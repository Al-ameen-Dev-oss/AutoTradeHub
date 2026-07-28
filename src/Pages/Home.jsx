import { useEffect, useRef, useState } from "react";
import { FaArrowRight, FaCar, FaGem, FaTruck } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import img from "../assets/images/Auto.png";
import img1 from "../assets/images/Auto1.png";
import img2 from "../assets/images/Auto8.jpg";

import CarCard from "../Components/CarCard";
import { GetCars } from "../Services/Garage";

import "../Styles/Home.css";
import { IoCarSport } from "react-icons/io5";
import Slider from "../Layout/Slider";

function Home() {
  const nav = useNavigate();

  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const data = await GetCars();
        setCars(data);
      } catch (error) {
        console.log(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCars();
  }, []);

  if (loading) {
    return (
      <>
        
        <div className="flex items-center justify-center min-h-screen">
          <div className="relative w-16 h-16">

            {/* Spinner */}
            <div className="w-16 h-16 border-4 border-purple-700 border-t-transparent rounded-full animate-spin"></div>

            <img
              src={img}
              alt="Logo"
              className="absolute top-1/2 left-1/2 w-8 h-8 -translate-x-1/2 -translate-y-1/2 rounded-full object-contain bg-white p-1"
            />

          </div>
        </div>
      </>

    );
  }

  return (
    <>
    <Slider />
      <div className="home">

        {/* Header */}

        <header className="home-header">

          <div>

            <h1>Welcome Back 👋</h1>

            <p>
              Find premium vehicles from trusted dealers across Nigeria.
            </p>

          </div>

          <button
            className="browse-btn"
            onClick={() => nav("/garage")}
          >
            Browse Garage
            <FaArrowRight />
          </button>

        </header>

        {/* Hero */}

        <section className="hero">

          <div className="hero-left">

            <span className="hero-badge">
              AutoTradeHub Premium
            </span>

            <h2>
              Discover Your
              <span> Next Dream Car</span>
            </h2>

            <p>
              Explore luxury, SUV, sedan, sports and electric vehicles from
              verified dealers. Compare prices, preview vehicles and book
              your favourite ride with confidence.
            </p>

            <div className="hero-actions">

              <button
                className="primary-btn"
                onClick={() => nav("/garage")}
              >
                Explore Cars
              </button>

              <button
                className="secondary-btn"
                onClick={() => nav("/about")}
              >
                Learn More
              </button>

            </div>

          </div>

          <div className="hero-right">

            {/* Replace this image later */}

            <img
              src={img1}
              alt="Hero"
            />

          </div>

        </section>

        {/* Statistics */}

        <section className="stats">

          <div className="stat-card">

            <h3>500+</h3>

            <span>Vehicles</span>

          </div>

          <div className="stat-card">

            <h3>120+</h3>

            <span>Verified Dealers</span>

          </div>

          <div className="stat-card">

            <h3>2K+</h3>

            <span>Happy Customers</span>

          </div>

          <div className="stat-card">

            <h3>24/7</h3>

            <span>Support</span>

          </div>

        </section>

        {/* Featured Cars */}

        <section className="featured">

          <div className="section-title">

            <div>

              <h2>Featured Vehicles</h2>

              <p>
                Hand-picked premium automobiles available today.
              </p>

            </div>

            <button
              className="view-btn"
              onClick={() => nav("/garage")}
            >
              View All
              <FaArrowRight />
            </button>

          </div>

          <div className="featured-grid">

            {cars.slice(0, 3).map((car) => (
              <CarItem
                key={car.id}
                car={car}
              />
            ))}

          </div>

        </section>

      </div>

      {/* Browse Categories */}

      <section className="categories">

        <div className="section-title">

          <div>
            <h2>Browse By Category</h2>

            <p>
              Choose the vehicle type that perfectly matches your lifestyle.
            </p>
          </div>

        </div>

        <div className="category-grid">

          <div
            className="category-card"
            onClick={() => nav("/garage")}
          >
            <div className="category-icon"><FaTruck /></div>

            <h3>SUV</h3>

            <p>
              Powerful family vehicles with comfort and performance.
            </p>

          </div>

          <div
            className="category-card"
            onClick={() => nav("/garage")}
          >
            <div className="category-icon-1"><FaCar /></div>

            <h3>Sedan</h3>

            <p>
              Elegant cars built for everyday driving and comfort.
            </p>

          </div>

          <div
            className="category-card"
            onClick={() => nav("/garage")}
          >
            <div className="category-icon-2"><IoCarSport /></div>

            <h3>Sports</h3>

            <p>
              High-performance cars for speed enthusiasts.
            </p>

          </div>

          <div
            className="category-card"
            onClick={() => nav("/garage")}
          >
            <div className="category-icon-3"><FaGem /></div>

            <h3>Luxury</h3>

            <p>
              Premium automobiles with world-class comfort.
            </p>

          </div>

        </div>

      </section>

      {/* Why Choose AutoHub */}

      <section className="why-us">

        <div className="section-title">

          <div>

            <h2>Why Choose AutoTradeHub?</h2>

            <p>
              We make buying your next vehicle simple, safe and enjoyable.
            </p>

          </div>

        </div>

        <div className="why-grid">

          <div className="why-card">

            <h3>Verified Dealers</h3>

            <p>
              Every dealer is carefully verified before listing vehicles.
            </p>

          </div>

          <div className="why-card">

            <h3>Premium Vehicles</h3>

            <p>
              Browse quality inspected vehicles from trusted sellers.
            </p>

          </div>

          <div className="why-card">

            <h3>Easy Booking</h3>

            <p>
              Reserve your preferred vehicle with just a few clicks.
            </p>

          </div>

          <div className="why-card">

            <h3>24/7 Support</h3>

            <p>
              Our support team is always available whenever you need help.
            </p>

          </div>

        </div>

      </section>

      {/* About */}

      <section className="about-home">

        <div className="about-left">

          <img
            src={img2}
            alt="AutoHub"
          />

        </div>

        <div className="about-right">

          <span>ABOUT AUTOTRADEHUB</span>

          <h2>
            Nigeria's Trusted Automobile Marketplace
          </h2>

          <p>
            AutoTradeHub connects buyers with trusted automobile dealers across
            Nigeria. Whether you're looking for a luxury sedan, family SUV,
            sports car or affordable daily ride, our platform makes searching,
            comparing and booking vehicles effortless.
          </p>

          <button
            className="primary-btn"
            onClick={() => nav("/about")}
          >
            Read More
          </button>

        </div>

      </section>

      {/* Latest Vehicles */}

      <section className="latest">

        <div className="section-title">

          <div>

            <h2>Latest Arrivals</h2>

            <p>
              Recently added premium vehicles.
            </p>

          </div>

        </div>

        <div className="featured-grid">

          {cars.slice(3, 6).map((car) => (
            <CarItem
              key={car.id}
              car={car}
            />
          ))}

        </div>

      </section>

      {/* Testimonials */}

      <section className="reviews">

        <div className="section-title">

          <div>

            <h2>What Our Customers Say</h2>

            <p>
              Trusted by thousands of happy customers.
            </p>

          </div>

        </div>

        <div className="review-grid">

          <div className="review-card">

            <h4>⭐⭐⭐⭐⭐</h4>

            <p>
              "Buying my first SUV through AutoHub was smooth and stress-free."
            </p>

            <span>— David</span>

          </div>

          <div className="review-card">

            <h4>⭐⭐⭐⭐⭐</h4>

            <p>
              "The vehicle previews and booking process were excellent."
            </p>

            <span>— Sarah</span>

          </div>

          <div className="review-card">

            <h4>⭐⭐⭐⭐⭐</h4>

            <p>
              "Professional dealers and amazing customer service."
            </p>

            <span>— Michael</span>

          </div>

        </div>

      </section>

      {/* CTA */}

      <section className="cta">

        <h2>Ready To Find Your Dream Car?</h2>

        <p>
          Explore hundreds of verified vehicles and drive home your next car today.
        </p>

        <button
          className="primary-btn"
          onClick={() => nav("/garage")}
        >
          Start Browsing
        </button>

      </section>
    </>
  );
}

function CarItem({ car }) {
  const videoRef = useRef(null);

  const handleEnter = () => {
    if (videoRef.current) {
      videoRef.current.play();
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