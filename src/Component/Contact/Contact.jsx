import React, { useState } from "react";
import axios from "axios";
import "./Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handle_change = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const validateForm = () => {
    const { name, email, phone, message } = formData;

    // Name validation
    if (name.trim().length < 2) {
      alert("Name must have at least 2 characters");
      return false;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address");
      return false;
    }

    // Phone validation
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(phone)) {
      alert("Phone number must be 10 digits");
      return false;
    }

    // Message validation
    if (message.trim().length < 5) {
      alert("Message must have at least 5 characters");
      return false;
    }

    return true;
  };

  const handle_submit = async (e) => {
    e.preventDefault();

    // Validate before submitting
    if (!validateForm()) return;

    try {
      const res = await axios.post(
        "https://vernanbackend.ezlab.in/api/contact-us/",
        formData
      );

      if (res.status === 200) {
        alert("Form Submitted Successfully ✅");
        setFormData({ name: "", email: "", phone: "", message: "" });
      } else {
        alert("Failed to submit the form ❌");
      }
    } catch (error) {
      console.log("Error in sending the data to the backend ", error);
      alert("Something went wrong, please try again ❗");
    }
  };

  return (
    <section className="contact-section">
      <div className="mandala-decoration mandala-left"></div>
      <div className="mandala-decoration mandala-right"></div>
      
      <div className="contact-container">
        <div className="contact-left">
          <div className="brand-title">
            <span className="brand-v">V</span>Films
          </div>

          <div className="intro-card">
            <div className="message-icons">
              <div className="icon-bubble whatsapp"><span>💬</span></div>
              <div className="icon-bubble phone"><span>📞</span></div>
              <div className="icon-bubble email"><span>✉️</span></div>
            </div>
            <p className="intro-text">
              Whether you have an idea, a question, or simply want
              to explore how V can work for you, just a
              message away.
            </p>
            <p className="intro-text">Let's catch up over coffee or a call!</p>
            <p className="intro-text highlight">
              Great stories always begin with a good conversation
            </p>

            <div className="founder-badge">
              <div className="founder-avatar">PP</div>
              <span className="founder-name">Pradum Prajapati</span>
            </div>
          </div>
        </div>

        <div className="contact-right">
          <div className="form-card">
            <h2 className="form-title">Join the Story</h2>
            <p className="form-subtitle">
              Ready to bring your vision to life? Let's talk.
            </p>

            <form className="contact-form" onSubmit={handle_submit}>
              <input
                type="text"
                name="name"
                placeholder="Your name*"
                value={formData.name}
                onChange={handle_change}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Your email*"
                value={formData.email}
                onChange={handle_change}
                required
              />
              <input
                type="tel"
                name="phone"
                placeholder="Phone"
                value={formData.phone}
                onChange={handle_change}
                required
              />
              <textarea
                name="message"
                placeholder="Your message*"
                value={formData.message}
                onChange={handle_change}
                rows="5"
                required
              ></textarea>
              <button type="submit" className="submit-btn">
                Submit
              </button>
            </form>

            <div className="contact-info">
              <a href="mailto:vernida@vernafilms.co.in">
                vernida@vernafilms.co.in
              </a>
              <span className="divider">•</span>
              <a href="tel:+919876404067">+91 98764 04067</a>
            </div>

            <div className="name-badge">Vansh Jain</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
