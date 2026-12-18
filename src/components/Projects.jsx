import React, { useEffect, useState } from "react";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaStar,
  FaLock,
  FaCheckCircle,
  FaDumbbell,
  FaServer,
  FaRocket,
  FaCodeBranch,
  FaShoppingBag,
  FaStore,
  FaPills,
  FaSchool,
  FaNewspaper,
  FaBook,
  FaLeaf,
  FaTicketAlt,
  FaUniversalAccess,
  FaImages,
  FaTimes,
} from "react-icons/fa";
import { getProjects } from "../api/api";
import kumrawatStoreHome from "../assets/kumrawat-store-home.png";
import kumrawatStoreProducts from "../assets/kumrawat-store-products.png";
import crunchJoinPlans from "../assets/crunch-join-plans.png";
import crunchJoinCheckout from "../assets/crunch-join-checkout.png";
import crunchFreeTrial from "../assets/crunch-free-trial.png";

const defaultProjects = [
  {
    id: "harris-voms",
    title: "Harris Computer — VOMS Platform",
    category: "Node.js & React",
    featured: true,
    badgeText: "Current Role",
    urlPreview: "harriscomputer.voms",
    icon: <FaUniversalAccess size={20} />,
    iconBg: "rgba(34, 197, 94, 0.12)",
    iconColor: "#16a34a",
    accent: "#22c55e",
    description:
      "Full-stack enterprise web development on the Harris Computer VOMS platform using Node.js and React, with primary focus on delivering ADA accessibility compliance tickets.",
    highlights: [
      "Resolved ADA / WCAG accessibility tickets across React modules (keyboard navigation, ARIA, screen-reader support)",
      "Developed and maintained Node.js backend services and RESTful API integrations",
      "Collaborated with QA and product teams to ensure production stability and compliance",
    ],
    techStack: [
      "Node.js",
      "ReactJS",
      "JavaScript (ES6+)",
      "ADA / WCAG Accessibility",
      "REST APIs",
      "HTML/CSS",
    ],
    liveUrl: null,
    githubUrl: null,
    statusLabel: "Enterprise Production",
  },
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
    screenshots: [
      { label: "Join Plans", src: crunchJoinPlans },
      { label: "Checkout", src: crunchJoinCheckout },
      { label: "Free Trial", src: crunchFreeTrial },
    ],
    // Crunch Fitness verified production links
    liveLinks: [
      { label: "Join Plans", url: "https://www.crunch.com/join/portland-me" },
      { label: "Checkout", url: "https://www.crunch.com/join/portland-me?plan=Peak%20Results&payment_type=Monthly" },
      { label: "Free Trial", url: "https://www.crunch.com/free-trial" },
    ],
    liveUrl: "https://www.crunch.com/join/portland-me",
    githubUrl: null,
  },
  {
    id: "pujan-samagri",
    title: "Kumrawat Store — Pooja & Groceries E-Commerce",
    category: "Full Stack",
    featured: true,
    badgeText: "E-Commerce",
    urlPreview: "github.com/MKumravat7722/Pujan-samgri-project",
    icon: <FaShoppingBag size={20} />,
    iconBg: "rgba(249, 115, 22, 0.12)",
    iconColor: "#ea580c",
    accent: "#f97316",
    description:
      "Full-stack e-commerce storefront and admin platform built for our family business (Kumrawat Poojan Samagri & Kirana Store) using a Ruby on Rails API backend and a React + Vite + Tailwind CSS frontend.",
    highlights: [
      "Storefront with multi-category & price filtering across Pooja Samagri, Groceries & Staples, and Sweets & Dry Fruits",
      "Customer workflows including live search, discount badges, wishlist, cart, and authenticated checkout",
      "Admin dashboard for managing products, categories, coupons, orders, and users with JWT auth, Active Storage + Cloudinary, and Docker Compose",
    ],
    techStack: [
      "Ruby on Rails",
      "ReactJS",
      "Vite",
      "Tailwind CSS",
      "PostgreSQL",
      "JWT",
      "Docker",
    ],
    screenshots: [
      { label: "Storefront Home", src: kumrawatStoreHome },
      { label: "Product Catalog", src: kumrawatStoreProducts },
    ],
    liveUrl: null,
    githubUrl: "https://github.com/MKumravat7722/Pujan-samgri-project",
  },
  {
    id: "store-matrix",
    title: "Store Matrix",
    category: "Full Stack",
    featured: true,
    badgeText: "Full Stack App",
    urlPreview: "github.com/MKumravat7722/store-matrix",
    icon: <FaStore size={20} />,
    iconBg: "rgba(6, 182, 212, 0.12)",
    iconColor: "#0891b2",
    accent: "#06b6d4",
    description:
      "Store management web application developed to streamline retail store operations and data workflows. Repository link will be connected once made public.",
    highlights: [
      "Modular full-stack web architecture built for store operations",
      "Clean API-driven frontend and backend separation",
    ],
    techStack: [
      "Node.js",
      "ReactJS",
      "REST APIs",
      "JavaScript",
    ],
    liveUrl: null,
    githubUrl: null,
    statusLabel: "Private Repo (Link Pending)",
  },
  {
    id: "pharma-website",
    title: "Pharmaceutical Management Platform",
    category: "Full Stack",
    featured: false,
    badgeText: "HealthTech",
    urlPreview: "github.com/MKumravat7722/pharma_website",
    icon: <FaPills size={20} />,
    iconBg: "rgba(16, 185, 129, 0.12)",
    iconColor: "#059669",
    accent: "#10b981",
    description:
      "Pharmaceutical management web application featuring product listings, category management, inventory tracking, authentication, and a decoupled React + Redux frontend.",
    highlights: [
      "Product catalog, category filtering, and inventory tracking APIs in Rails 8",
      "React 19 + Redux Toolkit + Tailwind CSS storefront interface (pharma_website_FE)",
      "PostgreSQL persistence with Docker & Kamal deployment setup",
    ],
    techStack: [
      "Ruby on Rails",
      "ReactJS",
      "Redux Toolkit",
      "PostgreSQL",
      "Tailwind CSS",
      "Docker",
    ],
    liveUrl: null,
    githubUrl: "https://github.com/MKumravat7722/pharma_website",
  },
  {
    id: "school-management",
    title: "School Management System",
    category: "Full Stack",
    featured: false,
    badgeText: "EdTech SaaS",
    urlPreview: "github.com/MKumravat7722/school-managment",
    icon: <FaSchool size={20} />,
    iconBg: "rgba(139, 92, 246, 0.12)",
    iconColor: "#7c3aed",
    accent: "#8b5cf6",
    description:
      "Full-stack school management workspace combining a Ruby on Rails 8 API with JWT authentication and Pundit role-based authorization alongside a React + Vite frontend.",
    highlights: [
      "Role-based access control using Pundit and secure JWT authentication",
      "React + Vite frontend with protected routes and role-aware views",
      "Single-command Docker Compose orchestration for backend and frontend",
    ],
    techStack: [
      "Ruby on Rails",
      "ReactJS",
      "JWT",
      "Pundit",
      "Vite",
      "Docker",
    ],
    liveUrl: null,
    githubUrl: "https://github.com/MKumravat7722/school-managment",
  },
  {
    id: "content-publisher",
    title: "Content Publisher Platform",
    category: "Full Stack",
    featured: false,
    badgeText: "TypeScript & Rails",
    urlPreview: "github.com/MKumravat7722/Content-Publisher-FE",
    icon: <FaNewspaper size={20} />,
    iconBg: "rgba(14, 165, 233, 0.12)",
    iconColor: "#0284c7",
    accent: "#0ea5e9",
    description:
      "Decoupled content publishing application powered by a TypeScript + React 19 frontend (Content-Publisher-FE) and a Ruby on Rails 8 JSON API backend (Contect-Publisher-Api).",
    highlights: [
      "Type-safe React + TypeScript client integrated with Axios and Tailwind CSS",
      "Rails 8 API backend using JWT authentication and ActiveModelSerializers",
      "PostgreSQL database with containerized deployment configuration",
    ],
    techStack: [
      "TypeScript",
      "ReactJS",
      "Ruby on Rails",
      "PostgreSQL",
      "Tailwind CSS",
      "JWT",
    ],
    liveUrl: null,
    githubUrl: "https://github.com/MKumravat7722/Content-Publisher-FE",
  },
  {
    id: "bookstore-app",
    title: "Online Book Store Platform",
    category: "Full Stack",
    featured: false,
    badgeText: "E-Commerce",
    urlPreview: "github.com/MKumravat7722/bookstore_api",
    icon: <FaBook size={20} />,
    iconBg: "rgba(236, 72, 153, 0.12)",
    iconColor: "#db2777",
    accent: "#ec4899",
    description:
      "Full-stack online bookstore application pairing a Ruby on Rails 7 REST API (bookstore_api) with a React 19 + Redux Toolkit frontend (book_store_front_end).",
    highlights: [
      "RESTful API endpoints serialized with ActiveModelSerializers and PostgreSQL",
      "JWT + bcrypt authentication with CORS configuration",
      "State management with Redux Toolkit and React Router",
    ],
    techStack: [
      "Ruby on Rails",
      "ReactJS",
      "Redux Toolkit",
      "PostgreSQL",
      "JWT",
    ],
    liveUrl: null,
    githubUrl: "https://github.com/MKumravat7722/bookstore_api",
  },
  {
    id: "garlic-website",
    title: "Baba Somnath Traders — Garlic Export Showcase",
    category: "Frontend",
    featured: false,
    badgeText: "Client Showcase",
    urlPreview: "github.com/MKumravat7722/garlic-website",
    icon: <FaLeaf size={20} />,
    iconBg: "rgba(16, 185, 129, 0.12)",
    iconColor: "#059669",
    accent: "#10b981",
    description:
      "Responsive React 19 and Tailwind CSS export showcase built for Baba Somnath Traders (Indore, India) featuring product grades, quality highlights, and quote inquiry UI.",
    highlights: [
      "Responsive multi-section layout with React 19, Vite, and Tailwind CSS v4",
      "Interactive product showcase, export services, and quote request sections",
      "Clean component architecture with Lucide icons and fast static build",
    ],
    techStack: [
      "ReactJS",
      "Tailwind CSS",
      "Vite",
      "JavaScript (ES6+)",
    ],
    liveUrl: null,
    githubUrl: "https://github.com/MKumravat7722/garlic-website",
  },
  {
    id: "bookmyshow-app",
    title: "BookMyShow Ticket Booking App",
    category: "Ruby on Rails",
    featured: false,
    badgeText: "Rails Backend",
    urlPreview: "github.com/MKumravat7722/BookMyShow",
    icon: <FaTicketAlt size={20} />,
    iconBg: "rgba(244, 63, 94, 0.12)",
    iconColor: "#e11d48",
    accent: "#f43f5e",
    description:
      "Movie and event ticket booking web application built with Ruby on Rails, modeling venues, showtimes, seating, and user reservations.",
    highlights: [
      "Relational modeling for shows, theaters, bookings, and users",
      "RESTful controllers and server-rendered / API workflows in Rails",
    ],
    techStack: [
      "Ruby on Rails",
      "Ruby",
      "REST APIs",
      "HTML/CSS",
    ],
    liveUrl: null,
    githubUrl: "https://github.com/MKumravat7722/BookMyShow",
  },
  {
    id: "kubernetes-rails",
    title: "Containerized Rails & CI/CD Pipeline",
    category: "DevOps",
    featured: false,
    badgeText: "DevOps & Cloud",
    urlPreview: "github.com/MKumravat7722/kubernetes-rails-example",
    icon: <FaServer size={20} />,
    iconBg: "rgba(59, 130, 246, 0.12)",
    iconColor: "#2563eb",
    accent: "#3b82f6",
    description:
      "Production-ready containerized Ruby on Rails template configured with Docker, Kamal deployment descriptors, and GitHub Actions automation.",
    highlights: [
      "Dockerized Rails 8 application setup with multi-stage build patterns",
      "Automated CI workflows with GitHub Actions and RuboCop checks",
      "Kamal deployment configuration for zero-downtime releases",
    ],
    techStack: [
      "Docker",
      "GitHub Actions",
      "Ruby on Rails",
      "Kamal",
      "CI/CD",
    ],
    liveUrl: null,
    githubUrl: "https://github.com/MKumravat7722/kubernetes-rails-example",
  },
  {
    id: "portfolio-app",
    title: "Portfolio & Profile Management App",
    category: "Full Stack",
    featured: false,
    badgeText: "Modern Web App",
    urlPreview: "github.com/MKumravat7722/Portfolio_FE",
    icon: <FaRocket size={20} />,
    iconBg: "rgba(139, 92, 246, 0.12)",
    iconColor: "#7c3aed",
    accent: "#8b5cf6",
    description:
      "Personal developer portfolio engineered with a decoupled Ruby on Rails API backend (PortFolio_BE) and a React 19 + Vite frontend (Portfolio_FE) supporting Light & Dark themes.",
    highlights: [
      "High-performance SPA built with React 19, Vite, Bootstrap, and Tailwind CSS",
      "Seamless Light / Dark theme system with CSS custom properties",
      "Connected to Rails API endpoints with fallback data, resume download, and contact form",
    ],
    techStack: [
      "ReactJS",
      "Ruby on Rails",
      "Active Storage",
      "Bootstrap",
      "Tailwind CSS",
    ],
    liveUrl: null,
    githubUrl: "https://github.com/MKumravat7722/Portfolio_FE",
  },
];

