"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const QUICK_QUESTIONS = [
  "What are your main skills?",
  "Tell me about your projects",
  "What internships have you done?",
  "How can I contact Rohith?",
  "What is Rohith learning?",
];

const AI_RESPONSES = {
  "what are your main skills?": "🚀 Rohith's core skills include:\n\n**Frontend:** React.js, HTML5, CSS3, JavaScript\n**Backend:** Node.js, Express.js\n**Languages:** Python, Java\n**Database:** MongoDB\n**Currently learning:** Data Science, AI/ML, Machine Learning\n\nHe builds full-stack applications from UI to database!",
  "tell me about your projects": "💡 Rohith has built 4 impressive projects:\n\n1. **AI & ML Smart Energy Saving System** — Uses ML to predict and optimize energy consumption\n2. **IoT Based Smart Light Controller** — Smart lighting with Arduino and mobile control\n3. **Blog Management System** — Full MERN stack blogging platform\n4. **Student HOD Leave Management** — Role-based leave workflow system\n\nAll projects showcase his full-stack expertise!",
  "what internships have you done?": "📋 Rohith's internship journey:\n\n1. **BSNL** — Network Engineer Intern (1 Month) — Physical hands-on experience with telecom infrastructure\n2. **Prodigy** — Full Stack Developer Intern (1 Month) — Built web apps with MERN stack\n3. **Thiranex** — Full Stack Developer Intern (Current) — Actively contributing to production code\n\n3 internships across different domains!",
  "how can i contact rohith?": "📬 You can reach Rohith through:\n\n**Email:** rohith14443@gmail.com\n**LinkedIn:** linkedin.com/in/rohith-m-a74333317\n**GitHub:** github.com/rohith14443\n\nHe's currently available for internships and full-time opportunities! Feel free to reach out.",
  "what is rohith learning?": "🧠 Rohith is actively expanding into AI/ML:\n\n- **Data Science** — Statistics, data analysis, visualization\n- **Machine Learning** — Supervised/Unsupervised learning algorithms\n- **Artificial Intelligence** — Neural networks, deep learning concepts\n\nHe's already applied ML in his Smart Energy Saving System project!",
  default: "🤖 I'm Rohith's AI assistant! I can tell you about:\n\n- His **skills** and tech stack\n- His **projects** and what he built\n- His **internship** experience\n- How to **contact** him\n- What he's currently **learning**\n\nWhat would you like to know?",
};

function getResponse(input) {
  const key = input.toLowerCase().trim();
  for (const [pattern, response] of Object.entries(AI_RESPONSES)) {
    if (pattern !== "default" && key.includes(pattern.split(" ")[0]) || key === pattern) {
      return response;
    }
  }
  // Simple keyword matching
  if (key.includes("skill") || key.includes("tech") || key.includes("stack")) return AI_RESPONSES["what are your main skills?"];
  if (key.includes("project") || key.includes("work") || key.includes("built")) return AI_RESPONSES["tell me about your projects"];
  if (key.includes("intern") || key.includes("experience") || key.includes("job")) return AI_RESPONSES["what internships have you done?"];
  if (key.includes("contact") || key.includes("email") || key.includes("reach")) return AI_RESPONSES["how can i contact rohith?"];
  if (key.includes("learn") || key.includes("ai") || key.includes("ml") || key.includes("data")) return AI_RESPONSES["what is rohith learning?"];
  return AI_RESPONSES.default;
}

function formatMessage(text) {
  return text.split("\n").map((line, i) => {
    if (line.startsWith("**") && line.endsWith("**")) {
      return <div key={i} style={{ fontWeight: 600, color: "#00f5ff", marginBottom: 2 }}>{line.replace(/\*\*/g, "")}</div>;
    }
    if (line.startsWith("- ")) {
      return <div key={i} style={{ paddingLeft: 12 }}>• {line.slice(2)}</div>;
    }
    // Handle **bold** inline
    const parts = line.split(/\*\*(.+?)\*\*/g);
    if (parts.length > 1) {
      return (
        <div key={i} style={{ marginBottom: 2 }}>
          {parts.map((part, j) => j % 2 === 1 ? <strong key={j} style={{ color: "#00f5ff" }}>{part}</strong> : part)}
        </div>
      );
    }
    return <div key={i} style={{ marginBottom: line === "" ? 8 : 2 }}>{line}</div>;
  });
}

