"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

export function CustomCursor() {
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const dotX = useSpring(rawX, { stiffness: 1200, damping: 50, mass: 0.1 });
  const dotY = useSpring(rawY, { stiffness: 1200, damping: 50, mass: 0.1 });
  const haloX = useSpring(rawX, { stiffness: 450, damping: 28, mass: 0.4 });
  const haloY = useSpring(rawY, { stiffness: 450, damping: 28, mass: 0.4 });

  useEffect(() => {
    if (typeof window === "undefined" || shouldReduceMotion) return;

    const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!hasFinePointer) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (window.innerWidth < 1024) return;
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setIsVisible((prev) => (prev ? prev : true));
    };

    const handleMouseEnter = () => setIsVisible(true);
    const handleMouseLeave = () => setIsVisible(false);

    const handleInteractiveOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest("a") ||
          target?.closest("button") ||
          target?.closest("[data-cursor-interactive]")
      );
      setIsHovered((prev) => (prev === interactive ? prev : interactive));
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseover", handleInteractiveOver, { passive: true });
    document.body.addEventListener("mouseenter", handleMouseEnter);
    document.body.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleInteractiveOver);
      document.body.removeEventListener("mouseenter", handleMouseEnter);
      document.body.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [rawX, rawY, shouldReduceMotion]);

  if (shouldReduceMotion || !isVisible) return null;

  return (
    <>
      {/* Precision center dot */}
      <motion.div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
          pointerEvents: "none",
          zIndex: 9999,
          borderRadius: "50%",
          backgroundColor: "var(--brand-teal-light)",
          width: 6,
          height: 6,
          willChange: "transform",
        }}
      />
      {/* Outer subtle halo */}
      <motion.div
        animate={{
          width: isHovered ? 48 : 28,
          height: isHovered ? 48 : 28,
          borderColor: isHovered ? "rgba(245,166,35,0.7)" : "rgba(7,135,154,0.4)",
        }}
        transition={{ type: "spring", stiffness: 450, damping: 28, mass: 0.4 }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          x: haloX,
          y: haloY,
          translateX: "-50%",
          translateY: "-50%",
          pointerEvents: "none",
          zIndex: 9998,
          borderRadius: "50%",
          border: "1px solid rgba(7,135,154,0.4)",
          backgroundColor: "rgba(7,135,154,0.06)",
          willChange: "transform",
        }}
      />
    </>
  );
}
