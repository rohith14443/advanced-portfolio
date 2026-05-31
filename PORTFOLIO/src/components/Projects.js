"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const PROJECTS = [
  {
    id: 1,
    title: "AI & ML Smart Energy Saving System",
    description: "An intelligent energy management system that uses Machine Learning algorithms to predict and optimize energy consumption. Features real-time monitoring, predictive analytics, and automated controls to reduce energy waste.",
    longDesc: "Built with Python and ML libraries, this system analyzes energy usage patterns using time-series ML models, predicts future consumption, and automatically adjusts smart devices to minimize energy waste while maintaining comfort.",
    category: "AI/ML",
    tech: ["Python", "Machine Learning", "Data Science", "IoT", "Flask", "TensorFlow"],
    icon: "🧠",
    color: "#bf00ff",
    gradient: "linear-gradient(135deg, rgba(191,0,255,0.2), rgba(0,80,255,0.1))",
    github: "https://github.com/rohith14443",
    live: "#",
    featured: true,
    year: "2024",
  },
  {
    id: 2,
    title: "IoT Based Smart Light Controller",
    description: "A smart lighting system that uses IoT sensors and microcontrollers to automate lighting based on occupancy, ambient light levels, and time-of-day. Remote control via mobile app.",
    longDesc: "Designed and built a complete IoT ecosystem with Arduino/ESP8266, custom mobile app for remote control, and automated lighting schedules. Reduces electricity consumption by up to 40%.",
    category: "IoT",
    tech: ["IoT", "Arduino", "JavaScript", "Node.js", "MQTT", "Mobile App"],
    icon: "💡",
    color: "#00f5ff",
    gradient: "linear-gradient(135deg, rgba(0,245,255,0.15), rgba(0,128,255,0.1))",
    github: "https://github.com/rohith14443",
    live: "#",
    featured: true,
    year: "2024",
  },
  {
    id: 3,
    title: "Blog Management System",
    description: "A full-featured blog platform with rich text editing, user authentication, post categories, comments, and an admin dashboard. Built with MERN stack with responsive design.",
    longDesc: "Complete blogging platform with JWT authentication, MongoDB database, RESTful API backend, React.js frontend, image uploads, rich text editor, comment system, and analytics dashboard.",
    category: "Full Stack",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "REST API"],
    icon: "✍️",
    color: "#00ff41",
    gradient: "linear-gradient(135deg, rgba(0,255,65,0.1), rgba(0,245,255,0.1))",
    github: "https://github.com/rohith14443",
    live: "#",
    featured: false,
    year: "2023",
  },
  {
    id: 4,
    title: "Student HOD Leave Management System",
    description: "A comprehensive leave management system for academic institutions. Students submit leave requests, HODs approve/reject with automated notifications and attendance integration.",
    longDesc: "Web application built with MERN stack featuring role-based access control (Student, Staff, HOD roles), real-time notifications, leave analytics, PDF export of records, and email integration.",
    category: "Full Stack",
    tech: ["React.js", "Node.js", "MongoDB", "Express.js", "Role-Based Auth", "Email API"],
    icon: "📋",
    color: "#ff6b35",
    gradient: "linear-gradient(135deg, rgba(255,107,53,0.1), rgba(191,0,255,0.1))",
    github: "https://github.com/rohith14443",
    live: "#",
    featured: false,
    year: "2023",
  },
];

const CATEGORIES = ["All", "Full Stack", "AI/ML", "IoT"];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const filtered = activeFilter === "All" ? PROJECTS : PROJECTS.filter(p => p.category === activeFilter);

  return (
    <div style={{ padding: "120px 5%", position: "relative", zIndex: 2, background: "rgba(0,0,0,0.15)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} style={{ marginBottom: 60 }}
        >
          <div className="section-subtitle">// 04. PROJECTS</div>
          <h2 className="section-title">PROJECT SHOWCASE</h2>
        </motion.div>

        {/* Filter Buttons */}
        <div style={{ display: "flex", gap: 12, marginBottom: 48, flexWrap: "wrap" }}>
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className="filter-btn"
              style={{ cursor: "none" }}
              data-active={activeFilter === cat ? "true" : "false"}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <motion.div
          layout
          style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 28 }}
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <ProjectCard project={project} onOpen={() => setSelectedProject(project)} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>

      <style jsx>{`
        .filter-btn[data-active="true"] {
          background: rgba(0,245,255,0.1) !important;
          border-color: #00f5ff !important;
          color: #00f5ff !important;
        }
      `}</style>
    </div>
  );
}

