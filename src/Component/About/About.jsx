import React from "react";
import "./About.css";

export default function About() {
  return (
    <section className="about-section text-white text-center">
      <div className="container">

        <h2 className="fw-bold mb-4">ABOUT COMPONENT</h2>

        <div className="divider d-flex align-items-center justify-content-center mb-4">
          <div className="line"></div>
          <span className="star mx-3">★</span>
          <div className="line"></div>
        </div>

        <div className="row">
          <div className="col-md-6">
            <p>
              Freelancer is a free bootstrap theme created by Route. The download
              includes the complete source files including HTML, CSS, and
              JavaScript as well as optional SASS stylesheets for easy
              customization.
            </p>
          </div>

          <div className="col-md-6">
            <p>
              Freelancer is a free bootstrap theme created by Route. The download
              includes the complete source files including HTML, CSS, and
              JavaScript as well as optional SASS stylesheets for easy
              customization.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
