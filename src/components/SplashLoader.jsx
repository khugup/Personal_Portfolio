// src/components/SplashLoader.jsx
import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

const SplashLoader = ({ onAnimationComplete }) => {
  const containerRef = useRef(null);
  const [isMounted, setIsMounted] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Optional GSAP animation for the loader circle
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(container, {
          opacity: 0,
          duration: 0.6,
          onComplete: () => {
            setIsMounted(false);
            if (onAnimationComplete) onAnimationComplete();
          },
        });
      },
    });

    // Animate the circle scaling up and down
    tl.to(container.querySelector(".loader-circle"), {
      scale: 1.3,
      duration: 0.8,
      repeat: 2,
      yoyo: true,
      ease: "power1.inOut",
    });

    return () => tl.kill();
  }, [onAnimationComplete]);

  if (!isMounted) return null;

  return (
    <div
      ref={containerRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#1c1c1c",
        zIndex: 100000,
        opacity: 1,
        flexDirection: "column",
      }}
    >
      {/* Pulsing loader circle */}
      <div
        className="loader-circle"
        style={{
          width: "80px",
          height: "80px",
          borderRadius: "50%",
          backgroundColor: "#b8f2e6",
        }}
      />

      {/* Loading text */}
      <h1
        style={{
          color: "#b8f2e6",
          marginTop: "20px",
          fontSize: "1.5rem",
          fontFamily: "sans-serif",
        }}
      >
        Loading...
      </h1>
    </div>
  );
};

export default SplashLoader;