import { useEffect, useState } from "react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <footer>
        <div className="container">
          © {new Date().getFullYear()} Dhi Core IT Services — AI-Integrated IT
          Training
        </div>
      </footer>

      <div className="social-buttons">
        <button
          className="social-btn whatsapp"
          type="button"
          aria-label="Open WhatsApp"
          onClick={() =>
            window.open(
              "https://wa.me/9849884453",
              "_blank",
              "noopener,noreferrer"
            )
          }
        >
          <i className="fa-brands fa-whatsapp" aria-hidden="true"></i>
        </button>

        <button
          className="social-btn instagram"
          onClick={() =>
            window.open(
              "https://www.instagram.com/dhicore_itservices/",
              "_blank",
              "noopener,noreferrer"
            )
          }
        >
          <i className="fa-brands fa-instagram"></i>
        </button>

        <button
          className="social-btn linkedin"
          type="button"
          aria-label="Open LinkedIn"
          onClick={() =>
            window.open(
              "https://www.linkedin.com/in/mrinal-sarkar-53b1a5194/",
              "_blank",
              "noopener,noreferrer"
            )
          }
        >
          <i className="fab fa-linkedin-in" aria-hidden="true"></i>
        </button>
        <button
          className={`back-to-top visible`}
          onClick={scrollToTop}
          aria-label="Back to top"
          type="button"
        >
          <i aria-hidden="true"></i>
        </button>
      </div>
    </>
  );
};

export default Footer;
