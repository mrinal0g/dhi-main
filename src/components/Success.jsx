import React from "react";
import "./Success.css";

const SuccessStoriesSection = () => {
  const stats = [
    {
      value: "18",
      label: "Major Events",
      icon: "fa-solid fa-calendar-check",
    },
    {
      value: "100%",
      label: "Success Rate",
      icon: "fa-solid fa-chart-line",
    },
    {
      value: "1200+",
      label: "Students Trained",
      subtext: "in Full Stack, AI, DevOps & emerging tech",
      icon: "fa-solid fa-user-graduate",
    },
  ];

  const features = [
    {
      title: "NSDC & NASSCOM",
      description:
        "Certified Trainers—guaranteeing industry-aligned, high-quality curriculum.",
      icon: "fa-solid fa-certificate",
    },
    {
      title: "Hands-On Workshops",
      description:
        "Proven track record of conducting practical, impact-driven workshops for upskilling.",
      icon: "fa-solid fa-laptop-code",
    },
  ];

  // Expanded placeholder images list for the marquee
  const galleryImages = [
    "success-story-graduates-placement-hyderabad-1.webp",
    "success-story-graduates-placement-hyderabad-2.webp",
    "success-story-graduates-placement-hyderabad-3.webp",
    "success-story-graduates-placement-hyderabad-4.webp",
    "success-story-graduates-placement-hyderabad-5.webp",
    "success-story-graduates-placement-hyderabad-6.webp",
    "success-story-graduates-placement-hyderabad-7.webp",
    "success-story-graduates-placement-hyderabad-8.webp",
    "success-story-graduates-placement-hyderabad-9.webp",
    "success-story-graduates-placement-hyderabad-10.webp",
    "success-story-graduates-placement-hyderabad-11.webp",
    "success-story-graduates-placement-hyderabad-12.webp",
    "success-story-graduates-placement-hyderabad-13.webp",
    "success-story-graduates-placement-hyderabad-14.webp",
    "success-story-graduates-placement-hyderabad-15.webp",
    "success-story-graduates-placement-hyderabad-16.webp",
    "success-story-graduates-placement-hyderabad-17.webp",
    "success-story-graduates-placement-hyderabad-18.webp",
  ];

  return (
    <>
      <section className="success-section" id="success">
        <div className="success-container">
          {/* --- Section Header --- */}
          <div className="header-center">
            <span className="subtitle">Achievements</span>
            <h2 className="main-title">Student Success Stories</h2>
            <p className="header-desc">
              Celebrating our students' journey from training to real-world
              impact. Over <strong>250+ students</strong> have participated in
              our comprehensive workshops and achieved remarkable milestones.
            </p>
          </div>

          {/* --- Highlight Banner --- */}
          <div className="highlight-banner">
            <h3 className="highlight-title">
              Certified Expertise. Proven Results.
            </h3>
            <p className="highlight-text">
              At Dhi Core, you aren't learning from just anyone—you're learning
              from Swaroop and Mrinal, two industry veterans dedicated to your
              success.
            </p>
          </div>

          {/* --- Stats Grid --- */}
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <i className={`${stat.icon} stat-icon`}></i>
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
                {stat.subtext && (
                  <div className="stat-subtext">{stat.subtext}</div>
                )}
              </div>
            ))}
          </div>

          {/* --- Features Grid --- */}
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon-box">
                  <i className={feature.icon}></i>
                </div>
                <div className="feature-content">
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* --- Image Carousel Section --- */}
          <div className="carousel-section">
            <h3 className="carousel-column-title">Life at Dhi Core</h3>
            <div className="marquee-wrapper">
              <div className="marquee-track">
                {/* Duplicated list for seamless infinite scroll */}
                {[...galleryImages, ...galleryImages].map(
                  (imgParams, index) => (
                    <div key={index} className="carousel-card-image">
                      {/* Placeholder Images */}
                      <img
                        src={`/carousel/${imgParams}`}
                        alt="DHI Core IT training success story - graduates and placement achievements in Hyderabad"
                        className="carousel-img"
                        loading="lazy"
                      />
                    </div>
                  )
                )}
              </div>
            </div>
          </div>

          {/* --- Original Static Testimonial --- */}
          <div className="testimonial-box">
            <i className="fa-solid fa-quote-left quote-icon"></i>
            <p className="quote-text">
              "The focus on AI tools alongside core development skills made Dhi
              Core's course an immediate career accelerator."
            </p>
            <span className="quote-author">Dhi Core Graduate</span>
          </div>
        </div>
      </section>
    </>
  );
};

export default SuccessStoriesSection;
