import { useState } from "react"; // ⬅️ NEW IMPORT
import "./Contact.css";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ContactSection = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      // We use a small timeout to ensure the DOM is fully painted
      const timer = setTimeout(() => {
        const id = hash.replace("#", "");
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100); // 100ms is usually enough

      return () => clearTimeout(timer);
    }
  }, [hash]); // Runs whenever the hash in the URL changes
  // 1. State for form data and submission status
  const [formData, setFormData] = useState({
    "Full Name": "",
    "Phone Number": "",
    "Email Address": "",
    "How can we help?": "",
  });
  const [submissionStatus, setSubmissionStatus] = useState(null); // null, 'submitting', 'success', 'error'

  // Helper function to encode data for Netlify
  const encode = (data) => {
    return Object.keys(data)
      .map(
        (key) => encodeURIComponent(key) + "=" + encodeURIComponent(data[key])
      )
      .join("&");
  };

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // 2. Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmissionStatus("submitting");

    // The form data payload, including the crucial hidden field
    const payload = {
      "form-name": "contact", // Must match the 'name' attribute in the static HTML form
      ...formData,
    };

    try {
      const response = await fetch("/", {
        method: "POST",
        // Netlify requires application/x-www-form-urlencoded
        body: encode(payload),
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      });

      if (response.ok) {
        setSubmissionStatus("success");
        // Clear the form fields
        setFormData({
          "Full Name": "",
          "Phone Number": "",
          "Email Address": "",
          "How can we help?": "",
        });
      } else {
        setSubmissionStatus("error");
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setSubmissionStatus("error");
    }
  };
  return (
    <>
      <section className="contact-section">
        {/* --- Background Arts --- */}
        <div className="bg-grid-pattern"></div>

        <div className="contact-container">
          <div className="contact-wrapper">
            {/* --- Left Column: Content & Details --- */}
            <div className="contact-info-col">
              <span className="subtitle">Get In Touch</span>
              <h2 className="main-title">Contact & Enrollment</h2>
              <p className="description">
                Have questions or want a syllabus? Send a note and we'll get
                back promptly. We're here to help you start your learning
                journey. Our admissions team is available for personalized
                consultations to discuss your career goals.
              </p>

              <div className="contact-list">
                {/* Mobile */}
                <div className="contact-item">
                  <div className="icon-circle">
                    <i className="fa-solid fa-phone"></i>
                  </div>
                  <div className="contact-info">
                    <span className="info-label">Mobile </span>
                    <a href="tel:+919849884453" className="info-value">
                      +91 9849884453
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="contact-item">
                  <div className="icon-circle">
                    <i className="fa-solid fa-envelope"></i>
                  </div>
                  <div className="contact-info">
                    <span className="info-label">Email </span>
                    <a
                      href="mailto:dhicoreitservices@gmail.com"
                      className="info-value"
                    >
                      dhicoreitservices@gmail.com
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="contact-item">
                  <div className="icon-circle">
                    <i className="fa-solid fa-map-location-dot"></i>
                  </div>
                  <div className="contact-info">
                    <span className="info-label">Office & Hours </span>
                    <span className="info-value">
                      KPHB, Metro pillar 45, Hyderabad, Telangana
                    </span>
                    <br />
                    <span
                      className="info-value"
                      style={{
                        fontSize: "0.875rem",
                        color: "#64748b",
                        fontWeight: "normal",
                      }}
                    >
                      Mon-Sat 9:00am - 8:00pm{" "}
                    </span>
                    <a
                      href="https://maps.google.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        color: "#d54b00",
                        fontSize: "0.85rem",
                        marginTop: "4px",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "4px",
                      }}
                    >
                      View on Google Maps
                      <i
                        className="fa-solid fa-arrow-up-right-from-square"
                        style={{ fontSize: "0.7em" }}
                      ></i>
                    </a>
                  </div>
                </div>

                {/* Socials Row */}
                <div
                  style={{
                    display: "flex",
                    gap: "2rem",
                    marginTop: "1rem",
                    flexWrap: "wrap",
                  }}
                >
                  <div className="contact-item">
                    <div
                      className="icon-circle"
                      style={{ width: "2rem", height: "2rem" }}
                    >
                      <i className="fa-brands fa-instagram"></i>
                    </div>
                    <div className="contact-info">
                      <span className="info-label">Instagram </span>
                      <a
                        href="https://instagram.com/dhicore_itservices"
                        target="_blank"
                        className="info-value"
                      >
                        dhicore_itservices
                      </a>
                    </div>
                  </div>

                  <div className="contact-item">
                    <div
                      className="icon-circle"
                      style={{ width: "2rem", height: "2rem" }}
                    >
                      <i className="fa-brands fa-linkedin-in"></i>
                    </div>
                    <div className="contact-info">
                      <span className="info-label">LinkedIn </span>
                      <a
                        href="https://www.linkedin.com/in/mrinal-sarkar-53b1a5194"
                        target="_blank"
                        className="info-value"
                      >
                        LinkedIn
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* --- Right Column: Form --- */}
            <div className="contact-form-col" id="contact">
              <form
                className="form-card"
                name="contact"
                method="POST"
                data-netlify="true"
                onSubmit={handleSubmit}
              >
                {/* 3. Netlify Hidden Field (links the React form to the static one) */}
                <input type="hidden" name="form-name" value="contact" />

                {/* 4. HONEYPOT FIELD (for spam filtering - hide with CSS) */}
                <p style={{ display: "none" }}>
                  <label>
                    Don't fill this out: <input name="bot-field" />
                  </label>
                </p>

                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="John Doe"
                    name="Full Name" // ⬅️ REQUIRED: Name attribute for the field
                    value={formData["Full Name"]}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Phone Number</label>
                    <input
                      type="tel"
                      className="form-input"
                      placeholder="+91..."
                      name="Phone Number" // ⬅️ REQUIRED: Name attribute for the field
                      value={formData["Phone Number"]}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email Address</label>
                    <input
                      type="email"
                      className="form-input"
                      placeholder="john@example.com"
                      name="Email Address" // ⬅️ REQUIRED: Name attribute for the field
                      value={formData["Email Address"]}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Which course are you interested in?
                  </label>
                  <textarea
                    className="form-textarea"
                    placeholder="Tell us your interest/goals..."
                    name="How can we help?" // ⬅️ REQUIRED: Name attribute for the field
                    value={formData["How can we help?"]}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="submit-btn"
                  disabled={submissionStatus === "submitting"} // Disable during submission
                >
                  {submissionStatus === "submitting"
                    ? "Sending..."
                    : "Send Message"}
                  <i className="fa-solid fa-paper-plane"></i>
                </button>
                {submissionStatus === "success" && (
                  <p style={{ color: "green", marginTop: "10px" }}>
                    Thank you! We have received your message and will be in
                    touch shortly.
                  </p>
                )}
                {submissionStatus === "error" && (
                  <p style={{ color: "red", marginTop: "10px" }}>
                    Error sending message. Please try again later or contact us
                    directly.
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactSection;
