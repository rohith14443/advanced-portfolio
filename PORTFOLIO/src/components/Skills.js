"use client";
import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

const SKILLS = {
  Frontend: [
    { name: "HTML5", level: 95, icon: "🌐" },
    { name: "CSS3 / Tailwind", level: 90, icon: "🎨" },
    { name: "JavaScript", level: 88, icon: "⚡" },
    { name: "React.js", level: 85, icon: "⚛️" },
  ],
  Backend: [
    { name: "Node.js", level: 82, icon: "🟢" },
    { name: "Express.js", level: 80, icon: "🚀" },
  ],
  Languages: [
    { name: "Python", level: 78, icon: "🐍" },
    { name: "Java", level: 72, icon: "☕" },
  ],
  Database: [
    { name: "MongoDB", level: 80, icon: "🗄️" },
  ],
  Learning: [
    { name: "Data Science", level: 55, icon: "📊" },
    { name: "Machine Learning", level: 50, icon: "🤖" },
    { name: "Artificial Intelligence", level: 48, icon: "🧠" },
  ],
};

const TECH_ICONS = [
  { name: "React", icon: "⚛️", color: "#61dafb" },
  { name: "Node.js", icon: "🟢", color: "#68a063" },
  { name: "Python", icon: "🐍", color: "#3572a5" },
  { name: "MongoDB", icon: "🗄️", color: "#47a248" },
  { name: "JavaScript", icon: "⚡", color: "#f7df1e" },
  { name: "Express", icon: "🚀", color: "#ffffff" },
  { name: "Java", icon: "☕", color: "#ed8b00" },
  { name: "HTML5", icon: "🌐", color: "#e34f26" },
];

function SkillBar({ skill, inView }) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    if (inView) {
      const timer = setTimeout(() => setWidth(skill.level), 300);
      return () => clearTimeout(timer);
    }
  }, [inView, skill.level]);

  return (
    <div style={{ marginBottom: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 18 }}>{skill.icon}</span>
          <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 13, color: "var(--text-primary)", fontWeight: 500 }}>{skill.name}</span>
        </div>
        <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 12, color: "#00f5ff" }}>{skill.level}%</span>
      </div>
      <div className="skill-bar-track">
        <div
          className="skill-bar-fill"
          style={{ width: `${width}%`, transition: "width 1.2s cubic-bezier(0.19, 1, 0.22, 1)" }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("Frontend");
  const [inView, setInView] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div style={{ padding: "120px 5%", position: "relative", zIndex: 2, background: "rgba(0,0,0,0.2)" }} ref={ref}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} style={{ marginBottom: 60 }}
        >
          <div className="section-subtitle">// 02. SKILLS</div>
          <h2 className="section-title">TECH ARSENAL</h2>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60 }}>
          {/* Left: Skill Bars */}
          <div>
            {/* Category Tabs */}
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 32 }}>
              {Object.keys(SKILLS).map(cat => (
                <button
                  key={cat}
                  onClick={() => { setActiveCategory(cat); setInView(false); setTimeout(() => setInView(true), 100); }}
                  className="filter-btn"
                  style={{ cursor: "none" }}
                  data-active={activeCategory === cat ? "true" : "false"}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="glass-card" style={{ padding: 32 }}>
              {SKILLS[activeCategory].map((skill) => (
                <SkillBar key={skill.name} skill={skill} inView={inView} />
              ))}
            </div>
          </div>

          {/* Right: Tech Icons Cloud */}
          <div>
            <div style={{ marginBottom: 32 }}>
              <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 13, color: "var(--text-muted)", letterSpacing: 2, marginBottom: 24 }}>
                TECH STACK CLOUD
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
                {TECH_ICONS.map((tech, i) => (
                  <motion.div
                    key={tech.name}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, type: "spring", stiffness: 200 }}
                    whileHover={{ scale: 1.1, rotate: [0, -5, 5, 0] }}
                    style={{
                      background: "rgba(10,22,40,0.8)",
                      border: `1px solid ${tech.color}22`,
                      borderRadius: 12,
                      padding: 20,
                      textAlign: "center",
                      cursor: "default",
                      transition: "all 0.3s"
                    }}
                  >
                    <div style={{ fontSize: 32, marginBottom: 8 }}>{tech.icon}</div>
                    <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: tech.color, letterSpacing: 1 }}>{tech.name}</div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Currently Learning */}
            <div className="glass-card" style={{ padding: 24 }}>
              <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "var(--text-muted)", letterSpacing: 3, marginBottom: 16 }}>
                CURRENTLY LEARNING
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {["Data Science 📊", "Machine Learning 🤖", "Artificial Intelligence 🧠", "Deep Learning 🔬", "Computer Vision 👁️"].map(tech => (
                  <span
                    key={tech}
                    style={{
                      display: "inline-flex", alignItems: "center", gap: 4,
                      padding: "6px 14px",
                      background: "rgba(191,0,255,0.08)",
                      border: "1px solid rgba(191,0,255,0.25)",
                      borderRadius: 20,
                      fontFamily: "JetBrains Mono, monospace",
                      fontSize: 11, color: "#bf00ff",
                      animation: "pulse-glow 3s infinite"
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div style={{ marginTop: 20, paddingTop: 20, borderTop: "1px solid rgba(0,245,255,0.1)" }}>
                <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "var(--text-muted)", letterSpacing: 2, marginBottom: 12 }}>PROFICIENCY LEGEND</div>
                <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                  {[
                    { range: "90-100%", label: "Expert", color: "#00f5ff" },
                    { range: "75-89%", label: "Advanced", color: "#0080ff" },
                    { range: "60-74%", label: "Proficient", color: "#bf00ff" },
                    { range: "40-59%", label: "Learning", color: "#ff0080" },
                  ].map(l => (
                    <div key={l.label} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <div style={{ width: 8, height: 8, borderRadius: "50%", background: l.color }} />
                      <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 10, color: "var(--text-muted)" }}>{l.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .filter-btn[data-active="true"] {
          background: rgba(0,245,255,0.1) !important;
          border-color: #00f5ff !important;
          color: #00f5ff !important;
        }
        @media (max-width: 900px) {
          div[style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
