import React, { useState } from "react";
import {
  FaEnvelope,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaPaperPlane,
  FaCheckCircle,
  FaExclamationCircle,
  FaClock,
} from "react-icons/fa";
import { sendContactMessage } from "../api/api";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      const res = await sendContactMessage(form);
      if (res?.data?.status === "success" || res?.status === 200 || res?.status === 201) {
        setStatus({
          type: "success",
          message: "Message sent successfully! I will get back to you as soon as possible.",
        });
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus({
          type: "error",
          message: res?.data?.message || "Something went wrong. Please reach out via email.",
        });
      }
    } catch (err) {
      console.error("Contact API error:", err);
      // Friendly message with direct email backup
      setStatus({
        type: "error",
        message:
          "Unable to send message via API. Please feel free to email me directly at mohitkumravat22@gmail.com!",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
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
          <span className="section-tag">Get in Touch</span>
          <h2 className="section-title">
            Let's <span className="text-gradient">Connect & Build</span>
          </h2>
          <p className="section-subtitle">
            Have a project in mind, an engineering opportunity, or just want to discuss Ruby on Rails, Node.js & React architecture? My inbox is always open.
          </p>
        </div>

        <div className="row g-4 align-items-stretch">
          {/* Left Column: Direct Contact & Social Cards */}
          <div className="col-lg-5">
            <div className="glass-card p-4 p-md-5 h-100 d-flex flex-column justify-content-between">
              <div>
                <h3 className="fw-bold mb-3" style={{ color: "var(--text-primary)", fontSize: "1.4rem" }}>
                  Contact Information
                </h3>
                <p className="mb-4" style={{ color: "var(--text-secondary)", lineHeight: 1.7 }}>
                  I’m actively looking for full-stack developer roles and contract projects. Feel free to reach out via the form or through any of the channels below.
                </p>

                <div className="d-flex flex-column gap-3 mb-4">
                  {/* Email */}
                  <div className="d-flex align-items-center gap-3">
                    <div
                      className="d-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
                      style={{
                        width: "44px",
                        height: "44px",
                        background: "var(--badge-bg)",
                        border: "1px solid var(--border-subtle)",
                        color: "var(--accent-cyan)",
                      }}
                    >
                      <FaEnvelope size={18} />
                    </div>
                    <div>
                      <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", textTransform: "uppercase", fontWeight: 700 }}>
                        Email
                      </div>
                      <a
                        href="mailto:mohitkumravat22@gmail.com"
                        className="text-decoration-none fw-semibold"
                        style={{ color: "var(--text-primary)" }}
                      >
                        mohitkumravat22@gmail.com
                      </a>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="d-flex align-items-center gap-3">
                    <div
                      className="d-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
                      style={{
                        width: "44px",
                        height: "44px",
                        background: "var(--badge-bg)",
                        border: "1px solid var(--border-subtle)",
                        color: "var(--accent-cyan)",
                      }}
                    >
                      <FaMapMarkerAlt size={18} />
                    </div>
                    <div>
                      <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", textTransform: "uppercase", fontWeight: 700 }}>
                        Location
                      </div>
                      <div className="fw-semibold" style={{ color: "var(--text-primary)" }}>
                        Indore, Madhya Pradesh, India
                      </div>
                    </div>
                  </div>

                  {/* Response Time */}
                  <div className="d-flex align-items-center gap-3">
                    <div
                      className="d-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
                      style={{
                        width: "44px",
                        height: "44px",
                        background: "var(--badge-bg)",
                        border: "1px solid var(--border-subtle)",
                        color: "var(--accent-emerald)",
                      }}
                    >
                      <FaClock size={18} />
                    </div>
                    <div>
                      <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", textTransform: "uppercase", fontWeight: 700 }}>
                        Response Time
                      </div>
                      <div className="fw-semibold" style={{ color: "var(--text-primary)" }}>
                        Usually within 24 hours
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="pt-4 border-top" style={{ borderColor: "var(--border-subtle)" }}>
                <div style={{ fontSize: "0.82rem", color: "var(--text-muted)", fontWeight: 700, marginBottom: "12px" }}>
                  FIND ME ON SOCIALS
                </div>
                <div className="d-flex gap-2">
                  <a
                    href="https://github.com/MKumravat7722"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-sm d-flex align-items-center justify-content-center rounded-3"
                    style={{
                      width: "42px",
                      height: "42px",
                      background: "var(--badge-bg)",
                      border: "1px solid var(--border-subtle)",
                      color: "var(--text-primary)",
                      transition: "all 0.2s ease",
                    }}
                    aria-label="GitHub"
                  >
                    <FaGithub size={18} />
                  </a>

                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-sm d-flex align-items-center justify-content-center rounded-3"
                    style={{
                      width: "42px",
                      height: "42px",
                      background: "var(--badge-bg)",
                      border: "1px solid var(--border-subtle)",
                      color: "var(--text-primary)",
                      transition: "all 0.2s ease",
                    }}
                    aria-label="LinkedIn"
                  >
                    <FaLinkedin size={18} />
                  </a>

                  <a
                    href="https://twitter.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-sm d-flex align-items-center justify-content-center rounded-3"
                    style={{
                      width: "42px",
                      height: "42px",
                      background: "var(--badge-bg)",
                      border: "1px solid var(--border-subtle)",
                      color: "var(--text-primary)",
                      transition: "all 0.2s ease",
                    }}
                    aria-label="Twitter"
                  >
                    <FaTwitter size={18} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Message Form */}
          <div className="col-lg-7">
            <div className="glass-card p-4 p-md-5 h-100">
              <h3 className="fw-bold mb-3" style={{ color: "var(--text-primary)", fontSize: "1.4rem" }}>
                Send a Message
              </h3>
              <p className="mb-4" style={{ color: "var(--text-secondary)", fontSize: "0.95rem" }}>
                Fill out the form below and I’ll receive your message directly.
              </p>

              <form onSubmit={handleSubmit} className="d-flex flex-column gap-3">
                <div>
                  <label
                    htmlFor="name"
                    className="form-label fw-semibold"
                    style={{ color: "var(--text-primary)", fontSize: "0.88rem" }}
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    className="form-control"
                    placeholder="e.g. John Doe"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    style={{
                      background: "var(--input-bg)",
                      color: "var(--text-primary)",
                      border: "1px solid var(--border-subtle)",
                      borderRadius: "10px",
                      padding: "12px 16px",
                      fontSize: "0.95rem",
                    }}
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="form-label fw-semibold"
                    style={{ color: "var(--text-primary)", fontSize: "0.88rem" }}
                  >
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    className="form-control"
                    placeholder="e.g. john@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    style={{
                      background: "var(--input-bg)",
                      color: "var(--text-primary)",
                      border: "1px solid var(--border-subtle)",
                      borderRadius: "10px",
                      padding: "12px 16px",
                      fontSize: "0.95rem",
                    }}
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="form-label fw-semibold"
                    style={{ color: "var(--text-primary)", fontSize: "0.88rem" }}
                  >
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows="5"
                    className="form-control"
                    placeholder="Tell me about your project, team, or opportunity..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    style={{
                      background: "var(--input-bg)",
                      color: "var(--text-primary)",
                      border: "1px solid var(--border-subtle)",
                      borderRadius: "10px",
                      padding: "12px 16px",
                      fontSize: "0.95rem",
                      resize: "vertical",
                    }}
                  />
                </div>

                {/* Status Message Alert */}
                {status.message && (
                  <div
                    className="p-3 rounded-3 d-flex align-items-center gap-2"
                    style={{
                      background:
                        status.type === "success"
                          ? "rgba(16, 185, 129, 0.12)"
                          : "rgba(239, 68, 68, 0.12)",
                      border: `1px solid ${
                        status.type === "success"
                          ? "rgba(16, 185, 129, 0.4)"
                          : "rgba(239, 68, 68, 0.4)"
                      }`,
                      color:
                        status.type === "success"
                          ? "var(--accent-emerald)"
                          : "var(--accent-rose)",
                      fontSize: "0.9rem",
                    }}
                  >
                    {status.type === "success" ? (
                      <FaCheckCircle size={16} className="flex-shrink-0" />
                    ) : (
                      <FaExclamationCircle size={16} className="flex-shrink-0" />
                    )}
                    <span>{status.message}</span>
                  </div>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-modern-primary w-100"
                    style={{ padding: "14px 28px" }}
                  >
                    {loading ? (
                      <span>Sending Message...</span>
                    ) : (
                      <>
                        <span>Send Message</span> <FaPaperPlane size={15} />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}