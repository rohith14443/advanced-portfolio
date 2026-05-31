"use client";
import { motion } from "framer-motion";

const CERTS = [
  {
    org: "Infosys",
    icon: "🏢",
    color: "#00f5ff",
    certifications: ["Python Fundamentals", "Database Management", "Web Technologies", "Software Engineering"],
    badge: "VERIFIED",
  },
  {
    org: "NASSCOM",
    icon: "🎓",
    color: "#bf00ff",
    certifications: ["Future Skills Prime", "Digital Literacy", "IT Skills Certification"],
    badge: "ACCREDITED",
  },
  {
    org: "NPTEL",
    icon: "🏛️",
    color: "#0080ff",
    certifications: ["Data Science", "Programming in Java", "Cloud Computing", "Web Technologies"],
    badge: "IIT CERTIFIED",
  },
  {
    org: "Technical",
    icon: "⚡",
    color: "#00ff41",
    certifications: ["React Developer", "Node.js", "MongoDB", "Git & GitHub", "REST API Design"],
    badge: "COMPLETED",
  },
];

export default function Certifications() {
  return (
    <div style={{ padding: "120px 5%", position: "relative", zIndex: 2 }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} style={{ marginBottom: 60 }}
        >
          <div className="section-subtitle">// 05. CERTIFICATIONS</div>
          <h2 className="section-title">CREDENTIALS</h2>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 24 }}>
          {CERTS.map((cert, i) => (
            <motion.div
              key={cert.org}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className="cert-card"
              whileHover={{ scale: 1.03, y: -4 }}
            >
              {/* Header */}
              <div style={{ fontSize: 48, marginBottom: 16 }}>{cert.icon}</div>
              <h3 style={{ fontFamily: "Orbitron, monospace", fontSize: 18, fontWeight: 700, color: cert.color, marginBottom: 8 }}>
                {cert.org}
              </h3>
              <span style={{
                display: "inline-block", padding: "3px 12px",
                background: `${cert.color}15`, border: `1px solid ${cert.color}44`,
                borderRadius: 12, fontFamily: "JetBrains Mono, monospace",
                fontSize: 10, color: cert.color, marginBottom: 20, letterSpacing: 2
              }}>{cert.badge}</span>

              {/* Cert List */}
              <div style={{ display: "flex", flexDirection: "column", gap: 8, textAlign: "left" }}>
                {cert.certifications.map(c => (
                  <div key={c} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13, color: "var(--text-secondary)" }}>
                    <span style={{ color: cert.color, fontSize: 10 }}>◆</span>
                    {c}
                  </div>
                ))}
              </div>

              {/* Divider */}
              <div style={{ borderTop: `1px solid ${cert.color}20`, marginTop: 20, paddingTop: 16 }}>
                <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "var(--text-muted)", letterSpacing: 2 }}>
                  {cert.certifications.length} CERTIFICATIONS
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certification Badge Banner */}
        <motion.div
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          style={{
            marginTop: 48, padding: "24px 32px",
            background: "linear-gradient(135deg, rgba(0,245,255,0.05), rgba(191,0,255,0.05))",
            border: "1px solid rgba(0,245,255,0.15)",
            borderRadius: 12, textAlign: "center"
          }}
        >
          <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 13, color: "var(--text-muted)", letterSpacing: 3, marginBottom: 12 }}>
            CERTIFIED BY INDUSTRY LEADERS
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: 40, flexWrap: "wrap" }}>
            {["Infosys Springboard", "NASSCOM FutureSkills", "NPTEL / IIT", "Multiple Technical Platforms"].map(org => (
              <div key={org} style={{ fontFamily: "Orbitron, monospace", fontSize: 13, color: "#00f5ff", opacity: 0.8 }}>
                {org}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
