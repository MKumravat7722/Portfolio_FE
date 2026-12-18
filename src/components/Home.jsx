import React, { useEffect, useState } from "react";
import { FaArrowRight, FaPaperPlane, FaGithub, FaLinkedin, FaEnvelope, FaFileDownload } from "react-icons/fa";
import { SiRubyonrails, SiNodedotjs, SiReact, SiPostgresql, SiDocker } from "react-icons/si";
import profileImg from "../assets/profile.png";
import { getHomeData } from "../api/api";

export default function Home() {
  const [homeData, setHomeData] = useState({
    name: "Mohit Kumravat",
    title: "Full Stack Developer",
    subtitle: "Building modern, scalable web apps with Ruby on Rails, Node.js, and React",
    description:
      "Passionate Full Stack Developer specializing in Ruby on Rails, Node.js, ReactJS, and PostgreSQL. With 3+ years of production experience, I design robust RESTful APIs, accessible enterprise interfaces, and automated CI/CD pipelines.",
  });

  useEffect(() => {
    getHomeData()
      .then((res) => {
        if (res?.data && Object.keys(res.data).length > 0) {
          setHomeData((prev) => ({
            ...prev,
            ...res.data,
          }));
        }
      })
      .catch((err) => {
        console.error("Home API failed, using fallback data", err);
      });
  }, []);

  return (
    <section
      id="home"
      className="position-relative overflow-hidden d-flex align-items-center"
      style={{
        minHeight: "100vh",
        paddingTop: "120px",
        paddingBottom: "80px",
        background: "var(--bg-body)",
      }}
    >
      {/* Ambient background glowing orbs */}
      <div
        className="glow-orb orb-cyan"
        style={{
          top: "10%",
          left: "5%",
          width: "480px",
          height: "480px",
        }}
      />
      <div
        className="glow-orb orb-purple"
        style={{
          bottom: "10%",
          right: "5%",
          width: "440px",
          height: "440px",
        }}
      />

      <div className="container position-relative" style={{ zIndex: 1 }}>
        <div className="row align-items-center g-5">
          {/* Left Column: Headline & Intro */}
          <div className="col-lg-7 text-start">
            {/* Status Badge */}
            <div
              className="d-inline-flex align-items-center gap-2 px-3 py-2 rounded-pill mb-4"
              style={{
                background: "var(--badge-bg)",
                border: "1px solid var(--border-subtle)",
                backdropFilter: "blur(10px)",
              }}
            >
              <span
                className="d-inline-block rounded-circle"
                style={{
                  width: "10px",
                  height: "10px",
                  backgroundColor: "var(--accent-emerald)",
                  boxShadow: "0 0 10px var(--accent-emerald)",
                }}
              />
              <span
                style={{
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  color: "var(--text-secondary)",
                }}
              >
                Available for Full-Time & Freelance Roles
              </span>
            </div>

            {/* Main Heading */}
            <h1
              className="fw-extrabold mb-3"
              style={{
                fontSize: "clamp(2.4rem, 5vw, 4rem)",
                fontWeight: 800,
                letterSpacing: "-0.03em",
                lineHeight: 1.15,
                color: "var(--text-primary)",
              }}
            >
              Hi, I’m <br className="d-none d-sm-block" />
              <span className="text-gradient">{homeData.name}</span>
            </h1>

            {/* Role & Subtitle */}
            <h2
              className="fs-4 fw-semibold mb-3"
              style={{ color: "var(--accent-cyan)" }}
            >
              {homeData.title} &nbsp;•&nbsp; <span style={{ color: "var(--text-secondary)" }}>Ruby on Rails, Node.js & React</span>
            </h2>

            {/* Bio description */}
            <p
              className="lead mb-4"
              style={{
                color: "var(--text-secondary)",
                fontSize: "1.1rem",
                maxWidth: "600px",
                lineHeight: 1.7,
              }}
            >
              {homeData.description}
            </p>

            {/* CTA Buttons */}
            <div className="d-flex flex-wrap gap-3 mb-5">
              <a href="#projects" className="btn-modern-primary">
                View My Projects <FaArrowRight size={14} />
              </a>
              <a
                href="/Mohit_Kumravat_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                download="Mohit_Kumravat_Resume.pdf"
                className="btn-modern-outline"
              >
                <FaFileDownload size={14} /> Resume
              </a>
              <a href="#contact" className="btn-modern-outline">
                Contact Me <FaPaperPlane size={14} />
              </a>
            </div>

            {/* Social Icons Quick Row */}
            <div className="d-flex align-items-center gap-3 mb-4">
              <span style={{ fontSize: "0.85rem", color: "var(--text-muted)", fontWeight: 600 }}>
                CONNECT:
              </span>
              <a
                href="https://github.com/MKumravat7722"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm rounded-circle d-flex align-items-center justify-content-center social-icon-btn"
                aria-label="GitHub"
              >
                <FaGithub size={17} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm rounded-circle d-flex align-items-center justify-content-center social-icon-btn"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={17} />
              </a>
              <a
                href="mailto:mohitkumravat22@gmail.com"
                className="btn btn-sm rounded-circle d-flex align-items-center justify-content-center social-icon-btn"
                aria-label="Email"
              >
                <FaEnvelope size={17} />
              </a>
            </div>

            {/* Quick Stats Grid */}
            <div
              className="row g-3 pt-3 border-top"
              style={{ borderColor: "var(--border-subtle)", maxWidth: "580px" }}
            >
              <div className="col-4">
                <div className="fw-bold fs-3 text-gradient">3+</div>
                <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", fontWeight: 600 }}>
                  Years Experience
                </div>
              </div>
              <div className="col-4">
                <div className="fw-bold fs-3 text-gradient">10+</div>
                <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", fontWeight: 600 }}>
                  Full-Stack Projects
                </div>
              </div>
              <div className="col-4">
                <div className="fw-bold fs-3 text-gradient">100%</div>
                <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", fontWeight: 600 }}>
                  Tested & Scalable
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Profile Showcase & Floating Tech Cards */}
          <div className="col-lg-5 text-center position-relative">
            <div
              className="position-relative mx-auto d-inline-block"
              style={{ maxWidth: "420px" }}
            >
              {/* Backlight Ambient Glow */}
              <div
                className="position-absolute top-50 start-50 translate-middle rounded-circle"
                style={{
                  width: "320px",
                  height: "320px",
                  background: "var(--gradient-primary)",
                  filter: "blur(60px)",
                  opacity: 0.35,
                  zIndex: 0,
                }}
              />

              {/* Profile Image Frame */}
              <div
                className="position-relative rounded-4 overflow-hidden shadow-2xl glass-card p-3"
                style={{
                  border: "2px solid var(--border-hover)",
                  background: "var(--bg-card)",
                }}
              >
                <img
                  src={profileImg}
                  alt={homeData.name}
                  className="img-fluid rounded-3"
                  style={{
                    maxHeight: "380px",
                    width: "100%",
                    objectFit: "cover",
                    objectPosition: "top",
                  }}
                />

                {/* Live Code Snippet Overlay */}
                <div
                  className="mt-3 p-3 rounded-3 text-start font-mono"
                  style={{
                    background: "rgba(0, 0, 0, 0.4)",
                    border: "1px solid var(--border-subtle)",
                    fontSize: "0.78rem",
                    lineHeight: 1.5,
                  }}
                >
                  <div className="d-flex align-items-center gap-1 mb-2">
                    <span className="rounded-circle d-inline-block" style={{ width: 8, height: 8, background: "#ef4444" }} />
                    <span className="rounded-circle d-inline-block" style={{ width: 8, height: 8, background: "#f59e0b" }} />
                    <span className="rounded-circle d-inline-block" style={{ width: 8, height: 8, background: "#10b981" }} />
                    <span className="ms-2" style={{ color: "var(--text-muted)", fontSize: "0.72rem" }}>developer.rb</span>
                  </div>
                  <div style={{ color: "var(--text-secondary)" }}>
                    <span style={{ color: "#f43f5e" }}>class</span> <span style={{ color: "#38bdf8" }}>Developer</span> &lt; <span style={{ color: "#818cf8" }}>FullStack</span>
                  </div>
                  <div className="ps-3" style={{ color: "var(--text-secondary)" }}>
                    <span style={{ color: "var(--accent-cyan)" }}>skills:</span> [
                    <span style={{ color: "#34d399" }}>"Rails"</span>,{" "}
                    <span style={{ color: "#34d399" }}>"Node.js"</span>,{" "}
                    <span style={{ color: "#34d399" }}>"React"</span>,{" "}
                    <span style={{ color: "#34d399" }}>"PostgreSQL"</span>]
                  </div>
                  <div className="ps-3" style={{ color: "var(--text-secondary)" }}>
                    <span style={{ color: "var(--accent-cyan)" }}>status:</span>{" "}
                    <span style={{ color: "#fbbf24" }}>:ready_for_hire</span>
                  </div>
                  <div style={{ color: "#f43f5e" }}>end</div>
                </div>
              </div>

              {/* Floating Tech Badges */}
              <div
                className="position-absolute d-flex align-items-center gap-2 px-3 py-2 rounded-pill shadow-lg animate-float"
                style={{
                  top: "8%",
                  left: "-25px",
                  background: "var(--bg-card)",
                  border: "1px solid var(--border-hover)",
                  color: "#ef4444",
                  backdropFilter: "blur(12px)",
                  zIndex: 2,
                  fontSize: "0.85rem",
                  fontWeight: 700,
                }}
              >
                <SiRubyonrails size={20} />
                <span style={{ color: "var(--text-primary)" }}>Rails 7</span>
              </div>

              <div
                className="position-absolute d-flex align-items-center gap-2 px-3 py-2 rounded-pill shadow-lg animate-float"
                style={{
                  top: "45%",
                  left: "-30px",
                  animationDelay: "0.8s",
                  background: "var(--bg-card)",
                  border: "1px solid var(--border-hover)",
                  color: "#22c55e",
                  backdropFilter: "blur(12px)",
                  zIndex: 2,
                  fontSize: "0.85rem",
                  fontWeight: 700,
                }}
              >
                <SiNodedotjs size={18} />
                <span style={{ color: "var(--text-primary)" }}>Node.js</span>
              </div>

              <div
                className="position-absolute d-flex align-items-center gap-2 px-3 py-2 rounded-pill shadow-lg animate-float"
                style={{
                  top: "40%",
                  right: "-25px",
                  animationDelay: "1.5s",
                  background: "var(--bg-card)",
                  border: "1px solid var(--border-hover)",
                  color: "#06b6d4",
                  backdropFilter: "blur(12px)",
                  zIndex: 2,
                  fontSize: "0.85rem",
                  fontWeight: 700,
                }}
              >
                <SiReact size={18} />
                <span style={{ color: "var(--text-primary)" }}>ReactJS</span>
              </div>

              <div
                className="position-absolute d-flex align-items-center gap-2 px-3 py-2 rounded-pill shadow-lg animate-float"
                style={{
                  bottom: "-15px",
                  left: "20px",
                  animationDelay: "2.5s",
                  background: "var(--bg-card)",
                  border: "1px solid var(--border-hover)",
                  color: "#3b82f6",
                  backdropFilter: "blur(12px)",
                  zIndex: 2,
                  fontSize: "0.85rem",
                  fontWeight: 700,
                }}
              >
                <SiPostgresql size={18} />
                <span style={{ color: "var(--text-primary)" }}>PostgreSQL</span>
              </div>

              <div
                className="position-absolute d-flex align-items-center gap-2 px-3 py-2 rounded-pill shadow-lg animate-float"
                style={{
                  bottom: "35px",
                  right: "-20px",
                  animationDelay: "3s",
                  background: "var(--bg-card)",
                  border: "1px solid var(--border-hover)",
                  color: "#2563eb",
                  backdropFilter: "blur(12px)",
                  zIndex: 2,
                  fontSize: "0.85rem",
                  fontWeight: 700,
                }}
              >
                <SiDocker size={18} />
                <span style={{ color: "var(--text-primary)" }}>Docker & CI</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
