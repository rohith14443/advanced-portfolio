"use client";
import { useState, useEffect } from "react";

const NAV_ITEMS = [
  { id: "hero", label: "HOME" },
  { id: "about", label: "ABOUT" },
  { id: "skills", label: "SKILLS" },
  { id: "experience", label: "EXP" },
  { id: "projects", label: "WORK" },
  { id: "certifications", label: "CERTS" },
  { id: "github", label: "GITHUB" },
  { id: "ai", label: "AI" },
  { id: "contact", label: "CONTACT" },
];

export default function Navbar({ theme, setTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("hero");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
      const sections = NAV_ITEMS.map(n => document.getElementById(n.id));
      let curr = "hero";
      sections.forEach(s => {
        if (!s) return;
        if (window.scrollY >= s.offsetTop - 200) curr = s.id;
      });
      setActive(curr);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`} style={{ padding: "0 5%" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 70 }}>
        {/* Logo */}
        <button
          onClick={() => scrollTo("hero")}
          className="font-orbitron"
          style={{ background: "none", border: "none", cursor: "none", fontSize: 20, fontWeight: 900, letterSpacing: 3, color: "transparent", backgroundImage: "linear-gradient(135deg, #00f5ff, #bf00ff)", WebkitBackgroundClip: "text", backgroundClip: "text" }}
        >
          RM<span style={{ color: "#00f5ff", WebkitTextFillColor: "#00f5ff", fontSize: 24 }}>&gt;</span>
        </button>

        {/* Desktop Nav */}
        <div style={{ display: "flex", gap: 32, alignItems: "center" }} className="hidden-mobile">
          {NAV_ITEMS.map(item => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={`nav-link ${active === item.id ? "active" : ""}`}
              style={{ background: "none", border: "none", cursor: "none" }}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Right Controls */}
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          {/* Theme Toggle */}
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            style={{
              background: "rgba(0,245,255,0.1)", border: "1px solid rgba(0,245,255,0.3)",
              borderRadius: 8, padding: "8px 12px", cursor: "none", color: "#00f5ff",
              fontFamily: "JetBrains Mono, monospace", fontSize: 13, letterSpacing: 1,
              display: "flex", alignItems: "center", gap: 6, transition: "all 0.3s"
            }}
          >
            {theme === "dark" ? "☀️" : "🌙"} {theme === "dark" ? "LIGHT" : "DARK"}
          </button>

          {/* Resume Button */}
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); scrollTo("contact"); }}
            className="btn-neon"
            style={{ textDecoration: "none", fontSize: 11, padding: "8px 20px" }}
          >
            HIRE ME
          </a>

          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ background: "none", border: "none", cursor: "none", display: "none", flexDirection: "column", gap: 5 }}
            className="hamburger"
          >
            {[0,1,2].map(i => (
              <span key={i} style={{ width: 24, height: 2, background: "#00f5ff", display: "block", transition: "all 0.3s" }} />
            ))}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{
          background: "rgba(2,4,8,0.97)", backdropFilter: "blur(20px)",
          borderTop: "1px solid rgba(0,245,255,0.1)", padding: "20px 5%",
          display: "flex", flexDirection: "column", gap: 16
        }}>
          {NAV_ITEMS.map(item => (
            <button key={item.id} onClick={() => scrollTo(item.id)} className="nav-link"
              style={{ background: "none", border: "none", cursor: "pointer", textAlign: "left" }}>
              {item.label}
            </button>
          ))}
        </div>
      )}

      <style jsx>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .hamburger { display: flex !important; }
        }
      `}</style>
    </nav>
  );
}
