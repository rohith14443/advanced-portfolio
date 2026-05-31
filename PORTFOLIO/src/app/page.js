"use client";
import { useState, useEffect } from "react";
import dynamic from "next/dynamic";

// All components loaded dynamically to avoid SSR issues
const Loader = dynamic(() => import("@/components/Loader"), { ssr: false });
const CustomCursor = dynamic(() => import("@/components/CustomCursor"), { ssr: false });
const ParticleBackground = dynamic(() => import("@/components/ParticleBackground"), { ssr: false });
const Navbar = dynamic(() => import("@/components/Navbar"), { ssr: false });
const Hero = dynamic(() => import("@/components/Hero"), { ssr: false });
const About = dynamic(() => import("@/components/About"), { ssr: false });
const Skills = dynamic(() => import("@/components/Skills"), { ssr: false });
const Experience = dynamic(() => import("@/components/Experience"), { ssr: false });
const Projects = dynamic(() => import("@/components/Projects"), { ssr: false });
const Certifications = dynamic(() => import("@/components/Certifications"), { ssr: false });
const GitHubStats = dynamic(() => import("@/components/GitHubStats"), { ssr: false });
const AIAssistant = dynamic(() => import("@/components/AIAssistant"), { ssr: false });
const Contact = dynamic(() => import("@/components/Contact"), { ssr: false });
const Footer = dynamic(() => import("@/components/Footer"), { ssr: false });
const BackToTop = dynamic(() => import("@/components/BackToTop"), { ssr: false });
const MusicToggle = dynamic(() => import("@/components/MusicToggle"), { ssr: false });
const DataStreams = dynamic(() => import("@/components/DataStreams"), { ssr: false });

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.documentElement.className = theme;
  }, [theme]);

  if (loading) return <Loader />;

  return (
    <div className={`min-h-screen relative ${theme === "dark" ? "" : "light"}`} style={{ background: "var(--dark-bg)" }}>
      {/* Background Effects */}
      <div className="scanline" />
      <ParticleBackground />
      <DataStreams />
      
      {/* Custom Cursor */}
      <CustomCursor />

      {/* Navigation */}
      <Navbar theme={theme} setTheme={setTheme} />

      {/* Main Sections */}
      <main>
        <section id="hero"><Hero /></section>
        <section id="about"><About /></section>
        <section id="skills"><Skills /></section>
        <section id="experience"><Experience /></section>
        <section id="projects"><Projects /></section>
        <section id="certifications"><Certifications /></section>
        <section id="github"><GitHubStats /></section>
        <section id="ai"><AIAssistant /></section>
        <section id="contact"><Contact /></section>
      </main>

      <Footer />
      <BackToTop />
      <MusicToggle />
    </div>
  );
}
