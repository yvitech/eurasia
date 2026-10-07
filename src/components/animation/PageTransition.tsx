"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { pageTransitionVariants } from "@/animations/transitions";

interface PageTransitionProps {
  children: React.ReactNode;
  className?: string;
}

export function PageTransition({ children, className }: PageTransitionProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <main className={className}>{children}</main>;
  }

  return (
    <motion.main
      variants={pageTransitionVariants}
      initial="initial"
      animate="enter"
      exit="exit"
      className={className}
    >
      {children}
    </motion.main>
  );
}