export default function AIAssistant() {
  const [messages, setMessages] = useState([
    {
      id: 1, role: "ai",
      text: "👋 Hi! I'm Rohith's AI Portfolio Assistant. I can answer questions about his skills, projects, experience, and more. What would you like to know?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const sendMessage = async (text = input) => {
    if (!text.trim()) return;
    const userMsg = { id: Date.now(), role: "user", text };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    await new Promise(r => setTimeout(r, 1000 + Math.random() * 500));
    const response = getResponse(text);
    setIsTyping(false);
    setMessages(prev => [...prev, { id: Date.now() + 1, role: "ai", text: response }]);
  };

  return (
    <div style={{ padding: "120px 5%", position: "relative", zIndex: 2 }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} style={{ marginBottom: 60 }}
        >
          <div className="section-subtitle">// 07. AI ASSISTANT</div>
          <h2 className="section-title">ASK MY AI</h2>
          <p style={{ color: "var(--text-secondary)", fontSize: 15, marginTop: 12 }}>
            Chat with my AI assistant to learn more about my skills, experience, and projects.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card"
          style={{ padding: 0, overflow: "hidden" }}
        >
          {/* Chat Header */}
          <div style={{
            padding: "16px 24px",
            background: "rgba(0,245,255,0.05)",
            borderBottom: "1px solid rgba(0,245,255,0.1)",
            display: "flex", alignItems: "center", gap: 12
          }}>
            <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg, #00f5ff, #bf00ff)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>
              🤖
            </div>
            <div>
              <div style={{ fontFamily: "Orbitron, monospace", fontSize: 14, fontWeight: 600, color: "#00f5ff" }}>ROHITH AI ASSISTANT</div>
              <div style={{ display: "flex", alignItems: "center", gap: 6, fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "#00ff41" }}>
                <span style={{ width: 6, height: 6, background: "#00ff41", borderRadius: "50%", animation: "pulse-glow 1.5s infinite" }} />
                ONLINE
              </div>
            </div>
          </div>

          {/* Messages */}
          <div style={{ height: 400, overflowY: "auto", padding: 24, display: "flex", flexDirection: "column", gap: 16 }}>
            {messages.map(msg => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ display: "flex", gap: 10, flexDirection: msg.role === "user" ? "row-reverse" : "row" }}
              >
                {msg.role === "ai" && (
                  <div style={{ width: 28, height: 28, borderRadius: "50%", background: "linear-gradient(135deg, #00f5ff, #bf00ff)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, flexShrink: 0 }}>🤖</div>
                )}
                <div className={`chat-bubble ${msg.role}`} style={{ fontSize: 14, lineHeight: 1.7, color: msg.role === "user" ? "#e8f4ff" : "var(--text-secondary)" }}>
                  {formatMessage(msg.text)}
                </div>
              </motion.div>
            ))}

            {isTyping && (
              <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <div style={{ width: 28, height: 28, borderRadius: "50%", background: "linear-gradient(135deg, #00f5ff, #bf00ff)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>🤖</div>
                <div style={{ padding: "12px 18px", background: "rgba(10,22,40,0.8)", border: "1px solid rgba(191,0,255,0.3)", borderRadius: 12, display: "flex", gap: 4 }}>
                  {[0,1,2].map(i => (
                    <div key={i} style={{ width: 8, height: 8, borderRadius: "50%", background: "#00f5ff", animation: `pulse-glow 1s ${i * 0.2}s infinite` }} />
                  ))}
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Quick Questions */}
          <div style={{ padding: "12px 24px", borderTop: "1px solid rgba(0,245,255,0.06)", display: "flex", gap: 8, overflowX: "auto" }}>
            {QUICK_QUESTIONS.map(q => (
              <button
                key={q}
                onClick={() => sendMessage(q)}
                style={{
                  whiteSpace: "nowrap", padding: "6px 14px",
                  background: "rgba(0,245,255,0.05)", border: "1px solid rgba(0,245,255,0.15)",
                  borderRadius: 16, fontFamily: "JetBrains Mono, monospace", fontSize: 11,
                  color: "var(--text-secondary)", cursor: "none", transition: "all 0.3s",
                  flexShrink: 0
                }}
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input */}
          <div style={{ padding: 16, borderTop: "1px solid rgba(0,245,255,0.1)", display: "flex", gap: 12 }}>
            <input
              className="form-field"
              placeholder="Ask me anything about Rohith..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && sendMessage()}
              style={{ flex: 1 }}
            />
            <button
              onClick={() => sendMessage()}
              className="btn-neon-solid"
              style={{ cursor: "none", padding: "12px 24px", whiteSpace: "nowrap" }}
            >
              SEND
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
