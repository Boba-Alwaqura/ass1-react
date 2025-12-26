import { NavLink } from 'react-router-dom';
import "./Navbar.css";

export default function Navbar() {

  const activeStyle = {
    backgroundColor: "#1ABC9C",
    color: "white",
    borderRadius: "6px",
    padding: "4px 10px"   
  };

  return (
    <>
      <nav 
        className="navbar navbar-expand-lg fixed-top custom-nav"
        style={{ backgroundColor: "#2C3E50" }}
      >
        <div className="container">

          <a 
            className="navbar-brand text-white fw-bold brand-big" 
            href="#"
          >
            Start Framework
          </a>

          <button 
            className="navbar-toggler" 
            type="button" 
            data-bs-toggle="collapse" 
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
            style={{ borderColor: "white" }}
          >
            <span 
              className="navbar-toggler-icon" 
              style={{ filter: "invert(1)" }}
            ></span>
          </button>

          <div 
            className="collapse navbar-collapse" 
            id="navbarSupportedContent"
            style={{ backgroundColor: "#2C3E50" }}
          >
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0 text-start">

              <li className="nav-item">
                <NavLink 
                  to="/" 
                  className="nav-link text-white"
                  style={({ isActive }) => (isActive ? activeStyle : undefined)}
                >
                  Home
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink 
                  to="/about" 
                  className="nav-link text-white"
                  style={({ isActive }) => (isActive ? activeStyle : undefined)}
                >
                  About
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink 
                  to="/portfolio" 
                  className="nav-link text-white"
                  style={({ isActive }) => (isActive ? activeStyle : undefined)}
                >
                  Portfolio
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink 
                  to="/contact" 
                  className="nav-link text-white"
                  style={({ isActive }) => (isActive ? activeStyle : undefined)}
                >
                  Contact
                </NavLink>
              </li>

            </ul>
          </div>
          
        </div>
      </nav>
    </>
  );
}
