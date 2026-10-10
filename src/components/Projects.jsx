import React, { useEffect, useState } from "react";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaStar,
  FaLock,
  FaCheckCircle,
  FaDumbbell,
  FaCreditCard,
  FaServer,
  FaPaw,
  FaGraduationCap,
  FaRocket,
  FaCodeBranch,
} from "react-icons/fa";
import { getProjects } from "../api/api";

const defaultProjects = [
  {
    id: "crunch-fitness",
    title: "Crunch Fitness Web Platform",
    category: "Full Stack",
    featured: true,
    badgeText: "Production Client",
    urlPreview: "crunch.com/join",
    icon: <FaDumbbell size={20} />,
    iconBg: "rgba(245, 158, 11, 0.12)",
    iconColor: "#d97706",
    accent: "#f59e0b",
    description:
      "Engineered and maintained high-traffic customer-facing web modules for Crunch Fitness nationwide clubs using Ruby on Rails, React, and HAML.",
    highlights: [
      "Online membership join and multi-tiered checkout flows",
      "Dynamic club location finder with geolocation search & club details",
      "Free trial pass booking & guest validation workflows",
    ],
    techStack: [
      "Ruby on Rails",
      "ReactJS",
      "HAML",
      "PostgreSQL",
      "JavaScript",
      "HTML/CSS",
    ],
    // Only Crunch Fitness has real active live production links
    liveLinks: [
      { label: "Join Flow", url: "https://www.crunch.com/join/abilene" },
      { label: "Locations", url: "https://www.crunch.com/locations/abilene" },
      { label: "Free Trial", url: "https://www.crunch.com/free-trial" },
    ],
    liveUrl: "https://www.crunch.com/locations/abilene",
    githubUrl: null,
  },
  {
    id: "payment-platform",
    title: "Business Payment & Transaction Platform",
    category: "Full Stack",
    featured: true,
    badgeText: "FinTech Architecture",
    urlPreview: "payment-platform.api",
    icon: <FaCreditCard size={20} />,
    iconBg: "rgba(6, 182, 212, 0.12)",
    iconColor: "#0891b2",
    accent: "#06b6d4",
    description:
      "A comprehensive payment solution enabling businesses to send, receive, and reconcile financial transactions securely with real-time event notifications.",
    highlights: [
      "Two-factor authentication (2FA) & Twilio SMS verification",
      "Real-time payment transaction alerts with Pusher",
      "Automated transaction state workflows using AASM",
    ],
    techStack: [
      "Ruby on Rails",
      "ReactJS",
      "PostgreSQL",
      "Twilio",
      "Pusher",
      "Active Storage",
      "AASM",
    ],
    liveUrl: null, // Dummy URL removed
    githubUrl: "https://github.com/MKumravat7722/payment-platform",
  },
  {
    id: "ci-cd-pipeline",
    title: "Continuous Integration & Deployment Automation",
    category: "DevOps",
    featured: false,
    badgeText: "DevOps & Cloud",
    urlPreview: "actions.ci-cd/workflow",
    icon: <FaServer size={20} />,
    iconBg: "rgba(16, 185, 129, 0.12)",
    iconColor: "#059669",
    accent: "#10b981",
    description:
      "Designed and automated CI/CD deployment pipelines using GitHub Actions and Docker, ensuring rapid test validation and reliable zero-downtime releases.",
    highlights: [
      "Automated test suites with RSpec and Capybara",
      "Multi-stage Docker containerization for minimal build footprint",
      "Automated cloud deployments targeting AWS EC2 & Heroku",
    ],
    techStack: [
      "RSpec",
      "Capybara",
      "Docker",
      "GitHub Actions",
      "Heroku",
      "AWS EC2",
    ],
    liveUrl: null, // Dummy URL removed
    githubUrl: "https://github.com/MKumravat7722/ci-cd-pipeline",
  },
  {
    id: "pet-platform",
    title: "Pet Care Management Platform",
    category: "Full Stack",
    featured: false,
    badgeText: "Marketplace SaaS",
    urlPreview: "petcare-market.api",
    icon: <FaPaw size={20} />,
    iconBg: "rgba(139, 92, 246, 0.12)",
    iconColor: "#7c3aed",
    accent: "#8b5cf6",
    description:
      "Built backend RESTful services for a two-sided pet care booking marketplace with automated Stripe payments and comprehensive operational metrics.",
    highlights: [
      "Two-sided scheduling & service booking REST APIs",
      "Stripe payment gateway integration for automated billing",
      "Administrative analytics reporting dashboard with Chart.js",
    ],
    techStack: [
      "Ruby on Rails",
      "PostgreSQL",
      "Stripe",
      "Devise",
      "ReactJS",
      "Chart.js",
    ],
    liveUrl: null, // Dummy URL removed
    githubUrl: "https://github.com/MKumravat7722/pet-services",
  },
  {
    id: "learning-platform",
    title: "Learning & Assessment Portal",
    category: "Ruby on Rails",
    featured: false,
    badgeText: "EdTech LMS",
    urlPreview: "academy-portal.edu",
    icon: <FaGraduationCap size={20} />,
    iconBg: "rgba(14, 165, 233, 0.12)",
    iconColor: "#0284c7",
    accent: "#0ea5e9",
    description:
      "Developed a robust online education portal featuring course catalogs, student evaluations, digital certifications, and a privileged administrative back office.",
    highlights: [
      "Course management with student progress & grading system",
      "Automated completion certification engine",
      "ActiveAdmin administrative dashboard with granular access control",
    ],
    techStack: [
      "Ruby on Rails",
      "ActiveAdmin",
      "PostgreSQL",
      "JavaScript",
      "HTML/CSS",
    ],
    liveUrl: null, // Dummy URL removed
    githubUrl: "https://github.com/MKumravat7722/learning-platform",
  },
  {
    id: "portfolio-app",
    title: "Portfolio & Profile Management App",
    category: "Frontend",
    featured: false,
    badgeText: "Modern Web App",
    urlPreview: "mohit-developer.io",
    icon: <FaRocket size={20} />,
    iconBg: "rgba(244, 63, 94, 0.12)",
    iconColor: "#e11d48",
    accent: "#f43f5e",
    description:
      "A fast, modern personal portfolio engineered with a Rails RESTful API backend and React frontend, styled with a dual-theme design system.",
    highlights: [
      "High-performance SPA built with React 19 and Vite",
      "Seamless Light / Dark theme system with CSS variables",
      "Integrated resume download, contact system, and project explorer",
    ],
    techStack: [
      "Ruby on Rails",
      "ReactJS",
      "Active Storage",
      "Bootstrap",
      "Tailwind CSS",
    ],
    liveUrl: null, // Dummy URL removed
    githubUrl: "https://github.com/MKumravat7722/portfolio",
  },
];

