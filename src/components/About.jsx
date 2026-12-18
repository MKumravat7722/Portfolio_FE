import React, { useEffect, useState } from "react";
import {
  FaMapMarkerAlt,
  FaEnvelope,
  FaCalendarAlt,
  FaBriefcase,
  FaGraduationCap,
  FaDownload,
  FaCheckCircle,
  FaServer,
  FaReact,
  FaShieldAlt,
  FaRocket,
} from "react-icons/fa";
import profileImage from "../assets/profile.png";
import profilePlaceholder from "../assets/profile.jpg";
import { getProfile } from "../api/api";

export default function About() {
  const [profile, setProfile] = useState({
    name: "Mohit Kumravat",
    email: "mohitkumravat22@gmail.com",
    dob: "2002-05-10",
    location: "Indore, India",
    bio: "Full Stack Developer with 3+ years of hands-on experience in Ruby on Rails, Node.js, ReactJS, and PostgreSQL. Currently working on Harris Computer (VOMS) with Node.js and React, focusing on ADA accessibility and scalable full-stack architecture.",
    experience: "3+ Years",
    availability: "Open for full-time & freelance opportunities",
    profile_image_url: profileImage,
    resume_url: "/Mohit_Kumravat_Resume.pdf",
  });

  useEffect(() => {
    getProfile()
      .then((res) => {
        if (res?.data && Object.keys(res.data).length > 0) {
          setProfile((prev) => ({
            ...prev,
            ...res.data,
            resume_url: res.data.resume_url || "/Mohit_Kumravat_Resume.pdf",
          }));
        }
      })
      .catch((err) => {
        console.error("Profile API failed, using fallback data", err);
      });
  }, []);

  const strengths = [
    {
      icon: <FaServer style={{ color: "var(--accent-cyan)" }} size={24} />,
      title: "Scalable Backend Architecture",
      desc: "Architecting clean Ruby on Rails and Node.js APIs, complex relational schemas in PostgreSQL, background jobs, and caching.",
    },
    {
      icon: <FaReact style={{ color: "var(--accent-purple)" }} size={24} />,
      title: "Interactive & Accessible React UI",
      desc: "Creating reusable React components, ADA/WCAG-compliant interfaces, reactive client state, and seamless user conversion flows.",
    },
    {
      icon: <FaShieldAlt style={{ color: "#34d399" }} size={24} />,
      title: "Secure Payments & Integrations",
      desc: "Implementing Stripe checkout, 2FA authentication, Twilio SMS alerts, and real-time Pusher feeds.",
    },
    {
      icon: <FaRocket style={{ color: "#fb7185" }} size={24} />,
      title: "DevOps & Automated Testing",
      desc: "Setting up CI/CD GitHub Actions, Docker containers, and test coverage using RSpec and Capybara.",
    },
  ];

  return (
    <section
      id="about"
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
          <span className="section-tag">About Me</span>
          <h2 className="section-title">
            Engineering with <span className="text-gradient">Purpose & Precision</span>
          </h2>
          <p className="section-subtitle">
            Bridging robust backend engineering with intuitive, responsive frontend interfaces.
          </p>
        </div>

        {/* Main Bento Layout */}
        <div className="row g-4 align-items-stretch">
          {/* Left Column: Profile Card */}
          <div className="col-lg-5">
            <div className="glass-card p-4 p-md-5 h-100 d-flex flex-column justify-content-between">
              <div>
                <div className="text-center mb-4">
                  <div
                    className="position-relative d-inline-block p-1 rounded-circle mb-3"
                    style={{
                      background: "var(--gradient-primary)",
                      boxShadow: "0 8px 30px var(--accent-cyan-glow)",
                    }}
                  >
                    <img
                      src={profile.profile_image_url || profilePlaceholder}
                      alt={profile.name}
                      className="rounded-circle object-fit-cover"
                      style={{
                        width: "160px",
                        height: "160px",
                        backgroundColor: "var(--bg-surface)",
                      }}
                    />
                  </div>
                  <h3 className="fw-bold mb-1" style={{ color: "var(--text-primary)" }}>
                    {profile.name}
                  </h3>
                  <div
                    className="fw-semibold"
                    style={{ color: "var(--accent-cyan)", fontSize: "0.95rem" }}
                  >
                    Full Stack Developer
                  </div>
                </div>

                <p
                  className="mb-4"
                  style={{
                    color: "var(--text-secondary)",
                    lineHeight: 1.7,
                    fontSize: "0.98rem",
                  }}
                >
                  {profile.bio}
                </p>

                {/* Details List */}
                <div className="d-flex flex-column gap-3 mb-4">
                  <div className="d-flex align-items-center gap-3">
                    <div
                      className="d-flex align-items-center justify-content-center rounded-circle"
                      style={{
                        width: "36px",
                        height: "36px",
                        background: "var(--badge-bg)",
                        color: "var(--accent-cyan)",
                        border: "1px solid var(--border-subtle)",
                      }}
                    >
                      <FaBriefcase size={15} />
                    </div>
                    <div>
                      <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", textTransform: "uppercase", fontWeight: 700 }}>
                        Experience
                      </div>
                      <div style={{ color: "var(--text-primary)", fontWeight: 600 }}>
                        {profile.experience}
                      </div>
                    </div>
                  </div>

                  <div className="d-flex align-items-center gap-3">
                    <div
                      className="d-flex align-items-center justify-content-center rounded-circle"
                      style={{
                        width: "36px",
                        height: "36px",
                        background: "var(--badge-bg)",
                        color: "var(--accent-cyan)",
                        border: "1px solid var(--border-subtle)",
                      }}
                    >
                      <FaMapMarkerAlt size={15} />
                    </div>
                    <div>
                      <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", textTransform: "uppercase", fontWeight: 700 }}>
                        Location
                      </div>
                      <div style={{ color: "var(--text-primary)", fontWeight: 600 }}>
                        {profile.location}
                      </div>
                    </div>
                  </div>

                  <div className="d-flex align-items-center gap-3">
                    <div
                      className="d-flex align-items-center justify-content-center rounded-circle"
                      style={{
                        width: "36px",
                        height: "36px",
                        background: "var(--badge-bg)",
                        color: "var(--accent-cyan)",
                        border: "1px solid var(--border-subtle)",
                      }}
                    >
                      <FaEnvelope size={15} />
                    </div>
                    <div>
                      <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", textTransform: "uppercase", fontWeight: 700 }}>
                        Email
                      </div>
                      <a
                        href={`mailto:${profile.email}`}
                        className="text-decoration-none"
                        style={{ color: "var(--text-primary)", fontWeight: 600 }}
                      >
                        {profile.email}
                      </a>
                    </div>
                  </div>

                  <div className="d-flex align-items-center gap-3">
                    <div
                      className="d-flex align-items-center justify-content-center rounded-circle"
                      style={{
                        width: "36px",
                        height: "36px",
                        background: "var(--badge-bg)",
                        color: "var(--accent-emerald)",
                        border: "1px solid var(--border-subtle)",
                      }}
                    >
                      <FaCheckCircle size={15} />
                    </div>
                    <div>
                      <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", textTransform: "uppercase", fontWeight: 700 }}>
                        Availability
                      </div>
                      <div style={{ color: "var(--text-primary)", fontWeight: 600 }}>
                        {profile.availability}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                {profile.resume_url ? (
                  <a
                    href={profile.resume_url}
                    className="btn-modern-primary w-100 text-center"
                    target="_blank"
                    rel="noopener noreferrer"
                    download="Mohit_Kumravat_Resume.pdf"
                  >
                    <FaDownload size={14} /> Download Resume
                  </a>
                ) : (
                  <a
                    href="#contact"
                    className="btn-modern-primary w-100 text-center"
                  >
                    Request Resume / CV
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Strengths & Highlights */}
          <div className="col-lg-7 d-flex flex-column gap-4">
            {/* Quick Metrics Bar */}
            <div className="glass-card p-4">
              <div className="row g-3 text-center">
                <div className="col-sm-4">
                  <div className="fw-bold fs-2 text-gradient">3+</div>
                  <div style={{ color: "var(--text-secondary)", fontSize: "0.85rem", fontWeight: 600 }}>
                    Years Active Dev
                  </div>
                </div>
                <div className="col-sm-4 border-start border-end" style={{ borderColor: "var(--border-subtle)" }}>
                  <div className="fw-bold fs-2 text-gradient">10+</div>
                  <div style={{ color: "var(--text-secondary)", fontSize: "0.85rem", fontWeight: 600 }}>
                    Shipped Projects
                  </div>
                </div>
                <div className="col-sm-4">
                  <div className="fw-bold fs-2 text-gradient">B.Tech</div>
                  <div style={{ color: "var(--text-secondary)", fontSize: "0.85rem", fontWeight: 600 }}>
                    Computer Science
                  </div>
                </div>
              </div>
            </div>

            {/* Strengths 2x2 Grid */}
            <div className="row g-3">
              {strengths.map((item, idx) => (
                <div key={idx} className="col-sm-6">
                  <div className="glass-card p-4 h-100">
                    <div className="mb-3">{item.icon}</div>
                    <h4
                      className="fw-bold mb-2"
                      style={{ fontSize: "1.05rem", color: "var(--text-primary)" }}
                    >
                      {item.title}
                    </h4>
                    <p
                      className="mb-0"
                      style={{
                        fontSize: "0.88rem",
                        color: "var(--text-secondary)",
                        lineHeight: 1.6,
                      }}
                    >
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* What I Deliver Banner */}
            <div
              className="glass-card p-4"
              style={{
                borderLeft: "4px solid var(--accent-cyan)",
              }}
            >
              <h4 className="fw-bold mb-2 fs-6" style={{ color: "var(--text-primary)" }}>
                Engineering Values
              </h4>
              <p className="mb-0" style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>
                I believe in writing clean, readable, self-documenting code backed by solid automated tests. Whether implementing dynamic payment flows or designing resilient database schemas, I focus on business goals, speed, and long-term maintainability.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
