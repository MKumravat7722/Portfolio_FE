import React, { useEffect, useState } from "react";
import {
  SiRubyonrails,
  SiNodedotjs,
  SiExpress,
  SiReact,
  SiPostgresql,
  SiMysql,
  SiDocker,
  SiAmazonwebservices,
  SiGithubactions,
  SiTailwindcss,
  SiBootstrap,
  SiJavascript,
  SiTypescript,
  SiHtml5,
  SiCss3,
} from "react-icons/si";
import { FaServer, FaCode, FaCloud, FaVial, FaCheckCircle, FaUniversalAccess } from "react-icons/fa";
import { getSkills } from "../api/api";

export default function Skills() {
  const [mounted, setMounted] = useState(false);

  const skillGroups = [
    {
      category: "Backend & Architecture",
      icon: <FaServer style={{ color: "var(--accent-cyan)" }} size={20} />,
      skills: [
        { name: "Ruby on Rails", level: 90, icon: <SiRubyonrails style={{ color: "#ef4444" }} size={22} /> },
        { name: "Node.js", level: 85, icon: <SiNodedotjs style={{ color: "#339933" }} size={20} /> },
        { name: "Express.js", level: 82, icon: <SiExpress style={{ color: "var(--text-primary)" }} size={20} /> },
        { name: "PostgreSQL", level: 85, icon: <SiPostgresql style={{ color: "#336791" }} size={20} /> },
        { name: "MySQL", level: 80, icon: <SiMysql style={{ color: "#00758f" }} size={20} /> },
        { name: "RESTful APIs", level: 92, icon: <FaCode style={{ color: "var(--accent-cyan)" }} size={20} /> },
        { name: "HAML & ERB", level: 85, icon: <FaCode style={{ color: "#f59e0b" }} size={20} /> },
      ],
    },
    {
      category: "Frontend & UI Engineering",
      icon: <FaCode style={{ color: "var(--accent-purple)" }} size={20} />,
      skills: [
        { name: "ReactJS", level: 88, icon: <SiReact style={{ color: "#06b6d4" }} size={20} /> },
        { name: "JavaScript (ES6+)", level: 85, icon: <SiJavascript style={{ color: "#f7df1e" }} size={20} /> },
        { name: "TypeScript", level: 78, icon: <SiTypescript style={{ color: "#3178c6" }} size={20} /> },
        { name: "Tailwind CSS", level: 84, icon: <SiTailwindcss style={{ color: "#38bdf8" }} size={20} /> },
        { name: "Bootstrap 5", level: 85, icon: <SiBootstrap style={{ color: "#7952b3" }} size={20} /> },
        { name: "HTML5 & CSS3", level: 90, icon: <SiHtml5 style={{ color: "#e34f26" }} size={20} /> },
      ],
    },
    {
      category: "Cloud, DevOps & Automation",
      icon: <FaCloud style={{ color: "var(--accent-emerald)" }} size={20} />,
      skills: [
        { name: "Docker", level: 75, icon: <SiDocker style={{ color: "#2496ed" }} size={20} /> },
        { name: "CI/CD (GitHub Actions)", level: 80, icon: <SiGithubactions style={{ color: "#2088ff" }} size={20} /> },
        { name: "AWS (EC2, S3)", level: 75, icon: <SiAmazonwebservices style={{ color: "#ff9900" }} size={20} /> },
        { name: "Heroku Deployment", level: 85, icon: <FaCloud style={{ color: "#6762a6" }} size={20} /> },
      ],
    },
    {
      category: "Testing & Practices",
      icon: <FaVial style={{ color: "var(--accent-rose)" }} size={20} />,
      skills: [
        { name: "ADA / WCAG Accessibility", level: 86, icon: <FaUniversalAccess style={{ color: "#38bdf8" }} size={20} /> },
        { name: "RSpec Testing", level: 75, icon: <FaVial style={{ color: "#ef4444" }} size={20} /> },
        { name: "Capybara Integration", level: 72, icon: <FaCheckCircle style={{ color: "#10b981" }} size={20} /> },
        { name: "Agile & Scrum", level: 85, icon: <FaCheckCircle style={{ color: "#38bdf8" }} size={20} /> },
        { name: "Git & Version Control", level: 90, icon: <FaCode style={{ color: "#f05032" }} size={20} /> },
      ],
    },
  ];

  useEffect(() => {
    getSkills()
      .then(() => {
        // Can optionally handle dynamic skills if needed
      })
      .catch((err) =>
        console.error("Skills API fallback active", err)
      )
      .finally(() => setTimeout(() => setMounted(true), 150));
  }, []);

  return (
    <section
      id="skills"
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
          <span className="section-tag">Tech Stack</span>
          <h2 className="section-title">
            Skills & <span className="text-gradient">Technologies</span>
          </h2>
          <p className="section-subtitle">
            A comprehensive toolbox developed through building high-scale production systems, responsive client UIs, and robust automated pipelines.
          </p>
        </div>

        {/* Skill Groups Grid */}
        <div className="row g-4">
          {skillGroups.map((group, gIdx) => (
            <div key={gIdx} className="col-lg-6">
              <div className="glass-card p-4 p-md-5 h-100 d-flex flex-column justify-content-between">
                <div>
                  {/* Category Header */}
                  <div className="d-flex align-items-center gap-3 mb-4">
                    <div
                      className="d-flex align-items-center justify-content-center rounded-3 p-2"
                      style={{
                        background: "var(--badge-bg)",
                        border: "1px solid var(--border-subtle)",
                      }}
                    >
                      {group.icon}
                    </div>
                    <h3
                      className="fw-bold mb-0"
                      style={{ fontSize: "1.25rem", color: "var(--text-primary)" }}
                    >
                      {group.category}
                    </h3>
                  </div>

                  {/* Skills List with Progress */}
                  <div className="d-flex flex-column gap-3">
                    {group.skills.map((skill, sIdx) => (
                      <div key={sIdx}>
                        <div className="d-flex justify-content-between align-items-center mb-1">
                          <div className="d-flex align-items-center gap-2">
                            <span>{skill.icon}</span>
                            <span
                              className="fw-semibold"
                              style={{ color: "var(--text-primary)", fontSize: "0.92rem" }}
                            >
                              {skill.name}
                            </span>
                          </div>
                          <span
                            className="font-mono"
                            style={{
                              fontSize: "0.82rem",
                              fontWeight: 600,
                              color: "var(--text-secondary)",
                            }}
                          >
                            {skill.level}%
                          </span>
                        </div>

                        {/* Progress Bar */}
                        <div
                          className="rounded-pill overflow-hidden position-relative"
                          style={{
                            height: "7px",
                            background: "var(--badge-bg)",
                            border: "1px solid var(--border-subtle)",
                          }}
                        >
                          <div
                            className="h-100 rounded-pill"
                            style={{
                              width: mounted ? `${skill.level}%` : "0%",
                              background: "var(--gradient-primary)",
                              transition: "width 1s cubic-bezier(0.16, 1, 0.3, 1)",
                              transitionDelay: `${(gIdx * 4 + sIdx) * 60}ms`,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Tech Pills */}
                <div
                  className="d-flex flex-wrap gap-1 mt-4 pt-3 border-top"
                  style={{ borderColor: "var(--border-subtle)" }}
                >
                  {group.skills.map((s, idx) => (
                    <span key={idx} className="badge-modern">
                      {s.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
