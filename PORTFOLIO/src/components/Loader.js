"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

const LOADING_TEXTS = [
  "INITIALIZING SYSTEM...",
  "LOADING PORTFOLIO DATA...",
  "CONNECTING TO MATRIX...",
  "COMPILING EXPERIENCE...",
  "RENDERING INTERFACE...",
  "SYSTEM READY.",
];

export default function Loader() {
  const [progress, setProgress] = useState(0);
  const [textIdx, setTextIdx] = useState(0);

  useEffect(() => {
    const total = 2600;
    const interval = 20;
    const step = (interval / total) * 100;
    const id = setInterval(() => {
      setProgress(p => {
        const next = Math.min(p + step, 100);
        const textStep = Math.floor((next / 100) * (LOADING_TEXTS.length - 1));
        setTextIdx(textStep);
        return next;
      });
    }, interval);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="loader-screen">
      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        style={{ textAlign: "center", marginBottom: 32 }}
      >
        <div style={{ fontFamily: "Orbitron, monospace", fontSize: 48, fontWeight: 900, background: "linear-gradient(135deg, #00f5ff, #bf00ff)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", letterSpacing: 8, marginBottom: 8 }}>
          RM
        </div>
        <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "#00f5ff", letterSpacing: 6, opacity: 0.7 }}>
          FULL STACK DEVELOPER
        </div>
      </motion.div>

      {/* Ring */}
      <div className="loader-ring" />

      {/* Progress Bar */}
      <div className="loader-progress" style={{ width: 240 }}>
        <div className="loader-progress-fill" style={{ width: `${progress}%`, transition: "width 0.02s linear" }} />
      </div>

      {/* Loading Text */}
      <AnimatePresence mode="wait">
        <motion.div
          key={textIdx}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -5 }}
          style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 12, color: "#00f5ff", letterSpacing: 3, opacity: 0.7 }}
        >
          {LOADING_TEXTS[textIdx]}
        </motion.div>
      </AnimatePresence>

      {/* Progress Number */}
      <div style={{ fontFamily: "Orbitron, monospace", fontSize: 20, color: "#00f5ff", fontWeight: 700, textShadow: "0 0 20px #00f5ff" }}>
        {Math.floor(progress)}%
      </div>

      {/* Matrix Rain Dots */}
      <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${Math.random() * 100}%`,
              top: "-10px",
              width: 1,
              height: "100%",
              background: `linear-gradient(180deg, transparent, rgba(0,245,255,${0.05 + Math.random() * 0.1}), transparent)`,
              animation: `dataStream ${5 + Math.random() * 10}s linear ${Math.random() * 5}s infinite`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
