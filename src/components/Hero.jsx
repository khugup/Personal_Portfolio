import { motion } from "framer-motion";
import { ThemeContext } from "../App";
import { useContext, useMemo, useEffect, useRef } from "react";
import { FileText, Mail } from "lucide-react";
import { tsParticles } from "@tsparticles/engine";
import { loadSlim } from "@tsparticles/slim";

function Hero() {
  const { theme } = useContext(ThemeContext);
  const particlesContainerRef = useRef(null);

  const handleResume = () => {
    window.open(
      "https://drive.google.com/file/d/1eYuDmpjj6hbDdpFKgXJ7yF52iXMgIL4H/view?usp=sharing",
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleContactScroll = (e) => {
    e.preventDefault();
    document.getElementById("contact")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const nameLetters = useMemo(() => "Khushi Gupta".split(""), []);

  // Initialize particles for Hero
  useEffect(() => {
    const particlesOptions = {
      fpsLimit: 60,
      particles: {
        number: { value: 80, density: { enable: true, value_area: 800 } },
        color: { value: theme === "dark" ? "#ffffff" : "#000000" },
        shape: { type: "circle" },
        opacity: {
          value: { min: 0.3, max: 0.6 },
          random: true,
          anim: { enable: true, speed: 0.5, opacity_min: 0.1, sync: false },
        },
        size: {
          value: { min: 2.5, max: 3 },
          random: true,
          anim: { enable: true, speed: 2, size_min: 1, sync: false },
        },
        links: {
          enable: true,
          distance: 180,
          color: theme === "dark" ? "#00BFFF" : "#1a73e8",
          opacity: 0.2,
          width: 1,
        },
        move: { enable: true, speed: 1, random: true, straight: false, out_mode: "out" },
      },
      interactivity: {
        events: {
          onHover: { enable: true, mode: ["bubble", "grab"] },
          onClick: { enable: false },
          resize: true,
        },
        modes: {
          grab: { distance: 150, line_linked: { opacity: 0.2, color: "#00BFFF" } },
          bubble: { distance: 100, size: 6, opacity: 0.8, duration: 2, color: "#00BFFF" },
        },
      },
      detectRetina: true,
    };

    const initParticles = async () => {
      if (!particlesContainerRef.current) return;
      await loadSlim(tsParticles);
      tsParticles.load({
        id: "heroParticles",
        element: particlesContainerRef.current,
        options: particlesOptions,
      });
    };
    initParticles();

    return () => {
      const container = tsParticles.dom().find((c) => c.id === "heroParticles");
      if (container) container.destroy();
    };
  }, [theme]);

  return (
    <section
      id="home"
      className={`relative min-h-screen flex items-center justify-center px-6 py-20 overflow-hidden ${
        theme === "dark" ? "bg-[#1c1c1c]" : "bg-[#fafafa]"
      }`}
    >
      {/* Particles for Hero */}
      <div ref={particlesContainerRef} className="absolute inset-0 z-0" />

      {/* Hero Content */}
      <motion.div className="relative z-10 text-center max-w-5xl mx-auto">
        <motion.div className="text-base md:text-lg mb-6 font-medium tracking-wide text-[#aed9e0]/70">
          Hello! I'm
        </motion.div>

        <motion.h1 className="mb-8">
          <span className={`text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white`}>
            {nameLetters.map((char, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 + i * 0.02 }}
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </span>
        </motion.h1>

        <p className="text-xl md:text-2xl lg:text-3xl mb-10 font-light text-[#aed9e0]/90">
          Software Engineer & Problem Solver
        </p>

        <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
          <motion.button
            onClick={handleResume}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.98 }}
            className="px-8 py-4 rounded-2xl font-semibold bg-[#b8f2e6] text-[#1c1c1c] shadow-lg"
          >
            <FileText size={20} className="inline-block mr-2" />
            View Resume
          </motion.button>

          <motion.a
            href="#contact"
            onClick={handleContactScroll}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.98 }}
            className="px-8 py-4 rounded-2xl font-semibold border-2 border-[#b8f2e6] text-[#b8f2e6] hover:bg-[#b8f2e6]/10"
          >
            <Mail size={20} className="inline-block mr-2" />
            Get In Touch
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;