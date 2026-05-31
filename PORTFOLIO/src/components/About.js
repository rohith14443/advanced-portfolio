"use client";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

const useReveal = (ref) => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) ref.current?.classList.add("visible"); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);
};

const STATS = [
  { value: "3+", label: "Internships" },
  { value: "4+", label: "Projects" },
  { value: "10+", label: "Certifications" },
  { value: "4th", label: "Year B.Tech" },
];

export default function About() {
  const refEl = useRef(null);
  useReveal(refEl);

  return (
    <div style={{ padding: "120px 5%", position: "relative", zIndex: 2 }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <motion.div
          ref={refEl}
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Header */}
          <div style={{ marginBottom: 60 }}>
            <div className="section-subtitle">// 01. ABOUT ME</div>
            <h2 className="section-title">WHO AM I?</h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "start" }}>
            {/* Left: Text */}
            <div>
              <div className="glass-card" style={{ padding: 40, marginBottom: 24 }}>
                <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 12, color: "#00f5ff", letterSpacing: 3, marginBottom: 16 }}>
                  &gt; cat about.txt
                </div>
                <p style={{ fontSize: 15, color: "var(--text-secondary)", lineHeight: 2, marginBottom: 16 }}>
                  I am a <span style={{ color: "#00f5ff", fontWeight: 600 }}>passionate Full Stack Developer</span> focused on building modern, scalable, and intelligent web applications. 
                  I enjoy creating futuristic digital experiences using modern frontend and backend technologies.
                </p>
                <p style={{ fontSize: 15, color: "var(--text-secondary)", lineHeight: 2 }}>
                  Currently pursuing <span style={{ color: "#bf00ff" }}>B.Tech in Computer Science & Engineering</span> at{" "}
                  <span style={{ color: "#0080ff" }}>SRM Institute of Science and Technology, Chennai</span> (4th Year). 
                  I am actively learning <span style={{ color: "#00ff41" }}>Data Science and AI/ML</span> while building real-world applications through internships.
                </p>
              </div>

              {/* Info Grid */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                {[
                  { label: "Name", value: "Rohith M" },
                  { label: "Location", value: "Chennai, India" },
                  { label: "College", value: "SRM IST" },
                  { label: "Degree", value: "B.Tech CSE" },
                  { label: "Year", value: "4th Year (2025)" },
                  { label: "Email", value: "rohith14443@gmail.com" },
                ].map(item => (
                  <div key={item.label} style={{
                    background: "rgba(0,245,255,0.04)", border: "1px solid rgba(0,245,255,0.08)",
                    borderRadius: 8, padding: "12px 16px"
                  }}>
                    <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 10, color: "var(--text-muted)", letterSpacing: 2, marginBottom: 4 }}>{item.label.toUpperCase()}</div>
                    <div style={{ fontSize: 13, color: "var(--text-primary)", fontWeight: 500 }}>{item.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Stats + Visual */}
            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              {/* Stats */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                {STATS.map((s, i) => (
                  <motion.div
                    key={s.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    style={{
                      background: "rgba(10,22,40,0.7)", border: "1px solid rgba(0,245,255,0.1)",
                      borderRadius: 12, padding: "24px", textAlign: "center",
                      transition: "all 0.3s"
                    }}
                    whileHover={{ scale: 1.05, borderColor: "rgba(0,245,255,0.4)" }}
                  >
                    <div style={{ fontFamily: "Orbitron, monospace", fontSize: 36, fontWeight: 900, background: "linear-gradient(135deg, #00f5ff, #bf00ff)", WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent" }}>{s.value}</div>
                    <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "var(--text-muted)", letterSpacing: 2, marginTop: 4 }}>{s.label.toUpperCase()}</div>
                  </motion.div>
                ))}
              </div>

              {/* Terminal Style Bio */}
              <div className="terminal">
                <div className="terminal-header">
                  <div className="terminal-dot" style={{ background: "#ff5f57" }} />
                  <div className="terminal-dot" style={{ background: "#febc2e" }} />
                  <div className="terminal-dot" style={{ background: "#28c840" }} />
                  <span style={{ marginLeft: 8, fontSize: 12, color: "var(--text-muted)" }}>rohith@portfolio:~</span>
                </div>
                <div className="terminal-body" style={{ fontSize: 12, lineHeight: 2 }}>
                  <div><span className="terminal-prompt">$ </span>whoami</div>
                  <div className="terminal-output">Rohith M — Full Stack Developer</div>
                  <div style={{ marginTop: 8 }}><span className="terminal-prompt">$ </span>cat interests.txt</div>
                  <div className="terminal-output">Web Dev · AI/ML · IoT · Open Source</div>
                  <div style={{ marginTop: 8 }}><span className="terminal-prompt">$ </span>echo $STATUS</div>
                  <div className="terminal-output" style={{ color: "#00ff41" }}>Available for internship / full-time ✓</div>
                  <div style={{ marginTop: 8 }}><span className="terminal-prompt">$ </span><span style={{ borderRight: "1px solid #00f5ff", display: "inline-block", animation: "blink 1s infinite" }}>&nbsp;</span></div>
                </div>
              </div>

              {/* Quick Actions */}
              <div style={{ display: "flex", gap: 12 }}>
                <a
                  href="https://github.com/rohith14443"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-neon"
                  style={{ textDecoration: "none", flex: 1, textAlign: "center", cursor: "none", padding: "12px" }}
                >
                  GITHUB
                </a>
                <a
                  href="https://www.linkedin.com/in/rohith-m-a74333317/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-neon-solid"
                  style={{ textDecoration: "none", flex: 1, textAlign: "center", cursor: "none", padding: "12px" }}
                >
                  LINKEDIN
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
        @media (max-width: 900px) {
          div[style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
