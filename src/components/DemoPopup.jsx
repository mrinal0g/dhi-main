import { useState, useEffect } from "react";
import "./DemoPopup.css";

const DemoPopup = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    "Full Name": "",
    "Phone Number": "",
    "Email Address": "",
    "How can we help?": "I would like to register for a free demo",
  });
  const [submissionStatus, setSubmissionStatus] = useState(null); // null, 'submitting', 'success', 'error'

  // Show popup on component mount (when site loads)
  useEffect(() => {
    // Check if user has already seen the popup in this session
    const hasSeenPopup = sessionStorage.getItem("demoPopupShown");
    if (!hasSeenPopup) {
      // Small delay to ensure smooth appearance
      const timer = setTimeout(() => {
        setIsVisible(true);
        sessionStorage.setItem("demoPopupShown", "true");
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, []);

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

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmissionStatus("submitting");

    // The form data payload, including the crucial hidden field
    const payload = {
      "form-name": "contact", // Same form name as contact form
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
        // Close popup after 2 seconds on success
        setTimeout(() => {
          setIsVisible(false);
        }, 2000);
      } else {
        setSubmissionStatus("error");
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setSubmissionStatus("error");
    }
  };

  // Close popup handler
  const handleClose = () => {
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="demo-popup-overlay" onClick={handleClose}>
      <div className="demo-popup-content" onClick={(e) => e.stopPropagation()}>
        <button className="demo-popup-close" onClick={handleClose}>
          <i className="fa-solid fa-times"></i>
        </button>

        <div className="demo-popup-header">
          <h2 className="demo-popup-title">Register for a Free Demo</h2>
          <p className="demo-popup-subtitle">
            Experience our training firsthand! Book your free demo session
            today.
          </p>
        </div>

        <form
          className="demo-popup-form"
          name="contact"
          method="POST"
          data-netlify="true"
          onSubmit={handleSubmit}
        >
          {/* Netlify Hidden Field */}
          <input type="hidden" name="form-name" value="contact" />

          {/* HONEYPOT FIELD (for spam filtering) */}
          <p style={{ display: "none" }}>
            <label>
              Don't fill this out: <input name="bot-field" />
            </label>
          </p>

          <div className="demo-form-group demo-form-full-width">
            <label className="demo-form-label">Full Name</label>
            <input
              type="text"
              className="demo-form-input"
              placeholder="John Doe"
              name="Full Name"
              value={formData["Full Name"]}
              onChange={handleChange}
              required
            />
          </div>

          <div className="demo-form-row">
            <div className="demo-form-group">
              <label className="demo-form-label">Phone Number</label>
              <input
                type="tel"
                className="demo-form-input"
                placeholder="+91..."
                name="Phone Number"
                value={formData["Phone Number"]}
                onChange={handleChange}
              />
            </div>

            <div className="demo-form-group">
              <label className="demo-form-label">Email Address</label>
              <input
                type="email"
                className="demo-form-input"
                placeholder="john@example.com"
                name="Email Address"
                value={formData["Email Address"]}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="demo-form-group demo-form-full-width">
            <label className="demo-form-label">Message</label>
            <textarea
              className="demo-form-textarea"
              placeholder="Tell us about your interest..."
              name="How can we help?"
              value={formData["How can we help?"]}
              onChange={handleChange}
            ></textarea>
          </div>

          <button
            type="submit"
            className="demo-submit-btn"
            disabled={submissionStatus === "submitting"}
          >
            {submissionStatus === "submitting"
              ? "Registering..."
              : "Register for Free Demo"}
            <i className="fa-solid fa-paper-plane"></i>
          </button>

          {submissionStatus === "success" && (
            <p className="demo-success-message">
              <i className="fa-solid fa-check-circle"></i>
              Thank you! We'll contact you soon to schedule your demo.
            </p>
          )}
          {submissionStatus === "error" && (
            <p className="demo-error-message">
              <i className="fa-solid fa-exclamation-circle"></i>
              Error submitting form. Please try again or contact us directly.
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

export default DemoPopup;
