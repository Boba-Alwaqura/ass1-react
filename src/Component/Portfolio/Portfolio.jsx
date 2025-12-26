import React, { useState } from "react";
import "./Portfolio.css";

import poert1 from "../../assets/poert1.png";
import port2 from "../../assets/port2.png";
import port3 from "../../assets/port3.png";

export default function Portfolio() {
  const images = [poert1, port2, port3, poert1, port2, port3];
  const [selectedImg, setSelectedImg] = useState(null);

  return (
    <>
      <section className="portfolio-section">
        <div className="container text-center">

          <h2 className="fw-bold mb-4">PORTFOLIO COMPONENT</h2>

          <div className="divider d-flex align-items-center justify-content-center mb-5">
            <div className="line dark"></div>
            <span className="star dark mx-3">★</span>
            <div className="line dark"></div>
          </div>

          <div className="row g-4">
            {images.map((img, index) => (
              <div className="col-md-4" key={index}>
                <div
                  className="portfolio-item"
                  onClick={() => setSelectedImg(img)}
                >
                  <img src={img} alt="portfolio" className="img-fluid" />

                  <div className="overlay">
                    <div className="plus-icon">
                      <span></span>
                      <span></span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {selectedImg && (
        <div className="portfolio-modal" onClick={() => setSelectedImg(null)}>
          <img src={selectedImg} alt="modal" />
        </div>
      )}
    </>
  );
}
