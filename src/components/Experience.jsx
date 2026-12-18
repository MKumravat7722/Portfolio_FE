import React from "react";
import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt, FaExternalLinkAlt, FaCheckCircle } from "react-icons/fa";

export default function Experience() {
  const experiences = [
    {
      role: "Full Stack Developer (Node.js & React)",
      company: "Harris Computer — VOMS",
      period: "Present",
      location: "Remote / Hybrid",
      description:
        "Working on the VOMS enterprise platform at Harris Computer using Node.js and React, focusing primarily on resolving ADA accessibility tickets and maintaining full-stack application features.",
      highlights: [
        "Delivered ADA accessibility compliance tickets across React UI modules—improving keyboard navigation, semantic HTML, ARIA attributes, focus management, and screen-reader support.",
        "Built and maintained full-stack features and backend service integrations with Node.js and ReactJS.",
        "Collaborated closely with QA and product engineering teams to verify accessibility standards and ship reliable updates.",
      ],
      techStack: ["Node.js", "ReactJS", "JavaScript (ES6+)", "ADA / WCAG Accessibility", "REST APIs", "HTML/CSS"],
    },
    {
      role: "Full Stack Developer",
      company: "Crunch Fitness",
      period: "2023 – Prior",
      location: "Remote / Hybrid",
      description:
        "Contributed to core member-facing web modules and high-conversion flows across the Crunch Fitness digital platform.",
      highlights: [
        "Engineered and maintained high-traffic user journeys including the online membership checkout & join flow (/join/abilene), location discovery (/locations/abilene), and free trial guest pass booking (/free-trial).",
        "Developed reactive React components seamlessly coupled with Ruby on Rails backend APIs and HAML templates.",
        "Implemented rigorous client-side and server-side validations, membership tier selections, and responsive mobile-first UI.",
        "Collaborated in an Agile development environment to ship scalable features with quick release cycles.",
      ],
      techStack: ["Ruby on Rails", "ReactJS", "HAML", "PostgreSQL", "JavaScript", "HTML/CSS", "REST APIs"],
      links: [
        { label: "Join Flow", url: "https://www.crunch.com/join/abilene" },
        { label: "Locations Directory", url: "https://www.crunch.com/locations/abilene" },
        { label: "Free Trial Pass", url: "https://www.crunch.com/free-trial" },
      ],
    },
    {
      role: "Ruby on Rails & QA Automation Engineer",
      company: "Giving Fire",
      period: "2nd Client Project",
      location: "Remote / Hybrid",
      description:
        "Contributed to the Giving Fire platform as my second client project, establishing the RSpec testing foundation, writing over 5,000 RSpec tests, and integrating a CI pipeline.",
      highlights: [
        "Set up and configured the RSpec testing environment from the ground up to support reliable local and automated test execution.",
        "Authored 5,000+ RSpec test cases across the codebase to validate core business logic and prevent regressions.",
        "Integrated a Continuous Integration (CI) pipeline on the project to automatically run the RSpec suite and enforce build quality on every code change.",
      ],
      techStack: ["Ruby on Rails", "RSpec", "CI Pipeline", "Automated Testing", "Test Environment Setup"],
    },
    {
      role: "Full Stack Engineer",
      company: "Business Payment & Transaction Platform",
      period: "2022 – 2023",
      location: "Indore, India",
      description:
        "Built and scaled secure full-stack payment processing architecture enabling enterprise clients to send, receive, and reconcile financial transactions.",
      highlights: [
        "Implemented two-factor authentication (2FA) and encrypted session handling for transaction security.",
        "Integrated Twilio SMS alerts for transactional updates and Pusher WebSockets for real-time live payment feeds.",
        "Modeled complex payment lifecycles and status transitions using AASM state machines and PostgreSQL transactions.",
        "Handled automated document and invoice attachments via Rails Active Storage.",
      ],
      techStack: ["Ruby on Rails", "ReactJS", "PostgreSQL", "Twilio", "Pusher", "Active Storage", "AASM"],
    },
    {
      role: "DevOps & Software Engineer",
      company: "CI/CD & Cloud Infrastructure Automation",
      period: "2022 – 2023",
      location: "Indore, India",
      description:
        "Architected modern containerized deployment pipelines, automated test suites, and managed cloud deployments.",
      highlights: [
        "Created CI/CD continuous deployment pipelines using GitHub Actions and Docker, automating build and release cycles.",
        "Engineered end-to-end automated testing pipelines using RSpec and Capybara, ensuring zero regression bugs on main branches.",
        "Configured and maintained production and staging servers on AWS EC2, S3, and Heroku with zero downtime.",
      ],
      techStack: ["Docker", "GitHub Actions", "AWS EC2", "Heroku", "RSpec", "Capybara", "Linux"],
    },
  ];

  return (
    <section
      id="experience"
      className="py-20 position-relative"
      style={{
        background: "var(--bg-body)",
        paddingTop: "90px",
        paddingBottom: "90px",
      }}
    >
      <div className="container position-relative" style={{ zIndex: 1 }}>
        {/* Section Header */}
        <div className="text-center">
          <span className="section-tag">Career Journey</span>
          <h2 className="section-title">
            Professional <span className="text-gradient">Experience</span>
          </h2>
          <p className="section-subtitle">
            A proven track record of engineering scalable web systems, clean backend APIs, and modern frontend user experiences.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="position-relative" style={{ paddingLeft: "54px" }}>
              {/* Vertical Glowing Line */}
              <div
                className="position-absolute top-0 bottom-0"
                style={{
                  width: "4px",
                  background: "var(--gradient-primary)",
                  borderRadius: "999px",
                  left: "20px",
                }}
              />

              {/* Experience Items */}
              <div className="d-flex flex-column gap-5">
                {experiences.map((exp, index) => (
                  <div key={index} className="position-relative">
                    {/* Node Dot */}
                    <div
                      className="position-absolute top-0 d-flex align-items-center justify-content-center rounded-circle"
                      style={{
                        left: "-54px",
                        width: "42px",
                        height: "42px",
                        background: "var(--bg-surface-elevated)",
                        border: "3px solid var(--accent-cyan)",
                        boxShadow: "0 0 16px var(--accent-cyan-glow)",
                        color: "var(--accent-cyan)",
                        zIndex: 2,
                      }}
                    >
                      <FaBriefcase size={15} />
                    </div>

                    {/* Experience Card */}
                    <div className="glass-card p-4 p-md-5">
                      <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-2 mb-3">
                        <div>
                          <h3
                            className="fw-bold mb-1"
                            style={{ fontSize: "1.4rem", color: "var(--text-primary)" }}
                          >
                            {exp.role}
                          </h3>
                          <div
                            className="fw-semibold fs-6"
                            style={{ color: "var(--accent-cyan)" }}
                          >
                            {exp.company}
                          </div>
                        </div>

                        <div className="d-flex flex-wrap gap-2">
                          <span
                            className="badge-modern"
                            style={{
                              background: "var(--accent-cyan-glow)",
                              borderColor: "var(--border-hover)",
                              color: "var(--accent-cyan)",
                            }}
                          >
                            <FaCalendarAlt size={12} /> {exp.period}
                          </span>
                          <span className="badge-modern">
                            <FaMapMarkerAlt size={12} /> {exp.location}
                          </span>
                        </div>
                      </div>

                      <p
                        className="mb-3"
                        style={{
                          color: "var(--text-secondary)",
                          fontSize: "0.98rem",
                          lineHeight: 1.6,
                        }}
                      >
                        {exp.description}
                      </p>

                      {/* Highlights */}
                      <ul className="list-unstyled d-flex flex-column gap-2 mb-4">
                        {exp.highlights.map((h, i) => (
                          <li
                            key={i}
                            className="d-flex align-items-start gap-2"
                            style={{ color: "var(--text-secondary)", fontSize: "0.92rem" }}
                          >
                            <FaCheckCircle
                              size={15}
                              className="flex-shrink-0 mt-1"
                              style={{ color: "var(--accent-emerald)" }}
                            />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Tech stack badges */}
                      <div className="d-flex flex-wrap gap-2 mb-3">
                        {exp.techStack.map((tech, i) => (
                          <span key={i} className="badge-modern">
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Project links if any */}
                      {exp.links && (
                        <div className="d-flex flex-wrap gap-2 pt-3 border-top" style={{ borderColor: "var(--border-subtle)" }}>
                          <span
                            style={{
                              fontSize: "0.82rem",
                              fontWeight: 600,
                              color: "var(--text-muted)",
                              alignSelf: "center",
                              marginRight: "6px",
                            }}
                          >
                            LIVE WORKFLOWS:
                          </span>
                          {exp.links.map((link, i) => (
                            <a
                              key={i}
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn btn-sm d-inline-flex align-items-center gap-1 rounded-pill"
                              style={{
                                background: "var(--badge-bg)",
                                border: "1px solid var(--border-hover)",
                                color: "var(--accent-cyan)",
                                fontSize: "0.8rem",
                                fontWeight: 600,
                                textDecoration: "none",
                              }}
                            >
                              {link.label} <FaExternalLinkAlt size={10} />
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
