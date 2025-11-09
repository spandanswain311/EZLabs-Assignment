import React from "react";
import "./AboutUs.css";

const AboutUs = () => {
  return (
    <div className="about-container">
      {/* Left Section: Stats */}
      <div className="stats-section">
        <div className="stat-card">
          <h2>85+</h2>
          <p>Projects</p>
        </div>
        <div className="stat-card highlight">
          <h2>50+</h2>
          <p>Happy Clients</p>
        </div>
        <div className="stat-card">
          <h2>10+</h2>
          <p>Experts Team</p>
        </div>
      </div>

      {/* Right Section: Text */}
      <div className="text-section">
        <h3 className="title">A montage of familiar faces and names.</h3>
        <p className="description">
          Some stories come from the biggest names. Others begin with bold,
          inspiring voices. We’ve proudly filmed for leading global brands—
          listening, creating, and building stories that matter.
        </p>

        <div className="quote-box">
          <p>
            Every project is more than just a brief—<br />
            it’s a new chapter waiting to be written. <br />
            <span className="highlight-text">
              Together, we’ve crafted tales that inspire, connect, and endure.
            </span>
          </p>
        </div>
      </div>

      {/* Bottom Background Art */}
      <div className="bottom-art"></div>
    </div>
  );
};

export default AboutUs;