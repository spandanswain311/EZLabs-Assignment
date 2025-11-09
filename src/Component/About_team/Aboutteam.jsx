import React from "react";
import "./Aboutteam.css";

export default function Aboutteam() {
  return (
    <div className="about-container">
      <div className="about-top">
        <div className="about-left">
          <div className="monument-box">
            <div className="monument"></div>
            <p className="label">Beautifully Expressed</p>
          </div>
        </div>

        <div className="about-right">
          <div className="note-box">
            <p>
              Some craft films. Some build brands. Some curate art. We mingle
              them together — a collective of storytellers driven by one belief:
              every project deserves to become a tale, not just a message.
            </p>
            <p>
              From first spark to final scene — from raw ideas to timeless
              visuals — we shape stories that stay with you.
            </p>
          </div>
        </div>
      </div>

      <div className="about-bottom">
        <div className="silhouette"></div>
        <p className="film-makers">Film Makers</p>
        <p className="bottom-text">
          Take a closer look at the stories we bring to life
        </p>
      </div>
    </div>
  );
}