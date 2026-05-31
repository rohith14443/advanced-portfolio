"use client";
import { useState, useRef, useEffect } from "react";

const NOTES = [261.63, 293.66, 329.63, 349.23, 392.00, 440.00, 493.88];

export default function MusicToggle() {
  const [playing, setPlaying] = useState(false);
  const [bars, setBars] = useState([3, 5, 2, 7, 4, 6, 1]);
  const audioCtxRef = useRef(null);
  const intervalRef = useRef(null);
  const nodesRef = useRef([]);

  const playAmbient = () => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }
    const ctx = audioCtxRef.current;
    
    // Play a soft ambient tone
    const playNote = (freq, delay, duration) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.frequency.value = freq;
      osc.type = "sine";
      gain.gain.setValueAtTime(0, ctx.currentTime + delay);
      gain.gain.linearRampToValueAtTime(0.04, ctx.currentTime + delay + 0.1);
      gain.gain.linearRampToValueAtTime(0, ctx.currentTime + delay + duration);
      osc.start(ctx.currentTime + delay);
      osc.stop(ctx.currentTime + delay + duration + 0.1);
    };

    const sequence = [0, 2, 4, 2, 5, 4, 2, 0];
    sequence.forEach((noteIdx, i) => {
      playNote(NOTES[noteIdx] / 2, i * 0.6, 1.5);
    });

    intervalRef.current = setInterval(() => {
      sequence.forEach((noteIdx, i) => {
        playNote(NOTES[noteIdx] / 2, i * 0.6, 1.5);
      });
    }, sequence.length * 600 + 200);
  };

  const stopAmbient = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  const toggle = () => {
    if (playing) {
      stopAmbient();
      setPlaying(false);
    } else {
      playAmbient();
      setPlaying(true);
    }
  };

  // Animate bars when playing
  useEffect(() => {
    if (!playing) { setBars([3, 5, 2, 7, 4, 6, 1]); return; }
    const id = setInterval(() => {
      setBars(prev => prev.map(() => Math.floor(Math.random() * 8) + 1));
    }, 200);
    return () => clearInterval(id);
  }, [playing]);

  useEffect(() => {
    return () => { stopAmbient(); };
  }, []);

  return (
    <button
      className="music-toggle"
      onClick={toggle}
      title={playing ? "Pause ambient music" : "Play ambient music"}
      style={{ cursor: "none" }}
    >
      {playing ? (
        <div style={{ display: "flex", alignItems: "flex-end", gap: 2, height: 20 }}>
          {bars.map((h, i) => (
            <div key={i} style={{
              width: 3, height: `${h * 2.5}px`, background: "#bf00ff",
              borderRadius: 2, transition: "height 0.15s ease",
              boxShadow: "0 0 4px #bf00ff"
            }} />
          ))}
        </div>
      ) : (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#bf00ff" strokeWidth="2">
          <path d="M9 18V5l12-2v13" />
          <circle cx="6" cy="18" r="3" />
          <circle cx="18" cy="16" r="3" />
        </svg>
      )}
    </button>
  );
}
