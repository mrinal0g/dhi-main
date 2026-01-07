import React from "react";
import "./Advantage.css";

const AIAdvantageSection = () => {
  const advantages = [
    {
      title: "Job Ready, Not Just Book Smart",
      description:
        "The modern workplace demands fluency in AI copilots and tools. We don't just teach the 'what' (core tech), we teach the 'how' (AI-augmented workflow).",
      icon: "fa-solid fa-briefcase",
    },
    {
      title: "Efficiency is Key",
      description:
        "Learn to leverage AI for boilerplate code, complex queries, and infrastructure monitoring, allowing you to focus on high-value problem-solving.",
      icon: "fa-solid fa-bolt",
    },
    {
      title: "The Future is Integrated",
      description:
        "AI is not a separate domain; it's a layer across all tech roles. Our curriculum embeds AI tools into every module—from Full Stack to Data Analysis.",
      icon: "fa-solid fa-microchip",
    },
  ];

  return (
    <>
      <section className="ai-section">
        <div className="ai-container">
          {/* Header */}
          <div className="header-center">
            <span className="subtitle">Why Our Approach is Different</span>
            <h2 className="main-title">The AI Advantage</h2>
            <div className="title-underline-center"></div>
          </div>

          {/* Cards */}
          <div className="advantage-grid">
            {advantages.map((item, index) => (
              <div key={index} className="advantage-card">
                <div className="icon-wrapper">
                  <i className={`${item.icon} card-icon`}></i>
                </div>
                <h3 className="card-title">{item.title}</h3>
                <p className="card-desc">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default AIAdvantageSection;
