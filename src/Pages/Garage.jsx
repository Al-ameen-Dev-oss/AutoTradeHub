
import { useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import {
  FaCar,
  FaShieldAlt,
  FaHeadset,
  FaCheckCircle,
  FaArrowRight,
  FaSearch,
  FaAward,
  FaTags,
} from "react-icons/fa";

import img from "../assets/images/Auto.png";
import img2 from "../assets/images/Auto10.png";

import CarCard from "../Components/CarCard";
import { GetCars, SearchCars } from "../Services/Garage";

import "../Styles/Garage.css";

function Garage() {
  const [searchParams] = useSearchParams();
  const q = searchParams.get("q") || "";

  const nav = useNavigate();

  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const collectionRef = useRef(null);

  useEffect(() => {
    const fetchCars = async () => {
      try {
        setLoading(true);

        let data;

        if (q.trim()) {
          data = await SearchCars(q);
        } else {
          data = await GetCars();
        }

        setCars(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Unable to fetch vehicles:", error);
        setCars([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCars();
  }, [q]);

  const exploreCollection = () => {
    collectionRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  if (loading) {
    return (
      <div className="garage-loading">
        <div className="garage-loader">
          <div className="garage-spinner"></div>

          <img src={img} alt="AutoTradeHub" />
        </div>

        <p>Loading our vehicle collection...</p>
      </div>
    );
  }

  return (
    <div className="garage-page">

      {/* HERO */}

      <section className="garage-hero">
        <div className="garage-overlay"></div>

        <div className="garage-hero-content">

          <span className="garage-hero-tag">
            <FaCar />
            PREMIUM AUTOMOBILE COLLECTION
          </span>

          <h1>
            Discover Your
            <span> Perfect Ride.</span>
          </h1>

          <p>
            Explore a carefully selected collection of vehicles
            designed for every lifestyle. From everyday comfort
            to premium performance, your next journey starts here.
          </p>

          <div className="garage-hero-buttons">

            <button
              className="garage-primary-btn"
              onClick={exploreCollection}
            >
              Explore Collection
              <FaArrowRight />
            </button>

            <button
              className="garage-secondary-btn"
              onClick={() => nav("/about")}
            >
              Learn More
            </button>

          </div>

          <div className="garage-hero-note">
            <FaCheckCircle />
            Quality vehicles. Smarter journeys.
          </div>

        </div>
      </section>


      {/* STATISTICS */}

      <section className="garage-stats">

        <div className="garage-stat-box">
          <div className="garage-stat-icon">
            <FaCar />
          </div>

          <div>
            <h2>500+</h2>
            <p>Available Vehicles</p>
          </div>
        </div>

        <div className="garage-stat-box">
          <div className="garage-stat-icon">
            <FaShieldAlt />
          </div>

          <div>
            <h2>120+</h2>
            <p>Verified Dealers</p>
          </div>
        </div>

        <div className="garage-stat-box">
          <div className="garage-stat-icon">
            <FaHeadset />
          </div>

          <div>
            <h2>24/7</h2>
            <p>Customer Support</p>
          </div>
        </div>

        <div className="garage-stat-box">
          <div className="garage-stat-icon">
            <FaAward />
          </div>

          <div>
            <h2>100%</h2>
            <p>Quality Focused</p>
          </div>
        </div>

      </section>


      {/* INTRODUCTION */}

      <section className="garage-intro">

        <span className="garage-section-label">
          OUR COLLECTION
        </span>

        <h2>
          Built For Every Journey.
        </h2>

        <p>
          Whether you're searching for a reliable family SUV,
          a luxurious executive sedan, or a powerful sports car,
          AutoTradeHub makes discovering your next vehicle simple.
          Explore our collection and find a vehicle that matches
          your lifestyle.
        </p>

      </section>


      {/* VEHICLE COLLECTION */}

      <section
        className="garage-collection"
        ref={collectionRef}
        id="vehicle-collection"
      >

        <div className="garage-header">

          <div>
            <span className="garage-section-label">
              EXPLORE VEHICLES
            </span>

            <h2>
              {q
                ? `Results for "${q}"`
                : "Featured Vehicles"}
            </h2>

            <p>
              {cars.length} vehicle{cars.length !== 1 ? "s" : ""} available
            </p>
          </div>

          <div className="garage-collection-icon">
            {q ? <FaSearch /> : <FaCar />}
          </div>

        </div>


        {cars.length > 0 ? (

          <div className="garage-grid">

            {cars.map((car) => (
              <CarItem
                key={car.id}
                car={car}
              />
            ))}

          </div>

        ) : (

          <div className="garage-empty-state">

            <div className="garage-empty-icon">
              <FaSearch />
            </div>

            <h2>No Vehicles Found</h2>

            <p>
              We couldn't find any vehicles matching your search.
              Try another keyword or browse our complete collection.
            </p>

            {q && (
              <button
                className="garage-primary-btn"
                onClick={() => nav("/garage")}
              >
                View All Vehicles
                <FaArrowRight />
              </button>
            )}

          </div>

        )}

      </section>


      {/* WHY CHOOSE US */}

      <section className="garage-features">

        <div className="garage-feature-heading">

          <span className="garage-section-label">
            WHY AUTOTRADEHUB
          </span>

          <h2>
            A Better Way To Find Your Next Car.
          </h2>

          <p>
            We make discovering your next vehicle simple,
            convenient and reliable. Experience a platform
            designed around your needs.
          </p>

        </div>


        <div className="garage-feature-grid">

          <div className="garage-feature-card">
            <div className="garage-feature-icon">
              <FaCar />
            </div>

            <h3>Premium Vehicles</h3>

            <p>
              Explore a carefully selected collection
              of vehicles for different lifestyles.
            </p>
          </div>


          <div className="garage-feature-card">
            <div className="garage-feature-icon">
              <FaCheckCircle />
            </div>

            <h3>Verified Dealers</h3>

            <p>
              Discover listings from trusted dealerships
              and vehicle owners.
            </p>
          </div>


          <div className="garage-feature-card">
            <div className="garage-feature-icon">
              <FaTags />
            </div>

            <h3>Competitive Pricing</h3>

            <p>
              Explore vehicle options with pricing
              that suits different budgets.
            </p>
          </div>


          <div className="garage-feature-card">
            <div className="garage-feature-icon">
              <FaShieldAlt />
            </div>

            <h3>Secure Experience</h3>

            <p>
              Enjoy a platform designed to make
              your vehicle discovery experience easier.
            </p>
          </div>

        </div>

      </section>


      {/* SERVICES */}

      <section className="garage-services">

        <div className="garage-service-content">

          <span className="garage-section-label">
            OUR SERVICES
          </span>

          <h2>
            Everything You Need.
            <span> All In One Place.</span>
          </h2>

          <p>
            AutoTradeHub brings vehicle discovery and garage
            management together in one convenient platform.
            Find vehicles, explore available options and
            enjoy a smoother automotive experience.
          </p>

          <ul>
            <li>
              <FaCheckCircle />
              Explore available vehicles
            </li>

            <li>
              <FaCheckCircle />
              Discover different vehicle categories
            </li>

            <li>
              <FaCheckCircle />
              Convenient vehicle booking
            </li>

            <li>
              <FaCheckCircle />
              Easy access to vehicle information
            </li>

            <li>
              <FaCheckCircle />
              Dedicated customer support
            </li>
          </ul>

          <button
            className="garage-primary-btn"
            onClick={exploreCollection}
          >
            Browse Vehicles
            <FaArrowRight />
          </button>

        </div>


        <div className="garage-service-image">
          <img
            src={img2}
            alt="Premium automobile"
          />

          <div className="garage-image-label">
            <FaCheckCircle />
            Your journey starts here
          </div>
        </div>

      </section>


      {/* CALL TO ACTION */}

      <section className="garage-cta">

        <div className="garage-cta-content">

          <span className="garage-section-label">
            YOUR NEXT JOURNEY STARTS HERE
          </span>

          <h2>
            Ready To Find Your
            <span> Dream Car?</span>
          </h2>

          <p>
            Discover vehicles that match your lifestyle.
            Explore our collection and take the next step
            towards your perfect ride.
          </p>

          <button
            className="garage-cta-btn"
            onClick={exploreCollection}
          >
            Explore Our Collection
            <FaArrowRight />
          </button>

        </div>

      </section>

    </div>
  );
}


function CarItem({ car }) {
  const videoRef = useRef(null);

  const handleEnter = () => {
    videoRef.current?.play();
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

export default Garage;
