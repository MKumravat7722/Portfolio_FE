import React, { useEffect, useState } from "react";
import { FaGraduationCap, FaCalendarAlt, FaAward, FaUniversity } from "react-icons/fa";
import { getEducation } from "../api/api";

export default function Education() {
  const [education, setEducation] = useState([
    {
      degree: "Bachelor of Technology in Computer Science",
      institution: "Swami Vivekanand College Of Engineering, Indore",
      year: "2019 – 2023",
      grade: "CGPA: 7.22",
      description: "Core coursework in Data Structures, Algorithms, Database Management Systems, Operating Systems, and Object-Oriented Software Engineering.",
    },
    {
      degree: "Higher Secondary (12th - PCM)",
      institution: "Saraswati Vidhya Mandir, Pipalrawan",
      year: "2018 – 2019",
      grade: "83.6%",
      description: "Focused on Physics, Chemistry, and Advanced Mathematics.",
    },
    {
      degree: "Secondary School Certificate (10th)",
      institution: "Saraswati Vidhya Mandir, Pipalrawan",
      year: "2016 – 2017",
      grade: "80.6%",
      description: "Foundational secondary education with distinction in Mathematics and Science.",
    },
  ]);

  useEffect(() => {
    getEducation()
      .then((res) => {
        if (Array.isArray(res?.data) && res.data.length > 0) {
          setEducation(res.data);
        }
      })
      .catch((err) =>
        console.error("Education API fallback active", err)
      );
  }, []);

  return (
    <section
      id="education"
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
          <span className="section-tag">Academic Background</span>
          <h2 className="section-title">
            Education & <span className="text-gradient">Qualifications</span>
          </h2>
          <p className="section-subtitle">
            Strong foundational computer science background and continuous learning in software engineering disciplines.
          </p>
        </div>

        {/* Education Timeline */}
        <div className="row justify-content-center">
          <div className="col-lg-9">
            <div className="position-relative" style={{ paddingLeft: "54px" }}>
              {/* Timeline Bar */}
              <div
                className="position-absolute top-0 bottom-0"
                style={{
                  width: "4px",
                  background: "var(--gradient-primary)",
                  borderRadius: "999px",
                  left: "20px",
                }}
              />

              <div className="d-flex flex-column gap-4">
                {education.map((edu, idx) => (
                  <div key={idx} className="position-relative">
                    {/* Timeline Node Dot */}
                    <div
                      className="position-absolute top-0 d-flex align-items-center justify-content-center rounded-circle"
                      style={{
                        left: "-54px",
                        width: "42px",
                        height: "42px",
                        background: "var(--bg-surface-elevated)",
                        border: "3px solid var(--accent-purple)",
                        boxShadow: "0 0 14px var(--accent-purple-glow)",
                        color: "var(--accent-purple)",
                        zIndex: 2,
                      }}
                    >
                      <FaGraduationCap size={15} />
                    </div>

                    {/* Timeline Card */}
                    <div className="glass-card p-4 p-md-5">
                      <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-2 mb-2">
                        <h3
                          className="fw-bold mb-0"
                          style={{ fontSize: "1.25rem", color: "var(--text-primary)" }}
                        >
                          {edu.degree}
                        </h3>

                        <span
                          className="badge-modern"
                          style={{
                            background: "var(--accent-purple-glow)",
                            borderColor: "rgba(139, 92, 246, 0.3)",
                            color: "var(--accent-purple)",
                          }}
                        >
                          <FaCalendarAlt size={12} /> {edu.year}
                        </span>
                      </div>

                      <div
                        className="d-flex align-items-center gap-2 mb-3 fw-semibold"
                        style={{ color: "var(--accent-cyan)", fontSize: "0.95rem" }}
                      >
                        <FaUniversity size={14} />
                        <span>{edu.institution}</span>
                      </div>

                      {edu.description && (
                        <p
                          className="mb-3"
                          style={{
                            color: "var(--text-secondary)",
                            fontSize: "0.9rem",
                            lineHeight: 1.6,
                          }}
                        >
                          {edu.description}
                        </p>
                      )}

                      <div className="pt-2 border-top" style={{ borderColor: "var(--border-subtle)" }}>
                        <span
                          className="badge-modern"
                          style={{
                            background: "rgba(16, 185, 129, 0.12)",
                            borderColor: "rgba(16, 185, 129, 0.3)",
                            color: "var(--accent-emerald)",
                            fontWeight: 700,
                          }}
                        >
                          <FaAward size={13} /> {edu.grade || "Score: First Class"}
                        </span>
                      </div>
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
