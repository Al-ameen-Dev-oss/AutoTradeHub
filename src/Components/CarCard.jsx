
import { useContext, useState } from "react";

import {
  FaCar,
  FaArrowRight,
  FaCalendarCheck,
  FaPlay,
} from "react-icons/fa";

import "../Styles/CarCard.css";

import BookNowPopup from "./BookNowPopup";
import { UserContext } from "../Context/UserContext";

function CarCard({ mouseLeave, mouseEnter, card, videoRef }) {
  const [open, setOpen] = useState(false);

  const { currentUser } = useContext(UserContext);

  if (!card) return null;

  const price = Number(card.price);

  const formattedPrice = Number.isFinite(price)
    ? `$${price.toLocaleString()}`
    : "Price unavailable";

  return (
    <>
      <article
        className="car-card"
        onMouseEnter={mouseEnter}
        onMouseLeave={mouseLeave}
      >

        {/* VEHICLE MEDIA */}

        <div className="car-card-media">

          {card.video ? (
            <video
              ref={videoRef}
              src={card.video}
              muted
              loop
              playsInline
              preload="metadata"
            />
          ) : (
            <div className="car-card-no-media">
              <FaCar />
              <span>Vehicle Preview</span>
            </div>
          )}

          <div className="car-card-overlay"></div>

          <span className="car-card-badge">
            <FaCheckIcon />
            Available
          </span>

          {card.video && (
            <span className="car-card-video-indicator">
              <FaPlay />
              Preview
            </span>
          )}

        </div>


        {/* VEHICLE INFORMATION */}

        <div className="car-card-content">

          <div className="car-card-heading">

            <div>
              <span className="car-card-category">
                PREMIUM VEHICLE
              </span>

              <h3>{card.name || "Unnamed Vehicle"}</h3>
            </div>

            <div className="car-card-price">
              <span>Starting from</span>
              <strong>{formattedPrice}</strong>
            </div>

          </div>


          <div className="car-card-divider"></div>


          {/* BOOKING BUTTON */}

          <button
            type="button"
            className="car-card-book-btn"
            onClick={() => setOpen(true)}
          >
            <span>
              <FaCalendarCheck />
              Book This Vehicle
            </span>

            <FaArrowRight className="car-card-arrow" />
          </button>

        </div>

      </article>


      {/* BOOKING POPUP */}

      <BookNowPopup
        open={open}
        onClose={() => setOpen(false)}
        carId={card.id}
        userId={currentUser?.id || null}
      />

    </>
  );
}

function FaCheckIcon() {
  return <span className="car-card-check">✓</span>;
}

export default CarCard;
