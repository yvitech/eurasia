"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { calculateMagneticOffset } from "@/animations/magnetic";
import { Button, ButtonProps } from "./Button";

interface MagneticButtonProps extends ButtonProps {
  strength?: number;
  maxDistance?: number;
}

export function MagneticButton({
  strength = 0.35,
  maxDistance = 12,
  children,
  ...props
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    // Detect touch device or mobile screen
    const checkTouch = () => {
      setIsTouchDevice(
        "ontouchstart" in window ||
          navigator.maxTouchPoints > 0 ||
          window.innerWidth < 1024
      );
    };

    checkTouch();
    window.addEventListener("resize", checkTouch);
    return () => window.removeEventListener("resize", checkTouch);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isTouchDevice || shouldReduceMotion || !buttonRef.current) return;

    const rect = buttonRef.current.getBoundingClientRect();
    const offset = calculateMagneticOffset(
      e.clientX,
      e.clientY,
      rect,
      strength,
      maxDistance
    );

    setPosition(offset);
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  if (isTouchDevice || shouldReduceMotion) {
    return <Button {...props}>{children}</Button>;
  }

  return (
    <motion.div
      ref={buttonRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 350, damping: 25, mass: 0.5 }}
      className="inline-block"
    >
      <Button {...props}>{children}</Button>
    </motion.div>
  );
}
