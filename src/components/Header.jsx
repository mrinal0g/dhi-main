import { useState } from "react";
import { Link } from "react-router-dom";
import { HashLink as HashLink } from "react-router-hash-link";
import "./Header.css";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen((s) => !s);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header>
        <div id="logo-div">
          <Link to="/" onClick={closeMenu}>
            <img
              src="./dhicore-it-services-logo.webp"
              alt="DHI Core IT Services Logo - IT Training Institute in Hyderabad"
              id="logo"
            />
          </Link>
        </div>
        <button
          type="button"
          className={"burger-menu" + (menuOpen ? " active" : "")}
          onClick={toggleMenu}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <div className="burger-bar"></div>
          <div className="burger-bar"></div>
          <div className="burger-bar"></div>
        </button>
        <div id="header-contact-container">
          <div className="contact-info-container">
            <div className="header-contact-item">
              <i className="fas fa-phone-volume contact-icon"></i>
              <div className="contact-details">
                <span className="contact-label">Call Us</span>
                <span className="contact-value">+91 9849884453</span>
              </div>
            </div>

            <div className="header-contact-item">
              <i className="fas fa-envelope contact-icon"></i>
              <div className="contact-details">
                <span className="contact-label">Mail Us</span>
                <span className="contact-value">
                  <a href="mailto:dhicoreitservices@gmail.com">
                    dhicoreitservices@gmail.com
                  </a>{" "}
                </span>
              </div>
            </div>
            <div className="header-contact-item">
              <i className="fab fa-linkedin-in contact-icon"></i>

              <div className="contact-details">
                <span className="contact-label">Meet Us</span>

                <span className="contact-value">
                  <a
                    href="https://www.linkedin.com/in/mrinal-sarkar-53b1a5194"
                    target="_blank"
                  >
                    Connect on LinkedIn
                  </a>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* <Link id="enrollButton" to="/contact" onClick={closeMenu}>
          Enroll
        </Link> */}
        <HashLink
          id="demobutton"
          smooth
          to="/contact#contact"
          onClick={closeMenu}
        >
          Book your free Demo
        </HashLink>

        <nav className={"menu" + (menuOpen ? " active" : "")}>
          <Link to="/" className="menuLinks" onClick={closeMenu}>
            <span>Home</span>
          </Link>
          <Link to="/about" className="menuLinks" onClick={closeMenu}>
            <span>About</span>
          </Link>
          <Link to="/courses" className="menuLinks" onClick={closeMenu}>
            <span>All Courses</span>
          </Link>
          <Link to="/success" className="menuLinks" onClick={closeMenu}>
            <span>Success Stories</span>
          </Link>
          <Link to="/contact" className="menuLinks" onClick={closeMenu}>
            <span>Contact</span>
          </Link>
        </nav>
      </header>
    </>
  );
}

export default Header;
