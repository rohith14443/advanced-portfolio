"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

function CountUp({ end, suffix = "", inView }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const step = Math.ceil(end / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(start);
    }, 16);
    return () => clearInterval(timer);
  }, [inView, end]);
  return <>{count}{suffix}</>;
}

const STATS = [
  { label: "Public Repos", value: 15, suffix: "+", icon: "📦", color: "#00f5ff" },
  { label: "Contributions", value: 200, suffix: "+", icon: "✅", color: "#00ff41" },
  { label: "Languages", value: 6, suffix: "", icon: "💻", color: "#bf00ff" },
  { label: "Stars Earned", value: 12, suffix: "+", icon: "⭐", color: "#f7df1e" },
];

const CONTRIB_WEEKS = 26;
const CONTRIB_DAYS = 7;

function generateContribData() {
  return Array.from({ length: CONTRIB_WEEKS }, () =>
    Array.from({ length: CONTRIB_DAYS }, () => Math.random())
  );
}

export default function GitHubStats() {
  const [inView, setInView] = useState(false);
  const ref = useRef(null);
  const contribData = useRef(generateContribData());

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const getColor = (val) => {
    if (val < 0.2) return "rgba(0,245,255,0.05)";
    if (val < 0.4) return "rgba(0,245,255,0.2)";
    if (val < 0.6) return "rgba(0,245,255,0.4)";
    if (val < 0.8) return "rgba(0,245,255,0.65)";
    return "#00f5ff";
  };

  return (
    <div style={{ padding: "120px 5%", position: "relative", zIndex: 2, background: "rgba(0,0,0,0.2)" }} ref={ref}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} style={{ marginBottom: 60 }}
        >
          <div className="section-subtitle">// 06. GITHUB</div>
          <h2 className="section-title">GITHUB STATS</h2>
        </motion.div>

        {/* Stat Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20, marginBottom: 40 }}>
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="stat-card"
              whileHover={{ scale: 1.04 }}
            >
              <div style={{ fontSize: 32, marginBottom: 12 }}>{s.icon}</div>
              <div style={{ fontFamily: "Orbitron, monospace", fontSize: 32, fontWeight: 900, color: s.color, marginBottom: 4 }}>
                <CountUp end={s.value} suffix={s.suffix} inView={inView} />
              </div>
              <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "var(--text-muted)", letterSpacing: 2 }}>
                {s.label.toUpperCase()}
              </div>
            </motion.div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          {/* Contribution Graph */}
          <motion.div
            className="glass-card"
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            style={{ padding: 24 }}
          >
            <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 12, color: "var(--text-muted)", letterSpacing: 2, marginBottom: 20 }}>
              CONTRIBUTION GRAPH (2024)
            </div>
            <div style={{ display: "grid", gridTemplateColumns: `repeat(${CONTRIB_WEEKS}, 1fr)`, gap: 3 }}>
              {contribData.current.map((week, wi) =>
                week.map((day, di) => (
                  <div
                    key={`${wi}-${di}`}
                    style={{
                      width: "100%", paddingBottom: "100%",
                      background: getColor(day),
                      borderRadius: 2,
                      transition: "all 0.3s"
                    }}
                    title={`${Math.floor(day * 5)} contributions`}
                  />
                ))
              )}
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 6, marginTop: 12 }}>
              <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 10, color: "var(--text-muted)" }}>Less</span>
              {["rgba(0,245,255,0.05)", "rgba(0,245,255,0.2)", "rgba(0,245,255,0.4)", "rgba(0,245,255,0.65)", "#00f5ff"].map(c => (
                <div key={c} style={{ width: 10, height: 10, background: c, borderRadius: 2 }} />
              ))}
              <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 10, color: "var(--text-muted)" }}>More</span>
            </div>
          </motion.div>

          {/* Language Breakdown */}
          <motion.div
            className="glass-card"
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            style={{ padding: 24 }}
          >
            <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 12, color: "var(--text-muted)", letterSpacing: 2, marginBottom: 20 }}>
              LANGUAGE BREAKDOWN
            </div>
            {[
              { lang: "JavaScript", pct: 42, color: "#f7df1e" },
              { lang: "Python", pct: 25, color: "#3572a5" },
              { lang: "HTML/CSS", pct: 18, color: "#e34f26" },
              { lang: "Java", pct: 10, color: "#b07219" },
              { lang: "Other", pct: 5, color: "#6e7681" },
            ].map(l => (
              <div key={l.lang} style={{ marginBottom: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 12, color: "var(--text-secondary)", display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ width: 8, height: 8, borderRadius: "50%", background: l.color, display: "inline-block" }} />
                    {l.lang}
                  </span>
                  <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 12, color: l.color }}>{l.pct}%</span>
                </div>
                <div style={{ height: 4, background: "rgba(255,255,255,0.05)", borderRadius: 2, overflow: "hidden" }}>
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${l.pct}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
                    style={{ height: "100%", background: l.color, borderRadius: 2, boxShadow: `0 0 8px ${l.color}` }}
                  />
                </div>
              </div>
            ))}

            {/* GitHub Link */}
            <div style={{ marginTop: 20, paddingTop: 16, borderTop: "1px solid rgba(0,245,255,0.08)" }}>
              <a
                href="https://github.com/rohith14443"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "flex", alignItems: "center", gap: 8,
                  fontFamily: "JetBrains Mono, monospace", fontSize: 12,
                  color: "#00f5ff", textDecoration: "none", cursor: "none"
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                github.com/rohith14443 →
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          div[style*="grid-template-columns: repeat(4, 1fr)"] { grid-template-columns: repeat(2, 1fr) !important; }
          div[style*="grid-template-columns: 1fr 1fr"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
