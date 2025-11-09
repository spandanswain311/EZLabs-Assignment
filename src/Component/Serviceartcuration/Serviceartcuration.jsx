import React, { useContext } from 'react';
import { globalvar } from '../../globalcontext/Globalcontext';
import './Servicesartcuration.css'; // if you have styles

const Serviceartcuration = () => {
  const { img7 } = useContext(globalvar);


  return (
    <div className="artcuration-container">
      {/* Header */}
      <header className="artcuration-header">
        <h1 className="artcuration-logo">V Films</h1>
        <button className="menu-btn">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </header>

      {/* Quote Section */}
      <div className="quote-section">
        <p className="quote-text">
          "V take art where it belongs, to the people." – Vernita Verma
        </p>
        <div className="quote-underline"></div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {/* Back Button */}
        <button className="back-btn" onClick={() => navigate(-1)}>
          <span className="arrow-left">←</span>
          <span>Back</span>
        </button>

        {/* Art Curation Card */}
        <div className="artcuration-card">
          <div className="card-image-wrapper">
            <img 
              src={img7} 
              alt="Art Curation Event" 
              className="card-image"
            />
          </div>
          <h2 className="card-title">Art Curation</h2>
        </div>

        {/* Text Content */}
        <div className="text-content">
          <p className="intro-text">
            Art isn't meant to sit on distant walls — it's meant to breathe, to travel, to belong.<br />
            Through every festival, performance, and gathering, we help stories find their stage and their people.
          </p>

          <h3 className="services-heading">V curates:</h3>
          <ul className="services-list">
            <li>Art Festivals</li>
            <li>Live Performances</li>
            <li>Community Events</li>
            <li>Cultural Storytelling</li>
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

export default Serviceartcuration;
