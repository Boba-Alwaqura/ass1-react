import './Footer.css';

export default function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="container-fluid text-center text-white py-4">
          <div className="row">
            <div className="col-md-4 col-12">
              <h5>LOCATION</h5>
              <p>2215 John Daniel Drive<br />Clark, MO 65243</p>
            </div>
            <div className="col-md-4 col-12">
              <h5>AROUND THE WEB</h5>
              <div className="social-icons">
                <a href="#"><i className="fab fa-facebook-f"></i></a>
                <a href="#"><i className="fab fa-twitter"></i></a>
                <a href="#"><i className="fab fa-linkedin-in"></i></a>
                <a href="#"><i className="fas fa-globe"></i></a>
              </div>
            </div>
            <div className="col-md-4 col-12">
              <h5>ABOUT FREELANCER</h5>
              <p>Freelance is a free to use, licensed Bootstrap theme created by Route</p>
            </div>
          </div>
        </div>
      </footer>

      <div className="footer-bottom text-center text-white ">
        Copyright © Your Website 2021
      </div>
    </>
  );
}
