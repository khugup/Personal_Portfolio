import React, { useMemo } from "react";
import { motion } from "framer-motion";

const SplashScreen = () => {
  const name = "Khushi Gupta";
  const letters = useMemo(() => name.split(""), []);

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05, delayChildren: 0.2 },
    },
  };

  const child = {
    hidden: { opacity: 0, y: 20, scale: 0.8 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: "spring", damping: 10, stiffness: 100 },
    },
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#1c1c1c] text-center">
      {/* Logo */}
      <motion.img
        src="/kg.jpg"
        alt="signature"
        className="w-48 md:w-60 mb-8"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />

      {/* Animated Name */}
      <motion.div
        className="text-[#b8f2e6] font-bold leading-tight text-6xl md:text-8xl lg:text-9xl flex flex-wrap justify-center"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        {letters.map((char, index) => (
          <motion.span key={index} variants={child}>
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </motion.div>

      {/* Tagline with fade-in */}
      <motion.p
        className="text-[#aed9e0] mt-4 text-xl md:text-2xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.8 }}
      >
        Tech Enthusiast & Solution Architect
      </motion.p>
    </div>
  );
};

export default SplashScreen;