import React, { useContext } from "react";
import { globalvar } from "../../globalcontext/Globalcontext";
import "./Portfolio.css";

const Portfolio = () => {
  const { img4 } = useContext(globalvar);

  return (
    <div className="portfolio-container">
      {/* Background design */}
      <div className="top-camera"></div>

      {/* Film frame */}
      <div className="film-frame">
        <div className="film-strip">
          <img src={img4} alt="Film Scene" className="film-image" />
          <div className="play-button">
            <i className="fa-brands fa-youtube"></i>
          </div>
        </div>
      </div>

      {/* Text content */}
      <div className="portfolio-text">
        <h2>The Highlight Reel</h2>
        <p>Watch the magic we've captured.</p>
      </div>

      {/* Bottom design */}
      <div className="bottom-design"></div>
    </div>
  );
};

export default Portfolio;