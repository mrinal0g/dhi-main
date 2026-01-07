import "./Courses.css";
import { useState } from "react";
import { Link } from "react-router-dom";
import { HashLink } from "react-router-hash-link";

function Courses() {
  const [selectedCourse, setSelectedCourse] = useState(null);

  const getStartDateStr = (extraDays = 0) => {
    const d = new Date();
    d.setDate(d.getDate() + 2 + extraDays);
    return d.toLocaleDateString(undefined, {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    return (
      <>
        {[...Array(fullStars)].map((_, i) => (
          <span key={`full-${i}`}>★</span>
        ))}
        {hasHalfStar && <span key="half">☆</span>}
      </>
    );
  };

  const courses = [
    {
      id: "ai-automation",
      title: "AI Automation & Workflow Orchestration",
      img: "./course_photos/ai-automation-workflow-orchestration-course-hyderabad.webp",
      alt: "AI Automation with n8n",
      rating: 5,
      instructor: "Mr. Mrinal Sarkar",
      duration: "2 months",
      meta: "Master no-code automation with n8n, Zapier, and AI Agents",
      startDate: getStartDateStr(0),
      desc: "Learn to design, build, and deploy autonomous workflows using n8n and Gen AI. Automate complex business processes, connect disparate apps, and create self-running agents without heavy coding.",
      syllabus: [
        {
          title: "Module 1 — Automation Fundamentals",
          points: [
            "Introduction to low-code tools (n8n vs Zapier)",
            "Understanding Webhooks, Triggers, and Actions",
            "Data structures (JSON) and transformation essentials",
          ],
        },
        {
          title: "Module 2 — Advanced Logic & APIs",
          points: [
            "Connecting external services via HTTP Requests/APIs",
            "Conditional logic, loops, and complex data mapping",
            "Error handling and workflow debugging strategies",
          ],
        },
        {
          title: "Module 3 — AI Agents & LLM Integration",
          points: [
            "Integrating OpenAI and Anthropic into n8n workflows",
            "Building autonomous agents for email and support",
            "Implementing RAG (Retrieval-Augmented Generation) in automations",
          ],
        },
        {
          title: "Module 4 — Deployment & Real-World Ops",
          points: [
            "Self-hosting n8n vs Cloud deployment",
            "Security best practices and credential management",
            "Capstone: Build an end-to-end autonomous business system",
          ],
        },
      ],
    },
    {
      id: "cyber",
      title: "Cyber security",
      img: "/course_photos/cyber-security-training-course-hyderabad.webp",
      alt: "Cyber Security",
      rating: 5,
      instructor: "Mr.K Prashanth Kumar",
      duration: "3 Months",
      startDate: getStartDateStr(1),
      meta: "Practical defensive and offensive cybersecurity skills",
      desc: "Hands-on labs covering secure architecture, threat modelling, incident response and ethical hacking techniques.",
      syllabus: [
        {
          title: "Module 1 — Foundations",
          points: [
            "Security fundamentals & risk assessment",
            "Network basics for security",
            "Linux hardening",
          ],
        },
        {
          title: "Module 2 — Defensive Security",
          points: [
            "Endpoint & infra hardening",
            "Monitoring and SIEM basics",
            "Incident response playbooks",
          ],
        },
        {
          title: "Module 3 — Offensive Techniques",
          points: [
            "Vulnerability assessment",
            "Penetration testing basics",
            "Web app & API attack vectors",
          ],
        },
        {
          title: "Module 4 — Capstone",
          points: [
            "Red/Blue team exercise",
            "Secure architecture review",
            "Final project & remediation plan",
          ],
        },
      ],
    },
    {
      id: "data",
      title: "Data analysis with AI",
      img: "/course_photos/data-analysis-ai-course-hyderabad.webp",
      alt: "Data Analysis",
      rating: 4.5,
      instructor: "Mr. Swaroop Naidu",
      duration: "2 Months",
      startDate: getStartDateStr(2),
      meta: "From data cleaning to AI-driven insights and automation",
      desc: "Master SQL, Python data tools and LLM-powered analytics to build automated insight pipelines and dashboards.",
      syllabus: [
        {
          title: "Module 1 — Data Foundations",
          points: [
            "SQL & relational modeling",
            "Data cleaning with Pandas",
            "Exploratory data analysis",
          ],
        },
        {
          title: "Module 2 — Visualization & BI",
          points: [
            "Visualization best practices",
            "Dashboards with modern BI tools",
            "Storytelling with data",
          ],
        },
        {
          title: "Module 3 — ML & Automation",
          points: [
            "Intro to ML pipelines",
            "Model evaluation & deployment",
            "Automated reporting and scheduling",
          ],
        },
        {
          title: "Module 4 — LLMs for Analytics",
          points: [
            "Prompt engineering for analysis",
            "Building data agents",
            "Capstone: automated analytics agent",
          ],
        },
      ],
    },
    {
      id: "mern",
      title: "MERN Stack with Gen AI & Agentic AI",
      img: "./course_photos/mern-stack-genai-course-hyderabad.webp",
      alt: "MERN Stack",
      rating: 5,
      instructor: "Mr. Mrinal Sarkar",
      duration: "2-3 Months",
      startDate: getStartDateStr(3),
      meta: "Build full-stack web apps with React, Node and Gen AI",
      desc: "Create intelligent, production-ready web applications using React, Node.js, databases and Gen AI assistants for enhanced UX and automation.",
      syllabus: [
        {
          title: "Module 1 — Foundations",
          points: [
            "JavaScript & TypeScript essentials",
            "React fundamentals and hooks",
            "Component architecture and state management",
          ],
        },
        {
          title: "Module 2 — Backend & Data",
          points: [
            "Node.js and Express APIs",
            "Database design (MongoDB) and ORMs",
            "Authentication, authorization and security",
          ],
        },
        {
          title: "Module 3 — Gen AI Integration",
          points: [
            "Using LLMs to augment UI and developer workflows",
            "Agentic patterns: building autonomous assistants",
            "Safety, prompt engineering and evaluation",
          ],
        },
        {
          title: "Module 4 — Delivery",
          points: [
            "CI/CD, testing and observability",
            "Performance and scaling",
            "Capstone: deploy a full-stack Gen-AI enabled app",
          ],
        },
      ],
    },
    {
      id: "devops",
      title: "Multi Cloud DevOps powered by AI",
      img: "./course_photos/devops-multi-cloud-ai-course-hyderabad.webp",
      alt: "DevOps",
      rating: 5,
      instructor: "Mr. Swaroop Naidu",
      duration: "2-3 Months",
      startDate: getStartDateStr(0),
      meta: "Design, automate and operate multi-cloud systems with AI",
      desc: "Learn cloud-native patterns, IaC, Kubernetes and apply AI for smarter operations and cost optimization.",
      syllabus: [
        {
          title: "Module 1 — Cloud & Containers",
          points: [
            "Cloud fundamentals (AWS/GCP/Azure)",
            "Docker and container workflows",
            "Container registries & artifacts",
          ],
        },
        {
          title: "Module 2 — Automation & IaC",
          points: [
            "Terraform & infrastructure as code",
            "CI/CD pipeline design",
            "Secrets management",
          ],
        },
        {
          title: "Module 3 — Orchestration & Observability",
          points: [
            "Kubernetes fundamentals",
            "Service mesh & observability",
            "Logging, tracing and metrics",
          ],
        },
        {
          title: "Module 4 — AI-driven Operations",
          points: [
            "AIOps: anomaly detection & automated remediation",
            "Cost optimization with analytics",
            "Final project: resilient multi-cloud app",
          ],
        },
      ],
    },

    {
      id: "python",
      title: "Python Full Stack with Gen AI",
      img: "/course_photos/python-fullstack-genai-course-hyderabad.webp",
      alt: "Python Full Stack",
      rating: 5,
      instructor: "Mr. Mrinal Sarkar",
      duration: "3-4 Months",
      startDate: getStartDateStr(1),
      meta: "Full-stack Python development with AI-enhanced features",
      desc: "Build backend services, APIs and intelligent features using Python frameworks plus Gen AI integrations.",
      syllabus: [
        {
          title: "Module 1 — Python Core",
          points: [
            "Core Python and tooling",
            "Scripting and automation",
            "Testing and best practices",
          ],
        },
        {
          title: "Module 2 — Web & APIs",
          points: [
            "Flask/FastAPI fundamentals",
            "Database integration",
            "Authentication & deployment",
          ],
        },
        {
          title: "Module 3 — AI Integrations",
          points: [
            "Integrating LLMs with Python",
            "Building agentic workflows",
            "Embedding and semantic search",
          ],
        },
        {
          title: "Module 4 — Projects",
          points: [
            "End-to-end app project",
            "CI/CD and deployment",
            "Performance tuning",
          ],
        },
      ],
    },

    {
      id: "testing",
      title: "Software Testing & QA with AI",
      img: "./course_photos/software-testing-qa-course-hyderabad.webp",
      alt: "Software Testing",
      rating: 4.5,
      instructor: "Mr.K Prashanth Kumar",
      duration: "2 Months",
      startDate: getStartDateStr(2),
      meta: "Test automation, quality engineering and AI-assisted testing",
      desc: "Learn modern QA: test design, automation frameworks, and using AI for test generation, flaky test detection and coverage analysis.",
      syllabus: [
        {
          title: "Module 1 — QA Fundamentals",
          points: [
            "Testing principles and SDLC integration",
            "Manual and exploratory testing",
            "Test strategy and test planning",
          ],
        },
        {
          title: "Module 2 — Automation & Tools",
          points: [
            "Automation testing (Selenium, Playwright)",
            "Test data management and mocking",
            "CI integration and reliability engineering",
          ],
        },
        {
          title: "Module 3 — AI for Testing",
          points: [
            "AI-assisted test-case generation",
            "Flaky test detection and triage with ML",
            "Using LLMs for test maintenance and documentation",
          ],
        },
        {
          title: "Module 4 — Quality at Scale",
          points: [
            "Test observability and metrics",
            "Performance and security testing basics",
            "Capstone: build an automated test suite for a real app",
          ],
        },
      ],
    },
  ];

  return (
    <>
      <section id="courses-container">
        <h2>Our AI-Integrated Career Tracks</h2>
        <p className="lead">
          Every course is designed with the next-generation developer, analyst,
          or architect in mind, integrating AI copilots, AIOps, and intelligent
          analytics from day one.
        </p>
        <div className="courses-grid">
          {courses.map((c) => (
            <div key={c.id} className="course-card">
              <div
                className="course-card-header"
                style={{ backgroundImage: `url(${c.img})` }}
                aria-label={`${c.title} course image`}
              >
                <h3>{c.title}</h3>
              </div>
              <div className="course-card-body">
                <div className="course-rating">
                  <span className="stars">{renderStars(c.rating)}</span>
                  <span className="rating-number">{c.rating}</span>
                </div>
                <div className="course-info">
                  <div className="info-item">
                    <i className="fas fa-calendar"></i>
                    <span>Start Date: {c.startDate}</span>
                  </div>
                  <div className="info-item">
                    <i className="fas fa-user"></i>
                    <span>by: {c.instructor}</span>
                  </div>
                  <div className="info-item">
                    <i className="fas fa-clock"></i>
                    <span>Dur: {c.duration}</span>
                  </div>
                </div>
              </div>
              <div className="course-card-footer">
                <HashLink
                  className="btn enroll-btn"
                  smooth
                  to="/contact#contact"
                >
                  ENROLL
                </HashLink>
                <button
                  className="curriculum-btn"
                  aria-label="View Curriculum"
                  onClick={() => setSelectedCourse(c)}
                >
                  Syllabus
                </button>
                <button className="share-btn" aria-label="Share">
                  <i className="fas fa-share-alt"></i>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {selectedCourse && (
        <div
          className="curriculum-modal"
          onClick={() => setSelectedCourse(null)}
        >
          <div
            className="curriculum-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="curriculum-modal-header">
              <h2>{selectedCourse.title} - Curriculum</h2>
              <button
                className="curriculum-close-btn"
                onClick={() => setSelectedCourse(null)}
                aria-label="Close"
              >
                ✕
              </button>
            </div>
            <div className="curriculum-modal-body">
              {selectedCourse.syllabus.map((week, index) => (
                <div key={index} className="syllabus-week">
                  <h3>{week.title}</h3>
                  <ul>
                    {week.points.map((point, pIndex) => (
                      <li key={pIndex}>{point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="curriculum-modal-footer">
              <button
                className="btn enroll-btn"
                onClick={() => {
                  window.location.href = "#contact";
                  setSelectedCourse(null);
                }}
              >
                Enroll Now
              </button>
              <button
                className="btn secondary-btn"
                onClick={() => setSelectedCourse(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Courses;
