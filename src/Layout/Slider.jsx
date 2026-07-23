import { useState, useEffect } from "react";
import "../Styles/Slider.css";
import bg1 from "../assets/images/Auto4.png";
import bg2 from "../assets/images/Auto5.png";
import bg3 from "../assets/images/Auto6.png";
import { useNavigate } from "react-router-dom";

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
    <header
      className="header"
      style={{
        backgroundImage: `url(${backgrounds[index]})`,
      }}
    >
      <div className="second-div">
        <h2>Drive Your Dream Car Today.</h2>

        <p className="u">
          Explore thousands of cars from
          <br />
          trusted sellers near you.
        </p>

        <button
          className="btn-1"
          onClick={() => nav("/garage")}
        >
          Explore More
        </button>
      </div>
    </header>
  );
}

export default Slider;