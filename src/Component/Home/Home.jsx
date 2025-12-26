import "../../App.css";
import "./Home.css";
import avataaars from "../../assets/avataaars.svg";

export default function Home() {
  return (
    <section className="home-section">
      <div className="container text-center">

        <img src={avataaars} alt="avatar" className="home-avatar mb-4" />

        <h2 className="fw-bold mb-3 text-white">HOME COMPONENT</h2>

        <div className="divider d-flex align-items-center justify-content-center mb-4">
          <div className="line"></div>
          <span className="star mx-3">★</span>
          <div className="line"></div>
        </div>

        <p className="home-text">
          Graphic Artist - Web Designer - Illustrator
        </p>

      </div>
    </section>
  );
}
