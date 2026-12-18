import React, { useEffect, useState } from "react";
import {
  FaLaptopCode,
  FaServer,
  FaCloud,
  FaDatabase,
  FaMobileAlt,
  FaVial,
  FaCheckCircle,
} from "react-icons/fa";
import { getServices } from "../api/api";

export default function Services() {
  const [services, setServices] = useState([
    {
      title: "Full Stack Web Application Development",
      description:
        "Building end-to-end web applications from database architecture to responsive frontend UIs using Ruby on Rails, Node.js, and ReactJS. Prioritizing modular code, secure authentication, and high performance.",
      icon: <FaLaptopCode size={26} style={{ color: "var(--accent-cyan)" }} />,
      features: ["Rails & Node.js APIs", "React SPAs & Components", "Secure Auth & 2FA"],
    },
    {
      title: "Custom API Development & Integration",
      description:
        "Designing and developing scalable RESTful APIs and integrating third-party services like Stripe (payments), Twilio (SMS), Pusher (WebSockets), and cloud services for robust workflow automation.",
      icon: <FaServer size={26} style={{ color: "var(--accent-purple)" }} />,
      features: ["RESTful API Architecture", "Stripe & Twilio Integration", "Real-Time WebSockets"],
    },
    {
      title: "DevOps, Deployment & Cloud Automation",
      description:
        "Automating build, test, and release cycles using Docker containers and GitHub Actions CI/CD. Deploying and managing applications across AWS EC2, S3, and Heroku with zero downtime.",
      icon: <FaCloud size={26} style={{ color: "var(--accent-emerald)" }} />,
      features: ["GitHub Actions CI/CD", "Docker Containerization", "AWS EC2 & Heroku Deploys"],
    },
    {
      title: "Database Architecture & Performance Tuning",
      description:
        "Designing normalized schemas, managing complex migrations, and writing optimized SQL queries in PostgreSQL and MySQL. Indexing and caching strategies for sub-second query execution.",
      icon: <FaDatabase size={26} style={{ color: "#38bdf8" }} />,
      features: ["PostgreSQL Schema Design", "Query Optimization & Indexing", "Active Record Associations"],
    },
    {
      title: "Frontend UI & Accessibility Engineering",
      description:
        "Developing responsive, ADA/WCAG-accessible, and user-centric interfaces using ReactJS, Tailwind CSS, and Bootstrap. Turning wireframes and compliance tickets into seamless, inclusive experiences.",
      icon: <FaMobileAlt size={26} style={{ color: "#fb7185" }} />,
      features: ["ADA / WCAG Accessibility", "Tailwind & Bootstrap UI", "Mobile-First Design"],
    },
    {
      title: "Testing & Automated Quality Assurance",
      description:
        "Implementing automated test suites with RSpec and Capybara to ensure reliable, regression-free, and maintainable applications with confident delivery cycles.",
      icon: <FaVial size={26} style={{ color: "#f59e0b" }} />,
      features: ["RSpec Unit & Request Tests", "Capybara Feature Specs", "Test-Driven Development"],
    },
  ]);

  useEffect(() => {
    getServices()
      .then((res) => {
        if (Array.isArray(res?.data) && res.data.length > 0) {
          setServices((prev) =>
            res.data.map((s, idx) => ({
              ...s,
              icon: prev[idx % prev.length]?.icon || <FaLaptopCode size={26} style={{ color: "var(--accent-cyan)" }} />,
              features: s.features || ["Production Ready", "Clean Architecture", "Scalable Solution"],
            }))
          );
        }
      })
      .catch((err) => {
        console.error("Services API fallback active", err);
      });
  }, []);

  return (
    <section
      id="services"
      className="py-20 position-relative"
      style={{
        background: "var(--bg-surface)",
        paddingTop: "90px",
        paddingBottom: "90px",
      }}
    >
      <div className="container position-relative" style={{ zIndex: 1 }}>
        {/* Section Header */}
        <div className="text-center">
          <span className="section-tag">What I Offer</span>
          <h2 className="section-title">
            Engineering <span className="text-gradient">Services</span>
          </h2>
          <p className="section-subtitle">
            Delivering robust full-stack engineering, cloud deployments, and scalable digital solutions tailored to modern business requirements.
          </p>
        </div>

        {/* Services Cards Grid */}
        <div className="row g-4 align-items-stretch">
          {services.map((service, index) => (
            <div key={index} className="col-lg-4 col-md-6">
              <div className="glass-card p-4 p-md-5 h-100 d-flex flex-column justify-content-between">
                <div>
                  {/* Service Icon */}
                  <div
                    className="d-inline-flex align-items-center justify-content-center rounded-3 p-3 mb-4"
                    style={{
                      background: "var(--badge-bg)",
                      border: "1px solid var(--border-subtle)",
                      boxShadow: "0 4px 15px var(--accent-cyan-glow)",
                    }}
                  >
                    {service.icon}
                  </div>

                  {/* Title & Description */}
                  <h3
                    className="fw-bold mb-3"
                    style={{ fontSize: "1.2rem", color: "var(--text-primary)" }}
                  >
                    {service.title}
                  </h3>
                  <p
                    className="mb-4"
                    style={{
                      color: "var(--text-secondary)",
                      fontSize: "0.92rem",
                      lineHeight: 1.65,
                    }}
                  >
                    {service.description}
                  </p>
                </div>

                {/* Features Bullets */}
                {service.features && (
                  <div
                    className="pt-3 border-top"
                    style={{ borderColor: "var(--border-subtle)" }}
                  >
                    <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
                      {service.features.map((feat, fIdx) => (
                        <li
                          key={fIdx}
                          className="d-flex align-items-center gap-2"
                          style={{ fontSize: "0.84rem", color: "var(--text-secondary)" }}
                        >
                          <FaCheckCircle
                            size={12}
                            style={{ color: "var(--accent-cyan)", flexShrink: 0 }}
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
