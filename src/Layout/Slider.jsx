
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

import "../Styles/Slider.css";

import bg1 from "../assets/images/Auto4.png";
import bg2 from "../assets/images/Auto5.png";
import bg3 from "../assets/images/Auto6.png";

const backgrounds = [bg1, bg2, bg3];

function Slider() {
  const [index, setIndex] = useState(0);
  const nav = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % backgrounds.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <header className="header">
      <div
        className="slider-background"
        style={{ backgroundImage: `url(${backgrounds[index]})` }}
      />

      <div className="slider-overlay" />

      <div className="second-div">
        <span className="slider-tag">
          YOUR JOURNEY STARTS HERE
        </span>

        <h2>
          Drive Your <span>Dream Car</span> Today.
        </h2>

        <p className="u">
          Explore a wide collection of quality cars from
          trusted sellers and find the perfect ride for
          your next journey.
        </p>

        <button
          className="btn-1"
          onClick={() => nav("/garage")}
        >
          Explore Cars
          <FaArrowRight />
        </button>

        <div className="slider-indicators">
          {backgrounds.map((_, i) => (
            <button
              key={i}
              className={`slider-dot ${index === i ? "active" : ""}`}
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </header>
  );
}

export default Slider;
