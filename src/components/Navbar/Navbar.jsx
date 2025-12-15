import { useState, useEffect } from "react";
import "./Navbar.css";
import { NavLink, Link } from "react-router";

export default function Navbar() {
  const [shrink, setShrink] = useState(false);

  useEffect(function () {
    window.onscroll = function () {
      setShrink(window.scrollY > 100);
    };

    return function () {
      window.onscroll = null;
    };
  }, []);

  return (
    <nav
      className={`navbar navbar-expand-lg navbar-dark custom-navbar sticky-top ${
        shrink ? "shrink" : ""
      }`}
    >
      <div className="container">
        <Link className="navbar-brand brand-logo" to="/">
          <span className="brand-text fs-2 text-white">START FRAMEWORK</span>
        </Link>

        <button
          className="navbar-toggler custom-toggler fw-bold d-lg-none"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <i className="bi bi-list"></i>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <NavLink className="nav-link nav-link-custom fs-5" to="/about">
                ABOUT
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className="nav-link nav-link-custom fs-5"
                to="/portfolio"
              >
                PORTFOLIO
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link nav-link-custom fs-5" to="/contact">
                CONTACT
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
