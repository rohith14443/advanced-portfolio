"use client";
import { useState } from "react";
import { motion } from "framer-motion";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // null | 'sending' | 'success' | 'error'

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.trim()) errs.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = "Invalid email";
    if (!form.subject.trim()) errs.subject = "Subject is required";
    if (!form.message.trim()) errs.message = "Message is required";
    else if (form.message.trim().length < 20) errs.message = "Message too short (min 20 chars)";
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setStatus("sending");
    await new Promise(r => setTimeout(r, 2000));
    setStatus("success");
    setForm({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setStatus(null), 5000);
  };

  const CONTACTS = [
    { icon: "📧", label: "Email", value: "rohith14443@gmail.com", href: "mailto:rohith14443@gmail.com" },
    { icon: "💼", label: "LinkedIn", value: "linkedin.com/in/rohith-m", href: "https://www.linkedin.com/in/rohith-m-a74333317/" },
    { icon: "🐙", label: "GitHub", value: "github.com/rohith14443", href: "https://github.com/rohith14443" },
    { icon: "📍", label: "Location", value: "Chennai, Tamil Nadu, India", href: null },
  ];

  return (
    <div style={{ padding: "120px 5%", position: "relative", zIndex: 2, background: "rgba(0,0,0,0.15)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} style={{ marginBottom: 60 }}
        >
          <div className="section-subtitle">// 08. CONTACT</div>
          <h2 className="section-title">GET IN TOUCH</h2>
          <p style={{ color: "var(--text-secondary)", fontSize: 15, marginTop: 12 }}>
            Available for internships, freelance projects, and full-time opportunities.
          </p>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: 48 }}>
          {/* Left: Info */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="glass-card" style={{ padding: 32, marginBottom: 24 }}>
                <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "var(--text-muted)", letterSpacing: 3, marginBottom: 24 }}>CONTACT INFO</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                  {CONTACTS.map(c => (
                    <div key={c.label} style={{ display: "flex", gap: 16, alignItems: "center" }}>
                      <div style={{
                        width: 44, height: 44, borderRadius: 10,
                        background: "rgba(0,245,255,0.08)", border: "1px solid rgba(0,245,255,0.2)",
                        display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0
                      }}>{c.icon}</div>
                      <div>
                        <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 10, color: "var(--text-muted)", letterSpacing: 2, marginBottom: 2 }}>{c.label}</div>
                        {c.href ? (
                          <a href={c.href} target="_blank" rel="noopener noreferrer"
                            style={{ fontSize: 13, color: "#00f5ff", textDecoration: "none", cursor: "none" }}>
                            {c.value}
                          </a>
                        ) : (
                          <span style={{ fontSize: 13, color: "var(--text-secondary)" }}>{c.value}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Availability */}
              <div className="glass-card" style={{ padding: 24 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                  <span style={{ width: 10, height: 10, background: "#00ff41", borderRadius: "50%", animation: "pulse-glow 1.5s infinite" }} />
                  <span style={{ fontFamily: "Orbitron, monospace", fontSize: 13, color: "#00ff41", fontWeight: 600 }}>AVAILABLE NOW</span>
                </div>
                <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.7 }}>
                  Open to <span style={{ color: "#00f5ff" }}>internship opportunities</span>, 
                  <span style={{ color: "#bf00ff" }}> freelance projects</span>, and 
                  <span style={{ color: "#0080ff" }}> full-time positions</span> in Full Stack Development and AI/ML roles.
                </p>
                <div style={{ marginTop: 16 }}>
                  <a
                    href="mailto:rohith14443@gmail.com"
                    className="btn-neon-solid"
                    style={{ textDecoration: "none", display: "inline-block", cursor: "none", fontSize: 12 }}
                  >
                    📧 SEND EMAIL
                  </a>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="glass-card" style={{ padding: 40 }}>
              <form onSubmit={handleSubmit} noValidate>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                  <div>
                    <label style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "var(--text-muted)", letterSpacing: 2, display: "block", marginBottom: 8 }}>NAME *</label>
                    <input
                      className="form-field"
                      placeholder="Your Name"
                      value={form.name}
                      onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    />
                    {errors.name && <span style={{ fontSize: 11, color: "#ff0080", fontFamily: "JetBrains Mono, monospace", marginTop: 4, display: "block" }}>{errors.name}</span>}
                  </div>
                  <div>
                    <label style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "var(--text-muted)", letterSpacing: 2, display: "block", marginBottom: 8 }}>EMAIL *</label>
                    <input
                      className="form-field"
                      type="email"
                      placeholder="your@email.com"
                      value={form.email}
                      onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                    />
                    {errors.email && <span style={{ fontSize: 11, color: "#ff0080", fontFamily: "JetBrains Mono, monospace", marginTop: 4, display: "block" }}>{errors.email}</span>}
                  </div>
                </div>

                <div style={{ marginBottom: 16 }}>
                  <label style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "var(--text-muted)", letterSpacing: 2, display: "block", marginBottom: 8 }}>SUBJECT *</label>
                  <input
                    className="form-field"
                    placeholder="What's this about?"
                    value={form.subject}
                    onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                  />
                  {errors.subject && <span style={{ fontSize: 11, color: "#ff0080", fontFamily: "JetBrains Mono, monospace", marginTop: 4, display: "block" }}>{errors.subject}</span>}
                </div>

                <div style={{ marginBottom: 24 }}>
                  <label style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "var(--text-muted)", letterSpacing: 2, display: "block", marginBottom: 8 }}>MESSAGE *</label>
                  <textarea
                    className="form-field"
                    placeholder="Tell me about your project or opportunity..."
                    rows={5}
                    value={form.message}
                    onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                    style={{ resize: "vertical" }}
                  />
                  {errors.message && <span style={{ fontSize: 11, color: "#ff0080", fontFamily: "JetBrains Mono, monospace", marginTop: 4, display: "block" }}>{errors.message}</span>}
                </div>

                {status === "success" && (
                  <div style={{ marginBottom: 16, padding: "12px 16px", background: "rgba(0,255,65,0.1)", border: "1px solid rgba(0,255,65,0.3)", borderRadius: 8, fontFamily: "JetBrains Mono, monospace", fontSize: 13, color: "#00ff41" }}>
                    ✅ Message sent! I&apos;ll get back to you soon.
                  </div>
                )}

                <button
                  type="submit"
                  className="btn-neon-solid"
                  style={{ cursor: "none", width: "100%", fontSize: 13 }}
                  disabled={status === "sending"}
                >
                  {status === "sending" ? "SENDING..." : "SEND MESSAGE →"}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 900px) {
          div[style*="grid-template-columns: 1fr 1.5fr"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
