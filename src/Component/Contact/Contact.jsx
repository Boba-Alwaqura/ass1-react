import React from "react";
import "./Contact.css";

export default function Contact() {
  return (
    <section className="contact-section">
      <div className="container text-center">

        <h2 className="fw-bold mb-4">CONTACT SECTION</h2>

        <div className="divider d-flex align-items-center justify-content-center mb-5">
          <div className="line dark"></div>
          <span className="star dark mx-3">★</span>
          <div className="line dark"></div>
        </div>

        <form className="contact-form mx-auto text-start">

          <div className="form-group">
            <input type="text" required />
            <label>UserName</label>
          </div>

          <div className="form-group">
            <input type="number" required />
            <label>UserAge</label>
          </div>

          <div className="form-group">
            <input type="email" required />
            <label>UserEmail</label>
          </div>

          <div className="form-group">
            <input type="password" required />
            <label>UserPassword</label>
          </div>

          <button type="submit" className="send-btn">
            Send Message
          </button>

        </form>

      </div>
    </section>
  );
}
