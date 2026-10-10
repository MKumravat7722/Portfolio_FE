import React, { useState, useEffect } from "react";
import { FaSun, FaMoon, FaBars, FaTimes, FaCode } from "react-icons/fa";
import { useTheme } from "../context/ThemeContext";

const NAV_ITEMS = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Services", href: "#services" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      const sections = NAV_ITEMS.map((item) => item.href.substring(1));
      const scrollPos = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href) => {
    setMobileOpen(false);
    if (href === "#home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      <nav
        className={`fixed-top transition-all duration-300 py-3 ${
          scrolled
            ? "glass-nav-scrolled"
            : "glass-nav-top"
        }`}
        style={{
          zIndex: 1050,
          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)",
          background: scrolled ? "var(--nav-bg)" : "transparent",
          borderBottom: scrolled ? "1px solid var(--border-subtle)" : "1px solid transparent",
          transition: "all 0.3s ease",
        }}
      >
        <div className="container d-flex align-items-center justify-content-between">
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={() => handleNavClick("#home")}
            className="d-flex align-items-center gap-2 text-decoration-none"
            style={{ color: "var(--text-primary)" }}
          >
            <div
              className="d-flex align-items-center justify-content-center rounded-3"
              style={{
                width: "36px",
                height: "36px",
                background: "var(--gradient-primary)",
                color: "#ffffff",
                boxShadow: "0 4px 14px var(--accent-cyan-glow)",
              }}
            >
              <FaCode size={18} />
            </div>
            <span className="fw-bold fs-5 tracking-tight">
              Mohit<span style={{ color: "var(--accent-cyan)" }}>.dev</span>
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="d-none d-lg-flex align-items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className={`text-decoration-none px-3 py-1 rounded-pill transition-all ${
                    isActive ? "nav-link-active" : "nav-link-idle"
                  }`}
                  style={{
                    fontSize: "0.9rem",
                    fontWeight: 600,
                    color: isActive ? "var(--accent-cyan)" : "var(--text-secondary)",
                    backgroundColor: isActive ? "var(--accent-cyan-glow)" : "transparent",
                    transition: "all 0.2s ease",
                  }}
                >
                  {item.name}
                </a>
              );
            })}
          </div>

          {/* Controls: Theme Toggle & Action */}
          <div className="d-flex align-items-center gap-2">
            <button
              onClick={toggleTheme}
              className="btn btn-sm d-flex align-items-center justify-content-center rounded-circle border-0"
              style={{
                width: "40px",
                height: "40px",
                background: "var(--badge-bg)",
                border: "1px solid var(--border-subtle)",
                color: "var(--text-primary)",
                transition: "all 0.2s ease",
              }}
              title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <FaSun size={17} style={{ color: "#fbbf24" }} />
              ) : (
                <FaMoon size={16} style={{ color: "#6366f1" }} />
              )}
            </button>

            <a
              href="/Mohit_Kumravat_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download="Mohit_Kumravat_Resume.pdf"
              className="btn-modern-outline d-none d-md-inline-flex"
              style={{
                padding: "8px 18px",
                fontSize: "0.85rem",
              }}
            >
              Resume
            </a>

            <a
              href="#contact"
              className="btn-modern-primary d-none d-sm-inline-flex"
              style={{
                padding: "8px 20px",
                fontSize: "0.88rem",
              }}
            >
              Let's Connect
            </a>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="btn btn-sm d-lg-none d-flex align-items-center justify-content-center rounded-3 border-0"
              style={{
                width: "40px",
                height: "40px",
                background: "var(--badge-bg)",
                color: "var(--text-primary)",
              }}
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileOpen && (
          <div
            className="d-lg-none mt-3 py-3 px-4 border-top"
            style={{
              background: "var(--bg-card)",
              backdropFilter: "blur(20px)",
              borderColor: "var(--border-subtle)",
            }}
          >
            <div className="d-flex flex-column gap-2">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.href.substring(1);
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={() => handleNavClick(item.href)}
                    className="text-decoration-none py-2 px-3 rounded-3"
                    style={{
                      fontSize: "1rem",
                      fontWeight: 600,
                      color: isActive ? "var(--accent-cyan)" : "var(--text-primary)",
                      background: isActive ? "var(--accent-cyan-glow)" : "transparent",
                    }}
                  >
                    {item.name}
                  </a>
                );
              })}
              <div className="pt-2 d-flex flex-column gap-2">
                <a
                  href="/Mohit_Kumravat_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  download="Mohit_Kumravat_Resume.pdf"
                  className="btn-modern-outline w-100 text-center"
                >
                  Download Resume
                </a>
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="btn-modern-primary w-100 text-center"
                >
                  Let's Connect
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
