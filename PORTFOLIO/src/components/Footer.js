"use client";
import { motion } from "framer-motion";

const NAV_LINKS = ["hero", "about", "skills", "experience", "projects", "certifications", "github", "ai", "contact"];

export default function Footer() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  const year = new Date().getFullYear();

  return (
    <footer style={{ position: "relative", zIndex: 2, borderTop: "1px solid rgba(0,245,255,0.08)" }}>
      <div style={{ padding: "60px 5% 40px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 48, marginBottom: 48 }}>
            {/* Brand */}
            <div>
              <div style={{ fontFamily: "Orbitron, monospace", fontSize: 28, fontWeight: 900, marginBottom: 16, background: "linear-gradient(135deg, #00f5ff, #bf00ff)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                ROHITH M
              </div>
              <p style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.8, maxWidth: 320, marginBottom: 24 }}>
                Full Stack Developer passionate about building futuristic digital experiences. 
                4th Year B.Tech CSE at SRM IST, Chennai.
              </p>
              <div style={{ display: "flex", gap: 12 }}>
                {[
                  { href: "https://github.com/rohith14443", label: "GH", icon: "🐙" },
                  { href: "https://www.linkedin.com/in/rohith-m-a74333317/", label: "LI", icon: "💼" },
                  { href: "mailto:rohith14443@gmail.com", label: "EM", icon: "📧" },
                ].map(s => (
                  <a
                    key={s.href}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      width: 44, height: 44, borderRadius: 10,
                      background: "rgba(0,245,255,0.08)", border: "1px solid rgba(0,245,255,0.2)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 18, textDecoration: "none", transition: "all 0.3s", cursor: "none"
                    }}
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Navigation */}
            <div>
              <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "var(--text-muted)", letterSpacing: 3, marginBottom: 20 }}>NAVIGATION</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {NAV_LINKS.map(id => (
                  <button
                    key={id}
                    onClick={() => scrollTo(id)}
                    style={{ background: "none", border: "none", color: "var(--text-secondary)", fontFamily: "JetBrains Mono, monospace", fontSize: 12, textAlign: "left", cursor: "none", transition: "color 0.3s", letterSpacing: 1 }}
                  >
                    {id.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            {/* Tech Stack */}
            <div>
              <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "var(--text-muted)", letterSpacing: 3, marginBottom: 20 }}>BUILT WITH</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {["Next.js 15", "React.js", "Tailwind CSS", "Framer Motion", "JavaScript"].map(tech => (
                  <span key={tech} style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 12, color: "#00f5ff", opacity: 0.7 }}>
                    ◆ {tech}
                  </span>
                ))}
              </div>

              {/* Status */}
              <div style={{ marginTop: 24, padding: "12px 16px", background: "rgba(0,255,65,0.08)", border: "1px solid rgba(0,255,65,0.2)", borderRadius: 8 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "#00ff41" }}>
                  <span style={{ width: 6, height: 6, background: "#00ff41", borderRadius: "50%", animation: "pulse-glow 1.5s infinite" }} />
                  All systems online
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div style={{ borderTop: "1px solid rgba(0,245,255,0.06)", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
            <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 12, color: "var(--text-muted)" }}>
              © {year} ROHITH M. Built with passion & caffeine ☕
            </div>
            <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "var(--text-muted)", display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ color: "#00f5ff" }}>SRM Institute of Science and Technology</span>
              <span>•</span>
              <span>Chennai, India</span>
            </div>
          </div>
        </div>
      </div>

      {/* Grid BG */}
      <div style={{
        position: "absolute", inset: 0, zIndex: -1,
        background: "linear-gradient(180deg, transparent, rgba(0,245,255,0.02))",
        pointerEvents: "none"
      }} />
    </footer>
  );
}
