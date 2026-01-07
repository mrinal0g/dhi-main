import { useState, useEffect, useCallback } from "react";
import "./Hero.css";

function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [intervalId, setIntervalId] = useState(null);

  const cards = [
    {
      id: 1,
      tagline: "CODE. LEARN. LAUNCH",
      title: "Unlocking Career Success: Strategies for Skill Mastery",
      subtitle:
        "Practical roadmaps, portfolio projects, and interview prep to launch your tech career.",
      color: "#FFE5D9",
      source: "/hero-carousel/career-success-skill-mastery-strategies.webp",
    },
    {
      id: 2,
      tagline: "CODE. GENERATE. AUTOMATE",
      title: "MERN Stack with Gen AI & Agentic AI",
      subtitle:
        "Build scalable, intelligent web applications combining React, Node, and Gen AI.",
      color: "#D9E5FF",
      source: "/hero-carousel/mern-stack-intelligent-web-applications.webp",
    },
    {
      id: 3,
      tagline: "INTEGRATE. DEPLOY. SCALE",
      title: "Multi Cloud DevOps powered by AI",
      subtitle:
        "Design CI/CD, Infrastructure as Code and AI-driven pipelines for resilient multi-cloud systems.",
      color: "#FFD9E5",
      source: "/hero-carousel/multi-cloud-devops-ai-pipelines.webp",
    },
    {
      id: 4,
      tagline: "BUILD. ITERATE. DEPLOY",
      title: "Python Full Stack with Gen AI",
      subtitle:
        "End-to-end Python web development enhanced with Gen AI for smarter, more productive applications.",
      color: "#D9FFE5",
      source: "/hero-carousel/python-fullstack-genai-applications.webp",
    },
    {
      id: 5,
      tagline: "EXPLORE. ANALYZE. INSIGHT",
      title: "Data Analysis with AI",
      subtitle:
        "Learn data wrangling, visualization, and AI-driven insights to inform better decisions.",
      color: "#d9daffff",
      source: "/hero-carousel/data-analysis-ai-insights.webp",
    },
    {
      id: 6,
      tagline: "SECURE. MONITOR. RESPOND",
      title: "Cyber Security",
      subtitle:
        "Hands-on defensive techniques, threat hunting, and secure architecture for modern systems.",
      color: "#d9daffff",
      source: "/hero-carousel/code-generate-automate-workflows.webp",
    },
  ];

  // Duplicate cards for infinite loop effect
  const duplicatedCards = [...cards, ...cards];

  // Function to start the auto-advance interval
  const startAutoAdvance = useCallback(() => {
    if (intervalId) clearInterval(intervalId);
    const newIntervalId = setInterval(() => {
      setCurrentIndex((prevIndex) => prevIndex + 1);
    }, 3000);
    setIntervalId(newIntervalId);
  }, [intervalId]);

  useEffect(() => {
    startAutoAdvance();
    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, []);

  // Handle seamless loop when reaching the end
  useEffect(() => {
    if (currentIndex === cards.length) {
      const timer = setTimeout(() => {
        setIsTransitioning(false);
        setCurrentIndex(0);
      }, 800); // Match the CSS transition duration
      return () => clearTimeout(timer);
    }
    if (!isTransitioning) {
      setIsTransitioning(true);
    }
  }, [currentIndex, cards.length, isTransitioning]);

  const handlePrev = () => {
    if (intervalId) clearInterval(intervalId);
    setCurrentIndex((prevIndex) => {
      if (prevIndex === 0) {
        return cards.length - 1;
      }
      return prevIndex - 1;
    });
    startAutoAdvance();
  };

  const handleNext = () => {
    if (intervalId) clearInterval(intervalId);
    setCurrentIndex((prevIndex) => prevIndex + 1);
    startAutoAdvance();
  };

  return (
    <section id="hero">
      <div className="hero-carousel-container">
        <div className="hero-carousel-wrapper">
          <button
            className="hero-carousel-btn hero-carousel-btn-left"
            onClick={handlePrev}
            aria-label="Previous slide"
          >
            ❮
          </button>
          <div
            className="hero-carousel"
            style={{
              transform: `translateX(-${currentIndex * 100}%)`,
              transition: isTransitioning
                ? "transform 0.8s ease-in-out"
                : "none",
            }}
          >
            {duplicatedCards.map((card, index) => (
              <div
                key={index}
                className="hero-carousel-card"
                style={{ backgroundColor: card.color }}
              >
                <div className="hero-carousel-left">
                  <div className="hero-carousel-tagline">{card.tagline}</div>
                  <h2 className="hero-carousel-title">{card.title}</h2>
                  <div className="hero-carousel-subtitle">{card.subtitle}</div>
                </div>
                <img
                  src={card.source}
                  className="hero-carousel-image"
                  alt={`${card.title} - IT training course at DHI Core Hyderabad`}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
          <button
            className="hero-carousel-btn hero-carousel-btn-right"
            onClick={handleNext}
            aria-label="Next slide"
          >
            ❯
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;
