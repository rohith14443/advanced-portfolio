"use client";
import { useEffect, useRef } from "react";

const STREAMS = [
  "01001000 01100101 01101100 01101100 01101111",
  "INIT SEQUENCE... LOADING...",
  "10110101 11001010 00110011",
  "ROHITH.M // FULL_STACK_DEV",
  "01010010 01000101 01000001 01000011 01010100",
  "NODE.JS EXPRESS MONGODB",
  "10101010 11110000 00001111",
  "AI ML DATA SCIENCE",
  "01100110 01110101 01101100 01101100",
  "SRM.IST // CHENNAI // INDIA",
];

export default function DataStreams() {
  return (
    <div style={{ position: "fixed", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 0 }}>
      {STREAMS.map((text, i) => (
        <div
          key={i}
          className="data-stream"
          style={{
            left: `${(i / STREAMS.length) * 100}%`,
            animationDuration: `${15 + i * 3}s`,
            animationDelay: `${-i * 2}s`,
            fontSize: 10,
            opacity: 0.08,
          }}
        >
          {text}
        </div>
      ))}
    </div>
  );
}
