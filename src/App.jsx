// src/App.jsx
import React, { createContext, useState, useEffect, useRef, useMemo } from "react";
import { tsParticles } from "@tsparticles/engine";
import { loadSlim } from "@tsparticles/slim";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import AboutMe from "./components/AboutMe";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import { Analytics } from "@vercel/analytics/react";

export const ThemeContext = createContext();

function App() {
  const particlesContainerRef = useRef(null);
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "dark");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme(prev => (prev === "light" ? "dark" : "light"));

  const particlesOptions = useMemo(() => ({
    background: { color: theme === "dark" ? "#1c1c1c" : "#fafafa" },
    fpsLimit: 60,
    particles: {
      number: { value: 80, density: { enable: true, value_area: 800 } },
      color: { value: theme === "dark" ? "#ffffff" : "#000000" },
      shape: { type: "circle" },
      opacity: { value: { min: 0.3, max: 0.6 }, random: true },
      size: { value: { min: 2.5, max: 3 }, random: true },
      links: { enable: true, distance: 180, color: theme === "dark" ? "#00BFFF" : "#1a73e8", opacity: 0.2, width: 1 },
      move: { enable: true, speed: 1, direction: "none", random: true, straight: false },
    },
    interactivity: {
      events: {
        onHover: { enable: true, mode: ["bubble", "grab"] },
        resize: { enable: true },
      },
      modes: { grab: { distance: 150, line_linked: { opacity: 0.2 } }, bubble: { distance: 100, size: 6, opacity: 0.8, duration: 2 } },
    },
    detectRetina: true,
  }), [theme]);

  useEffect(() => {
    const initParticles = async () => {
      if (!particlesContainerRef.current) return;
      await loadSlim(tsParticles);
      tsParticles.load({ id: "tsparticles", element: particlesContainerRef.current, options: particlesOptions });
    };
    initParticles();

    return () => {
      const container = tsParticles.dom().find(c => c.id === "tsparticles");
      if (container) container.destroy();
    };
  }, [particlesOptions]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className="relative min-h-screen w-full">
        <div id="tsparticles" ref={particlesContainerRef} className="fixed top-0 left-0 w-full h-full z-0" />
        <div className="fixed inset-0 bg-black/60 -z-10"></div>

        <div className="relative z-10">
          <Analytics />
          <Navbar />
          <Hero />
          <Experience />
          <Projects />
          <AboutMe />
          <Skills />
          <Contact />
        </div>
      </div>
    </ThemeContext.Provider>
  );
}

export default App;