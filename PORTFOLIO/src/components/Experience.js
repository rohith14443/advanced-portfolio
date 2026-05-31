"use client";
import { motion } from "framer-motion";

const INTERNSHIPS = [
  {
    company: "Thiranex",
    role: "Full Stack Developer Intern",
    duration: "Current",
    type: "Remote",
    status: "current",
    icon: "🚀",
    color: "#00f5ff",
    description: "Currently working as a Full Stack Developer intern, building modern web applications with React.js and Node.js. Contributing to real-world production code.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    highlights: ["Production-level code", "Team collaboration", "Full Stack features"],
  },
  {
    company: "Prodigy",
    role: "Full Stack Developer Intern",
    duration: "1 Month",
    type: "Remote",
    status: "completed",
    icon: "💡",
    color: "#bf00ff",
    description: "Developed full-stack web applications, implemented RESTful APIs, worked on frontend UI components with React.js, and integrated MongoDB databases.",
    tech: ["React.js", "Node.js", "MongoDB", "REST APIs", "JavaScript"],
    highlights: ["REST API development", "Database integration", "UI implementation"],
  },
  {
    company: "BSNL",
    role: "Network Engineer Intern",
    duration: "1 Month",
    type: "Physical (On-site)",
    status: "completed",
    icon: "🌐",
    color: "#0080ff",
    description: "Hands-on experience with network infrastructure, understanding of telecom systems, network protocols, and hardware configuration at one of India's largest telecom companies.",
    tech: ["Networking", "Protocols", "Hardware", "Telecom Systems"],
    highlights: ["Network infrastructure", "Telecom systems", "On-site experience"],
  },
];

export default function Experience() {
  return (
    <div style={{ padding: "120px 5%", position: "relative", zIndex: 2 }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} style={{ marginBottom: 60 }}
        >
          <div className="section-subtitle">// 03. EXPERIENCE</div>
          <h2 className="section-title">INTERNSHIP TIMELINE</h2>
        </motion.div>

        {/* Timeline */}
        <div style={{ position: "relative", paddingLeft: 60 }}>
          <div className="timeline-line" />

          {INTERNSHIPS.map((item, i) => (
            <motion.div
              key={item.company}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              style={{ marginBottom: 48, position: "relative" }}
            >
              {/* Timeline Dot */}
              <div
                className="timeline-dot"
                style={{
                  position: "absolute",
                  left: -60,
                  top: 0,
                  borderColor: item.color,
                  boxShadow: `0 0 20px ${item.color}44`,
                  fontSize: 20
                }}
              >
                {item.icon}
              </div>

              {/* Card */}
              <motion.div
                className="glass-card"
                whileHover={{ scale: 1.01, x: 4 }}
                style={{ padding: 32, borderColor: item.status === "current" ? `${item.color}44` : "rgba(0,245,255,0.1)" }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12, marginBottom: 16 }}>
                  <div>
                    <h3 style={{ fontFamily: "Orbitron, monospace", fontSize: 20, fontWeight: 700, color: item.color, marginBottom: 4 }}>
                      {item.company}
                    </h3>
                    <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 13, color: "var(--text-primary)", fontWeight: 500 }}>
                      {item.role}
                    </div>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8 }}>
                    <span style={{
                      padding: "4px 14px",
                      background: item.status === "current" ? "rgba(0,255,65,0.15)" : "rgba(0,245,255,0.08)",
                      border: `1px solid ${item.status === "current" ? "#00ff41" : "rgba(0,245,255,0.2)"}`,
                      borderRadius: 20,
                      fontFamily: "JetBrains Mono, monospace",
                      fontSize: 11,
                      color: item.status === "current" ? "#00ff41" : "var(--text-muted)",
                      display: "flex", alignItems: "center", gap: 6
                    }}>
                      {item.status === "current" && <span style={{ width: 6, height: 6, background: "#00ff41", borderRadius: "50%", animation: "pulse-glow 1.5s infinite" }} />}
                      {item.status === "current" ? "CURRENT" : "COMPLETED"}
                    </span>
                    <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "var(--text-muted)" }}>{item.duration} • {item.type}</span>
                  </div>
                </div>

                <p style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.8, marginBottom: 20 }}>
                  {item.description}
                </p>

                {/* Highlights */}
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
                  {item.highlights.map(h => (
                    <span key={h} style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, color: item.color, opacity: 0.8 }}>
                      <span style={{ color: item.color }}>✦</span> {h}
                    </span>
                  ))}
                </div>

                {/* Tech Stack */}
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {item.tech.map(t => (
                    <span key={t} className="tech-tag" style={{ borderColor: `${item.color}33`, color: item.color }}>
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
