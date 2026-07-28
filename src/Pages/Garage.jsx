import { useContext, useEffect, useRef, useState } from "react";
import img from "../assets/images/Auto.png";
import img2 from "../assets/images/Auto10.png";


import CarCard from "../Components/CarCard";
import { GetCars, SearchCars } from "../Services/Garage";

import "../Styles/Home.css";
import { useNavigate, useSearchParams } from "react-router-dom";
import "../Styles/Garage.css";

function Garage() {
  const [searchParams] = useSearchParams();
  const q = searchParams.get("q") || "";
  const nav = useNavigate();

  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const fetchCars = async () => {
      try {
        setLoading(true);

        let data;

        if (q && q.trim() !== "") {
          data = await SearchCars(q);
        } else {
          data = await GetCars();
        }

        setCars(data);
      } catch (error) {
        console.log(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCars();
  }, [q]);

  if (loading) {
    return (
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
    );
  }

return (
<div className="garage-page">

    {/* ================= HERO ================= */}

    <section className="garage-hero">

        <div className="garage-overlay"></div>

        <div className="garage-hero-content">

            <span className="hero-tag">
                PREMIUM AUTOMOBILE COLLECTION
            </span>

            <h1>
                Discover Your
                <span> Perfect Ride</span>
            </h1>

            <p>
                Browse luxury, sports, SUVs and family vehicles from our
                carefully selected collection. Every automobile is inspected,
                verified and ready for its next owner.
            </p>

            <div className="hero-buttons">

                <button className="primary-btn">
                    Explore Collection
                </button>

                <button className="secondary-btn" onClick={() => nav("/about")}>
                  
                    Learn More
                </button>

            </div>

        </div>

    </section>



    {/* ================= STATS ================= */}

    <section className="garage-stats">

        <div className="stat-box">

            <h2>500+</h2>

            <p>Available Cars</p>

        </div>

        <div className="stat-box">

            <h2>120+</h2>

            <p>Verified Dealers</p>

        </div>

        <div className="stat-box">

            <h2>24/7</h2>

            <p>Customer Support</p>

        </div>

        <div className="stat-box">

            <h2>100%</h2>

            <p>Quality Assured</p>

        </div>

    </section>



    {/* ================= INTRO ================= */}

    <section className="garage-intro">

        <small>
            OUR COLLECTION
        </small>

        <h2>
            Built For Every Journey
        </h2>

        <p>

            Whether you're searching for a reliable family SUV,
            a luxurious executive sedan,
            or a powerful sports car,
            AutoHub provides a trusted marketplace
            with carefully selected premium vehicles.

            Every listing is verified to ensure
            quality, transparency and customer satisfaction.

        </p>

    </section>



    {/* ================= SEARCH RESULT ================= */}

    <section className="garage-header">

        <div>

            <h2>

                {q
                    ? `Search Results for "${q}"`
                    : "Featured Vehicles"}

            </h2>

            <p>

                {cars.length}

                {" "}vehicle{cars.length !== 1 && "s"}

                available

            </p>

        </div>

    </section>



    {/* ================= VEHICLE GRID ================= */}

    <section className="garage-grid">

        {
            cars.length > 0 ? (

                cars.map((car) => (

                    <CarItem
                        key={car.id}
                        car={car}
                    />

                ))

            ) : (

                <div className="empty-state">

                    <img
                        src={img}
                        alt="No Cars"
                    />

                    <h2>
                        No Vehicles Found
                    </h2>

                    <p>

                        We couldn't find any vehicles matching your search.

                        Try another keyword or browse our complete collection.

                    </p>

                </div>

            )
        }

    </section>

        {/* ================= WHY CHOOSE US ================= */}

    <section className="garage-features">

        <div className="feature-heading">

            <small>WHY AUTOHUB</small>

            <h2>Why Thousands Choose AutoHub</h2>

            <p>
                We make buying your next vehicle simple, secure and enjoyable.
                From verified listings to professional customer support,
                every step is designed with you in mind.
            </p>

        </div>

        <div className="feature-grid">

            <div className="feature-card">

                <div className="feature-icon">
                    🚘
                </div>

                <h3>Premium Vehicles</h3>

                <p>
                    Every automobile is professionally inspected before
                    appearing on our marketplace.
                </p>

            </div>

            <div className="feature-card">

                <div className="feature-icon">
                    ✔️
                </div>

                <h3>Verified Dealers</h3>

                <p>
                    Buy confidently from trusted dealerships and
                    verified vehicle owners.
                </p>

            </div>

            <div className="feature-card">

                <div className="feature-icon">
                    💰
                </div>

                <h3>Affordable Pricing</h3>

                <p>
                    Competitive prices with complete transparency
                    and no hidden costs.
                </p>

            </div>

            <div className="feature-card">

                <div className="feature-icon">
                    🛡️
                </div>

                <h3>Secure Transactions</h3>

                <p>
                    Every booking and purchase is handled through
                    a secure and trusted platform.
                </p>

            </div>

        </div>

    </section>



    {/* ================= SERVICES ================= */}

    <section className="garage-services">

        <div className="service-content">

            <small>OUR SERVICES</small>

            <h2>Everything You Need In One Place</h2>

            <p>

                AutoHub isn't just a vehicle marketplace.

                We provide professional guidance,
                quality inspection,
                dealership verification,
                secure booking,
                and excellent customer support before and after your purchase.

            </p>

            <ul>

                <li>✔ Certified Premium Cars</li>

                <li>✔ Professional Vehicle Inspection</li>

                <li>✔ Trusted Dealers Nationwide</li>

                <li>✔ Fast Booking Process</li>

                <li>✔ Dedicated Customer Support</li>

            </ul>

        </div>

        <div className="service-image">

            <img
                src={img2}
                alt="AutoHub"
            />

        </div>

    </section>



    {/* ================= CALL TO ACTION ================= */}

    <section className="garage-cta">

        <h2>
            Ready To Drive Your Dream Car?
        </h2>

        <p>

            Explore hundreds of carefully selected automobiles
            and find the perfect vehicle that matches
            your lifestyle and budget.

        </p>

        {/* <button
            onClick={() => window.scrollTto({
                top: 0,
                behavior: "smooth",
            })}
        >

            Back To Top

        </button> */}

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