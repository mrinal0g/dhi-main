import { useState } from "react";
import "./Faq.css";

function Faq() {
  // track a single open faq index (accordion behavior)
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      q: "What is the learning format?",
      a: "Hybrid live sessions, labs, and project clinics. All sessions recorded.",
    },
    {
      q: "Do I get a certificate?",
      a: "Yes, a verifiable digital certificate on successful course completion.",
    },
    {
      q: "Are there prerequisites?",
      a: "Foundational programming helps. AI Fundamentals starts from first principles.",
    },
  ];

  const toggle = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq">
      <div className="bg-grid-pattern"></div>
      <div className="container faq">
        <h2>Frequently Asked Questions</h2>
        <p className="lead">
          Quick answers about timelines, format, and outcomes.
        </p>
        <div className="grid">
          {faqs.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div className="faq-item" key={i}>
                <button
                  className="faq-q"
                  aria-expanded={isOpen}
                  onClick={() => toggle(i)}
                >
                  {item.q}
                  <span>{isOpen ? "−" : "+"}</span>
                </button>
                <div className={`faq-a ${isOpen ? "active" : ""}`}>
                  <p>{item.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Faq;
