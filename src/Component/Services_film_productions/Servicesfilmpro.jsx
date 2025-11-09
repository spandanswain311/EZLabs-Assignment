import React from 'react';
import { useContext } from 'react';
import { globalvar } from '../../globalcontext/Globalcontext';
import './Servicesfilmpro.css';

const Servicesfilmpro = () => {
  const { img5 } = useContext(globalvar);

  return (
    <div className="film-container">
      {/* Header */}
      <header className="film-header">
        <h1 className="film-logo">V Films</h1>
        <button className="menu-btn">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </header>

      {/* Quote Section */}
      <div className="quote-section">
        <p className="quote-text">
          "Filmmaking is a chance to live many lifetimes." - Robert Altman
        </p>
        <div className="quote-underline"></div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {/* Back Button */}
        <button className="back-btn">
          <span className="arrow-left">←</span>
          <span>Back</span>
        </button>

        {/* Film Production Card */}
        <div className="production-card">
          <div className="card-image-wrapper">
            <img 
              src={img5} 
              alt="Film Production Studio" 
              className="card-image"
            />
            <div className="play-icon">
              <div className="play-circle">▶</div>
            </div>
          </div>
          <h2 className="card-title">Film Production</h2>
        </div>

        {/* Text Content */}
        <div className="text-content">
          <p className="intro-text">
            Who says films are just an escape?<br />
            We see them as a way to live many lives - to feel, to explore, and to tell stories that stay.<br />
            And with each film, we carry new memories and new reasons to keep creating.
          </p>
          
          <h3 className="services-heading">V crafts:</h3>
          <ul className="services-list">
            <li>Documentaries</li>
            <li>Corporate Videos</li>
            <li>2D Animation Videos</li>
            <li>3D Animation Videos</li>
          </ul>

          <div className="explore-section">
            <span className="explore-text">Explore Now</span>
            <span className="explore-arrow">→</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Servicesfilmpro;