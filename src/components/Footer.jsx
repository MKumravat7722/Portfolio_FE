import React, { useEffect, useState } from "react";
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaArrowUp, FaHeart, FaCode } from "react-icons/fa";
import { getHomeData } from "../api/api";

export default function Footer() {
  const [homeData, setHomeData] = useState({
    name: "Mohit Kumravat",
    title: "Full Stack Developer",
  });

  useEffect(() => {
    getHomeData()
      .then((res) => {
        if (res?.data && Object.keys(res.data).length > 0) {
          setHomeData(res.data);
        }
      })
      .catch((err) => console.error("Footer fallback active", err));
  }, []);

  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      className="py-5 position-relative border-top"
      style={{
        background: "var(--bg-body)",
        borderColor: "var(--border-subtle)",
        transition: "all 0.3s ease",
      }}
    >
      <div className="container position-relative" style={{ zIndex: 1 }}>
        <div className="row g-4 align-items-center justify-content-between mb-4">
          {/* Brand & Tagline */}
          <div className="col-md-5 text-center text-md-start">
            <a
              href="#home"
              onClick={scrollToTop}
              className="d-inline-flex align-items-center gap-2 text-decoration-none mb-2"
              style={{ color: "var(--text-primary)" }}
            >
              <div
                className="d-flex align-items-center justify-content-center rounded-3"
                style={{
                  width: "32px",
                  height: "32px",
                  background: "var(--gradient-primary)",
                  color: "#ffffff",
                }}
              >
                <FaCode size={16} />
              </div>
              <span className="fw-bold fs-5 tracking-tight">
                Mohit<span style={{ color: "var(--accent-cyan)" }}>.dev</span>
              </span>
            </a>
            <p
              className="mb-0"
              style={{
                color: "var(--text-secondary)",
                fontSize: "0.9rem",
                maxWidth: "360px",
              }}
            >
              Full Stack Developer specializing in Ruby on Rails, Node.js & React. Engineering scalable architectures and modern web apps.
            </p>
          </div>

          {/* Quick Nav Links */}
          <div className="col-md-4 text-center">
            <div className="d-flex flex-wrap justify-content-center gap-3">
              {[
                { name: "About", href: "#about" },
                { name: "Experience", href: "#experience" },
                { name: "Projects", href: "#projects" },
                { name: "Skills", href: "#skills" },
                { name: "Services", href: "#services" },
                { name: "Contact", href: "#contact" },
              ].map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-decoration-none"
                  style={{
                    color: "var(--text-secondary)",
                    fontSize: "0.88rem",
                    fontWeight: 600,
                    transition: "color 0.2s ease",
                  }}
                  onMouseEnter={(e) => (e.target.style.color = "var(--accent-cyan)")}
                  onMouseLeave={(e) => (e.target.style.color = "var(--text-secondary)")}
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>

          {/* Social Icons & Back to Top */}
          <div className="col-md-3 text-center text-md-end">
            <div className="d-flex justify-content-center justify-content-md-end align-items-center gap-2 mb-2">
              <a
                href="https://github.com/MKumravat7722"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="btn btn-sm d-flex align-items-center justify-content-center rounded-circle"
                style={{
                  width: "38px",
                  height: "38px",
                  background: "var(--badge-bg)",
                  border: "1px solid var(--border-subtle)",
                  color: "var(--text-primary)",
                  transition: "all 0.2s ease",
                }}
              >
                <FaGithub size={17} />
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="btn btn-sm d-flex align-items-center justify-content-center rounded-circle"
                style={{
                  width: "38px",
                  height: "38px",
                  background: "var(--badge-bg)",
                  border: "1px solid var(--border-subtle)",
                  color: "var(--text-primary)",
                  transition: "all 0.2s ease",
                }}
              >
                <FaLinkedin size={17} />
              </a>

              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="btn btn-sm d-flex align-items-center justify-content-center rounded-circle"
                style={{
                  width: "38px",
                  height: "38px",
                  background: "var(--badge-bg)",
                  border: "1px solid var(--border-subtle)",
                  color: "var(--text-primary)",
                  transition: "all 0.2s ease",
                }}
              >
                <FaTwitter size={17} />
              </a>

              <a
                href="mailto:mohitkumravat22@gmail.com"
                aria-label="Email"
                className="btn btn-sm d-flex align-items-center justify-content-center rounded-circle"
                style={{
                  width: "38px",
                  height: "38px",
                  background: "var(--badge-bg)",
                  border: "1px solid var(--border-subtle)",
                  color: "var(--text-primary)",
                  transition: "all 0.2s ease",
                }}
              >
                <FaEnvelope size={17} />
              </a>
            </div>

            <div>
              <a
                href="#home"
                onClick={scrollToTop}
                className="btn btn-link btn-sm text-decoration-none p-0 d-inline-flex align-items-center gap-1"
                style={{ color: "var(--accent-cyan)", fontSize: "0.84rem", fontWeight: 600 }}
              >
                Back to Top <FaArrowUp size={11} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Credit Bar */}
        <div
          className="pt-4 border-top d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2 text-center"
          style={{ borderColor: "var(--border-subtle)" }}
        >
          <div style={{ color: "var(--text-muted)", fontSize: "0.82rem" }}>
            © {new Date().getFullYear()} {homeData.name || "Mohit Kumravat"}. All rights reserved.
          </div>
          <div style={{ color: "var(--text-muted)", fontSize: "0.82rem" }}>
            Crafted with React, Node.js, Ruby on Rails & Modern Web Standards
          </div>
        </div>
      </div>
    </footer>
  );
}