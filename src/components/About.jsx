import "./About.css";
const About = () => {
  const values = [
    {
      id: "01",
      title: "We Embrace Change",
      description:
        "Our curriculum is always evolving to include the latest in cloud, DevOps, and AI, ensuring our students are ready for tomorrow’s challenges.",
      icon: "fa-solid fa-wand-magic-sparkles",
    },
    {
      id: "02",
      title: "We Invest in People",
      description:
        "Every learner receives direct support from experienced engineers and trainers, fostering growth through feedback, coaching, and real-world advice.",
      icon: "fa-solid fa-users",
    },
    {
      id: "03",
      title: "We Build Futures",
      description:
        "Our graduates launch successful careers, equipped with practical skills, project experience, and the confidence to excel in the tech industry.",
      icon: "fa-solid fa-arrow-trend-up",
    },
  ];
  return (
    <>
      <section className="about-section">
        {/* --- Artistic Background Elements --- */}
        <div className="bg-grid-pattern"></div>
        <div className="blob blob-blue"></div>
        <div className="blob blob-purple"></div>

        <div className="about-container">
          {/* --- Header Section --- */}
          <div className="header-row">
            <div className="header-left">
              <span className="subtitle">Our Core Values</span>
              <h2 className="main-title">
                Shaping Careers Through{" "}
                <span className="gradient-text">Innovation</span>, Mentorship,
                and Real-World Impact.
              </h2>
              <div className="title-underline"></div>
            </div>

            <div className="header-right">
              <span>
                <strong className="brand-highlight">
                  At <h1 style={{ margin: 0 }}>Dhi Core IT Services</h1>
                </strong>{" "}
                — we believe in more than just teaching technology; we believe
                in transforming lives. Our values guide every program, every
                project, and every student journey.
              </span>
            </div>
          </div>

          {/* --- Values Grid --- */}
          <div className="values-grid">
            {values.map((value, index) => (
              <div key={index} className="value-card">
                {/* Hover Accent Line */}
                <div className="card-hover-line"></div>

                <div className="card-header">
                  <div className="icon-box">
                    <i className={`${value.icon} card-icon`}></i>
                  </div>
                  <span className="card-number">{value.id}</span>
                </div>

                <h3 className="card-title">{value.title}</h3>
                <p className="card-desc">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
