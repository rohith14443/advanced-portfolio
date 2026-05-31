"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const WORDS = ["Full Stack Developer", "AI Enthusiast", "React Specialist", "Building Futuristic Experiences"];

export default function Hero() {
  const [wordIdx, setWordIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [clock, setClock] = useState("");
  const [glitch, setGlitch] = useState(false);

  // Typing animation
  useEffect(() => {
    const word = WORDS[wordIdx];
    let timeout;
    if (!isDeleting && displayed.length < word.length) {
      timeout = setTimeout(() => setDisplayed(word.slice(0, displayed.length + 1)), 80);
    } else if (!isDeleting && displayed.length === word.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
    } else {
      setIsDeleting(false);
      setWordIdx((i) => (i + 1) % WORDS.length);
    }
    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, wordIdx]);

  // Real-time clock
  useEffect(() => {
    const update = () => {
      const now = new Date();
      setClock(now.toLocaleTimeString("en-US", { hour12: false, hour: "2-digit", minute: "2-digit", second: "2-digit" }));
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  // Random glitch
  useEffect(() => {
    const id = setInterval(() => {
      setGlitch(true);
      setTimeout(() => setGlitch(false), 200);
    }, 5000);
    return () => clearInterval(id);
  }, []);

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="hero-section grid-bg" style={{ paddingTop: 80 }}>
      {/* Animated BG */}
      <div style={{
        position: "absolute", inset: 0, zIndex: 0,
        background: "radial-gradient(ellipse 80% 80% at 50% 20%, rgba(0,80,255,0.08) 0%, transparent 70%)",
        pointerEvents: "none"
      }} />
      <div style={{
        position: "absolute", inset: 0, zIndex: 0,
        background: "radial-gradient(ellipse 60% 60% at 20% 80%, rgba(191,0,255,0.06) 0%, transparent 60%)",
        pointerEvents: "none"
      }} />

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 5%", position: "relative", zIndex: 2, width: "100%" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 60, alignItems: "center" }}>
          <div>
            {/* Status badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(0,255,65,0.1)", border: "1px solid rgba(0,255,65,0.3)", borderRadius: 20, padding: "6px 16px", marginBottom: 24 }}
            >
              <span style={{ width: 8, height: 8, background: "#00ff41", borderRadius: "50%", boxShadow: "0 0 8px #00ff41", display: "inline-block", animation: "pulse-glow 1.5s infinite" }} />
              <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 12, color: "#00ff41", letterSpacing: 2 }}>AVAILABLE FOR OPPORTUNITIES</span>
            </motion.div>

            {/* Name */}
            <motion.div
              initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, type: "spring" }}
            >
              <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 13, color: "#00f5ff", letterSpacing: 4, marginBottom: 8 }}>
                &gt; Hello, World! I&apos;m
              </div>
              <h1
                className={`hero-glitch ${glitch ? "" : ""}`}
                data-text="ROHITH M"
                style={{
                  fontFamily: "Orbitron, monospace",
                  fontSize: "clamp(48px, 10vw, 90px)",
                  fontWeight: 900,
                  lineHeight: 1.05,
                  marginBottom: 16,
                  background: "linear-gradient(135deg, #e8f4ff 0%, #00f5ff 40%, #bf00ff 70%, #0080ff 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  filter: glitch ? "hue-rotate(30deg)" : "none",
                  transition: "filter 0.1s",
                }}
              >
                ROHITH M
              </h1>
            </motion.div>

            {/* Typing Role */}
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
              style={{ marginBottom: 24, minHeight: 40 }}
            >
              <span style={{ fontFamily: "Orbitron, monospace", fontSize: "clamp(18px, 3vw, 28px)", fontWeight: 700, color: "#00f5ff" }}>
                {displayed}
                <span style={{ borderRight: "2px solid #00f5ff", marginLeft: 2, animation: "blink 1s infinite", display: "inline-block", height: "1em", verticalAlign: "middle" }} />
              </span>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
              style={{ fontSize: 16, color: "var(--text-secondary)", lineHeight: 1.8, maxWidth: 520, marginBottom: 40 }}
            >
              Passionate Full Stack Developer at <span style={{ color: "#00f5ff" }}>SRM Institute of Science and Technology</span>, 
              Chennai. Building intelligent web applications at the intersection of 
              <span style={{ color: "#bf00ff" }}> modern tech</span> and <span style={{ color: "#0080ff" }}>AI innovation</span>.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}
              style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 48 }}
            >
              <button onClick={() => scrollTo("projects")} className="btn-neon-solid" style={{ cursor: "none" }}>
                VIEW MY WORK
              </button>
              <button onClick={() => scrollTo("contact")} className="btn-neon" style={{ cursor: "none" }}>
                GET IN TOUCH
              </button>
              <a
                href="/resume.pdf"
                download="Rohith_M_Resume.pdf"
                style={{
                  display: "inline-flex", alignItems: "center", gap: 8,
                  padding: "14px 24px", background: "rgba(0,255,65,0.08)",
                  border: "1px solid rgba(0,255,65,0.3)", borderRadius: 2,
                  color: "#00ff41", fontFamily: "JetBrains Mono, monospace",
                  fontSize: 12, letterSpacing: 1, textDecoration: "none", transition: "all 0.3s",
                  cursor: "none", fontWeight: 600
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                RESUME
              </a>
              <a
                href="https://github.com/rohith14443"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex", alignItems: "center", gap: 8,
                  padding: "14px 24px", background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.15)", borderRadius: 2,
                  color: "var(--text-secondary)", fontFamily: "JetBrains Mono, monospace",
                  fontSize: 12, letterSpacing: 1, textDecoration: "none", transition: "all 0.3s",
                  cursor: "none"
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                GITHUB
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}
              style={{ display: "flex", gap: 16, alignItems: "center" }}
            >
              <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "var(--text-muted)", letterSpacing: 2 }}>CONNECT //</span>
              {[
                { href: "https://github.com/rohith14443", label: "GH" },
                { href: "https://www.linkedin.com/in/rohith-m-a74333317/", label: "LI" },
                { href: "mailto:rohith14443@gmail.com", label: "EM" },
              ].map(link => (
                <a
                  key={link.href} href={link.href} target="_blank" rel="noopener noreferrer"
                  style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 12, color: "#00f5ff", textDecoration: "none", letterSpacing: 2, opacity: 0.7, transition: "opacity 0.3s" }}
                  onMouseEnter={e => e.currentTarget.style.opacity = "1"}
                  onMouseLeave={e => e.currentTarget.style.opacity = "0.7"}
                >
                  {link.label}
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right: Profile Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5, type: "spring" }}
            style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}
            className="hero-right"
          >
            {/* Avatar */}
            <div style={{ position: "relative" }}>
              <div style={{
                width: 200, height: 200, borderRadius: "50%",
                background: "linear-gradient(135deg, #00f5ff, #bf00ff, #0080ff)",
                padding: 3, boxShadow: "0 0 60px rgba(0,245,255,0.3), 0 0 120px rgba(191,0,255,0.15)"
              }}
                className="pulse-glow"
              >
                <div style={{
                  width: "100%", height: "100%", borderRadius: "50%",
                  background: "var(--dark-card)", display: "flex", alignItems: "center", justifyContent: "center",
                  flexDirection: "column", gap: 4
                }}>
                  <span style={{ fontSize: 60 }}>👨‍💻</span>
                </div>
              </div>
              {/* Orbit ring */}
              <div style={{
                position: "absolute", inset: -20, borderRadius: "50%",
                border: "1px dashed rgba(0,245,255,0.2)",
                animation: "spin 20s linear infinite"
              }} />
              <div style={{
                position: "absolute", inset: -40, borderRadius: "50%",
                border: "1px dashed rgba(191,0,255,0.15)",
                animation: "spin 30s linear infinite reverse"
              }} />

              {/* Floating tech icons */}
              {[
                { icon: "⚛️", top: -10, right: -10, delay: 0 },
                { icon: "🟢", top: 40, right: -50, delay: 1 },
                { icon: "🐍", bottom: 20, right: -40, delay: 2 },
                { icon: "🗄️", bottom: -10, left: 10, delay: 3 },
                { icon: "☕", top: 60, left: -50, delay: 4 },
              ].map((f, i) => (
                <div key={i} style={{
                  position: "absolute", top: f.top, right: f.right, bottom: f.bottom, left: f.left,
                  fontSize: 24, animation: `float ${4 + i}s ease-in-out infinite`,
                  animationDelay: `${f.delay}s`, zIndex: 10,
                  background: "rgba(10,22,40,0.8)", borderRadius: 8, padding: 6,
                  border: "1px solid rgba(0,245,255,0.2)"
                }}>
                  {f.icon}
                </div>
              ))}
            </div>

            {/* Live Clock */}
            <div style={{
              fontFamily: "JetBrains Mono, monospace", fontSize: 13, color: "#00f5ff",
              background: "rgba(0,245,255,0.05)", border: "1px solid rgba(0,245,255,0.2)",
              borderRadius: 8, padding: "8px 20px", letterSpacing: 4,
              textShadow: "0 0 10px #00f5ff"
            }}>
              {clock}
            </div>

            {/* Location */}
            <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "var(--text-muted)", letterSpacing: 2, display: "flex", alignItems: "center", gap: 6 }}>
              📍 CHENNAI, INDIA
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }}
          style={{ position: "absolute", bottom: -80, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8, cursor: "none" }}
          onClick={() => scrollTo("about")}
        >
          <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 10, color: "var(--text-muted)", letterSpacing: 4 }}>SCROLL</span>
          <div style={{ width: 1, height: 40, background: "linear-gradient(180deg, #00f5ff, transparent)" }} />
        </motion.div>
      </div>

      <style jsx>{`
        @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
        @media (max-width: 900px) { .hero-right { display: none !important; } }
      `}</style>
    </div>
  );
}