export default function Projects() {
  const [filter, setFilter] = useState("all");
  const [projects, setProjects] = useState(defaultProjects);
  const [activeScreenshot, setActiveScreenshot] = useState({});
  const [lightboxImage, setLightboxImage] = useState(null);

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

          // Merge curated portfolio projects with any unique, valid API projects
          const curatedTitles = new Set(
            defaultProjects.map((d) => d.title.toLowerCase())
          );
          const uniqueApiProjects = apiProjects.filter(
            (p) =>
              p.title &&
              !curatedTitles.has(p.title.toLowerCase()) &&
              (!p.githubUrl ||
                (!p.githubUrl.endsWith("/payment-platform") &&
                  !p.githubUrl.endsWith("/ci-cd-pipeline") &&
                  !p.githubUrl.endsWith("/pet-services") &&
                  !p.githubUrl.endsWith("/learning-platform") &&
                  !p.githubUrl.endsWith("/portfolio")))
          );

          setProjects([...defaultProjects, ...uniqueApiProjects]);
        }
      })
      .catch((err) => {
        console.warn("Projects API failed or unavailable, using curated portfolio data", err);
      });
  }, []);

  const categories = [
    { id: "all", label: "All Projects" },
    { id: "featured", label: "Featured" },
    { id: "nodejs", label: "Node.js & React" },
    { id: "fullstack", label: "Full Stack" },
    { id: "rails", label: "Ruby on Rails" },
    { id: "frontend", label: "Frontend" },
    { id: "devops", label: "DevOps & Cloud" },
  ];

  const filteredProjects = projects.filter((project) => {
    if (filter === "all") return true;
    if (filter === "featured") return project.featured;
    if (filter === "nodejs") {
      return (
        project.category === "Node.js & React" ||
        project.techStack?.some((t) => t.toLowerCase().includes("node"))
      );
    }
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
    if (filter === "frontend") {
      return project.category === "Frontend";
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
            Production web platforms, e-commerce storefronts, and full-stack applications built with Ruby on Rails, Node.js & React.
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
                      {/* Optional Project Screenshot Preview */}
                      {project.screenshots && project.screenshots.length > 0 && (() => {
                        const cardKey = project.id || index;
                        const currentIdx = activeScreenshot[cardKey] || 0;
                        const currentShot = project.screenshots[currentIdx] || project.screenshots[0];

                        return (
                          <div
                            className="mb-3 rounded-3 overflow-hidden"
                            style={{
                              border: "1px solid var(--border-subtle)",
                              background: "var(--badge-bg)",
                            }}
                          >
                            <div className="position-relative">
                              <img
                                src={currentShot.src}
                                alt={`${project.title} - ${currentShot.label}`}
                                onClick={() =>
                                  setLightboxImage({
                                    src: currentShot.src,
                                    title: `${project.title} — ${currentShot.label}`,
                                  })
                                }
                                style={{
                                  width: "100%",
                                  height: "175px",
                                  objectFit: "cover",
                                  objectPosition: "top center",
                                  display: "block",
                                  cursor: "pointer",
                                }}
                              />
                              <span
                                className="badge rounded-pill position-absolute d-inline-flex align-items-center gap-1"
                                style={{
                                  bottom: "8px",
                                  right: "8px",
                                  background: "rgba(15, 23, 42, 0.78)",
                                  color: "#ffffff",
                                  fontSize: "0.68rem",
                                  padding: "4px 8px",
                                  pointerEvents: "none",
                                }}
                              >
                                <FaImages size={10} /> Click to expand
                              </span>
                            </div>

                            {project.screenshots.length > 1 && (
                              <div
                                className="d-flex align-items-center gap-1 p-2"
                                style={{ borderTop: "1px solid var(--border-subtle)" }}
                              >
                                {project.screenshots.map((shot, sIdx) => {
                                  const isActive = sIdx === currentIdx;
                                  return (
                                    <button
                                      key={shot.label}
                                      type="button"
                                      onClick={() =>
                                        setActiveScreenshot((prev) => ({
                                          ...prev,
                                          [cardKey]: sIdx,
                                        }))
                                      }
                                      className="btn btn-sm flex-fill rounded-pill fw-semibold"
                                      style={{
                                        fontSize: "0.72rem",
                                        padding: "3px 8px",
                                        background: isActive ? project.accent : "transparent",
                                        color: isActive ? "#ffffff" : "var(--text-secondary)",
                                        border: isActive
                                          ? `1px solid ${project.accent}`
                                          : "1px solid var(--border-subtle)",
                                      }}
                                    >
                                      {shot.label}
                                    </button>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        );
                      })()}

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
                              {project.statusLabel || "Internal Project"}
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

      {/* Screenshot Lightbox Modal */}
      {lightboxImage && (
        <div
          onClick={() => setLightboxImage(null)}
          role="dialog"
          aria-modal="true"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 1050,
            background: "rgba(15, 23, 42, 0.85)",
            backdropFilter: "blur(6px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "24px",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="rounded-4 overflow-hidden shadow-lg"
            style={{
              maxWidth: "1050px",
              width: "100%",
              background: "var(--bg-surface-elevated)",
              border: "1px solid var(--border-subtle)",
            }}
          >
            <div
              className="d-flex align-items-center justify-content-between px-4 py-3"
              style={{ borderBottom: "1px solid var(--border-subtle)" }}
            >
              <span className="fw-semibold" style={{ color: "var(--text-primary)" }}>
                {lightboxImage.title}
              </span>
              <button
                type="button"
                aria-label="Close preview"
                onClick={() => setLightboxImage(null)}
                className="btn btn-sm rounded-circle d-inline-flex align-items-center justify-content-center"
                style={{
                  width: 32,
                  height: 32,
                  background: "var(--badge-bg)",
                  color: "var(--text-primary)",
                  border: "1px solid var(--border-subtle)",
                }}
              >
                <FaTimes size={13} />
              </button>
            </div>
            <div className="p-3">
              <img
                src={lightboxImage.src}
                alt={lightboxImage.title}
                style={{
                  width: "100%",
                  maxHeight: "78vh",
                  objectFit: "contain",
                  borderRadius: "8px",
                  display: "block",
                }}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