export default function Projects() {
  const [filter, setFilter] = useState("all");
  const [projects, setProjects] = useState(defaultProjects);

  useEffect(() => {
    getProjects()
      .then((res) => {
        if (Array.isArray(res?.data) && res.data.length > 0) {
          const apiProjects = res.data.map((p, idx) => {
            // Strip out any dummy example.com URL
            const hasValidLiveUrl =
              p.live_url &&
              !p.live_url.includes("example.com") &&
              p.live_url.startsWith("http");

            return {
              id: `api-${idx}`,
              title: p.title,
              category:
                p.category ||
                (p.title?.toLowerCase().includes("devops") ||
                p.title?.toLowerCase().includes("ci/cd")
                  ? "DevOps"
                  : "Full Stack"),
              featured: idx === 0 || Boolean(p.featured),
              badgeText: p.badge || (idx === 0 ? "Featured Project" : "Production App"),
              urlPreview: p.live_url
                ? p.live_url.replace(/^https?:\/\//, "").split("/")[0]
                : "project-repo.internal",
              icon: <FaRocket size={20} />,
              iconBg: "rgba(6, 182, 212, 0.12)",
              iconColor: "#0891b2",
              accent:
                idx % 3 === 0
                  ? "#06b6d4"
                  : idx % 3 === 1
                  ? "#8b5cf6"
                  : "#10b981",
              description: p.description,
              highlights: [
                "Full-stack architecture engineered with clean modular design",
                "Optimized database schema and reliable API endpoints",
              ],
              techStack: Array.isArray(p.tech_stack)
                ? p.tech_stack
                : JSON.parse(p.tech_stack || "[]"),
              liveUrl: hasValidLiveUrl ? p.live_url : null,
              githubUrl: p.github_url || null,
              image_url: p.image_url,
            };
          });

          // Ensure Crunch Fitness is always maintained if the API does not include it
          const hasCrunch = apiProjects.some((p) =>
            p.title?.toLowerCase().includes("crunch")
          );

          if (!hasCrunch) {
            setProjects([defaultProjects[0], ...apiProjects]);
          } else {
            setProjects(apiProjects);
          }
        }
      })
      .catch((err) => {
        console.warn("Projects API failed or unavailable, using curated portfolio data", err);
      });
  }, []);

  const categories = [
    { id: "all", label: "All Projects" },
    { id: "featured", label: "Featured" },
    { id: "fullstack", label: "Full Stack" },
    { id: "rails", label: "Ruby on Rails" },
    { id: "devops", label: "DevOps & Cloud" },
  ];

  const filteredProjects = projects.filter((project) => {
    if (filter === "all") return true;
    if (filter === "featured") return project.featured;
    if (filter === "fullstack")
      return (
        project.category === "Full Stack" ||
        project.category?.toLowerCase().includes("full stack")
      );
    if (filter === "rails") {
      return (
        project.category === "Ruby on Rails" ||
        project.techStack?.some((t) => t.toLowerCase().includes("rails"))
      );
    }
    if (filter === "devops") {
      return (
        project.category === "DevOps" ||
        project.techStack?.some((t) =>
          ["docker", "aws", "ci/cd", "rspec", "github actions"].some((kw) =>
            t.toLowerCase().includes(kw)
          )
        )
      );
    }
    return true;
  });

  return (
    <section
      id="projects"
      className="py-20 position-relative"
      style={{
        background: "var(--bg-surface)",
        paddingTop: "90px",
        paddingBottom: "90px",
      }}
    >
      <div className="container position-relative" style={{ zIndex: 1 }}>
        {/* Section Header */}
        <div className="text-center mb-5">
          <span className="section-tag">Engineered Solutions</span>
          <h2 className="section-title">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="section-subtitle mb-4">
            Production web platforms, secure payment architectures, and automated cloud pipelines built with Ruby on Rails & React.
          </p>

          {/* Filter Pills */}
          <div className="d-flex flex-wrap justify-content-center gap-2">
            {categories.map((cat) => {
              const isActive = filter === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setFilter(cat.id)}
                  className="btn btn-sm rounded-pill px-4 py-2 fw-semibold"
                  style={{
                    background: isActive ? "var(--gradient-primary)" : "var(--badge-bg)",
                    color: isActive ? "#ffffff" : "var(--text-secondary)",
                    border: isActive ? "none" : "1px solid var(--border-subtle)",
                    fontSize: "0.88rem",
                    boxShadow: isActive ? "0 4px 14px var(--accent-cyan-glow)" : "none",
                    transition: "all 0.25s ease",
                  }}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="row g-4 align-items-stretch">
          {filteredProjects.map((project, index) => {
            const isCrunch = project.id === "crunch-fitness" || project.title.toLowerCase().includes("crunch");

            return (
              <div key={project.id || index} className="col-lg-4 col-md-6">
                <div
                  className="glass-card h-100 d-flex flex-column overflow-hidden"
                  style={{
                    border: isCrunch
                      ? "1.5px solid rgba(245, 158, 11, 0.45)"
                      : "1px solid var(--border-subtle)",
                    transition: "transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease",
                  }}
                >
                  {/* Clean Browser Bar - Light-theme friendly */}
                  <div
                    className="d-flex align-items-center justify-content-between px-3 py-2"
                    style={{
                      background: "rgba(15, 23, 42, 0.03)",
                      borderBottom: "1px solid var(--border-subtle)",
                    }}
                  >
                    {/* Window Controls */}
                    <div className="d-flex align-items-center gap-1">
                      <span
                        className="rounded-circle d-inline-block"
                        style={{ width: 9, height: 9, background: "#f87171" }}
                      />
                      <span
                        className="rounded-circle d-inline-block"
                        style={{ width: 9, height: 9, background: "#fbbf24" }}
                      />
                      <span
                        className="rounded-circle d-inline-block"
                        style={{ width: 9, height: 9, background: "#34d399" }}
                      />
                    </div>

                    {/* Address Bar Pill */}
                    <div
                      className="d-flex align-items-center gap-1 px-3 py-1 rounded-pill"
                      style={{
                        background: "var(--badge-bg)",
                        border: "1px solid var(--border-subtle)",
                        fontSize: "0.74rem",
                        color: "var(--text-muted)",
                        maxWidth: "180px",
                      }}
                    >
                      <FaLock size={9} style={{ opacity: 0.65 }} />
                      <span className="font-mono text-truncate">
                        {project.urlPreview || "project.internal"}
                      </span>
                    </div>

                    {/* Live Production vs Source Tag */}
                    {isCrunch ? (
                      <span
                        className="badge rounded-pill d-inline-flex align-items-center gap-1"
                        style={{
                          background: "rgba(16, 185, 129, 0.14)",
                          color: "#059669",
                          border: "1px solid rgba(16, 185, 129, 0.35)",
                          fontSize: "0.7rem",
                          fontWeight: 700,
                          padding: "3px 8px",
                        }}
                      >
                        <span
                          className="rounded-circle d-inline-block animate-pulse-glow"
                          style={{ width: 6, height: 6, background: "#10b981" }}
                        />
                        LIVE
                      </span>
                    ) : (
                      <span
                        className="badge rounded-pill d-inline-flex align-items-center gap-1"
                        style={{
                          background: "var(--badge-bg)",
                          color: "var(--text-muted)",
                          border: "1px solid var(--border-subtle)",
                          fontSize: "0.7rem",
                          fontWeight: 600,
                          padding: "3px 8px",
                        }}
                      >
                        <FaCodeBranch size={9} /> CODE
                      </span>
                    )}
                  </div>

                  {/* Card Showcase Top / Banner */}
                  <div
                    className="p-4 position-relative"
                    style={{
                      background: `linear-gradient(180deg, ${project.accent}0d 0%, transparent 100%)`,
                      borderBottom: "1px solid var(--border-subtle)",
                    }}
                  >
                    <div className="d-flex align-items-center justify-content-between mb-3">
                      {/* Icon */}
                      <div
                        className="d-flex align-items-center justify-content-center rounded-3 shadow-sm"
                        style={{
                          width: 44,
                          height: 44,
                          background: project.iconBg || "var(--badge-bg)",
                          color: project.iconColor || project.accent,
                          border: `1px solid ${project.accent}33`,
                        }}
                      >
                        {project.icon || <FaRocket size={18} />}
                      </div>

                      {/* Badges on Right */}
                      <div className="d-flex align-items-center gap-2">
                        {project.featured && (
                          <span
                            className="badge rounded-pill d-inline-flex align-items-center gap-1"
                            style={{
                              background: "rgba(245, 158, 11, 0.15)",
                              color: "#d97706",
                              border: "1px solid rgba(245, 158, 11, 0.3)",
                              fontSize: "0.72rem",
                              fontWeight: 700,
                              padding: "4px 9px",
                            }}
                          >
                            <FaStar size={9} /> FEATURED
                          </span>
                        )}

                        <span
                          className="badge rounded-pill font-mono"
                          style={{
                            background: "var(--badge-bg)",
                            border: "1px solid var(--border-subtle)",
                            color: "var(--text-secondary)",
                            fontSize: "0.72rem",
                            fontWeight: 600,
                            padding: "4px 9px",
                          }}
                        >
                          {project.category}
                        </span>
                      </div>
                    </div>

                    {/* Full Project Title (never truncated) */}
                    <h3
                      className="fw-bold mb-0"
                      style={{
                        color: "var(--text-primary)",
                        fontSize: "1.2rem",
                        lineHeight: 1.35,
                      }}
                    >
                      {project.title}
                    </h3>
                  </div>

                  {/* Card Content Body */}
                  <div className="p-4 d-flex flex-column justify-content-between flex-grow-1">
                    <div>
                      {/* Description */}
                      <p
                        className="mb-3"
                        style={{
                          color: "var(--text-secondary)",
                          fontSize: "0.89rem",
                          lineHeight: 1.6,
                        }}
                      >
                        {project.description}
                      </p>

                      {/* Capabilities / Highlights Box */}
                      {project.highlights && project.highlights.length > 0 && (
                        <div
                          className="p-3 rounded-3 mb-3"
                          style={{
                            background: "var(--badge-bg)",
                            border: "1px solid var(--border-subtle)",
                          }}
                        >
                          <span
                            className="d-block fw-bold text-uppercase mb-2"
                            style={{
                              fontSize: "0.68rem",
                              letterSpacing: "0.06em",
                              color: "var(--text-muted)",
                            }}
                          >
                            Key Contributions & Architecture
                          </span>
                          <ul
                            className="list-unstyled mb-0 d-flex flex-column gap-2"
                            style={{
                              fontSize: "0.82rem",
                              color: "var(--text-secondary)",
                            }}
                          >
                            {project.highlights.map((item, hIdx) => (
                              <li
                                key={hIdx}
                                className="d-flex align-items-start gap-2"
                              >
                                <FaCheckCircle
                                  size={12}
                                  className="mt-1 flex-shrink-0"
                                  style={{ color: project.accent }}
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Tech Stack Pills */}
                      <div className="d-flex flex-wrap gap-1 mb-4">
                        {project.techStack.map((tech, i) => (
                          <span key={i} className="badge-modern">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Card Actions Footer */}
                    <div
                      className="pt-3 border-top"
                      style={{ borderColor: "var(--border-subtle)" }}
                    >
                      {/* Case 1: Crunch Fitness with verified multi-link production flows */}
                      {isCrunch && project.liveLinks && project.liveLinks.length > 0 ? (
                        <div>
                          <div className="d-flex align-items-center justify-content-between mb-2">
                            <span
                              className="fw-bold text-uppercase"
                              style={{
                                fontSize: "0.7rem",
                                letterSpacing: "0.05em",
                                color: "var(--text-muted)",
                              }}
                            >
                              Live Production Links
                            </span>
                            <span
                              className="small"
                              style={{ color: "#059669", fontSize: "0.74rem", fontWeight: 600 }}
                            >
                              Crunch.com
                            </span>
                          </div>
                          <div className="d-flex flex-wrap gap-2">
                            {project.liveLinks.map((link, lIdx) => (
                              <a
                                key={lIdx}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-sm d-inline-flex align-items-center gap-1 rounded-pill"
                                style={{
                                  background:
                                    lIdx === 0
                                      ? "var(--gradient-primary)"
                                      : "var(--badge-bg)",
                                  color: lIdx === 0 ? "#ffffff" : "var(--text-primary)",
                                  border:
                                    lIdx === 0
                                      ? "none"
                                      : "1px solid var(--border-subtle)",
                                  fontSize: "0.8rem",
                                  fontWeight: 600,
                                  padding: "6px 12px",
                                  textDecoration: "none",
                                  boxShadow:
                                    lIdx === 0
                                      ? "0 4px 12px rgba(8, 145, 178, 0.25)"
                                      : "none",
                                  transition: "all 0.2s ease",
                                }}
                              >
                                {link.label} <FaExternalLinkAlt size={9} />
                              </a>
                            ))}
                          </div>
                        </div>
                      ) : (
                        /* Case 2: Other Projects - NO dummy live URLs; clean GitHub repository link only */
                        <div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
                          {project.githubUrl ? (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn btn-sm d-inline-flex align-items-center gap-2 rounded-pill px-3 py-2 fw-semibold"
                              style={{
                                background: "var(--badge-bg)",
                                border: "1px solid var(--border-subtle)",
                                color: "var(--text-primary)",
                                fontSize: "0.83rem",
                                textDecoration: "none",
                                transition: "all 0.2s ease",
                              }}
                            >
                              <FaGithub size={14} /> Source Code
                            </a>
                          ) : (
                            <span
                              className="small text-muted font-mono"
                              style={{ fontSize: "0.78rem" }}
                            >
                              Internal Project
                            </span>
                          )}

                          <span
                            className="d-inline-flex align-items-center gap-1"
                            style={{
                              color: "var(--text-muted)",
                              fontSize: "0.76rem",
                              fontWeight: 500,
                            }}
                          >
                            <FaCheckCircle size={11} style={{ color: project.accent }} /> Verified Architecture
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
