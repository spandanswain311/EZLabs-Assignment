import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero-section">
      {/* ======= Navbar ======= */}
      <nav className="navbar">
        <div className="navbar-left">
          <h2 className="navbar-logo">Varnan</h2>
        </div>
        <div className="navbar-center">
          <a href="#services" className="nav-link">Services</a>
          <a href="#their-stories" className="nav-link">Their Stories</a>
          <a href="#our-story" className="nav-link">Our Story</a>
        </div>
        <div className="navbar-right">
          <button className="talk-btn">Let’s Talk</button>
        </div>
      </nav>

      {/* ======= Main Hero Section ======= */}
      <div className="hero-container">
        {/* Left Side - Logo with Mandala */}
        <div className="hero-left">
          <div className="mandala-background">
            <div className="mandala-pattern"></div>
          </div>
          <div className="logo-container">
            <h1 className="brand-logo">
              <span className="brand-v">V</span>
              <span className="brand-films">Films</span>
            </h1>
          </div>
        </div>

        {/* Right Side - Content */}
        <div className="hero-right">
          <div className="tagline-box">
            <p className="tagline">
              Varnan is where stories find<br />
              their voice and form
            </p>
          </div>

          <div className="services-links">
            <a href="#films" className="service-link">Films</a>
            <span className="dot-separator">•</span>
            <a href="#brands" className="service-link">Brands</a>
            <span className="dot-separator">•</span>
            <a href="#art" className="service-link">Art</a>
          </div>

          <div className="hero-description">
            <p>
              Since 2009, we’ve been telling stories — stories of people,
              their journeys, and the places that shape them.
              Some begin in polished boardrooms, others in humble
              village squares. But every story starts the same way – by
              listening. We don't just ask what needs to be communicated;
              we search for the unseen to capture what truly matters.
              We don't just tell stories — we honor them.
            </p>
          </div>
        </div>
      </div>

      {/* Decorative Bottom Border */}
      <div className="hero-bottom-decoration"></div>
    </section>
  );
};

export default Hero;
