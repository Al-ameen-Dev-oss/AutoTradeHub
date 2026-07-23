import { useContext, useState } from "react";
import "../Styles/CarCard.css";
import BookNowPopup from "./BookNowPopup";
import { UserContext } from "../Context/UserContext";

function CarCard({ mouseLeave, mouseEnter, card, videoRef }) {
  const [open, setOpen] = useState(false);

  const { currentUser } = useContext(UserContext);

  // Prevent rendering if no car exists
  if (!card) return null;

  return (
    <>
      <div
        className="card"
        onMouseEnter={mouseEnter}
        onMouseLeave={mouseLeave}
      >
        <div className="card-media">
          <video
            ref={videoRef}
            src={card.video}
            muted
            loop
            playsInline
          />
        </div>

        <div className="card-content">
          <h4>{card.name}</h4>

          <p className="author">
            ${Number(card.price).toLocaleString()}
          </p>

          <button
            className="addbtn"
            onClick={() => setOpen(true)}
          >
            Book Now
          </button>
        </div>
      </div>

      <BookNowPopup
        open={open}
        onClose={() => setOpen(false)}
        carId={card.id}
        userId={currentUser?.id || null}
      />
    </>
  );
}

export default CarCard;