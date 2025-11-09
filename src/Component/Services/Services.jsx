import React, { useContext } from "react";
import { globalvar } from "../../globalcontext/Globalcontext";
import { useNavigate } from "react-router-dom";
import "./Services.css";

const Services = () => {
  const { img_service } = useContext(globalvar);
  const navigate = useNavigate();

  
  const handleNavigation = (heading) => {
    const routeMap = {
      "film productions": "/film-production",
      "branding": "/Branding",
      "art curations": "/art-curations",
    };
    navigate(routeMap[heading.toLowerCase()]);
  };

  return (
    <section className="services-section">
      {/* Header */}
      <div className="services-header">
        <div className="brand-title">
          <span className="brand-v">V</span>Films
        </div>
        <div className="menu-icon">☰</div>
      </div>

      {/* Title */}
      <div className="services-title-container">
        <h2 className="services-title">
          The storyboard reveals the breadth of our craft.
        </h2>
        <div className="title-underline"></div>
      </div>

      {/* Service Cards */}
      <div className="services-container">
        {img_service.map((ele, i) => (
          <div
            key={i}
            className="service-card"
            onClick={() => handleNavigation(ele.heading)}
            style={{ cursor: "pointer" }}
          >
            <img
              src={ele.image}
              alt={ele.heading}
              className="service-image"
            />
            <h3 className="service-heading">{ele.heading}</h3>
          </div>
        ))}
      </div>

      <div className="mandala-border"></div>
      <div className="mandala-pattern"></div>
    </section>
  );
};

export default Services;
