export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="custom-footer">
      <div className="container">
        <div className="row footer-content">
          <div className="col-lg-4 col-md-6 footer-section text-center">
            <h5 className="footer-heading fs-3 fw-medium">Location</h5>
            <div className="location-info">
              <p>
                <span className="text-white ">
                  2215 John Daniel Drive <br />
                  Clark, MO 65243
                </span>
              </p>
            </div>
          </div>

          <div className="col-lg-4 col-md-6 footer-section text-center d-flex flex-column  ">
            <h5 className="footer-heading fs-3 fw-medium">Around the Web</h5>
            <div className="social-links text-center">
              <a href="#" className="social-icon mx-1" aria-label="Facebook ">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="#" className="social-icon mx-1" aria-label="Twitter">
                <i className="bi bi-twitter"></i>
              </a>
              <a href="#" className="social-icon mx-1" aria-label="LinkedIn">
                <i className="bi bi-linkedin"></i>
              </a>
              <a href="#" className="social-icon mx-1" aria-label="Website">
                <i className="bi bi-globe"></i>
              </a>
            </div>
          </div>

          <div className="col-lg-4 col-md-6 footer-section text-center ">
            <h5 className="footer-heading fs-3 fw-medium">About Freelancer</h5>
            <p className="footer-description text-white">
              Freelance is a free to use, licenced Bootstrap theme created by
              Route
            </p>
          </div>
        </div>
      </div>

      <div className="footer-bottom text-center py-3">
        <div>
          <p className="copyright text-white py-2">
            &copy; {currentYear} Copyright © Your Website 2021
          </p>
        </div>
      </div>
    </footer>
  );
}
