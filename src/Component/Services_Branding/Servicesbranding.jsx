import React from 'react';
import { useContext } from 'react';
import { globalvar } from '../../globalcontext/Globalcontext';
import './Servicesbranding.css';

const Servicesbranding = () => {
  const { img6 } = useContext(globalvar);

  return (
    <div className="branding-container">
      {/* Header */}
      <header className="branding-header">
        <h1 className="branding-logo">V Films</h1>
        <button className="menu-btn">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </header>

      {/* Quote Section */}
      <div className="quote-section">
        <p className="quote-text">
          "A brand is a voice, and a product is a souvenir." - Lisa Gansky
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

        {/* Branding Card */}
        <div className="branding-card">
          <div className="card-image-wrapper">
            <img 
              src={img6} 
              alt="Branding Workspace" 
              className="card-image"
            />
          </div>
          <h2 className="card-title">Branding</h2>
        </div>

        {/* Text Content */}
        <div className="text-content">
          <p className="intro-text">
            A brand isn't just what you see - it's what you remember, what you carry home, and what you trust.<br />
            We shape brands that people remember, return to, and fall in love with.
          </p>
          
          <h3 className="services-heading">V creates:</h3>
          <ul className="services-list">
            <li>Branding & Communication</li>
            <li>Market Mapping</li>
            <li>Content Management</li>
            <li>Social Media Management</li>
            <li>Rebranding</li>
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

export default Servicesbranding;