function ProjectCard({ project, onOpen }) {
  return (
    <motion.div
      className="project-card"
      whileHover={{ y: -8 }}
      style={{ cursor: "none", padding: 28, background: project.gradient, overflow: "hidden" }}
      onClick={onOpen}
    >
      {/* Top Row */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
        <div style={{ fontSize: 40 }}>{project.icon}</div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
          <span style={{
            padding: "3px 10px", background: `${project.color}22`,
            border: `1px solid ${project.color}44`, borderRadius: 12,
            fontFamily: "JetBrains Mono, monospace", fontSize: 10, color: project.color
          }}>{project.category}</span>
          <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 10, color: "var(--text-muted)" }}>{project.year}</span>
        </div>
      </div>

      {/* Title */}
      <h3 style={{ fontFamily: "Orbitron, monospace", fontSize: 16, fontWeight: 700, color: project.color, marginBottom: 12, lineHeight: 1.4 }}>
        {project.title}
      </h3>

      {/* Description */}
      <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.7, marginBottom: 20 }}>
        {project.description}
      </p>

      {/* Tech Tags */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 20 }}>
        {project.tech.slice(0, 4).map(t => (
          <span key={t} className="tech-tag" style={{ borderColor: `${project.color}33`, color: project.color, fontSize: 10 }}>{t}</span>
        ))}
        {project.tech.length > 4 && <span className="tech-tag" style={{ opacity: 0.5 }}>+{project.tech.length - 4}</span>}
      </div>

      {/* Actions */}
      <div style={{ display: "flex", gap: 10, borderTop: "1px solid rgba(0,245,255,0.08)", paddingTop: 16 }}
        onClick={e => e.stopPropagation()}>
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            flex: 1, textAlign: "center", padding: "8px 12px",
            background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: 6, fontFamily: "JetBrains Mono, monospace", fontSize: 11,
            color: "var(--text-secondary)", textDecoration: "none", transition: "all 0.3s",
            display: "flex", alignItems: "center", justifyContent: "center", gap: 6, cursor: "none"
          }}
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
          GITHUB
        </a>
        <button
          onClick={onOpen}
          style={{
            flex: 1, padding: "8px 12px",
            background: `${project.color}15`,
            border: `1px solid ${project.color}44`, borderRadius: 6,
            fontFamily: "JetBrains Mono, monospace", fontSize: 11,
            color: project.color, cursor: "none", transition: "all 0.3s"
          }}
        >
          VIEW MORE
        </button>
      </div>
    </motion.div>
  );
}

function ProjectModal({ project, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", zIndex: 9999,
        display: "flex", alignItems: "center", justifyContent: "center", padding: 20,
        backdropFilter: "blur(10px)"
      }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        style={{ maxWidth: 600, width: "100%", background: "var(--dark-card)", border: `1px solid ${project.color}44`, borderRadius: 16, padding: 40, position: "relative" }}
        onClick={e => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          style={{ position: "absolute", top: 16, right: 16, background: "none", border: "none", color: "var(--text-muted)", fontSize: 20, cursor: "none" }}
        >✕</button>

        <div style={{ fontSize: 48, marginBottom: 16 }}>{project.icon}</div>
        <h3 style={{ fontFamily: "Orbitron, monospace", fontSize: 20, color: project.color, marginBottom: 16 }}>{project.title}</h3>
        <p style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.8, marginBottom: 24 }}>{project.longDesc}</p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 24 }}>
          {project.tech.map(t => (
            <span key={t} className="tech-tag" style={{ borderColor: `${project.color}44`, color: project.color }}>{t}</span>
          ))}
        </div>

        <div style={{ display: "flex", gap: 12 }}>
          <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-neon" style={{ textDecoration: "none", cursor: "none" }}>GITHUB</a>
          <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn-neon-solid" style={{ textDecoration: "none", cursor: "none" }}>LIVE DEMO</a>
        </div>
      </motion.div>
    </motion.div>
  );
}
